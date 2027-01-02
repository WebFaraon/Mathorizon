// Verificări pentru Parcurs: aritmetica din lib.js, generatoarele din gens.js și structura conținutului (js/parcurs/content*.js).
// Rulează cu: npm run check:parcurs
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
/* Verificările se împart în bucăți independente, rulate în paralel (aceleași verificări, mai repede). O bucată: CHECK_PART=0/4 node scripts/check-parcurs.mjs */
const [PART, PARTS] = (process.env.CHECK_PART || '').split('/').map(Number);
if (!PARTS) {
  const n = Math.max(1, Math.min(12, os.cpus().length - 4)), self = fileURLToPath(import.meta.url);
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
require('../js/parcurs/gens5b.js');   /* clasa a 5-a (cu gens5a.js) */
require('../js/parcurs/gens6b.js');   /* clasa a 6-a (cu gens6a.js) */
require('../js/parcurs/gens11b.js');   /* clasa a 11-a (cu gens11a.js) */
require('../js/parcurs/gens12b.js');   /* clasa a 12-a (cu gens12a.js) */
require('../js/parcurs/gens10b.js');   /* clasa a 10-a (cu gens10a.js) */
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
const ratOf = (v, D = 24) => { for (let q = 1; q <= D; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-10 * q) return PM.F(Math.round(v * q), q); throw new Error('irațional'); };
/* rădăcina de ordin k, puterea cu exponent fracție și logaritmul: exact dacă se poate, altfel excepție */
const rootX = (f, k) => { if (k < 2 || (f.n < 0 && k % 2 === 0)) throw new Error('radical'); const r = (n) => { for (let x = 0; x ** k <= Math.abs(n); x++) if (x ** k === Math.abs(n)) return n < 0 ? -x : x; throw new Error('irațional'); }; return PM.F(r(f.n), r(f.d)); };
const EXACT = { ...PM, root: rootX, e: () => { throw new Error('e'); }, log: (b, x) => { FLOAT.log(PM.val(b), PM.val(x)); return ratOf(Math.log(PM.val(x)) / Math.log(PM.val(b))); }, pow: (v, t) => { if (v.n <= 0) throw new Error('baza'); const q = evalExpr(t), r = rootX(v, q.d); let p = PM.F(1); for (let k = 0; k < Math.abs(q.n); k++) p = PM.mul(p, r); return q.n < 0 ? PM.div(PM.F(1), p) : p; }, one: PM.F(1), of: (f) => f, sqrt: (f) => { const r = PM.sqrtF(f); if (!r) throw new Error('irațional'); return r; } };
const FLOAT = { root: (a, k) => { if (k < 2 || (a < 0 && k % 2 === 0)) throw new Error('radical negativ'); return a < 0 ? -((-a) ** (1 / k)) : a ** (1 / k); }, e: () => Math.E, log: (b, x) => { if (!(x > 1e-12) || !(b > 1e-12) || Math.abs(b - 1) < 1e-12) throw new Error('logaritmul nu există'); return Math.log(x) / Math.log(b); }, pow: (v, t) => { if (v < 1e-12) throw new Error('baza'); return v ** evalExpr(t, FLOAT); }, one: 1, abs: Math.abs, of: PM.val, add: (a, b) => a + b, sub: (a, b) => a - b, mul: (a, b) => a * b, div: (a, b) => a / b, neg: (a) => -a, sqrt: (a) => { if (a < 0) throw new Error('radical negativ'); return Math.sqrt(a); } };
function evalExpr(src, O = EXACT) {
  let s = src.replace(/log_([\d,]+|√\d+|[a-z]) /g, 'log_{$1}').replace(/\s+/g, '').replace(/−/g, '-').replace(/·/g, '*');
  let i = 0;
  /* {a/b}, unde a și b pot avea exponenți între acolade */
  const braces = () => { let d = 0, j = i, cut = -1; do { if (s[j] === '{') d++; if (s[j] === '}') d--; if (s[j] === '/' && d === 1 && cut < 0) cut = j; j++; } while (d > 0 && j < s.length); if (d || cut < 0) throw new Error('fracție'); const r = [s.slice(i + 1, cut), s.slice(cut + 1, j - 1)]; i = j; return r; };
  /* putere: 3^2, (…)^2, √5^2 */
  function num() { let v = base(); while (s[i] === '^') { let e; let et = ''; if (s[i + 1] === '{') { let j = i + 1, d = 0; do { if (s[j] === '{') d++; if (s[j] === '}') d--; j++; } while (d > 0 && j < s.length); et = expT(s.slice(i + 2, j - 1)); e = evalExpr(et, FLOAT); i = j; if (Number.isInteger(+e.toFixed(9)) && !Number.isInteger(e)) e = Math.round(e); if (!Number.isInteger(e)) { v = O.pow(v, et); continue; } } else { const m = /^\^(-?\d)/.exec(s.slice(i)); if (!m) throw new Error('exponent'); e = +m[1]; i += m[0].length; } if (!Number.isInteger(e) || Math.abs(e) > 400) throw new Error('exponent'); let r = O.one; for (let k = 0; k < Math.abs(e); k++) r = O.mul(r, v); v = e < 0 ? O.div(O.one, r) : r; } return v; }
  function base() {
    const ix = /^([⁰¹²³⁴⁵⁶⁷⁸⁹]+)√/.exec(s.slice(i)); if (ix) { const k = +[...ix[1]].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''); i += ix[0].length; if (s[i] !== '[') return O.root(base(), k); let d = 0, j = i; do { if (s[j] === '[') d++; if (s[j] === ']') d--; j++; } while (d > 0 && j < s.length); const inner = s.slice(i + 1, j - 1); i = j; return O.root(evalExpr(inner.replace(/-/g, '−'), O), k); }
    if (s.startsWith('log_{', i)) { let j = i + 4, d = 0; do { if (s[j] === '{') d++; if (s[j] === '}') d--; j++; } while (d > 0 && j < s.length); const b = evalExpr(expT(s.slice(i + 5, j - 1)), O); i = j; return O.log(b, num()); }
    if (s.startsWith('lg', i)) { i += 2; return O.log(O.of(PM.F(10)), num()); } if (s.startsWith('ln', i)) { i += 2; return O.log(O.e(), num()); } if (s[i] === 'e') { i++; return O.e(); }
    if (s[i] === '√') { i++; if (s[i] !== '[') return O.sqrt(base()); let d = 0, j = i; do { if (s[j] === '[') d++; if (s[j] === ']') d--; j++; } while (d > 0 && j < s.length); const inner = s.slice(i + 1, j - 1); i = j; return O.sqrt(evalExpr(inner.replace(/-/g, '−'), O)); }
    if (s[i] === '(' || s[i] === '[' || s[i] === '⟨') { const e = { '(': ')', '[': ']', '⟨': '⟩' }[s[i]]; i++; const v = add(); if (s[i] !== e) throw new Error('paranteză'); i++; return v; }
    if (s[i] === '|') { i++; const v = add(); if (s[i] !== '|') throw new Error('modul'); i++; return O.abs(v); }
    if (s[i] === '{') {
      const [a, b] = braces(); const ev = (t) => evalExpr(t, O);
      const q = O.div(ev(a.replace(/-/g, '−')), ev(b.replace(/-/g, '−'))); return /^[⁰¹²³⁴⁵⁶⁷⁸⁹]*√/.test(s.slice(i)) ? O.mul(q, num()) : q;
    }
    /* zecimală periodică: 0,(3)  2,(05)  0,2(35) */
    const mp = /^\d+,\d*\(\d+\)/.exec(s.slice(i)); if (mp) { i += mp[0].length; return O.of(PM.parseAnswer(mp[0]).f); }
    const m = /^\d+(,\d+)?/.exec(s.slice(i)); if (!m) throw new Error('număr la ' + s.slice(i));
    i += m[0].length; const whole = O.of(PM.parseAnswer(m[0]).f);
    /* număr mixt: 4{1/3} = 4 + 1/3 (semnul minus din față se aplică întregului număr mixt) */
    if (s[i] === '{' && !m[1]) { const [a, b] = braces(); return O.add(whole, O.div(evalExpr(a, O), evalExpr(b, O))); }
    if (/^[⁰¹²³⁴⁵⁶⁷⁸⁹]*√/.test(s.slice(i))) return O.mul(whole, num());   /* 3√5 = 3 · √5 */
    return whole;
  }
  function un() { if (s[i] === '-') { i++; return O.neg(un()); } if (s[i] === '+') { i++; return un(); } return num(); }
  function mul() { let v = un(); while (s[i] === '*' || s[i] === ':') { const o = s[i++]; const r = un(); v = o === '*' ? O.mul(v, r) : O.div(v, r); } return v; }
  function add() { let v = mul(); while (s[i] === '+' || s[i] === '-') { const o = s[i++]; const r = mul(); v = o === '+' ? O.add(v, r) : O.sub(v, r); } return v; }
  const v = add(); if (i !== s.length) throw new Error('rest: ' + s.slice(i)); return v;
}
const expT = (t) => t.replace(/-/g, '−').replace(/^([^{}\/]+)\/([^{}]+)$/, (_, a, b) => (/[+*·−]/.test(a.slice(1)) ? '(' + a + ')' : a) + ':' + (/[+*·−]/.test(b) ? '(' + b + ')' : b)).replace(/\*/g, '·');   /* 2/3 într-un exponent sau într-o bază */
const valOf = (t) => { try { return evalExpr(t); } catch (e) { return null; } };
const numOf = (t) => { if (/^\s*lim /.test(t)) return limNum(t); try { return evalExpr(t, FLOAT); } catch (e) { return null; } };
const near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a));

/* rațional = se scrie ca fracție cu numitorul cel mult 1000 (radicalii din exerciții sunt mult mai departe de orice astfel de fracție) */
const isRat = (v) => { for (let k = 1; k <= 1000; k++) if (Math.abs(v * k - Math.round(v * k)) < 1e-9 * k) return true; return false; };
const ratT = (t) => (t === 'π' || /…$/.test(t) ? false : isRat(numOf(t)));
const typeOf = (t) => { if (!ratT(t)) return 3; const v = numOf(t); return near(v, Math.round(v)) ? (v > -1e-9 ? 0 : 1) : 2; };   /* 0 natural, 1 întreg negativ, 2 rațional, 3 irațional */
/* este adevărată relația (un șir de = < > ≤ ≥) când x are valoarea dată? null dacă nu se poate calcula */
const sat = (cond, x) => {
  const sx = x === undefined ? '' : '(' + PM.fmtDec(x).replace('-', '−') + ')', ps = cond.replace(/(\d)x/g, '$1 · x').replace(/(\d)\((?=\d*x)/g, '$1 · (').replace(/x/g, sx).split(/\s*([=<>≤≥])\s*/), vs = ps.filter((_, i) => i % 2 === 0).map(numOf);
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
let stmt11 = () => undefined;   /* clasa a 11-a, mai jos */
let stmt6 = () => undefined;   /* clasa a 6-a, mai jos */
const SETI = ['ℕ', 'ℤ', 'ℚ', 'ℝ'];
const stmt = (t) => {
  let m = /^(ℕ|ℤ|ℚ|ℝ|I) ⊂ (ℕ|ℤ|ℚ|ℝ|I)$/.exec(t); if (m) return m[1] === 'I' ? m[2] === 'ℝ' : SETI.indexOf(m[1]) < SETI.indexOf(m[2]);
  m = /^(.+) ([∈∉]) (ℕ|ℤ|ℚ|ℝ)$/.exec(t); if (m) return (typeOf(m[1]) <= SETI.indexOf(m[3])) === (m[2] === '∈');
  m = /^(.+) ∈ ([[(].+)$/.exec(t); if (m) return ivHas(ivParse(m[2]), numOf(m[1]));
  /* clasa a 8-a: submulțimi (ℤ_−^{*}), opus, invers, „are sens” */
  m = /^(.+) ([∈∉]) ([ℕℤℚℝ]\S+)$/.exec(t); if (m) return subHas(m[3], m[1]) === (m[2] === '∈');
  m = /^(Opusul|Inversul) lui (.+) este (.+)$/.exec(t); if (m) { const a = numOf(m[2]), b = numOf(m[3]); return a === null || b === null ? null : m[1] === 'Opusul' ? near(a + b, 0) : near(a * b, 1); }
  m = /^Pentru x = (\S+), √\[(.+)\] are sens$/.exec(t); if (m) return sat(m[2] + ' ≥ 0', PM.parseAnswer(m[1]).f);
  /* clasa a 5-a */
  m = /^([\d\u00a0]+)\n([a-zăâîșț ]+)$/.exec(t); if (m) return readW(m[2]) === nq(m[1]);
  m = /^(Succesorul|Predecesorul) lui ([\d\u00a0]+) este ([\d\u00a0]+)$/.exec(t); if (m) return nq(m[3]) === nq(m[2]) + (m[1] === 'Succesorul' ? 1 : -1);
  m = /^A\((\d+)\) este la (stânga|dreapta) lui B\((\d+)\)$/.exec(t); if (m) return m[2] === 'stânga' ? +m[1] < +m[3] : +m[1] > +m[3];
  m = /^([\d\u00a0]+) = (\d+) · (\d+) \+ (\d+)\nrestul este (\d+)$/.exec(t); if (m) return nq(m[1]) === m[2] * m[3] + +m[4] && m[4] === m[5] && +m[4] < +m[2];
  const s6 = stmt6(t); if (s6 !== undefined) return s6; const s11 = stmt11(t); if (s11 !== undefined) return s11;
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
/* ---------- clasa a 5-a: numere naturale ---------- */
const nq = (t) => +String(t).replace(/\u00a0/g, ''), NQ = '(\\d[\\d\\u00a0]*)', dgt = (n, p) => Math.floor(n / 10 ** p) % 10;
/* citește un număr scris în cuvinte, fără să se uite la generator */
const WV = { zero: 0, un: 1, o: 1, unu: 1, una: 1, doi: 2, două: 2, trei: 3, patru: 4, cinci: 5, șase: 6, șapte: 7, opt: 8, nouă: 9, zece: 10, unsprezece: 11, doisprezece: 12, douăsprezece: 12, treisprezece: 13, paisprezece: 14, cincisprezece: 15, șaisprezece: 16, șaptesprezece: 17, optsprezece: 18, nouăsprezece: 19, douăzeci: 20, treizeci: 30, patruzeci: 40, cincizeci: 50, șaizeci: 60, șaptezeci: 70, optzeci: 80, nouăzeci: 90 };
const readW = (t) => { let c = 0, s = 0; for (const w of t.split(' ')) { if (w === 'și' || w === 'de') continue; if (w === 'sută' || w === 'sute') c *= 100; else if (w === 'mie' || w === 'mii') { s += c * 1e3; c = 0; } else if (w === 'milion' || w === 'milioane') { s += c * 1e6; c = 0; } else if (WV[w] === undefined) return null; else c += WV[w]; } return s + c; };
const ORDQ = { unități: 0, unităților: 0, zeci: 1, zecilor: 1, sute: 2, sutelor: 2, mii: 3, miilor: 3, 'zeci de mii': 4, 'zecilor de mii': 4, 'sute de mii': 5, 'sutelor de mii': 5, milioane: 6, milioanelor: 6 };
const rndTo = (n, p) => { const lo = n - n % p; return n - lo < lo + p - n ? lo : lo + p; };
/* indiciile seifului, citite din text */
const clueOf = (t) => { let m; const O = (w) => ORDQ[w];
  if ((m = /^Cifra (\S+) este (\d)\.$/.exec(t))) return (x) => dgt(x, O(m[1])) === +m[2];
  if ((m = /^Suma cifrelor este (\d+)\.$/.exec(t))) return (x) => [...String(x)].reduce((a, c) => a + +c, 0) === +m[1];
  if ((m = /^Numărul este (im)?par\.$/.exec(t))) return (x) => x % 2 === (m[1] ? 1 : 0);
  if ((m = /^Numărul (?:este multiplu al lui|se împarte exact la) (\d+)\.$/.exec(t))) return (x) => x % m[1] === 0;
  if ((m = /^Cifra (\S+) este cu (\d) mai mare decât cifra (\S+)\.$/.exec(t))) return (x) => dgt(x, O(m[1])) === dgt(x, O(m[3])) + +m[2];
  if ((m = /^Cifra (\S+) este egală cu cifra (\S+)\.$/.exec(t))) return (x) => dgt(x, O(m[1])) === dgt(x, O(m[2]));
  if ((m = /^Cifra (\S+) este de două ori mai mare decât cifra (\S+)\.$/.exec(t))) return (x) => dgt(x, O(m[1])) === 2 * dgt(x, O(m[2])); return null; };
/* calcul pas cu pas doar cu numere naturale (fără paranteze), pentru jocul cu paranteze */
const natFlat = (L) => { L = L.slice(); for (const ops of ['·:', '+−']) for (let i = 1; i < L.length;) { if (!ops.includes(L[i])) { i += 2; continue; } const a = L[i - 1], b = L[i + 1], v = L[i] === '·' ? a * b : L[i] === ':' ? a / b : L[i] === '+' ? a + b : a - b; if (!Number.isInteger(v) || v < 0) return null; L.splice(i - 1, 3, v); } return L[0]; };
const reach = (L, g, ops) => L.includes(g) || L.some((a, i) => L.some((b, j) => i !== j && ops.some((o) => { const v = o === '+' ? a + b : o === '−' ? a - b : o === '·' ? a * b : a / b; return Number.isInteger(v) && v >= 0 && reach(L.filter((_, k) => k !== i && k !== j).concat(v), g, ops); })));
const minNotes = (sum, notes) => { const best = [0]; for (let s = 1; s <= sum; s++) best[s] = Math.min(...notes.filter((x) => x <= s).map((x) => best[s - x] + 1)); return best[sum]; };
Object.assign(MAZE, { dig: (t, r) => nq(t) >= 10 ** r.p && dgt(nq(t), r.p) === r.v, rnd: (t, r) => rndTo(nq(t), r.p) === nq(r.v), mod: (t, r) => nq(t) % r.v === r.r, sqr: (t) => Number.isInteger(Math.sqrt(nq(t))), cub: (t) => Math.round(Math.cbrt(nq(t))) ** 3 === nq(t) });
function check5(sp, tag) {
  const k = sp.kind, q = sp.q, M = (re) => { const m = new RegExp(re.replace(/#/g, NQ)).exec(q); check(m, tag + ' textul nu se potrivește: ' + q); return m || []; }, A = sp.a && sp.a.n, is = (v, t) => check(v, tag + ' ' + (t || k) + ' ' + q);
  if (sp.t === 'num') {
    let m;
    if (k === 'digat') { m = M('ordinul \\*\\*(.+?)\\*\\* în numărul #\\?'); is(dgt(nq(m[2]), ORDQ[m[1]]) === A); }
    if (k === 'words') { m = M('\\*\\*(.+)\\*\\*'); is(readW(m[1]) === A); }
    if (k === 'next') { m = M('(succesorul|predecesorul|pe) ?(?:\\*\\* numărului )?#(.*)$'); is(A === nq(m[2]) + (m[1] === 'succesorul' || /mare/.test(m[3]) ? 1 : -1)); }
    if (k === 'ext') { m = M('\\*\\*(mare|mic)\\*\\* număr natural (par )?de (\\d) cifre( diferite)?\\?'); let v = null; for (let n = 10 ** (m[3] - 1); n < 10 ** m[3]; n++) if ((!m[2] || n % 2 === 0) && (!m[4] || new Set(String(n)).size === +m[3])) { if (m[1] === 'mare' || v === null) v = n; } is(v === A); }
    if (k === 'perm') { m = M('\\*\\*(mare|mic)\\*\\* număr cu cifrele ([\\d, ]+)\\.'); const L = arrange(m[2].split(', '), m[2].split(', ').length).filter((x) => x[0] !== '0').map((x) => +x.join('')); is(A === (m[1] === 'mare' ? Math.max(...L) : Math.min(...L))); }
    if (k === 'ncount') { let c = 0; for (let x = 0; x <= 400; x++) if (sat(sp.cond, PM.F(x))) c++; is(c === A && q.includes(sp.cond)); }
    if (k === 'digmax') { const L = [...'0123456789'].filter((d) => sat(sp.eq.replace('▢', d)) === true); is(L.length && +L[/mare/.test(q) ? L.length - 1 : 0] === A); }
    if (k === 'roundn') { m = M('numărul # la \\*\\*(.+)\\*\\*'); is(rndTo(nq(m[1]), 10 ** ORDQ[m[2]]) === A); }
    if (k === 'rndback') { m = M('\\*\\*(mare|mic)\\*\\*.* la (zeci|sute|mii), dă #\\?'); const pp = 10 ** ORDQ[m[2]], v = nq(m[3]); let L = []; for (let n = Math.max(0, v - pp); n <= v + pp; n++) if (rndTo(n, pp) === v) L.push(n); is(A === (m[1] === 'mare' ? L[L.length - 1] : L[0])); }
    if (k === 'gauss') { const L = /suma (\d) \+ (\d) \+ (\d) \+ … \+ (\d+)\./.exec(q).slice(1).map(Number); let s = 0; for (let x = L[0]; x <= L[3]; x += L[1] - L[0]) s += x; is(s === A && L[2] - L[1] === L[1] - L[0]); }
    if (k === 'think') { const c = []; for (let x = 0; x <= 2500; x++) if (sat(sp.eqh.replace('x', '(' + x + ')')) === true) c.push(x); is(c.length === 1 && c[0] === A && sp.eqh.match(/\d+/g).every((n) => q.includes(n) || n === '2')); }
    if (k === 'sqnear') { m = M('\\*\\*(mare|mic)\\*\\* pătrat perfect .* decât #\\?'); const n = nq(m[2]), L = Array.from({ length: 40 }, (_, i) => i * i); is(A === (m[1] === 'mare' ? Math.max(...L.filter((x) => x < n)) : Math.min(...L.filter((x) => x > n)))); }
    if (k === 'rback') { m = M('la # dă câtul #(?: și restul #)?|împărțit la #, dă câtul #\\?'); const b = +(m[1] || m[4]), c = +(m[2] || m[5]); is(Math.floor(A / b) === c && A % b === (m[3] === undefined ? b - 1 : +m[3])); }
    if (k === 'qdig') { m = M('împărțirii # : (\\d+)\\?'); is(String(Math.floor(nq(m[1]) / m[2])).length === A); }
    if (k === 'ceil' || k === 'floor') { const L = q.match(/\d+/g).map(Number); is(L.length === 2 && L[0] % L[1] > 0 && A === Math[k](L[0] / L[1])); }
  } else if (sp.t === 'mc') {
    let m;
    if (k === 'digwhere') { m = M('cifra \\*\\*(\\d)\\*\\* în numărul #\\?'); check(only(sp, (o) => dgt(nq(m[2]), ORDQ[o]) === +m[1]), tag + ' ordinul'); }
    if (k === 'read') { m = M('numărul #\\?'); check(only(sp, (o) => readW(o) === nq(m[1])), tag + ' citirea ' + sp.opts.join(' | ')); }
    if (k === 'est') { const v = numOf(sp.eq2), D = sp.opts.map((o) => Math.abs(numOf(o) - v)); check(sp.opts.length === 4 && D.every((d, i) => i === sp.a || d > 4 * D[sp.a]) && sp.eq2.match(/\d+/g).every((n) => nq(q.replace(/[^\d\u00a0 ]/g, '').trim().split(/ +/).find((x) => nq(x) === +n)) === +n), tag + ' estimare ' + q + sp.opts.join(' | ')); }
    if (k === 'first') { const T = sp.eq.replace(/\^\{?(\d+)\}?/g, '^$1').split(' '), pi = T.findIndex((x) => x.includes('^')); let f; if (pi >= 0) f = T[pi]; else { const i = T.findIndex((x) => x === '·' || x === ':'), z = i > 0 ? i : 1; f = T.slice(z - 1, z + 2).join(' '); } check(sp.opts[sp.a].replace(/[{}]/g, '') === f, tag + ' prima operație ' + sp.eq + ' : ' + sp.opts[sp.a]); }
    if (k === 'phrase') { m = /\*\*(suma|diferența|produsul) (numerelor|dintre) (\d+) și (?:(\d+), (?:(înmulțită) cu|(mărit) cu) (\d+)|produsul numerelor (\d+) și (\d+))\*\*/.exec(q); check(m, tag + ' fraza ' + q); if (m) { const s = m[1] === 'suma' ? '+' : m[1] === 'diferența' ? '−' : '·', e = m[8] ? `${m[3]} + (${m[8]} · ${m[9]})` : `(${m[3]} ${s} ${m[4]}) ${m[5] ? '·' : '+'} ${m[7]}`; check(sp.opts.length === 4 && only(sp, (o) => near(numOf(o), numOf(e))), tag + ' fraza ' + q + sp.opts.join(' | ')); } }
    if (k === 'offer') { const L = q.match(/\d+/g).map(Number), d = L[1] / L[0] - L[3] / L[2]; check(L.length === 4 && sp.a === (d < 0 ? 0 : d > 0 ? 1 : 2), tag + ' oferta ' + q); }
  } else if (sp.t === 'order' && k === 'inv') {
    /* fiecare calcul pornește de la rezultatul celui dinainte; ultimul pas scrie rezultatul final */
    const T = sp.tiles.map((t) => ({ t, m: /^(\d+) [+−·:] \d+ = (\d+)$/.exec(t) })), E = T.filter((x) => x.m), last = T[T.length - 1];
    check(E.length >= 2 && !last.m && !E.some((x, i) => i && x.m[1] !== E[i - 1].m[2]) && (last.t.match(/\d+/g) || []).includes(E[E.length - 1].m[2]), tag + ' ordinea pașilor ' + sp.tiles.join(' ; '));
    if (/…/.test(sp.tiles[0])) { const L = q.match(/\d+/g), r = (t) => t.match(/\d+/g).join(), [x, y, z] = L; check(L.length === 3 && T.length === 5 && r(T[0].t) === x + ',' + y && r(T[2].t) === '1,' + y / x && r(T[4].t) === z + ',' + (y / x) * z, tag + ' pașii poveștii ' + q); } else check(q.includes('= ' + E[0].m[1] + ')'), tag + ' pornește de la rezultat ' + q);
  } else if (sp.t === 'match') {
    if (k === 'place') { const n = nq(M('numărul #\\?')[1]); sp.pairs.forEach((p) => { const d = +p[0].slice(-1), v = nq(p[1]); check(/^cifra \d$/.test(p[0]) && String(n).split(String(d)).length === 2 && v === d * 10 ** (String(n).length - 1 - String(n).indexOf(d)), tag + ' valoarea ' + p.join(' : ')); }); }
    if (k === 'words') sp.pairs.forEach((p) => check(readW(p[1]) === nq(p[0]), tag + ' citirea ' + p.join(' : ')));
    if (k === 'round') { const pp = 10 ** ORDQ[M('la (zeci|sute|mii) ')[1]]; sp.pairs.forEach((p) => check(rndTo(nq(p[0]), pp) === nq(p[1].slice(2)), tag + ' rotunjire ' + p.join(' : '))); }
    if (k === 'eqsol') sp.pairs.forEach((p, i) => sp.pairs.forEach((r, j) => check((sat(p[0].replace('x', r[1].slice(4))) === true) === (i === j), tag + ' soluția ' + p[0] + ' ; ' + r[1])));
    if (k === 'qr') sp.pairs.forEach((p) => { const [n, b] = p[0].split(' : ').map(nq), [, c, r] = /^cât (\d+), rest (\d+)$/.exec(p[1]).map(Number); check(n === b * c + r && r < b, tag + ' cât și rest ' + p.join(' = ')); });
  } else if (sp.t === 'multi' && k === 'rests') { const b = nq(M('la #\\?')[1]); sp.opts.forEach((o, i) => check(sp.ans.includes(i) === (+o < b), tag + ' rest ' + o)); }
  else if (sp.t === 'bug' && k === 'eqbug') { const t = sp.lines.slice(1).map((l) => sat(sp.eq.replace('x', '(' + l.slice(4) + ')'))); check(sp.lines[0] === sp.eq && t[sp.bad - 1] === false && t.slice(0, sp.bad - 1).every((x) => x === true), tag + ' greșeala din ecuație ' + sp.lines.join(' ; ')); }
  else if (sp.t === 'order' && k === 'inv') sp.tiles.forEach((t) => { const [l, r] = t.split(' = ').map(numOf); if (/ = /.test(t) && !/x/.test(t)) check(l !== null && near(l, r), tag + ' pasul ' + t); });
}
const TYPES5 = {
  abac(sp, tag) { const n = sp.n, m = /\*\*(.+)\*\*/.exec(sp.q); check(n > 0 && String(n).length === sp.k && sp.k <= 6 && m, tag + ' abac'); const v = sp.kind === 'words' ? readW(m[1]) : sp.kind === 'units' ? m[1].split(/, | și /).reduce((a, t) => a + +t[0] * 10 ** ORDQ[t.slice(2)], 0) : numOf(m[1]); check(v === n, tag + ' abac ' + sp.q + ' ' + n); },
  safe(sp, tag) { const k = sp.code.length, F5 = sp.clues.map(clueOf), L = []; check(F5.every(Boolean) && sp.q.includes(k + ' cifre'), tag + ' indicii ' + sp.clues.join(' ')); if (F5.every(Boolean)) for (let x = 10 ** (k - 1); x < 10 ** k; x++) if (F5.every((f) => f(x))) L.push(x); check(L.length === 1 && String(L[0]) === sp.code, tag + ' seif cu ' + L.length + ' soluții'); },
  hilo(sp, tag) { check(sp.n > sp.lo && sp.n < sp.hi && 2 ** sp.tries > sp.hi - sp.lo - 1 && sp.q.includes('între ' + sp.lo + ' și ' + sp.hi) && sp.q.includes(' ' + sp.tries + ' '), tag + ' numărul ascuns'); },
  pay(sp, tag) { check(sp.notes.includes(1) && sp.sum > 0 && minNotes(sp.sum, sp.notes) <= 18 && G && globalNotes(sp.sum, sp.notes) === minNotes(sp.sum, sp.notes) && (sp.eq2 ? near(numOf(sp.eq2), sp.sum) && sp.eq2.match(/\d+/g).every((n) => sp.q.includes(n) || sp.q.includes('Un ')) : sp.q.includes(' ' + sp.sum + ' ')), tag + ' plata ' + sp.q + sp.sum); },
  share(sp, tag) { const L = sp.q.match(/\d[\d\u00a0]*/g).map(nq); check(sp.n >= sp.box && sp.box > 1 && L[0] === sp.n && L[1] === sp.box && (sp.plain || (sp.n <= 48 && sp.btn)), tag + ' împărțire'); },
  target(sp, tag) { const L = sp.sol.match(/\d+/g).map(Number), C = sp.cards.slice(); check(near(numOf(sp.sol), sp.goal) && L.every((x) => { const i = C.indexOf(x); if (i >= 0) C.splice(i, 1); return i >= 0; }) && !sp.cards.includes(sp.goal) && sp.cards.length <= 4 && reach(sp.cards, sp.goal, sp.ops), tag + ' ținta ' + sp.cards + ' -> ' + sp.goal + ' ' + sp.sol); },
  paren(sp, tag) { const T = sp.toks, ok5 = []; for (let i = 0; i < T.length; i += 2) for (let j = i + 2; j < T.length; j += 2) { const v = natFlat(T.slice(i, j + 1)); if (v !== null && natFlat([...T.slice(0, i), v, ...T.slice(j + 1)]) === sp.goal && j - i < T.length - 1) ok5.push(i + ',' + j); } check(ok5.length > 0 && natFlat(T) !== sp.goal && near(numOf(sp.ans), sp.goal) && sp.ans.replace(/[()]/g, '') === T.join(' ') && sp.q.includes(' ' + sp.goal + '.'), tag + ' paranteze ' + T.join(' ') + ' = ' + sp.goal); },
  cols(sp, tag) { const f = (a, b) => (sp.op === '+' ? a + b : sp.op === '−' ? a - b : a * b), r = f(sp.a, sp.b), L = [sp.a, sp.b, r].map((x) => [...String(x)]), n = sp.hide.length; check(r > 0 && n >= 2 && n <= 5 && sp.hide.every(([i, c]) => c < L[i].length) && (sp.op !== '·' || sp.b < 10), tag + ' coloană'); const V = [sp.a, sp.b, r].map((x, i) => sp.hide.reduce((a, [z, p]) => (z === i ? a - dgt(x, p) * 10 ** p : a), x)), min = L.map((d) => 10 ** (d.length - 1)), W = sp.hide.map(([i, p]) => [i, 10 ** p]); let c = 0; for (let k = 0; k < 10 ** n; k++) { let x = V[0], y = V[1], w = V[2], z = k; for (const [i, q] of W) { const d = z % 10; z = (z - d) / 10; if (i === 0) x += d * q; else if (i === 1) y += d * q; else w += d * q; } if (f(x, y) === w && x >= min[0] && y >= min[1] && w >= min[2]) c++; } check(c === 1, tag + ' coloana are ' + c + ' soluții ' + sp.a + sp.op + sp.b + ' ' + JSON.stringify(sp.hide)); },
  flag(sp, tag) { const v = sp.lo + sp.step * sp.at; check(sp.lab.length === 2 && sp.lab[0] < sp.lab[1] && sp.lab[1] <= sp.k && !sp.lab.includes(sp.at) && sp.at >= 0 && sp.at <= sp.k && sp.k <= 10, tag + ' axă'); if (sp.kind === 'hop') { const [s, n, d] = sp.q.match(/\d+/g).map(Number); check(v === s + (/dreapta/.test(sp.q) ? 1 : -1) * n * d && near(numOf(sp.eq2), v), tag + ' salturi ' + sp.q); } else if (!sp.read) check(sp.q.includes('**' + v + '**'), tag + ' steag ' + sp.q); },
  bulbs(sp, tag) { check(sp.n > 0 && sp.n < 2 ** sp.k && sp.q.includes(' ' + sp.n + '.') && sp.why.includes(sp.n.toString(2)), tag + ' becuri'); },
  table(sp, tag) { const p = sp.rows[0][1] / sp.rows[0][0], hid = (r, c) => sp.hide.some((x) => x[0] === r && x[1] === c); check(sp.rows.every((r) => r.length === 2 && r.every(Number.isInteger) && near(r[1] / r[0], p)) && sp.rows.some((_, i) => !hid(i, 0) && !hid(i, 1)) && sp.rows.every((_, i) => !hid(i, 0) || !hid(i, 1)) && sp.hide.length > 0 && new Set(sp.rows.map((r) => r[0])).size === sp.rows.length, tag + ' tabel'); }
};
const globalNotes = (sum, notes) => PG5.notes(sum, notes).length, PG5 = require('../js/parcurs/gens.js').h5;
/* ---------- clasa a 6-a: divizibilitate, numere prime, ecuații (totul recalculat fără PG.h6) ---------- */
const isPr = (n) => { let c = 0; for (let k = 1; k <= n; k++) if (n % k === 0) c++; return c === 2; }, dvs = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((k) => n % k === 0), gcd6 = (a, b) => { let g = 1; for (let k = 1; k <= Math.min(a, b); k++) if (a % k === 0 && b % k === 0) g = k; return g; }, lcm6 = (a, b) => { let m = Math.max(a, b); const s = m; while (m % a || m % b) m += s; return m; };
const lastD = (t) => { const m = /^(\d+)\^\{(\d+)\}$/.exec(t); let d = 1; for (let k = 0; k < +m[2]; k++) d = d * m[1] % 10; return d; };
const im = (t) => t.replace(/(\d) ?x/g, '$1 · x').replace(/([\dx)]) ?\(/g, '$1 · (');   /* 2(x + 3) = 2 · (x + 3) */
const atX = (t, x) => numOf(im(t).replace(/x/g, '(' + x + ')')), XS = [7, 12, 19, 31];
const idx = (a, b) => XS.every((x) => { const p = atX(a, x), q = atX(b, x); return p !== null && q !== null && near(p, q); });
const eqAt = (e, x) => { const [l, r] = e.split(' = ').map((t) => atX(t, x)); return l !== null && r !== null && near(l, r) && Number.isInteger(l); };
const rootsN = (e, hi = 400) => { const o = []; for (let x = 0; x <= hi; x++) if (eqAt(e, x)) o.push(x); return o; };
const sameEq = (a, b) => { const [p, q] = a.split(' = '), [r, s] = b.split(' = '); return (idx(p, r) && idx(q, s)) || (idx(p, s) && idx(q, r)); };
/* propozițiile despre x, citite din text */
const PHR6 = [[/^cu (\d+) mai mult decât x$/, (n, x) => x + n], [/^cu (\d+) mai puțin decât x$/, (n, x) => x - n], [/^de (\d+) ori mai mult decât x$/, (n, x) => x * n], [/^de (\d+) ori mai puțin decât x$/, (n, x) => x / n], [/^dublul lui x, plus (\d+)$/, (n, x) => 2 * x + n], [/^triplul lui x, minus (\d+)$/, (n, x) => 3 * x - n], [/^dublul sumei dintre x și (\d+)$/, (n, x) => 2 * (x + n)], [/^suma dintre x și (\d+), împărțită la 2$/, (n, x) => (x + n) / 2]];
const phrOk = (t, e) => { const z = PHR6.find((p) => p[0].test(t)); return !!z && XS.every((x) => near(z[1](+z[0].exec(t)[1], x), atX(e, x))); };
/* poveștile și problemele: din text scoatem singuri condiția pentru x */
const TALE = [
  [/L-am înmulțit cu (\d+), am adunat (\d+) și am obținut (\d+)\./, (a, b, c) => (x) => a * x + b === c], [/cumpără (\d+) (?:de )?caiete la fel și un stilou de (\d+) (?:de )?lei\. Plătește (\d+) /, (a, b, c) => (x) => a * x + b === c],
  [/sunt (\d+) (?:de )?elevi\. Fetele sunt cu (\d+) mai multe decât băieții\. Notăm cu x numărul băieților/, (s, d) => (x) => 2 * x + d === s], [/are x lei\. După ce cheltuie (\d+) (?:de )?lei, îi rămân (\d+) /, (a, b) => (x) => x - a === b],
  [/lățimea x și lungimea cu (\d+) mai mare\. Perimetrul lui este (\d+)\./, (d, p) => (x) => 4 * x + 2 * d === p], [/de (\d+) ori vârsta fiului\. Împreună au (\d+) .*Fiul are x ani/, (a, s) => (x) => (a + 1) * x === s], [/trei numere naturale consecutive este (\d+)\. Cel mai mic este x/, (s) => (x) => 3 * x + 3 === s],
  [/^Un număr înmulțit cu (\d+), apoi mărit cu (\d+), dă (\d+)\. Care este numărul/, (a, b, c) => (x) => a * x + b === c], [/^(?!.*Notăm).*sunt (\d+) (?:de )?elevi\. (?:Fetele sunt cu|Băieții sunt cu) (\d+) mai mul/, (s, d) => (x) => 2 * x + d === s],
  [/a cumpărat (\d+) (?:de )?creioane, iar un coleg (\d+) .* cu (\d+) (?:de )?lei mai puțin/, (a, b, c) => (x) => a * x - b * x === c], [/a cumpărat (\d+) (?:de )?cărți .* bancnotă de (\d+) (?:de )?lei și a primit rest (?:de )?(\d+|un) (?:de )?le/, (a, s, r) => (x) => s - a * x === r],
  [/de (\d+) ori vârsta fiicei\. Împreună au (\d+) /, (a, s) => (x) => a * x + x === s], [/de (\d+) ori vârsta fiicei\. Mama este cu (\d+) /, (a, d) => (x) => a * x - x === d], [/predecesorul și succesorul lui este (\d+)\./, (s) => (x) => x + x - 1 + x + 1 === s],
  [/^Suma a două numere consecutive este (\d+)\. Care este numărul mai mic/, (s) => (x) => 2 * x + 1 === s], [/^Suma a două numere pare consecutive este (\d+)\. Care este numărul mai mic/, (s) => (x) => x % 2 === 0 && 2 * x + 2 === s],
  [/lungimea cu (\d+) cm mai mare decât lățimea și perimetrul de (\d+) cm/, (d, p) => (x) => 2 * (x + x + d) === p], [/au coborât (\d+) și au urcat (\d+)\. Acum sunt (\d+) /, (a, b, c) => (x) => x - a + b === c]
];
const taleOf = (q, tag) => { const z = TALE.filter((t) => t[0].test(q)); check(z.length === 1, tag + ' povestea nerecunoscută: ' + q); if (z.length !== 1) return []; const f = z[0][1](...z[0][0].exec(q).slice(1).map((v) => (v === 'un' ? 1 : +v))), o = []; for (let x = 0; x <= 600; x++) if (f(x)) o.push(x); return o; };
const PAR = { 'par': 2, 'impar': 3 };
stmt6 = (t) => {
  let m;
  if ((m = /^\((.+)\) ⋮ (\d+)$/.exec(t)) || (m = /^([\d\u00a0]+(?: · \d+)?) ⋮ ([\d\u00a0]+)$/.exec(t))) return numOf(m[1].replace(/\u00a0/g, '')) % nq(m[2]) === 0;
  if ((m = /^(\d+)\s∣\s(\d+)$/.exec(t))) return +m[1] === 0 ? +m[2] === 0 : m[2] % m[1] === 0;
  if ((m = /^(\d+) este număr (prim|compus)$/.exec(t))) return m[2] === 'prim' ? isPr(+m[1]) : dvs(+m[1]).length > 2;
  if (t === '1 nu este nici prim, nici compus') return true;
  if ((m = /^\((\d+),\s(\d+)\) = (\d+)$/.exec(t))) return gcd6(+m[1], +m[2]) === +m[3]; if ((m = /^\[(\d+),\s(\d+)\] = (\d+)$/.exec(t))) return lcm6(+m[1], +m[2]) === +m[3];
  if ((m = /^(im)?par ([+−·]) (im)?par = (im)?par$/.exec(t))) { let all = true; for (let a = m[1] ? 21 : 20; a < 32; a += 2) for (let b = m[3] ? 1 : 2; b < 12; b += 2) { const v = m[2] === '+' ? a + b : m[2] === '−' ? a - b : a * b; if ((v % 2 === 1) !== !!m[4]) all = false; } return all; }
};
Object.assign(MAZE, { mult: (t, r) => nq(t) % r.v === 0, mulq: (t, r) => nq(t) % r.v === 0, dv: (t, r) => r.v % nq(t) === 0, mulx: (t, r) => numOf(t) % r.v === 0, prime: (t) => isPr(nq(t)), ld: (t, r) => lastD(t) === r.v, cop: (t) => { const [a, b] = t.split(' și ').map(Number); return gcd6(a, b) === 1; }, psq: (t) => Number.isInteger(Math.sqrt(numOf(t))), root: (t, r) => { const L = rootsN(t); return L.length === 1 && L[0] === r.v; } });
const BYS = (m, by) => { const o = []; for (let d = 0; d < 10; d++) { const s = m.replace('▢', d); if (s[0] !== '0' && by.every((b) => s % b === 0)) o.push(d); } return o; };
function check6(sp, tag) {
  const k = sp.kind, q = sp.q, A = sp.a && sp.a.n, N = (q.match(/\d[\d\u00a0]*/g) || []).map(nq), is = (v, t) => check(v, tag + ' ' + (t || k) + ' ' + q + ' ' + (sp.eq || '')), ds = (n) => [...String(n)].reduce((a, c) => a + +c, 0), mc = (f) => is(sp.opts.length >= 2 && sp.opts.every((o, i) => f(o) === (i === sp.a)), k + ' ' + (sp.opts || []).join(' | '));
  const facQ = (t) => numOf(/ = ([^,]+?)(?:\.| și b)/.exec(t)[1]);
  if (sp.t === 'num') {
    if (k === 'sumodd') { let s = 0; for (let i = 0; i < N[0]; i++) s += 2 * i + 1; is(s === A); }
    if (k === 'mulcount') { let c = 0; for (let x = 1; x <= N[1]; x++) if (x % N[0] === 0) c++; is(c === A); }
    if (k === 'divmiss') is(sp.eq.replace('▢', A) === dvs(N[0]).join(' ; ')); if (k === 'divcount') is(dvs(N[0]).length === A);
    if (k === 'dsum') is(dvs(N[0]).slice(0, -1).reduce((a, x) => a + x, 0) === A);
    if (k === 'nextmul') { const [v, n] = N; let x = n; const s = /mai mare decât/.test(q) ? 1 : -1; do x += s; while (x % v); is(x === A && /mic multiplu/.test(q) === (s === 1)); }
    if (k === 'remsum') is(N[1] === N[3] && N[0] < N[1] && N[2] < N[1] && (N[0] + N[2]) % N[1] === A); if (k === 'restq') is(N[0] % N[1] === A && A > 0); if (k === 'addmin') is((N[0] + A) % N[1] === 0 && A > 0 && A < N[1]);
    if (k === 'cards') { const D = N.slice(0, -1), L = arrange(D.map(String), D.length).filter((x) => x[0] !== '0').map((x) => +x.join('')).filter((x) => x % N[N.length - 1] === 0); is(A === (/mai mare/.test(q) ? Math.max(...L) : Math.min(...L)) && new Set(D).size === D.length); }
    if (k === 'nextprime') { let x = N[0] + 1; while (!isPr(x)) x++; is(x === A); } if (k === 'consec') is(A * (A + 1) === N[0]);
    if (k === 'least') { const n = facQ(q); let x = 1; while (!Number.isInteger(Math.sqrt(n * x))) x++; is(x === A); }
    if (k === 'gcd') is(N[0] === N[2] && N[1] === N[3] && gcd6(N[0], N[1]) === A); if (k === 'lcm') is(N[0] === N[2] && N[1] === N[3] && lcm6(N[0], N[1]) === A);
    if (k === 'gcd3' || k === 'lcm3') { const g = k === 'gcd3' ? gcd6 : lcm6; is(N.length === 6 && N.slice(0, 3).join() === N.slice(3).join() && new Set(N.slice(0, 3)).size === 3 && g(g(N[0], N[1]), N[2]) === A && /d\.c\./.test(q) === (k === 'gcd3')); }
    if (k === 'gcdf' || k === 'lcmf') { const m = /a = (.+) și b = ([^a-z]+)\. Cât/.exec(q); let [x, y] = [numOf(m[1]), numOf(m[2])]; const p = x * y; while (y) [x, y] = [y, x % y]; is((k === 'gcdf' ? x : p / x) === A && /d\.c\./.test(q) === (k === 'gcdf')); }
    if (k === 'glprod') { is(N[0] / N[1] === A); let any = false; const [g, m] = [Math.min(N[1], A), Math.max(N[1], A)]; for (let x = g; x <= m; x += g) if (N[0] % x === 0 && gcd6(x, N[0] / x) === g && lcm6(x, N[0] / x) === m) any = true; is(any, 'nu există astfel de numere'); }
    if (k === 'wlcm') is(N.length === 2 && lcm6(N[0], N[1]) === A && /Peste câte/.test(q)); if (k === 'wgcd') is(N.length === 2 && gcd6(N[0], N[1]) === A && /cât mai/.test(q));
    if (k === 'remone') { let x = N[0] + 1; while (x % N[2] !== N[0] || x % N[3] !== N[0]) x++; is(x === A && N[0] === N[1]); } if (k === 'gears') { let t = 1; while (N[0] * t % N[1]) t++; is(t === A); } if (k === 'packhow') is(N[1] / gcd6(N[0], N[1]) === A);
    if (k === 'val') is(near(atX(sp.eq, N[0]), A)); if (k === 'like') is(idx(...sp.eq.replace('▢', A).split(' = '))); if (k === 'eqx') { const L = rootsN(sp.eq); is(L.length === 1 && L[0] === A); }
    if (k === 'prob') { const L = taleOf(q, tag), E = rootsN(sp.eqn, 600); is(L.length === 1 && L[0] === A && E.length === 1 && E[0] === A && sp.why.includes(sp.eqn)); }
  } else if (sp.t === 'mc' || sp.t === 'mach') {
    if (k === 'dvtrue') { const m = /„(\d+) este (divizor|multiplu) al lui (\d+)”/.exec(q), [d, n] = m[2] === 'divizor' ? [m[1], m[3]] : [m[3], m[1]]; mc((o) => [d + ' ∣ ' + n, n + ' ⋮ ' + d].includes(o.replace(/\u00a0/g, ' '))); }
    if (k === 'dvof') mc((o) => numOf(o) % N[0] === 0); if (k === 'rows') mc((o) => (N[0] % N[1] ? o === 'Nu, rămân ' + N[0] % N[1] : o === 'Da, exact')); if (k === 'onlyprime') mc((o) => isPr(+o) === /prim/.test(q));
    if (k === 'facmc') mc((o) => numOf(o) === sp.n && o.split(' · ').every((t) => isPr(+t.split('^')[0]))); if (k === 'which') is((sp.a === 0) === /cât mai/.test(q) && (sp.a === 1) === /din nou|iar deodată/.test(q));
    if (k === 'mach') { mc((o) => Array.from({ length: sp.hi + 1 }, (_, x) => x).every((x) => near(atX(o, x), atX(sp.f, x)))); for (let x = 0; x <= sp.hi; x++) is(Number.isInteger(atX(sp.f, x)) && atX(sp.f, x) >= 0, 'mașina la ' + x); }
    if (k === 'geo') { const n = N[0], f = /pătrat cu latura x \+/.test(q) ? (x) => 4 * (x + n) : /pătrat/.test(q) ? (x) => 4 * x : /toate laturile/.test(q) ? (x) => 3 * x : /dreptunghi/.test(q) ? (x) => 2 * x + 2 * n : (x) => 2 * x + n; mc((o) => XS.every((x) => near(atX(o, x), f(x)))); }
    if (k === 'nosol') mc((o) => rootsN(o).length === 0); if (k === 'story') { const L = taleOf(q, tag); mc((o) => { const E = rootsN(o, 600); return E.length === 1 && E[0] === L[0]; }); is(L.length === 1); }
  } else if (sp.t === 'match') {
    const P = sp.pairs, two = (t) => t.split(' și ').map(Number);
    if (k === 'names') { const m = /(\d+) ([−:]) (\d+) = (\d+)/.exec(q), W = m[2] === '−' ? ['descăzut', 'scăzător', 'diferență'] : ['deîmpărțit', 'împărțitor', 'cât']; is(P.length === 3 && P.every((p) => W[m.slice(1).filter((_, i) => i !== 1).indexOf(p[0])] === p[1]) && numOf(`${m[1]} ${m[2]} ${m[3]}`) === +m[4]); }
    if (k === 'gcdm') P.forEach((p) => is(gcd6(...two(p[0])) === +p[1], p.join())); if (k === 'lcmm') P.forEach((p) => is(lcm6(...two(p[0])) === +p[1], p.join()));
    if (k === 'idx') P.forEach((p, i) => P.forEach((r, j) => is(idx(p[0], r[1]) === (i === j), p[0] + ' ; ' + r[1]))); if (k === 'phrase') P.forEach((p, i) => P.forEach((r, j) => is(phrOk(p[0], r[1]) === (i === j), p[0] + ' ; ' + r[1])));
    if (k === 'eqxm') P.forEach((p, i) => P.forEach((r, j) => is(eqAt(p[0], +r[1].slice(4)) === (i === j), p[0] + ' ; ' + r[1])));
    if (k === 'storym') P.forEach((p) => { const m = /^(?:un număr (mărit|micșorat) (cu (\d+)|de (\d+) ori)|dublul unui număr, plus (\d+),) este (\d+)$/.exec(p[0]); is(m, p[0]); if (m) { const n = +(m[3] || m[4] || m[5]), f = m[5] ? (x) => 2 * x + n : m[3] ? (m[1] === 'mărit' ? (x) => x + n : (x) => x - n) : m[1] === 'mărit' ? (x) => x * n : (x) => x / n; const [l, r] = p[1].split(' = '); is(+r === +m[6] && XS.every((x) => near(f(x), atX(l, x))), p.join()); } });
  } else if (sp.t === 'multi') {
    const each = (f) => sp.opts.forEach((o, i) => is(sp.ans.includes(i) === f(o), k + ' ' + o));
    if (k === 'proper') each((o) => o !== '1' && +o !== N[0] && N[0] % o === 0); if (k === 'crit') { each((o) => N[0] % o === 0); is(sp.opts.length === 5); } if (k === 'facdiv') { const n = facQ(q); each((o) => n % numOf(o) === 0); } if (k === 'cdiv') each((o) => N[0] % o === 0 && N[1] % o === 0); if (k === 'cmul') each((o) => o % N[0] === 0 && o % N[1] === 0);
  } else if (sp.t === 'bins') {
    const own = { powrule: (t) => (/^\(/.test(t) ? 2 : / · /.test(t) ? 0 : 1), dmbin: (t) => (N[0] % t === 0 ? 0 : t % N[0] === 0 ? 1 : 2), b25: (t) => (nq(t) % 10 === 0 ? 2 : nq(t) % 5 === 0 ? 1 : nq(t) % 2 === 0 ? 0 : -1), b39: (t) => (nq(t) % 9 === 0 ? 2 : nq(t) % 3 === 0 ? 1 : 0), primes: (t) => (isPr(+t) ? 0 : +t > 1 ? 1 : 2), cdbin: (t) => { const [a, b] = [sp.a % t === 0, sp.b % t === 0]; return a && b ? 1 : a ? 0 : b ? 2 : -1; } }[k];
    is(own, 'cutie necunoscută'); if (own) sp.items.forEach((i) => is(own(i.t) === i.b, 'cutia ' + i.t)); if (k === 'cdbin') is(sp.bins[0].l.endsWith(' ' + sp.a) && sp.bins[2].l.endsWith(' ' + sp.b));
  } else if (sp.t === 'order' && k === 'eqo') { const R = rootsN(sp.tiles[0]); is(R.length === 1 && sp.tiles[sp.tiles.length - 1] === 'x = ' + R[0] && sp.tiles.every((t) => eqAt(t, R[0])), sp.tiles.join(' ; ')); /* ordinea: de la „calcul” la rezultatul lui, iar x rămâne tot mai singur */ const w = (t) => t.split(' = ')[0].length * 10 + (/[:·+−]/.test(t.split(' = ')[1]) ? 1 : 0); is(sp.tiles.every((t, i) => !i || w(sp.tiles[i - 1]) > w(t)), 'ordinea ' + sp.tiles.join(' ; ')); }
  else if (sp.t === 'bug' && k === 'eqb6') { const R = rootsN(sp.lines[0]); is(R.length === 1 && sp.lines.slice(0, sp.bad).every((t) => eqAt(t, R[0])) && !eqAt(sp.lines[sp.bad], R[0]), sp.lines.join(' ; ')); }
  if (sp.rule && /^(mult|dv|mulx|mulq|ld|root)$/.test(sp.rule.k)) is(N.includes(sp.rule.v), 'regula din text'); if (sp.rule && sp.rule.k === 'prime') is(/prime/.test(q) && !/prime între/.test(q));
}
const TYPES6 = {
  sieve(sp, tag) { const L = []; for (let n = sp.lo; n <= sp.hi; n++) if (MAZE[sp.rule.k](String(n), sp.rule)) L.push(n); check(L.length >= 2 && L.length < sp.hi - sp.lo && sp.hi - sp.lo < 40 && sp.hi < 130, tag + ' ciur ' + L); const m = sp.rule.k === 'mult' ? null : /sunt ([\d, ]+)\./.exec(sp.why); if (m) check(m[1] === L.join(', '), tag + ' lista din explicație ' + m[1] + ' / ' + L); if (sp.rule.v && sp.rule.k === 'dv') check(sp.hi >= sp.rule.v && sp.lo === 1, tag + ' ciur capete'); },
  tree(sp, tag) { check(sp.n > 9 && sp.n <= 300 && !isPr(sp.n) && sp.q.includes(' ' + sp.n + ','), tag + ' copac'); const f = / = ([^=]+)\.$/.exec(sp.why); check(f && numOf(f[1]) === sp.n && f[1].split(' · ').every((t) => isPr(+t.split('^')[0])), tag + ' copac descompunere'); },
  frogs(sp, tag) { const m = lcm6(sp.a, sp.b); check(sp.a !== sp.b && sp.max >= m && sp.max < 2 * m && m / sp.a <= 12 && m / sp.b <= 12 && sp.max >= m && sp.q.includes(' din ' + sp.a + ' în ' + sp.a) && sp.q.includes(' din ' + sp.b + ' în ' + sp.b) && sp.why.endsWith('= ' + m + '.'), tag + ' broaște ' + sp.a + ' ' + sp.b); },
  gifts(sp, tag) { const g = gcd6(sp.a, sp.b), N = sp.q.match(/\d+/g).map(Number); check(g > 1 && g <= 15 && N[0] === sp.a && N[1] === sp.b && sp.why.includes(') = ' + g + '.'), tag + ' pachete ' + sp.a + ' ' + sp.b); },
  rect(sp, tag) { const P = dvs(sp.n).filter((d) => d * d <= sp.n); check(sp.n <= 60 && P.length > 1 && sp.q.includes(' ' + sp.n + ' ') && sp.why.includes(P.map((a) => a + ' · ' + sp.n / a).join(', ')), tag + ' dreptunghiuri'); },
  dig(sp, tag) { const L = BYS(sp.mask, sp.by), Q = sp.q.match(/\d+/g).map(Number); check(/^\d*▢\d*$/.test(sp.mask) && L.length > 0 && L.length < 10 && sp.by.join() === Q.join() && (sp.why.match(/\d+/g) || []).slice(-1)[0] !== undefined, tag + ' cifra ' + sp.mask); check(PG6.digs(sp.mask, sp.by).join() === L.join() && (L.length > 1 ? sp.why.includes(L.join(', ')) : new RegExp('(cifra |: )' + L[0] + '\\b').test(sp.why)), tag + ' cifrele ' + sp.mask + ' ' + sp.by + ' ' + L + ' ' + sp.why); },
  bal(sp, tag) { const [a, b] = sp.l, [c, d] = sp.r; check(a * sp.x + b === c * sp.x + d && a !== c && a <= 5 && c <= 5 && sp.why.includes('x = ' + sp.x + '.'), tag + ' balanța nu are soluția'); const seen = {}, go = (s) => { const [p, q, r, t] = s; if ((p === 1 && !q && !r) || (r === 1 && !t && !p)) return true; if (seen[s]) return false; seen[s] = 1; return sp.ops.some((o) => { const v = +o.slice(1), z = o === '−x' ? [p - 1, q, r - 1, t] : o[0] === '−' ? [p, q - v, r, t - v] : [p / v, q / v, r / v, t / v]; return z.every((x) => x >= 0 && Number.isInteger(x)) && go(z); }); }; check(go([a, b, c, d]) && new Set(sp.ops).size === sp.ops.length, tag + ' balanța nu se poate rezolva cu ' + sp.ops); },
  build(sp, tag) { const T = sp.tiles.slice(), fits = arrangeFits(T, sp.ans); check(fits, tag + ' construcția ' + sp.ans + ' din ' + T.join(' ')); if (sp.kind === 'phrase') check(phrOk(/\*\*(.+)\*\*/.exec(sp.q)[1], sp.ans), tag + ' fraza ' + sp.q); else { const L = taleOf(sp.q, tag), E = rootsN(sp.ans, 600); check(L.length === 1 && E.length === 1 && L[0] === E[0], tag + ' povestea ' + sp.q + ' ' + sp.ans); } check(PG6.same(sp.ans, sp.ans) === true && PG6.same(sp.ans + ' + 1', sp.ans) === false, tag + ' comparația'); },
  cyc(sp, tag) { const v = lastD(sp.b + '^{' + sp.e + '}'); check(sp.q.includes(sp.b + '^{' + sp.e + '}') && sp.why.endsWith('ultima cifră este ' + v + '.'), tag + ' roata ' + sp.b + ' ' + sp.e); },
  mach() { /* verificat în check6 */ }
};
const PG6 = require('../js/parcurs/gens.js').h6;
/* ---------- clasa a 10-a: radicali de ordin n, puteri, logaritmi (recalculate fără PG.h10) ---------- */
const fxT = (f) => '(' + (f.n < 0 ? '−' : '') + (f.d === 1 ? Math.abs(f.n) : '{' + Math.abs(f.n) + '/' + f.d + '}') + ')', exT = (f) => (f.n < 0 ? '−' : '') + Math.abs(f.n) + (f.d === 1 ? '' : '/' + f.d);
const boxed = (eq, f) => eq.replace(/▢(?=[⁰¹²³⁴⁵⁶⁷⁸⁹]*√)/g, '▢ · ').replace(/\^\{▢\}/g, '^{' + exT(f) + '}').replace(/▢/g, fxT(f)), atXX = (eq, f) => eq.replace(/log_x /g, 'log_{' + exT(f) + '} ').replace(/x/g, fxT(f));
const trueEq = (s) => { const p = s.split(' = ').map(numOf); return p.length === 2 && p[0] !== null && p[1] !== null && near(p[0], p[1]); };
function check10(sp, tag) {
  const k = sp.kind || '', q = sp.q, N = (q.match(/\d+(?:,\d+)?/g) || []).map((x) => +x.replace(',', '.')), A = sp.a && sp.a.d ? sp.a.n / sp.a.d : null, is = (v, t) => check(v, tag + ' ' + (t || k) + ' ' + q + ' ' + (sp.eq || ''));
  if (sp.t === 'num' && /^z/.test(k) && !sp.eq2 && !/^(zdig|zlip|zbox|zx|zord|ztog|zder)$/.test(k)) is(false, 'regulă lipsă');
  if (sp.t === 'num' && /log_|lg |ln |√|\^/.test(sp.eq || '') && !/▢|x|…/.test(sp.eq)) { const v = numOf(sp.eq); is(v !== null && near(v, A), 'valoarea ' + v); }
  if (sp.t === 'mc' && sp.opts.some((o) => /log_|lg |\^/.test(o)) && /^z[A-Z]|^r10\./.test(tag)) { const f = sp.opts.map(numOf); if (f.every((v) => v !== null)) is(f.filter((v) => near(v, f[sp.a])).length === 1, 'opțiuni egale ' + sp.opts.join(' | ')); }
  const mc = (f) => is(sp.opts.length >= 3 && only(sp, f), k + ' ' + sp.opts.join(' | '));
  if (sp.t === 'order' && /ordinea anilor/.test(q)) { const T = sp.tiles.map((t) => t.split(' = ')); is(T.every((t, i) => near(numOf(t[0]), numOf(t[1])) && numOf(t[0].split(' · ')[0]) === (i ? numOf(T[i - 1][1]) : N[0]) && near(numOf(t[0].split(' · ')[1]), 1 + N[1] / 100)), 'ordinea anilor'); }
  if (k === 'zpatt') { mc((o) => /…$/.test(o)); const d = /,(\d+)…$/.exec(sp.opts[sp.a])[1]; let i = 0, ok10 = true; for (let r = 1; i < d.length; r++) { if (d[i] !== d[0]) ok10 = false; for (let j = 1; j <= r; j++) if (d[i + j] !== d[1]) ok10 = false; i += r + 1; } is(ok10 && d[0] !== d[1], 'modelul'); }
  if (k === 'zdig') { let r = sp.f[0] % sp.f[1], d = 0; for (let i = 0; i < sp.f[2]; i++) { r *= 10; d = Math.floor(r / sp.f[1]); r %= sp.f[1]; } is(d === A && q.includes('**' + sp.f[2] + '-a**') && q.includes('{' + sp.f[0] + '/' + sp.f[1] + '}')); }
  if (k === 'zlip') { const p = 10 ** sp.k, v = Math.sqrt(sp.n); is(near(A, (Math.floor(v * p) + (sp.up ? 1 : 0)) / p) && q.includes(sp.up ? '**adaos**' : '**lipsă**') && q.includes('√' + sp.n + ' = ' + (Math.floor(v * 1e5) / 1e5).toFixed(5).replace('.', ',') + '…') && q.includes('cu ' + sp.k + ' zecimal') === (sp.k > 1) || (sp.k === 1 && q.includes('cu 1 zecimală'))); }
  if (k === 'zapx') { const m = /Folosim (\S+) ≈ (\S+) și (\S+) ≈ (\S+)\. Cât este aproximativ (.+)\?$/.exec(q), pi = (t) => numOf(t.replace('π', String(Math.PI.toFixed(9)).replace('.', ','))); is(m && Math.abs(pi(m[1]) - numOf(m[2])) <= 0.005 && Math.abs(pi(m[3]) - numOf(m[4])) <= 0.005 && Math.abs(pi(m[5]) - A) < 0.03); }
  if (k === 'znear') { const v = numOf(sp.of), D = sp.opts.map((o) => Math.abs(numOf(o) - v)); is(q.includes(sp.of) && D.every((d, i) => i === sp.a || d > D[sp.a] + 0.05)); }
  if (k === 'zmake') { is(q.includes(sp.of)); mc((o) => ratT('(' + sp.of + ') ' + sp.op + ' (' + o + ')')); }
  if (k === 'zamp') { is(q.includes('/' + sp.den + '}')); mc((o) => ratT(sp.den + ' · ' + o)); }
  if (k === 'zmixa') { const m = /raportul (\d+) : (\d+) .* (\d+) (?:de )?kg/.exec(q); is(m && near(m[3] * m[1] / (+m[1] + +m[2]), A)); } if (k === 'zmixb') { const m = /raportul (\d+) : (\d+)\. Sunt (\d+) kg/.exec(q); is(m && near(m[3] / m[1] * (+m[1] + +m[2]), A)); }
  if (k === 'zshare') { const L = N.slice(1), s = L.reduce((a, x) => a + x, 0); is(L.length === 3 && near(N[0] / s * (/mare\?/.test(q) ? Math.max(...L) : Math.min(...L)), A)); }
  if (k === 'ztog') is(N.length === 2 && near((/câte ore/.test(q) ? 1 : 60) / (1 / N[0] + 1 / N[1]), A)); if (k === 'zder') { const m = /= \{(\d+)\/(\d+)\}\. Cât este (.+)\?$/.exec(q); is(m && near(numOf(m[3].replace(/x/g, 3 * m[1]).replace(/y/g, 3 * m[2])), A)); }
  if (k === 'zpct') is(near(N[1] / N[0] * 100, A)); if (k === 'zsalt') is(near(N[0] * N[1] / (N[0] + N[2]), A)); if (k === 'zcuts') is(near(100 - (100 - N[0]) * (100 - N[1]) / 100, A));
  if (k === 'zint') is(near(N[0] * (1 + (/pierde/.test(q) ? -1 : 1) * N[1] / 100) ** N[2], A)); if (k === 'zform') { is(q.includes(' ' + sp.b + ' ') && q.includes(' ' + Math.abs(sp.p) + '%') && q.includes(' ' + sp.n + ' ani') && /pierde/.test(q) === sp.p < 0); mc((o) => near(numOf(o), sp.b * (1 + sp.p / 100) ** sp.n)); }
  if (k === 'zbet') { is(q.replace(/\u00a0/g, '').includes(sp.of)); mc((o) => { const [a, b] = o.match(/−?\d+/g).map(numOf), v = numOf(sp.of); return b === a + 1 && v > a + 1e-9 && v < b - 1e-9; }); }
  if (k === 'zbox') is(trueEq(boxed(sp.eq, sp.a)), 'caseta'); if (k === 'zx') is(trueEq(atXX(sp.eq, sp.a)), 'ecuația');
  if (k === 'zord') is(near(numOf(/radical: (.+)\. Ce/.exec(q)[1]), sp.of[2] ** (1 / A)) && Number.isInteger(A));
  if (k === 'ztel') { const L = [...sp.eq.matchAll(/\{1\/√(\d+) \+ √(\d+)\}/g)].map((m) => [+m[1], +m[2]]); let s = 0; for (let n = L[0][1]; n < L[L.length - 1][0]; n++) s += 1 / (Math.sqrt(n + 1) + Math.sqrt(n)); is(near(s, A) && L.every((z) => z[0] === z[1] + 1) && (/…/.test(sp.eq) ? L[1][1] === L[0][0] : L.every((z, i) => !i || z[1] === L[i - 1][0]))); }
  if (k === 'zlogm') { const P = sp.pairs.map((p) => { const a = /^(\d+)\^\{(−?\d+)\} = (.+)$/.exec(p[0]), b = /^(?:lg|log_(\d+)) (.+) = (−?\d+)$/.exec(p[1]); return a && b && [a[1], a[2], a[3], b[1] || '10', b[3], b[2]]; }); is(P.every((z, i) => z && P.every((w, j) => (z[0] === w[3] && z[1] === w[4] && z[2] === w[5]) === (i === j))) && sp.pairs.every((p) => trueEq(p[0]) && trueEq(p[1]))); }
  if (k === 'zdom') is(q.includes('(' + sp.of + ')') && GRID.every((x) => { const v = numOf(sp.of.replace(/(\d)x/g, '$1 · x').replace(/x/g, '(' + x + ')')); return v !== null && v > 1e-9 === (sat(sp.cond, PM.parseAnswer(x).f) === true); }));
  if (k === 'zquake') { const M = N.slice(); is(/altul a avut|Altul a avut/.test(q) ? 10 ** (A - M[0]) === nq(/unde de ([\d\u00a0]+) de ori/.exec(q)[1]) : A === 10 ** (M[1] - M[2]) && M[0] === 10); }
  if (k === 'zval') mc((o) => near(numOf(o), numOf(sp.val))); if (k === 'zval' && !/schimb|Cum scriem/.test(q)) is(q.includes(sp.val)); if (k === 'zval' && /Cum scriem/.test(q)) is(q.includes(sp.val));
  if (k === 'zab') { is(q.includes(sp.of + '?')); mc((o) => near(numOf(o.replace(/(\d)([ab])/g, '$1 · $2').replace(/a/g, '(lg 2)').replace(/b/g, '(lg 3)')), numOf(sp.of))); }
  if (k === 'zbase') { const [x, y] = sp.e.map((t) => numOf(expT(t))); is(q.includes('a^{' + sp.e[0] + '} > a^{' + sp.e[1] + '}') && !near(x, y) && sp.a === (x > y ? 0 : 1)); }
  if (k === 'zineq') { const T = sp.lines.map((l) => sat(l)); is(T.slice(0, sp.bad).every((x) => x === true) && T[sp.bad] === false && T.every((x) => x !== null)); }
}
const WH = { root: (w) => (w[0] === '2' ? '' : [...w[0]].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')) + '√' + w[1] + ' = ' + w[2], pow: (w) => w[0] + '^{' + w[1] + '} = ' + w[2], log: (w) => 'log_{' + w[0] + '} ' + w[1] + ' = ' + w[2] };
const TYPES10 = {
  domino(sp, tag) { const D = sp.dom, V = D.map((p) => p.map(numOf)), L = [V[0] && V[0][0]].concat(V.map((v) => v[1])); check(D.length >= 4 && D.length <= 5 && V.flat().every((v) => v !== null) && V.every((v, i) => !i || near(V[i - 1][1], v[0])) && L.every((v, i) => L.every((w, j) => i === j || Math.abs(v - w) > 1e-6)) && new Set(D.flat()).size === 2 * D.length, tag + ' domino ' + D.map((p) => p.join(' | ')).join(' ; ')); },
  duel(sp, tag) { check(sp.rounds.length === 5 && sp.rounds.every((r) => { const a = numOf(r.a), b = numOf(r.b); return a !== null && b !== null && Math.abs(a - b) > 1e-6 && r.w === (a > b ? 0 : 1); }), tag + ' duel ' + sp.rounds.map((r) => r.a + ' ? ' + r.b + ' ' + r.w).join(' ; ')); },
  wheels(sp, tag) { let c = 0; const [a, b, d] = sp.w; a.forEach((x) => b.forEach((y) => d.forEach((z) => { if (trueEq(WH[sp.form]([x, y, z]))) c++; }))); check(sp.w.every((L) => L.length === 4 && new Set(L).size === 4) && c >= 1 && c <= 20 && trueEq(sp.ans), tag + ' roți ' + c + ' ' + sp.ans); },
  mix(sp, tag) { const m = /Facem (\d+) (?:de )?kg de amestec: (\S+) și (\S+) în raportul \*\*(\d+) : (\d+)\*\*/.exec(sp.q); check(m && +m[1] === sp.total && +m[4] === sp.a && +m[5] === sp.b && sp.total % (sp.a + sp.b) === 0 && m[2] === sp.names[0] && m[3] === sp.names[1] && sp.total <= 200, tag + ' amestec ' + sp.q); },
  bank(sp, tag) { let v = sp.base, n = 0; while (v <= sp.goal && n < 20) { v = v * (100 + sp.p) / 100; n++; } check(n === sp.n && n < sp.max && sp.q.includes(' ' + sp.p + '%') && sp.q.includes('peste ' + sp.goal + ' ') && sp.q.includes(' ' + sp.base + ' '), tag + ' bancă ' + n + ' ' + sp.q); const L = /sunt: (.+?)\. Prima/.exec(sp.why)[1].split('; ').map(numOf); check(L.every((x, i) => Math.abs(x - sp.base * (1 + sp.p / 100) ** i) < 0.0051) && L.length === n + 1, tag + ' sumele din explicație'); },
  cube(sp, tag) { check(sp.s ** 3 <= sp.v && (sp.s + 1) ** 3 > sp.v && sp.s < sp.max && sp.q.includes(String(sp.v)) && (/volumul/.test(sp.q) ? sp.s ** 3 === sp.v : sp.s ** 3 < sp.v), tag + ' cub ' + sp.v); },
  curve(sp, tag) { check(near(sp.b ** (sp.at / sp.k), numOf(sp.v)) && sp.lo <= sp.at && sp.at <= sp.hi && sp.eq === sp.b + '^x = ' + sp.v && sp.q.includes('lui ' + sp.b + '^x.'), tag + ' curbă ' + sp.q); },
  grow(sp, tag) { const w = { 'se dublează': 2, 'se triplează': 3, 'crește de 4 ori': 4, 'crește de 5 ori': 5 }, m = Object.keys(w).filter((t) => sp.q.includes(t)); check(m.length === 1 && w[m[0]] === sp.b && sp.b ** sp.n === sp.goal && sp.n < sp.max + 1 && sp.q.includes('**' + sp.goal + '**'), tag + ' colonia ' + sp.q); }
};
/* ---------- clasa a 11-a: șiruri, progresii, limite (recalculate fără PG.h11) ---------- */
/* transformă o formulă cu n, x sau termeni (x_n, y_n) într-o funcție; null dacă textul nu este o formulă */
const FNC = new Map();
function fnOf(text) {
  if (FNC.has(text)) return FNC.get(text);
  let s = String(text).replace(/[\s\u00a0]+/g, '').replace(/−/g, '-'), i = 0, f = null;
  const cut = (o, c) => { let d = 0, j = i, sl = -1; do { if (s[j] === o) d++; if (s[j] === c) d--; if (s[j] === '/' && d === 1 && sl < 0) sl = j; j++; } while (d > 0 && j < s.length); if (d) throw 0; const r = [i + 1, sl, j - 1]; i = j; return r; };
  const part = (a, b) => { const g = fnOf(s.slice(a, b)); if (!g) throw 0; return g; };
  const atom = () => {
    let m = /^[a-z]_(\d|n|\{[^}]*\})/.exec(s.slice(i)); if (m) { i += m[0].length; return (n, e) => (e && m[0] in e ? e[m[0]] : NaN); }
    m = /^\d+(,\d+)?/.exec(s.slice(i)); if (m) { i += m[0].length; const v = +m[0].replace(',', '.'); return () => v; }
    if (s[i] === 'n' || s[i] === 'x') { i++; return (n) => n; } if (s[i] === 'e') { i++; return () => Math.E; }
    if (s[i] === '(') { const [a, , b] = cut('(', ')'); return part(a, b); } if (s[i] === '[') { const [a, , b] = cut('[', ']'); return part(a, b); }
    if (s[i] === '{') { const [a, k, b] = cut('{', '}'); if (k < 0) throw 0; const p = part(a, k), q = part(k + 1, b); return (n, e) => p(n, e) / q(n, e); }
    if (s[i] === '√') { i++; const g = atom(); return (n, e) => Math.sqrt(g(n, e)); }
    throw 0;
  };
  const pow = () => { const a = atom(); if (s[i] !== '^') return a; i++; let x; if (s[i] === '{') { const [p, k, b] = cut('{', '}'); if (k < 0) x = part(p, b); else { const u = part(p, k), v = part(k + 1, b); x = (n, e) => u(n, e) / v(n, e); } } else x = atom(); return (n, e) => Math.pow(a(n, e), x(n, e)); };
  const mul = () => { let v = pow(); while (i < s.length && !/[+\-)\]}\/]/.test(s[i])) { let o = '·'; if (s[i] === '·' || s[i] === ':') o = s[i++]; const a = v, sg = s[i] === '-' ? (i++, -1) : 1, b = pow(); v = o === '·' ? (n, e) => sg * a(n, e) * b(n, e) : (n, e) => a(n, e) / (sg * b(n, e)); } return v; };
  try { let sg = 1; if (s[i] === '-') { sg = -1; i++; } const a = mul(); f = sg < 0 ? (n, e) => -a(n, e) : a; while (s[i] === '+' || s[i] === '-') { const g = f, o = s[i++], b = mul(); f = o === '+' ? (n, e) => g(n, e) + b(n, e) : (n, e) => g(n, e) - b(n, e); } if (i !== s.length || !s.length) f = null; } catch (x) { if (x !== 0) throw x; f = null; }
  FNC.set(text, f); return f;
}
/* limita când n crește: un număr, ±Infinity, „none” sau null (nu se poate citi). Valori la ranguri mari, apropiate prin extrapolare */
const LIMC = new Map();
function limOf(t) {
  if (LIMC.has(t)) return LIMC.get(t); const r = limRaw(t); LIMC.set(t, r); return r;
}
const snap = (v) => { for (let q = 1; q <= 60; q++) if (Math.abs(v * q - Math.round(v * q)) < 2e-6 * q * Math.max(1, Math.abs(v))) return Math.round(v * q) / q; return v; };
function limRaw(t) {
  if (/_/.test(t)) return null; const f = fnOf(t); if (!f) return null; const u = t.replace(/\s/g, '');
  const pw = /^\((.*n.*)\)\^(\{.*n.*\}|n)$/.exec(u); if (pw && u.indexOf(')^') === u.lastIndexOf(')^')) { const B = pw[1], E = pw[2].replace(/^\{(.*)\}$/, '$1'), b = limOf(B); if (b === 1) { const k = limOf('(' + E + ') · (' + B + ' − 1)'); return typeof k === 'number' ? Math.exp(k) : null; } }
  const ex = /\^(n|\{[^}]*n)/.test(u.replace(/\(−1\)\^(n|\{[^}]*\})/g, '')), N = ex ? [80, 160, 160] : [250000, 1000000, 4000000], v = N.map((n) => f(n)), o = f(N[2] + 1); if (![...v, o].every((x) => !Number.isNaN(x))) return null;
  const big = (x) => Math.abs(x) > (ex ? 1e3 : 30); if (big(v[2]) && (Math.abs(v[2]) > 1.3 * Math.abs(v[0]) || !Number.isFinite(v[2]))) return Math.sign(o) === Math.sign(v[2]) && big(o) ? Math.sign(o) * Infinity : 'none';
  if (Math.abs(o - v[2]) > 0.02 * Math.max(1, Math.abs(o))) return 'none';
  if (ex) return snap(v[2]); const r1 = 2 * v[1] - v[0], r2 = 2 * v[2] - v[1]; return snap((4 * r2 - r1) / 3);
}
const limNum = (t) => { const m = /^lim (.+)$/.exec(t.trim()); if (!m) return null; let s = m[1]; if (/^\(.*\)$/.test(s) && fnOf(s.slice(1, -1)) && !/^\([^()]*\).*\(/.test(s)) s = s.slice(1, -1); const v = limOf(s); return typeof v === 'number' && Number.isFinite(v) ? v : null; };
const wNum = (t) => numOf(String(t).replace(/\u00a0/g, '')), listOf = (t) => t.replace(/,? …$/, '').split(', ').map(wNum);
const isAP = (L) => L.every((v) => v !== null) && L.length > 2 && L.every((v, i) => i < 2 || near(v - L[i - 1], L[1] - L[0])), isGP = (L) => L.every((v) => v !== null && v !== 0) && L.length > 2 && L.every((v, i) => i < 2 || near(v / L[i - 1], L[1] / L[0]));
/* termenii unei sume scrise cu puncte: „2 + 4 + 6 + … + 90” (last = valoarea lui x, dacă ultimul termen este x) */
function dotsOf(t, last) { const p = t.split(' + '), k = p.indexOf('…'); if (k < 2) return null; const H = p.slice(0, k).map(wNum), z = p[k + 1] === 'x' ? last : wNum(p[k + 1]), g = H.length > 2 && !isAP(H) && isGP(H), d = g ? H[1] / H[0] : H[1] - H[0], L = H.slice(); if (H.length > 2 && !g && !isAP(H)) return null; while (L.length < 400 && !near(L[L.length - 1], z)) L.push(g ? L[L.length - 1] * d : L[L.length - 1] + d); return near(L[L.length - 1], z) ? L : null; }
const sumL = (L) => L.reduce((a, b) => a + b, 0), ivTxt = (t) => { const m = /([[(])([^;()[\]]+); ([^;()[\]]+)([\])])/.exec(t); return { ca: m[1] === '[', a: wNum(m[2]), b: wNum(m[3]), cb: m[4] === ']' }; }, inIvT = (z, v) => (near(v, z.a) ? z.ca : v > z.a) && (near(v, z.b) ? z.cb : v < z.b);
const seqV = (t, m) => { const f = fnOf(t), L = []; if (!f) return null; for (let n = 1; n <= m; n++) L.push(f(n)); return L; };
const monoOf = (t) => { const L = seqV(t, 40), d = L.slice(1).map((v, i) => v - L[i]); return d.every((x) => x > 0) ? 0 : d.every((x) => x < 0) ? 1 : 2; };
/* 0 mărginit, 1 crește oricât, 2 scade oricât, 3 nici așa, nici așa */
const bndOf = (t) => { const a = seqV(t, 60), b = seqV(t, 240), up = Math.max(...b) > Math.max(...a) + 5, dn = Math.min(...b) < Math.min(...a) - 5; return up && dn ? 3 : up ? 1 : dn ? 2 : 0; };
/* recurența „x_1 = 3 și x_{n+1} = 2x_n − 1”: primii termeni */
const recOf = (t, m) => { const p = /([a-z])_1 = (.+?) și \1_\{n\+1\} = (.+?)$/.exec(t); if (!p) return null; return recF(wNum(p[2]), p[3], p[1], m); };
const recF = (x1, rhs, c, m) => { const f = fnOf(rhs), L = [x1]; if (!f) return null; while (L.length < m) L.push(f(0, { [c + '_n']: L[L.length - 1] })); return L; };
const EV = '(−?(?:\\{[^}]*\\}|[\\d\\u00a0]+(?:,\\d+)?))', IX = '(?:\\{(\\d+)\\}|(\\d))';
const monoL = (L) => { const d = L.slice(1, 12).map((v, i) => v - L[i]); return d.every((x) => x > 0) || d.every((x) => x < 0); };
stmt11 = (t) => {
  let m;
  if ((m = /^\[([^\];]+)\] = (−?\d+)$/.exec(t))) { const x = wNum(m[1]); return x === null ? null : Math.floor(x + 1e-12) === wNum(m[2]); }
  if ((m = /^A = ([[(].+[\])])\n(max|min) A (nu există|= (.+))$/.exec(t))) { const z = ivTxt(m[1]), u = m[2] === 'max', has = u ? z.cb : z.ca; return z.a < z.b && (m[4] ? has && near(wNum(m[4]), u ? z.b : z.a) : !has); }
  if ((m = /^(x_1 = .+ și x_\{n\+1\} = .+)\n(este crescător|este descrescător|este convergent|este divergent|toți termenii sunt mai (mici|mari) decât (\d+))$/.exec(t))) { const L = recOf(m[1], 300), d = L[1] - L[0], c = Math.abs(L[299] - L[298]) < 1e-9; if (!monoL(L)) return null; return m[3] ? L.slice(0, 12).every((v) => (m[3] === 'mici' ? v < +m[4] : v > +m[4])) : /conv/.test(m[2]) ? c : /div/.test(m[2]) ? !c : (d > 0) === (m[2] === 'este crescător'); }
  if ((m = /^x_n = (.+)\n(este crescător|este descrescător|nu este monoton)$/.exec(t))) return monoOf(m[1]) === ['este crescător', 'este descrescător', 'nu este monoton'].indexOf(m[2]);
  if ((m = /^x_n = (.+)\n(nu )?este mărginit$/.exec(t))) return (bndOf(m[1]) === 0) === !m[2];
  if ((m = /^x_n = (.+)\neste (convergent|divergent)$/.exec(t))) { const l = limOf(m[1]); return l === null ? null : Number.isFinite(l) === (m[2] === 'convergent'); }
  if ((m = new RegExp('^x_n = (.+)\\nx_' + IX + ' = (.+)$').exec(t))) return near(fnOf(m[1])(+(m[2] || m[3])), wNum(m[4]));
  if ((m = new RegExp('^a_1 = ' + EV + ', r = ' + EV + '\\na_' + IX + ' = (.+)$').exec(t))) return near(wNum(m[1]) + ((m[3] || m[4]) - 1) * wNum(m[2]), wNum(m[5]));
  if ((m = new RegExp('^b_1 = ' + EV + ', q = ' + EV + '\\nb_' + IX + ' = (.+)$').exec(t))) return near(wNum(m[1]) * wNum(m[2]) ** ((m[3] || m[4]) - 1), wNum(m[5]));
  if ((m = /^(.+)\neste progresie (aritmetică|geometrică)$/.exec(t))) return (m[2] === 'aritmetică' ? isAP : isGP)(listOf(m[1]));
  if ((m = /^([^\n]+ \+ … \+ [^\n]+) = (.+)$/.exec(t))) { const L = dotsOf(m[1]); return L && near(sumL(L), wNum(m[2])); }
  if ((m = /^lim (.+) = (.+)$/.exec(t))) { const v = limNum('lim ' + m[1]); return v === null ? (typeof limOf(m[1]) === 'string' || Math.abs(limOf(m[1])) === Infinity ? false : null) : near(v, wNum(m[2])); }
  return undefined;
};
Object.assign(MAZE, { inseq: (t, r) => { const k = (wNum(t) - r.c) / r.a; return Number.isInteger(k) && k >= 1; }, aptri: (t) => isAP(listOf(t)), gptri: (t) => isGP(listOf(t)), conv: (t, r) => Number.isFinite(limOf(t)) === r.want, qlt: (t) => Math.abs(numOf(t)) < 1 - 1e-9, limeq: (t, r) => near(limOf(t), +r.v) });
const LIMV = (o) => (o === '+∞' ? Infinity : o === '−∞' ? -Infinity : /^(nu are|Nu există)/.test(o) ? 'none' : wNum(o));
function check11(sp, tag) {
  const k = sp.kind || '', q = sp.q, A = sp.a && sp.a.d ? sp.a.n / sp.a.d : null, is = (v, t) => check(!!v, tag + ' ' + (t || k) + ' ' + q + ' ' + (sp.eq || '')), all = (n) => Array.from({ length: n }, (_, i) => i + 1);
  const one = (f) => check(only(sp, f), tag + ' ' + k + ' ' + q + ' ' + (sp.eq || '') + ' ' + sp.opts.join(' | ')), term = (c) => { const o = {}; for (const m of q.matchAll(new RegExp(c + '_' + IX + ' = ' + EV, 'g'))) o[m[1] || m[2]] = wNum(m[3]); return o; }, par = (c) => { const m = new RegExp('(?:^|[ ,])' + c + ' = ' + EV).exec(q); return m && wNum(m[1]); }, ask = (c) => { const m = new RegExp('(?:Cât este|termenul) ' + c + '_' + IX).exec(q); return m && +(m[1] || m[2]); };
  const N = (q.match(/\d+(?:,\d+)?/g) || []).map((x) => +x.replace(',', '.')), F1 = (m) => m && fnOf(m[1]), S = (a, r, n) => n * (2 * a + (n - 1) * r) / 2, GS = (a, r, n) => { let s = 0, x = a; for (let i = 0; i < n; i++) { s += x; x *= r; } return s; }, firstN = (f, m = 4000) => { for (let n = 1; n <= m; n++) if (f(n)) return n; return null; };
  if (sp.t === 'num') {
    const R = {
      yterm: () => { const m = new RegExp('x_n = (.+)\\. Cât este x_' + IX).exec(q); return near(fnOf(m[1])(+(m[2] || m[3])), A); },
      yrank: () => { const m = /a_n = (.+)\. Ce rang .*\*\*(.+)\*\*/.exec(q), f = fnOf(m[1]), L = all(200).filter((n) => near(f(n), wNum(m[2]))); return L.length === 1 && L[0] === A; },
      yrec: () => { const m = /prin (.+)\. Cât este/.exec(q), n = ask('x'); return near(recOf(m[1], n)[n - 1], A); },
      yfib: () => { const L = sp.eq.split(', ').map((x) => (x === '▢' ? A : wNum(x))); return /suma celor/.test(q) && L.length > 4 && L.every((v, i) => i < 2 || v === L[i - 1] + L[i - 2]); },
      ydiff: () => { const f = F1(/x_n = (.+)\. Cât/.exec(q)); return all(9).every((n) => near(f(n + 1) - f(n), A)); }, yratio: () => { const f = F1(/șirului x_n = (.+) sunt pozitivi/.exec(q)); return all(9).every((n) => f(n) > 0 && near(f(n + 1) / f(n), A)); },
      ysup: () => { const m = /x_n = (.+) formează/.exec(q), L = seqV(m[1], 400).concat(limOf(m[1])), up = /\(sup\)/.test(q); return up !== /\(inf\)/.test(q) && bndOf(m[1]) === 0 && near(up ? Math.max(...L) : Math.min(...L), A); },
      yfloor: () => { const m = /^\[(.+)\]$/.exec(sp.eq), x = wNum(m[1]); return A <= x && x < A + 1 && Number.isInteger(A); },
      yfrank: () => { const m = /x_n = \{(\d+)\/n\} este 0\. .*x_n < ([\d,]+) este \[\{(\d+)\/([\d,]+)\}\] \+ 1/.exec(q), e = wNum(m[2]); return m[1] === m[3] && m[2] === m[4] && firstN((n) => +m[1] / n < e - 1e-12) === A; },
      yreclim: () => { const L = recOf(/Șirul (.+) este convergent/.exec(q)[1], 400); return Math.abs(L[399] - A) < 1e-9 && monoL(L); },
      yover: () => { const m = /x_n = (.+) nu este.* mai mare decât ([\d\u00a0]+)\?/.exec(q), f = F1(m); return firstN((n) => f(n) > wNum(m[2]) + 1e-9) === A; },
      yapr: () => { const L = listOf(/aritmetice (.+)\?/.exec(q)[1]); return isAP(L) && near(L[1] - L[0], A); }, ygpq: () => { const L = listOf(/geometrice (.+)\?/.exec(q)[1]); return isGP(L) && near(L[1] / L[0], A); },
      yapn: () => near(term('a')[1] + (ask('a') - 1) * par('r'), A), yapa: () => { const [[i, v]] = Object.entries(term('a')); return ask('a') === 1 && near(v - (i - 1) * par('r'), A); },
      yapk: () => { const m = /aritmetice (.+) este egal cu \*\*(.+)\*\*/.exec(q), L = listOf(m[1]); return isAP(L) && near(L[0] + (A - 1) * (L[1] - L[0]), wNum(m[2])); }, ygpk: () => { const m = /geometrice (.+) este egal cu \*\*(.+)\*\*/.exec(q), L = listOf(m[1]); return isGP(L) && near(L[0] * (L[1] / L[0]) ** (A - 1), wNum(m[2])); },
      yaptwor: () => { const E = Object.entries(term('a')); return E.length === 2 && near((E[1][1] - E[0][1]) / (E[1][0] - E[0][0]), A); }, yaptwoa: () => { const E = Object.entries(term('a')), r = (E[1][1] - E[0][1]) / (E[1][0] - E[0][0]); return ask('a') === 1 && near(E[0][1] - (E[0][0] - 1) * r, A); },
      ygptwo: () => { const E = Object.entries(term('b')), d = E[1][0] - E[0][0], v = E[1][1] / E[0][1]; return near(A ** d, v) && (d % 2 === 1 || /pozitiv/.test(q)); },
      ywt: () => N.length === 3 && !/mai puțin/.test(q) && A === N[0] + (N[2] - 1) * N[1], ytemp: () => N.length === 4 && near(N[0] - N[3] / N[1] * N[2], A) && /scade/.test(q),
      ymean: () => isAP(sp.eq.split(', ').map((x) => (x === '▢' ? A : wNum(x)))), ygmean: () => isGP(sp.eq.split(', ').map((x) => (x === '▢' ? A : wNum(x)))) && A > 0 && /pozitive/.test(q),
      yapx: () => { const f = sp.eq.split('; ').map(fnOf); return isAP(f.map((g) => g(A))) && !isAP(f.map((g) => g(A + 1))); }, ygpx: () => { const f = sp.eq.split('; ').map(fnOf), L = all(300).filter((x) => isGP(f.map((g) => g(x)))); return A > 0 && L.length === 1 && L[0] === A; },
      ypair: () => { const g = q.replace(/\u00a0/g, ''), m = new RegExp('([ab])_' + IX + ' ([+·]) [ab]_' + IX + ' = (−?\\d+)\\. Cât este (.+)\\?').exec(g); if (!m) return false; const s = +(m[2] || m[3]) + +(m[5] || m[6]), v = +m[7].replace('−', '-'), z = new RegExp('^[ab]_' + IX + ' ([+·]) [ab]_' + IX + '$').exec(m[8]), w = new RegExp('^[ab]_' + IX + '$').exec(m[8]); return (m[1] === 'a') === (m[4] === '+') && (z ? z[3] === m[4] && +(z[1] || z[2]) + +(z[4] || z[5]) === s && A === v : w && 2 * (w[1] || w[2]) === s && (m[4] === '+' ? near(2 * A, v) : near(A * A, v) && A > 0)); },
      ysum: () => near(sumL(dotsOf(sp.eq)), A), ygsum: () => near(sumL(dotsOf(sp.eq)), A), ycount: () => dotsOf(sp.eq).length === A, ysx: () => { const [l, r] = sp.eq.split(' = '); return near(sumL(dotsOf(l, A)), wNum(r)); },
      ys1: () => { const t = term('a'), n = Object.keys(t)[1]; return q.includes('primilor ' + n + ' ') && near((t[1] + t[n]) * n / 2, A); }, ys2: () => { const n = +/primilor (\d+)/.exec(q)[1]; return new RegExp('S_' + (n > 9 ? '\\{' + n + '\\}' : n) + ',').test(q) && near(S(term('a')[1], par('r'), n), A); },
      yfroms: () => { const f = F1(/S_n = (.+)\. Cât/.exec(q)), n = ask('a'); return near(f(n) - (n > 1 ? f(n - 1) : 0), A); }, yws: () => N.length === 3 && near(S(...N), A), ywn: () => N.length === 3 && near(S(N[0], N[1], A), N[2]),
      ymult: () => { const m = /numerelor de (două|trei) cifre care (?:se împart exact la|dau restul (\d+) la împărțirea cu) (\d+)\?/.exec(q); let s = 0; const lo = m[1] === 'două' ? 10 : 100; for (let x = lo; x < 10 * lo; x++) if (x % m[3] === +(m[2] || 0)) s += x; return s === A; },
      ygpn: () => near(term('b')[1] * par('q') ** (ask('b') - 1), A), ygpb: () => { const [[i, v]] = Object.entries(term('b')); return ask('b') === 1 && near(v / par('q') ** (i - 1), A); },
      ypiano: () => { const n = N.map(Number); return near(n[1] * n[2] ** (A - n[0]), n[3]); }, ywg: () => near(/dublează/.test(q) ? N[0] * 2 ** N[1] : /la jumătate/.test(q) ? N[0] / 2 ** N[1] : N[0] * N[1] ** (N[2] - 1), A),
      ygps: () => { const n = +/primilor (\d+)/.exec(q)[1]; return near(GS(term('b')[1], par('q'), n), A); }, ygpsn: () => near(GS(term('b')[1], par('q'), A), wNum(/obținem ([\d\u00a0]+)/.exec(q)[1])), ygpsb: () => { const [[n, v]] = Object.entries(term('S')); return near(GS(A, par('q'), +n), v); },
      ywgs: () => { const [a, r, n] = sp.of; return near(GS(a, r, n), A) && N.includes(r) && N.includes(n) && (a === 1 || N.includes(a)); }, yinf: () => { const r = par('q'); return Math.abs(r) < 1 && near(term('b')[1] / (1 - r), A); }, yinfq: () => Math.abs(A) < 1 && near(term('b')[1] / (1 - A), par('S')),
      yinfsum: () => { const p = sp.eq.replace(/ − /g, ' + −').split(' + ').filter((x) => !/…/.test(x)).map(wNum); return isGP(p) && Math.abs(p[1] / p[0]) < 1 && near(p[0] / (1 - p[1] / p[0]), A); }, yinfper: () => near(PM.val(PM.parseAnswer(/Avem (\S+) =/.exec(q)[1]).f), A),
      yball: () => { const m = /de la (\d+) m\..*la (\{\d+\/\d+\}|jumătate) din/.exec(q), r = m[2] === 'jumătate' ? 0.5 : numOf(m[2]); return near(+m[1] + 2 * m[1] * r / (1 - r), A); }, ymix: () => { const [b, a] = N; return near((2 * b - a + A) * a, b * b) && A > 0; },
      yrace: () => firstN((n) => N[2] * N[3] ** (n - 1) > N[0] + (n - 1) * N[1]) === A, ylim: () => limNum(sp.eq) !== null && near(limNum(sp.eq), A),
      yout: () => { const m = /x_n = (.+) se află/.exec(q), z = ivTxt(/vecinătății (.+) a limitei/.exec(q)[1]), f = F1(m); return near((z.a + z.b) / 2, limOf(m[1])) && all(3000).filter((n) => !inIvT(z, f(n))).length === A; },
      yeps: () => { const m = /șirului x_n = (.+) este (−?\d+)\. .*\|x_n (?:([−+]) (\d+))?\| < ([\d,]+)\?/.exec(q); if (!m) { const w = /șirului x_n = (.+) este 0\. .*\|x_n\| < ([\d,]+)\?/.exec(q), g = F1(w), z = wNum(w[2]) - 1e-12; return limOf(w[1]) === 0 && lastOut((n) => Math.abs(g(n)) < z) === A; } const f = F1(m), L = wNum(m[2]), z = wNum(m[5]) - 1e-12; return near(limOf(m[1]), L) && L === (m[3] === '+' ? -m[4] : +m[4]) && lastOut((n) => Math.abs(f(n) - L) < z) === A; },
      ylaw: () => { const g = {}; for (const m of q.matchAll(/lim ([xy]_n) = (−?\d+)/g)) g[m[1]] = wNum(m[2]); return near(fnOf(sp.eq.replace(/^lim /, ''))(0, g), A); }, ygeolim: () => { const p = /\((.+) \+ … \+/.exec(sp.eq)[1].split(' + ').map(wNum), z = /… \+ (.+)\)$/.exec(sp.eq)[1]; return limOf(z) === 0 && near(fnOf(z)(1), p[1]) && near(p[0] / (1 - p[1] / p[0]), A); },
      yebox: () => { const [l, r] = sp.eq.split(' = '); return /^e\^\{▢\}$/.test(r) && near(Math.log(limNum(l)), A); }
    }[k];
    let v = false; try { v = R ? R() : false; } catch (e) { v = false; } is(v, R ? k : 'regulă lipsă ' + k);
  }
  function lastOut(f) { let n = 1; for (let i = 1; i <= 30000; i++) if (!f(i)) n = i + 1; return n; }
  if (sp.t === 'mc') {
    const nf = (o) => fnOf(o.replace(/^[a-z]_n = /, '')), L = k === 'yform' || k === 'yrecf' ? listOf(/(?:șirului|geometrică|începe cu) (.+?…)/.exec(q)[1]) : null, g = sp.of && typeof sp.of === 'string' ? fnOf(sp.of) : null; if (typeof sp.of === 'string') is(q.includes(sp.of), 'formula din text');
    const R = { ymaxmin: () => { const up = /mai \*\*mare\*\*/.test(q), L = seqV(sp.of, 3000), e = up ? Math.max(...L) : Math.min(...L), j = L.findIndex((v) => near(v, e)), has = j < 5; is(up !== /mai \*\*mic\*\*/.test(q)); one((o) => (o === 'Nu există' ? !has : has && near(wNum(o), e))); }, yfirst: () => one((o) => listOf(o).every((v, i) => near(v, g(i + 1)))), yform: () => one((o) => L.every((v, i) => near(nf(o)(i + 1), v))), ypick: () => { is(q.includes(['este **crescător**', 'este **descrescător**', '**nu** este monoton'][sp.want])); one((o) => monoOf(o.replace('x_n = ', '')) === sp.want); },
      ynext: () => one((o) => all(6).every((n) => near(fnOf(o)(n), g(n + 1)))), ydif2: () => one((o) => all(6).every((n) => near(fnOf(o)(n), g(n + 1) - g(n)))), yconc: () => { const [l, r] = sp.eq.split(' = '), f = fnOf(r), b = /^\{/.test(l) ? 1 : 0; is(sp.a === (all(20).every((n) => f(n) > b) ? 0 : all(20).every((n) => f(n) < b) ? 1 : 9)); },
      yframe: () => one((o) => all(500).every((n) => inIvT(ivTxt(o), g(n)))), yrecf: () => one((o) => { const M = recF(L[0], o.replace('x_{n+1} = ', ''), 'x', L.length); return M.every((v, i) => near(v, L[i])); }),
      ygpm: () => { const ty = (b, r) => (r === 1 ? 'constantă' : r < 0 ? 'nu este monotonă' : (r > 1) === (b > 0) ? 'strict crescătoare' : 'strict descrescătoare'); if (/[<>]/.test(sp.eq)) { const C = sp.eq.split(' și '), ok = (b, r) => C.every((c) => { const z = c.split(/ ([<>]) /).map((x) => (x === 'q' ? r : x === 'b_1' ? b : /[<>]/.test(x) ? x : wNum(x))); return (z[1] === '<' ? z[0] < z[2] : z[0] > z[2]) && (z.length < 5 || (z[3] === '<' ? z[2] < z[4] : z[2] > z[4])); }), M = [-3, 5].flatMap((b) => [-2, -0.5, 0.25, 0.8, 1.5, 3].filter((r) => ok(b, r)).map((r) => ty(b, r))); is(M.length && new Set(M).size === 1); return one((o) => o === M[0]); } const [b, r] = sp.of.map((x) => (x && x.d ? x.n / x.d : x)), E = sp.eq.split(', ').map((x) => x.split(' = ')); is(E.every(([n, v]) => near(wNum(v), n === 'q' ? r : b))); one((o) => o === ty(b, r)); is(E.length === 2 || r === 1 || r < 0, 'lipsesc date'); },
      ygpick: () => { const [a, r, n] = sp.of; is(q.includes('b_1 = ' + a + ' ') && q.includes('q = ' + r + '.') && q.includes('primilor ' + n + ' ')); one((o) => near(fnOf(o)(0) / GS(a, r, n), 1)); }, yinflim: () => { const l = limOf(sp.of); one((o) => LIMV(o) === l || (typeof l === 'number' && typeof LIMV(o) === 'number' && near(LIMV(o), l))); },
      ysub: () => one((o) => { const p = o.split(' și ').map(wNum); return [0, 1].every((d) => near(p[d], snap(2 * g(8000 + d) - g(4000 + d)))); }), ye: () => one((o) => { const v = limOf(sp.eq.replace(/^lim /, '')); return LIMV(o) === v || (Number.isFinite(v) && Number.isFinite(LIMV(o)) && near(LIMV(o), v)); }) }[k];
    if (R) try { R(); } catch (e) { is(false, k + ' ' + e.message); } else if (/^y/.test(k) || (/^y[A-Z]/.test(tag))) is(false, 'regulă lipsă ' + k);
  }
  if (k === 'yis') { const f = fnOf(sp.of); is(q.includes(sp.of)); sp.opts.forEach((o, i) => is(sp.ans.includes(i) === all(200).some((n) => near(f(n), wNum(o))), 'termen ' + o)); }
  if (k === 'ynbh') { const [a, d] = sp.of; is(q.includes('lui ' + PM.fmtF(PM.F(a)) + ' ') && q.includes('ε = ' + PM.fmtDec(PM.F(1, d)))); sp.opts.forEach((o, i) => is(sp.ans.includes(i) === (Math.abs(wNum(o) - a) < 1 / d - 1e-12), 'vecinătate ' + o)); }
  if (sp.t === 'bins' && /^y/.test(k)) {
    const lc = (t) => { const l = limOf(t); return l === 'none' ? 2 : l === null ? 9 : Number.isFinite(l) ? 0 : 1; };
    const own = { ymono: monoOf, ybnd: bndOf, yapbin: (t) => { const L = listOf(t); return !isAP(L) ? 2 : L[1] > L[0] ? 0 : 1; }, yapgp: (t) => { const L = listOf(t); return isAP(L) ? (isGP(L) ? 9 : 0) : isGP(L) ? 1 : 2; }, yconv: lc, yratb: (t) => { const l = limOf(t); return l === 0 ? 0 : l === Infinity ? 2 : Number.isFinite(l) ? 1 : 9; }, yqn: (t) => { const l = limOf(t); return l === 0 ? 0 : l === Infinity ? 1 : l === 'none' ? 2 : 9; }, yelim: (t) => { const l = limOf(t); return l === Infinity ? 2 : near(l, 1) ? 0 : near(l, Math.E) ? 1 : 9; },
      ywk: (t) => (/total|toat|tot /.test(t) ? 1 : /^(Pe ce|În ce|În a câta)/.test(t) ? 2 : 0), ywp: (t) => (/ori |dublează|%|altor 3/.test(t) ? 1 : / cu \d+ |în plus/.test(t) ? 0 : 2) }[k];
    is(own, 'regulă lipsă ' + k); if (own) sp.items.forEach((i) => is(own(i.t) === i.b, 'cutia greșită ' + i.t));
  }
  if (k === 'yseqm' || k === 'yrecm') { const V = sp.pairs.map((p) => { const f = fnOf((k === 'yseqm' ? p[0] : p[1]).replace('x_n = ', '')), L = k === 'yseqm' ? listOf(p[1]) : recOf(p[0], 5); return [f, L]; }); V.forEach((a, i) => V.forEach((b, j) => is(b[1].every((v, n) => near(v, a[0](n + 1))) === (i === j), 'pereche ' + sp.pairs[i][0] + ' / ' + sp.pairs[j][1]))); }
  if (k === 'yem') sp.pairs.forEach((p) => is(near(limNum(p[0]) / wNum(p[1]), 1), 'pereche ' + p.join(' : ')));
  if (sp.t === 'order') {
    const T = sp.tiles, eq = (t) => t.replace(/^.*? = |^= /, '');
    if (k === 'ysteps') { const f = F1(/x_n = (.+) este crescător/.exec(q)), D = T.slice(0, 3).map((t) => fnOf(eq(t))); is(all(9).every((n) => D.every((g) => near(g(n), f(n + 1) - f(n))) && D[2](n) > 0) && T.length === 5); }
    else if (/^Știm că a_/.test(q)) { const E = Object.entries(term('a')), r = (E[1][1] - E[0][1]) / (E[1][0] - E[0][0]), a = E[0][1] - (E[0][0] - 1) * r; is(T[0].includes(' ' + (E[1][0] - E[0][0]) + ' pași') && T[1].startsWith((E[1][0] - E[0][0]) + 'r = ') && T[1].includes(PM.fmtF(PM.F(E[0][1]))) && near(numOf(eq(T[1])), E[1][1] - E[0][1]) && near(wNum(eq(T[2])), r) && near(numOf(eq(T[3])), a) && near(wNum(eq(T[4])), a), 'pașii'); }
    else if (/^Calculăm suma/.test(q)) { const L = dotsOf(/suma (.+?)\. Pune/.exec(q)[1]), s = sumL(L), n = L.length; T.forEach((t) => truths(t, tag)); is(near(wNum(/^Suma este (\d+)$/.exec(T[4])[1]), s) && near(fnOf(/^Suma este (.+)$/.exec(T[3])[1])(0), s) && T[2].includes(isAP(L) ? '= ' + n : 'Sunt ' + n + ' '), 'pașii sumei'); }
    else if (/Arătăm că este convergent/.test(q)) {
      const L = recOf(/Fie șirul (.+?)\. Arătăm/.exec(q)[1], 60), M = +/decât (\d+)$/.exec(T[2])[1], up = L[1] > L[0], s = up ? '<' : '>';
      is(monoL(L) && Math.abs(L[59] - M) < 1e-6 && L.slice(0, 10).every((v) => (up ? v < M : v > M)) && T[0] === 'x_1 = ' + /x_1 = (.+?) și/.exec(q)[1] + ' ' + s + ' ' + M && T[1].startsWith('Dacă x_n ' + s + ' ' + M + ', atunci x_{n+1} ' + s + ' ') && near(wNum(/x_\{n\+1\} [<>] (.+) = (\d+)$/.exec(T[1])[1]), M) && T[1].endsWith(' = ' + M) && T[2].includes(up ? 'mici' : 'mari') && T[3] === 'x_{n+1} ' + (up ? '>' : '<') + ' x_n, deci șirul este ' + (up ? 'crescător' : 'descrescător') && /deci este convergent$/.test(T[4]), 'pașii convergenței');
      const f = (x) => recF(x, /x_\{n\+1\} = (.+?)\. Arătăm/.exec(q)[1], 'x', 2)[1], W = sp.why, d = /x_\{n\+1\} − x_n este (\{.+\}), un/.exec(W), p = /x_n\^2 = (\(.+\)\(.+\)), iar/.exec(W); is([1.3, 2.7, 4.1].every((x) => (d ? near(fnOf(d[1])(0, { x_n: x }), f(x) - x) : near(fnOf(p[1])(0, { x_n: x }), f(x) ** 2 - x * x))), 'diferența din explicație');
    }
    else if (/limit/.test(q)) is(numOf(T[0]) !== null && T.slice(1).every((t) => numOf(t.replace(/^= /, '')) !== null), 'pașii limitei'); else if (/^y[A-Z]/.test(tag)) is(false, 'ordine fără regulă');
  }
  if (sp.t === 'bug' && /^y/.test(k)) {
    let ok = null; const L = sp.lines;
    if (k === 'ybug') { const f = fnOf(sp.of); is(q && L[0] === 'x_n = ' + sp.of); ok = L.map((t) => { if (/crescător$/.test(t)) return monoOf(sp.of) === 0; const g = fnOf(eqR(t)), w = /^x_n =/.test(t) ? f : /^x_\{n\+1\} =/.test(t) ? (n) => f(n + 1) : (n) => f(n + 1) - f(n); return all(6).every((n) => near(g(n), w(n))); }); }
    if (k === 'ysbug' || k === 'ygbug') { const [a, r, n] = sp.of, an = a + (n - 1) * r, s = k === 'ysbug' ? S(a, r, n) : GS(a, r, n); is(L[0].includes('= ' + a + ' ') && L[0].endsWith('= ' + r)); ok = L.map((t, i) => { if (!i) return true; const w = /^a_/.test(t) ? an : s; return t.split(' = ').slice(1).every((x) => near(fnOf(x)(0), w)); }); }
    if (k === 'ylbug') return; is(ok && ok.slice(0, sp.bad).every(Boolean) && !ok[sp.bad], 'greșeala nu e la linia ' + sp.bad + ': ' + L.join(' ; '));
  }
}
const eqR = (t) => t.replace(/^.*? = /, '');
const FILL11 = {
  wfill: (sp, s) => { const [l, r] = s.split(' = '); return intOK(l, r, sp.pos); },
  yfill: (sp, s) => { const f = fnOf(s.replace(/^[ax]_n = /, '')); return sp.seq.every((v, i) => near(f(i + 1), v)); }, yident: (sp, s) => { const p = s.split(' = ').map(fnOf); return [1, 2, 3, 5, 8, 13].every((n) => near(p[0](n), p[1](n))); }, yapins: (sp, s) => isAP(listOf(s)), ygins: (sp, s) => isGP(listOf(s)), yfree: (sp, s) => { const [l, r] = s.split(' = ').map((t) => fnOf(t)(0)); return near(l, r); }
};
const fib = (L) => L.every((v, i) => i < 2 || v === L[i - 1] + L[i - 2]), dif = (L) => L.slice(1).map((v, i) => v - L[i]);
/* o regulă simplă care explică toate valorile: progresie, polinom de grad 2 sau putere plus un număr */
const ruled = (L) => { const d = dif(L); return isAP(L) || isGP(L) || new Set(dif(d)).size === 1 || isGP(d); };
const TYPES11 = {
  stairs(sp, tag) { const V = sp.vals, K = V.filter((_, i) => !sp.hide.includes(i)); check(sp.kind === 'ystep' && V.length >= 4 && V.length <= 7 && V.every((v) => Number.isInteger(v) && v >= 1 && v <= sp.top) && sp.top <= 200 && sp.hide.length >= 1 && K.length >= 2 && ruled(V) && (!/geometric/.test(sp.q) || isGP(V)) && (!/aritmetic/.test(sp.q) || isAP(V)), tag + ' trepte ' + V.join(', ')); },
  gauss(sp, tag) { const V = sp.vals, n = V.length, f = (a, b) => (sp.prod ? a * b : a + b); check(n % 2 === 0 && n >= 6 && n <= 10 && (sp.prod ? isGP(V) : isAP(V)) && new Set(V).size === n && V.every((v, i) => f(v, V[n - 1 - i]) === sp.s) && V.every((v) => V.filter((w) => w !== v && f(v, w) === sp.s).length === 1) && sp.q.includes(sp.prod ? 'produs' : 'sumă'), tag + ' perechi ' + V.join(', ')); },
  river(sp, tag) { const L = [wNum(sp.first)].concat(sp.rows.map((r) => wNum(r.o[r.k]))); let W; const m = /progresia (aritmetică|geometrică) cu rația \*\*(.+)\*\*/.exec(sp.q); if (m) { const r = wNum(m[2]); W = L.map((_, i) => (m[1] === 'aritmetică' ? L[0] + i * r : L[0] * r ** i)); } else W = recOf(/șirului cu (.+)\.$/.exec(sp.q)[1], L.length); check(L.length >= 4 && W && L.every((v, i) => near(v, W[i])) && sp.rows.every((r) => r.o.length === 3 && new Set(r.o).size === 3), tag + ' râu ' + L.join(', ')); },
  band(sp, tag) { const ok = sp.v.map((v) => Math.abs(v - sp.a) < sp.eps - 1e-9); let n = 1; ok.forEach((x, i) => { if (!x) n = i + 2; }); const z = ivTxt(/banda (.+)\.$/.exec(sp.q)[1]); check(sp.v.length === 20 && n === sp.n && n > 1 && n < 20 && near(z.a, sp.a - sp.eps) && near(z.b, sp.a + sp.eps) && sp.q.includes('este ' + PM.fmtF(PM.F(sp.a)) + '.') && sp.v.every((v) => Math.abs(Math.abs(v - sp.a) - sp.eps) > 2e-3 || Math.abs(v - sp.a) === sp.eps), tag + ' bandă ' + n + ' ' + sp.q); },
  chess(sp, tag) { check(sp.n >= 5 && sp.n <= 64 && sp.goal === (sp.sum ? 2 ** sp.n - 1 : 2 ** (sp.n - 1)) && sp.q.replace(/\u00a0/g, '').includes(String(sp.goal)) && /total|până la/.test(sp.q) === !!sp.sum, tag + ' șah ' + sp.q); },
  trend(sp, tag) { check(sp.rounds.length === 5 && sp.labels.length === 3 && sp.rounds.every((r) => { const V = r.v, d = dif(V), m = d.length; if (sp.kind === 'ytr') return r.k === (d.every((x) => x > 0) ? 0 : d.every((x) => x < 0) ? 1 : 2); const w = V.slice(-6), osc = !d.every((x) => x >= 0) && !d.every((x) => x <= 0) && Math.max(...w) - Math.min(...w) > 0.7 * (Math.max(...V) - Math.min(...V)); return r.k === (osc ? 2 : Math.abs(d[m - 1]) < 0.3 * Math.max(...d.map(Math.abs)) ? 0 : 1); }), tag + ' grafice ' + JSON.stringify(sp.rounds)); },
  intr(sp, tag) { const L = sp.vals.map(wNum), R = L.slice(), ok = { ypoly: ruled, yfibi: fib, ygeo: isGP }[sp.kind]; R[sp.bad] = wNum(sp.right); const alt = L.filter((_, i) => { if (i === sp.bad) return false; for (let d = -60; d <= 60; d++) { const Z = L.slice(); Z[i] += d; if (d && ok(Z)) return true; } return false; }); check(ok && L.length >= 6 && ok(R) && !ok(L) && !alt.length && (!/geometric/.test(sp.q) || isGP(R)) && (!/aritmetic/.test(sp.q) || isAP(R)), tag + ' intrus ' + sp.vals.join(', ') + ' alt ' + alt.join()); },
  seats(sp, tag) { const s = sp.n * (2 * sp.a + (sp.n - 1) * sp.r) / 2, N = sp.q.match(/\d+/g).map(Number); check(s === sp.goal && sp.n > 1 && sp.n <= sp.max && N[0] === sp.a && N[1] === sp.r && sp.q.includes('**' + sp.goal + ' '), tag + ' amfiteatru ' + sp.q); },
  halves(sp, tag) { const v = sp.goal[0] / sp.goal[1]; check(sp.n >= 1 && sp.n <= sp.max && near(v, sp.rest ? 0.5 ** sp.n : 1 - 0.5 ** sp.n) && sp.q.includes('{' + sp.goal.join('/') + '}') && /rămâne|rămas alb \{|mai este alb/.test(sp.q) === !!sp.rest, tag + ' jumătăți ' + sp.q); }
};
/* propoziții teoretice, cu valoarea lor de adevăr scrisă aici a doua oară */
const TF11 = { 'Un șir crescător și mărginit superior este convergent': true, 'Un șir descrescător și mărginit inferior este convergent': true, 'Un șir are cel mult o limită': true, 'Orice șir convergent este mărginit': true, 'Șirul constant 5, 5, 5, … este convergent': true, 'Două subșiruri cu limite diferite arată că șirul nu are limită': true, 'Orice șir mărginit este convergent': false, 'Orice șir crescător este convergent': false, 'Orice șir convergent este monoton': false, 'Un șir poate avea două limite': false, 'Limita unui șir este mereu unul dintre termenii lui': false, 'Un șir cu limita +∞ este convergent': false };
/* răspunsul se poate scrie cu cartonașele date? (3x = 3 · x) */
const arrangeFits = (T, ans) => { const tok = (t) => t.replace(/([()])/g, ' $1 ').trim().split(/\s+/); const use = (L) => { const c = T.slice(); return L.every((t) => { const i = c.indexOf(t); if (i >= 0) c.splice(i, 1); return i >= 0; }); }; return use(tok(ans)) || use(tok(ans.replace(/^(\d+)x$/, '$1 · x'))); };
const LINES3 = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const FACTS = new Set();   /* cuvintele jocului „word”, numărate o singură dată */
const only = (sp, f) => sp.opts.every((o, i) => f(o) === (i === sp.a));

/* ---------- clasa a 12-a: primitive și integrale (recalculate numeric, fără PG.h12) ---------- */
/* citește o expresie cu x (sau t) și dă o funcție de o variabilă; spațiul contează: „sin 5x cos x” = sin(5x) · cos x */
const AX12 = new Map();
function ax12(src) {
  if (AX12.has(src)) return AX12.get(src);
  const s = src.replace(/−/g, '-'), N = s.length; let p = 0; const fail = () => { throw new Error('expresie'); };
  const SUPN = { '³': 3, '⁴': 4, '⁵': 5, '⁶': 6 }, FN = { sin: Math.sin, cos: Math.cos, tg: Math.tan, ctg: (v) => 1 / Math.tan(v), arctg: Math.atan, arcsin: Math.asin, ln: Math.log }, NAMES = ['arcsin', 'arctg', 'ctg', 'tg', 'sin', 'cos', 'ln'];
  const name = () => NAMES.find((n) => s.startsWith(n, p) && !/[a-zăâîșț]/.test(s[p + n.length] || ''));
  const group = (a, b) => { if (s[p] !== a) fail(); p++; const e = expr(); if (s[p] !== b) fail(); p++; return e; };
  function atom() {
    const c = s[p]; if (c === undefined) fail();
    if (/\d/.test(c)) { const m = /^\d[\d\u00a0]*(?:,\d+)?/.exec(s.slice(p)); p += m[0].length; const v = +m[0].replace(/\u00a0/g, '').replace(',', '.'); return () => v; }
    if (c === '(') { const e = group('(', ')'); if (s[p] === '′') { p++; return (z) => dd12((u) => e({ ...z, x: u }), z.x); } return e; }
    if (c === '|') { const e = group('|', '|'); return (z) => Math.abs(e(z)); }
    if (c === '{') { p++; const a = expr(); if (s[p] !== '/') fail(); p++; const b = expr(); if (s[p] !== '}') fail(); p++; return (z) => a(z) / b(z); }
    if (c === '√' || (SUPN[c] && s[p + 1] === '√')) { const k = SUPN[c] || 2; p += c === '√' ? 1 : 2; const e = s[p] === '[' ? group('[', ']') : atom(); return (z) => { const v = e(z); return k === 2 ? Math.sqrt(v) : k % 2 ? Math.cbrt(v) * (k === 3 ? 1 : NaN) : Math.pow(v, 1 / k); }; }
    const n = name(); if (n) return func(n);
    if (/[a-zA-Zπ]/.test(c) && !/[a-zA-Zăâîșț]/.test(s[p + 1] && /[a-zăâîșț]/.test(s[p + 1]) && !/^[a-zA-Z](?:sin|cos|ln|tg|x)/.test(s.slice(p)) ? s[p + 1] : '')) { p++; if (c === 'x') return (z) => z.x; if (c === 't') return (z) => z.t; if (c === 'e') return () => Math.E; if (c === 'π') return () => Math.PI; if (c === 'C') return () => 0.7310585; if (c === 'a') return (z) => (z.a === undefined ? 3 : z.a); }
    return fail();
  }
  function power() { let b = atom(); while (s[p] === '^') { p++; const e = s[p] === '{' ? braces() : single(), b0 = b; b = (z) => Math.pow(b0(z), e(z)); } return b; }
  function single() { let sg = 1; if (s[p] === '-') { sg = -1; p++; } const c = s[p++]; if (/\d/.test(c || '')) return () => sg * +c; if (c === 'x') return (z) => sg * z.x; if (c === 't') return (z) => sg * z.t; return fail(); }
  function braces() { const q = p; try { p++; const e = expr(); if (s[p] === '}') { p++; return e; } } catch (x) { /* fracție */ } p = q; return atom(); }
  function func(n) {
    p += n.length; let e = null; if (s[p] === '^') { p++; e = s[p] === '{' ? braces() : single(); } if (s[p] !== ' ') fail(); p++; const a = /[(|]/.test(s[p]) ? power() : juxt(), f = FN[n];
    return (z) => { const v = f(a(z)); return e ? Math.pow(v, e(z)) : v; };
  }
  const starts = () => p < N && (/[\d(|{√a-zA-Zπ³⁴]/.test(s[p]));
  function juxt() { const L = [power()]; while (starts() && !closing()) L.push(power()); return L.length === 1 ? L[0] : (z) => L.reduce((v, g) => v * g(z), 1); }
  /* o bară | închide modulul deschis dacă înaintea ei s-a citit ceva */
  function closing() { return s[p] === '|' && bars > 0; }
  let bars = 0;
  function integ() {
    p += 2; let d = 0, q = p; for (; q < N; q++) { const c = s[q]; if (/[({[]/.test(c)) d++; else if (/[)}\]]/.test(c)) { if (!d) fail(); d--; } else if (!d && /^ d[xt](?![a-z])/.test(s.slice(q))) break; } if (q >= N) fail();
    const f = ax12(s.slice(p, q)); if (!f) fail(); const v = s[q + 2]; p = q + 3;
    return (z0) => { const z = z0.x0 === undefined ? { ...z0, x0: z0.x > 0 ? 1 : -1 } : z0, g = v === 'x' ? (u) => f({ ...z, x: u, t: z.phi ? z.phi(u) : undefined }) : z.phi ? (u) => f({ ...z, x: u, t: z.phi(u) }) * dd12(z.phi, u) : () => NaN; return gl12(g, z.x0, z.x); };
  }
  function item() { if (s.startsWith('∫ ', p)) return integ(); return juxt(); }
  function term() {
    let sg = 1; while (s[p] === '-') { sg = -sg; p++; } const L = [[1, item()]];
    for (;;) { if (s.startsWith(' · ', p)) { p += 3; let k = 1; if (s[p] === '-') { k = -1; p++; } const f = item(); L.push([1, (z) => k * f(z)]); } else if (s.startsWith(' : ', p)) { p += 3; L.push([-1, item()]); } else if (s[p] === ' ' && p + 1 < N && /[\d({|√a-zA-Zπ³⁴∫]/.test(s[p + 1])) { p++; L.push([1, item()]); } else break; }
    return (z) => sg * L.reduce((v, [k, f]) => (k > 0 ? v * f(z) : v / f(z)), 1);
  }
  function expr() { const L = [[1, term()]]; for (;;) { const o = s.slice(p, p + 3); if (o === ' + ' || o === ' - ') { p += 3; L.push([o === ' + ' ? 1 : -1, term()]); } else break; } return L.length === 1 ? L[0][1] : (z) => L.reduce((v, [k, f]) => v + k * f(z), 0); }
  const g0 = group; function bar() { bars++; const e = g0('|', '|'); bars--; return e; }
  const atom0 = atom; atom = function () { if (s[p] === '|') { const e = bar(); return (z) => Math.abs(e(z)); } if (/[({[]/.test(s[p] || '')) { const b = bars; bars = 0; const e = atom0(); bars = b; return e; } return atom0(); };   // eslint-disable-line no-func-assign
  let r = null; try { r = expr(); if (p !== N) r = null; } catch (e) { r = null; } AX12.set(src, r); return r;
}
const GL = [[0, 128 / 225], [0.5384693101056831, 0.47862867049936647], [-0.5384693101056831, 0.47862867049936647], [0.9061798459386640, 0.23692688505618908], [-0.9061798459386640, 0.23692688505618908]];
const gl1 = (g, a, b, n) => { let S = 0; const h = (b - a) / n / 2; for (let i = 0; i < n; i++) for (const [x, w] of GL) S += w * g(a + h * (2 * i + 1 + x)); return S * h; };
/* NaN dacă două împărțiri diferite nu dau același rezultat (în interval este un punct fără sens) */
const gl12 = (g, a, b) => { const p = gl1(g, a, b, 4), q = gl1(g, a, b, 7), w = gl1(g, a, b, 5), e = 1e-7 * Math.max(1e-3, Math.abs(p)); return Math.abs(p - q) <= e && Math.abs(p - w) <= e ? q : NaN; };
/* derivata prin punct: NaN dacă nu e stabilă (aproape de un punct în care funcția nu are sens) */
const ds12 = (f, x) => { const a = dd12(f, x), h = 1e-5 * Math.max(1, Math.abs(x)), b = (8 * (f(x + h) - f(x - h)) - (f(x + 2 * h) - f(x - 2 * h))) / (12 * h); return [a, b]; };
function dd12(f, x) { const h = 1e-4 * Math.max(1, Math.abs(x)); return (8 * (f(x + h) - f(x - h)) - (f(x + 2 * h) - f(x - 2 * h))) / (12 * h); }
const P12 = [0.31, 0.47, 0.83, 1.13, 1.52, 2.17, 2.63, 3.4, 5.3, 9.7, 11.2], Q12 = P12.concat(P12.map((x) => -x));
const eq12 = (a, b) => Math.abs(a - b) <= 2e-6 * Math.max(1, Math.abs(a), Math.abs(b)), fin = (v) => Number.isFinite(v) && Math.abs(v) < 1e11;
const C12 = new Map(), memo12 = (k, f) => { if (!C12.has(k)) C12.set(k, f()); return C12.get(k); };
/* F′ = f în toate punctele în care f are sens; strict: și F trebuie să aibă sens acolo */
const isPrim = (F, f, pos, lax) => memo12('p|' + F + '|' + f + '|' + !!pos + !!lax, () => {
  const A = ax12(F), B = ax12(f); if (!A || !B) return null; let n = 0;
  for (const x of pos ? P12 : Q12) { const v = B({ x }); if (!fin(v)) continue; if (!Number.isFinite(A({ x }))) { if (lax) continue; return false; } const [d, d2] = ds12((u) => A({ x: u }), x), w = A({ x }); if (!Number.isFinite(d)) { if (lax || Number.isFinite(w)) continue; return false; } const tol = 1e-5 * Math.max(1, Math.abs(v), Math.abs(w) * 1e-3); if (Math.abs(d - v) > tol && Math.abs(d2 - v) > tol && Math.abs(d - d2) > 1e-4 * Math.max(1, Math.abs(d))) continue; n++; if (Math.abs(d - v) > tol && Math.abs(d2 - v) > tol) return false; } return n >= 2 ? true : null;
});
const sameF = (a, b, pos, phi) => memo12('s|' + a + '|' + b + '|' + !!pos + '|' + (phi || ''), () => {
  const A = ax12(a), B = ax12(b), Ph = phi ? ax12(phi) : null; if (!A || !B) return null; let n = 0;
  for (const x of pos ? P12 : Q12) { const z = { x, t: Ph ? Ph({ x }) : undefined }, u = A(z), v = B(z); if (!fin(u) || !fin(v)) { if (fin(u) !== fin(v) && !Number.isNaN(u) && !Number.isNaN(v)) return false; continue; } n++; if (!eq12(u, v)) return false; } return n >= 2 ? true : null;
});
/* două expresii cu ∫ sau + C: diferențele pe intervale mici trebuie să coincidă */
const IV12 = [[0.3, 0.45], [0.7, 0.9], [1.05, 1.3], [2.1, 2.35], [3.3, 3.5], [9.6, 9.8]];
const sameI = (a, b, pos, phi) => memo12('i|' + a + '|' + b + '|' + !!pos + '|' + (phi || ''), () => {
  const A = ax12(a), B = ax12(b), Ph = phi ? ax12(phi) : null; if (!A || !B) return null; const ph = Ph ? (x) => Ph({ x }) : null; let n = 0;
  for (const [l, r] of pos ? IV12 : IV12.concat(IV12.map(([p, q]) => [-q, -p]))) { const e = (F, x) => F({ x, x0: l, phi: ph, t: ph ? ph(x) : undefined }), u = e(A, r) - e(A, l), v = e(B, r) - e(B, l); if (!fin(u) || !fin(v) || Math.max(Math.abs(u), Math.abs(v)) > 1e9) continue; n++; if (Math.abs(u - v) > 2e-5 * Math.max(1e-2, Math.abs(u), Math.abs(v)) + 1e-9 * Math.abs(e(B, r))) return false; } return n >= 2 ? true : null;
});
const hasI = (t) => /∫/.test(t.replace(/\(∫ .+? dx\)′/g, '1')), hasC = (t) => /(^|[ (])C\b/.test(t), un12 = (t) => { const m = /^∫ (.+) dx$/.exec(t); if (!m || m[1].includes('∫')) return null; const s = m[1]; if (s[0] === '(' && s[s.length - 1] === ')') { let d = 0; for (let i = 0; i < s.length; i++) { if (s[i] === '(') d++; if (s[i] === ')' && !--d && i < s.length - 1) return s; } return s.slice(1, -1); } return s; };
const intOK = (i, r, pos) => { const f = un12(i), m = /^(.+) \+ C$/.exec(r); return !!f && !!m && isPrim(m[1], f, pos) === true; };
/* egalitatea dintre două bucăți ale unui lanț: null = nu se poate citi */
const link12 = (l, r, pos, phi) => { if (!ax12(l) || !ax12(r)) return null; const i = hasI(l) || hasI(r), c = hasC(l) || hasC(r); if (i || c) { if (!i && !(hasC(l) && hasC(r))) return hasC(l) && hasC(r) ? null : i ? false : null; if ((hasI(l) && !hasI(r) && !hasC(r)) || (hasI(r) && !hasI(l) && !hasC(l))) return false; return sameI(l, r, pos, phi); } return sameF(l, r, pos, phi); };
const chain12 = (L, pos, phi) => L.every((x, i) => !i || link12(L[i - 1], x, pos, phi) === true);
const val12 = (f, x) => { const A = ax12(f); return A ? A({ x }) : NaN; }, n12 = (t) => val12(t, 0), tv12 = (f, t) => { const A = ax12(f); return A ? A({ x: 0, t }) : NaN; };
const simp = gl12, near12 = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a));
const TF12 = { 'Orice funcție continuă pe un interval are primitive': true, 'O funcție care are o primitivă are o infinitate de primitive': true, 'Două primitive ale unei funcții pe un interval diferă printr-o constantă': true, 'Graficele primitivelor se obțin unul din altul prin mutare pe verticală': true, 'Dacă F este o primitivă a lui f, atunci F′ = f': true, 'Dacă f este pozitivă pe un interval, primitivele ei cresc acolo': true,
  'O funcție are o singură primitivă': false, 'Dacă F este o primitivă a lui f, atunci f′ = F': false, 'Toate primitivele unei funcții au aceeași valoare în 0': false, 'Dacă F este o primitivă a lui f, atunci 2F este tot o primitivă a lui f, pentru orice f': false, 'Funcția x^2 + x este o primitivă a lui 2x': false, 'Primitiva unui produs este produsul primitivelor': false };
const stmt12 = (x, pos) => {
  let m = x.fg ? null : /^F\(x\) = (.+)\nf\(x\) = (.+)$/.exec(x.t); if (m) return isPrim(m[1], m[2], pos || /ln x|√/.test(m[1]));
  m = /^\((.+)\)′ = (.+)$/.exec(x.t); if (m && !x.fg) return isPrim(m[1], m[2], false, true);
  if (x.fg) { const pr = [['x', 'cos x'], ['e^x', 'x^2'], ['x^3', '5']]; return pr.every(([f, g]) => { const s = x.t.replace(/f′\(x\)/g, '(' + f + ')′').replace(/f\(x\)/g, '(' + f + ')').replace(/g\(x\)/g, '(' + g + ')'), [l, r] = s.split(' = '); const v = sameI(l, r, true); if (v === null) throw new Error('fg ' + s); return v; }); }
  m = x.t.split(' = '); if (m.length === 2 && /^∫/.test(m[0]) && / \+ C$/.test(m[1])) return intOK(m[0], m[1], pos); if (m.length === 2) return link12(m[0], m[1], pos); return null;
};
const CUT12 = (t) => t.replace(/\*\*/g, '').split(/(?<=[^\d{( ]|\d|\})[.?!;](?:\s|$)|:\s(?=[^\d]*[=∫(])|(?<=[^\d]|\d),\s(?=unde|deci|cu|dar|iar|apoi|pentru|și|adică|altceva)|\s(?:și|deci|devine|este|obținem|iar|cu|dă|apoi|adică|Apoi|Corect|Verificăm|formula|Formula|Folosim|rezultă|spune)\s|,\s/).map((z) => z.trim().replace(/^(?:Deci|Apoi|Atunci|Obținem|Corect:|Verificăm:|deci|cu|La|Avem|Rămâne|Din|Da,) /, '')).filter(Boolean);
let facts12 = 0; const odd12 = new Set();
/* egalitățile din explicații și din paginile „Învață” */
function truths12(text, tag, pos, phi, pre) {
  const t = String(text), P = pos || /x > 0/.test(t); let ph = phi; const m = /(?:^|[ *,])t = ([^,.]+?)(?:\*\*)?(?=,|\.|$| avem| obținem| integrala)/.exec(t); if (!ph && m && ax12(m[1].replace(/\*\*/g, ''))) ph = m[1].replace(/\*\*/g, '');
  CUT12(t).forEach((bit) => {
    const L = bit.replace(/^(#|Aici|Integrala|Panta|Scriem) /, '').split(' = '); if (pre && /^= /.test(bit)) L[0] = L[0].replace(/^= /, ''), L.unshift(pre); if (L.length < 2) return;
    for (let i = 1; i < L.length; i++) { const l = L[i - 1], r = L[i]; if (/^(t|x|C|u|v|a|k|n|J|2J|\d+)$/.test(l) || /(^|[^a-z])[a-zA-Z]′*\((t|x|\d+|−\d+)\)/.test(l + ' ' + r) || !ax12(l) || !ax12(r)) continue; const v = link12(l, r, P, ph); if (v === null) { if (hasI(l + r)) odd12.add(bit); continue; } facts12++; check(v, tag + ' fals (integrale): ' + bit); }
  });
}
const bins12 = {
  wtc: (t) => (/√/.test(t) ? (/√\[\d+ − x\^2\]/.test(t) ? 1 : 2) : / \+ /.test(t) ? 0 : 2),
  wlogb: (t) => { const m = /^\{(.+)\/(.+)\}$/.exec(t); if (/^\{\d+\/(?:\d+ \+ x\^2|x\^2 \+ \d+)\}$/.test(t)) return 1; if (m && !/\^/.test(m[2].replace(/^.*\^(?=x)/, '').replace(/x\^\d \+ .*/, 'x')) | 0) { const f = ax12(m[2]), g = ax12(m[1]), q = [0.4, 0.9, 1.7].map((x) => dd12((u) => f({ x: u }), x) / g({ x })); if (q.every((v) => near12(v, q[0]))) return 0; } return 2; },
  wsubb: (t) => { const F = ['sin x', 'ln x', 'x^2'], ok = F.map((p) => { const f = ax12(t), P = ax12(p); return [0.5, 0.8].every((x) => { const g = (u) => f({ x: u }) / dd12((w) => P({ x: w }), u); return p === 'sin x' ? near12(g(x), g(Math.PI - x)) : p === 'ln x' ? /ln x/.test(t) && !/x/.test(t.replace(/ln x/g, '').replace('x', '')) : /x\^[24]/.test(t) && near12(g(x) * 1, g(-x) * 1); }); }); return ok.filter(Boolean).length === 1 ? ok.indexOf(true) : -1; },
  wuvb: (t) => (/ln x/.test(t) ? 1 : /arctg x/.test(t) ? 2 : /^x[ ·]/.test(t) ? 0 : -1),
  wmet: (t) => { if (/^(x\^3 \+ 2x|\{5\/x\}|e\^x − 3|\{1\/x\^2 \+ 9\}|\{1\/cos\^2 x\}|√x|\{1\/√\[4 − x\^2\]\})$/.test(t)) return 0; if (/^(x e\^x|ln x|x cos x|x\^2 ln x|arctg x|x\^2 e\^x|x sin x)$/.test(t)) return 2; return ['x^2 + 1', 'sin x', 'ln x', 'x^2'].some((p) => { const g = (x) => ax12(t)({ x }) / dd12((w) => ax12(p)({ x: w }), x); return p === 'ln x' ? t === '{ln x/x}' : p === 'sin x' ? near12(g(0.5), g(Math.PI - 0.5)) : near12(g(0.5), g(-0.5)); }) ? 1 : -1; },
  wmb: (t) => ({ 'Derivata poziției': 0, 'Derivata vitezei': 1, 'O primitivă a accelerației': 0, 'O primitivă a vitezei': 2, 'Derivata a doua a poziției': 1, 'Ce arată vitezometrul mașinii': 0, 'Cât de repede se schimbă viteza': 1, 'Locul în care se află corpul': 2, 'Accelerația integrată de două ori': 2 }[t])
};
/* verifică un exercițiu; true = e gata, altfel urmează verificările generale de structură */
function check12(sp, tag) {
  const k = sp.kind || '', q = sp.q, pos = sp.pos, say = (v, t) => check(v === true, tag + ' ' + sp.t + ' ' + k + ' ' + (t || '') + ' | ' + q + ' ' + (sp.eq || '')), one = (f) => { const r = sp.opts.map(f); check(r.every((v, i) => v === (i === sp.a)), tag + ' ' + k + ' ' + q + ' ' + (sp.eq || '') + ' ' + sp.opts.join(' | ') + ' ' + r.join()); };
  const rhs = (t) => t.replace(/^[fFx]\([xt]\) = /, ''), A = sp.a && sp.a.d ? sp.a.n / sp.a.d : null, At = sp.a && sp.a.d ? (sp.a.n < 0 ? '(' + PM.fmtF(sp.a) + ')' : PM.fmtF(sp.a)) : '';
  truths12(sp.why, tag + ' why', pos || sp.t === 'swipe', sp.phi); truths12(sp.hint || '', tag + ' hint', pos, sp.phi); if (pos) check(/x > 0/.test(q), tag + ' lipsește x > 0');
  if (sp.t === 'mc') {
    const P = /F\((\S+)\) = (\S+?)\*\*/.exec(q);
    const R = {
      wder: () => one((o) => isPrim(rhs(sp.eq), rhs(o), /ln x|√/.test(sp.eq), true)), wprim: () => one((o) => isPrim(rhs(o), rhs(sp.eq), /√/.test(sp.eq))), wint: () => one((o) => intOK(sp.eq, o, pos)), wsame: () => one((o) => sameF(rhs(sp.eq), rhs(o))), wsame2: () => one((o) => sameI(sp.eq, o, pos)),
      wundo: () => { const d = /^\(∫ (.+) dx\)′$/.exec(sp.eq); if (d) { const f = un12('∫ ' + d[1] + ' dx'); one((o) => !hasC(o) && sameF(o, f) === true); } else { const g = /^∫ \((.+)\)′ dx$/.exec(sp.eq)[1]; one((o) => / \+ C$/.test(o) && sameF(o.replace(/ \+ C$/, ''), g) === true); } },
      wpoint: () => { check(P && P[1] === (sp.at[0] < 0 ? '−' : '') + Math.abs(sp.at[0]) && P[2] === sp.at[1], tag + ' condiția'); one((o) => isPrim(rhs(o), rhs(sp.eq)) === true && near12(val12(rhs(o), sp.at[0]), n12(sp.at[1]))); },
      wslope: () => { const f = /tangentei este \*\*(.+?)\*\*/.exec(q)[1], m = /M\((\S+); (\S+)\)/.exec(q); one((o) => isPrim(rhs(o), f) === true && near12(val12(rhs(o), n12(m[1])), n12(m[2]))); },
      wmveq: () => { const m = /constantă (\d+), viteza inițială (\d+) și pornește din punctul (\d+)/.exec(q); one((o) => { const f = (t) => tv12(rhs(o), t); return near12(f(0), +m[3]) && near12(dd12(f, 0), +m[2]) && near12(f(2) - 2 * f(1) + f(0), +m[1]); }); },
      wdecay: () => { const m = /= (\S+) · f\(x\)\*\* și f\(0\) = (\d+)/.exec(q), c = n12(m[1]); check(/crește/.test(q) === c > 0, tag + ' sens'); one((o) => near12(val12(rhs(o), 0), +m[2]) && [0.1, 0.4, -0.3].every((x) => { const v = val12(rhs(o), x); return Math.abs(dd12((u) => val12(rhs(o), u), x) - c * v) < 1e-4 * Math.max(1, Math.abs(v)); })); },
      wsubt: () => one((o) => sameI(sp.eq, sp.g, pos, o.replace('t = ', ''))), wsubn: () => { check(q.includes('t = ' + sp.phi + '**'), tag + ' notația'); one((o) => sameI(sp.eq, o, pos, sp.phi)); },
      wuv: () => { const L = /ln x/.test(sp.of) ? /^ln x$/ : /arctg/.test(sp.of) ? /^arctg x$/ : /^(x|\d?x \+ \d+)$/; one((o) => L.test(o.replace('u = ', ''))); say(sp.of.includes(sp.opts[sp.a].replace('u = ', '')) && un12(sp.eq) === sp.of, 'u'); }
    }[k]; check(!!R, tag + ' mc fără regulă ' + k); if (R) R(); return false;
  }
  if (sp.t === 'num') {
    const nums = (re) => { const m = re.exec(q); check(!!m, tag + ' text ' + re); return m ? m.slice(1).map(n12) : []; }, fe = sp.eq ? rhs(sp.eq) : '', ix = (f, a, b) => simp((u) => val12(f, u), a, b), it = (f, a, b) => simp((u) => tv12(f, u), a, b);
    const R = {
      wdval: () => { const [a] = nums(/f′\((\S+)\)/); return near12(dd12((u) => val12(fe, u), a), A); }, wc: () => { const [a, y] = nums(/F\((\S+)\) = (\S+)\. /); return near12(val12(fe.replace(/ \+ C$/, ''), a) + A, y) && / \+ C$/.test(fe); },
      wdiff: () => { const [a, F, b, G, c, H] = nums(/F\((\S+)\) = (\S+), G\((\S+)\) = (\S+) și F\((\S+)\) = (\S+)\. Cât/), [d] = nums(/este G\((\S+)\)\?/); return a === b && c === d && near12(H + G - F, A); },
      wab: () => { const f = /f\(x\) = (.+)\?$/.exec(q)[1], g = ax12(fe.replace(/a(?=x|e|\s|$)/, 'a·').replace('a·x', 'a · x').replace('a·e', 'a · e').replace('a·', 'a')), at = (v) => Q12.every((x) => { const w = val12(f, x), d = dd12((u) => g({ x: u, a: v }), x); return !fin(w) || !fin(d) || Math.abs(w - d) < 1e-5 * Math.max(1, Math.abs(w), Math.abs(g({ x, a: v })) * 1e-3); }); return !!g && at(A) && !at(A + 1); },
      wbox: () => { const m = sp.eq.split(' = '); return intOK(m[0], m[1].replace('▢', At).replace(/\^\{(\d+)\}/g, '^{$1}'), pos); }, wexpn: () => { const f = un12(sp.eq.split(' = ')[0]), r = [0.5, 1.3, 2.4].map((x) => A * x ** (A - 1) / val12(f, x)); return r.every((v) => near12(v, r[0])); },
      wf0: () => { const [b] = nums(/Cât este F\((\S+)\)\?/); return near12(ix(fe, 0, b), A); }, wpval: () => { const [a, y, b] = nums(/F\((\S+)\) = (\S+)\. Cât este F\((\S+)\)\?/); return near12(y + ix(fe, a, b), A); },
      wpc: () => { const [y] = nums(/M\(0; (\S+)\)/), [i, g] = fe.split(' = '); return intOK(i, g) && near12(val12(g.replace(/ \+ C$/, ''), 0) + A, y); },
      wmove: () => { const f = /v\(t\) = (.+) \(metri/.exec(q)[1], [a, b] = nums(/secunda (\d+) și secunda (\d+)/); return near12(it(f, a, b), A) && a < b; }, wbrake: () => { const f = /v\(t\) = (.+) \(metri/.exec(q)[1]; let z = 0; while (tv12(f, z) > 1e-9 && z < 99) z++; return near12(tv12(f, z), 0) && near12(it(f, 0, z), A); },
      wf2: () => { const f = /f″\(x\) = (.+), f′\(0\)/.exec(q)[1], [m, n, x] = nums(/f′\(0\) = (\S+) și f\(0\) = (\S+)\. Cât este f\((\S+)\)/); return near12(n + m * x + simp((u) => (x - u) * val12(f, u), 0, x), A); },
      wrate: () => { const f = /′\(t\) = (.+?) \(/.exec(q)[1], [s] = nums(/(?:sunt|are|costul fix de) (\d+)/), [n] = nums(/(?:după|producerea a) (\d+) /); return near12(s + it(f, 0, n), A); }
    }[k]; check(!!R, tag + ' num fără regulă ' + k); if (R) say(R(), 'răspuns ' + At); return false;
  }
  if (sp.t === 'maze' || sp.t === 'pop') { const C = sp.cells || sp.items, n = sp.n, P = sp.path; check(sp.rule.k === 'wprim' && q.includes('f(x) = ' + sp.rule.f + '**') && new Set(C.map((c) => c.t)).size === C.length, tag + ' structură'); C.forEach((c) => check(isPrim(c.t, sp.rule.f) === !!c.ok, tag + ' ' + sp.t + ' ' + c.t + ' marcat ' + c.ok)); if (P) check(C.length === n * n && P[0] === 0 && P[P.length - 1] === n * n - 1 && P.every((c, i) => !i || Math.abs(c % n - P[i - 1] % n) + Math.abs(Math.floor(c / n) - Math.floor(P[i - 1] / n)) === 1) && C.every((c, i) => c.ok === P.includes(i)), tag + ' drum'); else { const T = C.filter((c) => c.ok).length; check(C.length === 9 && T >= 3 && T <= 6, tag + ' câte baloane ' + T); } return true; }
  if (sp.t === 'swipe') { const T = sp.items.filter((x) => x.ok).length; check(sp.items.length === 6 && T >= 2 && T <= 4 && new Set(sp.items.map((x) => x.t)).size === 6, tag + ' structură'); const po = /x > 0/.test(sp.hint + q); sp.items.forEach((x) => { const v = x.tf !== undefined ? TF12[x.t] : stmt12(x, po); check(v === !!x.ok, tag + ' swipe ' + x.t + ' marcat ' + x.ok + ', calculat ' + v); }); return true; }
  const pairOK = (a, b) => (/^∫/.test(a) ? intOK(a, b, pos) : /^∫/.test(b) ? intOK(b, a, pos) : null);
  if (sp.t === 'memory') { const all = sp.pairs.flat(), ok = (a, b) => { const v = pairOK(a, b); return v === null ? isPrim(a, b, false) === true || (/√|ln x/.test(a + b) && isPrim(a, b, true) === true) : v; }; check((sp.pairs.length === 4 || sp.pairs.length === 6) && new Set(all).size === all.length, tag + ' structură'); sp.pairs.forEach((p, i) => sp.pairs.forEach((r, j) => check(ok(p[0], r[1]) === (i === j), tag + ' perechi ' + p[0] + ' ~ ' + r[1]))); return true; }
  if (sp.t === 'match') {
    check(sp.pairs.length === 4 && new Set(sp.pairs.flat()).size === 8, tag + ' structură');
    const nm = (f) => ({ 'semnul integralei': '∫', 'arată variabila': 'dx', 'constanta de integrare': 'C', 'funcția integrată': sp.of[0], 'o primitivă': sp.of[1] }[f]), ok = { wpairF: (a, b) => { const v = pairOK(a, b); return v === null ? isPrim(b, a, /√/.test(a)) === true : v; }, weqm: (a, b) => sameF(a, b, true) === true, wnames: (a, b) => nm(b) === a, wdt: (a, b) => isPrim(a.replace('t = ', ''), b.replace('dt = ', '').replace(/ ?dx$/, '') || '1', true) === true }[k];
    if (k === 'wnames') say(isPrim(sp.of[1], sp.of[0]) && q.includes('∫ ' + (un12(q.slice(q.indexOf('∫'), q.indexOf(' dx') + 3)) === sp.of[0] ? q.slice(q.indexOf('∫') + 2, q.indexOf(' dx')) : '?') + ' dx = ' + sp.of[1] + ' + C'), 'nume'); sp.pairs.forEach((p) => sp.pairs.forEach((r) => check(!!ok && ok(p[0], r[1]) === (p === r), tag + ' pereche ' + p[0] + ' ~ ' + r[1]))); return true;
  }
  const line12 = (t, c) => { let m; if ((m = /^(?:t = .+, )?dt = (.*?) ?dx$/.exec(t))) return isPrim(sp.phi, m[1] || '1', true) === true; if ((m = /^u = (.+), dv = (.*?) ?dx$/.exec(t))) { c.u = m[1]; c.dv = m[2] || '1'; return sameF('(' + c.u + ') · (' + c.dv + ')', c.of, true) === true; } if ((m = /^du = (.*?) ?dx, v = (.+)$/.exec(t))) return !!c.u && isPrim(c.u, m[1] || '1', true) === true && isPrim(m[2], c.dv, true) === true; if (/^= /.test(t)) { const e = t.slice(2).replace(/, cu t = .+$/, ''); return (!/t/.test(e.replace(/a?r?c?c?tg/g, '')) || !!sp.phi) && (hasI(e) || hasC(e)) && sameI('∫ (' + c.of + ') dx', e, c.pos, sp.phi) === true; } return null; };
  if (sp.t === 'order') {
    const T = sp.tiles; check(T.length >= 3 && new Set(T).size === T.length, tag + ' structură');
    if (k === 'wsteps') { const c = { of: sp.of, pos }; T.forEach((t) => check(line12(t, c) === true, tag + ' pas ' + t)); say(q.includes('∫ ') && un12(q.slice(q.indexOf('∫'), q.indexOf(' dx') + 3)) === sp.of && (!sp.phi || q.includes('t = ' + sp.phi + '**')) && / \+ C$/.test(T[T.length - 1]) && !hasI(T[T.length - 1]), 'enunț'); }
    else if (k === 'wpsteps') { const f = /lui f\(x\) = (.+) cu F\((\S+)\) = (\S+)\. /.exec(q), F = rhs(T[4]), c = n12(T[3].replace('C = ', '')), [l, r] = T[2].split(' + C = '); say(un12(rhs(T[0])) === f[1] && intOK(rhs(T[0]), rhs(T[1])) && near12(val12(rhs(T[1]).replace(/ \+ C$/, ''), n12(f[2])), n12(l)) && r === f[3] && near12(n12(l) + c, n12(r)) && isPrim(F, f[1]) === true && near12(val12(F, n12(f[2])), n12(f[3])), 'pași'); }
    else if (k === 'wf2s') { const f = /f″\(x\) = (.+), f′\(0\) = (\d+) și f\(0\) = (\d+)/.exec(q), g = T.map((t) => t.replace(/^f′?\(x\) = /, '')), z = (t) => t.replace(/ \+ C$/, ''); say(isPrim(z(g[0]), f[1]) && isPrim(g[1], f[1]) && val12(g[1], 0) === +f[2] && isPrim(z(g[2]), g[1]) && val12(g[3], 0) === +f[3] && isPrim(g[3], g[1]) && hasC(g[0]) && hasC(g[2]), 'pași'); }
    else { const dn = /\*\*derivata\*\*/.test(q); check(dn || (/\*\*primitivă\*\*/.test(q) && q.includes('**' + T[0] + '**')), tag + ' enunț'); T.forEach((t, i) => i && check((dn ? isPrim(T[i - 1], t) : isPrim(t, T[i - 1])) === true, tag + ' scară ' + T[i - 1] + ' → ' + t)); } return true;
  }
  if (sp.t === 'bug') {
    const L = sp.lines; check(Number.isInteger(sp.bad) && sp.bad > 0 && sp.bad < L.length, tag + ' bug');
    if (k === 'wbug') { const F = rhs(L[0]), g = L.map((t) => t.replace(/^F′\(x\) = /, '')), f = /f\(x\) = (.+)$/.exec(L[L.length - 1])[1], ok = [true, sameF('(' + F + ')′', g[1], true) === true || isPrim(F, g[1], true) === true, isPrim(F, g[2], true) === true]; say(ok[1] && ok.indexOf(false) === sp.bad && f === g[2], ok.join()); }
    else { const f = un12(L[0]), c = { of: f, pos: pos || /ln x/.test(f) }, ok = L.map((t, i) => (i ? line12(t, c) : true)); say(!!f && ok.every((v) => v !== null) && ok.indexOf(false) === sp.bad && (!sp.phi || !/t = /.test(L[1]) || L[1].includes('t = ' + sp.phi)), ok.join() + ' ' + L.join(' ; ')); } return true;
  }
  if (sp.t === 'multi') { say(q.includes('f(x) = ' + sp.of + '?') && sp.ans.length > 0 && sp.ans.length < sp.opts.length && new Set(sp.opts).size === sp.opts.length, 'structură'); sp.opts.forEach((o, i) => check((isPrim(o, sp.of) === true) === sp.ans.includes(i), tag + ' primitivă ' + o)); return true; }
  if (sp.t === 'bins') { const f = k === 'wfam' ? (t) => { const w = sp.bins.map((b) => isPrim(t, b.l, /√/.test(b.l)) === true); return w.filter(Boolean).length === 1 ? w.indexOf(true) : -1; } : bins12[k]; check(!!f && sp.bins.length === 3 && sp.items.length === 6 && new Set(sp.items.map((i) => i.t)).size === 6 && new Set(sp.items.map((i) => i.b)).size >= 2, tag + ' bins structură'); sp.items.forEach((i) => check(f(i.t) === i.b, tag + ' cutia ' + i.t + ' în ' + i.b + ' dar ' + f(i.t))); return true; }
  if (sp.t === 'wheels') { const c = []; sp.w[0].forEach((a) => sp.w[1].forEach((n) => sp.w[2].forEach((r) => { if (intOK('∫ ' + (a === '1' ? '' : a) + 'x^{' + n + '} dx', r + ' + C')) c.push(1); }))); const [l, r] = sp.ans.split(' = '); check(sp.form === 'int' && sp.w.every((w) => w.length === 4 && new Set(w).size === 4) && c.length >= 1 && c.length <= 8 && intOK(l, r), tag + ' roți ' + sp.ans + ' ' + c.length); return true; }
  if (sp.t === 'domino') { const D = sp.dom; check(!!sp.ask && !!sp.nope && D.length >= 4 && D.every((p, i) => !i || isPrim(D[i - 1][1], p[0], false, true) === true) && D.every((p, i) => D.every((r, j) => j === i + 1 || j === 0 || isPrim(p[1], r[0], false, true) !== true)), tag + ' domino ' + D.join(' | ')); return true; }
  if (sp.t === 'updown') { check(sp.rounds.length === 5 && sp.labels.length === 3 && sp.rounds.every((r) => { const V = []; for (let i = 0; i <= 40; i++) V.push(r.c.reduce((s, c, j) => s + c * (r.a + (r.b - r.a) * i / 40) ** j, 0)); const mn = Math.min(...V), mx = Math.max(...V), kk = mn > -1e-9 ? 0 : mx < 1e-9 ? 1 : 2; return r.a < r.b && r.a >= -5 && r.b <= 5 && kk === r.k && (kk !== 2 || (mn < -0.4 && mx > 0.4)) && Math.max(Math.abs(mn), Math.abs(mx)) >= 0.5; }), tag + ' grafice ' + JSON.stringify(sp.rounds)); return true; }
  if (sp.t === 'pickg') { const f = sp.f, D = (c) => c.slice(1).map((v, i) => v * (i + 1)), z = (a) => { const b = a.slice(); while (b.length && Math.abs(b[b.length - 1]) < 1e-9) b.pop(); return b; }, eqL = (a, b) => a.length === b.length && a.every((v, i) => near12(v, b[i])); check(sp.opts.length === 4 && new Set(sp.opts.map((o) => z(o).join())).size === 4 && sp.opts.every((o, i) => eqL(z(D(o)), z(f)) === (i === sp.a)), tag + ' alege graficul ' + JSON.stringify([f, sp.opts])); return true; }
  if (sp.t === 'lift') { const P = /M\((\S+); (\S+)\)/.exec(q), v = sp.c.reduce((s, c, j) => s + c * sp.x ** j, 0); check(P && n12(P[1]) === sp.x && n12(P[2]) === sp.y && near12(v + sp.C, sp.y) && near12(val12(sp.tx, sp.x), v) && near12(val12(sp.tx, 2.5), sp.c.reduce((s, c, j) => s + c * 2.5 ** j, 0)) && sp.C !== 0 && Number.isInteger(sp.C) && Math.abs(sp.C) <= 9 && Math.abs(sp.y) <= 9 && Math.abs(sp.x) <= 4, tag + ' lift ' + q); return true; }
  if (sp.t === 'bingo') { const on = sp.calls.map((c) => c.k), won = (L) => LINES3.some((l) => l.every((i) => L.includes(i))); check(sp.cells.length === 9 && new Set(sp.cells).size === 9 && sp.calls.length === 5 && new Set(on).size === 5 && won(on) && !won(on.slice(0, 4)), tag + ' bingo structură'); sp.calls.forEach((c) => sp.cells.forEach((F, i) => check(intOK(c.f, F + ' + C', pos) === (i === c.k), tag + ' bingo ' + c.f + ' ~ ' + F))); return true; }
  if (sp.t === 'atelier') { const S = sp.steps, ph = sp.phi, f = un12(sp.eq), g = S[2].o[S[2].k], ck = (i, fn) => S[i].o.forEach((o, j) => check(fn(o) === (j === S[i].k), tag + ' atelier pasul ' + i + ' ' + o + ' | ' + sp.eq)); check(S.length === 4 && S.every((s) => s.o.length === 3 && new Set(s.o).size === 3) && !!f, tag + ' atelier'); ck(0, (o) => o === 't = ' + ph && sameI(sp.eq, g, pos, ph) === true); ck(1, (o) => isPrim(ph, o.replace('dt = ', '').replace(/ ?dx$/, '') || '1', true) === true); ck(2, (o) => sameI(sp.eq, o, pos, ph) === true); ck(3, (o) => intOK(sp.eq, o, pos)); return true; }
  if (sp.t === 'parts') { const c = sp.cards, D = (t) => (/^(.*?) ?dx$/.exec(t) ? /^(.*?) ?dx$/.exec(t)[1] || '1' : null), good = arrange(c, 4).filter(([u, dv, du, v]) => !/dx$/.test(u) && !/dx$/.test(v) && D(dv) !== null && D(du) !== null && sameF('(' + u + ') · (' + D(dv) + ')', sp.of, true) === true && isPrim(u, D(du), true) === true && isPrim(v, D(dv), true) === true); check(new Set(c).size === c.length && good.length === 1 && good[0].join() === sp.ans.join() && un12(sp.eq) === sp.of && sameI(sp.eq, sp.res, pos) === true && intOK(sp.eq, sp.F, pos), tag + ' părți ' + c.join(' | ') + ' bune ' + good.length + ' ' + sp.res); return true; }
  if (sp.t === 'road' || sp.t === 'tank') { const w = sp.v || sp.r, f = /\((?:t)\) = (.+?)\*\*/.exec(q)[1], ok = [0.5, 1, 2.5].every((t) => near12(tv12(f, t), w.reduce((s, z) => s + z[0] * t ** z[1], 0))), I12 = (n) => simp((u) => tv12(f, u), 0, n); if (sp.t === 'road') say(ok && q.includes('de la metrul ' + sp.x0 + ' ') && q.includes('după **' + PM.pl(sp.T, 'secundă', 'secunde') + '**') && near12(sp.x0 + I12(sp.T), sp.D) && Number.isInteger(sp.D) && sp.D < sp.max && sp.max % 10 === 0 && sp.max <= 100, 'drum'); else say(ok && (sp.v0 ? q.includes('sunt ' + PM.pl(sp.v0, 'litru', 'litri')) : /gol/.test(q)) && q.includes('**' + PM.pl(sp.goal, 'litru', 'litri') + '**') && near12(sp.v0 + I12(sp.n), sp.goal) && sp.n >= 2 && sp.n <= sp.max, 'rezervor'); return true; }
  if (sp.t === 'fill') return false;
  check(false, tag + ' tip fără regulă ' + sp.t); return true;
}
/* ---------- sfârșit clasa a 12-a ---------- */

/* egalitățile și inegalitățile dintr-un text explicativ („√49 = 7, pentru că 7^2 = 49”): fiecare bucată care se poate calcula trebuie să fie adevărată */
let facts = 0;
/* partea întreagă: [2,7], [−√5], [{7/3}] (o paranteză dreaptă cu un singur număr înăuntru) devine întregul ei */
const flo = (t) => t.replace(/(?<![√\d^)\]])\[(−?(?:\d+(?:,[\d()]+)?|√\d+|\{\d+\/[\d,]+\}))\]/g, (m, x) => { const v = numOf(x); return v === null ? m : String(Math.floor(v + 1e-12)).replace('-', '−'); });
function truths(text, tag) {
  String(text).replace(/\*\*|\[\[|\]\]/g, '').replace(/\d+ : \d+ = \d+(?=,? (?:cu )?rest)/g, '').split(/[.;]\s|(?<=\S):\s|\.$|,\s|\s(?:și|deci|adică|sau|dar|că|dacă|este|iar|cu)\s|^#\s/).forEach((bit) => {
    const ps = bit.trim().split(/\s*([=<>≠≈≤≥])\s*/); if (ps.length < 3) return;
    for (let k = 0; k + 2 < ps.length; k += 2) {
      const l = numOf(flo(ps[k])), rr = numOf(flo(ps[k + 2])), op = ps[k + 1]; if (l === null || rr === null) continue; facts++;
      check(op === '=' ? near(l, rr) : op === '≠' ? !near(l, rr) : op === '≈' ? Math.abs(l - rr) <= 0.5 || [10, 100, 1000].some((p) => rr % p === 0 && rndTo(l, p) === rr) : op === '≤' ? l <= rr + 1e-12 : op === '≥' ? l >= rr - 1e-12 : op === '<' ? l < rr - 1e-12 : l > rr + 1e-12, tag + ' fals în explicație: ' + bit);
    }
  });
}

/* ---------- generatoare ---------- */
const bank = [];
function strs(o, out = []) { if (typeof o === 'string') out.push(o); else if (Array.isArray(o)) o.forEach((x) => strs(x, out)); else if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k !== 'a' || typeof o.a === 'string') strs(o[k], out); }); return out; }
const inIv = (s, v) => (s.a === null || (s.ca ? v >= s.a : v > s.a)) && (s.b === null || (s.cb ? v <= s.b : v < s.b));
const TXT = new Set();   /* texte verificate deja: același text dă același rezultat */
function validate(name, lvl, seed, sp) {
  const tag = name + ':' + lvl + ':' + seed;
  check(sp && typeof sp.q === 'string' && sp.q.length > 3, tag + ' q');
  check(typeof sp.why === 'string' && sp.why.length > 8, tag + ' why');
  truths(sp.why, tag); if (sp.hint) truths(sp.hint, tag);
  strs(sp).forEach((s) => { if (TXT.has(s)) { ok += 3; return; } const b0 = bad; check(!/NaN|undefined|\[object|Infinity/.test(s), tag + ' text: ' + s); const h = PM.m(s); check(!/class=|="|">/.test(h.replace(/<[^<>]*>/g, '')), tag + ' cod rămas în text: ' + s); check(!/[{}|⟨⟩]/.test(h.replace(/<span class="br">.<\/span>/g, '').replace(/<[^>]+>/g, '')), tag + ' acolade: ' + s); if (bad === b0) TXT.add(s); });
  if (sp.t === 'target' && sp.base) { const E = sp.sol.split(/ [·:] /), O = sp.sol.match(/ [·:] /g).map((o) => o.trim()), e = E.map((t) => +/^(\d+)\^\{(\d+)\}$/.exec(t)[2]), C = sp.cards.slice(); check(E.every((t) => t.startsWith(sp.base + '^')) && e.every((x) => { const i = C.indexOf(x); if (i >= 0) C.splice(i, 1); return i >= 0; }) && near(numOf(sp.sol) / sp.base ** sp.goal, 1) && !sp.cards.includes(sp.goal) && O.every((o) => sp.ops.includes(o)), tag + ' puteri combinate ' + sp.sol); return; }
  if (/^c[56]|^r[56]\./.test(name)) { check5(sp, tag); if (TYPES5[sp.t]) { TYPES5[sp.t](sp, tag); return; } }
  if (/^c6|^r6\./.test(name)) { check6(sp, tag); if (TYPES6[sp.t]) { TYPES6[sp.t](sp, tag); if (sp.t !== 'mach') return; sp = Object.assign({}, sp, { t: 'mc' }); } }
  if (/^y[A-Z]|^r11\./.test(name)) { check11(sp, tag); if (TYPES11[sp.t]) { TYPES11[sp.t](sp, tag); return; } if (sp.t === 'bins' && /^y/.test(sp.kind || '')) { check(sp.bins.length === 3 && sp.items.length >= 5 && sp.items.length <= 8 && new Set(sp.items.map((i) => i.t)).size === sp.items.length && new Set(sp.items.map((i) => i.b)).size >= 2, tag + ' bins structură'); return; } }
  if (sp.kind === 'yfloor') sp = Object.assign({}, sp, { eq: undefined });   /* [x] nu este o paranteză de calcul; verificat în check11 */
  if (/^w[A-Z]|^r12\./.test(name) && check12(sp, tag)) return;
  if (!/^w[A-Z]|^r12\./.test(name)) check10(sp, tag); if (TYPES10[sp.t]) { TYPES10[sp.t](sp, tag); return; }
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
    if (sp.kind === 'radlet') check(sp.q.includes(sp.of + ' pentru x ' + (sp.neg ? '<' : '>') + ' 0') && only(sp, (o) => [1, 1.7, 2.9].every((u) => { const X = (t) => ax12(t)({ x: sp.neg ? -u : u }); return near(X(o), X(sp.of)); })), tag + ' radical cu literă ' + sp.of + ': ' + sp.opts.join(' | '));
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
    sp.items.forEach((x) => { check(/^(sense|cop|root|limeq)$/.test(sp.rule.k) || numOf(x.t) !== null || /π/.test(x.t), tag + ' balon text ' + x.t); check(MAZE[sp.rule.k](x.t, sp.rule) === x.ok, tag + ' balon ' + sp.rule.k + ' ' + x.t + ' marcat ' + x.ok); }); if (sp.rule.v) check(sp.q.includes(String(sp.rule.v)), tag + ' regula din text'); if (sp.rule.s) check(sp.q.includes(sp.rule.s + '.'), tag + ' mulțimea din text');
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
    const K = sp.ord || 2, c = PM.val(sp.a.c || PM.F(1)), r = sp.a.r.n, v = numOf(sp.eq2 || sp.eq); check(sp.a.r.d === 1 && v !== null && near(v, c * r ** (1 / K)), tag + ' rad ' + (sp.eq || sp.eq2) + ' nu este ' + c + '√' + r);
    if (sp.coef) { check(Math.abs(c) >= 2 && Number.isInteger(c), tag + ' coeficient ' + c); for (let k = 2; k ** K <= r; k++) check(r % (k ** K) !== 0, tag + ' se mai poate scoate din √' + r); }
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
      let v; if (x.idx) v = idx(...x.t.split(' = ')); else if (x.tf !== undefined) v = TF11[x.t]; else if (x.law) v = law(x.t); else if (x.sol) v = sat(x.sol.eq, PM.F(x.sol.x)) && x.t === x.sol.eq + '\n' + 'x = ' + PM.fmtDec(PM.F(x.sol.x)) || (sat(x.sol.eq, PM.F(x.sol.x)) === null ? null : false);
      else if (x.imp) { let all = true, n = 0; for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) if (sat(put(x.imp[0], [a, b, 1]))) { n++; if (sat(put(x.imp[1], [a, b, 1])) !== true) all = false; } v = n > 10 ? all : null; } else v = stmt(x.t);
      check(v === !!x.ok, tag + ' swipe ' + x.t + ' marcat ' + x.ok + ', calculat ' + v);
    });
  } else if (sp.t === 'maze') {
    const n = sp.n, P = sp.path, f = MAZE[sp.rule.k]; check(sp.cells.length === n * n && P[0] === 0 && P[P.length - 1] === n * n - 1 && new Set(P).size === P.length && new Set(sp.cells.map((c) => c.t)).size === n * n, tag + ' maze structură ' + sp.cells.map((c) => c.t).join(' | '));
    check(P.every((c, i) => !i || Math.abs(c % n - P[i - 1] % n) + Math.abs(Math.floor(c / n) - Math.floor(P[i - 1] / n)) === 1), tag + ' maze drum');
    sp.cells.forEach((c, i) => { check(c.ok === P.includes(i), tag + ' maze căsuță'); check(numOf(c.t) !== null || c.t === 'π' || /^(aptri|gptri|conv)$/.test(sp.rule.k), tag + ' maze text ' + c.t); check(f(c.t, sp.rule) === c.ok, tag + ' maze ' + sp.rule.k + ' ' + c.t + ' marcat ' + c.ok); }); if (sp.rule.v || sp.rule.r) check(sp.q.includes(String(sp.rule.v || '√' + sp.rule.r)), tag + ' maze regula din text');
  } else if (sp.t === 'memory') {
    const all = sp.pairs.flat(); check((sp.pairs.length === 4 || sp.pairs.length === 6) && new Set(all).size === all.length, tag + ' memory structură ' + all.join(' | '));
    const v = sp.pairs.map((p) => p.map((t) => numOf(t.replace(/^(\d+)%$/, '{$1/100}'))));
    if (sp.kind === 'inv') { check(v.every((p) => p[0] !== null && p[1] !== null && near(p[0] * p[1], 1)), tag + ' memory inverse ' + sp.pairs.join(' | ')); const f = v.flat(); check(new Set(f.map((x) => x.toFixed(9))).size === f.length, tag + ' memory inverse repetate ' + sp.pairs.join(' | ')); }
    else if (sp.kind === 'conj') { check(sp.pairs.every((p) => ratT('(' + p[0] + ') · (' + p[1] + ')') && ratT('(' + p[0] + ')^2 · (' + p[1] + ')^2')), tag + ' memory conjugate'); sp.pairs.forEach((p, i) => sp.pairs.forEach((q, j) => { if (i !== j) check(!p[0].split(/ [+−] /).sort().join() || p[0].split(/ [+−] /).sort().join() !== q[1].split(/ [+−] /).sort().join(), tag + ' memory două conjugate'); })); }
    else { check(v.every((p) => p[0] !== null && p[1] !== null && near(p[0], p[1])), tag + ' memory perechi ' + sp.pairs.join(' | ')); check(new Set(v.map((p) => p[0].toFixed(9))).size === v.length, tag + ' memory valori repetate ' + sp.pairs.join(' | ')); }
  } else if (sp.t === 'fill') {
    const slots = sp.eqs.join('').split('▢').length - 1, good = new Set();
    arrange(sp.tiles, slots).forEach((L) => { let k = 0; const ok = sp.eqs.every((e) => { const s = e.replace(/log_▢/g, () => 'log_{' + L[k++] + '}').replace(/▢/g, () => L[k++]); if (sp.kind === 'zifill') return near(numOf(s.split(' = ')[1]), numOf(s.split(' = ')[1].split(' · ')[0]) * (1 + sp.v[0] / 100) ** sp.v[1]) && sp.q.includes(Math.abs(sp.v[0]) + '%') && sp.q.includes('timp de ' + sp.v[1] + ' ani') && /scad cu/.test(sp.q) === sp.v[0] < 0; return FILL11[sp.kind] ? FILL11[sp.kind](sp, s) : sat(s) === true; }); if (ok) good.add(L.join('|')); });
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
    if (sp.kind === 'expo') { const [l, r] = sp.eq.replace(/x/g, '3').replace('▢', String(sp.a.n).replace('-', '−')).split(' = ').map(numOf); check(l !== null && r !== null && Math.abs(l / r - 1) < 1e-9 && sp.a.d === 1, tag + ' exponent ' + sp.eq); }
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
    if (/[√|]|\^\{|\^−/.test(sp.eq || '') && !/▢|x|…/.test(sp.eq)) check(numOf(sp.eq) !== null && near(numOf(sp.eq), PM.val(sp.a)), tag + ' radical ' + sp.eq);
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
    if (sp.kind !== 'ysteps' && sp.tiles.some((x) => /^= /.test(x))) check(sp.tiles.every((x, i) => /^= /.test(x) === i > 0), tag + ' primul pas nu e expresia din enunț');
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
    if (sp.kind === 'prop') sp.pairs.forEach((p) => { const [l, r] = p[0].split(' = '), P = /\(.*\)/; check(sat(p[0]) === true, tag + ' proprietate ' + p[0]); const w = r === '0' ? 'număr opus' : r === '1' ? 'număr invers' : / (\+ 0|· 1)$/.test(l) ? 'element neutru' : P.test(l) && P.test(r) ? 'asociativitate' : P.test(l) ? 'distributivitate' : 'comutativitate'; check(w === p[1], tag + ' numele proprietății ' + p.join(' : ')); });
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
    if (/^(powrule|dmbin|b25|b39|primes|cdbin)$/.test(sp.kind)) return;   /* clasa a 6-a: verificate în check6 */
    if (sp.kind === 'round') { const pp = 10 ** ORDQ[/la (zeci|sute|mii) /.exec(sp.q)[1]]; sp.items.forEach((i) => check(rndTo(nq(i.t), pp) === nq(sp.bins[i.b].l), tag + ' bins rotunjire ' + i.t)); return; }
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
/* CHECK_ONLY=^z verifică doar generatoarele și lecțiile al căror nume se potrivește (pentru lucru; la sfârșit se rulează tot) */
const ONLY = process.env.CHECK_ONLY ? new RegExp(process.env.CHECK_ONLY) : null;
for (const [gi, name] of Object.keys(G).entries()) {
  if (!mine(gi) || (ONLY && !ONLY.test(name))) continue;
  for (let lvl = 0; lvl <= 2; lvl++) for (let seed = 1; seed <= 250; seed++) {
    let sp;
    try { sp = G[name](PM.rng(seed * 977 + lvl), lvl); } catch (e) { check(false, name + ':' + lvl + ':' + seed + ' excepție ' + e.message); continue; }
    validate(name, lvl, seed, sp); count++;
  }
}

/* ---------- conținut ---------- */
if (content && content.build) {
  for (const [li, id] of content.allIds().entries()) if (mine(li) && (!ONLY || ONLY.test(id))) for (let seed = 1; seed <= 40; seed++) {
    let L; try { L = content.build(id, PM.rng(seed)); } catch (e) { check(false, id + ' excepție ' + e.message); continue; }
    check(L && L.exercises.length === (id.endsWith('.test') || id.endsWith('.skip') ? 10 : 7), id + ' număr de exerciții');
    if (!L) continue;
    L.exercises.forEach((sp, i) => validate(id + '#' + i, sp.rar, seed, sp)); built++;
  }
}
if (content) for (const g of content.grades()) content.CLASSES[g].chapters.forEach((k) => k.sections.forEach((s) => s.circles.forEach((c) => c.learn.forEach((pg, i) => { truths(pg.p, c.id_full + ' pagina ' + (i + 1)); [pg.title, pg.p].concat(pg.rows || []).forEach((x) => check(!/class=|="|">/.test(PM.m(x || '').replace(/<[^<>]*>/g, '')), c.id_full + ' cod rămas în text: ' + x)); (pg.rows || []).forEach((x) => { truths(x, c.id_full + ' pagina ' + (i + 1)); check(!/[{}|⟨⟩]/.test(PM.m(x).replace(/<span class="br">.<\/span>/g, '').replace(/<[^>]+>/g, '')), c.id_full + ' acolade ' + x); }); }))));
if (content && content.CLASSES[12] && (!ONLY || ONLY.test('r12.')) && mine(0)) content.CLASSES[12].chapters.forEach((k) => k.sections.forEach((s) => s.circles.forEach((c) => c.learn.forEach((pg, i) => { const T = c.id_full + ' pagina ' + (i + 1); truths12(pg.p, T); let pre = null, phi; (pg.rows || []).forEach((x) => { const m = /(?:^|, |cu )t = (.+)$/.exec(x); if (m && ax12(m[1].split(', ')[0])) phi = m[1].split(', ')[0]; truths12(x, T, true, phi, pre); const e = x.replace(/^# /, '').split(/, (?:t|u) = /)[0].split(' = '); pre = ax12(e[e.length - 1].replace(/^= /, '')) ? e[e.length - 1].replace(/^= /, '') : null; }); }))));
if (odd12.size && ONLY) console.log([...odd12].slice(0, 40).join('\n'));
if (content && content.validate) { const errs = content.validate(); errs.forEach((e) => check(false, 'conținut: ' + e)); check(errs.length === 0, 'conținut valid'); }

console.log('@@' + JSON.stringify({ ok, bad, count, built, facts, gens: Object.keys(G).length, fails }));
if (bad) process.exit(1);
