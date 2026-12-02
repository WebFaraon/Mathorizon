// Verifică banca testului de nivel (js/test-nivel-banca.js), pentru fiecare clasă care are test (5 până la 12):
// răspunsurile se recalculează independent, greutățile cer ce a hotărât fondatorul (2 ușoare = 5 garantat,
// 4 medii între 6 și 8, 2 grele = 9 sau 10), formele de scriere ale unui răspuns, nota și nivelul de grupă pe tot intervalul,
// fracțiile nu se scriu cu bară oblică, exercițiile și recomandările sunt complete.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('../js/test-nivel-banca.js', import.meta.url), 'utf8');
const ctx = vm.createContext({});
ctx.globalThis = ctx;
vm.runInContext(src, ctx);
const B = ctx.TeoremaTestBank;

let fail = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fail++; console.log('ESEC:', m); } };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const count = (lo, hi, f) => { let c = 0; for (let x = lo; x <= hi; x++) if (f(x)) c++; return c; };

// răspunsurile corecte, calculate aici cu alt cod decât textul din bancă
const calc = {
  5: [
    () => 48000 - 2 * 6500 + 9000,
    () => 2 * (125 + 80),
    () => 200 - (6 * 14 + 4 * 9),
    () => 480 - 480 / 8 * 3,
    () => (560 + 120) / 2,
    () => (14 * 60 + 20) - (8 * 60 + 45),
    () => { const kg = 24 * 25, part = kg / 8 * 3; return part * 12 + (kg - part) * 9; },
    () => { for (let a = 1; a < 500; a++) if (a + (a + 30) + 2 * a === 270) return 2 * a; return NaN; }
  ],
  6: [
    () => (Math.pow(3, 4) - 5 * 12) * 2 + 100 / 25,
    () => 45 / 3 * 2 + 40 / 5 * 3,
    () => 4.25 * 8 - 12.6 / 4 + 0.35 * 20,
    () => count(100, 999, x => x % 2 === 0 && x % 3 === 0 && x % 5 === 0),
    () => { for (let a = 1; a < 90; a++) if (a + (a - 24) === 90) return a; return NaN; },
    () => 150 * 80 / 100,
    () => { for (let x = 1; x <= 1000; x++) if (Math.abs((x - x * 2 / 5) * (1 - 3 / 4) - 12) < 1e-9) return x; return NaN; },
    () => { for (let a = 1; a < 100; a++) for (let p = 1; p < 100; p++) if (3 * a + 2 * p === 68 && 3 * a + 5 * p === 125) return p; return NaN; }
  ],
  7: [
    () => (Math.pow(2, 5) + 3 * 14) / 2 - Math.pow(5, 2) + 4 * (36 / 9 + 2),
    () => 3 / 4 * 12 + 2.5 - 1.2 / 0.4,
    () => { const g = gcd(126, 84); return (126 / g) * (84 / g); },
    () => { const k = 112 / (3 + 5); return 5 * k - 3 * k; },
    () => 17 + 14,                                                       // 3(x-4) - 2(x+1) = 10 + 7  ->  x - 14 = 17
    () => { const y = (180 - 36) / 3; return 2 * y + 36; },
    () => 1260 / (1 - 2 / 5 - 0.3 * (3 / 5)),
    () => 80 * 40 * (0.9 * 50 - 0.75 * 50) / 1000
  ],
  8: [
    () => Math.sqrt(144) / 4 - 3 * Math.pow(-2, 2) + Math.pow(5, 2) / 5,
    () => Math.pow(7 + 3, 2) - Math.pow(7 - 3, 2),
    () => { const a = (5 - (-4)) / (1 - (-2)); const b = 5 - a * 1; return a * 4 + b; },
    () => { const B_ = 180 - 130; return 180 - 2 * B_; },
    () => count(-100, 100, x => 3 * x - 7 <= 11 && 2 * x + 5 > -9),
    () => 2 * 27 - 20 - 16,
    () => { const ax = 6 / 2, by = -6; return Math.abs(ax * by) / 2; },
    () => { for (let x = 1; x <= 1000; x++) if (2 * x / 5 + (2 * x / 5 - 18) + 54 === x) return x; return NaN; }
  ],
  9: [
    () => Math.pow(2, -3) * 16 + Math.sqrt(45) / Math.sqrt(5) - Math.pow(Math.sqrt(7), 2) + Math.pow(3, 0),
    () => { for (let x = -100; x <= 100; x++) if (Math.abs((x + 3) / 2 - (x - 1) / 3 - 3) < 1e-12) return x; return NaN; },
    () => { const d = 2 * -1 - 3 * 5, x = (12 * -1 - 3 * 13) / d, y = (2 * 13 - 5 * 12) / d; return x * x + y * y; },
    () => { for (let m = -50; m <= 50; m++) if ((m + 1) * 2 + m === 8) return (m + 1) * -3 + m; return NaN; },
    () => { const D = 36 - 16, r1 = (6 + Math.sqrt(D)) / 2, r2 = (6 - Math.sqrt(D)) / 2; return r1 * r1 + r2 * r2; },
    () => { const h = Math.hypot(9, 12); return 9 * 12 / h; },
    () => 20 * 18 / (18 + 12),
    () => { const s = 70 / 2, p = (s * s - 25 * 25) / 2, d = s * s - 4 * p, l = (s + Math.sqrt(d)) / 2, w = (s - Math.sqrt(d)) / 2; if (Math.abs(Math.hypot(l, w) - 25) > 1e-9) return NaN; return l * w; }
  ],
  10: [
    () => (Math.sqrt(18) - Math.sqrt(8)) * Math.sqrt(2) + Math.pow(3, -2) * 27,
    () => (5 + Math.sqrt(25 + 56)) / 2,
    () => { const x = 6; return (x * x - 9) / (x * x - 3 * x); },
    () => (5 + 7 + 8 - 7) / (5 + 7 + 8) * 100,
    () => { let m = Infinity; for (let x = -50; x <= 50; x += 0.5) m = Math.min(m, x * x - 6 * x + 5); return m; },
    () => count(-100, 100, x => x * x - 4 * x - 12 <= 0),
    () => { const ap = Math.hypot(8, 12 / 2); return 4 * (12 * ap / 2); },
    () => 1 / (1 / 12 - 1 / 20)
  ],
  11: [
    () => Math.log2(32) + Math.log(25) / Math.log(5) - Math.log10(10),
    () => { const f = x => x * x + 3 * x; return f(3); },
    () => Math.pow(Math.sin(Math.PI / 3), 2) + 4 * Math.cos(Math.PI / 3),
    () => { for (let x = 1; x <= 100; x++) if (Math.abs(Math.sqrt(x + 11) - (x - 1)) < 1e-12) return x; return NaN; },
    () => { for (let n = 2; n <= 50; n++) if (n * (n - 1) / 2 === 6) return n; return NaN; },
    () => { for (let x = 7; x <= 200; x++) if (Math.abs(Math.log2(x - 2) + Math.log2(x - 6) - 5) < 1e-9) return x; return NaN; },
    () => { let m = Infinity; for (let x = -50; x <= 50; x += 0.25) m = Math.min(m, 2 * x * x + 8 * x + 6); return m; },
    () => { const q = Math.cbrt(108 / 4); return 4 * q; }
  ],
  12: [
    () => 20 * 10 - 5 * 5,
    () => { const f = x => x ** 3 - 2 * x * x + 1, h = 1e-4; return Math.round((f(2 + h) - f(2 - h)) / (2 * h) * 1e4) / 1e4; },
    () => { const x = 1e9; return Math.round((16 * x * x + 3 * x - 1) / (x * x + 5) * 1e4) / 1e4; },
    () => { const A = [[1, 2], [3, 1]], B_ = [[3, 1], [2, 4]]; return A[1][0] * B_[0][0] + A[1][1] * B_[1][0]; },
    () => { let best = 0, bv = Infinity; for (let x = -20; x <= 20; x += 0.5) { const v = x * x - 5 * x + 3; if (v < bv) { bv = v; best = x; } } return best; },
    () => { for (let x = -20; x <= 20; x += 0.5) { const y = 2 * x - 1; if (Math.abs(4 * x + 3 * y - 12) < 1e-9) return x; } return NaN; },
    () => { const m = [[3, 1, 1], [1, 0, 2], [0, 2, 1]]; const d2 = (a, b, c, d) => a * d - b * c; return m[0][0] * d2(m[1][1], m[1][2], m[2][1], m[2][2]) - m[0][1] * d2(m[1][0], m[1][2], m[2][0], m[2][2]) + m[0][2] * d2(m[1][0], m[1][1], m[2][0], m[2][1]); },
    () => { const bc = Math.hypot(6, 8), ad = 6 * 8 / bc; return Math.hypot(3.6, ad); }
  ]
};
// forme de scriere acceptate sau respinse, pe clasă: [exercițiul, răspunsul, acceptat?]
const forms = {
  5: [[0, '44000', true], [0, '44 000', true], [0, '4400', false], [1, '410 m', true], [1, '410', true], [2, '80 lei', true], [3, '300', true], [4, '340', true], [5, '335 minute', true], [5, '335 min', true], [5, '5 ore', false], [6, '6075 lei', true], [7, '120 lei', true], [7, '120', true]],
  6: [[0, '46', true], [1, '54', true], [2, '37,85', true], [2, '37.85', true], [2, '3785', false], [3, '30', true], [4, '57°', true], [4, '57 grade', true], [5, '120 ari', true], [5, '120', true], [6, '80 lei', true], [7, '19 lei', true]],
  7: [[0, '36', true], [0, ' 36 ', true], [0, '35', false], [0, '', false], [1, '8,5', true], [1, '8.5', true], [1, '8,50', true], [1, '17/2', false], [1, '8', false],
      [2, '6', true], [2, '6 parcele', true], [3, '28 cm', true], [4, 'x = 31', true], [4, 'x=31', true], [4, '-31', false], [5, '132°', true], [5, '132 grade', true], [5, '48', false],
      [6, '3000 lei', true], [6, '3 000', true], [7, '24 litri', true], [7, '24 l', true], [7, '24000', false]],
  8: [[0, '-4', true], [0, '−4', true], [0, '4', false], [1, '84', true], [2, '14', true], [3, '80°', true], [4, '13', true], [5, '18 cm', true], [6, '9', true], [7, '180 km', true], [7, '180', true], [7, '18', false]],
  9: [[0, '-1', true], [0, '−1', true], [0, '1', false], [1, '7', true], [2, '13', true], [3, '-7', true], [4, '28', true], [5, '7,2', true], [5, '7.2 cm', true], [5, '72', false], [6, '12 cm', true], [7, '300 m²', true], [7, '300 m2', true]],
  10: [[0, '5', true], [1, '7', true], [2, '1,5', true], [2, '1.5', true], [2, '3/2', false], [3, '65', true], [3, '65%', true], [3, '0,65', false], [4, '-4', true], [4, '−4', true], [5, '9', true], [6, '240 cm²', true], [6, '240 cm2', true], [7, '30 ore', true], [7, '30', true]],
  11: [[0, '6', true], [1, '18', true], [2, '2,75', true], [2, '2.75', true], [2, '11/4', false], [3, '5', true], [3, 'x=5', true], [3, '-2', false], [4, '4', true], [5, '10', true], [5, '-2', false], [6, '-2', true], [6, '−2', true], [6, '2', false], [7, '12', true]],
  12: [[0, '175', true], [1, '4', true], [2, '16', true], [3, '11', true], [4, '2,5', true], [4, '2.5', true], [4, '5/2', false], [5, '1,5', true], [5, 'x = 1,5', true], [6, '-11', true], [6, '−11', true], [6, '11', false], [7, '6', true], [7, '6 cm', true]]
};

const classes = B.classes();
ok(JSON.stringify(classes) === '[5,6,7,8,9,10,11,12]', 'clasele cu test: 5 până la 12 (găsit ' + JSON.stringify(classes) + ')');
for (const c of [1, 4, 13]) ok(B.ready(c) === false && B.questions(c).length === 0, `clasa ${c} nu are test`);

for (const cls of classes) {
  const qs = B.questions(cls), tag = `clasa ${cls}`;
  ok(B.ready(cls), `${tag} gata`);
  ok(qs.length === 8, `${tag}: 8 exerciții`);
  ok(JSON.stringify(qs.map(q => q.points)) === JSON.stringify([2.5, 2.5, 0.75, 0.75, 0.75, 0.75, 1, 1]), `${tag}: greutățile 2,5 2,5 0,75 x4 1 1`);
  ok(Math.abs(qs.reduce((s, q) => s + q.points, 0) - 10) < 1e-9, `${tag}: 10 puncte`);
  ok(new Set(qs.map(q => q.topic)).size === 8, `${tag}: opt teme diferite`);
  ok(new Set(qs.map(q => q.answer)).size === 8, `${tag}: opt răspunsuri diferite`);
  qs.forEach((q, i) => {
    const want = calc[cls][i]();
    ok(q.type === 'number', `${tag} ex. ${i + 1}: răspuns numeric`);
    ok(Math.abs(Number(q.answer) - want) < 1e-9, `${tag} ex. ${i + 1}: răspuns ${q.answer}, calculat ${want}`);
    ok(q.ref && /manualul clasei a \d+-a/.test(q.ref), `${tag} ex. ${i + 1}: are locul din manual`);
    ok(q.tip && q.tip.length > 50, `${tag} ex. ${i + 1}: are indiciu`);
    const plain = q.html.replace(/<[^>]*>/g, ' ');
    ok(!/\d\s*\/\s*\d/.test(plain) && !/\d\s*\/\s*\d/.test(q.tip), `${tag} ex. ${i + 1}: fără fracție cu bară oblică`);
    ok(!/—/.test(q.html + q.tip + q.ref), `${tag} ex. ${i + 1}: fără linie lungă`);
    ok((q.html.match(/<span/g) || []).length === (q.html.match(/<\/span>/g) || []).length, `${tag} ex. ${i + 1}: etichete închise`);
    ok(!/<sup>[^<]*<sup>/.test(q.html), `${tag} ex. ${i + 1}: puteri bine imbricate`);
  });
  forms[cls].forEach(([i, a, want]) => ok(B._right(qs[i], a) === want, `${tag} ex. ${i + 1}: "${a}" ${want ? 'acceptat' : 'respins'}`));

  // regula fondatorului
  const only = idx => B.score(qs, qs.map((q, i) => idx.includes(i) ? q.answer : ''));
  const g = idx => only(idx).grade, lv = idx => only(idx).level;
  ok(g([0, 1]) === 5 && lv([0, 1]) === 'Nivel 5-6', `${tag}: primele două: nota 5`);
  ok(g([]) === 1 && lv([]) === 'Nivel 4-5', `${tag}: nimic: nota 1`);
  for (let m = 0; m < 16; m++) {
    const mid = [2, 3, 4, 5].filter((_, k) => (m >> k) & 1);
    const gr = g([0, 1, ...mid]);
    ok(gr >= 5 && gr <= 8, `${tag}: ușoare + ${mid.length} medii: nota ${gr} între 5 și 8`);
    if (mid.length) ok(gr >= 6, `${tag}: ușoare + ${mid.length} medii: cel puțin 6`);
  }
  ok(g([0, 1, 2, 3, 4, 5]) === 8 && lv([0, 1, 2, 3, 4, 5]) === 'Nivel 8-9', `${tag}: ușoare + toate mediile: 8, nivel 8-9`);
  ok(g([0, 1, 2, 3, 4, 5, 6]) === 9 && lv([0, 1, 2, 3, 4, 5, 6]) === 'Nivel 9-10', `${tag}: plus itemul 7: 9, nivel 9-10`);
  ok(g([0, 1, 2, 3, 4, 5, 7]) === 9, `${tag}: plus itemul 8: 9`);
  ok(g([0, 1, 2, 3, 4, 5, 6, 7]) === 10, `${tag}: tot corect: 10`);
  const rAll = B.score(qs, qs.map(q => q.answer));
  ok(rAll.points === 10 && rAll.max === 10 && rAll.topics.every(t => t.got === t.max) && rAll.recs.length === 2, `${tag}: tot corect: fără teme slabe`);
  const rNone = B.score(qs, qs.map(() => ''));
  ok(rNone.recs.length === 4 && rNone.recs.slice(0, 3).every(r => /manualul clasei a \d+-a/.test(r.text)), `${tag}: recomandările spun unde e materia`);
  ok(rNone.recs[0].title.startsWith('Recapitulează: ') && rNone.recs[0].text.length > 80, `${tag}: recomandare completă`);

  // toate combinațiile: punctele sunt suma greutăților, nota e rotunjirea ei, nivelul nu scade cu nota
  const lvByGrade = {}, seen = new Set();
  for (let mask = 0; mask < 256; mask++) {
    const r = B.score(qs, qs.map((q, i) => (mask >> i) & 1 ? q.answer : ''));
    const exp = qs.reduce((s, q, i) => s + ((mask >> i) & 1 ? q.points : 0), 0);
    ok(Math.abs(r.points - exp) < 1e-9, `${tag} masca ${mask}: ${r.points} față de ${exp}`);
    ok(r.grade === Math.max(1, Math.round(exp)), `${tag} masca ${mask}: nota ${r.grade}`);
    seen.add(r.grade);
    if (lvByGrade[r.grade] && lvByGrade[r.grade] !== r.level) ok(false, `${tag}: aceeași notă, niveluri diferite (${r.grade})`);
    lvByGrade[r.grade] = r.level;
  }
  for (let k = 1; k <= 10; k++) ok(seen.has(k), `${tag}: nota ${k} se poate obține`);
  const order = ['Nivel 4-5', 'Nivel 5-6', 'Nivel 6-7', 'Nivel 7-8', 'Nivel 8-9', 'Nivel 9-10'];
  let prev = 0;
  for (let k = 1; k <= 10; k++) { const ix = order.indexOf(lvByGrade[k]); ok(ix >= prev, `${tag}: nivelul nu scade (${lvByGrade[k]})`); prev = Math.max(prev, ix); }
  ok(new Set(Object.values(lvByGrade)).size === 6, `${tag}: apar toate cele 6 niveluri`);
}
ok(B._right({ type: 'number', answer: '-3' }, '−3') && B._right({ type: 'number', answer: '-3' }, '-3'), 'minus tipografic');
ok(!/—/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), 'fără linie lungă în codul băncii');

console.log(fail ? `${fail} din ${n} verificări au eșuat` : `Toate cele ${n} verificări trec.`);
process.exit(fail ? 1 : 0);
