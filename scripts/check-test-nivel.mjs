// Verifică banca testului de nivel (js/test-nivel-banca.js): răspunsurile se recalculează independent,
// nota și nivelul de grupă merg pe tot intervalul, un răspuns scris în feluri diferite e acceptat.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = vm.createContext({ globalThis: {} });
ctx.globalThis = ctx;
vm.runInContext(readFileSync(new URL('../js/test-nivel-banca.js', import.meta.url), 'utf8'), ctx);
const B = ctx.TeoremaTestBank;

let fail = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fail++; console.log('ESEC:', m); } };

// răspunsurile corecte, calculate aici cu alt cod decât textul din bancă
const calc = {
  7: [
    () => 20 - 4 * (3 + 2) + 18 / 6,
    () => { const num = 2 * 4 + 3 * 3, den = 12; return num + '/' + den; },       // 2/3 + 3/4 = 17/12
    () => 240 - 240 * 15 / 100,
    () => (-3) * (-4) - 18 / (-6),
    () => { /* 3(x-4) = 2x+5  ->  x = 5 + 12 */ return 5 + 12; },
    () => Math.pow(2, 6) * Math.pow(4, 3) / Math.pow(8, 3),
    () => { /* citit 2/5, apoi 1/3 din restul 3/5 = 1/5; rămas 2/5 = 120 */ return 120 / (1 - 2 / 5 - (1 / 3) * (3 / 5)); },
    () => { /* B = 2C, B + C = 120 */ return 2 * (120 / 3); }
  ]
};

for (const cls of Object.keys(B._bank)) {
  const qs = B.questions(+cls);
  ok(B.ready(+cls), `clasa ${cls} gata`);
  ok(qs.length === 8, `clasa ${cls}: 8 exerciții`);
  ok(qs.reduce((s, q) => s + q.points, 0) === 10, `clasa ${cls}: 10 puncte`);
  qs.forEach((q, i) => {
    const want = calc[cls] && calc[cls][i] ? calc[cls][i]() : null;
    if (q.type === 'number') {
      ok(Math.abs(Number(q.answer) - want) < 1e-9, `clasa ${cls} ex. ${i + 1}: răspuns ${q.answer}, calculat ${want}`);
    } else {
      const o = q.options.find(x => x.id === q.answer);
      ok(!!o, `clasa ${cls} ex. ${i + 1}: varianta corectă există`);
      ok(q.options.length >= 3 && new Set(q.options.map(x => x.html)).size === q.options.length, `clasa ${cls} ex. ${i + 1}: variante diferite`);
      if (i === 1) ok(o.html === want, `clasa ${cls} ex. 2: ${o.html} față de ${want}`);
      if (i === 7) ok(parseInt(o.html, 10) === want, `clasa ${cls} ex. 8: ${o.html} față de ${want}`);
    }
  });
  ok(B.ready(8) === false && B.questions(8).length === 0, 'clasa 8 nu are test');

  // forme de scriere acceptate
  const num1 = qs[2];
  for (const a of ['204', '204 lei', '204,0', ' 204 ', '204.00']) ok(B._right(num1, a), `acceptat: "${a}"`);
  for (const a of ['', '240', '205', 'abc', '2 04 0']) ok(!B._right(num1, a), `respins: "${a}"`);
  ok(B._right(qs[3], '15') && B._right(qs[4], 'x = 17') && B._right(qs[4], 'x=17'), 'x = 17 acceptat');
  ok(B._right({ type: 'number', answer: '-3' }, '−3') && B._right({ type: 'number', answer: '-3' }, '-3'), 'minus tipografic');

  // note: tot corect = 10, tot gol = 1, fiecare cifră între
  const all = qs.map(q => q.answer);
  const rAll = B.score(qs, all);
  ok(rAll.grade === 10 && rAll.points === 10 && rAll.max === 10 && rAll.level === 'Nivel 9-10', 'totul corect: 10');
  ok(rAll.recs.length === 2 && rAll.topics.every(t => t.got === t.max), 'fără teme slabe');
  const rNone = B.score(qs, qs.map(() => ''));
  ok(rNone.grade === 1 && rNone.level === 'Nivel 4-5', 'totul gol: nota 1, nivel 4-5');
  ok(rNone.recs.length === 4 && rNone.recs.slice(0, 3).every(r => r.text.length > 20), 'trei recomandări pentru temele slabe');

  // fiecare nota de la 1 la 10 se poate obține și nivelul crește odată cu nota
  const seen = new Set(); let prev = 0; const lvByGrade = {};
  const w = qs.map(q => q.points);
  for (let mask = 0; mask < 256; mask++) {
    const ans = qs.map((q, i) => (mask >> i) & 1 ? q.answer : '');
    const r = B.score(qs, ans);
    seen.add(r.grade); lvByGrade[r.grade] = r.level;
    const exp = w.reduce((s, x, i) => s + ((mask >> i) & 1 ? x : 0), 0);
    ok(r.points === exp, `masca ${mask}: ${r.points} față de ${exp}`);
    ok(r.grade === Math.max(1, exp), `masca ${mask}: nota ${r.grade}`);
  }
  for (let g = 1; g <= 10; g++) ok(seen.has(g), `nota ${g} se poate obține`);
  const levels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(g => lvByGrade[g]);
  const order = ['Nivel 4-5', 'Nivel 5-6', 'Nivel 6-7', 'Nivel 7-8', 'Nivel 8-9', 'Nivel 9-10'];
  levels.forEach((l, i) => { const k = order.indexOf(l); ok(k >= prev, `nivelul nu scade (${l})`); prev = Math.max(prev, k); });
  ok(new Set(levels).size === 6, 'toate cele 6 niveluri apar');
}

console.log(fail ? `${fail} din ${n} verificări au eșuat` : `Toate cele ${n} verificări trec.`);
process.exit(fail ? 1 : 0);
