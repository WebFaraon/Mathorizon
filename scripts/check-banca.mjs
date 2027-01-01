/* Verifică banca de exerciții pe clase (npm run check:banca [clasa]):
   forma (regulile din docs/barem-explicatii.md), răspunsul recalculat separat (rândul „?”) și fiecare egalitate numerică din texte. */
import { createRequire } from 'node:module';
import { readAll, figure } from './banca-lib.mjs';
const require = createRequire(import.meta.url);
const { lintStatic } = require('./_explicatie-rules.js');
let katex = null; try { katex = require('katex'); } catch (e) { try { katex = require(process.env.KATEX_JS); } catch (e2) { /* fără katex local sărim parsarea */ } }
const only = process.argv[2] ? +process.argv[2] : 0;
let bad = 0, eqs = 0, ok = 0; const err = (x, m) => { bad++; console.log(`  ${x.id} (${x.file}:${x.line}) ${m}`); };

/* ---------- LaTeX -> număr (sau funcție de variabile) ---------- */
function group(s, i) { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j; } throw new Error('acolada'); }
function toJs(t) {
  if (/(^|[^a-zA-Z\\])[fgPV]('|′)?\(/.test(t)) throw new Error('valoare de functie');
  let s = t.replace(/\\[,;:! ]/g, '').replace(/\\(left|right|big|Big|bigl|bigr|Bigl|Bigr|displaystyle)(?![a-z])/g, '').replace(/\{,\}/g, '.').replace(/\\dfrac|\\tfrac/g, '\\frac').replace(/\\cdot|\\times/g, '*').replace(/−/g, '-').replace(/\\%/g, '/100').replace(/\\pi/g, 'π').replace(/\^\\circ/g, '').replace(/~/g, '');
  const conv = q => { let o = '', i = 0; while (i < q.length) { const c = q[i];
    if (q.startsWith('\\frac', i)) { let a = i + 5; if (q[a] !== '{') throw new Error('frac'); const b = group(q, a), c2 = group(q, b + 1); const fr = '((' + conv(q.slice(a + 1, b)) + ')/(' + conv(q.slice(b + 2, c2)) + '))'; const mix = /[\d]$/.test(o) && /^\d+$/.test(q.slice(a + 1, b)) && /^\d+$/.test(q.slice(b + 2, c2)); if (mix) { const m = o.match(/(\d+)$/); o = o.slice(0, -m[1].length) + '(' + m[1] + '+' + fr + ')'; } else o += fr; i = c2 + 1; continue; }
    if (q.startsWith('\\sqrt', i)) { let a = i + 5, n = '2'; if (q[a] === '[') { const e = q.indexOf(']', a); n = q.slice(a + 1, e); a = e + 1; } if (q[a] !== '{') throw new Error('sqrt'); const b = group(q, a); o += 'rt(' + conv(q.slice(a + 1, b)) + ',' + conv(n) + ')'; i = b + 1; continue; }
    if (q.startsWith('\\log_', i)) { let a = i + 5, base; if (q[a] === '{') { const e = group(q, a); base = conv(q.slice(a + 1, e)); a = e + 1; } else { base = q[a]; a++; } while (q[a] === ' ') a++; let m; if (q[a] === '(') { let d = 0, j = a; for (; j < q.length; j++) { if (q[j] === '(') d++; if (q[j] === ')' && --d === 0) break; } o += 'lg(' + conv(q.slice(a + 1, j)) + ',' + base + ')'; i = j + 1; } else if (q.startsWith('\\frac', a)) { const b = group(q, a + 5), c2 = group(q, b + 1); o += 'lg(' + conv(q.slice(a, c2 + 1)) + ',' + base + ')'; i = c2 + 1; } else if ((m = q.slice(a).match(/^[\d.]+(\^(\{[^}]*\}|\d))?/))) { o += 'lg(' + conv(m[0]) + ',' + base + ')'; i = a + m[0].length; } else throw new Error('log'); continue; }
    if (q.startsWith('\\lg', i) || q.startsWith('\\ln', i)) { const ln = q.startsWith('\\ln', i); let a = i + 3; while (q[a] === ' ') a++; const m = q.slice(a).match(/^[\d.]+(\^(\{[^}]*\}|\d))?/); if (!m) throw new Error('lg'); o += 'lg(' + conv(m[0]) + (ln ? ',Math.E)' : ',10)'); i = a + m[0].length; continue; }
    const fn = q.slice(i).match(/^\\(sin|cos|operatorname\{tg\}|operatorname\{ctg\})\s*(\d+)(\^\\circ)?/); if (fn) { const d = `(${fn[2]}*Math.PI/180)`; o += fn[1] === 'sin' ? `Math.sin${d}` : fn[1] === 'cos' ? `Math.cos${d}` : fn[1].includes('ctg') ? `(1/Math.tan${d})` : `Math.tan${d}`; i += fn[0].length; continue; }
    if (c === '\\') throw new Error('comanda');
    if (c === '^') { if (q[i + 1] === '{') { const b = group(q, i + 1); o += '**(' + conv(q.slice(i + 2, b)) + ')'; i = b + 1; } else { o += '**(' + q[i + 1] + ')'; i += 2; } continue; }
    if (c === '{') { const b = group(q, i); o += '(' + conv(q.slice(i + 1, b)) + ')'; i = b + 1; continue; }
    o += c; i++; } return o; };
  s = s.replace(/\\(sin|cos|operatorname\{c?tg\})\s*(\d+)\^/g, '\\$1 $2^'); // unghiul în grade
  s = conv(s).replace(/\s+/g, '').replace(/:/g, '/').replace(/\[/g, '(').replace(/\]/g, ')');
  if (!s || /[;,]$|^[;,]/.test(s) || /[<>≤≥∈|!]/.test(s)) throw new Error('nu e expresie');
  s = s.replace(/π/g, '(Math.PI)');
  // înmulțirea subînțeleasă
  let prev = ''; while (prev !== s) { prev = s; s = s.replace(/(\d|\))(?=(rt\(|lg\(|Math|\(|[a-zA-Z](?![a-zA-Z(.])))/g, (m, a, b, off) => { const before = s.slice(0, off + 1); if (/(rt|lg|Math\.(sin|cos|tan)|Math\.)$/.test(before)) return a; return a + '*'; }).replace(/\*\*\*/g, '**').replace(/\)(?=[\d])/g, ')*'); if (/\*\*\*\*/.test(s)) throw new Error('x'); }
  s = s.replace(/(^|[^a-zA-Z.])([a-zA-Z])(?=([a-zA-Z])(?![a-zA-Z(.]))/g, '$1$2*').replace(/([a-zA-Z])(?=\((?!Math))/g, (m, a, off) => /(rt|lg|sin|cos|tan)$/.test(s.slice(0, off + 1)) ? a : a + '*');
  // -a**b nu e permis în JS
  s = s.replace(/(^|[(*/+,-])-(\d+(?:\.\d+)?|\([^()]*\)|[a-z])\*\*/g, '$1-1*$2**');
  return s;
}
const VARS = 'abcdefhklmnpqrstuvwxyzABCDEFGHIKLMNOPRSTUVX'.split('').filter(v => v !== 'e');
const rt = (x, n) => { if (x < 0 && n % 2 === 0) return NaN; return x < 0 ? -Math.pow(-x, 1 / n) : Math.pow(x, 1 / n); }, lg = (x, b) => Math.log(x) / Math.log(b);
function compile(t) { const js = toJs(t); const bare = js.replace(/Math\.[a-zA-Z]+|rt\(|lg\(/g, ' '); const v = [...new Set(bare.match(/[a-zA-Z]/g) || [])]; const f = new Function('rt', 'lg', ...VARS, 'return (' + js + ')'); return { v, f: o => f(rt, lg, ...VARS.map(k => o[k])) }; }
export function num(t) { try { const c = compile(t); if (c.v.length) return null; const r = c.f({}); return Number.isFinite(r) ? r : null; } catch (e) { return null; } }
const same = (a, b) => Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
function ident(a, b) { let A, B; try { A = compile(a); B = compile(b); } catch (e) { return null; } if (!B.v.length) return null; /* înlocuirea literelor cu valori */ if (/[A-Z]/.test([...A.v, ...B.v].join(''))) return null; let good = 0; for (let k = 0; k < 14; k++) { const o = {}; VARS.forEach((v, i) => { o[v] = 1.37 + ((k * 7 + i * 3) % 11) * 0.713 + k * 0.11; }); let x, y; try { x = A.f(o); y = B.f(o); } catch (e) { return null; } if (!Number.isFinite(x) || !Number.isFinite(y)) continue; if (!same(x, y) && Math.abs(x - y) > 1e-5 * Math.abs(x)) return false; good++; } return good > 2 ? true : null; }

function formulas(t) { const o = []; t.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { o.push([m, 1]); return ' '; }).replace(/\$([^$\n]+?)\$/g, (_, m) => { o.push([m, 0]); return ' '; }); return o; }
function checkEq(x, t, where) {
  formulas(t).forEach(([f]) => {
    const env = f.match(/\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}/); const rows = env ? env[1].split(/\\\\/) : [f]; let prev = null;
    rows.forEach(r => { const cont = /^\s*&\s*=/.test(r); r = r.replace(/&/g, ''); const parts = r.split(/\\Rightarrow|\\Leftrightarrow|\\quad|\\qquad|\\text\{[^}]*\}|\\approx|\\neq|\\ne(?![a-z])|\\leq?(?![a-zA-Z])|\\geq?(?![a-zA-Z])|\\lt|\\gt|<|>|;|, |\\in(?![a-z])|\\to/);
      parts.forEach((p, pi) => { const seg = p.split('='); if (pi === 0 && cont) { seg[0] = prev == null ? '' : prev; } for (let i = 1; i < seg.length; i++) { const a = num(seg[i - 1]), b = num(seg[i]); if (a != null && b != null) { eqs++; if (!same(a, b)) err(x, `${where}: ${seg[i - 1].trim()} = ${seg[i].trim()} este FALS (${a} si ${b})`); } else if (i === 1 && pi === 0 && cont || i > 1) { const q = ident(seg[i - 1], seg[i]); if (q === false) err(x, `${where}: nu e identitate: ${seg[i - 1].trim()} = ${seg[i].trim()}`); else if (q) eqs++; } }
        prev = seg[seg.length - 1]; }); });
  });
}

/* ---------- unelte pentru rândul „?” ---------- */
const H = { I: f => ({ iv: f }), L: (...a) => ({ list: a }), yes: b => b ? '\\text{Da}' : '\\text{Nu}',  gcd: (...a) => a.reduce(function g(p, q) { return q ? g(q, p % q) : p; }), S: (a, b, f) => { let s = 0; for (let i = a; i <= b; i++) s += f(i); return s; }, cnt: (a, b, f) => { let s = 0; for (let i = a; i <= b; i++) if (f(i)) s++; return s; }, all: (a, b, f) => { const o = []; for (let i = a; i <= b; i++) if (f(i)) o.push(i); return o; }, one: (a, b, f) => { const o = H.all(a, b, f); if (o.length !== 1) throw new Error('solutii: ' + o.slice(0, 5)); return o[0]; },
  root: (f, a, b) => { let p = f(a); if (p * f(b) > 0) throw new Error('fara schimbare de semn'); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, q = f(m); if (p * q <= 0) b = m; else { a = m; p = q; } } return (a + b) / 2; }, divs: n => H.all(1, n, d => n % d === 0), prime: n => n > 1 && H.cnt(1, n, d => n % d === 0) === 2, det: m => m.length === 1 ? m[0][0] : m[0].reduce((s, v, j) => s + (j % 2 ? -v : v) * H.det(m.slice(1).map(r => r.filter((_, k) => k !== j))), 0), mul: (a, b) => a.map(r => b[0].map((_, j) => r.reduce((s, v, k) => s + v * b[k][j], 0))), sq: Math.sqrt, cb: Math.cbrt, PI: Math.PI, int: (f, a, b) => { const n = 20000, h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }, der: (f, x) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5, dist: (a, b) => Math.hypot(...a.map((v, i) => v - b[i])), area: (...p) => Math.abs(p.reduce((s, q, i) => { const r = p[(i + 1) % p.length]; return s + q[0] * r[1] - q[1] * r[0]; }, 0)) / 2, C: (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }, fact: n => n < 2 ? 1 : n * H.fact(n - 1), min: (f, a, b) => { let m = Infinity; for (let i = 0; i <= 200000; i++) m = Math.min(m, f(a + (b - a) * i / 200000)); return m; }, max: (f, a, b) => -H.min(x => -f(x), a, b), sin: d => Math.sin(d * Math.PI / 180), cos: d => Math.cos(d * Math.PI / 180), log: (x, b) => Math.log(x) / Math.log(b), digits: n => String(n).split('').map(Number), abs: Math.abs, floor: Math.floor, LIM: (f) => f(1e6) };
const run = s => new Function(...Object.keys(H), 'return (' + s + ')')(...Object.values(H));

const files = readAll().filter(c => !only || c.grade === only), ids = new Set(), titles = new Map();
/* lățimea văzută a membrului stâng: comenzile LaTeX nu se numără ca litere */
const visLhs = (m, off) => { const q = (m.match(/\("(.*)\.\.\."\)/) || [])[1] || ''; return q.replace(/\\mathcal/g, '').replace(/\\(sqrt|cdot|frac|tfrac|left|right|,)/g, '*').replace(/[{}^_]/g, '').length <= (off ? 14 : 9); };
const P9 = [0, 3, 2, 3, 5, 2, 4, 6, 5, 5, 5, 6, 4];
for (const c of files) { let n = 0; const typed = [];
  for (const x of c.ex) { n++;
    if (ids.has(x.id)) err(x, 'id dublu'); ids.add(x.id);
    const k = c.grade + (x.off ? x.sub : '') + x.title.toLowerCase(); if (titles.has(k)) err(x, 'titlu dublu: ' + x.title); titles.set(k, 1);
    if (!x.st || !x.steps.length || x.ans == null || !x.chk) { err(x, 'lipseste enuntul, pasii, raspunsul sau verificarea'); continue; }
    const pts = x.steps.reduce((s, q) => s + q.p, 0); if (x.off && pts !== x.pts) err(x, `puncte ${pts}, oficial ${x.pts}`); if (c.grade === 9 && !x.off && pts !== P9[+x.cat.slice(2)]) err(x, `puncte ${pts}, itemul are ${P9[+x.cat.slice(2)]}`); if (pts < 2 || pts > 10) err(x, 'puncte ' + pts);
    const texts = [['titlu', x.title], ['enunt', x.st], ...x.steps.flatMap((s, i) => [['criteriul ' + (i + 1), s.d], ['explicatia ' + (i + 1), s.x]]), ['raspuns', '$' + x.ans + '$']];
    texts.forEach(([w, t]) => { if (/—/.test(t)) err(x, w + ': liniuta lunga'); if (/[şţ]/i.test(t)) err(x, w + ': sedila'); if (/<[a-zA-Z/!]/.test(t)) err(x, w + ': < lipit de litera'); if (/\d,\d/.test(t.replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, '')) === false && /\$[^$]*\d,\d[^$]*\$/.test(t)) err(x, w + ': virgula zecimala fara {,}');
      if (((t.replace(/\$\$/g, '').match(/\$/g) || []).length) % 2) err(x, w + ': $ nepereche');
      if (katex) formulas(t).forEach(([f]) => { try { katex.renderToString(f, { strict: false }); } catch (e) { err(x, `${w}: KaTeX ${e.message.slice(0, 90)}`); } }); checkEq(x, t, w); });
    if (/\.$/.test(x.title) || /\$/.test(x.title)) err(x, 'titlu cu punct sau formula');
    x.steps.forEach((s, i) => { if (/[.:]$/.test(s.d)) err(x, 'criteriul ' + (i + 1) + ' se termina cu semn'); if (!s.x) err(x, 'pasul ' + (i + 1) + ' fara explicatie'); else lintStatic(s.x).filter(m => !(/membrul stang dinaintea/.test(m) && visLhs(m, x.off)) && !(/in afara unui/.test(m) && /begin\{(cases|pmatrix|vmatrix)\}/.test(s.x))).forEach(m => err(x, 'explicatia ' + (i + 1) + ': ' + m)); });
    if (x.alt && new Set([x.ans, ...x.alt]).size !== x.alt.length + 1) err(x, 'variante dublate');
    if ((x.off ? /cm|\\circ|\b(lei|kg)\b/ : /\\text(?!\{(Da|Nu|da|nu)\})|cm|\^\\circ/).test(x.ans) || x.ans.startsWith('=')) err(x, 'raspuns cu unitate');
    if (x.fig) try { figure(x.fig); } catch (e) { err(x, e.message); }
    let v; try { v = run(x.chk); } catch (e) { err(x, 'verificarea a picat: ' + e.message); continue; }
    // testele oficiale: răspunsul se scrie (număr, listă, mulțime) sau are variante proprii (~)
    if (x.off) { const typable = typeof v === 'number' || (v && v.list) || (Array.isArray(v) && v.length); if (!typable && !x.alt) err(x, 'raspuns care nu se poate scrie: lipsesc variantele ~'); }
    if (typeof v === 'function') { const f = compile(x.ans); let g = 0; for (let k = 0; k < 9; k++) { const q = {}; VARS.forEach((w, i) => { q[w] = 3.1 + k * 0.73 + i * 0.01; }); const a = f.f(q), b = v(q[f.v[0] || 'x']); if (same(a, b)) g++; } if (g < 9) err(x, 'RASPUNS GRESIT (expresie): ' + x.ans); else ok++; }
    else if (Array.isArray(v) && !v.length) { if (x.ans !== '\\varnothing') err(x, 'RASPUNS GRESIT: nu are solutii, scris ' + x.ans); else ok++; }
    else if (typeof v === 'number') { const a = num(x.ans); typed.push(x.id); if (a == null) err(x, 'raspunsul nu e numar: ' + x.ans); else if (Math.abs(a - v) > 1e-4 * Math.max(1, Math.min(100, Math.abs(v)))) err(x, `RASPUNS GRESIT: scris ${a}, recalculat ${v}`); else ok++; }
    else if (v && v.iv) { // mulțime de intervale: comparăm apartenența pe puncte
      const T = []; let okk = true; x.ans.replace(/\\cup/g, '|').replace(/\\left|\\right|\\,/g, '').split('|').forEach(s => { const m = s.trim().match(/^([(\[])(.+);(.+)([)\]])$/); const q = t => /\\infty/.test(t) ? (/-/.test(t) ? -Infinity : Infinity) : num(t); if (!m || q(m[2]) == null || q(m[3]) == null) okk = false; else T.push([q(m[2]), q(m[3]), m[1] === '[', m[4] === ']']); });
      const inn = p => T.some(([a, b, ca, cb]) => (p > a || (ca && p === a)) && (p < b || (cb && p === b))); const pts2 = []; for (let p = -60; p <= 60; p += 0.0625) pts2.push(p); T.forEach(([a, b]) => [a, b].filter(Number.isFinite).forEach(z => pts2.push(z, z - 1e-4, z + 1e-4)));
      if (!okk || pts2.some(p => !!v.iv(p) !== inn(p))) err(x, 'RASPUNS GRESIT (interval): ' + x.ans); else ok++; }
    else if (v && v.list) { const a = x.ans.split(';').map(q => num(q.replace(/\\ /g, '').trim())); if (a.length !== v.list.length || a.some((q, i) => q == null || Math.abs(q - v.list[i]) > 1e-5)) err(x, `RASPUNS GRESIT: scris ${x.ans}, recalculat ${v.list}`); else ok++; }
    else if (typeof v === 'string') { if (x.ans !== v) err(x, `RASPUNS GRESIT: scris ${x.ans}, recalculat ${v}`); else ok++; }
    else if (Array.isArray(v)) { const a = (x.ans.replace(/\\left|\\right/g, '').trim().match(/^\\\{([\s\S]*)\\\}$/) || [])[1]; const list = a == null ? null : a.split(';').map(q => num(q.replace(/\\[,; ]/g, ''))); if (!list || list.length !== v.length || list.some(q => q == null) || v.some(q => !list.some(w => Math.abs(w - q) < 1e-5))) err(x, `RASPUNS GRESIT: scris ${x.ans}, recalculat {${v}}`); else ok++; }
    else if (v === true) ok++; else err(x, 'verificarea a dat ' + v);
  }
  const by = {}; c.ex.forEach(x => { by[x.sub] = by[x.sub] || { usor: 0, mediu: 0, dificil: 0, legendar: 0 }; by[x.sub][x.d]++; });
  console.log(`clasa ${c.grade}: ${n} exercitii, ${typed.length} cu raspuns numeric, ${c.chapters.length || 12} capitole, tipuri ${Object.keys(by).length}`);
}
files.forEach(c => c.tests.forEach(t => { const q = c.ex.filter(x => x.off === t.t).map(x => x.no).sort((a, b) => a - b).join(); if (q !== '1,2,3,4,5,6,7,8,9,10,11,12' || t.pts.reduce((a, b) => a + b) !== 50) { bad++; console.log('  testul ' + t.t + ' nu e intreg: ' + q); } }));
console.log(`${ok} raspunsuri confirmate, ${eqs} egalitati recalculate${katex ? '' : ' (fara KaTeX local)'}, ${bad} probleme`);
process.exit(bad ? 1 : 0);
