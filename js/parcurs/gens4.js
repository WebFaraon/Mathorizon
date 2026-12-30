/* ============================================================
   Parcurs: generatoare pentru secțiunea 4, „Rădăcina pătrată dintr-un număr rațional nenegativ” (ordinea și noțiunile din manualul clasei a 7-a, exerciții proprii).
   Se adaugă în același obiect G din gens.js. Radicalul se scrie √25 sau √[expresie] (vezi lib.js).
   Tipuri noi (restul formatului ca în gens.js și gens3.js):
     rad      {q, eq?, a:{r, c?}, coef?}      răspuns scris sub radical (√r) sau, cu coef, c√r; desenat în engine.js
     two      {q, eq, a:[f1, f2], dec?}       ecuație cu două soluții, ordinea nu contează; engine.js
     square   {q, side, max, unit, dec?, area}  tragi de colțul pătratului până are aria dată; side = câte pătrățele are latura; inter.js
     squeeze  {q, a, k, lo, depth, ans}       alegi intervalul în care se află √a (k = −1: între întregi; k = 0: între zecimi), de depth ori; inter.js
   ============================================================ */
(function (root) {
  'use strict';
  var PM = (typeof module !== 'undefined' && module.exports) ? require('./lib.js') : root.PM;
  var PG = (typeof module !== 'undefined' && module.exports) ? (require('./gens.js'), require('./gens2.js'), require('./gens3.js'), require('./gens.js')) : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS;
  var F = PM.F, fs = PM.fmtF, fd = PM.fmtDec, gcd = PM.gcd;
  var fr = function (n, d) { return '{' + n + '/' + d + '}'; };
  var sq = function (f) { return PM.mul(f, f); };
  var rt = function (x) { return '√[' + x + ']'; };
  var uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); };
  var isSq = function (n) { return PM.sqrtF(F(n)) !== null; };
  /* un număr natural care nu e pătrat perfect */
  function nonSq(R, lo, hi) { var n; do { n = R.int(lo, hi); } while (isSq(n)); return n; }
  function properFrac(R, maxN, maxD) { var n, d; do { n = R.int(1, maxN); d = R.int(2, maxD); } while (gcd(n, d) !== 1 || n === d); return F(n, d); }
  /* o zecimală cu pl cifre după virgulă, care nu se termină în 0 */
  function decN(R, lo, hi, pl) { var n; do { n = R.int(lo, hi); } while (n % 10 === 0); return F(n, Math.pow(10, pl)); }
  var sqd = function (f) { return fd(f) + '^2 = ' + fd(sq(f)); };
  var sqf = function (f) { return (f.d === 1 ? fs(f) : '(' + fs(f) + ')') + '^2 = ' + fs(sq(f)); };

  /* ================= 4.1 Ce este rădăcina pătrată ================= */
  G.sqSide = function (R, lvl) {
    var side = R.int(lvl === 0 ? 3 : 4, 10), unit = F(1), dec = false;
    if (lvl > 0 && R.bool(lvl === 1 ? 0.5 : 0.8)) { if (R.bool()) { unit = F(1, 10); dec = true; } else unit = F(1, R.pick([2, 3, 4])); }
    if (unit.d > 1 && !dec) { while (gcd(side, unit.d) !== 1) side = R.int(3, 10); }
    if (dec && side === 10) side = 9;
    var s = PM.mul(unit, F(side)), A = sq(s), f = dec ? fd : fs;
    return { t: 'square', side: side, max: 10, unit: unit, dec: dec, area: A,
      q: R.pick(['Fă un pătrat cu aria ' + f(A) + '.', 'Trage de colț până când pătratul are aria ' + f(A) + '.']) + (unit.d > 1 ? ' Fiecare pătrățel are latura ' + f(unit) + '.' : ''),
      why: 'Latura este rădăcina pătrată a ariei. ' + (dec ? sqd(s) : sqf(s)) + ', deci ' + rt(f(A)) + ' = ' + f(s) + '.',
      hint: unit.d > 1 ? 'Ce număr, înmulțit cu el însuși, dă ' + f(A) + '?' : 'Pătratul are ' + PM.pl(side * side, 'pătrățel', 'pătrățele') + '. Câte sunt pe o latură?' };
  };
  G.sqrtInt = function (R, lvl) {
    var b = tier(lvl, R.int(0, 10), R.int(6, 15), R.pick([12, 13, 14, 15, 16, 17, 18, 19, 20, 25, 30, 40, 50, 60, 100])), a = b * b;
    return { t: 'num', q: R.pick(['Calculează.', 'Cât este?', 'Ce număr nenegativ are pătratul ' + a + '?']), eq: rt(a), a: F(b), form: 'int',
      why: '√' + a + ' = ' + b + ', pentru că ' + b + '^2 = ' + a + '.', hint: 'Caută numărul care, înmulțit cu el însuși, dă ' + a + '.' };
  };
  G.sqrtMatch = function (R, lvl) {
    var pool = [], seen = {}, guard = 0;
    while (pool.length < 4 && guard++ < 200) {
      var f, dec = false, k = lvl === 0 ? 0 : R.int(0, 2);
      if (k === 0) f = F(R.int(lvl === 0 ? 2 : 7, lvl === 0 ? 10 : 15));
      else if (k === 1) { f = decN(R, 2, 15, 1); dec = true; }
      else f = properFrac(R, 9, 9);
      if (seen[fs(sq(f))]) continue; seen[fs(sq(f))] = 1;
      pool.push(dec ? [rt(fd(sq(f))), fd(f)] : [rt(fs(sq(f))), fs(f)]);
    }
    return { t: 'match', q: 'Unește fiecare radical cu valoarea lui.', pairs: pool,
      why: 'Verificăm ridicând la pătrat: ' + pool.map(function (p) { return p[0] + ' = ' + p[1]; }).join('; ') + '.', hint: 'Ridică la pătrat numerele din dreapta.' };
  };
  G.sqrtWhy = function (R, lvl) {
    var b = R.int(3, lvl === 0 ? 9 : 14), a = b * b;
    if (b % 2) return mcS(R, 'De ce √' + a + ' = ' + b + '?', 'Pentru că ' + b + '^2 = ' + a, ['Pentru că ' + a + ' : 2 = ' + fd(F(a, 2)), 'Pentru că ' + b + ' + ' + b + ' = ' + 2 * b, 'Pentru că ' + a + '^2 = ' + a * a],
      { why: 'Rădăcina pătrată a lui ' + a + ' este numărul nenegativ al cărui pătrat este ' + a + ': ' + b + '^2 = ' + b + ' · ' + b + ' = ' + a + '.', hint: 'Gândește-te la definiție: b^2 = a.' });
    return mcS(R, 'Cum verificăm că √' + a + ' = ' + b + '?', 'Calculăm ' + b + ' · ' + b, ['Calculăm ' + b + ' · 2', 'Calculăm ' + a + ' : 2', 'Calculăm ' + a + ' · ' + a],
      { why: 'Ridicăm rezultatul la pătrat: ' + b + ' · ' + b + ' = ' + a + ', deci √' + a + ' = ' + b + '. A împărți la 2 nu înseamnă a extrage rădăcina.', hint: 'Ce operație este inversă extragerii rădăcinii?' });
  };
  G.sqrtExists = function (R, lvl) {
    var c = R.int(2, 9), n = R.int(2, 12), good = ['√0', '√' + n * n, rt('(−' + c + ')^2'), '√1', rt(fr(1, c * c))], bad = [rt('−' + n * n), rt('−' + R.int(2, 40)), rt('−' + c + '^2'), rt('−' + fr(1, c * c))];
    if (lvl === 0) { good = ['√0', '√' + n * n, '√1', '√' + (c + 12) * (c + 12)]; bad = [rt('−' + n * n), rt('−' + (R.int(41, 60))), rt('−1')]; }
    good = R.shuffle(uniq(good)).slice(0, 3); bad = R.shuffle(uniq(bad)).slice(0, 2);
    var all = R.shuffle(good.map(function (x) { return [x, 0]; }).concat(bad.map(function (x) { return [x, 1]; }))), ask = R.bool() ? 1 : 0, ans = [];
    all.forEach(function (x, i) { if (x[1] === ask) ans.push(i); });
    return { t: 'multi', kind: 'exists', ask: ask, q: ask ? 'Care radicali NU au sens?' : 'Care radicali au sens?', opts: all.map(function (x) { return x[0]; }), ans: ans,
      why: 'Sub radical poate sta doar un număr nenegativ, pentru că niciun pătrat nu este negativ. Nu au sens: ' + bad.join(', ') + '.' + (lvl > 0 ? ' Atenție: (−' + c + ')^2 = ' + c * c + ', dar −' + c + '^2 = −' + c * c + '.' : ''),
      hint: 'Calculează întâi ce este sub radical. Este negativ?' };
  };
  G.sqrtTrue = function (R, lvl) {
    var b = R.int(3, lvl === 2 ? 15 : 10), a = b * b, ok = R.pick(['√' + a + ' = ' + b, '−√' + a + ' = −' + b]);
    var bad = ['√' + a + ' = −' + b, rt('−' + a) + ' = −' + b, '√' + a + ' = ' + fd(F(a, 2)), '√' + b + ' = ' + a, rt('(−' + b + ')^2') + ' = −' + b];
    if (lvl === 0) { ok = '√' + a + ' = ' + b; bad = bad.slice(0, 4); }
    var o = mcS(R, 'Care egalitate este adevărată?', ok, R.shuffle(bad), { kind: 'eqs', why: '√' + a + ' este numărul nenegativ cu pătratul ' + a + ', adică ' + b + '. Un radical nu este niciodată negativ, iar sub radical nu poate sta un număr negativ.', hint: 'Rezultatul unui radical este nenegativ.' });
    return o;
  };
  /* radicalul și ridicarea la pătrat se anulează; minusul din față sau de sub pătrat */
  G.sqrtMix = function (R, lvl) {
    var n = nonSq(R, 2, 60), b = R.int(3, 14), kind = R.pick(tier(lvl, ['sq', 'neg'], ['sq', 'neg', 'nsq', 'sum'], ['nsq', 'in', 'sum', 'in', 'dif'])), eq, v, why;
    if (kind === 'sq') { eq = '(√' + n + ')^2'; v = n; why = '√' + n + ' este numărul al cărui pătrat este ' + n + ', deci (√' + n + ')^2 = ' + n + '.'; }
    else if (kind === 'nsq') { eq = '(−√' + n + ')^2'; v = n; why = 'Două numere opuse au același pătrat: (−√' + n + ')^2 = (√' + n + ')^2 = ' + n + '.'; }
    else if (kind === 'neg') { eq = '−√' + b * b; v = -b; why = 'Întâi radicalul, apoi minusul din față: √' + b * b + ' = ' + b + ', deci rezultatul este −' + b + '.'; }
    else if (kind === 'in') { eq = rt('(−' + b + ')^2'); v = b; why = 'Calculăm întâi sub radical: (−' + b + ')^2 = ' + b * b + '. Apoi √' + b * b + ' = ' + b + '. Rezultatul nu este negativ.'; }
    else {
      var c = R.int(2, 10); if (c === b) c++;
      var pl = kind === 'sum'; eq = '√' + b * b + (pl ? ' + ' : ' − ') + '√' + c * c; v = pl ? b + c : b - c;
      why = '√' + b * b + ' = ' + b + ' și √' + c * c + ' = ' + c + '. Rezultatul este ' + b + (pl ? ' + ' : ' − ') + c + ' = ' + (v < 0 ? '−' : '') + Math.abs(v) + '.';
    }
    return { t: 'num', q: R.pick(['Calculează.', 'Cât este?']), eq: eq, a: F(v), form: 'int', why: why, hint: kind === 'neg' ? 'Minusul este în fața radicalului, nu sub el.' : kind === 'sum' || kind === 'dif' ? 'Calculează fiecare radical separat.' : 'Ce număr are pătratul de sub radical?' };
  };

  /* ================= 4.2 Fracții și zecimale sub radical ================= */
  G.sqrtFrac = function (R, lvl) {
    var f = properFrac(R, tier(lvl, 7, 11, 15), tier(lvl, 9, 12, 15)), A = sq(f);
    return { t: 'num', q: R.pick(['Calculează.', 'Ce fracție are acest pătrat? Calculează radicalul.', 'Scrie rezultatul ca fracție.']), eq: rt(fs(A)), a: f, form: 'frac', reduced: true,
      why: sqf(f) + ', deci ' + rt(fs(A)) + ' = ' + fs(f) + '.', hint: 'Numărătorul este pătratul cărui număr? Dar numitorul?' };
  };
  G.sqrtDec = function (R, lvl) {
    var f = tier(lvl, decN(R, 1, 9, 1), decN(R, 2, 25, 1), R.bool() ? decN(R, 1, 15, 2) : decN(R, 11, 35, 1)), A = sq(f), pl = String(fd(A)).split(',')[1].length;
    return { t: 'num', q: R.pick(['Calculează.', 'Cât este? Scrie un număr zecimal.']), eq: rt(fd(A)), a: f, form: 'dec',
      why: fd(A) + ' are ' + PM.pl(pl, 'zecimală', 'zecimale') + ', deci rezultatul are ' + PM.pl(pl / 2, 'zecimală', 'zecimale') + '. ' + sqd(f) + '. Deci ' + rt(fd(A)) + ' = ' + fd(f) + '.',
      hint: 'Uită-te la cifre fără virgulă, apoi numără zecimalele: rezultatul are jumătate.' };
  };
  G.sqrtDecMc = function (R, lvl) {
    var f = decN(R, tier(lvl, 2, 11, 21), tier(lvl, 9, 19, 49), 1), A = sq(f), g = PM.add(f, F(R.pick([2, 4]), 10));
    return mcS(R, R.pick(['Alege valoarea radicalului ' + rt(fd(A)) + '.', 'Cu cât este egal ' + rt(fd(A)) + '?']), fd(f), [fd(PM.div(f, F(10))), fd(PM.mul(f, F(10))), fd(g), fd(PM.div(A, F(2)))],
      { why: sqd(f) + '. Celelalte numere, ridicate la pătrat, nu dau ' + fd(A) + '.', hint: 'Ridică la pătrat fiecare variantă.' });
  };
  G.sqrtPrep = function (R, lvl) {
    var kind = R.pick(tier(lvl, ['simp', 'prod'], ['simp', 'mixed', 'prod', 'quot'], ['simp', 'mixed', 'pow', 'sum', 'prod'])), f, eq, why;
    if (kind === 'simp' || kind === 'quot') {
      if (kind === 'quot') f = F(R.int(2, 9)); else f = properFrac(R, tier(lvl, 5, 7, 9), tier(lvl, 6, 8, 9));
      var A = sq(f), k = R.int(2, tier(lvl, 3, 5, 7)); if (isSq(k)) k++;
      eq = rt(fr(A.n * k, A.d * k)); why = 'Simplificăm fracția prin ' + k + ': ' + fr(A.n * k, A.d * k) + ' = ' + fs(A) + '. Apoi ' + rt(fs(A)) + ' = ' + fs(f) + '.';
    } else if (kind === 'mixed') {
      do { f = properFrac(R, 13, 6); } while (f.n < f.d); var B = sq(f), w = Math.floor(B.n / B.d), r = B.n % B.d, mx = w + fr(r, B.d);
      eq = rt(mx); why = 'Introducem întregii în fracție: ' + mx + ' = ' + fs(B) + '. Apoi ' + rt(fs(B)) + ' = ' + fs(f) + '.';
    } else if (kind === 'prod') {
      var p = R.pick([[2, 8], [2, 18], [3, 12], [2, 32], [3, 27], [5, 20], [2, 50], [4, 9], [4, 25], [9, 16]]), dec = lvl > 0 && R.bool();
      var x = dec ? F(p[0], 10) : F(p[0]), y = dec ? F(p[1] * 10) : F(p[1]); f = PM.sqrtF(PM.mul(x, y));
      eq = rt(fd(x) + ' · ' + fd(y)); why = 'Calculăm întâi produsul: ' + fd(x) + ' · ' + fd(y) + ' = ' + p[0] * p[1] + '. Apoi √' + p[0] * p[1] + ' = ' + fs(f) + '.';
    } else if (kind === 'pow') {
      var a = R.int(2, 5), b = R.int(3, 9); f = F(a * b); eq = rt(a * a + ' · ' + b + '^2');
      why = a * a + ' · ' + b + '^2 = ' + a * a + ' · ' + b * b + ' = ' + a * a * b * b + '. Apoi √' + a * a * b * b + ' = ' + a * b + '.';
    } else {
      var t = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]); f = F(t[2]); eq = rt(t[0] + '^2 + ' + t[1] + '^2');
      why = 'Calculăm întâi suma de sub radical: ' + t[0] * t[0] + ' + ' + t[1] * t[1] + ' = ' + t[2] * t[2] + '. Apoi √' + t[2] * t[2] + ' = ' + t[2] + '. Nu este ' + (t[0] + t[1]) + ': nu putem lua radicalul din fiecare termen.';
    }
    return { t: 'num', q: R.pick(['Calculează întâi ce este sub radical.', 'Calculează.']), eq: eq, a: f, form: f.d === 1 ? 'int' : 'frac', reduced: true, why: why,
      hint: kind === 'simp' || kind === 'quot' ? 'Simplifică fracția.' : kind === 'mixed' ? 'Scrie numărul mixt ca fracție.' : 'Fă calculul de sub radical, apoi extrage rădăcina.' };
  };
  G.asRadical = function (R, lvl) {
    var f = lvl === 0 ? F(R.int(2, 12)) : lvl === 1 ? (R.bool(0.3) ? F(R.int(11, 20)) : decN(R, 2, 15, 1)) : decN(R, 11, 29, 1), A = sq(f);
    return { t: 'rad', q: R.pick(['Scrie numărul ' + fd(f) + ' ca radical.', 'Ce număr punem sub radical ca să fie egal cu ' + fd(f) + '?']), a: { r: A },
      why: sqd(f) + ', deci ' + fd(f) + ' = ' + rt(fd(A)) + '.', hint: 'Ridică la pătrat numărul ' + fd(f) + '.' };
  };
  G.asRadicalMc = function (R, lvl) {
    var f = properFrac(R, tier(lvl, 5, 7, 9), 8), A = sq(f);
    return mcS(R, 'Cum se scrie ' + fs(f) + ' ca radical?', rt(fs(A)), [rt(fs(f)), rt(fr(f.n * 2, f.d * 2)), rt(fr(A.n, f.d)), rt(fr(f.n, A.d))].filter(function (x) { return x !== rt(fs(A)); }),
      { why: 'Ridicăm la pătrat și numărătorul, și numitorul: ' + sqf(f) + ', deci ' + fs(f) + ' = ' + rt(fs(A)) + '.', hint: 'Pătratul fracției se pune sub radical.' });
  };
  G.sqrtBug = function (R, lvl) {
    if (R.bool()) {
      var a = R.pick([[3, 4], [6, 8], [5, 12], [9, 12]]), s1 = a[0] * a[0], s2 = a[1] * a[1];
      return { t: 'bug', q: 'Care linie conține greșeala?', lines: [rt(s1 + ' + ' + s2), '= √' + s1 + ' + √' + s2, '= ' + a[0] + ' + ' + a[1], '= ' + (a[0] + a[1])], bad: 1,
        why: 'Radicalul unei sume nu este suma radicalilor. Adunăm întâi: ' + s1 + ' + ' + s2 + ' = ' + (s1 + s2) + ', apoi √' + (s1 + s2) + ' = ' + Math.round(Math.sqrt(s1 + s2)) + '.', hint: 'Ce se calculează întâi: suma sau radicalul?' };
    }
    var f = decN(R, 2, 9, 1), A = sq(f), n = f.n * (10 / f.d), wrong = PM.div(f, F(10)), dn = Math.round(PM.val(A) * 100);
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: [rt(fd(A)), '= ' + rt(fr(dn, 100)), '= ' + fr(n, 100), '= ' + fd(wrong)], bad: 2,
      why: 'Extragem rădăcina și din numitor: √100 = 10, deci ' + rt(fr(dn, 100)) + ' = ' + fr(n, 10) + ' = ' + fd(f) + '.', hint: 'Verifică numitorul: ce s-a întâmplat cu 100?' };
  };

  /* ================= 4.3 Estimare și rotunjire ================= */
  var bounds = function (n) { var k = Math.floor(Math.sqrt(n)); return k; };
  G.betweenInt = function (R, lvl) {
    var n = nonSq(R, tier(lvl, 5, 20, 100), tier(lvl, 50, 120, 230)), k = bounds(n);
    var o = function (x) { return 'între ' + x + ' și ' + (x + 1); }, far = Math.floor(n / 2);
    return mcS(R, R.pick(['Între ce numere naturale consecutive se află √' + n + '?', 'Unde se află √' + n + ' pe axă?']), o(k), R.shuffle([o(k + 1), o(k - 1), o(far > k + 2 ? far : k + 2)]),
      { why: k * k + ' < ' + n + ' < ' + (k + 1) * (k + 1) + ', deci ' + k + ' < √' + n + ' < ' + (k + 1) + '.', hint: 'Între ce pătrate perfecte se află ' + n + '?' });
  };
  G.squeezeInt = function (R, lvl) {
    var n = nonSq(R, tier(lvl, 3, 12, 30), 98), k = bounds(n);
    return { t: 'squeeze', q: 'În ce interval se află √' + n + '? Atinge-l pe axă.', a: F(n), k: -1, lo: 0, depth: 1, ans: k + ' < √' + n + ' < ' + (k + 1),
      why: k + '^2 = ' + k * k + ' și ' + (k + 1) + '^2 = ' + (k + 1) * (k + 1) + '. ' + k * k + ' < ' + n + ' < ' + (k + 1) * (k + 1) + ', deci √' + n + ' este între ' + k + ' și ' + (k + 1) + '.', hint: 'Caută capetele ale căror pătrate îl prind pe ' + n + ' între ele.' };
  };
  G.squeezeDec = function (R, lvl) {
    var n = nonSq(R, 2, tier(lvl, 15, 40, 40)), lo = bounds(n), depth = lvl === 2 ? 2 : 1, p = Math.pow(10, depth), x = Math.floor(Math.sqrt(n) * p), A = F(x, p), B = F(x + 1, p);
    return { t: 'squeeze', q: '√' + n + ' este între ' + lo + ' și ' + (lo + 1) + '. Găsește ' + (depth === 1 ? 'intervalul de o zecime' : 'intervalul de o sutime') + ' în care se află.', a: F(n), k: 0, lo: lo, depth: depth, ans: fd(A) + ' < √' + n + ' < ' + fd(B),
      why: sqd(A) + ' și ' + sqd(B) + '. ' + fd(sq(A)) + ' < ' + n + ' < ' + fd(sq(B)) + ', deci ' + fd(A) + ' < √' + n + ' < ' + fd(B) + '.', hint: 'Pătratul capătului din stânga trebuie să fie mai mic decât ' + n + ', iar al celui din dreapta mai mare.' };
  };
  G.binsBetween = function (R, lvl) {
    var lo = tier(lvl, R.int(1, 4), R.int(3, 7), R.int(6, 11)), items = [], b, k, n, used = {}, cnt = R.shuffle([2, 2, 2]);
    if (lvl === 2) cnt = R.shuffle([2, 2, 3]);
    for (b = 0; b < 3; b++) for (k = 0; k < cnt[b]; k++) { do { n = R.int((lo + b) * (lo + b) + 1, (lo + b + 1) * (lo + b + 1) - 1); } while (used[n]); used[n] = 1; items.push({ t: '√' + n, b: b }); }
    var bn = [0, 1, 2].map(function (i) { return { l: 'Între ' + (lo + i) + ' și ' + (lo + i + 1), s: '' }; });
    return { t: 'bins', kind: 'between', lo: lo, q: 'Trage fiecare radical în intervalul în care se află.', bins: bn, items: R.shuffle(items),
      why: 'Comparăm cu pătratele perfecte: ' + [0, 1, 2, 3].map(function (i) { return (lo + i) + '^2 = ' + (lo + i) * (lo + i); }).join(', ') + '.', hint: 'Între ce pătrate perfecte se află numărul de sub radical?' };
  };
  G.nearInt = function (R, lvl) {
    var n = nonSq(R, tier(lvl, 3, 20, 90), tier(lvl, 60, 130, 230)), k = bounds(n), up = Math.sqrt(n) > k + 0.5, h = F(2 * k + 1, 2);
    return { t: 'num', q: R.pick(['Rotunjește la cel mai apropiat număr natural.', 'Care este cel mai apropiat număr natural?', 'Estimează cu un număr natural.']), eq: '√' + n + ' ≈ ▢', a: F(up ? k + 1 : k), form: 'int',
      why: '√' + n + ' este între ' + k + ' și ' + (k + 1) + '. Mijlocul este ' + fd(h) + ', iar ' + sqd(h) + '. ' + n + (up ? ' > ' : ' < ') + fd(sq(h)) + ', deci √' + n + ' ≈ ' + (up ? k + 1 : k) + '.', hint: 'Găsește întâi între ce numere naturale se află. Apoi vezi de care este mai aproape.' };
  };
  G.roundRoot = function (R, lvl) {
    var n = nonSq(R, 2, tier(lvl, 20, 60, 150)), pl = lvl === 0 ? 1 : 2, v = Math.sqrt(n), ds = (Math.floor(v * 1e5) / 1e5).toFixed(5);
    var shown = Math.floor(v * 1e5 + 1e-7) / 1e5; ds = shown.toFixed(5).replace('.', ',');
    var p = Math.pow(10, pl), dig = +ds.split(',')[1].charAt(pl), up = dig >= 5, a = F(Math.floor(v * p) + (up ? 1 : 0), p);
    return { t: 'num', q: 'Calculatorul arată √' + n + ' = ' + ds + '… Rotunjește la ' + (pl === 1 ? 'zecimi.' : 'sutimi.'), a: a, form: 'dec', kind: 'round', n: n, pl: pl,
      why: 'Ne uităm la cifra ' + (pl === 1 ? 'sutimilor' : 'miimilor') + ': ' + dig + '. ' + (up ? 'Este 5 sau mai mare, deci mărim cu 1 cifra ' + (pl === 1 ? 'zecimilor' : 'sutimilor') + '.' : 'Este mai mică decât 5, deci cifra ' + (pl === 1 ? 'zecimilor' : 'sutimilor') + ' rămâne.') + ' √' + n + ' ≈ ' + fd(a) + '.',
      hint: 'Uită-te la prima cifră pe care o lași deoparte.' };
  };
  G.countNat = function (R, lvl) {
    var a = nonSq(R, 2, tier(lvl, 10, 30, 60)), b; do { b = nonSq(R, a + 10, a + tier(lvl, 40, 80, 120)); } while (bounds(b) - bounds(a) < 2);
    var x = bounds(a) + 1, y = bounds(b), list = []; for (var i = x; i <= y; i++) list.push(i);
    return { t: 'num', q: 'Câte numere naturale sunt între √' + a + ' și √' + b + '?', a: F(list.length), form: 'int', kind: 'count', lo: a, hi: b,
      why: '√' + a + ' este între ' + (x - 1) + ' și ' + x + ', iar √' + b + ' este între ' + y + ' și ' + (y + 1) + '. Numerele naturale dintre ele: ' + list.join(', ') + '.', hint: 'Găsește primul număr natural mai mare decât √' + a + ' și ultimul mai mic decât √' + b + '.' };
  };

  /* ================= 4.4 Compararea ================= */
  G.cmpRad = function (R, lvl) {
    var kind = R.pick(tier(lvl, ['rr', 'nr', 'nr'], ['nr', 'nr', 'dr'], ['dr', 'fr', 'nr', 'neg'])), A, B, x, y, why, neg = false, c;
    var W = function (t) { return t < 0 ? ' < ' : t > 0 ? ' > ' : ' = '; };
    if (kind === 'rr') { var p = nonSq(R, 2, 60), q; do { q = nonSq(R, 2, 60); } while (q === p); A = F(p); B = F(q); x = '√' + p; y = '√' + q; c = PM.cmp(A, B); why = p + W(c) + q + ', deci ' + x + W(c) + y + '.'; }
    else if (kind === 'fr') { var f = properFrac(R, 6, 7), g = R.pick([F(1, 2), F(1, 3), F(2, 3), F(2, 5), F(3, 5), F(3, 2)]); A = sq(f); B = g; x = fs(f); y = rt(fs(g)); c = PM.cmp(A, B); var L = PM.lcm(A.d, B.d);
      why = fs(f) + ' = ' + rt(fs(A)) + '. ' + fr(A.n * L / A.d, L) + W(c) + fr(B.n * L / B.d, L) + ', deci ' + x + W(c) + y + '.'; }
    else {
      var d = kind === 'dr' ? decN(R, 11, 45, 1) : F(R.int(3, lvl === 0 ? 9 : 14)), dl = R.pick(kind === 'dr' ? [0, 1] : [-3, -2, -1, 1, 2, 3, 0]), nn = Math.max(2, Math.floor(PM.val(sq(d))) + dl);
      A = sq(d); B = F(nn); x = fd(d); y = '√' + nn; c = PM.cmp(A, B); why = fd(d) + ' = ' + rt(fd(A)) + '. ' + fd(A) + W(c) + nn + ', deci ' + x + W(c) + y + '.';
      if (kind === 'neg') { neg = true; why += ' La numerele negative ordinea se inversează: −' + x + W(-c) + '−' + y + '.'; }
      if (kind === 'nr' && R.bool()) { var t = x; x = y; y = t; c = -c; if (true) why = fd(d) + ' = ' + rt(fd(A)) + '. ' + nn + W(c) + fd(A) + ', deci ' + x + W(c) + y + '.'; }
    }
    if (neg) { x = '−' + x; y = '−' + y; c = -c; }
    return { t: 'mc', kind: 'cmp', q: R.pick(['Compară numerele.', 'Alege semnul potrivit.']), eq: x + '  ▢  ' + y, opts: ['<', '=', '>'], a: c + 1, fixed: true, big: true, why: why,
      hint: 'Scrie ambele numere ca radicali, apoi compară ce este sub radical.' };
  };
  G.rankRad = function (R, lvl) {
    var cnt = tier(lvl, 3, 4, 5), vals = [], guard = 0, seen = {}, mid = R.int(4, 8);   /* de la nivelul 1, numerele sunt apropiate între ele */
    while (vals.length < cnt && guard++ < 600) {
      var k = R.int(0, 2), s, t;
      if (k === 0 || (lvl === 0 && k === 2)) { var n = lvl === 0 ? R.int(2, 9) : R.int(mid - 1, mid + 1); s = F(n * n); t = String(n); }
      else if (k === 1 || lvl === 0) { var r = lvl === 0 ? nonSq(R, 3, 90) : nonSq(R, mid * mid - 2 * mid, mid * mid + 2 * mid + 2); s = F(r); t = '√' + r; }
      else { var f = decN(R, mid * 10 - 9, mid * 10 + 9, 1); s = sq(f); t = fd(f); }
      var key = fs(s); if (seen[key]) continue; seen[key] = 1; vals.push({ s: s, t: t, rad: /√/.test(t) });
      var nr = vals.filter(function (v) { return v.rad; }).length;
      if (vals.length === cnt && (nr < Math.min(2, cnt - 1) || nr === cnt)) { vals = []; seen = {}; }
    }
    vals.sort(function (a, b) { return PM.cmp(a.s, b.s); });
    var asc = R.bool(0.7), out = asc ? vals : vals.slice().reverse();
    return { t: 'rank', dir: asc ? 'asc' : 'desc', q: 'Trage cardurile în ordine ' + (asc ? 'crescătoare' : 'descrescătoare') + ', de la ' + (asc ? 'cel mai mic la cel mai mare' : 'cel mai mare la cel mai mic') + '.', tiles: out.map(function (v) { return v.t; }),
      why: 'Scriem fiecare număr ca radical: ' + out.filter(function (v) { return !v.rad; }).map(function (v) { return v.t + ' = ' + rt(fd(v.s)); }).join(', ') + '. Apoi ordonăm numerele de sub radical: ' + out.map(function (v) { return fd(v.s); }).join(asc ? ' < ' : ' > ') + '.', hint: 'Ridică la pătrat fiecare număr și compară pătratele.' };
  };
  G.binsCmp = function (R, lvl) {
    var n = R.int(tier(lvl, 3, 5, 8), tier(lvl, 7, 10, 13)), q = n * n, items = [], used = {}, b, k, x, cnt = [2, 1, 2];
    if (lvl > 0) cnt = R.pick([[3, 1, 2], [2, 1, 3]]);
    for (b = 0; b < 3; b++) for (k = 0; k < cnt[b]; k++) {
      do { x = b === 1 ? q : b === 0 ? R.int(Math.max(2, q - 9), q - 1) : R.int(q + 1, q + 9); } while (used[x]);
      used[x] = 1; items.push({ t: '√' + x, b: b });
    }
    return { t: 'bins', kind: 'cmp', n: n, q: 'Compară fiecare radical cu ' + n + ' și trage-l în cutia lui.', bins: [{ l: 'Mai mici', s: 'decât ' + n }, { l: 'Egale', s: 'cu ' + n }, { l: 'Mai mari', s: 'decât ' + n }], items: R.shuffle(items),
      why: n + ' = √' + q + '. Radicalii cu numărul de sub radical mai mic decât ' + q + ' sunt mai mici decât ' + n + ', ceilalți sunt mai mari.', hint: 'Scrie ' + n + ' ca radical.' };
  };
  G.multiRad = function (R, lvl) {
    var n = R.int(tier(lvl, 3, 5, 8), tier(lvl, 7, 10, 14)), big = R.bool(), q = n * n, opts = [], used = {}, ans = [], want = R.int(2, 3), i, x;
    for (i = 0; i < 5; i++) { do { x = i < want ? (big ? R.int(q + 1, q + 14) : R.int(Math.max(2, q - 8), q - 1)) : (big ? R.int(Math.max(2, q - 8), q - 1) : R.int(q + 1, q + 14)); } while (used[x]); used[x] = 1; opts.push(x); }
    opts = R.shuffle(opts); opts.forEach(function (v, j) { if (big ? v > q : v < q) ans.push(j); });
    return { t: 'multi', kind: 'cmp', n: n, big: big, q: 'Alege toți radicalii ' + (big ? 'mai mari' : 'mai mici') + ' decât ' + n + '.', opts: opts.map(function (v) { return '√' + v; }), ans: ans,
      why: n + ' = √' + q + '. Căutăm radicalii care au sub radical un număr ' + (big ? 'mai mare' : 'mai mic') + ' decât ' + q + '.', hint: 'Cât este ' + n + '^2?' };
  };
  G.cmpBug = function (R, lvl) {
    var n = R.int(5, tier(lvl, 8, 10, 13)), k = R.int(2 * n + 1, n * n - 2); while (isSq(k)) k++;
    if (k >= n * n) k = n * n - 1;
    return { t: 'bug', q: 'Un elev compară ' + n + ' cu √' + k + '. Care linie conține greșeala?', lines: ['Compar ' + n + ' și √' + k, n + ' = √' + 2 * n, 2 * n + ' < ' + k, 'deci ' + n + ' < √' + k], bad: 1,
      why: 'Numărul se ridică la pătrat, nu se dublează: ' + n + ' = √' + n * n + '. ' + n * n + ' > ' + k + ', deci ' + n + ' > √' + k + '.', hint: 'Cum scriem un număr ca radical?' };
  };

  /* ================= 4.5 Ecuațiile x² = a și √x = a ================= */
  function eqVal(R, lvl) {
    var k = R.pick(tier(lvl, ['i'], ['i', 'd', 'f'], ['d', 'f', 'f', 'i']));
    if (k === 'i') return { f: F(R.int(lvl === 0 ? 1 : 6, lvl === 0 ? 12 : 15)) };
    if (k === 'd') return { f: decN(R, 2, 15, 1), dec: true };
    return { f: properFrac(R, 7, 9) };
  }
  G.eqTwo = function (R, lvl) {
    var e = eqVal(R, lvl), f = e.f, w = e.dec ? fd : fs, A = sq(f), eq = 'x^2 = ' + w(A), pre = '';
    if (lvl === 2 && f.d === 1 && R.bool(0.6)) {
      if (R.bool()) { var k = R.int(2, 5); eq = k + 'x^2 = ' + k * A.n; pre = 'Împărțim ambele părți la ' + k + ': x^2 = ' + A.n + '. '; }
      else { eq = 'x^2 − ' + A.n + ' = 0'; pre = 'Trecem ' + A.n + ' în partea dreaptă: x^2 = ' + A.n + '. '; }
    }
    return { t: 'two', q: R.pick(['Rezolvă ecuația.', 'Găsește ambele soluții.', 'Pentru ce valori ale lui x este adevărată egalitatea?']), eq: eq, a: [f, PM.neg(f)], dec: !!e.dec,
      why: pre + 'Două numere opuse au pătratul ' + w(A) + ': ' + w(f) + ' și −' + w(f) + '. Soluțiile sunt x = ' + w(f) + ' și x = −' + w(f) + '.', hint: 'Ce număr pozitiv are pătratul ' + w(A) + '? Dar ce număr negativ?' };
  };
  G.eqCount = function (R, lvl) {
    var k = R.pick(tier(lvl, [0, 1, 2, 2], [0, 1, 2, 3], [0, 1, 2, 3, 3])), v, why;
    if (k === 0) { v = '−' + R.pick([R.int(2, 12), R.int(2, 9) * 9, 16, 25, 49]); why = 'Pătratul unui număr nu este niciodată negativ, deci ecuația nu are soluții.'; }
    else if (k === 1) { v = '0'; why = 'Doar 0 are pătratul 0, deci x = 0 este singura soluție.'; }
    else if (k === 2) { var f = eqVal(R, lvl).f; v = fs(sq(f)); why = 'Soluțiile sunt opuse: x = ' + fs(f) + ' și x = −' + fs(f) + '.'; }
    else { var n = nonSq(R, 2, 60); v = String(n); why = n + ' nu este pătratul niciunui număr rațional: ' + bounds(n) + '^2 = ' + bounds(n) * bounds(n) + ' și ' + (bounds(n) + 1) + '^2 = ' + (bounds(n) + 1) * (bounds(n) + 1) + ', iar nici fracțiile dintre ele nu dau exact ' + n + '. Deci în ℚ nu are soluții.'; }
    return { t: 'mc', kind: 'eqcount', val: v, q: 'Câte soluții are ecuația în mulțimea ℚ a numerelor raționale?', eq: 'x^2 = ' + v, opts: ['Nicio soluție', 'O soluție', 'Două soluții'], a: k === 3 ? 0 : k, fixed: true, why: why, hint: 'Ce numere raționale, ridicate la pătrat, dau ' + v + '?' };
  };
  G.binsEq = function (R, lvl) {
    var items = [], used = {}, add = function (t, b) { if (used[t]) return false; used[t] = 1; items.push({ t: 'x^2 = ' + t, b: b }); return true; };
    var two = 0, no = 0, W2 = tier(lvl, 2, 3, 3), W0 = tier(lvl, 2, 2, 3);
    while (two < W2) if (add(fs(sq(eqVal(R, lvl).f)), 0)) two++;
    add('0', 1);
    while (no < W0) if (add(R.bool(0.7) || lvl === 0 ? '−' + R.int(1, 60) : '−' + fr(1, R.int(2, 9)), 2)) no++;
    return { t: 'bins', kind: 'eqsq', q: 'Câte soluții are fiecare ecuație? Trage-o în cutia potrivită.', bins: [{ l: 'Două soluții', s: '' }, { l: 'O soluție', s: '' }, { l: 'Nicio soluție', s: '' }], items: R.shuffle(items),
      why: 'Dacă numărul din dreapta este pozitiv, soluțiile sunt două numere opuse. Dacă este 0, soluția este doar 0. Dacă este negativ, nu există soluții.', hint: 'Uită-te la semnul numărului din dreapta.' };
  };
  G.rootEq = function (R, lvl) {
    var f = lvl === 0 ? F(R.int(1, 12)) : lvl === 1 ? (R.bool() ? F(R.int(6, 20)) : decN(R, 2, 12, 1)) : (R.bool() ? decN(R, 11, 25, 1) : properFrac(R, 7, 9)), w = f.d === 1 || 10 % f.d === 0 && lvl < 2 ? fd : (PM.isFiniteDec(f) && 10 % f.d === 0 ? fd : fs), A = sq(f);
    return { t: 'num', q: R.pick(['Află numărul x.', 'Rezolvă ecuația.', 'Ce număr este sub radical?']), eq: '√x = ' + w(f), a: A, form: 'any',
      why: 'Ridicăm la pătrat: x = ' + (w === fs && f.d > 1 ? '(' + w(f) + ')' : w(f)) + '^2 = ' + w(A) + '. Verificăm: ' + rt(w(A)) + ' = ' + w(f) + '.', hint: 'Numărul de sub radical este pătratul rezultatului.' };
  };
  G.rootEqMc = function (R, lvl) {
    var n = R.int(2, 12);
    if (R.bool(0.55)) return mcS(R, 'Ce soluție are ecuația √x = −' + n + '?', 'Nu are soluții', ['x = ' + n * n, 'x = −' + n * n, 'x = −' + 2 * n],
      { why: 'Un radical nu este niciodată negativ, deci √x nu poate fi egal cu −' + n + '.', hint: 'Poate fi negativ rezultatul unui radical?' });
    return mcS(R, 'Care este soluția ecuației √x = ' + n + '?', 'x = ' + n * n, n * n === 2 * n ? ['x = 2', 'x = −4', 'Nu are soluții'] : ['x = ' + 2 * n, 'x = −' + n * n, 'Nu are soluții'],
      { why: 'Ridicăm la pătrat: x = ' + n + '^2 = ' + n * n + '.', hint: 'x este numărul al cărui radical este ' + n + '.' });
  };
  G.eqVsRoot = function (R, lvl) {
    var b = R.int(2, tier(lvl, 9, 12, 15)), a = b * b;
    var ok = R.pick(['Ecuația x^2 = ' + a + ' are două soluții, iar √' + a + ' este un singur număr', 'Soluțiile ecuației x^2 = ' + a + ' sunt ' + b + ' și −' + b]);
    return mcS(R, 'Care afirmație este adevărată?', ok, R.shuffle(['√' + a + ' este egal cu ' + b + ' și cu −' + b, 'Ecuația x^2 = ' + a + ' are doar soluția ' + b, 'Ecuația x^2 = −' + a + ' are soluția −' + b]),
      { why: '√' + a + ' = ' + b + ', un singur număr nenegativ. Ecuația x^2 = ' + a + ' are două soluții: ' + b + ' și −' + b + ', pentru că și (−' + b + ')^2 = ' + a + '.', hint: 'Radicalul este mereu nenegativ. Ce se întâmplă cu pătratul unui număr negativ?' });
  };

  /* ================= 4.6 Periodice sub radical. Aria pătratului ================= */
  /* fracții n/3 (perioadă simplă la pătrat) și n/6, n/15, n/30 (perioadă mixtă) */
  function perRoot(R, mixed) {
    var d, n, f, i; do { d = mixed ? R.pick([6, 15, 30, 30]) : R.pick([3, 3, 3, 3, 9, 11]); n = R.int(1, mixed ? 23 : d === 3 ? 20 : d - 1); f = F(n, d); i = PM.decInfo(sq(f)); } while (f.d !== d || i.per.length > (mixed ? 1 : 2) || (mixed ? !i.pre : !!i.pre));
    return f;
  }
  function perWhy(A) {
    var i = PM.decInfo(A), s = fd(A), nn = i.per.length, p0 = i.pre.length, den = (Math.pow(10, nn) - 1) * Math.pow(10, p0), num, txt;
    num = parseInt(i.pre + i.per, 10) - (p0 ? parseInt(i.pre, 10) : 0);
    if (!p0) txt = i.ip ? s + ' = ' + i.ip + fr(num, den) : s + ' = ' + fr(num, den);
    else txt = i.ip ? s + ' = ' + i.ip + ' + ' + fr(parseInt(i.pre + i.per, 10) + '−' + parseInt(i.pre, 10), den) : s + ' = ' + fr(parseInt(i.pre + i.per, 10) + '−' + parseInt(i.pre, 10), den);
    var last = i.ip || p0 ? fs(A) : num === A.n && den === A.d ? '' : fs(A);
    return txt + (last && txt !== s + ' = ' + last ? ' = ' + last : '');
  }
  G.sqrtPer = function (R, lvl) {
    var f = perRoot(R, lvl === 2 && R.bool(0.6)); if (lvl === 0) while (PM.val(f) > 3 || f.d !== 3) f = perRoot(R, false);
    var A = sq(f);
    return { t: 'num', q: R.pick(['Calculează. Scrie rezultatul ca fracție.', 'Cât este? Răspunde cu o fracție.']), eq: rt(fd(A)), a: f, form: f.d === 1 ? 'int' : 'frac', reduced: true,
      why: 'Scriem numărul ca fracție. ' + perWhy(A) + '. Apoi ' + rt(fs(A)) + ' = ' + fs(f) + '.', hint: 'Transformă numărul periodic în fracție, apoi extrage rădăcina.' };
  };
  G.perMatch = function (R, lvl) {
    var out = [], seen = {}, g = 0;
    while (out.length < (lvl === 0 ? 3 : 4) && g++ < 100) { var f = perRoot(R, lvl === 2 && R.bool(0.4)); if (seen[fs(f)] || f.d === 1) continue; seen[fs(f)] = 1; out.push([rt(fd(sq(f))), fs(f)]); }
    return { t: 'match', q: 'Unește fiecare radical cu fracția egală cu el.', pairs: out, why: 'Scriem numerele periodice ca fracții: ' + out.map(function (p) { return p[0] + ' = ' + rt(fs(sq(F(+/\{(\d+)/.exec(p[1])[1], +/\/(\d+)/.exec(p[1])[1])))) + ' = ' + p[1]; }).join('; ') + '.', hint: 'Transformă fiecare număr periodic în fracție.' };
  };
  G.perSteps = function (R, lvl) {
    var f; do { f = perRoot(R, false); } while (f.d !== 3 || f.n < 4); var A = sq(f), i = PM.decInfo(A);
    return { t: 'order', q: 'Pune în ordine pașii pentru ' + rt(fd(A)) + '.', tiles: ['Separăm întregii: ' + i.ip + ' + 0,(' + i.per + ')', 'Scriem numărul mixt ' + i.ip + fr(+i.per, 9), 'Introducem întregii: ' + fs(A), 'Extragem rădăcina: ' + fs(f)],
      why: 'Întâi numărul periodic devine fracție: ' + fd(A) + ' = ' + i.ip + fr(+i.per, 9) + ' = ' + fs(A) + '. La sfârșit extragem rădăcina: ' + fs(f) + '.', hint: 'Radicalul se calculează la sfârșit, când numărul este deja fracție.' };
  };
  G.squarePer = function (R, lvl) {
    var n; do { n = R.int(1, tier(lvl, 5, 10, 16)); } while (n % 3 === 0); var f = F(n, 3), A = sq(f);
    return { t: 'num', q: 'Calculează. Scrie rezultatul ca fracție.', eq: '(' + fd(f) + ')^2', a: A, form: 'frac', reduced: true,
      why: fd(f) + ' = ' + fs(f) + '. ' + sqf(f) + '.', hint: 'Scrie întâi numărul periodic ca fracție.' };
  };
  var THINGS = [['Un teren pătrat', 'm', 6, 30], ['O cameră pătrată', 'm', 3, 9], ['O grădină pătrată', 'm', 8, 25], ['O foaie pătrată', 'cm', 10, 30], ['O placă pătrată de gresie', 'cm', 15, 60]];
  G.areaSide = function (R, lvl) {
    var t = R.pick(THINGS), s = F(R.int(t[2], t[3])), ask = lvl === 0 ? 'side' : R.pick(['side', 'per', 'per']);
    if (lvl === 2 && R.bool(0.6)) s = decN(R, 12, 95, 1);
    var A = sq(s), P = PM.mul(s, F(4)), u = t[1];
    return { t: 'num', q: t[0] + ' are aria ' + fd(A) + '\u00a0' + u + '^2. ' + (ask === 'side' ? 'Ce lungime are latura?' : 'Care este perimetrul?'), a: ask === 'side' ? s : P, form: 'dec', unit: u, kind: 'area', area: A, ask: ask,
      why: 'Latura este ' + rt(fd(A)) + ' = ' + fd(s) + '\u00a0' + u + '.' + (ask === 'per' ? ' Perimetrul este 4 · ' + fd(s) + ' = ' + fd(P) + '\u00a0' + u + '.' : ' Verificăm: ' + sqd(s) + '.'), hint: 'Latura pătratului este rădăcina pătrată a ariei.' };
  };
  G.sideArea = function (R, lvl) {
    var t = R.pick(THINGS), s = lvl === 0 ? F(R.int(3, 15)) : decN(R, 12, tier(lvl, 0, 45, 75), 1), per = lvl > 0 && R.bool(), A = sq(s), u = t[1], P = PM.mul(s, F(4));
    return { t: 'num', q: t[0] + ' are ' + (per ? 'perimetrul ' + fd(P) : 'latura ' + fd(s)) + '\u00a0' + u + '. Care este aria?', a: A, form: 'dec', unit: u + '²', kind: 'sarea', per: per, given: per ? P : s,
      why: (per ? 'Latura este ' + fd(P) + ' : 4 = ' + fd(s) + '\u00a0' + u + '. ' : '') + 'Aria este ' + sqd(s) + '\u00a0' + u + '^2.', hint: per ? 'Află întâi latura: împarte perimetrul la 4.' : 'Aria pătratului este latura la pătrat.' };
  };
  G.twoSquares = function (R, lvl) {
    var p = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), u = R.pick(['m', 'cm']);
    return { t: 'num', q: 'Două pătrate au ariile ' + p[0] * p[0] + '\u00a0' + u + '^2 și ' + p[1] * p[1] + '\u00a0' + u + '^2. Un al treilea pătrat are aria cât cele două împreună. Ce latură are?', a: F(p[2]), form: 'int', unit: u, kind: 'two2', s: p,
      why: 'Adunăm ariile: ' + p[0] * p[0] + ' + ' + p[1] * p[1] + ' = ' + p[2] * p[2] + '. Latura este √' + p[2] * p[2] + ' = ' + p[2] + '\u00a0' + u + '. Nu este ' + p[0] + ' + ' + p[1] + ' = ' + (p[0] + p[1]) + '.', hint: 'Află întâi aria celui de-al treilea pătrat.' };
  };
})(typeof window !== 'undefined' ? window : globalThis);
