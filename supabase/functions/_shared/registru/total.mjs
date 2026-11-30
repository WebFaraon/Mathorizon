/* The list of group tabs in "Total achitări" (what a group's money is added up from). Two layouts:
     old   30 columns F:AI are prepared with formulas; a group is listed by writing its tab name in the first empty cell of row 4 (F4:AI4).
     new   (the template of 2026-10-13, the register of 2026-11) E, F, G are the totals (all / Online / Offline) and the groups start at H: ONE COLUMN PER GROUP TAB, in the order
           of the tabs, the name of the tab in row 4 and the formulas of ./total-model.mjs under it; the totals add up H to the LAST COLUMN OF THE SHEET.
           The register has its own script that keeps this list (syncGroupOrder: every tab that is not a system tab, in the order of the tabs, the sheet as wide as the groups need;
           it runs when its menu creates a group and from an onChange trigger that a tab added through the API ALSO starts). So the platform does not append a column of its own:
           after the tab exists it makes the list the way that script does (reconcileTotal), and the two writers end in the same state whoever writes last.
   readTotal says whether there is room; the adapters do the write (batchWrite, ensureWidth, formatTotalColumn). Plain ES module. */
import { colLetter } from './parse.mjs';
import { modelCells, MODEL_LAST_ROW } from './total-model.mjs';

const plain = t => String(t == null ? '' : t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const val = c => (c && c.v != null ? c.v : '');
export const NEW_FIRST = 8;                 // H
export const NEW_LAST = 60;

/* the tabs the register's script does not count as groups (its SYSTEM_SHEETS); a name that starts with "_" is not a group either */
const SYSTEM = new Set(['total achitari', 'disponibilitate', 'disponibilitate vara', 'grup model', 'remunerare', 'configurari']);
export const isGroupTab = title => !SYSTEM.has(plain(title)) && !String(title).startsWith('_');

export function firstFree(row) {
  for (let i = 0; i < row.length; i++) if (row[i] === '' || row[i] == null) return { a1: colLetter(6 + i) + '4', index: i };
  return null;
}

/* how many columns the tab has (a read beyond the grid is an error in Google); an adapter without it (the test books) is read up to NEW_LAST */
const widthOf = async (adapter, title) => (adapter.width ? await adapter.width(title) : NEW_LAST);

/* tabs: adapter.tabs(). Returns { exists: false } or { exists, title, layout, free: { a1, index } | null, reconcile }.
   New layout: free is where the next group would be (null when the sheet has no more room), reconcile says that the list is made by reconcileTotal once the tab exists. */
export async function readTotal(adapter, tabs) {
  const tab = tabs.find(x => plain(x.title) === 'total achitari');
  if (!tab) return { exists: false };
  const probe = await adapter.read(tab.title, ['F6', 'G6']);
  const isNew = plain(val(probe.F6)) === 'online' && plain(val(probe.G6)) === 'offline';
  if (!isNew) {
    const keys = []; for (let c = 6; c <= 35; c++) keys.push(colLetter(c) + '4');
    const row = await adapter.read(tab.title, keys);
    return { exists: true, title: tab.title, layout: 'old', free: firstFree(keys.map(k => val(row[k]))), addColumn: null };
  }
  const n = tabs.filter(t => isGroupTab(t.title)).length;
  const free = NEW_FIRST + n <= NEW_LAST ? { a1: colLetter(NEW_FIRST + n) + '4', index: n } : null;
  return { exists: true, title: tab.title, layout: 'new', free, reconcile: true };
}

/* the list of "Total achitări" (new layout) as the register's own script makes it: one column per group tab, in the order of the tabs, the name in row 4, the formulas of the model
   (and their look) where a column has none, rows 1 and 2 empty, the sheet at least as wide as the groups need. A column that holds a name or formulas but has no tab any more is
   emptied (the script deletes it; the platform only clears it). Names always follow the tabs; formulas are written only where missing. Returns { done, names, filled }. */
export async function reconcileTotal(adapter, tabs) {
  const tab = tabs.find(x => plain(x.title) === 'total achitari');
  if (!tab) return { done: false };
  const probe = await adapter.read(tab.title, ['F6', 'G6']);
  if (!(plain(val(probe.F6)) === 'online' && plain(val(probe.G6)) === 'offline')) return { done: false };
  const names = tabs.filter(t => isGroupTab(t.title)).map(t => t.title).slice(0, NEW_LAST - NEW_FIRST + 1);
  const need = NEW_FIRST - 1 + Math.max(names.length, 1);
  let width = await widthOf(adapter, tab.title);
  if (width < need) { if (adapter.ensureWidth) await adapter.ensureWidth(tab.title, need); width = need; }
  const last = Math.min(NEW_LAST, width);
  const keys = [];
  for (let c = NEW_FIRST; c <= last; c++) keys.push(colLetter(c) + '4', colLetter(c) + '3');
  const row = await adapter.read(tab.title, keys);
  const hasF = L => !!(row[L + '3'] && row[L + '3'].f);
  const clears = [], cells = {}, filled = [];
  names.forEach((name, i) => {
    const L = colLetter(NEW_FIRST + i);
    cells[L + '4'] = { v: name };
    if (!hasF(L)) { filled.push(L); clears.push({ tab: tab.title, range: L + '1:' + L + '2' }); Object.assign(cells, modelCells(L)); }
  });
  for (let c = NEW_FIRST + names.length; c <= last; c++) {
    const L = colLetter(c);
    if (String(val(row[L + '4'])).trim() || hasF(L)) clears.push({ tab: tab.title, range: L + '1:' + L + MODEL_LAST_ROW });
  }
  await adapter.batchWrite({ clears, cells: { [tab.title]: cells } });
  // the look of a group column (alignment, number formats, colours), as the register's own script gives it
  if (adapter.formatTotalColumn) for (const L of filled) { try { await adapter.formatTotalColumn(tab.title, L); } catch (e) { /* only the look */ } }
  return { done: true, names, filled };
}

/* where a tab's name is written in the list of "Total achitări" (the Total formulas find the tab by it): { tab, a1 } or null */
export async function locateName(adapter, tabs, name) {
  const tab = tabs.find(x => plain(x.title) === 'total achitari');
  if (!tab) return null;
  const probe = await adapter.read(tab.title, ['F6', 'G6']);
  const isNew = plain(val(probe.F6)) === 'online' && plain(val(probe.G6)) === 'offline';
  const first = isNew ? NEW_FIRST : 6, last = isNew ? Math.min(NEW_LAST, await widthOf(adapter, tab.title)) : 35;
  const keys = []; for (let c = first; c <= last; c++) keys.push(colLetter(c) + '4');
  if (!keys.length) return null;
  const row = await adapter.read(tab.title, keys);
  const at = keys.find(k => row[k] && row[k].v === name);
  return at ? { tab: tab.title, a1: at } : null;
}

/* before the new tab is written: nothing to do (the old layout writes the name with the tab, the new one lists it afterwards, in finishTotal) */
export async function prepareTotal() { /* nothing */ }

/* the new layout, once the tab is made and filled: the list is made as the register's script makes it, and the name must be in it */
export async function finishTotal(adapter, total, title) {
  if (!total || !total.reconcile) return;
  const tabs = await adapter.tabs();
  await reconcileTotal(adapter, tabs);
  const at = await locateName(adapter, tabs, title);
  if (!at) throw new Error('numele filei nu a ajuns în „Total achitări”');
}

/* when the new tab could not be completed and was taken away: the list is made again without it (the register's script may have listed it already) */
export async function undoTotal(adapter, total) {
  if (!total || !total.reconcile) return;
  try { await reconcileTotal(adapter, await adapter.tabs()); } catch (e) { /* the register's script puts the list right at its next run */ }
}
