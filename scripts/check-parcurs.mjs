// Verificări pentru Parcurs: aritmetica din lib.js, generatoarele din gens.js și structura conținutului (js/parcurs/content*.js).
// Rulează cu: npm run check:parcurs
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
/* Verificările se împart în bucăți independente, rulate în paralel (aceleași verificări, mai repede). O bucată: CHECK_PART=0/4 node scripts/check-parcurs.mjs */
const [PART, PARTS] = (process.env.CHECK_PART || '').split('/').map(Number);
if (!PARTS) {
  const n = Math.max(1, Math.min(10, os.cpus().length - 2)), self = fileURLToPath(import.meta.url);
  const outs = await Promise.all(Array.from({ length: n }, (_, i) => new Promise((done) => {
    const c = spawn(process.execPath, [self], { env: { ...process.env, CHECK_PART: i + '/' + n } }); let t = '';
    c.stdout.on('data', (d) => { t += d; }); c.stderr.on('data', (d) => { t += d; }); c.on('close', (code) => done({ t, code }));
  })));
  const sum = { ok: 0, bad: 0, count: 0, built: 0, facts: 0 }; let gens = 0, broken = false;
  outs.forEach((o) => { const m = /^@@(.*)$/m.exec(o.t); if (!m) { broken = true; console.log(o.t); return; } const x = JSON.parse(m[1]); Object.keys(sum).forEach((k) => { sum[k] += x[k]; }); gens = x.gens; x.fails.slice(0, 12).forEach((f) => console.log(f)); });
  console.log(`${sum.built} lecții construite din conținut, ${sum.facts} egalități din explicații recalculate`);
  console.log(`${sum.ok} verificări reușite, ${sum.bad} eșuate (${sum.count} exerciții generate, ${gens} generatoare, ${n} bucăți în paralel)`);
  process.exit(sum.bad || broken ? 1 : 0);
}
const mine = (i) => i % PARTS === PART;
const require = createRequire(import.meta.url);
const PM = require('../js/parcurs/lib.js');
const { G } = require('../js/parcurs/gens.js');
require('../js/parcurs/gens2.js');
require('../js/parcurs/gens4.js');   /* rădăcina pătrată */
require('../js/parcurs/gens5.js');   /* numere reale, modulul, compararea */
require('../js/parcurs/gens7.js');   /* mulțimi */
require('../js/parcurs/gens6.js');   /* factori, operații, puteri, ordinea operațiilor */
require('../js/parcurs/gens9b.js');   /* clasa a 9-a (cu gens9.js) */
require('../js/parcurs/gens8b.js');   /* clasa a 8-a (cu gens8.js) */
require('../js/parcurs/gens3.js');   /* exercițiile interactive */   /* generatoarele pentru secțiunea 1, adăugate în același G */
let content = null;
try { content = require('../js/parcurs/content7.js'); } catch (e) { /* conținutul poate lipsi la început */ }

let ok = 0, bad = 0;
const fails = [], per = {};   /* cel mult 3 mesaje pe generator */
function check(c, msg) { if (c) ok++; else { bad++; const g = msg.split(':')[0]; per[g] = (per[g] || 0) + 1; if (per[g] <= 3 && fails.length < 40) fails.push(msg); } }

/* ---------- aritmetică, comparată cu numere în virgulă mobilă ---------- */
const R0 = PM.rng(7);
for (let i = 0; i < 2000; i++) {
  const a = PM.F(R0.int(-30, 30), R0.int(1, 20)), b = PM.F(R0.int(-30, 30), R0.int(1, 20));
  check(Math.abs(PM.val(PM.add(a, b)) - (PM.val(a) + PM.val(b))) < 1e-9, 'add');
  check(Math.abs(PM.val(PM.sub(a, b)) - (PM.val(a) - PM.val(b))) < 1e-9, 'sub');
  check(Math.abs(PM.val(PM.mul(a, b)) - PM.val(a) * PM.val(b)) < 1e-9, 'mul');
  if (b.n !== 0) check(Math.abs(PM.val(PM.div(a, b)) - PM.val(a) / PM.val(b)) < 1e-9, 'div');
  check(PM.cmp(a, b) === Math.sign(PM.val(a) - PM.val(b)) || Math.abs(PM.val(a) - PM.val(b)) < 1e-12, 'cmp');
}
/* scrierea zecimală și citirea ei înapoi */
for (let n = -40; n <= 40; n++) for (let d = 1; d <= 16; d++) {
  const f = PM.F(n, d), s = PM.fmtDec(f), p = PM.parseAnswer(s);
  check(p && PM.eq(p.f, f), 'dec round-trip ' + n + '/' + d + ' -> ' + s);
  const q = PM.parseAnswer(PM.fmtRaw(n, d).replace(/[{}]/g, '').replace('/', '/'));
  check(q && PM.eq(q.f, f), 'frac parse ' + n + '/' + d);
}
check(PM.fmtDec(PM.F(1, 3)) === '0,(3)', 'fmtDec 1/3');
check(PM.fmtDec(PM.F(5, 6)) === '0,8(3)', 'fmtDec 5/6');
check(PM.fmtDec(PM.F(4, 11)) === '0,(36)', 'fmtDec 4/11');
check(PM.fmtDec(PM.F(-3, 8)) === '−0,375', 'fmtDec -3/8');
check(PM.fmtDec(PM.F(7, 4)) === '1,75', 'fmtDec 7/4');
[['0,(3)', 1, 3], ['0,8(3)', 5, 6], ['0,(36)', 4, 11], ['1,2(45)', 41, 33 * 1 + 0 || 33], ['-0,(5)', -5, 9], ['0,1(6)', 1, 6]].forEach(([s, n, d]) => {
  const p = PM.parseAnswer(s); if (s === '1,2(45)') { check(p && PM.eq(p.f, PM.F(1233, 990)), 'parse 1,2(45)'); return; }
  check(p && PM.eq(p.f, PM.F(n, d)), 'parse periodic ' + s);
});
check(PM.parseAnswer('abc') === null && PM.parseAnswer('') === null && PM.parseAnswer('1/0') === null, 'parse invalid');
check(PM.parseAnswer('−3/4').f.n === -3 && PM.parseAnswer('3/−4').f.n === -3, 'parse minus forms');
check(PM.parseAnswer('6/8').reduced === false && PM.parseAnswer('3/4').reduced === true && PM.parseAnswer('-3/4').reduced === true, 'reduced flag');
check(PM.m('{3/4}').includes('class="fr"') && /<sup>(<span class="mt">)?2/.test(PM.m('x^2')) && !PM.m('<b>').includes('<b>'), 'markup');

/* ---------- mic evaluator pentru expresii scrise cu fracții, ca să verificăm răspunsurile ---------- */
/* F2 = aceleași operații în numere cu virgulă mobilă, pentru radicalii care nu dau numere raționale */
const EXACT = { ...PM, one: PM.F(1), of: (f) => f, sqrt: (f) => { const r = PM.sqrtF(f); if (!r) throw new Error('irațional'); return r; } };
const FLOAT = { one: 1, abs: Math.abs, of: PM.val, add: (a, b) => a + b, sub: (a, b) => a - b, mul: (a, b) => a * b, div: (a, b) => a / b, neg: (a) => -a, sqrt: (a) => { if (a < 0) throw new Error('radical negativ'); return Math.sqrt(a); } };
function evalExpr(src, O = EXACT) {
  let s = src.replace(/\s+/g, '').replace(/−/g, '-').replace(/·/g, '*');
  let i = 0;
  /* {a/b}, unde a și b pot avea exponenți între acolade */
  const braces = () => { let d = 0, j = i, cut = -1; do { if (s[j] === '{') d++; if (s[j] === '}') d--; if (s[j] === '/' && d === 1 && cut < 0) cut = j; j++; } while (d > 0 && j < s.length); if (d || cut < 0) throw new Error('fracție'); const r = [s.slice(i + 1, cut), s.slice(cut + 1, j - 1)]; i = j; return r; };
  /* putere: 3^2, (…)^2, √5^2 */
  function num() { let v = base(); while (s[i] === '^') { let e; if (s[i + 1] === '{') { const j = s.indexOf('}', i); e = evalExpr(s.slice(i + 2, j).replace(/-/g, '−'), FLOAT); i = j + 1; } else { const m = /^\^(-?\d)/.exec(s.slice(i)); if (!m) throw new Error('exponent'); e = +m[1]; i += m[0].length; } if (!Number.isInteger(e) || Math.abs(e) > 400) throw new Error('exponent'); let r = O.one; for (let k = 0; k < Math.abs(e); k++) r = O.mul(r, v); v = e < 0 ? O.div(O.one, r) : r; } return v; }
  function base() {
    if (s[i] === '√') { i++; if (s[i] !== '[') return O.sqrt(base()); let d = 0, j = i; do { if (s[j] === '[') d++; if (s[j] === ']') d--; j++; } while (d > 0 && j < s.length); const inner = s.slice(i + 1, j - 1); i = j; return O.sqrt(evalExpr(inner.replace(/-/g, '−'), O)); }
    if (s[i] === '(' || s[i] === '[') { const e = s[i] === '(' ? ')' : ']'; i++; const v = add(); if (s[i] !== e) throw new Error('paranteză'); i++; return v; }
    if (s[i] === '|') { i++; const v = add(); if (s[i] !== '|') throw new Error('modul'); i++; return O.abs(v); }
    if (s[i] === '{') {
      const [a, b] = braces(); const ev = (t) => evalExpr(t, O);
      const q = O.div(ev(a.replace(/-/g, '−')), ev(b.replace(/-/g, '−'))); return s[i] === '√' ? O.mul(q, num()) : q;
    }
    /* zecimală periodică: 0,(3)  2,(05)  0,2(35) */
    const mp = /^\d+,\d*\(\d+\)/.exec(s.slice(i)); if (mp) { i += mp[0].length; return O.of(PM.parseAnswer(mp[0]).f); }
    const m = /^\d+(,\d+)?/.exec(s.slice(i)); if (!m) throw new Error('număr la ' + s.slice(i));
    i += m[0].length; const whole = O.of(PM.parseAnswer(m[0]).f);
    /* număr mixt: 4{1/3} = 4 + 1/3 (semnul minus din față se aplică întregului număr mixt) */
    if (s[i] === '{' && !m[1]) { const [a, b] = braces(); return O.add(whole, O.div(evalExpr(a, O), evalExpr(b, O))); }
    if (s[i] === '√') return O.mul(whole, num());   /* 3√5 = 3 · √5 */
    return whole;
  }
  function un() { if (s[i] === '-') { i++; return O.neg(un()); } if (s[i] === '+') { i++; return un(); } return num(); }
  function mul() { let v = un(); while (s[i] === '*' || s[i] === ':') { const o = s[i++]; const r = un(); v = o === '*' ? O.mul(v, r) : O.div(v, r); } return v; }
  function add() { let v = mul(); while (s[i] === '+' || s[i] === '-') { const o = s[i++]; const r = mul(); v = o === '+' ? O.add(v, r) : O.sub(v, r); } return v; }
  const v = add(); if (i !== s.length) throw new Error('rest: ' + s.slice(i)); return v;
}
const valOf = (t) => { try { return evalExpr(t); } catch (e) { return null; } };
const numOf = (t) => { try { return evalExpr(t, FLOAT); } catch (e) { return null; } };
const near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a));

/* rațional = se scrie ca fracție cu numitorul cel mult 1000 (radicalii din exerciții sunt mult mai departe de orice astfel de fracție) */
const isRat = (v) => { for (let k = 1; k <= 1000; k++) if (Math.abs(v * k - Math.round(v * k)) < 1e-9 * k) return true; return false; };
const ratT = (t) => (t === 'π' || /…$/.test(t) ? false : isRat(numOf(t)));
const typeOf = (t) => { if (!ratT(t)) return 3; const v = numOf(t); return near(v, Math.round(v)) ? (v > -1e-9 ? 0 : 1) : 2; };   /* 0 natural, 1 întreg negativ, 2 rațional, 3 irațional */
/* este adevărată relația (un șir de = < > ≤ ≥) când x are valoarea dată? null dacă nu se poate calcula */
const sat = (cond, x) => {
  const sx = x === undefined ? '' : '(' + PM.fmtDec(x).replace('-', '−') + ')', ps = cond.replace(/(\d)x/g, '$1 · x').replace(/x/g, sx).split(/\s*([=<>≤≥])\s*/), vs = ps.filter((_, i) => i % 2 === 0).map(numOf);
  if (vs.length < 2 || vs.some((v) => v === null)) return null;
  return vs.slice(1).every((v, i) => { const l = vs[i], o = ps[2 * i + 1]; return o === '=' ? near(l, v) : o === '<' ? l < v - 1e-12 : o === '>' ? l > v + 1e-12 : o === '≤' ? l < v + 1e-9 : l > v - 1e-9; });
};
const truthOf = (t) => { const [l, r] = t.split(' = ').map(numOf); return l !== null && r !== null && near(l, r); };
const freeOf = (t) => { const v = Math.round(numOf(t) ** 2); let n = v; for (let k = 2; k * k <= n; k++) while (n % (k * k) === 0) n /= k * k; return n; };   /* ce rămâne sub radical după scoaterea factorilor */
/* mulțimi: citește o scriere ca „A \ B”, „⟨1, 2⟩”, „∅” și calculează cu ea, fără să se uite la generator */
const setLit = (t) => { t = t.trim(); if (t === '∅') return []; const m = /^⟨(.*)⟩$/.exec(t); if (!m) return null; return m[1].startsWith('(') ? m[1].match(/\([^)]*\)/g) : m[1].split(', ').map((x) => x.replace('−', '-')); };
const setEval = (t, sets) => { t = t.trim(); const m = /^(\S+|⟨[^⟩]*⟩) ([∪∩\\]) (\S+|⟨[^⟩]*⟩)$/.exec(t); if (!m) return sets && sets[t] ? sets[t].map(String) : setLit(t); const a = setEval(m[1], sets), b = setEval(m[3], sets); return m[2] === '∪' ? [...new Set([...a, ...b])] : a.filter((x) => b.includes(x) === (m[2] === '∩')); };
const setSame = (a, b) => a.length === b.length && new Set(a).size === a.length && a.every((x) => b.includes(x));
const setTruth = (t, sets) => { let m = /^(\S+) ([∈∉]) (.+)$/.exec(t); if (m) return setEval(m[3], sets).includes(m[1]) === (m[2] === '∈'); m = /^(.+) (⊂|=) (.+)$/.exec(t); const a = setEval(m[1], sets), b = setEval(m[3], sets); return m[2] === '=' ? setSame(a, b) : a.every((x) => b.includes(x)); };
const setDescr = (d) => { const o = []; if (d.word) return [...new Set(d.word)]; if (d.div) { for (let i = 1; i <= d.div; i++) if (d.div % i === 0) o.push(String(i)); return o; } for (let x = d.set === 'ℕ' ? 0 : -30; x <= 30; x++) if (sat(d.cond, PM.F(x))) o.push(String(x)); return o; };
const setQ = (sp, tag) => Object.entries(sp.sets).forEach(([k, L]) => check(sp.divs || sp.vis || sp.q.includes(k + ' = ⟨' + L.join(', ') + '⟩'), tag + ' mulțimea ' + k + ' din text'));
/* intervale scrise cu punct și virgulă: „[−3; √5)”, „(−∞; 2] ∪ (4; +∞)”; conține numărul v? */
const ivParse = (t) => t.split(' ∪ ').map((p) => { const m = /^([[(])(.+); (.+)([\])])$/.exec(p.trim()); if (!m) return null; return { ca: m[1] === '[', cb: m[4] === ']', a: m[2] === '−∞' ? -Infinity : numOf(m[2]), b: m[3] === '+∞' ? Infinity : numOf(m[3]), at: m[2], bt: m[3] }; });
const ivHas = (L, v) => L.some((s) => (near(v, s.a) ? s.ca : v > s.a) && (near(v, s.b) ? s.cb : v < s.b));
const ivOk = (L) => L.every((s) => s && s.a !== null && s.b !== null && s.a < s.b && !(s.a === -Infinity && s.ca) && !(s.b === Infinity && s.cb));
/* relația, cu x înlocuit de un text (merge și pentru radicali) */
const satT = (cond, x) => sat(cond.replace(/(\d)x/g, '$1 · x').replace(/x/g, '(' + x + ')'));
const GRID = []; for (let k = -36; k <= 36; k++) GRID.push(PM.fmtDec(PM.F(k, 2)));
const ends = (L) => L.flatMap((s) => [s.at, s.bt]).filter((t) => !/∞/.test(t));
/* o afirmație: apartenență la o mulțime de numere sau la un interval, incluziune, egalitate, inegalitate */
const SETI = ['ℕ', 'ℤ', 'ℚ', 'ℝ'];
const stmt = (t) => {
  let m = /^(ℕ|ℤ|ℚ|ℝ|I) ⊂ (ℕ|ℤ|ℚ|ℝ|I)$/.exec(t); if (m) return m[1] === 'I' ? m[2] === 'ℝ' : SETI.indexOf(m[1]) < SETI.indexOf(m[2]);
  m = /^(.+) ([∈∉]) (ℕ|ℤ|ℚ|ℝ)$/.exec(t); if (m) return (typeOf(m[1]) <= SETI.indexOf(m[3])) === (m[2] === '∈');
  m = /^(.+) ∈ ([[(].+)$/.exec(t); if (m) return ivHas(ivParse(m[2]), numOf(m[1]));
  /* clasa a 8-a: submulțimi (ℤ_−^{*}), opus, invers, „are sens” */
  m = /^(.+) ([∈∉]) ([ℕℤℚℝ]\S+)$/.exec(t); if (m) return subHas(m[3], m[1]) === (m[2] === '∈');
  m = /^(Opusul|Inversul) lui (.+) este (.+)$/.exec(t); if (m) { const a = numOf(m[2]), b = numOf(m[3]); return a === null || b === null ? null : m[1] === 'Opusul' ? near(a + b, 0) : near(a * b, 1); }
  m = /^Pentru x = (\S+), √\[(.+)\] are sens$/.exec(t); if (m) return sat(m[2] + ' ≥ 0', PM.parseAnswer(m[1]).f);
  return sat(t);
};
function subHas(set, t) { const m = /^([ℕℤℚℝ])(_\+|_−)?(\^\{\*\})?$/.exec(set), v = numOf(t === 'π' ? '3,14' : t === '−π' ? '−3,14' : t); if (!m || v === null) throw new Error('submulțime ' + set + ' ' + t); return (/π/.test(t) ? 3 : typeOf(t)) <= SETI.indexOf(m[1]) && !(m[2] === '_+' && v < -1e-9) && !(m[2] === '_−' && v > 1e-9) && !(m[3] && near(v, 0)); }
/* egalități cu litere: adevărate dacă țin pentru mai multe valori ale lui a, b, c */
const ABC = [[5, 3, 2], [-4, 7, 3], [2, -5, -6], [-3, -8, 9], [7, 4, -1]];
const put = (t, v) => t.replace(/([abc])/g, (_, k) => '(' + PM.fmtDec(PM.F(v['abc'.indexOf(k)])) + ')').replace(/(\d)\(/g, '$1 · (').replace(/−\(/g, '−1 · (');
const law = (t) => ABC.every((v) => sat(put(t, v)) === true);
const arrange = (T, k) => { const o = []; (function go(L, u) { if (L.length === k) return o.push(L); T.forEach((x, i) => { if (!u.includes(i)) go([...L, x], [...u, i]); }); })([], []); return o; };
const MAZE = { irr: (t) => !ratT(t), rat: ratT, neg: (t) => numOf(t) < -1e-9, eq: (t, r) => near(numOf(t), numOf(r.v)), gt: (t, r) => numOf(t) > numOf(r.v) + 1e-9, lt: (t, r) => numOf(t) < numOf(r.v) - 1e-9, free: (t, r) => freeOf(t) === r.r,
  sub: (t, r) => subHas(r.s, t), modlt: (t, r) => Math.abs(numOf(t)) < r.v - 1e-9, modgt: (t, r) => Math.abs(numOf(t)) > r.v + 1e-9, pos: (t) => numOf(t) > 1e-9, nat: (t) => typeOf(t) === 0, sense: (t) => numOf(t) !== null, sci: (t) => { const m = /^(\d+(?:,\d+)?) · 10\^(?:\d|\{−?\d+\})$/.exec(t); return !!m && numOf(m[1]) >= 1 && numOf(m[1]) < 10; } };
const LINES3 = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const FACTS = new Set();   /* cuvintele jocului „word”, numărate o singură dată */
const only = (sp, f) => sp.opts.every((o, i) => f(o) === (i === sp.a));

/* egalitățile și inegalitățile dintr-un text explicativ („√49 = 7, pentru că 7^2 = 49”): fiecare bucată care se poate calcula trebuie să fie adevărată */
let facts = 0;
function truths(text, tag) {
  String(text).replace(/\*\*|\[\[|\]\]/g, '').replace(/\d+ : \d+ = \d+(?=,? (?:cu )?rest)/g, '').split(/[.;]\s|(?<=\S):\s|\.$|,\s|\s(?:și|deci|adică|sau|dar|că|dacă|este|iar|cu)\s|^#\s/).forEach((bit) => {
    const ps = bit.trim().split(/\s*([=<>≠≈≤≥])\s*/); if (ps.length < 3) return;
    for (let k = 0; k + 2 < ps.length; k += 2) {
      const l = numOf(ps[k]), rr = numOf(ps[k + 2]), op = ps[k + 1]; if (l === null || rr === null) continue; facts++;
      check(op === '=' ? near(l, rr) : op === '≠' ? !near(l, rr) : op === '≈' ? Math.abs(l - rr) <= 0.5 : op === '≤' ? l <= rr + 1e-12 : op === '≥' ? l >= rr - 1e-12 : op === '<' ? l < rr - 1e-12 : l > rr + 1e-12, tag + ' fals în explicație: ' + bit);
    }
  });
}

/* ---------- generatoare ---------- */
const bank = [];
function strs(o, out = []) { if (typeof o === 'string') out.push(o); else if (Array.isArray(o)) o.forEach((x) => strs(x, out)); else if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k !== 'a' || typeof o.a === 'string') strs(o[k], out); }); return out; }
const inIv = (s, v) => (s.a === null || (s.ca ? v >= s.a : v > s.a)) && (s.b === null || (s.cb ? v <= s.b : v < s.b));
function validate(name, lvl, seed, sp) {
  const tag = name + ':' + lvl + ':' + seed;
  check(sp && typeof sp.q === 'string' && sp.q.length > 3, tag + ' q');
  check(typeof sp.why === 'string' && sp.why.length > 8, tag + ' why');
  truths(sp.why, tag); if (sp.hint) truths(sp.hint, tag);
  strs(sp).forEach((s) => { check(!/NaN|undefined|\[object|Infinity/.test(s), tag + ' text: ' + s); const h = PM.m(s); check(!/[{}|⟨⟩]/.test(h.replace(/<span class="br">.<\/span>/g, '').replace(/<[^>]+>/g, '')), tag + ' acolade: ' + s); });
  if (sp.t === 'mc') {
    check(sp.opts.length >= 2 && sp.opts.length <= 4 && (sp.fixed || sp.opts.length >= 3), tag + ' nr opțiuni ' + sp.opts.length);
    check(new Set(sp.opts).size === sp.opts.length, tag + ' opțiuni duplicate');
    check(Number.isInteger(sp.a) && sp.a >= 0 && sp.a < sp.opts.length, tag + ' index');
    const vs = sp.opts.map(valOf);
    if (!sp.sameValueOk && vs.every((v) => v)) { const same = vs.filter((v) => PM.eq(v, vs[sp.a])).length; check(same === 1, tag + ' două opțiuni egale ca valoare: ' + sp.opts.join(' | ')); }
    if (sp.big && /▢/.test(sp.eq || '')) { const [l, r] = sp.eq.split('▢').map(numOf); if (l !== null && r !== null && sp.opts.join('') === '<=>') check(sp.a === (near(l, r) ? 1 : l < r ? 0 : 2), tag + ' semn: ' + sp.eq); }
    if (sp.kind === 'eqs') { const t = sp.opts.map((o) => { const [l, r] = o.split(' = ').map(numOf); return l !== null && r !== null && near(l, r); }); check(t[sp.a] && t.filter(Boolean).length === 1, tag + ' egalitatea adevărată: ' + sp.opts.join(' | ')); }
    if (/^(setop|setrel|cartin|cartlist)$/.test(sp.kind || '')) setQ(sp, tag);
    if (sp.kind === 'setop') { const r = setEval(sp.op, sp.sets); check(only(sp, (o) => setSame(setLit(o), r)), tag + ' ' + sp.op + ': ' + sp.opts.join(' | ')); if (sp.divs) check(setSame(sp.sets.A.map(String), setDescr({ div: sp.divs[0] })) && setSame(sp.sets.B.map(String), setDescr({ div: sp.divs[1] })) && sp.q.includes(' ' + sp.divs[0] + ',') && sp.q.includes(' ' + sp.divs[1] + '.'), tag + ' divizori'); }
    if (sp.kind === 'setdesc') check(only(sp, (o) => setSame(setLit(o), setDescr(sp.desc))) && sp.q.includes(sp.desc.cond || ' ' + sp.desc.div), tag + ' descriere ' + sp.q);
    if (sp.kind === 'setrel') check(only(sp, (o) => setTruth(o, sp.sets)), tag + ' afirmații ' + sp.q + sp.opts.join(' | '));
    if (sp.kind === 'cartin') check(only(sp, (o) => { const [x, y] = o.slice(1, -1).split(', ').map(Number), [P, Q] = sp.op.split(' × '); return sp.sets[P].includes(x) && sp.sets[Q].includes(y); }), tag + ' perechea ' + sp.opts.join(' | '));
    if (sp.kind === 'cartlist') check(only(sp, (o) => setSame(setLit(o), sp.sets.A.flatMap((x) => sp.sets.B.map((y) => '(' + x + ', ' + y + ')')))), tag + ' A × B ' + sp.opts.join(' | '));
    if (sp.kind === 'bigsq') { let b = 1; for (let k = 2; k * k <= sp.n; k++) if (sp.n % (k * k) === 0) b = k * k; check(+sp.opts[sp.a] === b, tag + ' cel mai mare pătrat din ' + sp.n); }
    if (sp.kind === 'onlyrat') check(only(sp, ratT), tag + ' un singur număr rațional: ' + sp.opts.join(' | '));
    if (sp.kind === 'irrBetween') check(only(sp, (o) => !ratT(o) && numOf(o) > sp.lo && numOf(o) < sp.lo + 1), tag + ' irațional între: ' + sp.opts.join(' | '));
    if (sp.kind === 'eqv') check(only(sp, (o) => near(numOf(o), numOf(sp.val))), tag + ' egal cu ' + sp.val + ': ' + sp.opts.join(' | '));
    if (sp.kind === 'ineqs') check(only(sp, (o) => sat(o) === true), tag + ' inegalitatea adevărată: ' + sp.opts.join(' | '));
    if (sp.kind === 'onlypos') check(only(sp, (o) => numOf(o) > 1e-9), tag + ' diferența pozitivă: ' + sp.opts.join(' | '));
    if (sp.kind === 'modcount') { let c = 0; for (let x = -60; x <= 60; x++) if (sat(sp.eq, PM.F(x))) c++; check(c === sp.a, tag + ' soluții ' + sp.eq); }
    if (sp.kind === 'axwhich') { const v = numOf(sp.num); check(sp.vis.pts.every((p, i) => (Math.abs(PM.val(p.v) - v) < 0.01) === (i === sp.a)), tag + ' punctul ' + sp.num); }
    if (sp.kind === 'ivread') check(only(sp, (o) => { for (let x = -14; x <= 14; x++) if (sat(o, PM.F(x, 2)) !== inIv(sp.vis, x / 2)) return false; return true; }), tag + ' mulțimea de pe axă: ' + sp.opts.join(' | '));
    if (sp.kind === 'eqcount') { const v = valOf(sp.val); check(v && sp.a === (v.n === 0 ? 1 : v.n > 0 && PM.sqrtF(v) ? 2 : 0), tag + ' număr de soluții x^2 = ' + sp.val); }
    if (sp.kind === 'legs') check(only(sp, (o) => { const [x, y] = o.split(' și ').map(Number); return x * x + y * y === sp.n; }), tag + ' catete ' + sp.opts.join(' | '));
    if (sp.kind === 'ivstr') { const L = sp.opts.map(ivParse), pts = GRID.concat(L.flatMap((z) => (z.every(Boolean) ? ends(z) : []))); check(L.every(ivOk) && sp.q.includes(sp.cond) && only(sp, (o) => { const z = ivParse(o); return pts.every((x) => satT(sp.cond, x) === ivHas(z, numOf(x))); }), tag + ' intervalul pentru ' + sp.cond + ': ' + sp.opts.join(' | ')); }
    if (sp.kind === 'ivop') { const A = ivParse(sp.A), B = ivParse(sp.B); check(ivOk(A) && ivOk(B) && sp.q.includes(sp.A) && sp.q.includes(sp.B) && sp.q.includes('A ' + sp.op + ' B') && only(sp, (o) => { const z = ivParse(o); return ivOk(z) && GRID.every((x) => { const v = numOf(x), a = ivHas(A, v), b = ivHas(B, v); return ivHas(z, v) === (sp.op === '∪' ? a || b : a && b); }); }), tag + ' ' + sp.op + ' ' + sp.opts.join(' | ')); }
    if (sp.kind === 'pct2') { const v = Math.round((100 + sp.p) * (100 + sp.z) / 100 - 100), e = (100 + sp.p) * (100 + sp.z) / 100 - 100; check(near(v, e) && only(sp, (o) => (v === 0 ? /^Nu/.test(o) : o === (v > 0 ? 'A crescut cu ' : 'A scăzut cu ') + Math.abs(v) + '%')) && sp.q.includes('crește cu ' + sp.p + '%') && sp.q.includes((sp.z > 0 ? 'crește' : 'scade') + ' cu ' + Math.abs(sp.z) + '%'), tag + ' două schimbări ' + sp.q + sp.opts[sp.a]); }
    if (sp.kind === 'conj') { const o = numOf(sp.of), c = numOf(sp.opts[sp.a]); check(only(sp, (z) => { const w = numOf(z); return w !== null && z.split(/ [+−] /).join() === sp.of.split(/ [+−] /).join() && z !== sp.of; }) && ratT('(' + sp.of + ') · (' + sp.opts[sp.a] + ')') && !near(o, c), tag + ' conjugata ' + sp.of); }
    if (sp.kind === 'amp') check(only(sp, (o) => ratT('(' + sp.den + ') · (' + o + ')')) && sp.q.includes('/' + sp.den + '}'), tag + ' amplificare ' + sp.den + ': ' + sp.opts.join(' | '));
    if (sp.kind === 'sci') check(only(sp, (o) => { const f = numOf(o.split(' · ')[0]); return f >= 1 && f < 10 && near(numOf(o) / numOf(sp.val), 1); }), tag + ' scriere științifică ' + sp.val + ': ' + sp.opts.join(' | '));
    if (sp.opts.some((o) => /√/.test(o)) && !/^(eqs|ivstr|conj)$/.test(sp.kind || '')) { const f = sp.opts.map(numOf); if (f.every((v) => v !== null)) check(f.filter((v) => near(v, f[sp.a])).length === 1, tag + ' radicali egali: ' + sp.opts.join(' | ')); }
    if (sp.kind === 'divs') check(sp.q.includes(sp.of) && only(sp, (o) => numOf(sp.of) % +o === 0), tag + ' divizibil ' + sp.of + ': ' + sp.opts.join(' | '));
    if (sp.kind === 'lawmc') check(only(sp, (o) => law(sp.eq + ' = ' + o)), tag + ' litere ' + sp.eq + ': ' + sp.opts.join(' | '));
    if (sp.kind === 'sense') check(sp.q.includes('√[' + sp.of + ']') && only(sp, (o) => { const r = valOf(o.split(' ')[2]); return GRID.concat([-1, 0, 1].map((k) => PM.fmtDec(PM.add(r, PM.F(k, 100))))).every((x) => satT(sp.of + ' ≥ 0', x) === satT(o, x)); }), tag + ' are sens ' + sp.of + ': ' + sp.opts.join(' | '));
    if (sp.kind === 'shop') { const d = sp.e * PM.val(sp.r) - sp.lei; check(sp.a === (near(d, 0) ? 2 : d < 0 ? 0 : 1) && sp.q.includes(' ' + sp.e + ' ') && sp.q.includes(' ' + sp.lei + ' ') && sp.q.includes(PM.fmtDec(sp.r) + ' lei'), tag + ' magazin'); }
  } else if (sp.t === 'magic') {
    const S = LINES3.map((L) => L.reduce((a, i) => PM.add(a, sp.v[i]), PM.F(0))), K = sp.v.map((_, i) => !sp.hide.includes(i)); let sum = !!sp.s; check(sp.v.length === 9 && S.every((x) => PM.eq(x, S[0])) && (!sp.s || PM.eq(sp.s, S[0])) && new Set(sp.v.map(PM.val)).size === 9, tag + ' pătrat magic');
    for (let k = 0; k < 9; k++) LINES3.forEach((L) => { const u = L.filter((i) => !K[i]); if (!u.length) sum = true; if (sum && u.length === 1) K[u[0]] = true; }); check(sp.hide.length >= 3 && K.every(Boolean), tag + ' pătratul nu se poate completa'); if (sp.base) check(sp.v.every((f) => f.d === 1), tag + ' exponenți');
  } else if (sp.t === 'word') {
    const v = sp.items.map(numOf); check(sp.items.length === sp.word.length && /^[A-Z]{5,8}$/.test(sp.word) && sp.about.length > 10 && v.every((x, i) => x !== null && (!i || (sp.desc ? v[i - 1] > x : v[i - 1] < x) && Math.abs(v[i - 1] - x) > 1e-7)), tag + ' ordinea din cuvânt ' + sp.items.join(' | ')); FACTS.add(sp.word);
  } else if (sp.t === 'scale') {
    const all = sp.left.concat(sp.tiles), g = sp.left.reduce((a, x) => a + numOf(x.t), 0); check(all.every((x) => numOf(x.t) !== null && near(numOf(x.t), x.v) && x.v > 0) && new Set(sp.tiles.map((x) => x.t)).size === sp.tiles.length, tag + ' greutăți ' + all.map((x) => x.t).join(' | '));
    const A = sp.ans.split(' + '); check(near(numOf(sp.ans), g) && sp.tiles.length >= 4 && sp.tiles.every((x) => !near(x.v, g)) && sp.tiles.filter((x) => sp.ans.includes(x.t)).length >= 2 && A.length >= 2, tag + ' balanța ' + sp.ans + ' nu dă ' + g);
  } else if (sp.t === 'pop') {
    const T = sp.items.filter((x) => x.ok).length; check(sp.items.length === 9 && T >= 3 && T <= 6 && new Set(sp.items.map((x) => x.t)).size === 9, tag + ' baloane ' + sp.items.map((x) => x.t).join(' | '));
    sp.items.forEach((x) => { check(sp.rule.k === 'sense' || numOf(x.t) !== null || /π/.test(x.t), tag + ' balon text ' + x.t); check(MAZE[sp.rule.k](x.t, sp.rule) === x.ok, tag + ' balon ' + sp.rule.k + ' ' + x.t + ' marcat ' + x.ok); }); if (sp.rule.v) check(sp.q.includes(String(sp.rule.v)), tag + ' regula din text'); if (sp.rule.s) check(sp.q.includes(sp.rule.s + '.'), tag + ' mulțimea din text');
  } else if (sp.t === 'chain') {
    check(sp.vals.length === sp.ops.length + 1 && sp.hide.length >= 2 && sp.hide.length < sp.vals.length && sp.vals.every((f) => f && f.d > 0 && String(sp.dec ? PM.fmtDec(f) : PM.fmtF(f)).length <= 9), tag + ' lanț');
    sp.ops.forEach((z, i) => { const a = PM.val(sp.vals[i]), at = '(' + PM.fmtF(sp.vals[i]) + ')', t = z.t === '√x' ? '√[' + at + ']' : z.t === 'x^2' ? at + '^2' : at + ' ' + z.t; check(numOf(t) !== null && near(numOf(t), PM.val(sp.vals[i + 1])), tag + ' lanț pasul ' + i + ' ' + a + ' ' + z.t); });
    const kn = sp.vals.map((_, i) => !sp.hide.includes(i)); for (let k = 0; k < 9; k++) sp.ops.forEach((z, i) => { if (kn[i]) kn[i + 1] = true; else if (kn[i + 1] && z.t !== 'x^2') kn[i] = true; }); check(kn.every(Boolean), tag + ' lanțul nu se poate completa');
  } else if (sp.t === 'interval') {
    if (sp.iv) { const L = ivParse(sp.iv); check(ivOk(L) && sp.q.includes(sp.iv) && GRID.every((x) => ivHas(L, numOf(x)) === inIv(sp, numOf(x))), tag + ' intervalul ' + sp.iv); }
    if (/^\|/.test(sp.cond)) check(sp.q.includes(sp.cond), tag + ' condiția din text'); check(!/x/.test(sp.ans || '') || GRID.every((x) => satT(sp.ans, x) === inIv(sp, numOf(x))), tag + ' răspunsul scris ' + sp.ans);
    for (let x = -14; x <= 14; x++) check(sat(sp.cond, PM.F(x, 2)) === inIv(sp, x / 2), tag + ' interval ' + sp.cond + ' la ' + x / 2);
    const cq = /∣ (.+)⟩/.exec(sp.q); if (cq) for (let x = -14; x <= 14; x++) check(sat(cq[1], PM.F(x, 2)) === inIv(sp, x / 2), tag + ' interval, textul ' + cq[1]);
    check((sp.a === null || sp.a >= sp.min) && (sp.b === null || sp.b <= sp.max) && !(sp.a === sp.min && sp.b === sp.max && !sp.ca && !sp.cb), tag + ' interval capete');
  } else if (sp.t === 'two' && !/^\d*x\^2 (= |− .* = 0$)/.test(sp.eq)) {
    check(sp.a.length === 2 && !PM.eq(sp.a[0], sp.a[1]) && sp.a.every((x) => { const [l, r] = sp.eq.replace(/(\d)x/g, '$1 · x').replace(/x/g, '(' + PM.fmtF(x) + ')').split(' = ').map(numOf); return l !== null && r !== null && near(l, r); }), tag + ' soluțiile ecuației ' + sp.eq);
    if (/\|/.test(sp.eq) && sp.a.every((x) => x.d === 1)) { let c = 0; for (let x = -240; x <= 240; x++) if (sat(sp.eq, PM.F(x, 4))) c++; check(c === 2, tag + ' ecuația are ' + c + ' soluții: ' + sp.eq); }
  } else if (sp.t === 'venn') {
    const sets = { A: sp.a.concat(sp.m), B: sp.m.concat(sp.b) }, r = setEval(sp.op, sets), reg = [sp.a, sp.m, sp.b];
    check(sp.q.includes(sp.op) && reg.every((L, i) => L.length > 0 && L.every((x) => r.includes(String(x)) === sp.target.includes(i))) && setTruth(sp.ans, sets), tag + ' venn ' + sp.op);
  } else if (sp.t === 'cart') {
    const T = []; sp.A.forEach((x, i) => sp.B.forEach((y, j) => { const [l, op, rr] = /^(.+) ([<>=]) (.+)$/.exec(sp.cond.replace('x', x).replace('y', y)).slice(1), L = numOf(l), Q = numOf(rr); if (op === '<' ? L < Q : op === '>' ? L > Q : L === Q) T.push(i + ',' + j); }));
    check(T.length > 1 && T.join() === sp.target.join() && sp.ans === T.map((k) => { const [i, j] = k.split(','); return '(' + sp.A[i] + ', ' + sp.B[j] + ')'; }).join(', '), tag + ' cart ' + sp.cond);
  } else if (sp.t === 'pull') {
    check(sp.f.reduce((p, x) => p * x, 1) === sp.n && sp.f.every((x) => [2, 3, 5, 7, 11].includes(x)) && sp.f.some((x, i) => sp.f.indexOf(x) !== i) && sp.f.length <= 7 && truthOf(sp.ans), tag + ' pull ' + sp.ans);
  } else if (sp.t === 'rad' && (sp.eq || sp.eq2)) {
    const c = PM.val(sp.a.c || PM.F(1)), r = sp.a.r.n, v = numOf(sp.eq2 || sp.eq); check(sp.a.r.d === 1 && v !== null && near(v, c * Math.sqrt(r)), tag + ' rad ' + (sp.eq || sp.eq2) + ' nu este ' + c + '√' + r);
    if (sp.coef) { check(Math.abs(c) >= 2 && Number.isInteger(c), tag + ' coeficient ' + c); for (let k = 2; k * k <= r; k++) check(r % (k * k) !== 0, tag + ' se mai poate scoate din √' + r); }
  } else if (sp.t === 'rad') {
    const q = /(?:numărul|egal cu) (\d+(?:,\d+)?)/.exec(sp.q); check(q && sp.a.r.n > 0 && PM.isFiniteDec(sp.a.r), tag + ' rad'); if (q) check(PM.eq(PM.mul(PM.parseAnswer(q[1]).f, PM.parseAnswer(q[1]).f), sp.a.r), tag + ' rad valoare ' + sp.q);
  } else if (sp.t === 'two') {
    const mm = /^(\d*)x\^2 (= |− )(.+?)( = 0)?$/.exec(sp.eq); check(mm, tag + ' two formă ' + sp.eq);
    if (mm) { const c = PM.F(+(mm[1] || 1)), v = valOf(mm[3]); check(sp.a.length === 2 && !PM.eq(sp.a[0], sp.a[1]) && sp.a.every((x) => PM.eq(PM.mul(c, PM.mul(x, x)), v)), tag + ' two soluții ' + sp.eq); }
  } else if (sp.t === 'square') {
    const s1 = PM.mul(sp.unit, PM.F(sp.side)); check(sp.side >= 2 && sp.side <= sp.max && PM.eq(PM.mul(s1, s1), sp.area), tag + ' square');
    const ar = /aria (.+?)\.(?: |$)/.exec(sp.q); check(ar && PM.eq(valOf(ar[1]), sp.area), tag + ' square text ' + sp.q);
  } else if (sp.t === 'squeeze') {
    const p = Math.pow(10, sp.k + sp.depth), v = Math.sqrt(PM.val(sp.a)), x = Math.floor(v * p), an = sp.ans.split(' < ').map(numOf);
    check(!PM.sqrtF(sp.a) && v > (sp.k < 0 ? 0 : sp.lo) && v < (sp.k < 0 ? 10 : sp.lo + 1) && near(an[0], x / p) && near(an[1], v) && near(an[2], (x + 1) / p), tag + ' squeeze ' + sp.ans);
  } else if (sp.t === 'swipe') {
    const T = sp.items.filter((x) => x.ok).length; check(sp.items.length === 6 && T >= 2 && T <= 4 && new Set(sp.items.map((x) => x.t)).size === 6, tag + ' swipe structură ' + T);
    sp.items.forEach((x) => {
      let v; if (x.law) v = law(x.t); else if (x.sol) v = sat(x.sol.eq, PM.F(x.sol.x)) && x.t === x.sol.eq + '\n' + 'x = ' + PM.fmtDec(PM.F(x.sol.x)) || (sat(x.sol.eq, PM.F(x.sol.x)) === null ? null : false);
      else if (x.imp) { let all = true, n = 0; for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) if (sat(put(x.imp[0], [a, b, 1]))) { n++; if (sat(put(x.imp[1], [a, b, 1])) !== true) all = false; } v = n > 10 ? all : null; } else v = stmt(x.t);
      check(v === !!x.ok, tag + ' swipe ' + x.t + ' marcat ' + x.ok + ', calculat ' + v);
    });
  } else if (sp.t === 'maze') {
    const n = sp.n, P = sp.path, f = MAZE[sp.rule.k]; check(sp.cells.length === n * n && P[0] === 0 && P[P.length - 1] === n * n - 1 && new Set(P).size === P.length && new Set(sp.cells.map((c) => c.t)).size === n * n, tag + ' maze structură ' + sp.cells.map((c) => c.t).join(' | '));
    check(P.every((c, i) => !i || Math.abs(c % n - P[i - 1] % n) + Math.abs(Math.floor(c / n) - Math.floor(P[i - 1] / n)) === 1), tag + ' maze drum');
    sp.cells.forEach((c, i) => { check(c.ok === P.includes(i), tag + ' maze căsuță'); check(numOf(c.t) !== null || c.t === 'π', tag + ' maze text ' + c.t); check(f(c.t, sp.rule) === c.ok, tag + ' maze ' + sp.rule.k + ' ' + c.t + ' marcat ' + c.ok); }); if (sp.rule.v || sp.rule.r) check(sp.q.includes(String(sp.rule.v || '√' + sp.rule.r)), tag + ' maze regula din text');
  } else if (sp.t === 'memory') {
    const all = sp.pairs.flat(); check((sp.pairs.length === 4 || sp.pairs.length === 6) && new Set(all).size === all.length, tag + ' memory structură ' + all.join(' | '));
    const v = sp.pairs.map((p) => p.map((t) => numOf(t.replace(/^(\d+)%$/, '{$1/100}'))));
    if (sp.kind === 'inv') { check(v.every((p) => p[0] !== null && p[1] !== null && near(p[0] * p[1], 1)), tag + ' memory inverse ' + sp.pairs.join(' | ')); const f = v.flat(); check(new Set(f.map((x) => x.toFixed(9))).size === f.length, tag + ' memory inverse repetate ' + sp.pairs.join(' | ')); }
    else if (sp.kind === 'conj') { check(sp.pairs.every((p) => ratT('(' + p[0] + ') · (' + p[1] + ')') && ratT('(' + p[0] + ')^2 · (' + p[1] + ')^2')), tag + ' memory conjugate'); sp.pairs.forEach((p, i) => sp.pairs.forEach((q, j) => { if (i !== j) check(!p[0].split(/ [+−] /).sort().join() || p[0].split(/ [+−] /).sort().join() !== q[1].split(/ [+−] /).sort().join(), tag + ' memory două conjugate'); })); }
    else { check(v.every((p) => p[0] !== null && p[1] !== null && near(p[0], p[1])), tag + ' memory perechi ' + sp.pairs.join(' | ')); check(new Set(v.map((p) => p[0].toFixed(9))).size === v.length, tag + ' memory valori repetate ' + sp.pairs.join(' | ')); }
  } else if (sp.t === 'fill') {
    const slots = sp.eqs.join('').split('▢').length - 1, good = new Set();
    arrange(sp.tiles, slots).forEach((L) => { let k = 0; const ok = sp.eqs.every((e) => { const s = e.replace(/▢/g, () => L[k++]); return sat(s) === true; }); if (ok) good.add(L.join('|')); });
    const mineS = new Set(sp.sols.map((s) => s.join('|'))); check(sp.tiles.length >= slots && sp.tiles.length <= 7 && good.size > 0 && good.size === mineS.size && [...good].every((x) => mineS.has(x)), tag + ' fill ' + sp.eqs.join(' ; ') + ' carduri ' + sp.tiles.join(',') + ' bune ' + [...good].join(' / ') + ' date ' + [...mineS].join(' / '));
  } else if (sp.t === 'comma') {
    const at = (p) => { const a = sp.digits.slice(0, p) || '0', b = sp.digits.slice(p); return Number(a + (b ? '.' + b : '')); }, a = at(sp.p), x = at(sp.p0);
    check(sp.e === sp.p0 - sp.p && a >= 1 && a < 10 && near(numOf(sp.ans) / x, 1) && near(a * Math.pow(10, sp.e) / x, 1) && sp.p >= 1 && sp.p <= sp.digits.length && sp.p !== sp.p0 && sp.digits.length <= 9, tag + ' comma ' + sp.digits + ' ' + sp.ans); const q = /numărul (\S+) în/.exec(sp.q); check(q && near(numOf(q[1]) / x, 1), tag + ' comma text ' + sp.q);
  } else if (sp.t === 'hyp') {
    let c = 0; for (let x = 1; x <= sp.w; x++) for (let y = 1; y <= sp.h; y++) if (x * x + y * y === sp.n) c++; const L = sp.ans.match(/\d+/g).map(Number); check(c > 0 && L[0] ** 2 + L[1] ** 2 === sp.n && L[0] <= sp.w && L[1] <= sp.h && !isRat(Math.sqrt(sp.n)) && sp.q.includes('√' + sp.n), tag + ' hyp ' + sp.n);
  } else if (sp.t === 'pyr') {
    check(sp.rows.every((r, i) => r.length === i + 1 && r.every((f, j) => i + 1 === sp.rows.length || PM.eq(f, PM.add(sp.rows[i + 1][j], sp.rows[i + 1][j + 1])))), tag + ' pyr sume');
    const known = sp.rows.map((r, i) => r.map((_, j) => !sp.hide.some((x) => x[0] === i && x[1] === j))); check(known.flat().includes(false), tag + ' pyr fără goluri');
    for (let k = 0; k < 8; k++) known.forEach((r, i) => r.forEach((_, j) => { if (i + 1 < known.length) { const T = [[i, j], [i + 1, j], [i + 1, j + 1]], u = T.filter(([x, y]) => !known[x][y]); if (u.length === 1) known[u[0][0]][u[0][1]] = true; } }));
    check(!known.flat().includes(false), tag + ' pyr nu se poate completa'); if (sp.base) check(sp.rows.flat().every((f) => f.d === 1), tag + ' pyr exponent');
  } else if (sp.t === 'pct') {
    check(near(sp.to, sp.base * (100 + sp.p) / 100) && Number.isInteger(sp.to / sp.step) && sp.to > 0 && sp.to < sp.max && sp.to !== sp.base && Number.isInteger(sp.base / sp.step) && sp.q.includes((sp.p > 0 ? 'crescut' : 'scăzut') + ' cu ' + Math.abs(sp.p) + '%') && sp.q.includes(' ' + sp.base + ' '), tag + ' pct ' + sp.q + sp.to);
  } else if (sp.t === 'abr') {
    const v = numOf(sp.eq || sp.eq2), w = PM.val(sp.a.a) + (sp.sg === '+' ? 1 : -1) * PM.val(sp.a.b) * Math.sqrt(sp.r); check(v !== null && near(v, w) && near(numOf(sp.ans), v) && PM.val(sp.a.b) > 0 && freeOf('√' + sp.r) === sp.r && (sp.eq || sp.q.includes('√' + sp.r)), tag + ' abr ' + (sp.eq || sp.eq2) + ' dar ' + sp.ans);
  } else if (sp.t === 'num') {
    if (sp.kind === 'ivcount') { const L = ivParse(sp.iv); let c = 0; for (let x = -40; x <= 40; x++) if (ivHas(L, x)) c++; check(ivOk(L) && c === sp.a.n && sp.q.includes(sp.iv), tag + ' câte întregi în ' + sp.iv); }
    if (sp.kind === 'solve') check(sat(sp.eq.replace('x', String(sp.a.n))) === true, tag + ' proporția ' + sp.eq);
    if (sp.eq2) check(near(numOf(sp.eq2), PM.val(sp.a)), tag + ' calculul ' + sp.eq2);
    if (sp.kind === 'setcard') check(setDescr(sp.desc).length === sp.a.n && sp.q.includes(String(sp.desc.cond || sp.desc.word || sp.desc.div)), tag + ' cardinal ' + sp.q);
    if (sp.kind === 'vcard') check(setEval(sp.op, sp.sets).length === sp.a.n && sp.q.includes(sp.op) && setSame(sp.vis.a.concat(sp.vis.m), sp.sets.A) && setSame(sp.vis.b.concat(sp.vis.m), sp.sets.B) && sp.vis.m.every((x) => !sp.vis.a.includes(x) && !sp.vis.b.includes(x)), tag + ' cardinal din desen');
    if (sp.kind === 'paireq') { const m = /^\((.+), (\d+)\) = \((\d+), y\)$/.exec(sp.eq); check(m && near(numOf(m[1].replace('x', String(sp.a.n))), +m[3]), tag + ' perechi egale ' + sp.eq); }
    if (sp.kind === 'expo') { const [l, r] = sp.eq.replace('▢', String(sp.a.n).replace('-', '−')).split(' = ').map(numOf); check(l !== null && r !== null && Math.abs(l / r - 1) < 1e-9 && sp.a.d === 1, tag + ' exponent ' + sp.eq); }
    if (sp.kind === 'irrcount') { let c = 0; for (let k = 1; k <= sp.n; k++) if (!isRat(Math.sqrt(k))) c++; check(c === sp.a.n, tag + ' câte iraționale'); }
    if (sp.kind === 'dist2') check(PM.eq(sp.a, PM.add(sp.of, sp.of)), tag + ' distanța');
    if (sp.kind === 'ints') { let c = 0; for (let x = -30; x <= 30; x++) if (sat(sp.cond, PM.F(x))) c++; check(c === sp.a.n && sp.q.includes(sp.cond), tag + ' câte întregi ' + sp.cond); }
    if (sp.kind === 'nats') { let c = 0; for (let x = 0; x <= 60; x++) if (sat(sp.cond, PM.F(x))) c++; check(c === sp.a.n && sp.q.includes('√[' + sp.cond.replace(' ≥ 0', '') + ']'), tag + ' câte naturale ' + sp.cond); }
    if (sp.kind === 'lastd') { let d = 1; for (let k = 0; k < sp.e; k++) d = d * sp.b % 10; check(d === sp.a.n && sp.q.includes(sp.b + '^{' + sp.e + '}'), tag + ' ultima cifră'); }
    if (sp.kind === 'round') check(near(PM.val(sp.a), Math.round(Math.sqrt(sp.n) * Math.pow(10, sp.pl)) / Math.pow(10, sp.pl)), tag + ' rotunjire');
    if (sp.kind === 'count') { let c = 0; for (let k = 0; k < 40; k++) if (k * k > sp.lo && k * k < sp.hi) c++; check(c === sp.a.n, tag + ' câte numere'); }
    if (sp.kind === 'area') { const s1 = PM.sqrtF(sp.area); check(s1 && PM.eq(sp.a, sp.ask === 'per' ? PM.mul(s1, PM.F(4)) : s1), tag + ' arie'); }
    if (sp.kind === 'sarea') { const s1 = sp.per ? PM.div(sp.given, PM.F(4)) : sp.given; check(PM.eq(sp.a, PM.mul(s1, s1)), tag + ' latură'); }
    if (sp.kind === 'two2') check(sp.s[0] ** 2 + sp.s[1] ** 2 === sp.a.n ** 2, tag + ' trei pătrate');
    if (/^√x = /.test(sp.eq || '')) { const v = valOf(sp.eq.slice(5)); check(v && PM.eq(PM.mul(v, v), sp.a), tag + ' √x ' + sp.eq); }
    if (/^√\d+ ≈ ▢$/.test(sp.eq || '')) check(sp.a.n === Math.round(numOf(sp.eq.split(' ')[0])), tag + ' ≈ ' + sp.eq);
    if (/[√|]|\^\{|\^−/.test(sp.eq || '') && !/▢|x/.test(sp.eq)) check(numOf(sp.eq) !== null && near(numOf(sp.eq), PM.val(sp.a)), tag + ' radical ' + sp.eq);
    check(sp.a && Number.isInteger(sp.a.n) && Number.isInteger(sp.a.d) && sp.a.d > 0, tag + ' a');
    if (sp.form === 'int') check(sp.a.d === 1, tag + ' int dar ' + sp.a.n + '/' + sp.a.d);
    if (sp.form === 'dec') check(PM.isFiniteDec(sp.a), tag + ' dec dar periodic');
    const shown = sp.form === 'dec' ? PM.fmtDec(sp.a) : sp.form === 'per' ? PM.fmtDec(sp.a) : PM.fmtRaw(sp.a.n, sp.a.d).replace(/[{}]/g, '');
    const p = PM.parseAnswer(shown); check(p && PM.eq(p.f, sp.a), tag + ' răspunsul nu se poate scrie: ' + shown);
    if (sp.eq && !/▢/.test(sp.eq)) { const v = valOf(sp.eq); if (v) check(PM.eq(v, sp.a), tag + ' expresia ' + sp.eq + ' = ' + PM.fmtDec(v) + ' dar răspunsul ' + PM.fmtDec(sp.a)); }
  } else if (sp.t === 'mixed') {
    const a = sp.a;
    check(a && Number.isInteger(a.w) && Number.isInteger(a.n) && Number.isInteger(a.d) && a.w !== 0 && a.n > 0 && a.n < a.d && PM.gcd(a.n, a.d) === 1, tag + ' mixed a');
    if (sp.eq) { const v = valOf(sp.eq); const mv = PM.F((a.w < 0 ? -1 : 1) * (Math.abs(a.w) * a.d + a.n), a.d); if (v) check(PM.eq(v, mv), tag + ' expresia ' + sp.eq + ' dar răspunsul ' + a.w + ' ' + a.n + '/' + a.d); else check(false, tag + ' eq nu se poate evalua: ' + sp.eq); }
    else check(/\{\d+\/\d+\}/.test(sp.q), tag + ' fără eq și fără fracție în text');
  } else if (sp.t === 'multi') {
    if (sp.kind === 'setdiff') { const [x, y] = sp.d; sp.opts.forEach((o, i) => { const k = typeOf(o); check(sp.ans.includes(i) === (k <= x && k > y), tag + ' diferență ' + o); }); check(sp.q.includes(SETI[x] + ' \\ ' + SETI[y]), tag + ' diferența din text'); }
    check(sp.ans.length > 0 && sp.ans.length < sp.opts.length && sp.ans.every((i) => i >= 0 && i < sp.opts.length), tag + ' multi');
    if (sp.kind === 'exists') sp.opts.forEach((o, i) => check(sp.ans.includes(i) === ((numOf(o) === null) === !!sp.ask), tag + ' există ' + o));
    if (sp.kind === 'setel') { setQ(sp, tag); const r = setEval(sp.op, sp.sets); sp.opts.forEach((o, i) => check(sp.ans.includes(i) === r.includes(o), tag + ' element ' + o)); check(r.every((x) => sp.opts.includes(x)) && sp.q.includes(sp.op), tag + ' toate elementele'); }
    if (sp.kind === 'subset') { setQ(sp, tag); sp.opts.forEach((o, i) => check(sp.ans.includes(i) === setLit(o).every((x) => sp.sets.A.map(String).includes(x)), tag + ' submulțime ' + o)); }
    if (sp.kind === 'similar') sp.opts.forEach((o, i) => check(sp.ans.includes(i) === (freeOf(o) === sp.r), tag + ' asemenea ' + o));
    if (sp.kind === 'irr') sp.opts.forEach((o, i) => check(sp.ans.includes(i) === (ratT(o) !== !!sp.ask), tag + ' rațional? ' + o));
    if (sp.kind === 'insets') { const k = typeOf(sp.num); sp.opts.forEach((o, i) => check(sp.ans.includes(i) === (o === 'ℝ' || (o === 'I' ? k === 3 : k <= ['ℕ', 'ℤ', 'ℚ'].indexOf(o))), tag + ' ' + sp.num + ' în ' + o)); }
    if (sp.kind === 'modless') sp.opts.forEach((o, i) => check(sp.ans.includes(i) === (Math.abs(numOf(o)) < sp.lim + (sp.eqToo ? 1e-9 : -1e-9)), tag + ' |x| ' + o));
    if (sp.kind === 'ivin') sp.opts.forEach((o, i) => check(sp.ans.includes(i) === sat(sp.cond.replace('x', o)), tag + ' aparține ' + o));
    if (sp.kind === 'cmp') sp.opts.forEach((o, i) => check(sp.ans.includes(i) === (sp.big ? numOf(o) > sp.n : numOf(o) < sp.n), tag + ' multi radical ' + o));
  } else if (sp.t === 'order') {
    check(sp.tiles.length >= 3 && new Set(sp.tiles).size === sp.tiles.length, tag + ' tiles');
    const vs = sp.tiles.map(valOf);
    if (vs.every((v) => v)) for (let i = 1; i < vs.length; i++) check(PM.cmp(vs[i - 1], vs[i]) < 0, tag + ' ordinea crescătoare: ' + sp.tiles.join(' , '));
    if (sp.tiles.some((x) => /^= /.test(x))) check(sp.tiles.every((x, i) => /^= /.test(x) === i > 0), tag + ' primul pas nu e expresia din enunț');
    if (sp.tiles.slice(1).every((x) => /^= /.test(x))) { const f = sp.tiles.map((x) => x.replace(/^= /, '').split(' = ').map(numOf)).flat(); check(f.every((v) => v !== null && near(v, f[0])), tag + ' pașii nu sunt egali: ' + sp.tiles.join(' ; ')); }
  } else if (sp.t === 'bug') {
    check(Number.isInteger(sp.bad) && sp.bad > 0 && sp.bad < sp.lines.length, tag + ' bug');
    if (sp.lines.slice(1).every((x) => /^= /.test(x)) && !/=/.test(sp.lines[0])) { const f = sp.lines.map((x) => numOf(x.replace(/^= /, ''))); if (f.every((v) => v !== null)) check(f.slice(0, sp.bad).every((v) => near(v, f[0])) && !near(f[sp.bad], f[0]) && f.slice(sp.bad).every((v) => near(v, f[sp.bad])), tag + ' greșeala nu e la linia ' + sp.bad + ': ' + sp.lines.join(' ; ')); }
  } else if (sp.t === 'match') {
    check(sp.pairs.length >= 3 && new Set(sp.pairs.map((p) => p[0])).size === sp.pairs.length && new Set(sp.pairs.map((p) => p[1])).size === sp.pairs.length, tag + ' match');
    sp.pairs.forEach((p) => { const a = numOf(p[0]), b = numOf(p[1]); if (a !== null && b !== null) check(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a)), tag + ' pereche ' + p.join(' = ')); });
    if (sp.kind === 'law') check(sp.pairs.every((p) => law(p.join(' = '))) && sp.pairs.every((p, i) => sp.pairs.every((q, j) => i === j || !law(p[0] + ' = ' + q[1]))), tag + ' pereche cu litere ' + sp.pairs.join(' | '));
    if (sp.kind === 'subset') sp.pairs.forEach((p) => { const L = p[1].slice(1, -1).split(', '); for (let x = -2; x <= 2; x++) check(subHas(p[0], PM.fmtF(PM.F(x))) === L.includes(PM.fmtF(PM.F(x))), tag + ' submulțime ' + p.join(' : ')); });
    if (sp.kind === 'ivpair') sp.pairs.forEach((p) => { const L = ivParse(p[1]); check(ivOk(L) && GRID.every((x) => satT(p[0], x) === ivHas(L, numOf(x))), tag + ' pereche ' + p.join(' : ')); });
    if (sp.kind === 'prop') sp.pairs.forEach((p) => { const [l, r] = p[0].split(' = '), P = /\(.*\)/; check(sat(p[0]) === true, tag + ' proprietate ' + p[0]); const w = r === '0' ? 'număr opus' : r === '1' ? 'număr invers' : / \+ 0$/.test(l) ? 'element neutru' : P.test(l) && P.test(r) ? 'asociativitate' : P.test(l) ? 'distributivitate' : 'comutativitate'; check(w === p[1], tag + ' numele proprietății ' + p.join(' : ')); });
  } else if (sp.t === 'axis') {
    check(sp.target.n * sp.sub % sp.target.d === 0 && PM.val(sp.target) >= sp.min && PM.val(sp.target) <= sp.max, tag + ' axis');
    if (sp.start) check(PM.val(sp.start) >= sp.min && PM.val(sp.start) <= sp.max, tag + ' axis start');
  } else if (sp.t === 'bar') {
    check(sp.n >= 1 && sp.n <= sp.d && sp.d <= 14, tag + ' bar');
  } else if (sp.t === 'bins') {
    const n = sp.items.length;
    check(sp.bins.length === 3 && n >= 5 && n <= 8 && new Set(sp.items.map((i) => i.t)).size === n, tag + ' bins structură');
    check(sp.items.every((i) => Number.isInteger(i.b) && i.b >= 0 && i.b < sp.bins.length), tag + ' bins index');
    check(new Set(sp.items.map((i) => i.b)).size >= 2, tag + ' bins: toate cardurile într-o singură cutie');
    if (sp.kind === 'where') { setQ(sp, tag); const r = sp.bins.map((b) => setEval(b.l, sp.sets)); check(sp.items.length === r.flat().length && sp.items.every((i) => r.every((L, k) => L.includes(i.t) === (k === i.b))), tag + ' unde merge'); return; }
    if (sp.kind === 'between' || sp.kind === 'cmp') { sp.items.forEach((i) => { const v = numOf(i.t); check(sp.kind === 'cmp' ? i.b === (near(v, sp.n) ? 1 : v < sp.n ? 0 : 2) : v > sp.lo + i.b && v < sp.lo + i.b + 1, tag + ' bins radical ' + i.t); }); return; }
    const own = { simbin: (t) => sp.rs.indexOf(freeOf(t)), dec3: (t) => (ratT(t) ? (PM.decInfo(valOf(t)).per ? 1 : 0) : 2), root3: (t) => [0, 1, 1, 2][typeOf(t)], real: (t) => [0, 0, 1, 2][typeOf(t)], sign: (t) => { const v = numOf(t); return near(v, 0) ? 1 : v < 0 ? 0 : 2; },
      eqmod: (t) => { let c = 0; for (let x = -40; x <= 40; x++) if (sat(t, PM.F(x))) c++; return [2, 1, 0][c]; } }[sp.kind];
    if (own) { sp.items.forEach((i) => check(own(i.t) === i.b, tag + ' cutia greșită (' + sp.kind + ') ' + i.t)); return; }
    if (sp.kind === 'eqsq') { sp.items.forEach((i) => { const v = valOf(i.t.replace('x^2 = ', '')); check(v && i.b === (v.n === 0 ? 1 : v.n < 0 ? 2 : 0) && (v.n <= 0 || PM.sqrtF(v)), tag + ' bins ecuație ' + i.t); }); return; }
    sp.items.forEach((i) => {
      const v = valOf(i.t); check(v, tag + ' bins valoare ' + i.t); if (!v) return;
      if (sp.kind === 'sets') check(i.b === (v.d !== 1 ? 2 : v.n >= 0 ? 0 : 1), tag + ' bins sets ' + i.t + ' în cutia ' + i.b);
      else if (sp.kind === 'frac') { const m = /^\{(\d+)\/(\d+)\}$/.exec(i.t); check(m && i.b === (+m[1] < +m[2] ? 0 : +m[1] === +m[2] ? 1 : 2), tag + ' bins frac ' + i.t); }
      else { const inf = PM.decInfo(v), k = inf.per === '' ? 0 : inf.pre === '' ? 1 : 2; check(i.b === k, tag + ' bins zecimale ' + i.t + ' în cutia ' + i.b + ' dar ' + k); }
    });
  } else if (sp.t === 'rank') {
    check(sp.tiles.length >= 3 && sp.tiles.length <= 6 && new Set(sp.tiles).size === sp.tiles.length, tag + ' rank tiles');
    const vs = sp.tiles.map(valOf), asc = sp.dir !== 'desc';
    if (vs.every((v) => v)) for (let i = 1; i < vs.length; i++) check(asc ? PM.cmp(vs[i - 1], vs[i]) < 0 : PM.cmp(vs[i - 1], vs[i]) > 0, tag + ' rank ordine: ' + sp.tiles.join(' , '));
    else { const f = sp.tiles.map(numOf); check(f.every((v) => v !== null) && f.every((v, i) => !i || (asc ? f[i - 1] < v - 1e-9 : f[i - 1] > v + 1e-9)), tag + ' rank radicali: ' + sp.tiles.join(' , ')); }
  } else if (sp.t === 'slice') {
    if (sp.mode === 'make') check(sp.n >= 1 && sp.n < sp.d && sp.d <= 12, tag + ' slice make');
    else check(sp.ex[1] <= 12 && sp.ex[1] !== sp.b && sp.a < sp.b && PM.eq(PM.F(sp.ex[0], sp.ex[1]), PM.F(sp.a, sp.b)), tag + ' slice equiv');
  } else if (sp.t === 'zoom') {
    const inside = (f) => PM.val(f) >= sp.lo && PM.val(f) <= sp.lo + 1 + 1e-9;
    if (sp.mode === 'find') check(1000 % sp.target.d === 0 && inside(sp.target) && PM.val(sp.target) > sp.lo, tag + ' zoom find ' + sp.target.n + '/' + sp.target.d);
    else check(100 % sp.A.d === 0 && 100 % sp.B.d === 0 && PM.cmp(sp.A, sp.B) < 0 && inside(sp.A) && inside(sp.B), tag + ' zoom between');
  } else if (sp.t === 'rem') {
    let r = sp.r0, first = {}, at = 0; first[r] = 0;
    check(sp.q0 === Math.floor(sp.n / sp.d) && sp.r0 === sp.n % sp.d && sp.rows.length === sp.at, tag + ' rem antet');
    for (let i = 1; i <= 40 && !at; i++) {
      const x = r * 10, dg = Math.floor(x / sp.d), rr = x % sp.d, row = sp.rows[i - 1];
      check(row && row.x === x && row.dg === dg && row.r === rr, tag + ' rem rând ' + i);
      if (first[rr] !== undefined) { at = i; check(first[rr] === sp.first, tag + ' rem primul'); }
      first[rr] = i; r = rr;
    }
    check(at === sp.at && at <= 9, tag + ' rem repetiție la ' + at + ' dar ' + sp.at);
  } else if (sp.t === 'wholes') {
    check(sp.d >= 2 && sp.d <= 8 && sp.n > sp.d && sp.n % sp.d !== 0 && Math.ceil(sp.n / sp.d) <= 3, tag + ' wholes ' + sp.n + '/' + sp.d);
  } else check(false, tag + ' tip necunoscut ' + sp.t);
}
let count = 0, built = 0;
for (const [gi, name] of Object.keys(G).entries()) {
  if (!mine(gi)) continue;
  for (let lvl = 0; lvl <= 2; lvl++) for (let seed = 1; seed <= 250; seed++) {
    let sp;
    try { sp = G[name](PM.rng(seed * 977 + lvl), lvl); } catch (e) { check(false, name + ':' + lvl + ':' + seed + ' excepție ' + e.message); continue; }
    validate(name, lvl, seed, sp); count++;
  }
}

/* ---------- conținut ---------- */
if (content && content.build) {
  for (const [li, id] of content.allIds().entries()) if (mine(li)) for (let seed = 1; seed <= 40; seed++) {
    let L; try { L = content.build(id, PM.rng(seed)); } catch (e) { check(false, id + ' excepție ' + e.message); continue; }
    check(L && L.exercises.length === (id.endsWith('.test') || id.endsWith('.skip') ? 10 : 7), id + ' număr de exerciții');
    if (!L) continue;
    L.exercises.forEach((sp, i) => validate(id + '#' + i, sp.rar, seed, sp)); built++;
  }
}
if (content) for (const g of content.grades()) content.CLASSES[g].chapters.forEach((k) => k.sections.forEach((s) => s.circles.forEach((c) => c.learn.forEach((pg, i) => { truths(pg.p, c.id_full + ' pagina ' + (i + 1)); (pg.rows || []).forEach((x) => { truths(x, c.id_full + ' pagina ' + (i + 1)); check(!/[{}|⟨⟩]/.test(PM.m(x).replace(/<span class="br">.<\/span>/g, '').replace(/<[^>]+>/g, '')), c.id_full + ' acolade ' + x); }); }))));
if (content && content.validate) { const errs = content.validate(); errs.forEach((e) => check(false, 'conținut: ' + e)); check(errs.length === 0, 'conținut valid'); }

console.log('@@' + JSON.stringify({ ok, bad, count, built, facts, gens: Object.keys(G).length, fails }));
if (bad) process.exit(1);
