/* Google Sheets, read only, with a service account and nothing else: a signed JWT (WebCrypto) swapped for an access token, then two calls
   (tab list, values of the group tabs). Plain ES module: runs in Node (tests) and in the Supabase Edge Function (Deno). */

const b64u = bytes => {
  let s = ''; for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
};
const enc = t => new TextEncoder().encode(t);

async function signJwt(key, scope) {
  const pem = key.private_key.replace(/-----[A-Z ]+-----/g, '').replace(/\s+/g, '');
  const der = Uint8Array.from(atob(pem), c => c.charCodeAt(0));
  const k = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(enc(JSON.stringify({ alg: 'RS256', typ: 'JWT' })));
  const body = b64u(enc(JSON.stringify({ iss: key.client_email, scope, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })));
  const sig = new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', k, enc(head + '.' + body)));
  return head + '.' + body + '.' + b64u(sig);
}

const SCOPE_READ = 'https://www.googleapis.com/auth/spreadsheets.readonly https://www.googleapis.com/auth/drive.metadata.readonly';
const SCOPE_WRITE = 'https://www.googleapis.com/auth/spreadsheets';
const cached = {};
export async function accessToken(key, write) {
  const scope = write ? SCOPE_WRITE : SCOPE_READ, id = key.client_email + '|' + scope, c = cached[id];
  if (c && c.exp > Date.now() + 60000) return c.token;
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: await signJwt(key, scope) })
  });
  const j = await res.json();
  if (!j.access_token) throw new Error('Login Google eșuat: ' + JSON.stringify(j).slice(0, 200));
  cached[id] = { token: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
  return cached[id].token;
}

/* Google's per-minute quota is used up: the caller stops and the next run continues (nothing is marked as failed) */
export class QuotaError extends Error {}

async function get(token, url) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { headers: { authorization: 'Bearer ' + token } });
    if ((res.status === 429 || res.status >= 500) && attempt < 3) { await new Promise(r => setTimeout(r, 2000 * 2 ** attempt)); continue; }
    const j = await res.json().catch(() => ({}));
    if (res.status === 429) throw new QuotaError('Google: limita pe minut a fost atinsă');
    if (!res.ok) throw new Error(`Google ${res.status}: ${JSON.stringify(j.error || j).slice(0, 240)}`);
    return j;
  }
}

async function send(token, method, url, body) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { method, headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify(body) });
    if ((res.status === 429 || res.status >= 500) && attempt < 3) { await new Promise(r => setTimeout(r, 2000 * 2 ** attempt)); continue; }
    const j = await res.json().catch(() => ({}));
    if (res.status === 429) throw new QuotaError('Google: limita pe minut a fost atinsă');
    if (!res.ok) throw new Error(`Google ${res.status}: ${JSON.stringify(j.error || j).slice(0, 240)}`);
    return j;
  }
}

const GENERAL = new Set(['total achitari', 'disponibilitate', 'disponibilitate vara', 'configurari', 'remunerare']);      // 'remunerare': the pay-rates tab of the newest registers, not a group
const plain = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const q = t => "'" + t.replace(/'/g, "''") + "'";

/* { title, tabs: [{ title, sheetId, hidden, values }] }: the values (as calculated, no formulas) of every group tab, A1:AC198 */
export async function readWorkbook(key, spreadsheetId) {
  const token = await accessToken(key);
  const base = 'https://sheets.googleapis.com/v4/spreadsheets/' + encodeURIComponent(spreadsheetId);
  const meta = await get(token, base + '?fields=properties.title,sheets.properties(title,sheetId,hidden)');
  const tabs = meta.sheets.map(s => ({ title: s.properties.title, sheetId: s.properties.sheetId, hidden: !!s.properties.hidden, values: null }));
  const groupTabs = tabs.filter(t => !GENERAL.has(plain(t.title)));
  for (let i = 0; i < groupTabs.length; i += 8) {                                  // a few tabs per call keeps the URL short
    const part = groupTabs.slice(i, i + 8);
    const r = await get(token, base + '/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&majorDimension=ROWS&' + part.map(t => 'ranges=' + encodeURIComponent(q(t.title) + '!A1:AC198')).join('&'));
    part.forEach((t, k) => { t.values = r.valueRanges[k].values || []; });
  }
  // the general tabs: payments to the teacher, availability (regular and summer), the dropdown lists
  const GENERAL_RANGES = { 'total achitari': 'A1:BH32', 'disponibilitate': 'A1:V16', 'disponibilitate vara': 'A1:V16', 'configurari': 'A1:Z200' };      // the new format: the list of tabs of Total goes on to the right (H to BH), CONFIGURARI holds tariffs in L:V
  const general = tabs.filter(t => GENERAL_RANGES[plain(t.title)]);
  if (general.length) {
    const r = await get(token, base + '/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&majorDimension=ROWS&' + general.map(t => 'ranges=' + encodeURIComponent(q(t.title) + '!' + GENERAL_RANGES[plain(t.title)])).join('&'));
    general.forEach((t, k) => { t.values = r.valueRanges[k].values || []; });
  }
  return { title: meta.properties.title, tabs };
}

/* ONE group tab: { title (the register's), tabs: [{ title, sheetId, hidden, values }] } in two calls made at the same time. The tab is asked for by name and
   checked by its id (the names change, the ids do not): a name that is not that sheet's today is an error, never another group's data. */
export async function readGroupTab(key, spreadsheetId, sheetId, tab) {
  const token = await accessToken(key);
  const base = 'https://sheets.googleapis.com/v4/spreadsheets/' + encodeURIComponent(spreadsheetId);
  const [meta, vals] = await Promise.all([
    get(token, base + '?fields=properties.title,sheets.properties(title,sheetId,hidden)'),
    get(token, base + '/values/' + encodeURIComponent(q(tab) + '!A1:AC198') + '?valueRenderOption=UNFORMATTED_VALUE&majorDimension=ROWS')
  ]);
  const s = meta.sheets.find(x => String(x.properties.sheetId) === String(sheetId));
  if (!s) throw new Error('Fila nu mai există în registru (id ' + sheetId + ').');
  if (s.properties.title !== tab) throw new Error('Fila s-a redenumit între timp („' + s.properties.title + '”): citirea completă o preia.');
  if (GENERAL.has(plain(tab))) throw new Error('Fila „' + tab + '” nu e o grupă.');
  return { title: meta.properties.title, tabs: [{ title: tab, sheetId: s.properties.sheetId, hidden: !!s.properties.hidden, values: vals.values || [] }] };
}

/* when the file last changed (one light call): a register that did not change is not read at all */
export async function driveModified(key, spreadsheetId) {
  const j = await get(await accessToken(key), 'https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(spreadsheetId) + '?fields=modifiedTime&supportsAllDrives=true');
  return j.modifiedTime;
}

/* ---- writing: what a command needs from a live register (see applyAsync in apply.mjs) ---- */
import { MemoryBook, a1 as cellName, parseA1 } from './memory-book.mjs';

export const toCells = (formulas, values) => {
  const cells = {};
  const fr = formulas || [], vr = values || [];
  const rows = Math.max(fr.length, vr.length);
  for (let r = 0; r < rows; r++) {
    const frow = fr[r] || [], vrow = vr[r] || [];
    const cols = Math.max(frow.length, vrow.length);
    for (let c = 0; c < cols; c++) {
      const x = frow[c], v = vrow[c];
      if (x === '' || x === undefined || x === null) {
        // the rest of an array formula (the new format: CONFIGURARI!A1 is ONE IMPORTRANGE that fills the whole table): the formula grid is empty there, the value is not
        if (v !== '' && v !== undefined && v !== null) cells[cellName(r + 1, c + 1)] = { v };
        continue;
      }
      const isF = typeof x === 'string' && x.startsWith('=');
      cells[cellName(r + 1, c + 1)] = isF ? { v: v === '' ? undefined : v, f: x.slice(1) } : { v: x };
    }
  }
  return cells;
};

/* the tab with the given sheet id of a register: its title now (names change, ids do not) */
export async function tabTitle(key, spreadsheetId, sheetId) {
  const token = await accessToken(key, true);
  const meta = await get(token, 'https://sheets.googleapis.com/v4/spreadsheets/' + encodeURIComponent(spreadsheetId) + '?fields=sheets.properties(title,sheetId)');
  const s = meta.sheets.find(x => String(x.properties.sheetId) === String(sheetId));
  if (!s) throw new Error('Fila nu mai există în registru (id ' + sheetId + ').');
  return s.properties.title;
}

export function createAdapter(key, spreadsheetId) {
  let ids = null;                                             // tab title -> sheet id, read once
  const base = 'https://sheets.googleapis.com/v4/spreadsheets/' + encodeURIComponent(spreadsheetId);
  const ranges = list => list.map(r => 'ranges=' + encodeURIComponent(r)).join('&');
  const two = async list => {                                 // the same ranges as formulas and as calculated values
    const token = await accessToken(key, true);
    const q = ranges(list) + '&majorDimension=ROWS&';
    const [f, v] = await Promise.all([
      get(token, base + '/values:batchGet?valueRenderOption=FORMULA&' + q),
      get(token, base + '/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&' + q)
    ]);
    return list.map((_, k) => [f.valueRanges[k].values || [], v.valueRanges[k].values || []]);
  };
  return {
    async load(tab) {
      const [[f, v], [cf, cv]] = await two([q(tab) + '!A1:AC198', "'CONFIGURARI'!A1:Z200"]);      // Z: the tariffs and pay tables of the new format are in L:V
      return new MemoryBook({ [tab]: { cells: toCells(f, v) }, CONFIGURARI: { hidden: true, cells: toCells(cf, cv) } }, spreadsheetId + '.xlsx');
    },
    async read(tab, keys) {
      const out = {};
      const parts = await two(keys.map(k => q(tab) + '!' + k));
      keys.forEach((k, i) => { const c = toCells(parts[i][0], parts[i][1]); out[k] = c.A1 || { v: null }; });
      return out;
    },
    /* the number of columns of a tab (a read beyond the grid is an error in Google) */
    async width(tab) {
      const token = await accessToken(key, true);
      const meta = await get(token, base + '?fields=sheets.properties(title,gridProperties(columnCount))');
      const s = meta.sheets.find(x => x.properties.title === tab);
      return s ? s.properties.gridProperties.columnCount : 0;
    },
    async tabs() {
      const token = await accessToken(key, true);
      const meta = await get(token, base + '?fields=sheets.properties(title,sheetId,hidden,index)');
      ids = Object.fromEntries(meta.sheets.map(s => [s.properties.title, s.properties.sheetId]));
      return meta.sheets.map(s => ({ title: s.properties.title, sheetId: s.properties.sheetId, hidden: !!s.properties.hidden }));
    },
    /* "Total achitări" of the new format: a new group is a new column, copied from the model column (formulas with their relative references, colours), to the right of the
       last one; the sheet is widened when the column does not exist yet */
    async copyColumn(tab, from, to, rowFrom, rowTo) {
      const token = await accessToken(key, true);
      const meta = await get(token, base + '?fields=sheets.properties(title,sheetId,gridProperties)');
      const s = meta.sheets.find(x => x.properties.title === tab);
      if (!s) throw new Error('Fila „' + tab + '” nu există în registru.');
      const sheetId = s.properties.sheetId, cols = s.properties.gridProperties.columnCount;
      const a = parseA1(from + '1').c - 1, b = parseA1(to + '1').c - 1;
      const requests = [];
      if (b >= cols) requests.push({ appendDimension: { sheetId, dimension: 'COLUMNS', length: b + 1 - cols } });
      requests.push({ copyPaste: { source: { sheetId, startRowIndex: rowFrom - 1, endRowIndex: rowTo, startColumnIndex: a, endColumnIndex: a + 1 }, destination: { sheetId, startRowIndex: rowFrom - 1, endRowIndex: rowTo, startColumnIndex: b, endColumnIndex: b + 1 }, pasteType: 'PASTE_NORMAL', pasteOrientation: 'NORMAL' } });
      await send(token, 'POST', base + ':batchUpdate', { requests });
    },
    /* make a tab at least n columns wide (the list of "Total achitari" grows by one column per group) */
    async ensureWidth(tab, n) {
      const token = await accessToken(key, true);
      const meta = await get(token, base + '?fields=sheets.properties(title,sheetId,gridProperties)');
      const s = meta.sheets.find(x => x.properties.title === tab);
      if (!s) throw new Error('Fila „' + tab + '” nu există în registru.');
      const cols = s.properties.gridProperties.columnCount;
      if (cols < n) await send(token, 'POST', base + ':batchUpdate', { requests: [{ appendDimension: { sheetId: s.properties.sheetId, dimension: 'COLUMNS', length: n - cols } }] });
    },
    /* the look of one group column of "Total achitari", the same the register's own script gives it (formatGroupColumn): the name as a blue underlined link-looking bold text,
       centred rows, number formats (counts, 0.00, 0%, thousands), debts red, balances green, the monthly texts wrapped. Only formats, never values. */
    async formatTotalColumn(tab, letter) {
      const token = await accessToken(key, true);
      await this.tabs();
      if (ids[tab] === undefined) return;
      const col = parseA1(letter + '1').c - 1, sheetId = ids[tab];
      const rgb = h => ({ red: parseInt(h.slice(1, 3), 16) / 255, green: parseInt(h.slice(3, 5), 16) / 255, blue: parseInt(h.slice(5, 7), 16) / 255 });
      const reqs = [];
      const fmt = (r1, r2, o) => {
        const f = {}, fields = [];
        const tf = {};
        if (o.bold) { tf.bold = true; fields.push('userEnteredFormat.textFormat.bold'); }
        if (o.color) { tf.foregroundColor = rgb(o.color); fields.push('userEnteredFormat.textFormat.foregroundColor'); }
        if (o.underline) { tf.underline = true; fields.push('userEnteredFormat.textFormat.underline'); }
        if (Object.keys(tf).length) f.textFormat = tf;
        if (o.h) { f.horizontalAlignment = o.h; fields.push('userEnteredFormat.horizontalAlignment'); }
        if (o.v) { f.verticalAlignment = o.v; fields.push('userEnteredFormat.verticalAlignment'); }
        if (o.nf) { f.numberFormat = { type: 'NUMBER', pattern: o.nf }; fields.push('userEnteredFormat.numberFormat'); }
        if (o.wrap) { f.wrapStrategy = 'WRAP'; fields.push('userEnteredFormat.wrapStrategy'); }
        reqs.push({ repeatCell: { range: { sheetId, startRowIndex: r1 - 1, endRowIndex: r2, startColumnIndex: col, endColumnIndex: col + 1 }, cell: { userEnteredFormat: f }, fields: [...new Set(fields)].join(',') } });
      };
      const C = 'CENTER', M = 'MIDDLE';
      fmt(4, 4, { color: '#1155cc', bold: true, underline: true, h: C, v: M });
      fmt(5, 5, { bold: true, h: C, v: M });
      fmt(6, 7, { bold: true, h: C });
      fmt(8, 11, { h: C });
      fmt(12, 16, { nf: '0', h: C });
      fmt(17, 17, { nf: '0.00', h: C });
      fmt(18, 18, { nf: '0%', h: C });
      fmt(19, 24, { nf: '#,##0', h: C });
      fmt(25, 25, { color: '#cc0000', bold: true, nf: '#,##0', h: C });
      fmt(26, 27, { color: '#274e13', bold: true, nf: '#,##0', h: C });
      fmt(28, 31, { wrap: true, h: C, v: M });
      fmt(32, 32, { color: '#595959', wrap: true, h: C, v: M });
      await send(token, 'POST', base + ':batchUpdate', { requests: reqs });
    },
    /* the colour of a tab (hex), or none (null): the register's own script paints the tab by the state of the group, the platform does it when it writes the state */
    async setTabColor(tab, hex) {
      const token = await accessToken(key, true);
      await this.tabs();
      if (ids[tab] === undefined) return;
      const rgbColor = hex ? { red: parseInt(hex.slice(1, 3), 16) / 255, green: parseInt(hex.slice(3, 5), 16) / 255, blue: parseInt(hex.slice(5, 7), 16) / 255 } : undefined;
      await send(token, 'POST', base + ':batchUpdate', { requests: [{ updateSheetProperties: { properties: Object.assign({ sheetId: ids[tab] }, hex ? { tabColorStyle: { rgbColor } } : {}), fields: 'tabColorStyle' } }] });
    },
    async removeColumn(tab, letter) {
      const token = await accessToken(key, true);
      await this.tabs();
      if (ids[tab] === undefined) return;
      const b = parseA1(letter + '1').c - 1;
      await send(token, 'POST', base + ':batchUpdate', { requests: [{ deleteDimension: { range: { sheetId: ids[tab], dimension: 'COLUMNS', startIndex: b, endIndex: b + 1 } } }] });
    },
    /* the template tab of the new format ("Grup Model") has its student cells (name D1:Z1, manager D7:Z7, status D8:Z8) in plain weight, while the teachers' tabs have them bold:
       a tab made from it gets the same look as the others. Only the weight is set, nothing else of the cells' format changes. */
    async boldStudentCells(tab) {
      const token = await accessToken(key, true);
      await this.tabs();
      if (ids[tab] === undefined) return;
      const rows = [[0, 1], [6, 7], [7, 8]].map(([a, b]) => ({ repeatCell: { range: { sheetId: ids[tab], startRowIndex: a, endRowIndex: b, startColumnIndex: 3, endColumnIndex: 26 }, cell: { userEnteredFormat: { textFormat: { bold: true } } }, fields: 'userEnteredFormat.textFormat.bold' } }));
      await send(token, 'POST', base + ':batchUpdate', { requests: rows });
    },
    /* a copy of a tab (colours, dropdown chips, validations, formulas) with a new name, at the end of the visible tabs */
    async duplicate(sourceTitle, title) {
      const token = await accessToken(key, true);
      const all = await this.tabs();
      const src = all.find(x => x.title === sourceTitle);
      if (!src) throw new Error('Fila-șablon „' + sourceTitle + '” nu mai există.');
      // where the new tab goes: right before CONFIGURARI, as the register's own menu puts it (moveActiveSheet to the index of CONFIGURARI); a register without it: after the last visible tab
      const plainT = x => String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
      const cfgAt = all.findIndex(x => plainT(x.title) === 'configurari');
      const lastVisible = all.reduce((m, x, i) => (!x.hidden ? i : m), all.length - 1);
      const r = await send(token, 'POST', base + ':batchUpdate', { requests: [{ duplicateSheet: { sourceSheetId: src.sheetId, newSheetName: title, insertSheetIndex: cfgAt >= 0 ? cfgAt : lastVisible + 1 } }] });
      const sheetId = r.replies[0].duplicateSheet.properties.sheetId;
      ids[title] = sheetId;
      // the template ("Grup Model") is a hidden tab and a copy keeps that: a group nobody can open from the tab bar (the link in Total achitari does nothing either)
      try { await send(token, 'POST', base + ':batchUpdate', { requests: [{ updateSheetProperties: { properties: { sheetId, hidden: false }, fields: 'hidden' } }] }); }
      catch (e) { /* the group is made; the tab can be shown by hand */ }
      return { sheetId };
    },
    /* a tab gets a new name; `cell` ({ tab, a1, v }) is the cell of "Total achitari" that holds the old name (its formulas find the tab by it),
       changed in the SAME request, so the register never has a name the Total list cannot find */
    async renameTab(oldTitle, newTitle, cell) {
      const token = await accessToken(key, true);
      await this.tabs();
      if (ids[oldTitle] === undefined) throw new Error('Fila „' + oldTitle + '” nu mai există în registru.');
      const requests = [{ updateSheetProperties: { properties: { sheetId: ids[oldTitle], title: newTitle }, fields: 'title' } }];
      if (cell) {
        if (ids[cell.tab] === undefined) throw new Error('Fila „' + cell.tab + '” nu există în registru.');
        const { r, c } = parseA1(cell.a1);
        requests.push({ updateCells: { start: { sheetId: ids[cell.tab], rowIndex: r - 1, columnIndex: c - 1 }, rows: [{ values: [{ userEnteredValue: { stringValue: String(cell.v) } }] }], fields: 'userEnteredValue' } });
      }
      await send(token, 'POST', base + ':batchUpdate', { requests });
      ids[newTitle] = ids[oldTitle]; delete ids[oldTitle];
    },
    async remove(title) {
      const token = await accessToken(key, true);
      await this.tabs();
      if (ids[title] === undefined) return;
      await send(token, 'POST', base + ':batchUpdate', { requests: [{ deleteSheet: { sheetId: ids[title] } }] });
      delete ids[title];
    },
    /* clears (rectangles) and cells of one or more tabs, in ONE request: all or nothing */
    async batchWrite({ clears, cells }) {
      const token = await accessToken(key, true);
      if (!ids) await this.tabs();
      const need = [...new Set((clears || []).map(c => c.tab).concat(Object.keys(cells || {})))];
      for (const tb of need) if (ids[tb] === undefined) throw new Error('Fila „' + tb + '” nu există în registru.');
      const requests = (clears || []).map(({ tab, range }) => {
        const [a, b] = range.split(':').map(parseA1);
        return { updateCells: { range: { sheetId: ids[tab], startRowIndex: a.r - 1, endRowIndex: b.r, startColumnIndex: a.c - 1, endColumnIndex: b.c }, fields: 'userEnteredValue' } };
      });
      Object.keys(cells || {}).forEach(tab => Object.keys(cells[tab]).forEach(k => {
        const c = cells[tab][k], { r, c: col } = parseA1(k);
        const cell = c.f ? { userEnteredValue: { formulaValue: '=' + c.f } }
          : c.v === undefined || c.v === null || c.v === '' ? {}
          : typeof c.v === 'number' ? { userEnteredValue: { numberValue: c.v } } : { userEnteredValue: { stringValue: String(c.v) } };
        requests.push({ updateCells: { start: { sheetId: ids[tab], rowIndex: r - 1, columnIndex: col - 1 }, rows: [{ values: [cell] }], fields: 'userEnteredValue' } });
      }));
      await send(token, 'POST', base + ':batchUpdate', { requests });
    },
    /* all the cells of a tab in ONE request (spreadsheets.batchUpdate is all or nothing): the text as text (a "+373..." header stays text),
       a formula as a formula, an empty value clears the cell */
    async write(tab, cells) {
      const token = await accessToken(key, true);
      if (!ids) {
        const meta = await get(token, base + '?fields=sheets.properties(title,sheetId)');
        ids = Object.fromEntries(meta.sheets.map(s => [s.properties.title, s.properties.sheetId]));
      }
      if (ids[tab] === undefined) throw new Error('Fila „' + tab + '” nu mai există în registru.');
      const requests = Object.keys(cells).map(k => {
        const c = cells[k], { r, c: col } = parseA1(k);
        const cell = c.f ? { userEnteredValue: { formulaValue: '=' + c.f } }
          : c.v === undefined || c.v === null || c.v === '' ? {}
          : typeof c.v === 'number' ? { userEnteredValue: { numberValue: c.v } } : { userEnteredValue: { stringValue: String(c.v) } };
        return { updateCells: { start: { sheetId: ids[tab], rowIndex: r - 1, columnIndex: col - 1 }, rows: [{ values: [cell] }], fields: 'userEnteredValue' } };
      });
      await send(token, 'POST', base + ':batchUpdate', { requests });
    }
  };
}
