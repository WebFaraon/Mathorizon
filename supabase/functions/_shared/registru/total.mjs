/* The list of group tabs in "Total achitări" (what a group's money is added up from). Two layouts:
     old   30 columns F:AI are prepared with formulas; a group is listed by writing its tab name in the first empty cell of row 4 (F4:AI4).
     new   (the template of 2026-10-13) E, F, G are the totals (all / Online / Offline) and the groups start at H; the sheet holds the formulas of ONE model
           column (H1:H32) and the totals add up H4 to the LAST COLUMN OF THE SHEET: a new group is a NEW column, copied from the model, with the name in row 4.
   readTotal says where the next name goes (and whether a column has to be copied first, or the formulas of a group column written: ./total-model.mjs); the adapters do the copy
   (copyColumn / removeColumn) and the write (batchWrite). Plain ES module. */
import { colLetter } from './parse.mjs';
import { modelCells, MODEL_LAST_ROW } from './total-model.mjs';

const plain = t => String(t == null ? '' : t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const val = c => (c && c.v != null ? c.v : '');
export const NEW_FIRST = 8;                 // H
export const NEW_LAST = 60;
const PLACEHOLDER = /^sheet\d*$/i;           // the template lists an empty tab "Sheet3" as an example

export function firstFree(row) {
  for (let i = 0; i < row.length; i++) if (row[i] === '' || row[i] == null) return { a1: colLetter(6 + i) + '4', index: i };
  return null;
}

/* how many columns the tab has (a read beyond the grid is an error in Google); an adapter without it (the test books) is read up to NEW_LAST */
const widthOf = async (adapter, title) => (adapter.width ? await adapter.width(title) : NEW_LAST);

/* tabs: adapter.tabs(). Returns { exists: false } or { exists, title, layout, free: { a1, index } | null, addColumn: { from, to, rows: [1, 32] } | null, fill: [letters] }.
   fill = the columns that get the formulas of the model written (the register's own button writes them at every new group, the platform did not: a group column without them
   counts for nothing in the totals E, F, G): the free column when no column to copy from has formulas, and any named column that has none. */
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
  const width = await widthOf(adapter, tab.title), last = Math.min(NEW_LAST, width);
  const keys = [];
  for (let c = NEW_FIRST; c <= last; c++) keys.push(colLetter(c) + '4', colLetter(c) + '3');
  const row = keys.length ? await adapter.read(tab.title, keys) : {};
  const hasF = L => !!(row[L + '3'] && row[L + '3'].f);
  const modelH = hasF(colLetter(NEW_FIRST));                  // is there a column of formulas to copy from
  const bare = [];                                            // groups already listed whose column has no formulas
  for (let c = NEW_FIRST; c <= last; c++) {
    const L = colLetter(c), name = String(val(row[L + '4'])).trim();
    if (name && !PLACEHOLDER.test(name)) { if (!hasF(L)) bare.push(L); continue; }
    // free: a column that already has the formulas is used as it is; the first column (H) is filled in place; a later one is copied from H when H has formulas, else filled
    const prepared = hasF(L);
    const fillNew = !prepared && (c === NEW_FIRST || !modelH);
    const addColumn = !prepared && c !== NEW_FIRST && modelH ? { from: colLetter(NEW_FIRST), to: L, rows: [1, 32] } : null;
    return { exists: true, title: tab.title, layout: 'new', free: { a1: L + '4', index: c - NEW_FIRST }, addColumn, fillNew, fill: (fillNew ? [L] : []).concat(bare) };
  }
  // every column of the sheet has a name: the next group is a new column to the right (the totals add up to the LAST column of the sheet)
  if (width < NEW_LAST) {
    const c = width + 1, L = colLetter(c);
    return { exists: true, title: tab.title, layout: 'new', free: { a1: L + '4', index: c - NEW_FIRST }, addColumn: { from: colLetter(NEW_FIRST), to: L, rows: [1, 32] }, fillNew: !modelH, fill: (modelH ? [] : [L]).concat(bare) };
  }
  return { exists: true, title: tab.title, layout: 'new', free: null, addColumn: null, fillNew: false, fill: bare };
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

/* before the name is written: the column is made when the layout needs one (copied from the model column), then the formulas of the model are written where a column has none */
export async function prepareTotal(adapter, total) {
  if (!total) return;
  if (total.addColumn) await adapter.copyColumn(total.title, total.addColumn.from, total.addColumn.to, total.addColumn.rows[0], total.addColumn.rows[1]);
  if (total.fill && total.fill.length) {
    const cells = {};
    total.fill.forEach(L => Object.assign(cells, modelCells(L)));
    await adapter.batchWrite({ clears: [], cells: { [total.title]: cells } });
    // the look of a group column (alignment, number formats, colours), as the register's own script gives it
    if (adapter.formatTotalColumn) for (const L of total.fill) { try { await adapter.formatTotalColumn(total.title, L); } catch (e) { /* only the look */ } }
  }
}
/* when the new tab could not be completed: the column that was made for it goes away again (it is the last one, nothing shifts) */
export async function undoTotal(adapter, total) {
  if (!total) return;
  if (total.addColumn) { try { await adapter.removeColumn(total.title, total.addColumn.to); } catch (e) { /* it stays, empty: the totals ignore a column with no name */ } }
  else if (total.fillNew && total.free) {
    // the formulas written for the free column go away again (the column was there before: only its content is cleared)
    const L = total.free.a1.replace(/\d+/g, '');
    try { await adapter.batchWrite({ clears: [{ tab: total.title, range: L + '3:' + L + MODEL_LAST_ROW }], cells: {} }); } catch (e) { /* the formulas stay: harmless without a name */ }
  }
}
