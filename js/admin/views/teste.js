/* ============================================================
   Admin console: Teste de nivel (the pre-enrolment test)
   ============================================================
   The manager makes a link for a student (name, class and the parent's phone are optional; the link carries only a short code),
   sends it to the parent, the student takes the test WITHOUT an account (test-nivel.html) and the result lands here:
     De sunat               a result nobody has handled: the grade, the level, how it went per topic, the parent's contact;
                            the manager calls and marks "Am contactat" (with an optional note);
     Contactate             what was handled (can be reopened);
     Linkuri fără rezultat  links that were made and not used yet.
   Everybody who may open the console sees every result (decision for now, easy to narrow in the migration).
   Data: level_test_links, level_tests (staff only, RLS); writes only through the functions level_test_create_link and level_test_mark
   (migration 20261201100000_teste_de_nivel.sql). URL: #teste
   ============================================================ */
(function () {
  'use strict';
  const U = window.AdminUI;
  const { esc, ico } = U;

  let C = { status: 'idle', tests: [], links: [] };
  let mount = null, timer = null, badgeTimer = null, badgeN = null, lastLink = null;
  const sb = () => window.BMAuth && window.BMAuth.supabase;

  const ROMAN = { 5: 'a 5-a', 6: 'a 6-a', 7: 'a 7-a', 8: 'a 8-a', 9: 'a 9-a', 10: 'a 10-a', 11: 'a 11-a', 12: 'a 12-a' };
  const clsText = n => (ROMAN[n] ? 'clasa ' + ROMAN[n] : '');
  function ago(iso) {
    if (!iso) return '';
    const s = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (s < 90) return 'acum';
    if (s < 3600) return 'acum ' + Math.round(s / 60) + ' min';
    if (s < 86400) return 'acum ' + Math.round(s / 3600) + ' ore';
    return 'acum ' + Math.round(s / 86400) + ' zile';
  }
  const mmss = sec => { sec = Math.max(0, Math.round(Number(sec) || 0)); return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); };
  /* a parent phone: 8 digits starting with 6 or 7, or +373 and the same; '' when empty, null when it is not a phone */
  function normPhone(v) {
    const d = String(v || '').replace(/[^\d+]/g, '');
    if (!d) return '';
    const m = /^(?:\+?373|0)?([67]\d{7})$/.exec(d);
    return m ? '+373' + m[1] : null;
  }
  const linkUrl = code => new URL('test-nivel.html?l=' + encodeURIComponent(code), location.href).href;
  function copy(text, okMsg) {
    const done = () => U.toast(okMsg, 'ok');
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, () => fallback()); return; }
    fallback();
    function fallback() {
      const t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
      let good = false; try { good = document.execCommand('copy'); } catch (e) { /* no clipboard */ } t.remove();
      good ? done() : U.toast('Nu am putut copia. Selectează textul și copiază-l.', 'warn');
    }
  }
  const message = (name, url) => 'Bună ziua! ' + (name ? 'Pentru a vedea de unde începe ' + name + ', vă rugăm să facă' : 'Pentru a vedea de unde începe copilul dumneavoastră, vă rugăm să facă') + ' testul de nivel Teorema. Are 8 exerciții, durează 50 de minute și nu cere cont. Linkul: ' + url;

  /* ---- data ---- */
  async function fetchAll() {
    const c = sb();
    if (!c) throw new Error('Nu există o sesiune activă.');
    const [t, l] = await Promise.all([
      c.from('level_tests').select('*').order('created_at', { ascending: false }).limit(200),
      c.from('level_test_links').select('code, student_name, class_no, parent_phone, created_at').order('created_at', { ascending: false }).limit(200)
    ]);
    if (t.error) throw t.error;
    if (l.error) throw l.error;
    return { tests: t.data || [], links: l.data || [] };
  }
  const countNew = tests => tests.filter(x => x.status === 'nou').length;

  async function load(quiet) {
    if (!quiet && !C.tests.length) { C.status = 'loading'; paint(); }
    try {
      const d = await fetchAll();
      C.tests = d.tests; C.links = d.links; C.status = 'ready';
      setBadge(countNew(C.tests));
    } catch (e) {
      const m = String((e && e.message) || e || '');
      C.status = 'error';
      C.error = /relation|does not exist|schema cache/i.test(m) ? 'Tabelele pentru teste nu există încă: rulează migrarea 20261201100000_teste_de_nivel.sql.' : 'Nu am putut citi testele: ' + m.slice(0, 200);
    }
    paint();
  }

  async function mark(id, what, note) {
    try {
      const { error } = await sb().rpc('level_test_mark', { p_id: id, p_what: what, p_note: note || null });
      if (error) throw error;
      await load(true);
    } catch (e) { U.toast('Nu am putut salva: ' + esc((e && e.message) || e), 'warn'); await load(true); }
  }

  /* ---- drawing ---- */
  function gradeChip(t) {
    if (t.grade == null) return '<span class="ax-st ax-st--completare"><i class="ax-st__i" aria-hidden="true"></i>Fără notă</span>';
    const k = t.grade >= 8 ? 'activ' : t.grade >= 5 ? 'completare' : 'inactiv';
    return `<span class="ax-st ax-st--${k} tt-grade"><i class="ax-st__i" aria-hidden="true"></i>Nota ${esc(t.grade)}</span>`;
  }
  function contactHTML(t) {
    const c = String(t.parent_contact || '').trim();
    if (!c) return '<span class="ax-sub">fără contact</span>';
    const phone = /^\+?[\d\s]{8,}$/.test(c) ? c.replace(/[^+\d]/g, '') : '';
    if (phone) return `<a class="st-tel" href="tel:${esc(phone)}">${esc(c)}</a>`;
    if (/@/.test(c)) return `<a class="st-tel" href="mailto:${esc(c)}">${esc(c)}</a>`;
    return esc(c);
  }
  function topicsHTML(t) {
    const rows = Array.isArray(t.topics) ? t.topics : [];
    if (!rows.length) return '';
    return `<ul class="tt-topics">${rows.map(x => {
      const mx = Number(x.max) || 0, pc = mx ? Math.round(100 * (Number(x.got) || 0) / mx) : 0;
      return `<li><span>${esc(x.name)}</span><span class="tt-bar" aria-hidden="true"><i style="width:${pc}%"></i></span><span class="ax-sub">${esc(x.got)} din ${esc(x.max)}</span></li>`;
    }).join('')}</ul>`;
  }
  function recsHTML(t) {
    const rows = Array.isArray(t.recs) ? t.recs : [];
    if (!rows.length) return '';
    return `<details class="tt-more"><summary>Recomandări pentru elev</summary><ol>${rows.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.text)}</li>`).join('')}</ol></details>`;
  }
  function cardHTML(t) {
    const done = t.status === 'contactat';
    const who = t.student_name || 'Elev fără nume';
    const meta = [t.level ? esc(t.level) : '', t.points != null && t.max_points != null ? esc(t.points) + ' din ' + esc(t.max_points) + ' puncte' : '', t.seconds != null ? 'timp ' + mmss(t.seconds) : ''].filter(Boolean).join(' · ');
    const foot = done
      ? `<button type="button" class="ax-btn ax-btn--sm" data-mark="reopen" data-id="${t.id}">Redeschide</button>`
      : `<input class="ax-input tt-note" type="text" maxlength="400" placeholder="Notă (opțional)" aria-label="Notă" data-note="${t.id}">
         <button type="button" class="ax-btn ax-btn--primary" data-mark="contacted" data-id="${t.id}">${ico('circle-check', 16)} Am contactat</button>`;
    return `<article class="st-card tt-card ${done ? 'st-card--done' : 'st-card--call'}">
      <div class="st-card__h">
        <div class="st-card__t"><b>${esc(who)}</b><span class="ax-sub">${esc(clsText(t.class_no))} · ${esc(ago(t.created_at))} · ${t.source === 'link' ? 'din link' : 'fără link'}</span></div>
        ${gradeChip(t)}
      </div>
      <div class="st-card__b">
        ${meta ? `<p class="st-line">${meta}</p>` : ''}
        ${t.level_sub ? `<p class="st-note">${esc(t.level_sub)}</p>` : ''}
        <p class="st-line tt-contact">${ico('phone', 14)} Părinte: ${contactHTML(t)}</p>
        ${topicsHTML(t)}${recsHTML(t)}
        ${done ? `<p class="st-note">Contactat ${esc(ago(t.contacted_at))}${t.note ? ': ' + esc(t.note) : ''}</p>` : ''}
      </div>
      <div class="st-card__f tt-foot">${foot}</div>
    </article>`;
  }
  function linkRow(l) {
    const url = linkUrl(l.code);
    const who = [l.student_name, clsText(l.class_no)].filter(Boolean).join(', ') || 'Fără nume';
    return `<div class="tt-linkrow"><div><b>${esc(who)}</b><span class="ax-sub">creat ${esc(ago(l.created_at))}${l.parent_phone ? ' · ' + esc(l.parent_phone) : ''}</span></div>
      <button type="button" class="ax-btn ax-btn--sm" data-copy="${esc(url)}" data-name="${esc(l.student_name || '')}">${ico('copy', 16)} Copiază mesajul</button></div>`;
  }
  const openSec = { ttNew: false, ttCall: true, ttDone: false, ttLinks: true };
  function section(title, id, inner, n, empty) {
    return `<details class="st-sec" id="${id}"${openSec[id] ? ' open' : ''}>
      <summary class="st-sec__h"><span class="st-sec__t">${esc(title)}</span>${n == null ? '' : `<span class="st-sec__n${n ? '' : ' is-zero'}">${n}</span>`}<span class="st-sec__c" aria-hidden="true">${ico('chevron-down', 18)}</span></summary>
      <div class="st-sec__b">${inner || `<p class="st-empty">${esc(empty)}</p>`}</div>
    </details>`;
  }
  function formHTML() {
    const opts = '<option value="">Alege elevul</option>' + [5, 6, 7, 8, 9, 10, 11, 12].map(n => `<option value="${n}">Clasa a ${n}-a</option>`).join('');
    const made = lastLink ? `<div class="tt-made" role="status">
        <p class="st-line"><b>Linkul e gata.</b> Trimite-l părintelui.</p>
        <input class="ax-input tt-url" type="text" readonly value="${esc(linkUrl(lastLink.code))}" aria-label="Link" onfocus="this.select()">
        <div class="tt-made__k">
          <button type="button" class="ax-btn ax-btn--primary ax-btn--sm" data-copy="${esc(linkUrl(lastLink.code))}" data-name="${esc(lastLink.name)}" data-what="msg">${ico('copy', 16)} Copiază mesajul</button>
          <button type="button" class="ax-btn ax-btn--sm" data-copy="${esc(linkUrl(lastLink.code))}" data-what="url">${ico('copy', 16)} Copiază doar linkul</button>
        </div></div>` : '';
    return `<form class="tt-form" id="ttForm" autocomplete="off" novalidate>
        <label class="tt-f"><span>Numele elevului <i>opțional</i></span><input class="ax-input" id="ttName" maxlength="40" placeholder="Prenume"></label>
        <label class="tt-f"><span>Clasa <i>opțional</i></span><select class="ax-input" id="ttCls">${opts}</select></label>
        <label class="tt-f"><span>Telefonul părintelui <i>opțional</i></span><input class="ax-input" id="ttPhone" inputmode="tel" maxlength="20" placeholder="+373 69 123 456"></label>
        <div class="tt-f tt-f--k"><button type="submit" class="ax-btn ax-btn--primary" id="ttMake">${ico('plus', 16)} Creează linkul</button></div>
      </form>
      <p class="st-note">Cu telefonul și numele completate, rezultatul apare aici cu contactul părintelui. Un link primește cel mult 3 rezultate.</p>${made}`;
  }

  function paint() {
    if (!mount) return;
    const body = mount.root.querySelector('#ttBody'), stamp = mount.root.querySelector('#ttStamp');
    if (!body) return;
    if (C.status === 'loading' && !C.tests.length) { body.innerHTML = '<p class="st-note">Se încarcă…</p>'; return; }
    if (C.status === 'error') { body.innerHTML = `<p class="st-note st-note--bad">${esc(C.error)}</p>`; return; }
    const nou = C.tests.filter(x => x.status === 'nou'), gata = C.tests.filter(x => x.status === 'contactat');
    const used = new Set(C.tests.map(x => x.link_code).filter(Boolean));
    const free = C.links.filter(l => !used.has(l.code));
    /* keep what is typed in the form and in the notes while the list refreshes */
    const keep = {};
    body.querySelectorAll('[data-note]').forEach(i => { if (i.value) keep[i.dataset.note] = i.value; });
    const form = { name: (body.querySelector('#ttName') || {}).value, cls: (body.querySelector('#ttCls') || {}).value, phone: (body.querySelector('#ttPhone') || {}).value };
    body.innerHTML =
      section('Link nou pentru un elev', 'ttNew', formHTML()) +
      section('De sunat', 'ttCall', nou.map(cardHTML).join(''), nou.length, 'Niciun rezultat nou.') +
      section('Linkuri fără rezultat', 'ttLinks', free.map(linkRow).join(''), free.length, 'Toate linkurile au fost folosite.') +
      section('Contactate', 'ttDone', gata.slice(0, 40).map(cardHTML).join(''), gata.length, 'Nimic contactat încă.');
    body.querySelectorAll('details.st-sec').forEach(d => d.addEventListener('toggle', () => { openSec[d.id] = d.open; }));
    body.querySelectorAll('[data-note]').forEach(i => { if (keep[i.dataset.note]) i.value = keep[i.dataset.note]; });
    if (form.name) body.querySelector('#ttName').value = form.name;
    if (form.cls) body.querySelector('#ttCls').value = form.cls;
    if (form.phone) body.querySelector('#ttPhone').value = form.phone;
    if (stamp) stamp.textContent = 'Citit la ' + new Date().toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });

    body.querySelectorAll('[data-mark]').forEach(b => b.addEventListener('click', () => {
      b.disabled = true;
      const note = b.dataset.mark === 'contacted' ? (body.querySelector(`[data-note="${b.dataset.id}"]`) || {}).value : '';
      mark(b.dataset.id, b.dataset.mark, note);
    }));
    body.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
      const url = b.dataset.copy;
      b.dataset.what === 'url' ? copy(url, 'Linkul e copiat.') : copy(message(b.dataset.name, url), 'Mesajul e copiat.');
    }));
    const f = body.querySelector('#ttForm');
    if (f) f.addEventListener('submit', async ev => {
      ev.preventDefault();
      const phone = normPhone(f.querySelector('#ttPhone').value);
      if (phone === null) { U.toast('Telefonul nu pare corect. Scrie 8 cifre care încep cu 6 sau 7, sau +373 și cele 8 cifre.', 'warn'); return; }
      const name = f.querySelector('#ttName').value.replace(/[^\p{L}\s'-]/gu, '').replace(/\s+/g, ' ').trim();
      const cls = f.querySelector('#ttCls').value ? Number(f.querySelector('#ttCls').value) : null;
      const btn = f.querySelector('#ttMake'); btn.disabled = true;
      try {
        const { data, error } = await sb().rpc('level_test_create_link', { p_name: name || null, p_class: cls, p_phone: phone || null });
        if (error) throw error;
        lastLink = { code: data, name };
        openSec.ttNew = true;
        await load(true);
      } catch (e) { btn.disabled = false; U.toast('Nu am putut crea linkul: ' + esc((e && e.message) || e), 'warn'); }
    });
  }

  /* the number on the "Teste de nivel" key of the sign panel: results nobody has handled */
  function setBadge(n) {
    badgeN = n || null;
    const a = document.querySelector('[data-route="teste"]');
    if (!a) return;
    let el = a.querySelector('.ax-nav__n');
    if (!badgeN) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('span'); el.className = 'ax-nav__n'; a.insertBefore(el, a.querySelector('.ax-nav__arrow')); }
    el.textContent = String(badgeN);
    el.setAttribute('aria-label', badgeN + ' de sunat');
  }
  function startBadgePoll() {
    if (badgeTimer || !sb()) return;
    const tick = async () => { if (document.hidden) return; try { setBadge(countNew((await fetchAll()).tests)); } catch (e) { /* the page shows the error when it is opened */ } };
    setTimeout(tick, 1800);
    badgeTimer = setInterval(tick, 60000);
  }
  document.addEventListener('bmauth:ready', startBadgePoll);
  if (window._bmAuthReady) startBadgePoll();

  window.AdminViews.teste = {
    title: 'Teste de nivel',
    demo: false,
    icon: 'teste',
    badge: () => badgeN,
    render(root) {
      mount = { root };
      if (timer) { clearInterval(timer); timer = null; }
      root.innerHTML = `
        <header class="ax-head">
          <div class="ax-head__t">
            <span class="ax-plate">${window.AdminUI.pic('teste', 56)}</span>
            <div><h1 class="ax-h1">Teste de nivel</h1></div>
          </div>
          <div class="ax-head__keys"><button type="button" class="ax-btn ax-btn--sm" id="ttReload">${ico('refresh-cw', 16)} Reîncarcă</button></div>
        </header>
        <div class="st-bar"><span class="ax-sub" id="ttStamp"></span></div>
        <div id="ttBody" aria-live="polite"></div>`;
      root.querySelector('#ttReload').addEventListener('click', () => load(false));
      paint();
      load(true);
      timer = setInterval(() => {
        const live = document.getElementById('ttBody');
        if (!live) { clearInterval(timer); timer = null; return; }
        /* do not rebuild the page while somebody is typing a note or filling the form */
        const a = document.activeElement;
        if (!document.hidden && !(a && live.contains(a) && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))) load(true);
      }, 20000);
    }
  };
})();
