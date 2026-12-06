/* ============================================================
   Admin console: the data source switch, Demo | Registre
   ============================================================
   Demo: the generated demo data (as always). Registre: the Google Sheets registers, read from the reg_* tables that the registru-sync
   function fills (js/admin/registry-dataset.js turns the rows into the console's own shapes, AdminData.useData puts them in place).
   In Registre the console is read only: a write answers with the 'bm:registry-readonly' event (a toast here) and changes nothing.

   The console starts on Registre and the switch is not shown: the demo data are only reachable with admin.html?demo=1 (then the switch appears and
   the choice is remembered per browser, localStorage bm_admin_source). A failed load never leaves the console half switched: it stays on the demo and says why.
   ============================================================ */
(function () {
  'use strict';
  const D = window.AdminData, U = window.AdminUI;
  const KEY = 'bm_admin_source';
  const SUPABASE_URL = 'https://tfflpivehrrzmklvcyhe.supabase.co';
  const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRmZmxwaXZlaHJyem1rbHZjeWhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyNDUzNDMsImV4cCI6MjA5NzgyMTM0M30.-gGiOdro6z5vHC23bbKNdHppH1tf2x82GshFIGVCb6w';
  const PAGE = 1000;                                   // the most rows the API returns in one answer

  let busy = false;
  let lastT = null;                                   // the tables as last read: a group can be replaced in them without reading everything again
  const GROUP_COLS_BASE = 'id,workbook_id,sheet_id,tab,format_size,state,subject,summer,grade,level,profile,schedule';
  let GROUP_COLS = GROUP_COLS_BASE + ',mode,price';           // mode, price: migration 20261012100000 (the new register format); without it the console reads the groups as before
  const WORKBOOK_COLS_BASE = 'id,spreadsheet_id,title,teacher_name,project,config,teacher_data,enabled,last_full_sync_at';
  let WORKBOOK_COLS = WORKBOOK_COLS_BASE + ',last_change_at';        // last_change_at: migration 20261011100000; without it the console only knows the full reads
  const STUDENT_COLS = 'id,group_id,col,name,phone,manager,status,paid,discount,cost,sold';
  const LESSON_COLS = 'group_id,row_no,date_text,iso,topic,teacher_level,teacher_pay,marks';
  const REPLACEMENT_COLS = 'id,orig_workbook,orig_sheet,repl_workbook,repl_sheet,repl_tab,status,dates,price,size,created_at,closed_at';
  const ITEM_COLS = 'replacement_id,student_key,lesson_row,student_name,student_phone,mark,status,step,error,tries,attempt,tot,ach,red,short,settled_at';
  let stamp = null;                                   // the newest full read of any register, as of the data on screen
  const stampOf = w => [w.last_change_at, w.last_full_sync_at].filter(Boolean).sort().pop() || null;     // the newest thing known about a register
  const latestRead = list => list.reduce((m, w) => { const s = stampOf(w); return s && (!m || s > m) ? s : m; }, null);
  const demoOn = /[?&]demo=1\b/.test(location.search);                 // the demo and its switch only exist behind ?demo=1
  const read = () => { if (!demoOn) return 'registre'; try { return localStorage.getItem(KEY) === 'registre' ? 'registre' : 'demo'; } catch (e) { return 'demo'; } };
  const write = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode */ } };

  async function token() {
    const a = window.BMAuth;
    const s = a && a.supabase ? await a.supabase.auth.getSession() : null;
    const t = s && s.data && s.data.session && s.data.session.access_token;
    if (!t) throw new Error('Nu există o sesiune activă. Deconectează-te și intră din nou în cont.');
    return t;
  }
  async function fetchAll(table, select, order, access, filter) {
    const out = [];
    for (let from = 0; ; from += PAGE) {
      let res;
      try {
        res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=${select}&order=${order}${filter ? '&' + filter : ''}`, { headers: { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + access, Accept: 'application/json', Range: `${from}-${from + PAGE - 1}`, 'Range-Unit': 'items' } });
      } catch (e) { throw new Error('Nu s-a putut contacta serverul.'); }
      const text = await res.text();
      if (!res.ok) {
        let msg = text;
        try { const j = JSON.parse(text); msg = j.message || j.hint || text; } catch (e) { /* plain text */ }
        if (/relation .* does not exist|schema cache/i.test(msg)) msg = 'Tabelele registrelor nu există încă în baza de date (migrațiile din supabase/migrations nu au fost rulate).';
        throw new Error(msg || 'Eroare de server (cod ' + res.status + ').');
      }
      const rows = text ? JSON.parse(text) : [];
      out.push(...rows);
      if (rows.length < PAGE) return out;
    }
  }
  /* the registers; a platform that has not run the newest migration has no last_change_at: the same list without it, and from then on without */
  async function fetchWorkbooks(access, filter) {
    try { return await fetchAll('reg_workbooks', WORKBOOK_COLS, 'teacher_name.asc,id.asc', access, filter); }
    catch (e) {
      if (WORKBOOK_COLS === WORKBOOK_COLS_BASE || !/last_change_at|column/i.test(String(e && e.message))) throw e;
      WORKBOOK_COLS = WORKBOOK_COLS_BASE;
      return fetchAll('reg_workbooks', WORKBOOK_COLS, 'teacher_name.asc,id.asc', access, filter);
    }
  }
  async function fetchGroups(access, filter) {
    try { return await fetchAll('reg_groups', GROUP_COLS, 'workbook_id.asc,sheet_id.asc', access, filter); }
    catch (e) {
      if (GROUP_COLS === GROUP_COLS_BASE || !/mode|price|column/i.test(String(e && e.message))) throw e;
      GROUP_COLS = GROUP_COLS_BASE;
      return fetchAll('reg_groups', GROUP_COLS, 'workbook_id.asc,sheet_id.asc', access, filter);
    }
  }
  async function loadTables() {
    const access = await token();
    const [workbooks, groups, students, lessons] = await Promise.all([
      fetchWorkbooks(access),
      fetchGroups(access),
      fetchAll('reg_students', STUDENT_COLS, 'group_id.asc,col.asc', access),
      fetchAll('reg_lessons', LESSON_COLS, 'group_id.asc,row_no.asc', access)
    ]);
    // read AFTER the groups: a substitute's tab that the cron has just read is always already in this list (the command saves it right after making the tab)
    const [replacements, replacement_items] = await replacementTables(access);
    const console_rooms = await fetchAll('console_rooms', 'num,seats,floor', 'num.asc', access).catch(() => []);        // optional: a platform without the migration has none
    // the students' own phones (the register only holds the parent's): optional, a platform without the migration has none
    const student_phones = await fetchAll('student_phones', 'parent_phone,name_key,student_phone', 'parent_phone.asc,name_key.asc', access).catch(() => []);
    // the invite code of each group's class (the database makes the class when the teacher's account is tied to the register): the manager forwards it to the students
    const classes = await fetchAll('classes', 'reg_group_id,invite_code', 'reg_group_id.asc', access, 'reg_group_id=not.is.null').catch(() => []);
    // the approved managers of the platform, by their official name: they appear in every list of the console (optional: a platform without the migration has none)
    const platform_managers = await rpc('staff_manager_names', access, {}).catch(() => []);
    stamp = latestRead(workbooks);
    lastT = { workbooks, groups, students, lessons, replacements, replacement_items, console_rooms, student_phones, classes, platform_managers };
    return lastT;
  }
  /* the replacements and the money lines of each; a platform without the migration simply has none */
  async function replacementTables(access) {
    const optional = p => p.catch(e => (/nu există încă|does not exist|schema cache/i.test(String(e && e.message)) ? [] : Promise.reject(e)));
    return Promise.all([
      optional(fetchAll('reg_replacements', REPLACEMENT_COLS, 'created_at.asc,id.asc', access)),
      optional(fetchAll('reg_replacement_items', ITEM_COLS, 'replacement_id.asc,lesson_row.asc', access))
    ]);
  }
  /* only the replacements read again (the money lines change after the registers were read: the engine runs after the sync) */
  async function refreshReplacements() {
    if (!D.readOnly() || !lastT || pumping || pend.length) return false;                // a write in the queue has its guess on screen: not now
    const [replacements, replacement_items] = await replacementTables(await token());
    lastT = Object.assign({}, lastT, { replacements, replacement_items });
    show(lastT, { quiet: true });
    return true;
  }

  /* the data read again from the registers (after a write, or on demand), without leaving the Registre mode */
  async function refresh() {
    if (!D.readOnly()) return false;
    show(await loadTables(), { skipSame: true });
    return true;
  }
  /* what the registers hold, without the stamps that change at every read: when a new read brings the same content (a change in a tab the console does not show, a read that
     found nothing new) there is nothing to draw again */
  const signature = T => JSON.stringify([(T.workbooks || []).map(w => { const r = Object.assign({}, w); delete r.last_full_sync_at; delete r.last_change_at; return r; }), T.groups, T.students, T.lessons, T.replacements, T.replacement_items, T.console_rooms, T.student_phones, T.platform_managers]);
  let lastSig = null;
  function show(T, opts) {
    const sig = signature(T), same = sig === lastSig;
    lastSig = sig;
    if (same && opts && opts.skipSame) return;
    const ds = window.AdminRegistryDataset.build(T, { today: new Date().toISOString().slice(0, 10) });
    D.useData(ds, { today: new Date() });
    if (window.AdminShell && !(opts && opts.quiet)) window.AdminShell.render();       // quiet: the page that asked repaints itself (the Înlocuiri page reads every 30 s)
  }
  /* Only some groups read again, not the whole platform: ids = groups already on screen, sheets = [{ wb, sheet }] for groups that may be new (a new tab).
     Their rows of reg_groups are replaced in the tables kept from the last read and, with opts.rows, so are their students and lessons (a payment, a status,
     a new student change those). Everything else on screen stays. A group that cannot be found: everything is read again. */
  async function refreshGroups(ids, opts) {
    opts = opts || {};
    if (!D.readOnly()) return false;
    const sheets = opts.sheets || [];
    ids = ids || [];
    if (!lastT || (!ids.length && !sheets.length)) return refresh();
    const access = await token();
    const parts = [];
    if (ids.length) parts.push(fetchGroups(access, `id=in.(${ids.join(',')})`));
    sheets.forEach(s => parts.push(fetchGroups(access, `workbook_id=eq.${s.wb}&sheet_id=eq.${s.sheet}`)));
    const found = (await Promise.all(parts)).flat();
    if (found.length !== ids.length + sheets.length) return refresh();
    const gids = found.map(r => r.id), inList = `group_id=in.(${gids.join(',')})`;
    let students = lastT.students, lessons = lastT.lessons;
    if (opts.rows) {
      const [s, l] = await Promise.all([fetchAll('reg_students', STUDENT_COLS, 'group_id.asc,col.asc', access, inList), fetchAll('reg_lessons', LESSON_COLS, 'group_id.asc,row_no.asc', access, inList)]);
      const gone = new Set(gids);
      students = lastT.students.filter(x => !gone.has(x.group_id)).concat(s);
      lessons = lastT.lessons.filter(x => !gone.has(x.group_id)).concat(l);
    }
    const byId = new Map(found.map(r => [r.id, r]));
    const known = new Set(lastT.groups.map(g => g.id));
    lastT = Object.assign({}, lastT, { groups: lastT.groups.map(g => byId.get(g.id) || g).concat(found.filter(r => !known.has(r.id))), students, lessons });
    show(lastT);
    return true;
  }
  /* a register's own data read again (its availability, lists): the workbook rows only */
  async function refreshWorkbooks(ids) {
    if (!D.readOnly()) return false;
    if (!lastT || !ids.length) return refresh();
    const access = await token();
    const rows = await fetchWorkbooks(access, `id=in.(${ids.join(',')})`);
    if (rows.length !== ids.length) return refresh();
    const byId = new Map(rows.map(r => [r.id, r]));
    lastT = Object.assign({}, lastT, { workbooks: lastT.workbooks.map(w => byId.get(w.id) || w) });
    show(lastT);
    return true;
  }
  /* the register of a group is read again right after our write: just that tab when the function knows how, else the whole register */
  async function syncAfterWrite(wb, sheet, tab) {
    const access = await token();
    if (tab && sheet) {
      const out = await call('registru-sync', access, { workbook_id: wb, sheet_id: sheet, tab, force: true });
      const x = (out.results || [])[0];
      if (x && x.status !== 'failed') return;
    }
    await call('registru-sync', access, { workbook_id: wb, force: true });
  }

  async function call(fn, access, body) {
    let res;
    try { res = await fetch(`${SUPABASE_URL}/functions/v1/${fn}`, { method: 'POST', headers: { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + access, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) }); }
    catch (e) { throw new Error('Nu s-a putut contacta funcția ' + fn + ' (nu e pusă în funcțiune sau nu răspunde).'); }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(res.status === 401 ? 'Contul nu are drept de scriere în registre.' : (data.error || 'Eroare de server (cod ' + res.status + ').'));
    return data;
  }
  async function rpc(fn, access, params) {
    let res;
    try { res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + access, 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(params || {}) }); }
    catch (e) { throw new Error('Nu s-a putut contacta serverul.'); }
    const text = await res.text();
    if (!res.ok) {
      let msg = text;
      try { const j = JSON.parse(text); msg = j.message || j.hint || text; } catch (e) { /* plain text */ }
      if (/not authorized/i.test(msg)) msg = 'Contul nu are drept de scriere în registre.';
      if (/Could not find the function|schema cache/i.test(msg)) msg = 'Scrierea în registre nu e pusă în funcțiune (migrația 20261008200000_registre_commands.sql nu a fost rulată).';
      throw new Error(msg || 'Eroare de server (cod ' + res.status + ').');
    }
    return text ? JSON.parse(text) : null;
  }

  /* One command, from the click to the result: queued (a row the admin can see), applied in the sheet by registru-apply, the register read
     again by registru-sync so the console shows it. Returns { ok, status, column, msg, url } and never throws. */
  async function command(group, type, payload, opts) {
    opts = opts || {};
    try {
      if (!D.readOnly()) throw new Error('Scrierea în registre merge doar în modul Registre.');
      const g = D.group(group);
      if (!g || !g._src || !g._src.wb) throw new Error('Grupa nu are un registru legat.');
      const access = await token();
      const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : undefined;
      const queued = await rpc('reg_enqueue_command', access, { p_workbook: g._src.wb, p_sheet: g._src.sheet, p_type: type, p_payload: payload, p_id: id });
      const out = await call('registru-apply', access, { command_id: queued });
      const r = (out.results || [])[0];
      if (!r) throw new Error('Comanda nu a fost preluată (o rulează altcineva sau a fost deja aplicată). Verifică pagina Sincronizare.');
      const ok = r.status === 'done';
      if ((ok || r.status === 'noop') && !opts.defer) {
        try { await syncAfterWrite(g._src.wb, g._src.sheet, r.tab); await refreshGroups([g.id], { rows: true }); } catch (e) { /* the write is done; the cron reads it a few minutes later */ }
      }
      const url = g._src.ssid ? `https://docs.google.com/spreadsheets/d/${g._src.ssid}/edit#gid=${g._src.sheet}` + (r.column ? `&range=${r.column}1` : '') : null;
      return { ok, status: r.status, column: r.column || null, msg: r.msg || '', code: r.code || '', url, tab: r.tab || null, renamed: r.renamed || null, renameNote: r.renameNote || '' };
    } catch (e) {
      return { ok: false, status: 'failed', column: null, msg: String((e && e.message) || e), code: 'client', url: null };
    }
  }

  /* The group itself: its state (cell A3) and/or its hour and cabinet (AA2:AC7), written in the group's tab. `change` is { status } (a console status id)
     and/or { start, room } (the new hour, the new room id; the days stay).
     The screen changes AT ONCE (D.optimistic) and the write follows in the background, one at a time, in the order of the clicks: the command carries what the
     screen showed (expect), so a register changed in the meantime is refused ("conflict"). When nothing is waiting any more the groups that were touched are read
     again, only them (the group's own tab from Google, its row from the platform), and that replaces the guess on screen with what the register really has:
     a refused write simply goes back. Returns a promise of { ok, status, msg, code, renamed, renameNote } (never rejects). */
  /* One queue for everything the console writes without making the person wait (group state and moves, a student's status, manager, payment, discount):
       - the change is shown at once: a group move patches the group in memory (D.optimistic), a student change patches the tables kept from the last read
         and builds the console from them (the same builder as a real read, so balances and lists follow);
       - the write follows in the background, ONE at a time, in the order of the clicks; every command carries what the screen showed (expect), which for a
         second click on the same thing is what the first click wrote;
       - when nothing is waiting any more the groups that were touched are read again (their tab from Google, their rows from the platform) and that
         replaces every guess with what the register really has: a refused write simply goes back, and the answer says why. */
  const queue = [], saving = new Map();
  let pend = [], pumping = false;                       // pend: every job since the last read of the truth, finished or not: their guesses are on screen
  const isSaving = id => saving.has(id);
  const colNo = letter => String(letter).split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0);
  const cents = x => Math.round(x * 100) / 100;

  /* what the screen shows while the register has not answered: the group guesses on the groups, the student guesses on the tables */
  function showGuesses() {
    if (!lastT) return;
    const rowJobs = pend.filter(j => j.patchT);
    if (rowJobs.length) show(rowJobs.reduce((T, j) => j.patchT(T), lastT));
    pend.filter(j => j.patch).forEach(j => D.optimistic(j.groupId, j.patch));
  }
  function enqueue(job) {
    job.key = job.groupId || job.wb;
    saving.set(job.key, (saving.get(job.key) || 0) + 1);               // before the screen changes, so a card is drawn as "saving"
    pend.push(job); queue.push(job);
    if (job.patch && !job.patchT) D.optimistic(job.groupId, job.patch); else showGuesses();
    return new Promise(resolve => { job.resolve = resolve; pump(); });
  }
  async function pump() {
    if (pumping) return;
    pumping = true;
    try {
      while (queue.length) {
        const j = queue.shift();
        let r;
        try { r = await j.run(); } catch (e) { r = { ok: false, status: 'failed', msg: String((e && e.message) || e), code: 'client', url: null }; }
        j.done = true;
        if (!(r.ok || r.status === 'noop')) {                              // refused: its guess goes away NOW, before the answer reaches the screen that asked
          try { if (j.groupId) await refreshGroups([j.groupId], { rows: !!j.patchT }); else await refreshWorkbooks([j.wb]); } catch (e) { /* the drain below reads it again */ }
          pend = pend.filter(x => x !== j);
          showGuesses();
        }
        const n = (saving.get(j.key) || 1) - 1;
        if (n) saving.set(j.key, n); else saving.delete(j.key);
        D.touch();
        j.resolve(r);
      }
      const finished = pend.filter(j => j.done), ids = [...new Set(finished.filter(j => j.groupId).map(j => j.groupId))], withRows = finished.some(j => j.patchT && j.groupId);
      const wbs = [...new Set(finished.filter(j => j.wb).map(j => j.wb))];
      if (wbs.length) { try { await refreshWorkbooks(wbs); } catch (e) { /* the next poll reads it */ } }
      if (ids.length) { try { await refreshGroups(ids, { rows: withRows }); } catch (e) { try { await refresh(); } catch (e2) { /* the next poll reads it */ } } }
      pend = pend.filter(j => !j.done);
      showGuesses();                                                     // a click that came in during the reading is still waiting: keep it on screen
    } finally { pumping = false; }
    if (queue.length) pump();
  }
  /* after the write: the group's tab read again (not the whole register) so the next step reads the truth */
  async function runCommand(groupId, type, payload) {
    const r = await command(groupId, type, payload, { defer: true });
    const g = D.group(groupId);
    if (g && g._src && (r.ok || r.status === 'noop' || r.status === 'conflict')) { try { await syncAfterWrite(g._src.wb, g._src.sheet, r.tab); } catch (e) { /* the cron reads it a few minutes later */ } }
    return r;
  }

  /* The group itself: its state (cell A3) and/or its hour and cabinet (AA2:AC7), written in the group's tab. `change` is { status } (a console status id)
     and/or { start, room } (the new hour, the new room id; the days stay). Returns a promise of { ok, status, msg, code, renamed, renameNote } (never rejects). */
  function setGroup(groupId, change) {
    const g = D.group(groupId);
    const fail = (msg, code) => Promise.resolve({ ok: false, status: 'invalid', msg, code: code || 'client', url: null });
    if (!g) return fail('Grupa nu mai există.');
    if (!D.readOnly()) return fail('Scrierea în registre merge doar în modul Registre.');
    const payload = {}, expect = {}, patch = {};
    if (change.status !== undefined) {
      const st = D.GROUP_STATUS.find(x => x.id === change.status);
      if (!st) return fail('Starea grupei nu există.');
      payload.state = st.name; expect.state = g._state;
      patch.status = st.id; patch._state = st.name;
    }
    if (change.start !== undefined || 'room' in change) {
      if (g._irregular) return fail('Orarul grupei nu are aceeași oră în toate zilele: schimbă-l direct în registru.', 'irregular');
      if (!g.days.length) return fail('Grupa nu are orar în registru: completează-l direct în registru.', 'no-schedule');
      const room = 'room' in change ? (change.room ? D.room(change.room) : null) : null;
      const start = change.start !== undefined ? change.start : g.start;
      const cabinet = 'room' in change ? (room ? String(room.num) : '') : g._cab;
      payload.schedule = { days: g.days.slice(), start, duration: g.duration, cabinet };
      expect.schedule = { days: g.days.slice(), start: g.start, duration: g.duration, cabinet: g._cab };
      patch.start = start; patch._cab = cabinet;
      if ('room' in change) patch.room = change.room || null;
    }
    payload.expect = expect;
    return enqueue({ groupId, patch, run: () => runCommand(groupId, 'SET_GROUP', payload) });
  }

  /* A register command that is not about one group (the teacher's availability): queued like the others, then the whole register is read once more
     (the availability lives in the register's own data, which only a full read stores). */
  async function runWorkbookCommand(wb, type, payload) {
    try {
      const access = await token();
      const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : undefined;
      const queued = await rpc('reg_enqueue_command', access, { p_workbook: wb, p_sheet: 0, p_type: type, p_payload: payload, p_id: id });
      const out = await call('registru-apply', access, { command_id: queued });
      const r = (out.results || [])[0];
      if (!r) throw new Error('Comanda nu a fost preluată (o rulează altcineva sau a fost deja aplicată). Verifică pagina Sincronizare.');
      if (r.status === 'done' || r.status === 'noop' || r.status === 'conflict') { try { await call('registru-sync', access, { workbook_id: wb, force: true }); } catch (e) { /* the cron reads it a few minutes later */ } }
      return { ok: r.status === 'done', status: r.status, msg: r.msg || '', code: r.code || '' };
    } catch (e) {
      return { ok: false, status: 'failed', msg: String((e && e.message) || e), code: 'client' };
    }
  }
  /* A teacher's availability, as the hours the person wants to offer: { day (1..7): [hour, ...] } for the hours of the register's own table
     (t._availHours). Only the hours that differ from what is on screen are sent, each with what the screen showed (the register refuses an hour the teacher
     changed meanwhile). Shown at once, written in the background. */
  function setAvailability(teacherId, desired) {
    const t = D.teacher(teacherId);
    const fail = msg => Promise.resolve({ ok: false, status: 'invalid', msg, code: 'client' });
    if (!t || !t._wb) return fail('Profesorul nu are un registru legat.');
    if (!D.readOnly()) return fail('Scrierea în registre merge doar în modul Registre.');
    const hours = t._availHours || [];
    const has = (day, h) => (t.availability[day] || []).some(([a, b]) => h >= a && h < b);
    const changes = [];
    for (let d = 1; d <= 7; d++) hours.forEach(h => {
      const was = has(d, h), to = (desired[d] || []).includes(h);
      if (was !== to) changes.push({ day: d, hour: h, to, was });
    });
    if (!changes.length) return Promise.resolve({ ok: true, status: 'noop', msg: '', code: '' });
    const patchT = T => Object.assign({}, T, { workbooks: T.workbooks.map(w => {
      if (w.id !== t._wb) return w;
      const td = w.teacher_data || {}, av = td.availability || { slots: {}, teaches: {}, hours: [] };
      const slots = {}; Object.keys(av.slots || {}).forEach(k => { slots[k] = (av.slots[k] || []).slice(); });
      changes.forEach(c => { const list = slots[c.day] || (slots[c.day] = []); const i = list.indexOf(c.hour); if (c.to && i < 0) list.push(c.hour); if (!c.to && i >= 0) list.splice(i, 1); });
      return Object.assign({}, w, { teacher_data: Object.assign({}, td, { availability: Object.assign({}, av, { slots }) }) });
    }) });
    return enqueue({ wb: t._wb, patchT, run: () => runWorkbookCommand(t._wb, 'SET_AVAILABILITY', { summer: false, changes }) });
  }

  /* A student's column in a group: status, manager, a payment (amount > 0), a refund (< 0) or a discount. `type` and `payload` are the command's own
     (SET_STATUS, SET_MANAGER, ADD_PAYMENT, ADD_DISCOUNT); `col` is the column letter on screen, used to show the change before the register has it. */
  function studentChange(groupId, type, payload, col) {
    const g = D.group(groupId);
    const fail = (msg) => Promise.resolve({ ok: false, status: 'invalid', msg, code: 'client', url: null });
    if (!g || !g._src || !g._src.wb) return fail('Grupa nu are un registru legat.');
    if (!D.readOnly()) return fail('Scrierea în registre merge doar în modul Registre.');
    const mine = x => x.group_id === groupId && x.col === col;
    const edit = fn => T => Object.assign({}, T, { students: T.students.map(x => (mine(x) ? Object.assign({}, x, fn(x)) : x)) });
    let patchT;
    if (type === 'SET_STATUS') patchT = edit(() => ({ status: payload.status }));
    else if (type === 'SET_MANAGER') patchT = edit(() => ({ manager: payload.manager }));
    else if (type === 'ADD_PAYMENT') patchT = edit(x => ({ paid: cents((Number(x.paid) || 0) + payload.amount), sold: cents((Number(x.sold) || 0) + payload.amount) }));
    else if (type === 'ADD_DISCOUNT') patchT = edit(x => ({ discount: cents((Number(x.discount) || 0) + payload.amount), sold: cents((Number(x.sold) || 0) + payload.amount) }));
    else return fail('Comandă necunoscută: ' + type);
    return enqueue({ groupId, patchT, run: () => runCommand(groupId, type, payload) });
  }

  /* Transfer: each student moves from `from` to `to` (groups that may be in two different registers), with his money split by the Calculator's
     formulas (the register's own cells are the numbers, the console only sends what it showed on screen so a change in between is refused).
     One command per student; a student whose second phase failed can be tried again (nothing is duplicated). Returns one result per student. */
  async function transfer({ from, students, to }) {
    const gFrom = D.group(from), gTo = D.group(to), results = [];
    const toSync = new Set();
    let fromTab = gFrom && gFrom._src.tab;
    for (const sid of students) {
      const col = gFrom && D.registry.columnOf(sid, from);
      if (!col || !gTo || !gTo._src) { results.push({ sid, ok: false, status: 'invalid', code: 'client', msg: 'Elevul sau grupa nouă nu au un registru legat.' }); continue; }
      const f = D.transferFin(from, sid) || { A: 0, R: 0, C: 0 };
      const letterNo = String(col.col).split('').reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0);
      const r = await command(from, 'TRANSFER', { student: { col: letterNo, name: col.name, phone: col.phone }, toWorkbook: gTo._src.wb, toSheet: gTo._src.sheet, status: col.status || 'Activ', manager: col.manager || '', expect: { A: f.A, R: f.R, C: f.C } }, { defer: true });
      results.push(Object.assign({ sid }, r));
      if (r.ok || r.status === 'noop' || r.code === 'half-done') { toSync.add(gFrom); toSync.add(gTo); fromTab = r.tab || fromTab; }
    }
    if (toSync.size) {
      // only the two groups (their tabs) are read again, in parallel
      try {
        await Promise.all([...toSync].map(g => syncAfterWrite(g._src.wb, g._src.sheet, g === gFrom ? fromTab : g._src.tab)));
        await refreshGroups([...toSync].map(g => g.id), { rows: true });
      } catch (e) { /* written; the cron reads it a few minutes later */ }
    }
    return results;
  }

  /* A new group: a new tab in the teacher's register, filled in (format, subject, class, level, profile, schedule, cabinet, the teacher's level),
     listed in Total achitari, with the first student. One command on the register (it has no sheet yet). Returns { ok, status, tab, column, msg, url }. */
  async function newGroup({ fresh, first, last, phone, manager, studentPhone }) {
    try {
      if (!D.readOnly()) throw new Error('Grupele noi se scriu în registre doar în modul Registre.');
      const t = D.teacher(fresh.teacher);
      if (!t || !t._wb) throw new Error('Profesorul nu are un registru legat.');
      const access = await token();
      const room = fresh.room ? D.room(fresh.room) : null, m = D.manager(manager);
      const payload = {
        group: { size: fresh.size, mode: (D.project(fresh.project) || {}).mode === 'offline' ? 'Offline' : 'Online', subject: fresh.subject, summer: fresh.regime === 'vara', grade: fresh.grade, profile: fresh.profile || null, level: fresh.level || '', days: fresh.days, start: fresh.start, duration: fresh.duration, cabinet: room ? String(room.num) : '', teacherLevel: D.tLevel(t.id), state: fresh.size === 1 ? 'Activ' : 'Se completează' },        // an individual lesson has no trial lesson: Activ from the first lesson
        student: { name: `${last} ${first}`.replace(/\s+/g, ' ').trim(), phone, manager: m ? (m._reg || m.name) : '', status: fresh.size === 1 ? 'Activ' : 'Oră de probă' }
      };
      const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : undefined;
      const queued = await rpc('reg_enqueue_command', access, { p_workbook: t._wb, p_sheet: 0, p_type: 'NEW_GROUP', p_payload: payload, p_id: id });
      const out = await call('registru-apply', access, { command_id: queued });
      const r = (out.results || [])[0];
      if (!r) throw new Error('Comanda nu a fost preluată (o rulează altcineva sau a fost deja aplicată). Verifică pagina Sincronizare.');
      if (r.status === 'done' || r.code === 'group-done-student-failed') {
        try { await syncAfterWrite(t._wb, r.sheetId, r.tab); await refreshGroups([], { sheets: [{ wb: t._wb, sheet: r.sheetId }], rows: true }); } catch (e) { /* written; the cron reads it a few minutes later */ }
      }
      const url = t._ssid && r.sheetId ? `https://docs.google.com/spreadsheets/d/${t._ssid}/edit#gid=${r.sheetId}` + (r.column ? `&range=${r.column}1` : '') : null;
      const out2 = { ok: r.status === 'done', status: r.status, tab: r.tab || null, column: r.column || null, msg: r.msg || '', code: r.code || '', url };
      if (out2.ok && studentPhone) { const p = await saveStudentPhone({ name: payload.student.name, parentPhone: phone, phone: studentPhone }); out2.studentPhoneMsg = p.ok ? '' : p.msg; }
      return out2;
    } catch (e) {
      return { ok: false, status: 'failed', tab: null, column: null, msg: String((e && e.message) || e), code: 'client', url: null };
    }
  }

  /* How many seats a cabinet has (the registers do not say): saved for everyone by the function console_set_room (admin only). items = [{ num, seats, floor }],
     seats = null puts a cabinet back to the default. The tables are read once at the end so every screen follows. Returns { ok, msg }. */
  async function setRooms(items) {
    try {
      if (!D.readOnly()) throw new Error('Capacitățile cabinetelor se salvează doar în modul Registre.');
      const access = await token();
      for (const it of items) await rpc('console_set_room', access, { p_num: it.num, p_seats: it.seats, p_floor: it.floor == null ? null : it.floor });
      try { await refresh(); } catch (e) { /* the next poll reads it */ }
      return { ok: true, msg: '' };
    } catch (e) {
      let msg = String((e && e.message) || e);
      if (/Could not find the function|schema cache/i.test(msg)) msg = 'Capacitățile nu sunt puse în funcțiune (migrația 20261010100000_console_rooms.sql nu a fost rulată).';
      return { ok: false, msg };
    }
  }

  /* A replacement: the lesson(s) of a group taught by another teacher. One command on the SUBSTITUTE's register (REPLACEMENT_CREATE): the tab of this group at
     this teacher is made (or reused), every student copied with status Inlocuire and no money; the platform then follows his marks (registru-replace).
     dates = [{ iso, start, duration, cabinet }]. Returns { ok, status, tab, url, replacementId, reused, msg }. */
  async function replace({ group, teacher, dates }) {
    try {
      if (!D.readOnly()) throw new Error('Înlocuirile se scriu în registre doar în modul Registre.');
      const g = D.group(group), t = D.teacher(teacher);
      if (!g || !g._src || !g._src.wb) throw new Error('Grupa nu are un registru legat.');
      if (!t || !t._wb) throw new Error('Profesorul nu are un registru legat.');
      const access = await token();
      const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : undefined;
      const payload = { origWorkbook: g._src.wb, origSheet: g._src.sheet, dates, teacherLevel: D.tLevel(t.id) };
      const queued = await rpc('reg_enqueue_command', access, { p_workbook: t._wb, p_sheet: 0, p_type: 'REPLACEMENT_CREATE', p_payload: payload, p_id: id });
      const out = await call('registru-apply', access, { command_id: queued });
      const r = (out.results || [])[0];
      if (!r) throw new Error('Comanda nu a fost preluată (o rulează altcineva sau a fost deja aplicată). Verifică pagina Sincronizare.');
      const ok = r.status === 'done' || r.status === 'noop';
      if (ok) { try { await syncAfterWrite(t._wb, r.sheetId, r.tab); await refresh(); } catch (e) { /* written; the cron reads it a few minutes later */ } }
      const url = t._ssid && r.sheetId ? `https://docs.google.com/spreadsheets/d/${t._ssid}/edit#gid=${r.sheetId}` : null;
      return { ok, status: r.status, tab: r.tab || null, url, replacementId: r.replacementId || null, msg: r.msg || '', code: r.code || '' };
    } catch (e) {
      return { ok: false, status: 'failed', tab: null, url: null, msg: String((e && e.message) || e), code: 'client' };
    }
  }
  /* one date of a replacement (or every date still ahead, with no iso) taken back; a lesson that has passed cannot be */
  async function cancelReplacement(repId, iso, start) {
    try {
      const rep = ((D.registry && D.registry.replacements) || []).find(x => x.id === repId);
      if (!rep) throw new Error('Înlocuirea nu mai există.');
      const access = await token();
      const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : undefined;
      const payload = { replacementId: repId }; if (iso) payload.iso = iso; if (start != null) payload.start = start;
      const queued = await rpc('reg_enqueue_command', access, { p_workbook: rep._src.wb, p_sheet: 0, p_type: 'REPLACEMENT_CANCEL', p_payload: payload, p_id: id });
      const out = await call('registru-apply', access, { command_id: queued });
      const r = (out.results || [])[0];
      if (!r) throw new Error('Comanda nu a fost preluată. Verifică pagina Sincronizare.');
      const ok = r.status === 'done' || r.status === 'noop';
      if (ok) { try { if (r.tab) await syncAfterWrite(rep._src.wb, rep._src.sheet, r.tab); await refresh(); } catch (e) { /* the cron reads it later */ } }
      return { ok, status: r.status, msg: r.msg || '', code: r.code || '' };
    } catch (e) {
      return { ok: false, status: 'failed', msg: String((e && e.message) || e), code: 'client' };
    }
  }
  /* run the money engine now (after the registers were read); with `retry` { replacement, key } a line that gave up is allowed to try again */
  async function settleReplacements(retry) {
    try {
      const access = await token();
      const body = retry ? { replacement_id: retry.replacement, retry_item: retry.key } : {};
      const out = await call('registru-replace', access, body);
      try { await refreshReplacements(); } catch (e) { /* the next poll reads it */ }
      return { ok: true, out };
    } catch (e) {
      return { ok: false, msg: String((e && e.message) || e) };
    }
  }

  /* the student's own phone (optional, the register holds only the parent's): saved here, in the platform, by the parent's phone and the student's name.
     phone = '' removes it. Returns { ok, msg }. */
  const nameKey = name => String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).sort().join(' ');
  async function saveStudentPhone({ name, parentPhone, phone }) {
    try {
      if (!D.readOnly()) throw new Error('Telefonul elevului se salvează doar în modul Registre.');
      const access = await token(), key = nameKey(name), where = `parent_phone=eq.${encodeURIComponent(parentPhone)}&name_key=eq.${encodeURIComponent(key)}`;
      const base = { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + access, 'Content-Type': 'application/json' };
      const res = phone
        ? await fetch(`${SUPABASE_URL}/rest/v1/student_phones?on_conflict=parent_phone,name_key`, { method: 'POST', headers: Object.assign({ Prefer: 'resolution=merge-duplicates,return=minimal' }, base), body: JSON.stringify({ parent_phone: parentPhone, name_key: key, student_phone: phone, updated_at: new Date().toISOString() }) })
        : await fetch(`${SUPABASE_URL}/rest/v1/student_phones?${where}`, { method: 'DELETE', headers: base });
      if (!res.ok) {
        const t = await res.text(); let msg = t; try { msg = JSON.parse(t).message || t; } catch (e) { /* plain */ }
        if (/relation .* does not exist|schema cache/i.test(msg)) msg = 'Telefonul elevului nu e pus în funcțiune (migrația 20261130100000_telefon_elev.sql nu a fost rulată).';
        throw new Error(msg);
      }
      try { await refresh(); } catch (e) { /* the next poll reads it */ }
      return { ok: true, msg: '' };
    } catch (e) {
      return { ok: false, msg: String((e && e.message) || e) };
    }
  }

  /* the enrolment desk: a new student in an existing group, first lesson free (status "Oră de probă").
     d.studentPhone (optional) is kept by the platform, not written in the register. */
  async function enrol(d) {
    const m = D.manager(d.manager);
    const name = `${d.last} ${d.first}`.replace(/\s+/g, ' ').trim();
    const r = await command(d.group, 'ADD_STUDENT', { name, phone: d.phone, manager: m ? (m._reg || m.name) : '', status: d.status || 'Oră de probă' });
    if (r.ok && d.studentPhone) { const p = await saveStudentPhone({ name, parentPhone: d.phone, phone: d.studentPhone }); r.studentPhoneMsg = p.ok ? '' : p.msg; }
    return r;
  }

  function paint() {
    if (window.AdminAccess && !window.AdminAccess.ok) return;                       // an account that is not approved sees no data pill
    const reg = D.readOnly();
    document.documentElement.setAttribute('data-source', reg ? 'registre' : 'demo');
    const right = document.querySelector('.ax-top__right');
    if (!right) return;
    let box = document.getElementById('axSrc');
    if (!box && demoOn) {
      box = document.createElement('div');
      box.className = 'ax-seg ax-src';
      box.id = 'axSrc';
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', 'Sursa datelor');
      box.innerHTML = '<button type="button" data-src="demo">Demo</button><button type="button" data-src="registre">Registre</button>';
      right.insertBefore(box, right.firstChild);
      box.addEventListener('click', e => { const b = e.target.closest('[data-src]'); if (b) setSource(b.dataset.src); });
    }
    if (box) { box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.src === (reg ? 'registre' : 'demo')))); box.classList.toggle('is-busy', busy); }
    // No "Registre" pill in the side panel any more: the data follows the registers by itself (poll every 15 s); "Reîncarcă" lives on the Sincronizare page.
    const old = document.getElementById('axRegPill');
    if (old) old.remove();
  }

  /* The registers are read into the platform by the sync (every few minutes, or "Sincronizează acum"). The console on screen follows by itself:
     every 45 seconds it asks for the time of the newest read (one small call) and, when it is newer than its own data and nobody is typing or has
     a dialog open, loads the new data. The button on the green pill does the same at once. */
  let lastKey = 0;
  document.addEventListener('keydown', () => { lastKey = Date.now(); }, true);
  async function poll(force) {
    if (!D.readOnly() || busy || pumping || pend.length || (document.hidden && !force)) return false;
    try {
      const access = await token();
      const get = cols => fetch(`${SUPABASE_URL}/rest/v1/reg_workbooks?select=${cols}&order=${cols.split(',').map(c => c + '.desc.nullslast').join(',')}&limit=1`, { headers: { apikey: SUPABASE_ANON, Authorization: 'Bearer ' + access, Accept: 'application/json' } });
      let res = WORKBOOK_COLS === WORKBOOK_COLS_BASE ? await get('last_full_sync_at') : await get('last_change_at,last_full_sync_at');
      if (!res.ok && WORKBOOK_COLS !== WORKBOOK_COLS_BASE) { WORKBOOK_COLS = WORKBOOK_COLS_BASE; res = await get('last_full_sync_at'); }
      if (!res.ok) return false;
      const rows = await res.json(), latest = rows[0] ? stampOf(rows[0]) : null;
      if (!force && (!latest || latest === stamp)) return false;
      const a = document.activeElement;
      // later, not under somebody's hands: a dialog or a panel is open, or he is typing right now. A field that merely has the focus (the search box he clicked a minute ago) does not stop it.
      const typing = a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && Date.now() - lastKey < 5000;
      if (!force && (document.querySelector('dialog[open], .ax-drawer') || typing)) return false;
      const keep = a && a.id && /^(INPUT|TEXTAREA)$/.test(a.tagName) ? { id: a.id, s: a.selectionStart, e: a.selectionEnd } : null;      // the page is drawn again: the field gets its focus back
      busy = true; paint();
      try { await refresh(); } finally { busy = false; paint(); }
      if (keep) { const el = document.getElementById(keep.id); if (el && el !== document.activeElement) { el.focus({ preventScroll: true }); try { el.setSelectionRange(keep.s, keep.e); } catch (e) { /* not a text field */ } } }
      if (force) U.toast('Datele au fost reîncărcate din registre.');                // the automatic reads are silent: the data just follows the registers
      return true;
    } catch (e) { busy = false; paint(); return false; }
  }
  setInterval(() => poll(false), 15000);

  async function setSource(next, quiet, force) {
    if (busy) return false;
    const cur = D.readOnly() ? 'registre' : 'demo';
    if (next === cur && !force) { write(next); paint(); return true; }
    busy = true; paint();
    try {
      if (next === 'registre') {
        const T = await loadTables();
        lastSig = signature(T);
        const empty = !T.workbooks.length || !T.groups.length;
        // Only behind ?demo=1 may the console fall back on the built-in demo data. Everywhere else an empty platform shows EMPTY pages,
        // never invented students and groups (they were mistaken for real ones).
        if (empty && demoOn) throw new Error('Încă nu e sincronizat niciun registru. Deschide pagina Sincronizare și apasă „Sincronizează acum”.');
        const ds = window.AdminRegistryDataset.build(T, { today: new Date().toISOString().slice(0, 10) });
        D.useData(ds, { today: new Date() });
        if (empty) { if (!quiet) U.toast('Încă nu e sincronizat niciun registru. Adaugă unul din pagina Sincronizare.', 'warn'); }
        else if (!quiet) U.toast(`Registre: ${ds.summary.workbooks} registre, ${ds.summary.groups} grupe, ${ds.summary.students} elevi. Consola e doar pentru citire.`);
      } else {
        D.useDemo();
        if (!quiet) U.toast('Date demo.');
      }
      write(next);
      if (window.AdminShell) window.AdminShell.render();
      return true;
    } catch (e) {
      U.toast(`Nu am trecut pe ${next === 'registre' ? 'Registre' : 'Demo'}: ${U.esc(String((e && e.message) || e))}`, 'warn');
      if (next === 'registre' && demoOn) write('demo');
      else if (next === 'registre') {
        // not in demo mode: a failed read leaves empty pages (and the message above), not the built-in demo data
        try {
          D.useData(window.AdminRegistryDataset.build({ workbooks: [], groups: [], students: [], lessons: [], replacements: [], replacement_items: [], console_rooms: [], classes: [], platform_managers: [] }, { today: new Date().toISOString().slice(0, 10) }), { today: new Date() });
          if (window.AdminShell) window.AdminShell.render();
        } catch (e2) { /* keep whatever is on screen */ }
      }
      return false;
    } finally {
      busy = false; paint();
      loaded();
    }
  }

  // a write attempted while the registers are the source (a drag, a status, an enrolment ...)
  let lastToast = 0;
  document.addEventListener('bm:registry-readonly', () => {
    if (Date.now() - lastToast < 2500) return;
    lastToast = Date.now();
    U.toast('Această modificare se face în registrul Google Sheets.', 'warn');
  });

  window.AdminRegistry = { saveStudentPhone, setSource, refresh, refreshGroups, refreshWorkbooks, refreshReplacements, setRooms, replace, cancelReplacement, settleReplacements, poll, command, setGroup, studentChange, setAvailability, isSaving, enrol, transfer, newGroup, source: () => (D.readOnly() ? 'registre' : 'demo'), preferred: read };

  /* Outside ?demo=1 the console must never show the built-in demo numbers, not even for a moment while the real ones are read (it used to
     draw the shell with invented groups and students first and swap them a second later). So from the start the data is EMPTY, the page area stays
     hidden until the first read ends (or 12 s pass), and nobody sees invented figures. */
  const root = document.documentElement;
  const loaded = () => root.removeAttribute('data-src-load');
  if (!demoOn) {
    root.setAttribute('data-src-load', '1');
    try {
      D.useData(window.AdminRegistryDataset.build({ workbooks: [], groups: [], students: [], lessons: [], replacements: [], replacement_items: [], console_rooms: [], classes: [], platform_managers: [] }, { today: new Date().toISOString().slice(0, 10) }), { today: new Date() });
    } catch (e) { /* the shell then starts with whatever it has, and the read below replaces it */ }
    setTimeout(loaded, 12000);
  }

  // the shell paints after the sign-in: wait for it, then draw the switch and restore the saved choice
  let tries = 0;
  const wait = setInterval(() => {
    if (document.getElementById('axShell')) {
      clearInterval(wait);
      paint();
      if (window.AdminAccess && !window.AdminAccess.ok) { loaded(); return; }       // not approved yet: no data is read
      if (read() === 'registre') setSource('registre', true, true); else loaded();
    } else if (++tries > 150) { clearInterval(wait); loaded(); }
  }, 100);
})();
