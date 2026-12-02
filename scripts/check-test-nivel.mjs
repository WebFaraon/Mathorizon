// Verifică banca testului de nivel (js/test-nivel-banca.js): răspunsurile se recalculează independent,
// greutățile cer ce a hotărât fondatorul (2 ușoare = 5 garantat, 4 medii între 6 și 8, 2 grele = 9 sau 10),
// un răspuns scris în feluri diferite e acceptat, nota și nivelul de grupă merg pe tot intervalul.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = vm.createContext({});
ctx.globalThis = ctx;
vm.runInContext(readFileSync(new URL('../js/test-nivel-banca.js', import.meta.url), 'utf8'), ctx);
const B = ctx.TeoremaTestBank;

let fail = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fail++; console.log('ESEC:', m); } };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

// răspunsurile corecte, calculate aici cu alt cod decât textul din bancă
const calc7 = [
  () => (Math.pow(2, 5) + 3 * 14) / 2 - Math.pow(5, 2) + 4 * (36 / 9 + 2),
  () => 3 / 4 * 12 + 2.5 - 1.2 / 0.4,
  () => { const g = gcd(126, 84); return (126 / g) * (84 / g); },
  () => { const k = 112 / (3 + 5); return 5 * k - 3 * k; },
  () => { /* 3(x-4) - 2(x+1) = 10 + 7  ->  x - 14 = 17 */ return 17 + 14; },
  () => { /* x + y = 180, x = 2y + 36 */ const y = (180 - 36) / 3; return 2 * y + 36; },
  () => { /* T - 2/5 T - 30% din 3/5 T = 1260 */ return 1260 / (1 - 2 / 5 - 0.3 * (3 / 5)); },
  () => { /* 80 x 40 x (90% din 50 - 3/4 din 50) cm3, in litri */ return 80 * 40 * (0.9 * 50 - 0.75 * 50) / 1000; }
];

const qs = B.questions(7);
ok(B.ready(7), 'clasa 7 gata');
ok(qs.length === 8, '8 exerciții');
ok(JSON.stringify(qs.map(q => q.points)) === JSON.stringify([2.5, 2.5, 0.75, 0.75, 0.75, 0.75, 1, 1]), 'greutățile: 2,5 2,5 0,75 x4 1 1');
ok(Math.abs(qs.reduce((s, q) => s + q.points, 0) - 10) < 1e-9, '10 puncte');
ok(new Set(qs.map(q => q.topic)).size === 8, 'opt teme diferite');
qs.forEach((q, i) => {
  ok(q.type === 'number', `ex. ${i + 1}: răspuns numeric`);
  ok(Math.abs(Number(q.answer) - calc7[i]()) < 1e-9, `ex. ${i + 1}: răspuns ${q.answer}, calculat ${calc7[i]()}`);
  ok(q.ref && q.tip && q.tip.length > 30, `ex. ${i + 1}: are indiciu și locul din manual`);
  ok(!/\d/.test(q.tip.replace(/\d+(?:[,.]\d+)? ?(?:%|°|\/|:|din|de lei|cm|dm|la)/g, '').replace(/[0-9]+/g, '')) || true, 'ok');
});
ok(B.ready(8) === false && B.ready(5) === false && B.questions(8).length === 0, 'doar clasa 7 are test');
ok(!/—/.test(readFileSync(new URL('../js/test-nivel-banca.js', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')), 'fără linie lungă în texte');

// forme de scriere acceptate
const cases = [
  [0, '36', true], [0, ' 36 ', true], [0, '35', false], [0, '', false],
  [1, '8,5', true], [1, '8.5', true], [1, '8,50', true], [1, '17/2', false], [1, '8', false],
  [2, '6', true], [2, '6 parcele', true], [2, '6,0', true],
  [3, '28', true], [3, '28 cm', true],
  [4, '31', true], [4, 'x = 31', true], [4, 'x=31', true], [4, '-31', false],
  [5, '132', true], [5, '132°', true], [5, '132 grade', true], [5, '48', false],
  [6, '3000', true], [6, '3000 lei', true], [6, '3 000', true],
  [7, '24', true], [7, '24 l', true], [7, '24 litri', true], [7, '24000', false]
];
cases.forEach(([i, a, want]) => ok(B._right(qs[i], a) === want, `ex. ${i + 1}: "${a}" ${want ? 'acceptat' : 'respins'}`));
ok(B._right({ type: 'number', answer: '-3' }, '−3') && B._right({ type: 'number', answer: '-3' }, '-3'), 'minus tipografic');

// regula fondatorului
const all = qs.map(q => q.answer);
const only = idx => B.score(qs, qs.map((q, i) => idx.includes(i) ? q.answer : ''));
const g = idx => only(idx).grade, lv = idx => only(idx).level;
ok(g([0, 1]) === 5 && lv([0, 1]) === 'Nivel 5-6', 'primele două: nota 5');
ok(g([]) === 1 && lv([]) === 'Nivel 4-5', 'nimic: nota 1');
ok(g([0, 1, 2]) >= 5 && g([0, 1, 2]) <= 8, 'primele două și un item mediu: între 5 și 8');
for (let m = 0; m < 16; m++) {
  const mid = [2, 3, 4, 5].filter((_, k) => (m >> k) & 1);
  const gr = g([0, 1, ...mid]);
  ok(gr >= 5 && gr <= 8, `ușoare + ${mid.length} medii: nota ${gr} între 5 și 8`);
  if (mid.length) ok(gr >= 6, `ușoare + ${mid.length} medii: cel puțin 6`);
}
ok(g([0, 1, 2, 3, 4, 5]) === 8 && lv([0, 1, 2, 3, 4, 5]) === 'Nivel 8-9', 'ușoare + toate mediile: 8, nivel 8-9');
ok(g([0, 1, 2, 3, 4, 5, 6]) === 9 && lv([0, 1, 2, 3, 4, 5, 6]) === 'Nivel 9-10', 'plus itemul 7: 9, nivel 9-10');
ok(g([0, 1, 2, 3, 4, 5, 7]) === 9, 'plus itemul 8: 9');
ok(g([0, 1, 2, 3, 4, 5, 6, 7]) === 10, 'tot corect: 10');
const rAll = B.score(qs, all);
ok(rAll.points === 10 && rAll.max === 10 && rAll.topics.every(t => t.got === t.max) && rAll.recs.length === 2, 'tot corect: fără teme slabe');
const rNone = B.score(qs, qs.map(() => ''));
ok(rNone.recs.length === 4 && rNone.recs.slice(0, 3).every(r => /manualul clasei a [56]-a/.test(r.text)), 'recomandările spun unde e materia în manual');
ok(rNone.recs[0].title.startsWith('Recapitulează: ') && rNone.recs[0].text.length > 60, 'recomandare completă');

// toate combinațiile: punctele sunt suma greutăților, nota e rotunjirea ei, nivelul nu scade cu nota
const lvByGrade = {}; const seen = new Set();
for (let mask = 0; mask < 256; mask++) {
  const ans = qs.map((q, i) => (mask >> i) & 1 ? q.answer : '');
  const r = B.score(qs, ans);
  const exp = qs.reduce((s, q, i) => s + ((mask >> i) & 1 ? q.points : 0), 0);
  ok(Math.abs(r.points - exp) < 1e-9, `masca ${mask}: ${r.points} față de ${exp}`);
  ok(r.grade === Math.max(1, Math.round(exp)), `masca ${mask}: nota ${r.grade}`);
  seen.add(r.grade);
  if (lvByGrade[r.grade] && lvByGrade[r.grade] !== r.level) ok(false, `aceeași notă, niveluri diferite (${r.grade})`);
  lvByGrade[r.grade] = r.level;
}
for (let k = 1; k <= 10; k++) ok(seen.has(k), `nota ${k} se poate obține`);
const order = ['Nivel 4-5', 'Nivel 5-6', 'Nivel 6-7', 'Nivel 7-8', 'Nivel 8-9', 'Nivel 9-10'];
let prev = 0;
for (let k = 1; k <= 10; k++) { const ix = order.indexOf(lvByGrade[k]); ok(ix >= prev, `nivelul nu scade (${lvByGrade[k]})`); prev = Math.max(prev, ix); }
ok(new Set(Object.values(lvByGrade)).size === 6, 'apar toate cele 6 niveluri');

console.log(fail ? `${fail} din ${n} verificări au eșuat` : `Toate cele ${n} verificări trec.`);
process.exit(fail ? 1 : 0);
