/* ============================================================
   Admin console: Profil (the person who is signed in: a manager or the admin)
   ============================================================
   Three blocks: the account (the name shown in the console and the official name from the registers, which only the admin changes), Telegram
   (connect and disconnect, the same one-time code as the teacher's profile) and, for a manager, a few numbers about their own students.
   Data: auth.updateUser (the name shown), sync_own_profile_identity, telegram_bot / telegram_links, telegram_link_code, telegram_unlink,
   manager_my_stats (migration 20261105100000_profil_manager.sql). URL: #profil
   ============================================================ */
(function () {
  'use strict';
  const U = window.AdminUI;
  const { esc, ico, nf } = U;
  const sb = () => window.BMAuth && window.BMAuth.supabase;
  const isMgr = () => !!(window.AdminAccess && window.AdminAccess.manager);

  function initials(name) {
    const p = String(name || '').trim().split(/\s+/);
    return ((p[0] || '?')[0] + (p[1] ? p[1][0] : '')).toUpperCase();
  }

  /* The photo is the SAME one as on the site: auth user_metadata.custom_avatar_url, file avatars/<user id>.jpg (see js/profile-page.js). One place, so the two
     can never differ. Without a photo the console shows the initials, as before. */
  const photoUrl = () => (window.BMAuth && window.BMAuth.avatarUrl && window.BMAuth.avatarUrl()) || '';
  const avatarInner = (name, url) => url ? `<img src="${esc(url)}" alt="" decoding="async">` : esc(initials(name));
  function compress(file, maxDim) {
    return new Promise((resolve, reject) => {
      const img = new Image(), obj = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(obj);
        let w = img.width, h = img.height;
        if (w > h) { if (w > maxDim) { h = Math.round(h * maxDim / w); w = maxDim; } } else if (h > maxDim) { w = Math.round(w * maxDim / h); h = maxDim; }
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        cv.toBlob(b => b ? resolve(b) : reject(new Error('Imaginea nu a putut fi pregătită.')), 'image/jpeg', 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(obj); reject(new Error('Fișierul nu e o imagine pe care o pot citi.')); };
      img.src = obj;
    });
  }

  let stats = { status: 'idle', data: null, error: '' };
  let tgPoll = null;
  const stopPoll = () => { if (tgPoll) { clearInterval(tgPoll); tgPoll = null; } };

  /* ---- the account ---- */
  function accountHTML(a) {
    const name = a.displayName(), email = (a.user && a.user.email) || '';
    const role = isMgr() ? 'Manager' : 'Administrator';
    return `<section class="pr-card" aria-labelledby="prAccT">
      <h2 class="pr-h" id="prAccT">Contul tău</h2>
      <div class="pr-who">
        <span class="pr-avatar" id="prAvatar" aria-hidden="true">${avatarInner(name, photoUrl())}</span>
        <div><b id="prWho">${esc(name)}</b><span class="ax-sub">${esc(role)}${email ? ' · ' + esc(email) : ''}</span></div>
      </div>
      <div class="pr-photo">
        <input type="file" id="prPhotoIn" accept="image/*" hidden>
        <button type="button" class="ax-btn" id="prPhotoBtn"><img class="pr-btnico" src="assets/images/profile/btn-camera.svg" alt="" width="22" height="22"> Schimbă poza</button>
        <div class="pr-err" id="prPhotoErr" role="alert"></div>
      </div>
      ${isMgr() ? `<div class="pr-f pr-f--ro"><span>Numele tău real</span><b>${esc(name)}</b></div>
      <p class="pr-note">Îl scrii o singură dată, la prima intrare. După aceea îl poate schimba doar administratorul: scrie-i dacă trebuie corectat.</p>` : `<div class="pr-namebox" id="prNameBox">
        <div class="pr-view">
          <div class="pr-f pr-f--ro"><span>Numele afișat</span><b id="prNameShown">${esc(name)}</b></div>
          <p class="pr-note">Așa te vede platforma, în meniu și în salut. Nu schimbă numele din registre.</p>
          <div class="pr-keys"><button type="button" class="ax-btn" id="prNameEdit"><img class="pr-btnico" src="assets/images/profile/btn-editeaza.svg" alt="" width="22" height="22"> Schimbă numele</button></div>
        </div>
        <form class="pr-form" id="prNameForm" novalidate>
          <label class="pr-f"><span>Numele afișat</span><input class="ax-input" id="prName" name="name" maxlength="80" autocomplete="name" value="${esc(name)}"></label>
          <div class="pr-err" id="prNameErr" role="alert"></div>
          <div class="pr-keys">
            <button type="submit" class="ax-btn ax-btn--primary" id="prNameSave" disabled>${ico('check', 16)} Salvează numele</button>
            <button type="button" class="ax-btn" id="prNameCancel">Anulează</button>
          </div>
        </form>
      </div>`}
      <div class="pr-official" id="prOfficial"></div>
    </section>`;
  }

  function officialHTML() {
    if (!isMgr()) return '';
    if (stats.status === 'loading' || stats.status === 'idle') return '<p class="pr-note">Se citește numele oficial…</p>';
    const n = stats.data && stats.data.official_name;
    if (stats.status === 'error' || stats.data === null) return '<p class="pr-note">Nu am putut citi numele oficial.</p>';
    return `<div class="pr-f pr-f--ro"><span>Numele oficial, din registre</span><b>${n ? esc(n) : 'Încă nesetat'}</b></div>
      <p class="pr-note">${n ? 'Elevii înscriși de tine apar în registre cu acest nume. Îl schimbă doar administratorul, ca să nu se rupă legătura cu ei: scrie-i dacă trebuie corectat.' : 'Administratorul îl pune la aprobarea contului. Până atunci nu apar elevii și schimbările tale.'}</p>`;
  }

  const squash = s => String(s || '').replace(/\s+/g, ' ').trim();
  function closeNameEdit(root) {
    const box = root.querySelector('#prNameBox'); if (box) box.classList.remove('is-edit');
    const err = root.querySelector('#prNameErr'); if (err) err.textContent = '';
  }
  async function saveName(root) {
    const input = root.querySelector('#prName'), err = root.querySelector('#prNameErr'), btn = root.querySelector('#prNameSave');
    const v = squash(input.value);
    err.textContent = '';
    if (btn.disabled) return;                                       // a second press while saving, or nothing changed
    if (v === squash(root.querySelector('#prWho').textContent)) { closeNameEdit(root); return; }
    if (v.length < 3) { err.textContent = 'Scrie numele întreg (cel puțin 3 litere).'; input.focus(); return; }
    btn.disabled = true;
    try {
      const { error } = await sb().auth.updateUser({ data: { full_name: v } });
      if (error) throw error;
      try { await sb().rpc('sync_own_profile_identity', { p_display_name: v, p_avatar_url: window.BMAuth.avatarUrl ? window.BMAuth.avatarUrl() : null }); } catch (e) { /* the sign-in sync does it next time */ }
      root.querySelector('#prWho').textContent = v;
      const side = document.querySelector('.ax-sign__user b'), av = document.querySelector('.ax-sign__avatar');
      if (!photoUrl()) { root.querySelector('#prAvatar').textContent = initials(v); if (av) av.textContent = initials(v); }
      if (side) side.textContent = v;
      input.value = v;
      const shown = root.querySelector('#prNameShown'); if (shown) shown.textContent = v;
      closeNameEdit(root);
      U.toast('Numele a fost salvat.', 'ok');
    } catch (e) {
      err.textContent = 'Nu am putut salva numele: ' + String((e && e.message) || e).slice(0, 160);
      btn.disabled = false;
    }
  }

  async function savePhoto(root, file) {
    const err = root.querySelector('#prPhotoErr'), btn = root.querySelector('#prPhotoBtn'), a = window.BMAuth;
    err.textContent = '';
    if (!file) return;
    if (!/^image\//.test(file.type)) { err.textContent = 'Alege o imagine (JPG, PNG, WebP).'; return; }
    if (file.size > 15 * 1024 * 1024) { err.textContent = 'Imaginea e prea mare (cel mult 15 MB).'; return; }
    btn.disabled = true;
    try {
      const blob = await compress(file, 500), path = a.user.id + '.jpg';
      const up = await sb().storage.from('avatars').upload(path, blob, { contentType: 'image/jpeg', upsert: true });
      if (up.error) throw up.error;
      // the same address every time: a changing query string makes the browser fetch the new picture (the site does the same)
      const url = sb().storage.from('avatars').getPublicUrl(path).data.publicUrl + '?v=' + Date.now();
      const { error } = await sb().auth.updateUser({ data: { custom_avatar_url: url } });
      if (error) throw error;
      try { localStorage.removeItem('prof_avatar_v1'); } catch (e) { /* not important */ }
      try { await sb().rpc('sync_own_profile_identity', { p_display_name: a.displayName(), p_avatar_url: url }); } catch (e) { /* the next sign-in does it */ }
      const name = a.displayName();
      root.querySelector('#prAvatar').innerHTML = avatarInner(name, url);
      const side = document.querySelector('.ax-sign__avatar'); if (side) side.innerHTML = avatarInner(name, url);
      U.toast('Poza a fost schimbată. O vezi și pe site.', 'ok');
    } catch (e) {
      err.textContent = 'Nu am putut schimba poza: ' + String((e && e.message) || e).slice(0, 160);
    }
    btn.disabled = false;
  }

  /* ---- Telegram ---- */
  function telegramHTML() {
    return `<section class="pr-card" id="prTelegram" aria-labelledby="prTgT">
      <h2 class="pr-h pr-h--ico" id="prTgT"><img class="pr-ico" src="assets/images/profile/telegram.svg" alt="" width="40" height="40"><span>Telegram</span></h2>
      <p class="pr-note pr-note--lead">${isMgr() ? 'Botul Teorema îți arată în Telegram lecțiile de azi, startele de sunat, schimbările și testele de nivel.' : 'Botul Teorema îți răspunde în Telegram: lecțiile de azi, startele, schimbările, testele de nivel, grupele, starea registrelor.'}</p>
      <p class="pr-note" id="tgNote">Se verifică…</p>
      <div id="tgBox"></div>
    </section>`;
  }

  async function wireTelegram(root) {
    const note = root.querySelector('#tgNote'), box = root.querySelector('#tgBox');
    if (!note || !box) return;
    const c = sb(), uid = window.BMAuth.user && window.BMAuth.user.id;
    const mgr = isMgr();
    const state = async () => {
      const [b, l] = await Promise.all([
        c.from('telegram_bot').select('username').eq('id', 1).maybeSingle(),
        c.from('telegram_links').select('username, linked_at').eq('user_id', uid).maybeSingle()
      ]);
      return { bot: b.error ? null : (b.data && b.data.username) || null, link: l.error ? null : l.data || null, missing: !!(b.error || l.error) };
    };
    const paint = async () => {
      stopPoll();
      if (!root.contains(note)) return;
      let s;
      try { s = await state(); } catch (e) { s = { missing: true }; }
      note.classList.remove('pr-tgok');
      if (!s.bot || s.missing) {
        note.textContent = 'Botul de Telegram nu e pornit încă. Când e gata, apare aici butonul de conectare.';
        box.innerHTML = '';
        return;
      }
      if (s.link) {
        note.classList.add('pr-tgok');
        note.innerHTML = `<img class="pr-tgok__tick" src="assets/images/gamification/bifa.svg" alt="" width="30" height="30"><span><span class="pr-tgok__t">Telegram e conectat</span>${s.link.username ? `<b class="pr-tgok__n">@${esc(s.link.username)}</b>` : ''}</span>`;
        box.innerHTML = `<div class="pr-keys"><button type="button" class="ax-btn" id="tgOff">Deconectează Telegram</button></div>`;
        box.querySelector('#tgOff').addEventListener('click', async e => {
          e.currentTarget.disabled = true;
          try { await c.rpc('telegram_unlink'); } catch (err) { /* shown again below */ }
          paint();
        });
        return;
      }
      note.textContent = 'Conectează Telegram: apeși butonul, se deschide botul, apeși Start și contul e legat.';
      box.innerHTML = `<div class="pr-keys"><button type="button" class="ax-btn ax-btn--primary" id="tgOn"><img class="pr-btnico" src="assets/images/profile/telegram.svg" alt="" width="22" height="22"> Conectează Telegram</button></div><p class="pr-note" id="tgHow" hidden></p>`;
      box.querySelector('#tgOn').addEventListener('click', async e => {
        const btn = e.currentTarget; btn.disabled = true;
        const how = box.querySelector('#tgHow');
        try {
          const { data, error } = await c.rpc('telegram_link_code');
          if (error || !data) throw error || new Error('cod');
          const url = 'https://t.me/' + encodeURIComponent(s.bot) + '?start=' + encodeURIComponent(data);
          window.open(url, '_blank', 'noopener');
          how.hidden = false;
          how.innerHTML = 'Am deschis Telegram. Apasă <b>Start</b> acolo. Dacă nu s-a deschis, <a class="pr-link" href="' + esc(url) + '" target="_blank" rel="noopener">folosește acest link</a> (ține 15 minute).';
          const until = Date.now() + 15 * 60 * 1000;
          tgPoll = setInterval(async () => {
            if (Date.now() > until || !root.contains(note)) { stopPoll(); btn.disabled = false; return; }
            try { const x = await state(); if (x.link) paint(); } catch (err) { /* the next try */ }
          }, 3000);
        } catch (err) {
          btn.disabled = false;
          how.hidden = false;
          how.textContent = /Doar profesorii|not authorized|42501/i.test(String((err && err.message) || '')) ? 'Contul tău nu poate conecta Telegram încă: rulează migrarea 20261105100000_profil_manager.sql sau cere administratorului.' : 'Nu am putut face codul. Încearcă din nou peste câteva secunde.';
        }
      });
    };
    paint();
  }

  /* ---- numbers about the manager's own students ---- */
  function statsHTML() {
    if (!isMgr()) return '';
    const d = stats.data;
    let body;
    if (stats.status === 'error') body = `<p class="pr-note pr-note--bad">${esc(stats.error)}</p>`;
    else if (stats.status !== 'ready') body = '<p class="pr-note">Se încarcă…</p>';
    else if (!d || !d.official_name) body = '<p class="pr-note">Apar după ce administratorul îți pune numele oficial, cel din registre.</p>';
    else {
      const cells = [
        ['users', 'Elevi înscriși', d.students, 'activi, la oră de probă sau în înlocuire'],
        ['circle-check', 'Activi', d.active, 'cu statut Activ în registru'],
        ['clock', 'La oră de probă', d.trial, 'încă nu au plătit'],
        ['grid', 'Grupe', d.groups, 'în care ai elevi'],
        ['wallet', 'Cu sold negativ', d.negative, 'au de plătit']
      ];
      body = `<div class="ax-stats pr-stats">${cells.map(([i, k, v, s], n) => `
        <div class="ax-stat" style="--pg:var(--ax-c-${['elevi', 'inscriere', 'disponibilitate', 'orar', 'starturi'][n]})">
          <span class="ax-stat__k">${ico(i, 16)} ${esc(k)}</span>
          <span class="ax-stat__v">${nf.format(Number(v) || 0)}</span>
          <span class="ax-stat__s">${esc(s)}</span>
        </div>`).join('')}</div>`;
    }
    return `<section class="pr-sect" aria-labelledby="prStT"><h2 class="pr-h" id="prStT">Elevii tăi</h2>${body}</section>`;
  }

  async function loadStats(root) {
    if (!isMgr()) return;
    stats = { status: 'loading', data: null, error: '' };
    paintStats(root);
    try {
      const { data, error } = await sb().rpc('manager_my_stats');
      if (error) throw error;
      stats = { status: 'ready', data: data || null, error: '' };
    } catch (e) {
      const m = String((e && e.message) || e || '');
      stats = { status: 'error', data: null, error: /function|does not exist|schema cache/i.test(m) ? 'Numerele nu există încă: rulează migrarea 20261105100000_profil_manager.sql.' : 'Nu am putut citi numerele: ' + m.slice(0, 160) };
    }
    paintStats(root);
  }
  function paintStats(root) {
    const off = root.querySelector('#prOfficial'), st = root.querySelector('#prStats');
    if (off) off.innerHTML = officialHTML();
    if (st) st.innerHTML = statsHTML();
  }

  /* ---- the registers: read them now (admin only; a manager has no registers page) ---- */
  function syncHTML() {
    if (isMgr()) return '';
    return `<section class="pr-card" id="prSync" aria-labelledby="prSyT">
      <h2 class="pr-h pr-h--ico" id="prSyT"><img class="pr-ico" src="assets/images/admin/sincronizare.svg" alt="" width="40" height="40"><span>Registrele</span></h2>
      <p class="pr-note pr-note--lead">Registrele din Google Sheets se citesc singure, în fiecare minut. Dacă tocmai ai schimbat ceva și vrei să vezi acum, le citești de aici.</p>
      <p class="pr-note" id="prSyLast">Se verifică…</p>
      <div class="pr-keys"><button type="button" class="ax-btn ax-btn--primary" id="prSyBtn">${ico('refresh-cw', 16)} Sincronizează acum</button></div>
    </section>`;
  }
  function ago(iso) {
    if (!iso) return 'încă nu s-a citit niciun registru';
    const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
    if (m < 1) return 'chiar acum';
    if (m < 60) return 'acum ' + m + (m === 1 ? ' minut' : ' minute');
    const h = Math.round(m / 60);
    if (h < 24) return 'acum ' + h + (h === 1 ? ' oră' : ' ore');
    const d = Math.round(h / 24);
    return 'acum ' + d + (d === 1 ? ' zi' : ' zile');
  }
  async function syncLast(root) {
    const el = root.querySelector('#prSyLast'); if (!el) return;
    try {
      const { data, error } = await sb().from('reg_workbooks').select('last_synced_at').eq('enabled', true);
      if (error) throw error;
      const last = (data || []).reduce((m, w) => (w.last_synced_at && (!m || w.last_synced_at > m) ? w.last_synced_at : m), null);
      el.textContent = (data && data.length ? 'Ultima citire: ' : 'Registre: ') + (data && data.length ? ago(last) : 'niciun registru adăugat încă') + '.';
    } catch (e) { el.textContent = ''; }
  }
  async function syncAll(root) {
    const btn = root.querySelector('#prSyBtn'); if (!btn || btn.disabled) return;
    const label = btn.innerHTML;
    btn.disabled = true;
    try {
      const { data: books, error } = await sb().from('reg_workbooks').select('id').eq('enabled', true);
      if (error) throw error;
      if (!books || !books.length) { U.toast('Nu e niciun registru adăugat încă.', 'warn'); return; }
      let read = 0, failed = 0, left = 0;
      for (let i = 0; i < books.length; i++) {
        btn.textContent = 'Se citesc registrele ' + (i + 1) + '/' + books.length + '…';
        let res = null;
        for (let tries = 0; tries < 6; tries++) {
          const r = await sb().functions.invoke('registru-sync', { body: { workbook_id: books[i].id, force: true } });
          if (r.error) throw new Error(/401|403|not authorized/i.test(String(r.error.message || '')) ? 'Contul nu are drept de sincronizare.' : 'Funcția de sincronizare nu răspunde.');
          res = ((r.data && r.data.results) || [])[0] || { status: 'none' };
          if (res.status !== 'deferred') break;
          await new Promise(ok => setTimeout(ok, 15000));          // Google allows about 60 reads a minute: ask again after a short wait
        }
        if (res.status === 'ok' || res.status === 'partial') read++; else if (res.status === 'failed') failed++; else left++;
      }
      U.toast(`${books.length} ${books.length === 1 ? 'registru verificat' : 'registre verificate'}, ${read} ${read === 1 ? 'citit' : 'citite'}${failed ? `, ${failed} cu erori` : ''}${left ? `, ${left} rămase pentru următoarea rulare` : ''}.`, failed || left ? 'warn' : undefined);
      if (window.AdminRegistry && window.AdminRegistry.refresh) { try { await window.AdminRegistry.refresh(); } catch (e) { /* the poll reads it */ } }
    } catch (e) {
      U.toast('Sincronizarea nu a pornit: ' + String((e && e.message) || e).slice(0, 140), 'warn');
    } finally {
      if (root.contains(btn)) { btn.innerHTML = label; btn.disabled = false; syncLast(root); }
    }
  }

  /* ---- the administrators of the platform ---- */
  function sinceText(iso) {
    try { return iso ? new Date(iso).toLocaleDateString('ro-RO', { month: 'long', year: 'numeric' }) : ''; } catch (e) { return ''; }
  }
  function teamHTML(list, failed) {
    let body;
    if (failed) body = '<p class="pr-note">Lista apare după ce rulezi migrarea 20261208100000_lista_administratori.sql.</p>';
    else if (list === null) body = '<p class="pr-note">Se încarcă…</p>';
    else if (!list.length) body = '<p class="pr-note">Nu am găsit niciun administrator.</p>';
    else {
      const me = window.BMAuth && window.BMAuth.user && window.BMAuth.user.id;
      body = `<ul class="pr-team">${list.map(p => `<li class="pr-adm${p.user_id === me ? ' is-me' : ''}">
        <span class="pr-adm__av" aria-hidden="true">${avatarInner(p.name, p.avatar_url)}</span>
        <span class="pr-adm__t"><b>${esc(p.name)}</b><small>Administrator${p.since ? ' din ' + esc(sinceText(p.since)) : ''}</small></span>
      </li>`).join('')}</ul>`;
    }
    return `<section class="pr-sect" aria-labelledby="prTmT"><h2 class="pr-h" id="prTmT">Administratorii platformei${list && list.length ? ` <span class="pr-count">${list.length}</span>` : ''}</h2>${body}</section>`;
  }
  async function loadTeam(root) {
    const box = root.querySelector('#prTeam'); if (!box) return;
    box.innerHTML = teamHTML(null, false);
    try {
      const { data, error } = await sb().rpc('admin_team');
      if (error) throw error;
      if (root.contains(box)) box.innerHTML = teamHTML(data || [], false);
    } catch (e) {
      if (root.contains(box)) box.innerHTML = teamHTML(null, true);
    }
  }

  window.AdminViews.profil = {
    title: 'Profil',
    demo: false,
    icon: 'circle-user',
    render(root) {
      stopPoll();
      const a = window.BMAuth;
      if (!a || !a.user || !sb()) { root.innerHTML = '<p class="pr-note">Nu există o sesiune activă.</p>'; return; }
      root.innerHTML = `
        <header class="ax-head">
          <div class="ax-head__t">
            <span class="ax-plate">${window.AdminUI.pic('profil', 56)}</span>
            <div>
              <h1 class="ax-h1">Profil</h1>
              <p class="ax-sub">Contul tău, Telegram${isMgr() ? ' și numerele elevilor tăi' : ''}.</p>
            </div>
          </div>
        </header>
        <div class="pr-grid">${accountHTML(a)}${telegramHTML()}${syncHTML()}</div>
        <div id="prTeam"></div>
        <div id="prStats"></div>`;
      const nf = root.querySelector('#prNameForm');
      if (nf) {
        const inp = root.querySelector('#prName'), sv = root.querySelector('#prNameSave');
        nf.addEventListener('submit', e => { e.preventDefault(); saveName(root); });
        inp.addEventListener('input', () => { sv.disabled = squash(inp.value) === squash(root.querySelector('#prWho').textContent); });
        root.querySelector('#prNameEdit').addEventListener('click', () => {
          inp.value = squash(root.querySelector('#prWho').textContent); sv.disabled = true;
          root.querySelector('#prNameBox').classList.add('is-edit'); inp.focus(); inp.select();
        });
        root.querySelector('#prNameCancel').addEventListener('click', () => closeNameEdit(root));
      }
      const sb2 = root.querySelector('#prSyBtn'); if (sb2) { sb2.addEventListener('click', () => syncAll(root)); syncLast(root); }
      loadTeam(root);
      const pb = root.querySelector('#prPhotoBtn'), pi = root.querySelector('#prPhotoIn');
      if (pb && pi) { pb.addEventListener('click', () => pi.click()); pi.addEventListener('change', () => { const f = pi.files && pi.files[0]; pi.value = ''; savePhoto(root, f); }); }
      wireTelegram(root);
      loadStats(root);
      paintStats(root);
    }
  };
})();
