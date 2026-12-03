/* ============================================================
   Admin console: Sincronizare (the Google Sheets registers read into the platform)
   ============================================================
   Real data, like Conturi: for every register, when it was last checked and read, how many groups it has, and what went wrong
   (a failed run with its message, or groups that were not stored and why). "Sincronizează acum" calls the registru-sync
   edge function with the admin's own token (the function checks role = 'admin' itself).

   Data: GET /rest/v1/reg_workbooks, reg_groups, reg_sync_runs (RLS: admins see all), POST /functions/v1/registru-sync.
   URL: #sincronizare
   ============================================================ */
(function () {
  'use strict';
  const U = window.AdminUI;
  const { esc, ico, nf, plural } = U;

  const SUPABASE_URL = 'https://tfflpivehrrzmklvcyhe.supabase.co';
  const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRmZmxwaXZlaHJyem1rbHZjeWhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyNDUzNDMsImV4cCI6MjA5NzgyMTM0M30.-gGiOdro6z5vHC23bbKNdHppH1tf2x82GshFIGVCb6w';

  const ST = {
    ok: { cls: 'activ', name: 'La zi' },
    partial: { cls: 'completare', name: 'Cu grupe oprite' },
    failed: { cls: 'inactiv sy-bad', name: 'Eroare' },
    never: { cls: 'inlocuire', name: 'Încă necitit' }
  };

  let C = { status: 'idle' };
  let progress = '';                                           // 'k/n' while every register is being read
  let session = null, mount = null, syncing = null;          // syncing: null | 'all' | workbook id

  function niceError(e) {
    const m = String((e && e.message) || e || '');
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'Nu s-a putut contacta serverul.';
    return m.length > 260 ? m.slice(0, 260) + '…' : m;
  }
  async function get(path) {
    let res;
    try { res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { headers: { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + ((session && session.access_token) || ''), Accept: 'application/json' } }); }
    catch (e) { throw new Error('Nu s-a putut contacta serverul.'); }
    const text = await res.text();
    if (!res.ok) {
      let msg = text;
      try { const j = JSON.parse(text); msg = j.message || j.hint || text; } catch (e) { /* plain text */ }
      if (/relation .* does not exist|schema cache/i.test(msg)) msg = 'Tabelele registrelor nu există încă în baza de date (migrația 20261008120000_registre_sync.sql nu a fost rulată).';
      throw new Error(msg || 'Eroare de server (cod ' + res.status + ').');
    }
    return text ? JSON.parse(text) : [];
  }

  async function rpc(fn, params) {
    let res;
    try { res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + ((session && session.access_token) || ''), 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(params || {}) }); }
    catch (e) { throw new Error('Nu s-a putut contacta serverul.'); }
    const text = await res.text();
    if (!res.ok) {
      let msg = text;
      try { const j = JSON.parse(text); msg = j.message || j.hint || text; } catch (e) { /* plain text */ }
      if (/not authorized/i.test(msg)) msg = 'Contul nu are drept de administrator în baza de date.';
      if (/Could not find the function|schema cache/i.test(msg)) msg = 'Funcția nu există încă în baza de date (migrația 20261008180000_registre_sync_teacher.sql nu a fost rulată).';
      throw new Error(msg || 'Eroare de server (cod ' + res.status + ').');
    }
    return text ? JSON.parse(text) : null;
  }
  const SA_EMAIL = 'registre-sync@mathorizon-registre.iam.gserviceaccount.com';

  /* ---------- formatting ---------- */
  function ago(iso) {
    if (!iso) return 'niciodată';
    const s = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 1000));
    if (s < 45) return 'acum câteva secunde';
    if (s < 3600) return 'acum ' + plural(Math.round(s / 60), 'minut', 'minute');
    if (s < 86400) return 'acum ' + plural(Math.round(s / 3600), 'oră', 'ore');
    return 'acum ' + plural(Math.round(s / 86400), 'zi', 'zile');
  }
  const sheetUrl = id => 'https://docs.google.com/spreadsheets/d/' + encodeURIComponent(id) + '/edit';
  const statusOf = w => (w.last_status && ST[w.last_status] ? w.last_status : 'never');

  /* ---------- load ---------- */
  async function load() {
    C = { status: 'loading' };
    paint();
    try {
      const s = await mount.ctx.auth.supabase.auth.getSession();
      session = s && s.data ? s.data.session : null;
    } catch (e) { session = null; }
    if (!session) { C = { status: 'error', error: 'Nu există o sesiune activă. Deconectează-te și intră din nou în cont.' }; paint(); return; }
    try {
      const [books, groups, runs] = await Promise.all([
        get('reg_workbooks?select=id,spreadsheet_id,title,teacher_name,owner_user_id,school_year_from,enabled,last_synced_at,last_full_sync_at,last_status,last_error,issues&order=teacher_name.asc'),
        get('reg_groups?select=workbook_id,sheet_id,tab&limit=1000'),
        get('reg_sync_runs?select=workbook_id,started_at,detail&status=eq.partial&order=started_at.desc&limit=200')
      ]);
      const groupsBy = {};
      const sheetOf = {};                                      // workbook -> tab name -> sheet id, for the link to a cell
      groups.forEach(g => { groupsBy[g.workbook_id] = (groupsBy[g.workbook_id] || 0) + 1; (sheetOf[g.workbook_id] = sheetOf[g.workbook_id] || {})[g.tab] = g.sheet_id; });
      const skippedBy = {};                                    // the latest partial run of each register: which groups were not stored, and why
      runs.forEach(r => { if (!skippedBy[r.workbook_id]) skippedBy[r.workbook_id] = (r.detail && r.detail.skipped) || []; });
      let cmds = [];
      try { cmds = await get('reg_commands?select=id,workbook_id,type,payload,status,result,created_at&order=created_at.desc&limit=15'); } catch (e) { cmds = null; }   // null: the migration is not run yet
      C = { status: 'ready', loadedAt: new Date(), books, groupsBy, skippedBy, sheetOf, cmds };
    } catch (e) { C = { status: 'error', error: niceError(e) }; }
    paint();
    if (window.AdminShell) window.AdminShell.refreshNav();
  }

  /* ---------- sync now ---------- */
  /* "Sincronizează acum" for everything: each enabled register is read for real (force), one at a time, because a register whose file did not change
     is otherwise skipped and its teacher data (availability, what he teaches) could stay empty. Google allows about 60 reads a minute, so a register the
     function postpones is asked again after a short wait. */
  async function syncAllForced() {
    const books = C.books.filter(w => w.enabled);
    let read = 0, failed = 0, left = 0;
    for (let i = 0; i < books.length; i++) {
      progress = `${i + 1}/${books.length}`; paint();
      let res = null;
      for (let tries = 0; tries < 6; tries++) {
        const r = await fetch(`${SUPABASE_URL}/functions/v1/registru-sync`, {
          method: 'POST',
          headers: { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + ((session && session.access_token) || ''), 'Content-Type': 'application/json' },
          body: JSON.stringify({ workbook_id: books[i].id, force: true })
        });
        if (r.status === 401) throw new Error('Contul nu are drept de administrator pentru sincronizare.');
        const body = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(body.error || 'Eroare de server (cod ' + r.status + ').');
        res = (body.results || [])[0] || { status: 'none' };
        if (res.status !== 'deferred') break;
        await new Promise(ok => setTimeout(ok, 15000));
      }
      if (res.status === 'ok' || res.status === 'partial') read++; else if (res.status === 'failed') failed++; else left++;
    }
    progress = '';
    U.toast(`${plural(books.length, 'registru verificat', 'registre verificate')}, ${plural(read, 'citit', 'citite')}${failed ? `, ${plural(failed, 'cu eroare', 'cu erori')}` : ''}${left ? `, ${plural(left, 'rămas pentru următoarea rulare', 'rămase pentru următoarea rulare')}` : ''}.`, failed || left ? 'warn' : undefined);
  }
  async function syncNow(id) {
    if (syncing) return;
    syncing = id || 'all';
    paint();
    if (!id) {
      try { await syncAllForced(); } catch (e) { progress = ''; U.toast(`Sincronizarea nu a pornit: ${esc(niceError(e))}`, 'warn'); } finally { syncing = null; }
      await load();
      return;
    }
    try {
      let res;
      try {
        res = await fetch(`${SUPABASE_URL}/functions/v1/registru-sync`, {
          method: 'POST',
          headers: { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + ((session && session.access_token) || ''), 'Content-Type': 'application/json' },
          body: JSON.stringify(id ? { workbook_id: id, force: true } : {})
        });
      } catch (e) { throw new Error('Nu s-a putut contacta funcția de sincronizare (nu e pusă în funcțiune sau nu răspunde).'); }
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(res.status === 401 ? 'Contul nu are drept de administrator pentru sincronizare.' : (body.error || 'Eroare de server (cod ' + res.status + ').'));
      const r = body.results || [];
      const read = r.filter(x => x.status === 'ok' || x.status === 'partial').length;
      const failed = r.filter(x => x.status === 'failed').length;
      const deferred = r.filter(x => x.status === 'deferred').length;
      U.toast(`${plural(r.length, 'registru verificat', 'registre verificate')}, ${plural(read, 'citit', 'citite')}${failed ? `, ${plural(failed, 'cu eroare', 'cu erori')}` : ''}${deferred ? `, ${deferred} amânate (limita Google)` : ''}.`, failed ? 'warn' : undefined);
    } catch (e) {
      U.toast(`Sincronizarea nu a pornit: ${esc(niceError(e))}`, 'warn');
    } finally {
      syncing = null;
    }
    await load();
  }

  /* ---------- markup ---------- */
  function statsHTML() {
    const ready = C.status === 'ready', B = ready ? C.books : [];
    const bad = B.filter(w => w.last_status === 'failed').length;
    const stopped = ready ? Object.keys(C.skippedBy).reduce((n, id) => n + ((B.find(w => w.id === id) || {}).last_status === 'partial' ? C.skippedBy[id].length : 0), 0) : 0;
    const last = B.reduce((m, w) => (w.last_synced_at && (!m || w.last_synced_at > m) ? w.last_synced_at : m), null);
    const v = x => (C.status === 'loading' ? '<span class="cn-dots" aria-label="se încarcă">···</span>' : ready ? x : '<span class="cn-na">n/d</span>');
    const items = [
      { k: 'Registre', v: v(nf.format(B.length)), s: ready ? plural(B.filter(w => w.enabled).length, 'activ', 'active') : '', icon: 'book-open' },
      { k: 'Ultima verificare', v: v(ago(last)), s: 'din orice registru', icon: 'clock', small: true },
      { k: 'Cu eroare', v: v(nf.format(bad)), s: bad ? 'Vezi mesajul din tabel' : 'Totul e în regulă', icon: 'alert', warn: bad > 0 },
      { k: 'Grupe oprite', v: v(nf.format(stopped)), s: stopped ? 'Nu s-au salvat, rămâne copia veche' : 'Nicio grupă oprită', icon: 'x', warn: stopped > 0 }
    ];
    return items.map((it, i) => `
      <div class="ax-stat cn-stat${it.warn ? ' is-warn' : ''}" data-arrive style="--i:${i}">
        <span class="ax-stat__k">${ico(it.icon, 16)} ${esc(it.k)}</span>
        <span class="ax-stat__v${it.small ? ' sy-small' : ''}">${it.v}</span>
        <span class="ax-stat__s">${esc(it.s)}</span>
      </div>`).join('');
  }

  const loadingHTML = () => '<div class="ax-panel cn-state" role="status"><b>Se încarcă starea sincronizării…</b><span>Citesc registrele și ultimele rulări din Supabase.</span></div>';
  const errorHTML = msg => `<div class="ax-panel cn-state cn-state--err" role="alert">
      <span class="cn-state__sign" aria-hidden="true">${ico('alert', 20)}</span>
      <b>Nu am putut încărca: ${esc(msg)}</b>
      <span>Datele vin direct din baza de date reală. Verifică conexiunea și sesiunea, apoi încearcă din nou.</span>
      <button type="button" class="ax-btn ax-btn--dark ax-btn--sm" data-reload>${ico('refresh-cw', 16)} Reîncarcă</button>
    </div>`;

  function issuesChip(w) {
    const s = w.issues && w.issues.summary;
    if (!s || (!s.error && !s.warn)) return '';
    return `<button type="button" class="sy-issues" data-issues="${esc(w.id)}">${s.error ? `<b class="sy-bad">${plural(s.error, 'de reparat', 'de reparat')}</b>` : ''}${s.error && s.warn ? ' · ' : ''}${s.warn ? `${plural(s.warn, 'de verificat', 'de verificat')}` : ''} ${ico('arrow-right', 14)}</button>`;
  }

  /* what the checks found in one register: by kind, every item with a link to its cell */
  function openIssues(id) {
    const w = C.books.find(x => x.id === id);
    if (!w || !w.issues || !w.issues.items) return;
    const I = w.issues, byCode = {};
    I.items.forEach(i => { (byCode[i.level + ':' + i.code] = byCode[i.level + ':' + i.code] || []).push(i); });
    const cell = i => {
      const sid = C.sheetOf[w.id] && C.sheetOf[w.id][i.tab];
      const label = [i.tab, i.cell].filter(Boolean).join(' ');
      return sid != null ? `<a href="${sheetUrl(w.spreadsheet_id)}#gid=${sid}${i.cell ? '&range=' + encodeURIComponent(i.cell) : ''}" target="_blank" rel="noopener">${esc(label)}</a>` : esc(label);
    };
    /* one line of "what is this and what to do" for the checks people meet most */
    const HELP = {
      cabinet: 'Orarul filei nu spune în ce cabinet se ține lecția. Se scrie în coloana AC a orarului. O grupă online nu are nevoie de cabinet.',
      manager: 'Numele managerului din fila grupei trebuie să fie în lista din CONFIGURARI, altfel elevul nu se leagă de contul managerului.',
      schedule: 'Orarul din colțul filei (coloanele AA, AB, AC) nu se poate citi: ziua sau ora sunt scrise greșit sau lipsesc.',
      weekday: 'Lecții cu data într-o zi care nu e în orar. Ori data a fost scrisă greșit, ori lecția a fost mutată.',
      phone: 'Telefonul elevului lipsește sau nu are forma 69 123 456.',
      'two-active': 'Același elev apare Activ în două grupe. Într-una trebuie să fie Inactiv sau Transferat.'
    };
    const section = (level, head) => {
      const keys = Object.keys(byCode).filter(k => k.startsWith(level + ':'));
      if (!keys.length) return '';
      const nLevel = keys.reduce((t, k) => t + (I.byCode[k] || byCode[k].length), 0);
      return `<h3 class="sy-h sy-h--${level}"><span>${esc(head)}</span><b>${nf.format(nLevel)}</b></h3>` + keys.map(k => {
        const items = byCode[k], code = k.split(':')[1], total = I.byCode[k] || items.length;
        // the same message is written once; the cells it is about sit under it as links
        const byMsg = new Map();
        items.forEach(i => { if (!byMsg.has(i.msg)) byMsg.set(i.msg, []); byMsg.get(i.msg).push(i); });
        const groups = [...byMsg.entries()].slice(0, 30).map(([msg, list]) => `<div class="sy-grp"><p class="sy-grp__m">${esc(msg)}</p><div class="sy-cells">${list.slice(0, 40).map(i => `<span class="sy-cell">${cell(i)}</span>`).join('')}${list.length > 40 ? `<span class="ax-sub">… și încă ${nf.format(list.length - 40)}</span>` : ''}</div></div>`).join('');
        return `<section class="sy-kind sy-kind--${level}"><header class="sy-kind__h"><b>${esc((I.titles && I.titles[code]) || code)}</b><span class="sy-kind__n">${nf.format(total)}</span></header>${HELP[code] ? `<p class="sy-kind__help">${esc(HELP[code])}</p>` : ''}${groups}${total > items.length ? `<p class="ax-sub">… și încă ${nf.format(total - items.length)} neafișate</p>` : ''}</section>`;
      }).join('');
    };
    U.drawer({
      title: esc(w.teacher_name || 'Registru'),
      sub: esc(`${plural(I.summary.error, 'de reparat', 'de reparat')}, ${plural(I.summary.warn, 'de verificat', 'de verificat')}. ${I.summary.info ? nf.format(I.summary.info) + ' note curățate sau presupuse de importator nu se listează.' : ''}`),
      body: `<div class="sy-issuelist">${section('error', 'De reparat în registru')}${section('warn', 'De verificat')}${I.truncated ? '<p class="ax-sub">Lista e tăiată la primele 400 de probleme.</p>' : ''}</div>`
    });
  }

  /* add a register / change which teacher account sees it */
  async function loadProfs() {
    // read again at every opening: a teacher deleted or approved in Conturi must show up (or vanish) at once, a cached list kept the old one
    let profs;
    try { profs = (await rpc('admin_professor_overview')).filter(p => p.status === 'active'); }
    catch (e) { try { profs = (await rpc('get_all_professors')).filter(p => p.status === 'active'); } catch (e2) { profs = []; } }
    return profs;
  }
  async function openSettings(id) {
    const w = id ? C.books.find(x => x.id === id) : null;
    const list = await loadProfs();
    const d = U.drawer({
      title: w ? 'Setările registrului' : 'Adaugă un registru',
      sub: w ? esc(w.title || w.spreadsheet_id) : 'Un registru Google Sheets al unui profesor.',
      body: `<form class="sy-form" id="syForm">
        ${w ? '' : `<p class="sy-step"><b>Întâi:</b> în Google, partajează registrul cu <code>${esc(SA_EMAIL)}</code> ca <b>Editor</b>, nu Cititor. Fără rolul de Editor platforma nu poate scrie în registru (înscrieri, grupe noi, statuturi), iar fără acces nu îl poate nici citi.</p>
        <label class="sy-f"><span>Link-ul sau id-ul registrului Google</span><input class="ax-input" name="sheet" required placeholder="https://docs.google.com/spreadsheets/d/…" autocomplete="off"></label>`}
        <label class="sy-f"><span>Contul de profesor care îl vede</span>
          <select class="ax-select" name="owner"${w && !w.owner_user_id ? '' : ' required'}><option value=""${w && w.owner_user_id ? '' : ' selected'} disabled hidden>Alege contul profesorului</option>${list.map(p => `<option value="${esc(p.user_id)}"${w && w.owner_user_id === p.user_id ? ' selected' : ''}>${esc(p.official_name || p.full_name || p.email)} · ${esc(p.email || '')}</option>`).join('')}</select></label>
        
        ${w ? `<label class="sy-f sy-check"><input type="checkbox" name="enabled"${w.enabled ? ' checked' : ''}> <span>Registrul se sincronizează</span></label>` : ''}
        <p class="sy-err" id="syErr" role="alert"></p>
      </form>`,
      actions: `<button type="button" class="ax-btn" data-close>Renunță</button><button type="submit" form="syForm" class="ax-btn ax-btn--dark" id="syGo">${w ? 'Salvează' : 'Adaugă și sincronizează'}</button>`
    });
    d.querySelector('#syForm').addEventListener('submit', async ev => {
      ev.preventDefault();
      const f = new FormData(ev.target), go = d.querySelector('#syGo'), err = d.querySelector('#syErr');
      // the account of the teacher is what ties the register to his classes, the Meet link and the Telegram bot: it is required (an old register can still be switched off without one)
      if (!f.get('owner') && !(w && !f.get('enabled'))) { err.textContent = 'Alege contul profesorului: fără el nu apar clasele, linkul Meet și întrebările din Telegram.'; return; }
      go.disabled = true; err.textContent = '';
      try {
        let rid = id;
        if (!w) rid = await rpc('reg_add_workbook', { p_spreadsheet: String(f.get('sheet')), p_teacher: null, p_owner: f.get('owner') || null, p_year: null });
        else {
          await rpc('reg_add_workbook', { p_spreadsheet: w.spreadsheet_id, p_teacher: null, p_owner: f.get('owner') || null, p_year: null });
          await rpc('reg_update_workbook', { p_id: w.id, p_enabled: !!f.get('enabled'), p_clear_owner: !f.get('owner') });
        }
        d.close();
        U.toast(w ? 'Setările au fost salvate.' : 'Registrul a fost adăugat. Se citește acum…');
        await load();
        if (!w) syncNow(rid);
      } catch (e) { err.textContent = niceError(e); go.disabled = false; }
    });
  }

  function tableHTML() {
    if (!C.books.length) return '<div class="ax-panel ax-empty cn-empty"><b>Niciun registru înregistrat.</b>Registrele se adaugă în tabelul reg_workbooks (id-ul fișierului Google).</div>';
    return `<div class="ax-table-wrap"><table class="ax-table cn-table sy-table">
      <thead><tr><th>Registru</th><th>Status</th><th>Verificat</th><th>Citit complet</th><th class="ax-num">Grupe</th><th><span class="cn-vh">Acțiuni</span></th></tr></thead>
      <tbody>${C.books.map((w, i) => {
        const st = ST[statusOf(w)], skipped = w.last_status === 'partial' ? (C.skippedBy[w.id] || []) : [];
        const hint = /403|404|permission|not found/i.test(w.last_error || '') ? `. Verifică dacă registrul e partajat cu ${esc(SA_EMAIL)} (Editor).` : '';
        const note = w.last_status === 'failed' && w.last_error ? `<span class="sy-note sy-note--err">${esc(w.last_error)}${hint}</span>`
          : skipped.length ? `<span class="sy-note">${skipped.map(s => `<b>${esc(s.tab)}</b>: ${esc(s.reason)}`).join('<br>')}</span>` : '';
        const busy = syncing === w.id;
        return `<tr data-arrive style="--i:${i}">
          <td><b class="ax-strong">${esc(w.teacher_name || 'Registru')}</b><span class="ax-sub">${esc(w.title || w.spreadsheet_id)}</span>${note}${issuesChip(w)}</td>
          <td data-l="Status"><span class="ax-st ax-st--${st.cls}"><i class="ax-st__i"></i>${esc(st.name)}</span>${w.enabled ? '' : '<span class="ax-sub">oprit</span>'}</td>
          <td class="cn-nowrap" data-l="Verificat">${esc(ago(w.last_synced_at))}</td>
          <td class="cn-nowrap" data-l="Citit complet">${esc(ago(w.last_full_sync_at))}</td>
          <td class="ax-num" data-l="Grupe">${nf.format(C.groupsBy[w.id] || 0)}</td>
          <td><div class="sy-keys">
            <button type="button" class="ax-btn ax-btn--sm" data-sync="${esc(w.id)}"${syncing ? ' disabled' : ''}>${ico('refresh-cw', 16)} ${busy ? 'Se citește…' : 'Sincronizează'}</button>
            <a class="ax-btn ax-btn--sm" href="${sheetUrl(w.spreadsheet_id)}" target="_blank" rel="noopener">${ico('book-open', 16)} Deschide</a>
            <button type="button" class="ax-btn ax-btn--sm" data-set="${esc(w.id)}">${ico('settings', 16)} Setări</button>
          </div></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>`;
  }

  /* every kind of write the console makes in a register: the name shown in the table, what it means for a person who has not seen the code, and the order of the legend */
  const CMDS = [
    ['ADD_STUDENT', 'Elev adăugat', 'Un elev nou a fost trecut într-o grupă, la Înscriere, cu statutul Oră de probă.'],
    ['NEW_GROUP', 'Grupă nouă', 'S-a creat o filă nouă în registrul profesorului, cu materia, clasa, orarul, cabinetul și primul elev.'],
    ['SET_GROUP', 'Grupă modificată', 'S-a schimbat starea sau orarul unei grupe. Dacă fila e numită după orar, ea se redenumește și ea.'],
    ['TRANSFER', 'Transfer de elev', 'Un elev a trecut în altă grupă. Banii se împart între grupa veche și cea nouă, după formulele din Calculator.'],
    ['SET_STATUS', 'Statut schimbat', 'Statutul unui elev s-a schimbat, de exemplu din Oră de probă în Activ.'],
    ['SET_MANAGER', 'Manager schimbat', 'Altă persoană din echipă răspunde acum de elev.'],
    ['ADD_PAYMENT', 'Plată adăugată', 'O plată (sau un retur) a fost scrisă la un elev, în registrul grupei lui.'],
    ['ADD_DISCOUNT', 'Reducere adăugată', 'O reducere a fost scrisă la un elev.'],
    ['SET_AVAILABILITY', 'Disponibilitate modificată', 'S-a schimbat orarul de disponibilitate al unui profesor sau ce materii și clase predă.'],
    ['REPLACEMENT_CREATE', 'Înlocuire creată', 'Un profesor ține lecția unei grupe a altuia: s-a făcut fila de înlocuire în registrul lui, cu elevii copiați fără bani.'],
    ['REPL_TAKE', 'Bani scoși pentru înlocuire', 'Banii unei lecții ținute de alt profesor au fost scoși din registrul grupei de bază, după ce elevul a fost marcat Prezent sau Absent nemotivat.'],
    ['REPL_MONEY', 'Bani trecuți la înlocuire', 'Aceiași bani au fost puși în fila de înlocuire, la profesorul care a ținut lecția. Dacă prezența se schimbă, banii se întorc.'],
    ['REPL_CLOSE', 'Înlocuire încheiată', 'Toate lecțiile înlocuirii au trecut: fila de înlocuire a devenit Inactivă și și-a golit orarul.'],
    ['REPLACEMENT_CANCEL', 'Înlocuire anulată', 'O înlocuire a fost anulată înainte să înceapă.'],
    ['REPL_TAB_UPDATE', 'Fila de înlocuire actualizată', 'Orarul sau elevii unei înlocuiri existente au fost puse la zi.']
  ];
  const CMD = Object.fromEntries(CMDS.map(c => [c[0], c[1]]));
  const CST = { pending: ['inlocuire', 'În așteptare'], running: ['inlocuire', 'Se scrie'], done: ['activ', 'Scris'], noop: ['activ', 'Era deja așa'], invalid: ['inactiv sy-bad', 'Refuzat'], conflict: ['completare', 'Conflict'], failed: ['inactiv sy-bad', 'Eroare'] };
  const CST_WHY = {
    done: 'Scrierea a fost făcută în registru și verificată prin citire înapoi.',
    noop: 'Registrul avea deja valoarea cerută, așa că nu s-a scris nimic.',
    invalid: 'Cererea nu respectă regulile (de exemplu un format care nu există). Mesajul spune de ce; nu s-a scris nimic.',
    conflict: 'Registrul s-a schimbat între timp, în altă parte. Nu s-a scris nimic, ca să nu se piardă munca cuiva.',
    failed: 'Scrierea nu a reușit (de exemplu o limită a Google). Mesajul spune ce s-a întâmplat.',
    pending: 'Cererea așteaptă la rând.',
    running: 'Se scrie chiar acum.'
  };
  function commandsHTML() {
    if (!C.cmds || !C.cmds.length) return '';
    const name = id => { const w = C.books.find(x => x.id === id); return w ? (w.teacher_name || 'Registru') : 'Registru'; };
    return `<h2 class="sy-h2">Scrieri recente în registre</h2>
      <div class="ax-table-wrap"><table class="ax-table cn-table sy-table">
        <thead><tr><th>Când</th><th>Registru</th><th>Ce</th><th>Status</th></tr></thead>
        <tbody>${C.cmds.map(c => {
          const st = CST[c.status] || ['inactiv', c.status], who = (c.payload && (c.payload.name || (c.payload.student && c.payload.student.name))) || '';
          const r = c.result || {};
          const detail = r.msg ? `<span class="sy-note${c.status === 'failed' || c.status === 'invalid' ? ' sy-note--err' : ''}">${esc(r.msg)}</span>` : (r.column ? `<span class="ax-sub">coloana ${esc(r.column)}</span>` : '');
          return `<tr><td class="cn-nowrap">${esc(ago(c.created_at))}</td><td>${esc(name(c.workbook_id))}</td><td><b class="ax-strong" title="Cod tehnic: ${esc(c.type)}">${esc(CMD[c.type] || c.type)}</b>${who ? `<span class="ax-sub">${esc(who)}</span>` : ''}</td><td><span class="ax-st ax-st--${st[0]}"><i class="ax-st__i"></i>${esc(st[1])}</span>${detail}</td></tr>`;
        }).join('')}</tbody>
      </table></div>
      ${legendHTML()}`;
  }

  /* what every write and every status means, for somebody who did not build it */
  function legendHTML() {
    return `<details class="sy-legend">
      <summary>Ce înseamnă scrierile și statusurile</summary>
      <div class="sy-legend__b">
        <table class="ax-table sy-table"><thead><tr><th>Scrierea</th><th>Ce face</th><th>Cod tehnic</th></tr></thead>
          <tbody>${CMDS.map(c => `<tr><td><b class="ax-strong">${esc(c[1])}</b></td><td>${esc(c[2])}</td><td><code class="sy-code">${esc(c[0])}</code></td></tr>`).join('')}</tbody></table>
        <table class="ax-table sy-table"><thead><tr><th>Status</th><th>Ce înseamnă</th></tr></thead>
          <tbody>${Object.keys(CST_WHY).map(k => `<tr><td><span class="ax-st ax-st--${CST[k][0]}"><i class="ax-st__i"></i>${esc(CST[k][1])}</span></td><td>${esc(CST_WHY[k])}</td></tr>`).join('')}</tbody></table>
      </div>
    </details>`;
  }

  function bodyHTML() {
    if (C.status === 'loading' || C.status === 'idle') return loadingHTML();
    if (C.status === 'error') return errorHTML(C.error);
    return tableHTML() + commandsHTML();
  }

  /* ---------- paint + wiring ---------- */
  const visible = () => mount && mount.root.isConnected && location.hash.slice(1).split('?')[0] === 'sincronizare';
  function paint() {
    if (!visible()) return;
    const r = mount.root;
    r.querySelector('#syStats').innerHTML = statsHTML();
    r.querySelector('#syStamp').textContent = C.status === 'ready' ? 'Încărcat la ' + C.loadedAt.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' }) : '';
    const all = r.querySelector('#syAll'), reload = r.querySelector('#syReload');
    all.disabled = !!syncing || C.status !== 'ready';
    all.innerHTML = `${ico('refresh-cw', 16)} ${syncing === 'all' ? 'Se citesc registrele ' + progress + '…' : 'Sincronizează acum'}`;
    reload.disabled = C.status === 'loading' || !!syncing;
    const box = r.querySelector('#syBody');
    box.innerHTML = bodyHTML();
    box.querySelectorAll('[data-reload]').forEach(b => b.addEventListener('click', load));
    box.querySelectorAll('[data-sync]').forEach(b => b.addEventListener('click', () => syncNow(b.dataset.sync)));
    box.querySelectorAll('[data-issues]').forEach(b => b.addEventListener('click', () => openIssues(b.dataset.issues)));
    box.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => openSettings(b.dataset.set)));
  }

  window.AdminViews.sincronizare = {
    title: 'Sincronizare',
    demo: false,
    icon: 'refresh-cw',
    badge: () => (C.status === 'ready' ? C.books.filter(w => w.last_status === 'failed').length || null : null),
    render(root, ctx) {
      mount = { root, ctx };
      root.innerHTML = `
        <header class="ax-head">
          <div class="ax-head__t">
            <span class="ax-plate">${window.AdminUI.pic('sincronizare', 56)}</span>
            <div>
              <h1 class="ax-h1">Sincronizare</h1>
            </div>
          </div>
          <div class="ax-head__keys">
            <button type="button" class="ax-btn" id="syRooms">${ico('door', 16)} Cabinete</button>
            <button type="button" class="ax-btn" id="syAdd">${ico('plus', 16)} Adaugă registru</button>
            <button type="button" class="ax-btn ax-btn--primary" id="syAll">${ico('refresh-cw', 16)} Sincronizează acum</button>
          </div>
        </header>
        <section class="ax-stats cn-stats" id="syStats" aria-label="Pe scurt"></section>
        <div class="cn-bar">
          <span class="cn-stamp ax-sub" id="syStamp"></span>
          <button type="button" class="ax-btn ax-btn--sm" id="syReload">${ico('refresh-cw', 16)} Reîncarcă</button>
        </div>
        <div id="syBody" aria-live="polite"></div>`;
      root.querySelector('#syAll').addEventListener('click', () => syncNow(null));
      root.querySelector('#syRooms').addEventListener('click', () => { if (window.AdminRooms) window.AdminRooms.open(); });
      root.querySelector('#syAdd').addEventListener('click', () => { if (C.status === 'ready') openSettings(null); });
      root.querySelector('#syReload').addEventListener('click', load);
      if (C.status === 'idle') load(); else paint();
    }
  };
})();
