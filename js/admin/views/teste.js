/* ============================================================
   Admin console: Teste de nivel (the pre-enrolment test)
   ============================================================
   The manager makes a link for a student (name, class and the parent's phone are all required so the result can be found and the parent called; the link carries only a short code),
   sends it to the parent, the student takes the test WITHOUT an account (test-nivel.html) and the result lands here:
     De sunat               a result nobody has handled: the grade, the level, how it went per topic, the parent's contact;
                            the manager calls and marks "Am contactat" (with an optional note);
     Contactate             what was handled (can be reopened);
     Linkuri fără rezultat  links that were made and not used yet.
   Everybody who may open the console sees every result (decision for now, easy to narrow in the migration).
   Data: level_test_links, level_tests (staff only, RLS); writes only through the functions level_test_create_link and level_test_mark
   (migrations 20261201100000_teste_de_nivel.sql and 20261202100000_teste_link_obligatoriu.sql). URL: #teste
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
  const IMG = n => `assets/images/${n}.svg`;
  const pic = (n, px) => `<img class="tt-ic" src="${IMG(n)}" alt="" width="${px}" height="${px}">`;
  const owlHTML = (mood, look, light) => `<span class="owl owl--md" data-owl="${mood}"${light ? '' : ' data-owl-theme="dark"'}${look ? ` data-owl-look="${look}"` : ''} aria-hidden="true"></span>`;
  const scene = (mood, picName, look) => `<div class="in-owl tt-owl" aria-hidden="true"><span class="owl owl--md" data-owl="${mood}"${look ? ` data-owl-look="${look}"` : ''}></span><img class="in-owl__ic" src="${IMG(picName)}" alt=""><i class="in-owl__sp in-owl__sp--a"></i><i class="in-owl__sp in-owl__sp--b"></i></div>`;
  const empty = (mood, picName, title, text, look) => `<div class="tt-empty">${scene(mood, picName, look)}<b>${esc(title)}</b><span>${esc(text)}</span></div>`;
  const first = name => String(name || '').trim().split(/\s+/)[0] || '';
  const initials = name => String(name || '?').trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join('') || '?';
  const gradeKind = g => g == null ? 'na' : g >= 8 ? 'hi' : g >= 5 ? 'mid' : 'lo';

  function gradeTile(t) {
    const k = gradeKind(t.grade);
    return `<div class="tt-g tt-g--${k}" aria-label="${t.grade == null ? 'Fără notă' : 'Nota ' + esc(t.grade)}"><small>${t.grade == null ? 'fără' : 'nota'}</small><b>${t.grade == null ? '-' : esc(t.grade)}</b></div>`;
  }
  function contactHTML(t) {
    const c = String(t.parent_contact || '').trim();
    if (!c) return '<span class="ax-sub">fără contact</span>';
    const phone = /^\+?[\d\s]{8,}$/.test(c) ? c.replace(/[^+\d]/g, '') : '';
    if (phone) return `<a class="tt-tel" href="tel:${esc(phone)}">${ico('phone', 15)} ${esc(c)}</a>`;
    if (/@/.test(c)) return `<a class="tt-tel" href="mailto:${esc(c)}">${esc(c)}</a>`;
    return esc(c);
  }
  function topicsHTML(t) {
    const rows = Array.isArray(t.topics) ? t.topics : [];
    if (!rows.length) return '';
    return `<ul class="tt-topics">${rows.map((x, i) => {
      const mx = Number(x.max) || 0, pc = mx ? Math.round(100 * (Number(x.got) || 0) / mx) : 0;
      const k = pc >= 75 ? 'hi' : pc >= 40 ? 'mid' : 'lo';
      return `<li><span>${esc(x.name)}</span><span class="tt-bar tt-bar--${k}" aria-hidden="true"><i style="--w:${pc}%;--d:${i * 90}ms"></i></span><span class="tt-bar__n">${esc(pt(x.got))} din ${esc(pt(x.max))}</span></li>`;
    }).join('')}</ul>`;
  }
  function recsHTML(t) {
    const rows = Array.isArray(t.recs) ? t.recs : [];
    if (!rows.length) return '';
    return `<details class="tt-more"><summary>Ce îi recomandăm elevului</summary><ol>${rows.map(x => `<li><b>${esc(x.title)}</b> ${esc(x.text)}</li>`).join('')}</ol></details>`;
  }
  function cardHTML(t, i) {
    const done = t.status === 'contactat';
    const who = t.student_name || 'Elev fără nume';
    const meta = [t.level ? esc(t.level) : '', t.points != null && t.max_points != null ? esc(pt(t.points)) + ' din ' + esc(pt(t.max_points)) + ' puncte' : '', t.seconds != null ? 'timp ' + mmss(t.seconds) : ''].filter(Boolean).join(' · ');
    const foot = done
      ? `<button type="button" class="ax-btn ax-btn--sm" data-mark="reopen" data-id="${t.id}">Redeschide</button>`
      : `<input class="ax-input tt-note" type="text" maxlength="400" placeholder="Notă după apel (opțional)" aria-label="Notă" data-note="${t.id}">
         <button type="button" class="ax-btn tt-go" data-mark="contacted" data-id="${t.id}">${ico('circle-check', 16)} Am contactat</button>`;
    return `<article class="tt-card tt-in ${done ? 'is-done' : 'is-new'}" style="--i:${i || 0}">
      <div class="tt-card__h">
        ${gradeTile(t)}
        <div class="tt-card__t">
          <div class="tt-card__name"><b>${esc(who)}</b>${done ? '' : '<span class="tt-nou">NOU</span>'}</div>
          <div class="tt-card__chips"><span class="tt-chip">${esc(clsText(t.class_no))}</span><span class="tt-chip tt-chip--${t.source === 'link' ? 'link' : 'free'}">${t.source === 'link' ? 'Din link trimis de manager' : 'A intrat singur, fără link'}</span><span class="ax-sub">${esc(ago(t.created_at))}</span></div>
          ${meta ? `<p class="tt-card__meta">${meta}</p>` : ''}
        </div>
        <div class="tt-card__c">${contactHTML(t)}</div>
      </div>
      ${t.level_sub ? `<p class="tt-sub">${esc(t.level_sub)}</p>` : ''}
      ${topicsHTML(t)}${recsHTML(t)}
      ${done ? `<p class="tt-sub tt-sub--done">${pic('gamification/bifa', 18)} Contactat ${esc(ago(t.contacted_at))}${t.note ? ': ' + esc(t.note) : ''}</p>` : ''}
      <div class="tt-foot">${foot}</div>
    </article>`;
  }
  function linkRow(l, i) {
    const url = linkUrl(l.code);
    return `<div class="tt-linkrow tt-in" style="--i:${i || 0}"><span class="tt-avatar" aria-hidden="true">${esc(initials(l.student_name))}</span>
      <div class="tt-linkrow__t"><b>${esc(l.student_name || 'Fără nume')}</b>
        <span class="ax-sub">${esc(clsText(l.class_no))} · creat ${esc(ago(l.created_at))}${l.parent_phone ? ' · ' + esc(l.parent_phone) : ''}</span></div>
      <span class="tt-wait"><i aria-hidden="true"></i>așteaptă testul</span>
      <button type="button" class="ax-btn ax-btn--sm" data-copy="${esc(url)}" data-name="${esc(l.student_name || '')}">${ico('copy', 16)} Copiază mesajul</button></div>`;
  }
  const openSec = { ttCall: true, ttDone: false, ttLinks: true };
  function section(title, id, icon, inner, n, emptyHTML) {
    return `<details class="st-sec tt-sec" id="${id}"${openSec[id] ? ' open' : ''}>
      <summary class="st-sec__h">${pic(icon, 30)}<span class="st-sec__t">${esc(title)}</span>${n == null ? '' : `<span class="st-sec__n${n ? '' : ' is-zero'}">${n}</span>`}<span class="st-sec__c" aria-hidden="true">${ico('chevron-down', 18)}</span></summary>
      <div class="st-sec__b">${inner || emptyHTML}</div>
    </details>`;
  }

  /* ---- the new-link form: it is drawn once (it keeps what is typed), the rest of the page is redrawn around it ---- */
  const F = { name: '', cls: 0, phone: '' };
  const pt = n => String(Math.round(Number(n) * 100) / 100).replace('.', ',');
  const cleanName = v => String(v || '').replace(/[^\p{L}\s'-]/gu, '').replace(/\s+/g, ' ').trim();
  const nameOk = v => cleanName(v).replace(/[^\p{L}]/gu, '').length >= 2;
  function formHTML() {
    const keys = [5, 6, 7, 8, 9, 10, 11, 12].map(n => `<button type="button" class="tt-clsk" data-c="${n}" aria-pressed="false"><small>clasa</small><b>a ${n}-a</b></button>`).join('');
    return `<section class="tt-new" aria-labelledby="ttNewT">
      <div class="tt-new__h">${pic('class/cod', 56)}<div><h2 id="ttNewT">Link nou pentru un elev</h2><p>Trimiți linkul părintelui, elevul face testul fără cont, iar rezultatul apare aici, pe numele lui.</p></div></div>
      <form class="tt-form" id="ttForm" autocomplete="off" novalidate>
        <div class="tt-f"><label for="ttName">Numele elevului <i class="tt-req">obligatoriu</i></label><input class="ax-input" id="ttName" maxlength="40" placeholder="Prenume și nume"></div>
        <div class="tt-f"><span class="tt-lab" id="ttClsL">Alege clasa <i class="tt-req">obligatoriu</i></span><div class="tt-cls" id="ttCls" role="group" aria-labelledby="ttClsL">${keys}</div><small class="tt-clsnote">Testul e gata pentru clasele a 7-a, a 8-a, a 9-a și a 10-a. Pentru celelalte clase elevul vede că testul se pregătește și nu poate începe.</small></div>
        <div class="tt-f"><label for="ttPhone">Telefonul părintelui <i class="tt-req">obligatoriu</i></label><input class="ax-input" id="ttPhone" inputmode="tel" maxlength="20" placeholder="+373 69 123 456"></div>
        <div class="tt-new__f">
          <button type="submit" class="ax-btn tt-go tt-go--lg" id="ttMake" disabled>${ico('plus', 16)} Creează linkul</button>
          <span class="tt-hint" id="ttHint" role="status" aria-live="polite"></span>
        </div>
      </form>
      <div id="ttMade" aria-live="polite"></div>
    </section>`;
  }
  function syncForm() {
    const root = mount && mount.root; if (!root) return;
    const btn = root.querySelector('#ttMake'), hint = root.querySelector('#ttHint'); if (!btn) return;
    const phone = normPhone(F.phone);
    const problems = [];
    if (!nameOk(F.name)) problems.push('numele elevului');
    if (!F.cls) problems.push('clasa');
    if (phone === '') problems.push('telefonul părintelui');
    const phoneBad = phone === null;   // typed, but not a phone
    btn.disabled = problems.length > 0 || phoneBad;
    hint.className = 'tt-hint' + (btn.disabled ? '' : ' is-ok');
    hint.textContent = phoneBad ? 'Telefonul nu pare corect: 8 cifre care încep cu 6 sau 7, sau +373 și cele 8 cifre.'
      : problems.length ? 'Mai lipsește: ' + problems.join(', ').replace(/, ([^,]*)$/, ' și $1') + '. Fără ele nu găsești elevul și nu poți suna părintele după test.' : 'Totul e completat. Elevul poate face testul de cel mult 3 ori cu acest link.';
    root.querySelectorAll('#ttCls .tt-clsk').forEach(k => k.setAttribute('aria-pressed', String(Number(k.dataset.c) === F.cls)));
  }
  function bindForm() {
    const root = mount.root, f = root.querySelector('#ttForm'); if (!f) return;
    f.querySelector('#ttName').addEventListener('input', e => { F.name = e.target.value; syncForm(); });
    f.querySelector('#ttPhone').addEventListener('input', e => { F.phone = e.target.value; syncForm(); });
    f.querySelector('#ttCls').addEventListener('click', e => { const k = e.target.closest('.tt-clsk'); if (!k) return; F.cls = Number(k.dataset.c); syncForm(); });
    f.addEventListener('submit', async ev => {
      ev.preventDefault();
      syncForm();
      const btn = f.querySelector('#ttMake'); if (btn.disabled) return;
      const phone = normPhone(F.phone), name = cleanName(F.name), cls = F.cls;
      btn.disabled = true;
      try {
        const { data, error } = await sb().rpc('level_test_create_link', { p_name: name, p_class: cls, p_phone: phone });
        if (error) throw error;
        lastLink = { code: data, name, cls, phone: phone || '' };
        F.name = ''; F.cls = 0; F.phone = '';
        f.querySelector('#ttName').value = ''; f.querySelector('#ttPhone').value = '';
        syncForm();
        paintMade(true);
        await load(true);
      } catch (e) {
        const m = String((e && e.message) || e || '');
        U.toast('Nu am putut crea linkul: ' + (/bad-name/.test(m) ? 'numele nu e valid.' : /bad-class/.test(m) ? 'alege clasa.' : /bad-phone/.test(m) ? 'telefonul părintelui lipsește sau nu e valid.' : esc(m)), 'warn');
        syncForm();
      }
    });
  }
  function paintMade(scroll) {
    const box = mount && mount.root.querySelector('#ttMade'); if (!box) return;
    if (!lastLink) { box.innerHTML = ''; return; }
    const url = linkUrl(lastLink.code);
    box.innerHTML = `<div class="tt-made" role="status">
      <i class="tt-made__sp tt-made__sp--a" aria-hidden="true"></i><i class="tt-made__sp tt-made__sp--b" aria-hidden="true"></i><i class="tt-made__sp tt-made__sp--c" aria-hidden="true"></i>
      <span class="tt-made__owl">${owlHTML('happy', '', true)}</span>
      <div class="tt-made__b">
        <p class="tt-made__t"><b>Linkul pentru ${esc(first(lastLink.name))}, ${esc(clsText(lastLink.cls))}, e gata!</b></p>
        <p class="tt-made__s">Trimite-l părintelui, la ${esc(lastLink.phone)}. Când elevul termină testul, rezultatul apare mai jos, la „De sunat”.</p>
        <input class="ax-input tt-url" type="text" readonly value="${esc(url)}" aria-label="Link" onfocus="this.select()">
        <div class="tt-made__k">
          <button type="button" class="ax-btn tt-go" data-copy="${esc(url)}" data-name="${esc(lastLink.name)}" data-what="msg">${ico('copy', 16)} Copiază mesajul</button>
          <button type="button" class="ax-btn" data-copy="${esc(url)}" data-what="url">${ico('copy', 16)} Copiază doar linkul</button>
        </div>
      </div></div>`;
    bindCopy(box);
    if (scroll) { try { box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) { /* old browser */ } }
  }
  function bindCopy(scope) {
    scope.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
      const url = b.dataset.copy;
      const msg = b.dataset.what !== 'url';
      copy(msg ? message(b.dataset.name, url) : url, msg ? 'Mesajul e copiat.' : 'Linkul e copiat.');
      if (b.classList.contains('is-copied')) return;
      const label = b.innerHTML;
      b.classList.add('is-copied'); b.innerHTML = ico('circle-check', 16) + ' Copiat';
      setTimeout(() => { b.classList.remove('is-copied'); b.innerHTML = label; }, 1700);
    }));
  }

  /* ---- hero and figures: updated in place, so the owl does not restart at every refresh ---- */
  const lastNums = {};
  function tween(el, to) {
    if (!el) return;
    const key = el.dataset.k, from = lastNums[key] == null ? 0 : lastNums[key];
    lastNums[key] = to;
    if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = String(to); return; }
    const t0 = performance.now(), dur = 700;
    (function step(t) { const p = Math.min(1, (t - t0) / dur); el.textContent = String(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); })(t0);
  }
  function heroState(nou, free, total) {
    if (C.status === 'loading') return { k: 'load', mood: 'load', t: 'Citesc rezultatele...', s: 'Un moment.' };
    if (nou > 0) return { k: 'nou' + nou, mood: 'happy', t: nou === 1 ? 'Ai un rezultat nou de sunat!' : 'Ai ' + nou + ' rezultate noi de sunat!', s: 'Sună părintele și apasă „Am contactat”, ca să știe și colegii că e rezolvat.' };
    if (free > 0) return { k: 'free' + free, mood: 'think', t: 'Aștept ' + (free === 1 ? 'un test' : free + ' teste'), s: 'Linkurile sunt trimise. Rezultatul apare aici imediat ce elevul termină.' };
    if (total > 0) return { k: 'zero', mood: 'idle', t: 'Totul e la zi', s: 'Nu mai e nimic de sunat. Poți face un link nou pentru următorul elev.' };
    return { k: 'none', mood: 'idle', t: 'Hai să facem primul link!', s: 'Scrii numele și clasa elevului, iar părintele primește un link pentru test.' };
  }
  function paintHero(nou, free, gata) {
    const hero = mount.root.querySelector('#ttHero'), stats = mount.root.querySelector('#ttStats'); if (!hero || !stats) return;
    const st = heroState(nou.length, free.length, C.tests.length);
    if (hero.dataset.k !== st.k) {
      const had = !!hero.dataset.k; hero.dataset.k = st.k;
      hero.innerHTML = `<div class="tt-hero__sp" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <div class="tt-hero__say${had ? ' is-pop' : ''}"><b>${esc(st.t)}</b><span>${esc(st.s)}</span></div>
        <div class="tt-hero__owl">${owlHTML(st.mood)}</div>`;
    }
    if (!stats.dataset.ready) {
      stats.dataset.ready = '1';
      stats.innerHTML = [['call', 'profile/telefon', 'De sunat', 'ttCall'], ['links', 'class/cod', 'Linkuri fără test', 'ttLinks'], ['done', 'gamification/bifa', 'Contactate', 'ttDone']].map(([k, ic, lab, sec], i) =>
        `<button type="button" class="tt-stat tt-stat--${k} tt-in" style="--i:${i}" data-sec="${sec}">${pic(ic, 46)}<b data-k="${k}">0</b><span>${lab}</span></button>`).join('');
      stats.querySelectorAll('[data-sec]').forEach(b => b.addEventListener('click', () => {
        const d = mount.root.querySelector('#' + b.dataset.sec); if (!d) return;
        d.open = true; openSec[b.dataset.sec] = true;
        try { d.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); } catch (e) { /* old browser */ }
      }));
    }
    tween(stats.querySelector('[data-k=call]'), nou.length);
    tween(stats.querySelector('[data-k=links]'), free.length);
    tween(stats.querySelector('[data-k=done]'), gata.length);
    stats.querySelector('.tt-stat--call').classList.toggle('is-hot', nou.length > 0);
  }

  function paint() {
    if (!mount) return;
    const body = mount.root.querySelector('#ttBody'), stamp = mount.root.querySelector('#ttStamp');
    if (!body) return;
    const nou = C.tests.filter(x => x.status === 'nou'), gata = C.tests.filter(x => x.status === 'contactat');
    const used = new Set(C.tests.map(x => x.link_code).filter(Boolean));
    const free = C.links.filter(l => !used.has(l.code));
    paintHero(nou, free, gata);
    if (C.status === 'loading' && !C.tests.length) { body.innerHTML = `<div class="tt-empty">${scene('load', 'class/orar')}<b>Se încarcă...</b></div>`; return; }
    if (C.status === 'error') { body.innerHTML = `<p class="st-note st-note--bad">${esc(C.error)}</p>`; return; }
    /* keep what is typed in the notes while the list refreshes */
    const keep = {};
    body.querySelectorAll('[data-note]').forEach(i => { if (i.value) keep[i.dataset.note] = i.value; });
    body.classList.toggle('tt-anim', !!mount.anim);
    body.innerHTML =
      section('De sunat', 'ttCall', 'profile/telefon', nou.map(cardHTML).join(''), nou.length,
        empty(C.tests.length ? 'happy' : 'sleep', 'gamification/bifa', C.tests.length ? 'Ai sunat pe toată lumea!' : 'Niciun rezultat încă', C.tests.length ? 'Când un elev termină testul, rezultatul apare aici.' : 'Când un elev termină testul făcut pe un link, rezultatul apare aici, cu notă și contactul părintelui.')) +
      section('Linkuri fără rezultat', 'ttLinks', 'class/cod', free.map(linkRow).join(''), free.length,
        empty('idle', 'class/cod', C.links.length ? 'Toate linkurile au fost folosite' : 'Încă nu ai trimis niciun link', C.links.length ? 'Fiecare link trimis a adus un rezultat.' : 'Fă primul link mai sus și trimite-l unui părinte.')) +
      section('Contactate', 'ttDone', 'gamification/bifa', gata.slice(0, 40).map(cardHTML).join(''), gata.length,
        empty('idle', 'class/teme', 'Nimic contactat încă', 'Rezultatele pe care le marchezi „Am contactat” se mută aici.', 'book'));
    mount.anim = false;
    body.querySelectorAll('details.st-sec').forEach(d => d.addEventListener('toggle', () => { openSec[d.id] = d.open; }));
    body.querySelectorAll('[data-note]').forEach(i => { if (keep[i.dataset.note]) i.value = keep[i.dataset.note]; });
    if (stamp) stamp.textContent = 'Citit la ' + new Date().toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });

    body.querySelectorAll('[data-mark]').forEach(b => b.addEventListener('click', () => {
      b.disabled = true;
      const note = b.dataset.mark === 'contacted' ? (body.querySelector(`[data-note="${b.dataset.id}"]`) || {}).value : '';
      mark(b.dataset.id, b.dataset.mark, note);
    }));
    bindCopy(body);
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
      mount.anim = true;
      for (const k of Object.keys(lastNums)) delete lastNums[k];
      root.innerHTML = `
        <header class="ax-head">
          <div class="ax-head__t">
            <span class="ax-plate">${window.AdminUI.pic('teste', 56)}</span>
            <div><h1 class="ax-h1">Teste de nivel</h1><span class="ax-sub" id="ttStamp"></span></div>
          </div>
          <div class="ax-head__keys"><button type="button" class="ax-btn ax-btn--sm" id="ttReload">${ico('refresh-cw', 16)} Reîncarcă</button></div>
        </header>
        <div class="tt-hero" id="ttHero" aria-live="polite"></div>
        <div class="tt-stats" id="ttStats"></div>
        ${formHTML()}
        <div id="ttBody" aria-live="polite"></div>`;
      bindForm(); syncForm(); paintMade(false);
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
