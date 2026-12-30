// Verificări pentru Parcurs: aritmetica din lib.js, generatoarele din gens.js și structura conținutului (js/parcurs/content*.js).
// Rulează cu: npm run check:parcurs
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
/* Verificările se împart în bucăți independente, rulate în paralel (aceleași verificări, mai repede). O bucată: CHECK_PART=0/4 node scripts/check-parcurs.mjs */
const [PART, PARTS] = (process.env.CHECK_PART || '').split('/').map(Number);
if (!PARTS) {
  const n = Math.max(1, Math.min(6, os.cpus().length - 2)), self = fileURLToPath(import.meta.url);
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
  const peek = () => s[i];
  /* putere: 3^2, (…)^2, √5^2 */
  function num() { let v = base(); while (s[i] === '^') { const m = /^\^(?:\{(\d+)\}|(\d))/.exec(s.slice(i)); if (!m) throw new Error('exponent'); i += m[0].length; let r = O.one; for (let k = 0; k < +(m[1] || m[2]); k++) r = O.mul(r, v); v = r; } return v; }
  function base() {
    if (s[i] === '√') { i++; if (s[i] !== '[') return O.sqrt(base()); let d = 0, j = i; do { if (s[j] === '[') d++; if (s[j] === ']') d--; j++; } while (d > 0 && j < s.length); const inner = s.slice(i + 1, j - 1); i = j; return O.sqrt(evalExpr(inner.replace(/-/g, '−'), O)); }
    if (s[i] === '(' || s[i] === '[') { const e = s[i] === '(' ? ')' : ']'; i++; const v = add(); if (s[i] !== e) throw new Error('paranteză'); i++; return v; }
    if (s[i] === '|') { i++; const v = add(); if (s[i] !== '|') throw new Error('modul'); i++; return O.abs(v); }
    if (s[i] === '{') {
      const j = s.indexOf('}', i), body = s.slice(i + 1, j); i = j + 1;
      const [a, b] = body.split('/'); const ev = (t) => evalExpr(t, O);
      const q = O.div(ev(a.replace(/-/g, '−')), ev(b.replace(/-/g, '−'))); return s[i] === '√' ? O.mul(q, num()) : q;
    }
    /* zecimală periodică: 0,(3)  2,(05)  0,2(35) */
    const mp = /^\d+,\d*\(\d+\)/.exec(s.slice(i)); if (mp) { i += mp[0].length; return O.of(PM.parseAnswer(mp[0]).f); }
    const m = /^\d+(,\d+)?/.exec(s.slice(i)); if (!m) throw new Error('număr la ' + s.slice(i));
    i += m[0].length; const whole = O.of(PM.parseAnswer(m[0]).f);
    /* număr mixt: 4{1/3} = 4 + 1/3 (semnul minus din față se aplică întregului număr mixt) */
    if (s[i] === '{' && !m[1]) { const j = s.indexOf('}', i), body = s.slice(i + 1, j); i = j + 1; const [a, b] = body.split('/'); return O.add(whole, O.div(evalExpr(a, O), evalExpr(b, O))); }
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
  const sx = x === undefined ? '' : '(' + PM.fmtDec(x).replace('-', '−') + ')', ps = cond.replace(/x/g, sx).split(/\s*([=<>≤≥])\s*/), vs = ps.filter((_, i) => i % 2 === 0).map(numOf);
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
    if (sp.opts.some((o) => /√/.test(o)) && sp.kind !== 'eqs') { const f = sp.opts.map(numOf); if (f.every((v) => v !== null)) check(f.filter((v) => near(v, f[sp.a])).length === 1, tag + ' radicali egali: ' + sp.opts.join(' | ')); }
  } else if (sp.t === 'interval') {
    for (let x = -14; x <= 14; x++) check(sat(sp.cond, PM.F(x, 2)) === inIv(sp, x / 2), tag + ' interval ' + sp.cond + ' la ' + x / 2);
    const cq = /∣ (.+)⟩/.exec(sp.q); if (cq) for (let x = -14; x <= 14; x++) check(sat(cq[1], PM.F(x, 2)) === inIv(sp, x / 2), tag + ' interval, textul ' + cq[1]);
    check((sp.a === null || sp.a >= sp.min) && (sp.b === null || sp.b <= sp.max) && !(sp.a === sp.min && sp.b === sp.max && !sp.ca && !sp.cb), tag + ' interval capete');
  } else if (sp.t === 'two' && !/^\d*x\^2 (= |− .* = 0$)/.test(sp.eq)) {
    check(sp.a.length === 2 && !PM.eq(sp.a[0], sp.a[1]) && sp.a.every((x) => { const [l, r] = sp.eq.replace(/x/g, '(' + PM.fmtF(x) + ')').split(' = ').map(numOf); return l !== null && r !== null && near(l, r); }), tag + ' soluțiile ecuației ' + sp.eq);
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
  } else if (sp.t === 'num') {
    if (sp.eq2) check(near(numOf(sp.eq2), PM.val(sp.a)), tag + ' calculul ' + sp.eq2);
    if (sp.kind === 'setcard') check(setDescr(sp.desc).length === sp.a.n && sp.q.includes(String(sp.desc.cond || sp.desc.word || sp.desc.div)), tag + ' cardinal ' + sp.q);
    if (sp.kind === 'vcard') check(setEval(sp.op, sp.sets).length === sp.a.n && sp.q.includes(sp.op) && setSame(sp.vis.a.concat(sp.vis.m), sp.sets.A) && setSame(sp.vis.b.concat(sp.vis.m), sp.sets.B) && sp.vis.m.every((x) => !sp.vis.a.includes(x) && !sp.vis.b.includes(x)), tag + ' cardinal din desen');
    if (sp.kind === 'paireq') { const m = /^\((.+), (\d+)\) = \((\d+), y\)$/.exec(sp.eq); check(m && near(numOf(m[1].replace('x', String(sp.a.n))), +m[3]), tag + ' perechi egale ' + sp.eq); }
    if (sp.kind === 'expo') { const [l, r] = sp.eq.replace('▢', String(sp.a.n)).split(' = ').map(numOf); check(l !== null && r !== null && Math.abs(l / r - 1) < 1e-9, tag + ' exponent ' + sp.eq); }
    if (sp.kind === 'irrcount') { let c = 0; for (let k = 1; k <= sp.n; k++) if (!isRat(Math.sqrt(k))) c++; check(c === sp.a.n, tag + ' câte iraționale'); }
    if (sp.kind === 'dist2') check(PM.eq(sp.a, PM.add(sp.of, sp.of)), tag + ' distanța');
    if (sp.kind === 'ints') { let c = 0; for (let x = -30; x <= 30; x++) if (sat(sp.cond, PM.F(x))) c++; check(c === sp.a.n && sp.q.includes(sp.cond), tag + ' câte întregi ' + sp.cond); }
    if (sp.kind === 'round') check(near(PM.val(sp.a), Math.round(Math.sqrt(sp.n) * Math.pow(10, sp.pl)) / Math.pow(10, sp.pl)), tag + ' rotunjire');
    if (sp.kind === 'count') { let c = 0; for (let k = 0; k < 40; k++) if (k * k > sp.lo && k * k < sp.hi) c++; check(c === sp.a.n, tag + ' câte numere'); }
    if (sp.kind === 'area') { const s1 = PM.sqrtF(sp.area); check(s1 && PM.eq(sp.a, sp.ask === 'per' ? PM.mul(s1, PM.F(4)) : s1), tag + ' arie'); }
    if (sp.kind === 'sarea') { const s1 = sp.per ? PM.div(sp.given, PM.F(4)) : sp.given; check(PM.eq(sp.a, PM.mul(s1, s1)), tag + ' latură'); }
    if (sp.kind === 'two2') check(sp.s[0] ** 2 + sp.s[1] ** 2 === sp.a.n ** 2, tag + ' trei pătrate');
    if (/^√x = /.test(sp.eq || '')) { const v = valOf(sp.eq.slice(5)); check(v && PM.eq(PM.mul(v, v), sp.a), tag + ' √x ' + sp.eq); }
    if (/^√\d+ ≈ ▢$/.test(sp.eq || '')) check(sp.a.n === Math.round(numOf(sp.eq.split(' ')[0])), tag + ' ≈ ' + sp.eq);
    if (/[√|]/.test(sp.eq || '') && !/▢|x/.test(sp.eq)) check(numOf(sp.eq) !== null && near(numOf(sp.eq), PM.val(sp.a)), tag + ' radical ' + sp.eq);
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
  } else if (sp.t === 'bug') {
    check(Number.isInteger(sp.bad) && sp.bad > 0 && sp.bad < sp.lines.length, tag + ' bug');
  } else if (sp.t === 'match') {
    check(sp.pairs.length >= 3 && new Set(sp.pairs.map((p) => p[0])).size === sp.pairs.length && new Set(sp.pairs.map((p) => p[1])).size === sp.pairs.length, tag + ' match');
    sp.pairs.forEach((p) => { const a = numOf(p[0]), b = numOf(p[1]); if (a !== null && b !== null) check(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a)), tag + ' pereche ' + p.join(' = ')); });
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
if (content && content.CLASS7) content.CLASS7.chapters.forEach((k) => k.sections.forEach((s) => s.circles.forEach((c) => c.learn.forEach((pg, i) => { truths(pg.p, c.id_full + ' pagina ' + (i + 1)); (pg.rows || []).forEach((x) => { truths(x, c.id_full + ' pagina ' + (i + 1)); check(!/[{}|⟨⟩]/.test(PM.m(x).replace(/<span class="br">.<\/span>/g, '').replace(/<[^>]+>/g, '')), c.id_full + ' acolade ' + x); }); }))));
if (content && content.validate) { const errs = content.validate(); errs.forEach((e) => check(false, 'conținut: ' + e)); check(errs.length === 0, 'conținut valid'); }

console.log('@@' + JSON.stringify({ ok, bad, count, built, facts, gens: Object.keys(G).length, fails }));
if (bad) process.exit(1);
