/* Banca de exerciții pe clase: citește sursele data/banca/*.txt. Formatul e descris în docs/banca-exercitii.md. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DIR = path.join(ROOT, 'data', 'banca');
export const OUT = path.join(ROOT, 'js', 'banca.js');

/* ---------- figura: puncte, segmente, cercuri, unghiuri -> SVG ---------- */
const P = "[A-Z][0-9']?";
export function figure(src) {
  const pts = {}, hide = new Set(), out = [], labels = [], toks = src.trim().split(/\s+/);
  const circles = [], ells = [], segs = [], arcs = [], spots = [];
  toks.forEach(t => { const m = t.match(new RegExp(`^(\\.?)(${P})\\(([-\\d.]+),([-\\d.]+)\\)$`)); if (m) { pts[m[2]] = [+m[3], +m[4]]; if (m[1]) hide.add(m[2]); } });
  const need = n => { if (!pts[n]) throw new Error('figura: punct necunoscut ' + n + ' in ' + src); return pts[n]; };
  toks.forEach(t => { let m;
    if ((m = t.match(new RegExp(`^@(${P})=([\\d.]+)$`)))) circles.push([need(m[1]), +m[2]]);
    if ((m = t.match(new RegExp(`^e(${P})=([\\d.]+),([\\d.]+)(f?)$`)))) ells.push([need(m[1]), +m[2], +m[3], !!m[4]]); });
  const grid = toks.map(t => t.match(/^\[([-\d.]+),([-\d.]+),([-\d.]+),([-\d.]+)(?:\|[^\]]*)?\]$/)).filter(Boolean).map(m => m.slice(1).map(Number))[0];
  const xs = grid ? [grid[0], grid[1]] : [], ys = grid ? [grid[2], grid[3]] : [];
  Object.values(pts).forEach(([x, y]) => { xs.push(x); ys.push(y); });
  toks.forEach(t => { const m = t.match(new RegExp(`^;(${P})=([\\d.]+)$`)); if (m) ys.push(need(m[1])[1] - m[2]); });
  circles.forEach(([c, r]) => { xs.push(c[0] - r, c[0] + r); ys.push(c[1] - r, c[1] + r); });
  ells.forEach(([c, a, b]) => { xs.push(c[0] - a, c[0] + a); ys.push(c[1] - b, c[1] + b); });
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min(300 / (x1 - x0 || 1), 220 / (y1 - y0 || 1)), M = 30;
  const X = p => +(M + (p[0] - x0) * k).toFixed(1), Y = p => +(M + (y1 - p[1]) * k).toFixed(1);
  const W = Math.round(2 * M + (x1 - x0) * k), H = Math.round(2 * M + (y1 - y0) * k);
  const vis = Object.keys(pts).filter(n => !hide.has(n));
  const cx = vis.reduce((s, n) => s + X(pts[n]), 0) / (vis.length || 1), cy = vis.reduce((s, n) => s + Y(pts[n]), 0) / (vis.length || 1);
  const line = (a, b, d) => `<line x1="${X(a)}" y1="${Y(a)}" x2="${X(b)}" y2="${Y(b)}"${d ? ' stroke-dasharray="6 5" opacity="0.75"' : ''}/>`;
  const unit = (a, b) => { const dx = X(b) - X(a), dy = Y(b) - Y(a), l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  const text = (x, y, s, it) => spots.push([x, y - 5]) && labels.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}"${it ? ' font-size="15" opacity="0.9"' : ''}>${s}</text>`);
  const seg = new RegExp(`^(~?)(${P})(${P})$`);
  toks.forEach(t => { let m;
    if (new RegExp(`^\\.?${P}\\(`).test(t) || /^[@e][A-Z]/.test(t)) return;
    // [x0,x1,y0,y1] = rețea cu axe ([0,9,0,9|10|10|x,_km|y,_lei] = alte etichete); f=x*x-1[a,b] = grafic; T:x,y=text = text liber
    if (/^\[/.test(t)) { const lab = Object.assign(['1', '1', 'x', 'y'], t.replace(/\]$/, '').split('|').slice(1).map(q => q.replace(/_/g, ' '))); let g = ''; for (let a = Math.ceil(grid[0]); a <= grid[1]; a++) g += `M${X([a, 0])} ${Y([0, grid[2]])}V${Y([0, grid[3]])}`; for (let b = Math.ceil(grid[2]); b <= grid[3]; b++) g += `M${X([grid[0], 0])} ${Y([0, b])}H${X([grid[1], 0])}`;
      const x = X([0, 0]), y = Y([0, 0]), xr = X([grid[1], 0]) + 8, yt = Y([0, grid[3]]) - 8; out.unshift(`<path d="${g}" stroke-width="1" opacity="0.28"/>`);
      out.push(`<path d="M${X([grid[0], 0]) - 4} ${y}H${xr}M${xr - 7} ${y - 5}L${xr} ${y}L${xr - 7} ${y + 5}M${x} ${Y([0, grid[2]]) + 4}V${yt}M${x - 5} ${yt + 7}L${x} ${yt}L${x + 5} ${yt + 7}M${X([1, 0])} ${y - 4}v8M${x - 4} ${Y([0, 1])}h8" stroke-width="1.8"/>`);
      text(xr + 2 - 4 * (lab[2].length - 1), y + 20, lab[2], 1); text(x - 14 - 4 * (lab[3].length - 1), yt + 8, lab[3], 1); text(X([1, 0]) - x > 22 && toks.some(q => { const g = q.match(/^f=(.+)\[([-\d.]+),([-\d.]+)\]$/); return g && +g[2] < -0.2 && Math.abs(new Function('x', 'return ' + g[1])(-0.35) + 0.55) < 0.6; }) ? x + 10 : x - 9, y + 17, '0', 1); text(X([1, 0]), y + 19, lab[0], 1); text(x - 7 - 4 * lab[1].length, Y([0, 1]) + 5, lab[1], 1); return; }
    if ((m = t.match(/^f=(.+)\[([-\d.]+),([-\d.]+)\]$/))) { const fn = new Function('x', 'return ' + m[1]), a = +m[2], b = +m[3], lin = [0.25, 0.5, 0.8].every(q => Math.abs(fn(a + (b - a) * q) - fn(a) - (fn(b) - fn(a)) * q) < 1e-6), n = lin ? 1 : 48; let d = ''; for (let q = 0; q <= n; q++) { const x = a + (b - a) * q / n; d += (q ? 'L' : 'M') + X([x, 0]) + ' ' + Y([0, fn(x)]); } out.push(`<path d="${d}" stroke-width="2.6"/>`); return; }
    if ((m = t.match(/^T:([-\d.]+),([-\d.]+)=(.+)$/))) { text(X([+m[1], 0]), Y([0, +m[2]]) + 5, m[3].replace(/_/g, ' '), 1); return; }
    if ((m = t.match(new RegExp(`^;(${P})=([\\d.]+)$`)))) { const c = need(m[1]), r = (+m[2] * k).toFixed(1); out.push(`<path d="M${(X(c) - r).toFixed(1)} ${Y(c)}A${r} ${r} 0 0 0 ${(X(c) + +r).toFixed(1)} ${Y(c)}"/>`); return; } // ;O=3 = semicerc sub O
    if ((m = t.match(seg))) { segs.push([need(m[2]), need(m[3])]); out.push(line(need(m[2]), need(m[3]), m[1])); }
    else if ((m = t.match(new RegExp(`^#((?:${P})+)$`)))) out.push(`<polygon points="${m[1].match(new RegExp(P, 'g')).map(n => X(need(n)) + ',' + Y(need(n))).join(' ')}" fill="var(--text)" fill-opacity="0.1" stroke="none"/>`);
    else if ((m = t.match(new RegExp(`^\\^(${P})(${P})(${P})$`)))) { const v = need(m[2]), a = unit(v, need(m[1])), b = unit(v, need(m[3])), s = 12, x = X(v), y = Y(v);
      out.push(`<path d="M${(x + a[0] * s).toFixed(1)} ${(y + a[1] * s).toFixed(1)}L${(x + (a[0] + b[0]) * s).toFixed(1)} ${(y + (a[1] + b[1]) * s).toFixed(1)}L${(x + b[0] * s).toFixed(1)} ${(y + b[1] * s).toFixed(1)}"/>`); }
    else if ((m = t.match(new RegExp(`^<(${P})(${P})(${P})=(.+)$`)))) { const v = need(m[2]), a = unit(v, need(m[1])), b = unit(v, need(m[3])), s = 24, x = X(v), y = Y(v), cr = a[0] * b[1] - a[1] * b[0];
      out.push(`<path d="M${(x + a[0] * s).toFixed(1)} ${(y + a[1] * s).toFixed(1)}A${s} ${s} 0 0 ${cr > 0 ? 1 : 0} ${(x + b[0] * s).toFixed(1)} ${(y + b[1] * s).toFixed(1)}"/>`);
      let bx = a[0] + b[0], by = a[1] + b[1]; const l = Math.hypot(bx, by) || 1; arcs.push([v, bx / l, by / l]); let d = m[4].length > 4 ? 42 + (m[4].length - 2) * 5 * (bx / l) ** 2 : m[4].length > 3 ? 46 : 42; if (l > 1.87 && Math.abs(by / l) > 0.8) d = Math.max(d, 17 / Math.tan(Math.acos(l / 2))); text(x + bx / l * d, y + by / l * d + 5, m[4], 1); }
    else if ((m = t.match(new RegExp(`^(${P})(${P})=(.+)$`)))) { const a = need(m[1]), b = need(m[2]), u = unit(a, b); let nx = -u[1], ny = u[0]; const mx = (X(a) + X(b)) / 2, my = (Y(a) + Y(b)) / 2;
      if (nx * (mx - cx) + ny * (my - cy) < 0) { nx = -nx; ny = -ny; } const s = m[3].replace(/_/g, ' '), d = 14 + Math.abs(nx) * Math.max(0, s.length - 2) * 4; text(mx + nx * d, my + ny * d + 5, s, 1); }
    else throw new Error('figura: nu inteleg ' + t); });
  circles.forEach(([c, r]) => out.push(`<circle cx="${X(c)}" cy="${Y(c)}" r="${(r * k).toFixed(1)}"/>`));
  ells.forEach(([c, a, b, full]) => { const x = X(c), y = Y(c), A = (a * k).toFixed(1), B = (b * k).toFixed(1), l = (x - a * k).toFixed(1), r = (x + a * k).toFixed(1);
    out.push(full ? `<ellipse cx="${x}" cy="${y}" rx="${A}" ry="${B}"/>` : `<path d="M${l} ${y}A${A} ${B} 0 0 0 ${r} ${y}"/><path d="M${l} ${y}A${A} ${B} 0 0 1 ${r} ${y}" stroke-dasharray="6 5" opacity="0.75"/>`); });
  // litera unui punct: în direcția cea mai liberă (departe de segmente, de arce și de celelalte texte), de preferat spre exterior
  vis.forEach(n => { const x = X(pts[n]), y = Y(pts[n]), l = Math.hypot(x - cx, y - cy), ox = l < 12 ? 0 : (x - cx) / l, oy = l < 12 ? 0 : (y - cy) / l, dirs = [];
    segs.forEach(([a, b]) => { const A = [X(a), Y(a)], B = [X(b), Y(b)], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, t = (x - A[0]) * ux + (y - A[1]) * uy, off = Math.abs((x - A[0]) * uy - (y - A[1]) * ux);
      if (off > 2 || t < -2 || t > L + 2) return; if (t < L - 3) dirs.push([ux, uy]); if (t > 3) dirs.push([-ux, -uy]); });
    arcs.forEach(([v, bx, by]) => { if (v === pts[n]) dirs.push([bx, by]); });
    let dx = 0.7, dy = 0.7, best = -9;
    for (let q = 0; q < 48; q++) { const w = q * Math.PI / 24, a = Math.cos(w), b = Math.sin(w); let free = Math.PI; dirs.forEach(([u, v]) => { free = Math.min(free, Math.acos(Math.max(-1, Math.min(1, a * u + b * v)))); });
      const near = spots.some(([p, r]) => Math.hypot(x + a * 15 - p, y + b * 15 - r) < 17) ? 1.5 : 0, sc = Math.min(free, 1.15) * 1.6 + 0.6 * (a * ox + b * oy) - near; if (sc > best + 1e-9) { best = sc; dx = a; dy = b; } }
    out.push(`<circle cx="${x}" cy="${y}" r="2.6" fill="var(--text)" stroke="none"/>`); text(x + dx * 15, y + dy * 15 + 6, n.replace("'", '′')); });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><g fill="none" stroke="var(--text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${out.join('')}</g><g fill="var(--text)" font-family="'Space Grotesk', system-ui, sans-serif" font-size="17" font-weight="700" text-anchor="middle">${labels.join('')}</g></svg>`;
}

/* ---------- citirea unui fișier ---------- */
export function parse(txt, file) {
  const res = { grade: 0, chapters: [], ex: [], tests: [] }; let cat = null, sub = null, e = null, step = null, n = {}, off = null;
  const L = txt.replace(/^\uFEFF/, '').split(/\r?\n/);
  const fail = (i, m) => { throw new Error(`${file}:${i + 1} ${m}`); };
  const split = s => s.split(/\s+\|\s+/);
  L.forEach((raw, i) => { const s = raw.trimEnd(); let m;
    if (!s.trim() || s.startsWith('//')) return;
    if ((m = s.match(/^clasa (\d+)$/))) { res.grade = +m[1]; return; }
    if (s.startsWith('# ')) { const [id, name, symbol, legend, desc] = split(s.slice(2)); if (!desc) fail(i, 'capitol incomplet'); cat = { id, name, symbol, legend, desc, subs: [] }; res.chapters.push(cat); sub = null; return; }
    if (s.startsWith('## ')) { const [id, name, symbol, desc] = split(s.slice(3)); if (/^ex\d+$/.test(id)) { cat = { id }; sub = { id }; } else { if (!desc) fail(i, 'tip incomplet'); sub = { id, name, symbol, desc }; cat.subs.push(sub); } return; }
    // teste oficiale (clasa a 9-a): „@ 2026-sb 3 2 3 ...” deschide testul cu punctajele celor 12 itemi, „* 3 ex3 C | Titlu” = itemul 3 al testului, pus în categoria ex3
    if ((m = s.match(/^@ (\d{4})-(sb|ss|pr|es1|es2)((?: \d+){12})$/))) { off = { k: m[1].slice(2) + m[2], pts: m[3].trim().split(' ').map(Number), t: m[1] + '-' + m[2] }; res.tests.push(off); return; }
    if (off && (m = s.match(/^\* (\d+) (ex(?:[1-9]|1[0-2])) ([CREL]) \| (.+)$/))) {
      e = { id: 'ex-' + off.k + '-' + m[1].padStart(2, '0'), cat: m[2], sub: m[2], d: { C: 'usor', R: 'mediu', E: 'dificil', L: 'legendar' }[m[3]], title: m[4], st: [], steps: [], line: i + 1, file, off: off.t, no: +m[1], pts: off.pts[m[1] - 1] }; step = null; res.ex.push(e); return; }
    if (s.startsWith('* ')) { if (!sub) fail(i, 'exercitiu fara tip'); const [d, title] = split(s.slice(2)); const D = { C: 'usor', R: 'mediu', E: 'dificil', L: 'legendar' }[d]; if (!D || !title) fail(i, 'antet gresit'); n[sub.id] = (n[sub.id] || 0) + 1;
      e = { id: sub.id + '-' + String(n[sub.id]).padStart(2, '0'), cat: cat.id, sub: sub.id, d: D, title, st: [], steps: [], line: i + 1, file }; step = null; res.ex.push(e); return; }
    if (!e) fail(i, 'rand in afara unui exercitiu');
    if (s.startsWith('! ')) { e.fig = s.slice(2); return; }
    if (s.startsWith('~ ')) { e.alt = split(s.slice(2)); return; } // variantele greșite, când răspunsul nu se poate scrie ca număr
    if (s.startsWith('? ')) { e.chk = s.slice(2); return; }
    if (s.startsWith('> ')) { const q = s.slice(2), a = q.indexOf(' | '); step = { p: +q.slice(0, a), d: q.slice(a + 3), x: [] }; if (!(step.p > 0)) fail(i, 'punctaj gresit'); e.steps.push(step); return; }
    if (s.startsWith('= ')) { e.ans = s.slice(2).trim(); return; }
    if (e.ans != null) fail(i, 'text dupa raspuns');
    (step ? step.x : e.st).push(s); });
  res.ex.forEach(x => { x.st = x.st.join('\n'); x.steps.forEach(q => { q.x = q.x.join('\n'); }); });
  return res;
}
/* o clasă poate avea mai multe fișiere: c9-2026.txt, c9-2025.txt ... (cel mai nou an primul) */
export const readAll = () => { const by = new Map();
  fs.readdirSync(DIR).filter(f => /^c\d+(-\d{4})?\.txt$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)) || (b > a ? 1 : -1)).map(f => parse(fs.readFileSync(path.join(DIR, f), 'utf8'), f))
    .forEach(c => { const o = by.get(c.grade); if (!o) by.set(c.grade, c); else { o.chapters.push(...c.chapters); o.ex.push(...c.ex); o.tests.push(...c.tests); } });
  return [...by.values()]; };
