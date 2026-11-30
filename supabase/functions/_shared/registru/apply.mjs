/* Runs one command against a register without ever overwriting what someone else changed:
     1. plan the writes (commands.js), each with the value the cell must still hold;
     2. read those cells again right before writing; any difference = conflict, nothing is written;
     3. write, then read back and check the cells hold what was written (a protected range or a lost request shows up here);
     4. remember the outcome under the command id, so a retry of the same command never writes twice.
   The Sheets API has no compare-and-set, so step 2 and 3 cannot be atomic: the window is a few milliseconds, and step 3 catches
   anything that slipped in (it reports "verify-failed", with what the cell holds, instead of retrying blindly).
   Plain ES module (Node through require, the Supabase Edge Function through import). */
import { plan, planTransfer, tabColorFor, slotsOf } from './commands.mjs';
import { dayNumber } from './parse.mjs';
import { hourFraction } from './hour.mjs';
import { planNewGroup, firstFree, renamedTitle, GENERAL_TABS } from './newgroup.mjs';
import { readConfig } from './parse.mjs';
import { readTotal, prepareTotal, undoTotal, finishTotal, locateName } from './total.mjs';
import { parseA1 } from './memory-book.mjs';

const nul = x => (x === undefined || x === null ? null : x);
const sameVal = (a, b) => a === b || (typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 1e-9);   // a time of day comes back as a fraction
const same = (a, b) => nul(a.v) === nul(b.v) && (a.f || null) === (b.f || null);
const current = (book, tab, k) => { const { r, c } = parseA1(k); const x = book.sheet(tab).get(r, c); return x ? { v: nul(x.v), f: x.f || null } : { v: null, f: null }; };

function run(book, cmd) {
  const p = plan(book, cmd);
  if (!p.ok) return p.conflict ? { status: 'conflict', code: p.code, msg: p.msg } : { status: 'invalid', code: p.code, msg: p.msg };
  if (p.noop) return { status: 'noop', column: p.column, writes: [], info: p.info };
  if (book.hooks && book.hooks.afterPlan) book.hooks.afterPlan(book);          // tests: somebody edits the sheet right here
  // just before writing: is every cell still what the plan saw?
  const stale = p.writes.filter(x => !same(current(book, cmd.tab, x.a1), x.expect));
  if (stale.length) return { status: 'conflict', code: 'changed', msg: `Celula ${stale[0].a1} a fost schimbată între timp (acum: „${current(book, cmd.tab, stale[0].a1).v}”). Nu am scris nimic.`, cells: stale.map(x => x.a1) };
  const cells = {};
  p.writes.forEach(x => { cells[x.a1] = x.write; });
  book.set(cmd.tab, cells);
  // read back
  const bad = p.writes.filter(x => { const now = current(book, cmd.tab, x.a1); return x.write.f ? (now.f || '') !== x.write.f : !sameVal(now.v, x.write.v) || now.f; });
  if (bad.length) return { status: 'failed', code: 'verify-failed', msg: `După scriere, celula ${bad[0].a1} are „${current(book, cmd.tab, bad[0].a1).v}”, nu ce am scris.`, cells: bad.map(x => x.a1) };
  return { status: 'done', column: p.column, writes: p.writes.map(x => ({ a1: x.a1, old: x.expect, new: x.write })), info: p.info };
}

/* journal: anything with get(id) / set(id, result): a Map here, a table in the platform */
export function apply(book, cmd, journal) {
  if (!cmd || !cmd.id) return { status: 'invalid', code: 'id', msg: 'Comanda nu are id.' };
  const seen = journal && journal.get(cmd.id);
  if (seen && (seen.status === 'done' || seen.status === 'noop')) return Object.assign({}, seen, { replay: true });
  const out = run(book, cmd);
  if (journal) journal.set(cmd.id, out);
  return out;
}

/* The same steps against a live register (Google Sheets), where every read and write is a call:
     adapter.load(tab)         -> a MemoryBook with the tab (values and formulas) and CONFIGURARI
     adapter.read(tab, [a1])   -> { a1: { v, f } } the cells as they are right now
     adapter.write(tab, cells) -> writes { a1: { v } | { f } }
   Nothing is written when the plan is refused or a cell changed since it was read; after the write the cells are read back. */
export async function applyAsync(adapter, cmd) {
  if (!cmd || !cmd.id) return { status: 'invalid', code: 'id', msg: 'Comanda nu are id.' };
  const book = await adapter.load(cmd.tab);
  const p = plan(book, cmd);
  if (!p.ok) return p.conflict ? { status: 'conflict', code: p.code, msg: p.msg } : { status: 'invalid', code: p.code, msg: p.msg };
  if (p.noop) return { status: 'noop', column: p.column, writes: [], info: p.info };
  const keys = p.writes.map(x => x.a1);
  const norm = c => ({ v: nul(c && c.v), f: (c && c.f) || null });
  const fresh = await adapter.read(cmd.tab, keys);
  const stale = p.writes.filter(x => !same(norm(fresh[x.a1]), x.expect));
  if (stale.length) return { status: 'conflict', code: 'changed', msg: `Celula ${stale[0].a1} a fost schimbată între timp (acum: „${norm(fresh[stale[0].a1]).v}”). Nu am scris nimic.`, cells: stale.map(x => x.a1) };
  const cells = {};
  p.writes.forEach(x => { cells[x.a1] = x.write; });
  try { await adapter.write(cmd.tab, cells); } catch (e) { return { status: 'failed', code: 'write-unknown', msg: 'Scrierea nu a răspuns: ' + String((e && e.message) || e).slice(0, 200) }; }   // it may or may not have been applied
  let after;
  try { after = await adapter.read(cmd.tab, keys); } catch (e) { return { status: 'failed', code: 'verify-failed', msg: 'Scrierea a răspuns, dar citirea de control a căzut: ' + String((e && e.message) || e).slice(0, 200) }; }   // written, not confirmed
  const bad = p.writes.filter(x => { const now = norm(after[x.a1]); return x.write.f ? (now.f || '') !== x.write.f : !sameVal(now.v, x.write.v) || now.f; });
  if (bad.length) return { status: 'failed', code: 'verify-failed', msg: `După scriere, celula ${bad[0].a1} are „${norm(after[bad[0].a1]).v}”, nu ce am scris.`, cells: bad.map(x => x.a1) };
  // a state written through the API does not run the register's own script that paints the tab: the platform paints it
  if (cmd.type === 'SET_GROUP' && cmd.state && adapter.setTabColor) { try { await adapter.setTabColor(cmd.tab, tabColorFor(cmd.state)); } catch (e) { /* only the look of the tab */ } }
  return { status: 'done', column: p.column, writes: p.writes.map(x => ({ a1: x.a1, old: x.expect, new: x.write })), info: p.info };
}

/* The hours a lesson takes in the teacher's availability tab: "Disponibil" becomes "Ocupat" where a group has a lesson, "Ocupat" becomes "Disponibil" where it left (SET_BUSY).
   The tab is "Disponibilitate Vara" for a summer group, else "Disponibilitate". Never fails the command it follows: the answer says what happened. */
const plainT = x => String(x == null ? '' : x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const sameSlot = (a, b) => a.day === b.day && a.hour === b.hour;
export async function markBusy(adapter, { summer, occupy, free }) {
  const occ = occupy || [], fr = (free || []).filter(f => !occ.some(o => sameSlot(o, f)));      // an hour that stays taken stays as it is
  if (!occ.length && !fr.length) return { status: 'noop' };
  const tabs = await adapter.tabs();
  const tab = tabs.find(x => plainT(x.title) === (summer ? 'disponibilitate vara' : 'disponibilitate'));
  if (!tab) return { status: 'noop', note: 'no-tab' };
  return applyAsync(adapter, { id: 'busy-' + Math.random().toString(36).slice(2), type: 'SET_BUSY', tab: tab.title, occupy: occ, free: fr });
}

/* what a group tab holds now: its state, whether it is a summer group and the hours of its schedule (AA2:AB7) */
async function tabSchedule(adapter, tab) {
  const keys = ['A3', 'A4']; for (let r = 2; r <= 7; r++) keys.push('AA' + r, 'AB' + r);
  const c = await adapter.read(tab, keys), v = k => (c[k] && c[k].v != null ? c[k].v : '');
  const days = {};
  for (let r = 2; r <= 7; r++) {
    const d = dayNumber(String(v('AA' + r))), f = hourFraction(v('AB' + r));
    if (d && f !== null) { const h = Math.round(f * 24); (days[d] = days[d] || []).push(h); }
  }
  const slots = []; Object.keys(days).forEach(d => days[d].forEach(h => slots.push({ day: Number(d), hour: h })));
  return { state: String(v('A3')), summer: /\(vara\)/.test(plainT(v('A4'))), slots };
}
const INACTIVE = s => /^(inactiv|inlocuire)/.test(plainT(s));

/* after SET_GROUP: free the hours the group held, take the hours it holds now (an inactive group, or a replacement, holds none) */
async function busyAfterSetGroup(adapter, cmd) {
  if (cmd.schedule === undefined && cmd.state === undefined) return null;
  const cur = await tabSchedule(adapter, cmd.tab);
  const ex = cmd.expect || {};
  const prevState = cmd.state !== undefined && ex.state !== undefined ? ex.state : cur.state;
  const was = !INACTIVE(prevState), now = !INACTIVE(cur.state);
  const oldSlots = cmd.schedule !== undefined && ex.schedule ? slotsOf(ex.schedule.days, ex.schedule.start, ex.schedule.duration) : cur.slots;
  return markBusy(adapter, { summer: cur.summer, occupy: now ? cur.slots : [], free: was ? oldSlots : [] });
}

/* SET_GROUP against a live register: the state and the schedule are written like any command (applyAsync); then, when the schedule is asked for and the tab
   is named after its schedule, the tab is renamed to follow it, and its name in the list of "Total achitari" (F4:AI4, which the Total formulas use to find
   the tab) is changed in the same request. A rename that cannot be done never undoes the write: the answer carries `renameNote` instead.
   adapter also has: tabs(), renameTab(old, new, totalCell). */
export async function applySetGroupAsync(adapter, cmd) {
  const r0 = await applyAsync(adapter, cmd);
  let r = r0;
  if (r0.status === 'done' || r0.status === 'noop') {
    try { const b = await busyAfterSetGroup(adapter, cmd); if (b && b.status && b.status !== 'noop') r = Object.assign({}, r0, { busy: b.status, busyNote: b.status === 'done' ? undefined : b.msg || undefined }); }
    catch (e) { r = Object.assign({}, r0, { busyNote: 'Orele nu au putut fi marcate în Disponibilitate: ' + String((e && e.message) || e).slice(0, 160) }); }
  }
  if ((r.status !== 'done' && r.status !== 'noop') || cmd.schedule === undefined || !adapter.renameTab) return r;
  try {
    const tabs = await adapter.tabs();
    const newTitle = renamedTitle(cmd.tab, cmd.schedule, tabs.map(x => x.title).filter(x => x !== cmd.tab));
    if (!newTitle) return r;
    const at = await locateName(adapter, tabs, cmd.tab);                      // the old layout (F4:AI4) or the new one (from H4)
    const cell = at ? { tab: at.tab, a1: at.a1, v: newTitle } : null;
    await adapter.renameTab(cmd.tab, newTitle, cell);
    const after = await adapter.tabs();
    if (!after.some(x => x.title === newTitle) || after.some(x => x.title === cmd.tab)) throw new Error('după redenumire, fila nu are noul nume');
    if (cell) { const t = await adapter.read(cell.tab, [cell.a1]); if (!t[cell.a1] || t[cell.a1].v !== newTitle) throw new Error('numele nou nu a ajuns în „Total achitări”'); }
    return Object.assign({}, r, { renamed: { from: cmd.tab, to: newTitle, total: !!cell }, tab: newTitle });
  } catch (e) {
    return Object.assign({}, r, { renameNote: 'Orarul a fost scris, dar fila nu a putut fi redenumită: ' + String((e && e.message) || e).slice(0, 200) });
  }
}

/* TRANSFER against live registers: adapters = { from, to } (the same adapter when both groups are in one register).
   Each phase is checked just before it is written and read back after it. Phase 1 (new group) failing leaves the old group untouched;
   a failure in phase 2 is reported as "half-done" (he is in both groups, his money in both): the same command, tried again, only finishes phase 2. */
export async function applyTransferAsync(adapters, cmd) {
  if (!cmd || !cmd.id) return { status: 'invalid', code: 'id', msg: 'Comanda nu are id.' };
  const [bookFrom, bookTo] = await Promise.all([adapters.from.load(cmd.fromTab), adapters.to.load(cmd.toTab)]);
  const p = planTransfer(bookFrom, bookTo, cmd);
  if (!p.ok) return p.conflict ? { status: 'conflict', code: p.code, msg: p.msg } : { status: 'invalid', code: p.code, msg: p.msg };
  if (p.state === 'done') return { status: 'noop', column: p.column, writes: [], msg: 'Elevul era deja transferat.' };
  const norm = c => ({ v: nul(c && c.v), f: (c && c.f) || null });
  const half = (i, msg, extra) => Object.assign({ status: 'failed', code: i === 0 ? 'verify-failed' : 'half-done', msg: i === 0 ? msg : `S-a scris elevul în grupa nouă, dar nu s-a terminat în grupa veche: ${msg} Reîncearcă transferul (nu se dublează nimic).`, column: p.column, split: p.split, phase: i + 1 }, extra || {});
  const done = [];
  for (let i = 0; i < p.phases.length; i++) {
    const ph = p.phases[i], adapter = ph.side === 'to' ? adapters.to : adapters.from, keys = ph.writes.map(x => x.a1);
    try {
      const fresh = await adapter.read(ph.tab, keys);
      const stale = ph.writes.filter(x => !same(norm(fresh[x.a1]), x.expect));
      if (stale.length) {
        const msg = `Celula ${stale[0].a1} din „${ph.tab}” a fost schimbată între timp (acum: „${norm(fresh[stale[0].a1]).v}”).`;
        return i === 0 ? { status: 'conflict', code: 'changed', msg: msg + ' Nu am scris nimic.', cells: stale.map(x => x.a1) } : half(i, msg);
      }
      const cells = {};
      ph.writes.forEach(x => { cells[x.a1] = x.write; });
      await adapter.write(ph.tab, cells);
      const after = await adapter.read(ph.tab, keys);
      const bad = ph.writes.filter(x => { const now = norm(after[x.a1]); return x.write.f ? (now.f || '') !== x.write.f : !sameVal(now.v, x.write.v) || now.f; });
      if (bad.length) return half(i, `după scriere, celula ${bad[0].a1} din „${ph.tab}” are „${norm(after[bad[0].a1]).v}”, nu ce am scris.`, { cells: bad.map(x => x.a1) });
      done.push({ side: ph.side, tab: ph.tab, writes: ph.writes.map(x => ({ a1: x.a1, old: x.expect, new: x.write })) });
    } catch (e) {
      if (i === 0) throw e;                       // nothing was written yet that we know of
      return half(i, String((e && e.message) || e).slice(0, 200));
    }
  }
  return { status: 'done', column: p.column, oldColumn: p.oldColumn, split: p.split, resumed: p.resumed, phases: done };
}

/* NEW_GROUP against a live register. adapter:
     tabs()                         -> [{ title, sheetId, hidden }]          (in the register's order)
     load(tab), read(tab, [a1])     -> as for the other commands
     duplicate(sourceTitle, title)  -> { sheetId }                           (a copy of the tab, with its colours, lists and formulas)
     batchWrite({ clears, cells })  -> ONE all-or-nothing write: clears [{ tab, range }], cells { tab: { a1: { v } | { f } } }
     remove(title)                  -> deletes a tab
   The tab is duplicated, then cleared + filled + listed in the Total tab in one write; if that write fails the new tab is deleted again, so a failure
   leaves nothing behind. The first student (optional) is written afterwards like any ADD_STUDENT; if only that fails the group stays and the answer says so. */
export async function applyNewGroupAsync(adapter, cmd) {
  if (!cmd || !cmd.id) return { status: 'invalid', code: 'id', msg: 'Comanda nu are id.' };
  const tabs = await adapter.tabs();
  const norm = c => ({ v: nul(c && c.v), f: (c && c.f) || null });
  // the template: the empty tab "Grup Model" (new registers) or "Orar 1", else the last visible group tab (found by its A1, reading from the end until one matches)
  const plainT = x => String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  let template = tabs.find(x => ['grup model', 'orar 1'].includes(plainT(x.title))) || null;
  if (!template) {
    const groups = tabs.filter(x => !x.hidden && !GENERAL_TABS.has(plainT(x.title)));
    for (let k = groups.length - 1; k >= 0 && !template; k--) { const a1 = (await adapter.read(groups[k].title, ['A1']))['A1']; if (/^(grup|individual)/i.test(String((a1 && a1.v) || ''))) template = groups[k]; }
  }
  const total = await readTotal(adapter, tabs);
  const book = template ? await adapter.load(template.title) : null;
  const config = book ? readConfig(book) : {};
  const p = planNewGroup({ tabs, template, config, configCells: book && book.data.CONFIGURARI ? book.data.CONFIGURARI.cells : {}, total, cmd });
  if (!p.ok) return { status: 'invalid', code: p.code, msg: p.msg, onStudent: !!p.onStudent };

  const created = await adapter.duplicate(p.sourceTitle, p.title);
  if (adapter.boldStudentCells) { try { await adapter.boldStudentCells(p.title); } catch (e) { /* only the look of the tab */ } }
  const cellsByTab = { [p.title]: p.cells };
  if (p.total && !p.totalInfo.reconcile) cellsByTab[p.total.tab] = { [p.total.a1]: { v: p.total.v } };      // the old layout: the name goes in the first free cell; the new one lists the tab afterwards (finishTotal)
  try {
    if (p.total) await prepareTotal(adapter, p.totalInfo);                    // the new layout: the column of the group is made first
    await adapter.batchWrite({ clears: p.clears.map(range => ({ tab: p.title, range })), cells: cellsByTab });
    const keys = ['A1', 'A3', 'A4', 'A5', 'A6', 'AA9'];
    const after = await adapter.read(p.title, keys);
    const bad = keys.filter(k => norm(after[k]).v !== p.cells[k].v);
    if (bad.length) throw new Error(`după scriere, celula ${bad[0]} din fila nouă nu are ce am scris`);
    if (p.total) {
      if (p.totalInfo.reconcile) await finishTotal(adapter, p.totalInfo, p.title);
      else { const t = await adapter.read(p.total.tab, [p.total.a1]); if (norm(t[p.total.a1]).v !== p.total.v) throw new Error('numele filei nu a ajuns în „Total achitări”'); }
    }
  } catch (e) {
    try { await adapter.remove(p.title); } catch (e2) { /* the tab stays: said below */ }
    if (p.total) await undoTotal(adapter, p.totalInfo);
    return { status: 'failed', code: 'new-group-failed', msg: 'Fila nouă nu a putut fi completată și a fost ștearsă: ' + String((e && e.message) || e).slice(0, 200) };
  }
  // the tab takes the colour of its state (the register's own script does the same when a group is made with its button)
  if (adapter.setTabColor) { try { await adapter.setTabColor(p.title, tabColorFor(cmd.group && cmd.group.state)); } catch (e) { /* only the look of the tab */ } }
  const out = { status: 'done', tab: p.title, sheetId: created.sheetId, source: p.sourceTitle, totalListed: !!p.total, column: null };
  // the hours of the new group are taken in the teacher's availability ("Disponibil" becomes "Ocupat"); a failure here is only said, the group is made
  try {
    const g = cmd.group || {};
    const b = await markBusy(adapter, { summer: !!g.summer, occupy: INACTIVE(g.state) ? [] : slotsOf(g.days, g.start, g.duration) });
    if (b.status && b.status !== 'noop') out.busy = b.status;
    if (b.status === 'conflict' || b.status === 'failed' || b.status === 'invalid') out.busyNote = 'Orele nu au putut fi marcate „Ocupat” în Disponibilitate: ' + (b.msg || b.code || '').slice(0, 160);
  } catch (e) { out.busyNote = 'Orele nu au putut fi marcate „Ocupat” în Disponibilitate: ' + String((e && e.message) || e).slice(0, 160); }
  if (p.student) {
    const r = await applyAsync(adapter, Object.assign({ id: cmd.id + '-s' }, p.student));
    if (r.status !== 'done') return Object.assign(out, { status: 'failed', code: 'group-done-student-failed', msg: `Grupa a fost creată (fila „${p.title}”), dar elevul nu a putut fi scris: ${r.msg || r.code}. Îl poți înscrie din consolă după sincronizare.` });
    out.column = r.column;
  }
  return out;
}
const colName = c => { let s = ''; for (; c > 0; c = Math.floor((c - 1) / 26)) s = String.fromCharCode(65 + ((c - 1) % 26)) + s; return s; };
