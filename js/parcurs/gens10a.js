/* ============================================================
   Parcurs: generatoare pentru clasa a 10-a, capitolul 1 (Numere reale, puteri și logaritmi), temele 1 - 5.
   Ordinea și noțiunile sunt cele din manual, exercițiile sunt proprii. Se adaugă în același obiect G din gens.js; numele încep cu z.
   Scriere: ³√5 radical de ordin 3, 8^{2/3} putere cu exponent fracție, log_2 8 și log_{0,5} 4 logaritmi (vezi lib.js, m).
   Tipurile noi (grow, bank, cube, curve, domino, duel, wheels, mix) sunt descrise în games10.js; ajutoarele sunt în PG.h10.
   Câmpurile kind care încep cu z sunt recalculate separat în scripts/check-parcurs.mjs (check10).
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens6b.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, X = PG.h8, F = PM.F, fs = PM.fmtF, fd = PM.fmtDec, gs = PM.gs, pl = PM.pl;
  var some = H.some, maze = H.maze, memory = H.memory, orderQ = H.orderQ, st = H.st, I = H.I, nonSq = H.nonSq, cmp3 = H.cmp3, swipe = H.swipe;
  var h = PG.h10 = {};

  /* ---------- ajutoare ---------- */
  var sup = h.sup = function (n) { return String(n).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+c); }).join(''); };
  var rt = h.rt = function (k, x) { x = String(x); return (k === 2 ? '' : sup(k)) + '√' + (/^\d+(,\d+)?$/.test(x) ? x : '[' + x + ']'); };
  var ex = h.ex = function (f) { return f.d === 1 ? I(f.n) : (f.n < 0 ? '−' : '') + Math.abs(f.n) + '/' + f.d; };   /* exponentul: 2/3, −1/2, 4 */
  var pw = h.pw = function (b, f) { return b + '^{' + ex(f && f.d ? f : F(f)) + '}'; };
  var ip = h.ip = function (b, n) { var p = 1; for (var i = 0; i < n; i++) p *= b; return p; };
  var num = h.num = function (q, eq, a, why, hint, extra) { a = a.d ? a : F(a); var o = { t: 'num', q: q, eq: eq, a: a, form: a.d === 1 ? 'int' : 'frac', why: why, hint: hint }; for (var k in extra) o[k] = extra[k]; return o; };
  /* fill: așezările bune sunt cele care trec de testul f, dat pe numerele de pe carduri (în ordinea casetelor) */
  var fill = h.fill = function (R, q, eqs, tiles, f, why, hint) {
    tiles = R.shuffle(tiles.map(String).filter(function (x, i, L) { return L.indexOf(x) === i; }));
    var k = eqs.join('').split('▢').length - 1, S = [], seen = {};
    (function go(L, u) { if (L.length === k) { if (!seen[L.join('|')] && f(L)) { seen[L.join('|')] = 1; S.push(L); } return; } tiles.forEach(function (t, i) { if (u.indexOf(i) < 0) go(L.concat([t]), u.concat([i])); }); })([], []);
    return { t: 'fill', q: q, eqs: eqs, tiles: tiles, sols: S, why: why, hint: hint };
  };
  /* domino: fiecare piesă începe cu valoarea cu care se termină cea dinainte. L = [[scrierea 1, scrierea 2] pentru fiecare valoare] */
  var domino = h.domino = function (R, q, L, why, hint) { var D = [], i; for (i = 0; i + 1 < L.length; i++) D.push([L[i][1], L[i + 1][0]]); return { t: 'domino', q: q, dom: D, why: why, hint: hint }; };
  /* duel: se atinge de fiecare dată numărul mai mare. mk() dă [scrierea a, scrierea b, valoarea a, valoarea b] */
  var duel = h.duel = function (R, q, mk, why, hint, k) {
    var L = some(R, function () { var z, g = 0; do { z = mk(); } while (Math.abs(z[2] - z[3]) < 1e-6 && g++ < 200); if (R.bool()) z = [z[1], z[0], z[3], z[2]]; return z; }, k || 5, function (z) { return [z[0], z[1]].sort().join('|'); });
    return { t: 'duel', q: q, rounds: L.map(function (z) { return { a: z[0], b: z[1], w: z[2] > z[3] ? 0 : 1 }; }), why: why, hint: hint };
  };
  var pick2 = function (R, L) { var a = R.pick(L), b; do { b = R.pick(L); } while (b === a); return [a, b]; };
  var free = function (R, lvl) { return R.pick([2, 3, 5, 6, 7, 10, 11, 13].slice(0, tier(lvl, 5, 7, 8))); };
  var dec = function (v, k) { return fd(F(Math.round(v * ip(10, k)), ip(10, k))); };
  var decs = function (v, k) { var s = (Math.floor(v * ip(10, k) + 1e-9) / ip(10, k)).toFixed(k).replace('.', ','); return s + '…'; };   /* primele k zecimale, apoi … */

  /* ================= 1.1 Rațional sau irațional ================= */
  G.zPatt = function (R, lvl) {
    var a, b, w = R.int(1, 9); do { a = R.int(0, 9); b = R.int(0, 9); } while (a === b || (!a && !b));
    var grow = w + ',' + [1, 2, 3, 4].map(function (k) { return String(a) + new Array(k + 1).join(b); }).join('') + '…', per = '' + a + b;
    return mcS(R, 'Care număr este **irațional**?', grow, R.shuffle([w + ',(' + per + ')', w + ',' + per + per + (b || 3), w + ',' + a + '(' + (b || 7) + ')', '√' + w * w, '{' + (w * 10 + 1) + '/7}']), { kind: 'zpatt', why: 'La ' + grow + ' grupele de cifre ' + b + ' devin tot mai lungi. Zecimalele nu se termină și nu se repetă la fel, deci numărul este irațional.', hint: 'Caută numărul fără perioadă și fără sfârșit.' });
  };
  G.zIrrMaze = function (R, lvl) {
    var good = function () { var a = R.int(2, 5), r = R.pick([2, 3, 5, 6, 7]); return R.pick([function () { return '√' + r + ' · √' + r * a * a; }, function () { return '√' + r * a * a + ' : √' + r; }, function () { return '(√' + r + ')^2 + ' + a; }, function () { return '(' + (a + 1) + ' − √' + r + ') + √' + r; }, function () { return '√' + (r + a) * (r + a) + ' − ' + r; }])(); };
    var bad = function () { var a = R.int(2, 7), p = pick2(R, [2, 3, 5, 7]); return R.pick([function () { return '√' + p[0] + ' · √' + p[1]; }, function () { return a + ' + √' + p[0]; }, function () { return '√' + p[0] + ' + √' + p[1]; }, function () { return a + '√' + p[0]; }, function () { return '√' + p[0] + ' : ' + a; }])(); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe calcule cu rezultat **rațional**.', { k: 'rat' }, good, bad, 'Doi radicali pot da un număr rațional: √2 · √8 = √16 = 4. Un număr rațional adunat cu unul irațional dă mereu un număr irațional.', 'Fă calculul sub radical și caută pătrate perfecte.');
  };

  /* ================= 1.2 Periodice ================= */
  var PERD = [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [1, 11], [5, 11], [8, 11], [4, 33], [10, 33], [5, 37], [16, 37], [2, 27], [1, 13], [3, 13]];
  G.zDigit = function (R, lvl) {
    var z = R.pick(lvl === 0 ? PERD.filter(function (x) { return x[1] === 11 || x[1] === 33; }) : lvl === 1 ? PERD.slice(0, 14) : PERD), f = F(z[0], z[1]), p = PM.decInfo(f).per, n = p.length, k = tier(lvl, R.int(20, 60), R.int(30, 100), R.int(100, 400)), r = k % n, d = +p.charAt((r || n) - 1);
    return { t: 'num', kind: 'zdig', f: [z[0], z[1], k], q: 'Știm că ' + fs(f) + ' = 0,(' + p + '). Care este a **' + k + '-a** zecimală?', a: F(d), form: 'int', why: 'Perioada are ' + pl(n, 'cifră', 'cifre') + '. Împărțim ' + k + ' la ' + n + ' și obținem restul ' + r + '. ' + (r ? 'Zecimala căutată este cifra cu numărul ' + r + ' din perioadă, adică ' + d + '.' : 'Restul 0 înseamnă ultima cifră din perioadă, adică ' + d + '.'), hint: 'Împarte ' + k + ' la lungimea perioadei și uită-te la rest.' };
  };
  G.zPerDom = function (R, lvl) {
    var L = some(R, function () { var f; do { f = R.pick([F(R.int(1, 8), 9), F(R.int(1, 14), 15), F(R.int(1, 17), 18), F(R.int(1, 10), 11), F(R.int(1, 5), 6)].slice(0, tier(lvl, 1, 5, 5) + (lvl ? 0 : 0))); } while (!PM.decInfo(f).per); return f; }, tier(lvl, 5, 5, 6), fs);
    return domino(R, 'Pune piesele de domino. Unde se ating, numerele trebuie să fie egale.', L.map(function (f) { return R.bool() ? [fs(f), fd(f)] : [fd(f), fs(f)]; }), 'O periodică simplă are la numitor cifre de 9: 0,(4) = {4/9}. La una mixtă apar și zerouri: 0,1(6) = {16 − 1/90} = {1/6}.', 'Scrie numărul periodic ca fracție, apoi simplifică.');
  };

  /* ================= 1.3 Aproximări ================= */
  var APX = 'Aproximarea **prin lipsă** taie zecimalele. Cea **prin adaos** este cu o unitate mai mare la ultima zecimală.';
  G.zLipsa = function (R, lvl) {
    var n = nonSq(R, 2, tier(lvl, 30, 90, 200)), v = Math.sqrt(n), k = tier(lvl, 1, 2, R.int(1, 3)), up = R.bool(), p = ip(10, k), lo = Math.floor(v * p), a = F(lo + (up ? 1 : 0), p);
    return { t: 'num', kind: 'zlip', n: n, k: k, up: up, q: 'Știm că √' + n + ' = ' + decs(v, 5) + ' Scrie aproximarea lui √' + n + ' prin **' + (up ? 'adaos' : 'lipsă') + '** cu ' + pl(k, 'zecimală', 'zecimale') + '.', a: a, form: 'dec', why: APX + ' Deci ' + fd(F(lo, p)) + ' < √' + n + ' < ' + fd(F(lo + 1, p)) + '.', hint: up ? 'Taie zecimalele, apoi crește ultima cifră cu 1.' : 'Păstrează doar ' + pl(k, 'zecimală', 'zecimale') + '.' };
  };
  G.zAproxSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 12; i++) { var n = nonSq(R, 2, tier(lvl, 40, 60, 99)), v = Math.sqrt(n), p = lvl === 2 && R.bool() ? 100 : 10, lo = Math.floor(v * p), s = R.pick([-1, 1]); T.push({ t: fd(F(lo, p)) + ' < √' + n + ' < ' + fd(F(lo + 1, p)) }); W.push({ t: fd(F(lo + s, p)) + ' < √' + n + ' < ' + fd(F(lo + s + 1, p)) }); }
    return swipe(R, 'Adevărat sau fals?', T, W, 'Ridicăm la pătrat fiecare capăt. De exemplu, 2,6 < √7 < 2,7, pentru că 2,6^2 = 6,76 și 2,7^2 = 7,29.', 'Ridică la pătrat numerele din margini.');
  };
  G.zAproxSum = function (R, lvl) {
    var A = [['√2', 1.41, Math.SQRT2], ['√3', 1.73, Math.sqrt(3)], ['√5', 2.24, Math.sqrt(5)], ['√7', 2.65, Math.sqrt(7)], ['π', 3.14, Math.PI]], p = pick2(R, A), c = lvl === 0 ? 1 : R.int(2, 4), mi = lvl > 0 && c * p[0][1] > p[1][1] + 0.3 && R.bool(), v = Math.round((c * p[0][1] + (mi ? -1 : 1) * p[1][1]) * 100), d = function (x) { return dec(x, 2); };
    var e = (c > 1 ? (p[0][0] === 'π' ? c + ' · π' : c + p[0][0]) : p[0][0]) + (mi ? ' − ' : ' + ') + p[1][0], e2 = (c > 1 ? c + ' · ' : '') + d(p[0][1]) + (mi ? ' − ' : ' + ') + d(p[1][1]);
    return { t: 'num', kind: 'zapx', q: 'Folosim ' + p[0][0] + ' ≈ ' + d(p[0][1]) + ' și ' + p[1][0] + ' ≈ ' + d(p[1][1]) + '. Cât este aproximativ ' + e + '?', eq2: e2, a: F(v, 100), form: 'dec', why: 'Înlocuim cu aproximările: ' + e2 + ' = ' + fd(F(v, 100)) + '.', hint: 'Pune numerele aproximative în locul celor iraționale.' };
  };
  G.zNear = function (R, lvl) {
    var n = nonSq(R, 2, tier(lvl, 50, 99, 150)), v = Math.sqrt(n), b = Math.round(v * 10), W = [b + 3, b - 3, b + 7, b - 6].filter(function (x) { return x > 9; }), sq = PM.mul(F(b, 10), F(b, 10));
    return mcS(R, 'Care număr este cel mai aproape de √' + n + '?', fd(F(b, 10)), W.map(function (x) { return fd(F(x, 10)); }), { kind: 'znear', of: '√' + n, why: 'Ridicăm la pătrat: ' + fd(F(b, 10)) + '^2 = ' + fd(sq) + ', foarte aproape de ' + n + '.', hint: 'Ridică la pătrat fiecare variantă.' });
  };

  /* ================= 2.1 Compararea ================= */
  G.zDuelRad = function (R, lvl) {
    return duel(R, 'Duel! Atinge de fiecare dată numărul **mai mare**.', function () {
      var a = R.int(2, 9), r = R.pick([2, 3, 5, 6, 7]), b = R.int(2, 9), s = R.pick([2, 3, 5, 6, 7]), k = R.int(0, tier(lvl, 1, 2, 3)), v = a * Math.sqrt(r), n;
      if (k === 0) { n = Math.max(1, Math.round(v) + R.pick([0, 0, 1])); return [a + '√' + r, String(n), v, n]; }
      if (k === 1) { n = a * a * r + R.pick([-3, -2, 2, 3, 5]); return [a + '√' + r, '√' + n, v, Math.sqrt(n)]; }
      if (k === 2) return [a + '√' + r, b + '√' + s, v, b * Math.sqrt(s)];
      return ['−' + a + '√' + r, '−' + b + '√' + s, -v, -b * Math.sqrt(s)];
    }, 'Comparăm pătratele: (3√5)^2 = 45 și (5√3)^2 = 75, deci 3√5 < 5√3. La numere negative ordinea se întoarce.', 'Ridică la pătrat ambele numere.');
  };

  /* ================= 2.2 Suma și produsul cu numere iraționale ================= */
  G.zIrrSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 5; i++) {
      var a = R.int(2, 9), r = R.pick([2, 3, 5, 7]), b = R.int(2, 5), p = pick2(R, [2, 3, 5, 7]);
      T.push({ t: '(' + a + ' + √' + r + ') + (' + b + ' − √' + r + ') ∈ ℚ' }, { t: '√' + r + ' · √' + r * b * b + ' ∈ ℚ' }, { t: a + ' + √' + r + ' ∉ ℚ' }, { t: '√' + p[0] + ' · √' + p[1] + ' ∉ ℚ' }, { t: '√' + (a * a) + ' + ' + b + ' ∈ ℚ' });
      W.push({ t: a + '√' + r + ' ∈ ℚ' }, { t: '(' + a + ' + √' + r + ') − √' + r + ' ∉ ℚ' }, { t: '√' + p[0] + ' + √' + p[1] + ' ∈ ℚ' }, { t: '(√' + r + ')^2 ∉ ℚ' }, { t: '(' + b + ' + √' + r + ')^2 ∈ ℚ' });
    }
    return swipe(R, 'Adevărat sau fals?', T, W, 'Rațional plus irațional dă irațional. Dar două numere iraționale pot da un rezultat rațional: (3 + √2) + (1 − √2) = 4.', 'Calculează și vezi dacă radicalul dispare.');
  };
  G.zIrrPick = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6, 7]), a = R.int(2, 5), o = R.pick([2, 3, 5, 7].filter(function (x) { return x !== r; })), good = R.pick(['√' + r + ' · √' + r * a * a, '(' + a + ' − √' + r + ') · (' + a + ' + √' + r + ')', '√' + r * a * a + ' : √' + r, '(√' + r + ' + ' + a + ') − √' + r]);
    return mcS(R, 'Care rezultat este un număr **rațional**?', good, R.shuffle(['√' + r + ' + √' + r, '√' + r + ' · √' + o, '(' + a + ' + √' + r + ')^2', a + ' · √' + r + ' + ' + a]), { kind: 'onlyrat', why: 'La ' + good + ' radicalii dispar din rezultat. În celelalte rămâne un radical.', hint: 'Unde dispar radicalii?' });
  };
  G.zMakeRat = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6, 7]), k = R.int(2, 6), d = r * k * k, m = lvl === 0 ? 0 : R.int(0, 1), o = R.pick([2, 3, 5, 7, 11].filter(function (x) { return x !== r; }));
    if (m) { var a = R.int(2, 9); return mcS(R, 'Ce număr adunăm la ' + a + ' + √' + r + ' ca să obținem un număr rațional?', '5 − √' + r, ['√' + r, '−' + a, '√' + r * 4, '2 + √' + r], { kind: 'zmake', op: '+', of: a + ' + √' + r, why: a + ' + √' + r + ' + 5 − √' + r + ' = ' + (a + 5) + '. Radicalii se reduc.', hint: 'Radicalul trebuie să apară cu semn opus.' }); }
    return mcS(R, 'Cu ce număr înmulțim √' + d + ' ca să obținem un număr rațional?', '√' + r, ['√' + o, String(k), '√' + r + ' + 1', '√' + r * o], { kind: 'zmake', op: '·', of: '√' + d, why: '√' + d + ' = ' + k + '√' + r + ', iar √' + d + ' · √' + r + ' = ' + k + ' · ' + r + ' = ' + k * r + '.', hint: 'Scoate factorii de sub radical.' });
  };

  /* ================= 3.1 Proporții și amestecuri ================= */
  var MIXN = [['ciocolată', 'nuci'], ['ciment', 'nisip'], ['suc', 'apă'], ['cafea', 'lapte'], ['făină', 'zahăr']];
  function mixN(R, lvl) { var a, b; do { a = R.int(1, tier(lvl, 4, 5, 8)); b = R.int(1, tier(lvl, 5, 7, 9)); } while (a === b || PM.gcd(a, b) > 1); var u = R.int(2, tier(lvl, 5, 8, 12)); return { a: a, b: b, u: u, n: R.pick(MIXN) }; }
  var mixW = function (z) { var s = z.a + z.b; return 'Sunt ' + z.a + ' + ' + z.b + ' = ' + s + ' părți egale. O parte are ' + s * z.u + ' : ' + s + ' = ' + z.u + ' kg.'; };
  G.zMix = function (R, lvl) {
    var z = mixN(R, Math.min(lvl, 1)); return { t: 'mix', a: z.a, b: z.b, total: (z.a + z.b) * z.u, names: z.n, q: 'Facem ' + pl((z.a + z.b) * z.u, 'kg', 'kg') + ' de amestec: ' + z.n[0] + ' și ' + z.n[1] + ' în raportul **' + z.a + ' : ' + z.b + '**. Mută linia unde trebuie.', why: mixW(z) + ' Deci punem ' + z.a + ' · ' + z.u + ' = ' + z.a * z.u + ' kg de ' + z.n[0] + ' și ' + z.b + ' · ' + z.u + ' = ' + z.b * z.u + ' kg de ' + z.n[1] + '.', hint: 'În câte părți egale împarți tot amestecul?' };
  };
  G.zMixNum = function (R, lvl) {
    var z = mixN(R, lvl), s = z.a + z.b, back = lvl > 0 && R.bool();
    if (back) return num('Într-un amestec, ' + z.n[0] + ' și ' + z.n[1] + ' sunt în raportul ' + z.a + ' : ' + z.b + '. Sunt ' + z.a * z.u + ' kg de ' + z.n[0] + '. Câte kg are tot amestecul?', undefined, s * z.u, 'O parte are ' + z.a * z.u + ' : ' + z.a + ' = ' + z.u + ' kg. Tot amestecul are ' + s + ' părți, adică ' + s + ' · ' + z.u + ' = ' + s * z.u + ' kg.', 'Află întâi cât are o parte.', { kind: 'zmixb', eq2: s + ' · ' + z.u });
    return num('Amestecăm ' + z.n[0] + ' și ' + z.n[1] + ' în raportul ' + z.a + ' : ' + z.b + ' și obținem ' + pl(s * z.u, 'kg', 'kg') + '. Câte kg de ' + z.n[0] + ' am pus?', undefined, z.a * z.u, mixW(z) + ' Rezultă ' + z.a + ' · ' + z.u + ' = ' + z.a * z.u + ' kg.', 'Adună părțile: ' + z.a + ' + ' + z.b + '.', { kind: 'zmixa', eq2: z.a + ' · ' + z.u });
  };
  G.zShare3 = function (R, lvl) {
    var L = R.shuffle([2, 3, 4, 5, 7]).slice(0, 3).sort(function (a, b) { return a - b; }), s = L[0] + L[1] + L[2], u = R.int(3, tier(lvl, 10, 20, 40)), big = R.bool(), k = big ? 2 : 0;
    return num('Împărțim ' + pl(s * u, 'leu', 'lei') + ' în trei părți proporționale cu ' + L.join(', ') + '. Câți lei are partea cea mai ' + (big ? 'mare' : 'mică') + '?', undefined, L[k] * u, 'Suma este ' + L.join(' + ') + ' = ' + s + ' părți. O parte are ' + s * u + ' : ' + s + ' = ' + pl(u, 'leu', 'lei') + ', deci răspunsul este ' + L[k] + ' · ' + u + ' = ' + L[k] * u + '.', 'Câte părți egale sunt în total?', { kind: 'zshare', eq2: L[k] + ' · ' + u });
  };
  var TOG = []; (function () { for (var a = 2; a <= 12; a++) for (var b = a + 1; b <= 15; b++) if (a * b * 60 % (a + b) === 0) TOG.push([a, b, a * b * 60 / (a + b)]); })();
  G.zTogether = function (R, lvl) {
    var L = TOG.filter(function (z) { return lvl === 0 ? z[2] % 60 === 0 : lvl === 1 ? z[2] % 12 === 0 : true; }), z = R.pick(L), hr = z[2] % 60 === 0, who = R.pick([['Un robinet umple bazinul', 'altul', 'deschise deodată', 'umplu bazinul'], ['O pompă golește rezervorul', 'alta', 'pornite deodată', 'golesc rezervorul']]);
    return num(who[0] + ' în ' + pl(z[0], 'oră', 'ore') + ', iar ' + who[1] + ' în ' + pl(z[1], 'oră', 'ore') + '. În câte ' + (hr ? 'ore' : 'minute') + ' ' + who[3] + ' dacă sunt ' + who[2] + '?', undefined, hr ? z[2] / 60 : z[2], 'Într-o oră fac împreună {1/' + z[0] + '} + {1/' + z[1] + '} = ' + fs(F(z[0] + z[1], z[0] * z[1])) + ' din treabă. Tot lucrul durează ' + fs(F(z[0] * z[1], z[0] + z[1])) + ' ore' + (hr ? '.' : ', adică ' + z[2] + ' de minute.').replace(/(\d+) de minute/, function (_, n) { return pl(+n, 'minut', 'minute'); }), 'Ce parte din treabă face fiecare într-o oră?', { kind: 'ztog', hr: hr });
  };
  G.zDerived = function (R, lvl) {
    var a, b; do { a = R.int(1, 8); b = R.int(2, 9); } while (a === b || PM.gcd(a, b) > 1); var k = R.int(0, tier(lvl, 1, 2, 3)), E = [['{x + y/y}', F(a + b, b)], ['{y/x}', F(b, a)], ['{x/x + y}', F(a, a + b)], ['{x − y/y}', F(a - b, b)]][k];
    return num('Știm că {x/y} = {' + a + '/' + b + '}. Cât este ' + E[0] + '?', undefined, E[1], 'Putem lucra ca și cum x = ' + a + ' și y = ' + b + ': raportul nu se schimbă dacă ambele numere cresc de același număr de ori. Rezultatul este ' + fs(E[1]) + '.', 'Pune x = ' + a + ' și y = ' + b + '.', { kind: 'zder', e: k, ab: [a, b], form: E[1].d === 1 ? 'int' : 'frac' });
  };

  /* ================= 3.2 Procente ================= */
  G.zWhatPct = function (R, lvl) {
    var t = R.pick([20, 25, 40, 50, 80, 200].slice(0, tier(lvl, 4, 5, 6))), a; do { a = R.int(1, t - 1); } while (a * 100 % t); var w = R.pick([['elevi', 'au ales matematica'], ['locuri', 'sunt ocupate'], ['bilete', 's-au vândut']]);
    return num('Din ' + pl(t, w[0], w[0]) + ', ' + a + ' ' + w[1] + '. Ce procent reprezintă?', undefined, a * 100 / t, 'Calculăm raportul: {' + a + '/' + t + '} = {' + a * 100 / t + '/100}, adică ' + a * 100 / t + '%.', 'Scrie raportul ca fracție cu numitorul 100.', { kind: 'zpct', eq2: '100 · ' + a + ' : ' + t });
  };
  G.zSalt = function (R, lvl) {
    var m, p, w, s, n, g = 0; do { m = R.int(1, 8) * 50; p = R.pick([5, 10, 12, 15, 20, 25, 30, 40]); w = R.int(1, 8) * 50; s = m * p / 100; n = s * 100 / (m + w); } while ((n !== Math.round(n) || s !== Math.round(s)) && g++ < 900);
    return num('O soluție de ' + m + ' g conține ' + p + '% sare. Turnăm încă ' + w + ' g de apă. Ce procent de sare are acum?', undefined, n, 'Sarea rămâne aceeași: ' + m + ' · {' + p + '/100} = ' + s + ' g. Acum soluția are ' + (m + w) + ' g, iar {' + s + '/' + (m + w) + '} = {' + n + '/100}. Deci are ' + n + '% sare.', 'Câte grame de sare sunt? Ele nu se schimbă.', { kind: 'zsalt', eq2: '100 · ' + s + ' : ' + (m + w) });
  };
  G.zTwoCuts = function (R, lvl) {
    var L = lvl === 0 ? [10, 20, 50] : [5, 10, 15, 20, 25, 30, 40], p = R.pick(L), q = R.pick(L), v = PM.sub(F(100), F((100 - p) * (100 - q), 100));
    return num('Un preț scade cu ' + p + '%, apoi noul preț scade cu ' + q + '%. Cu câte procente a scăzut în total?', undefined, v, 'Din 100 de lei rămân ' + (100 - p) + ' lei. Apoi rămân ' + (100 - p) + ' · {' + (100 - q) + '/100} = ' + fd(F((100 - p) * (100 - q), 100)) + ' lei. Scăderea totală este de ' + fd(v) + '%, nu de ' + (p + q) + '%.', 'Pornește de la 100 de lei.', { kind: 'zcuts', form: v.d === 1 ? 'int' : 'dec', eq2: '100 − ' + (100 - p) + ' · {' + (100 - q) + '/100}' });
  };

  /* ================= 3.3 Dobânda ================= */
  var DOB = 'Dobânda din fiecare an se calculează din suma **nouă**, nu din cea de la început.';
  G.zBank = function (R, lvl) {
    var b = R.pick([100, 200, 500, 1000]), p = R.pick(lvl === 0 ? [20, 50, 100] : lvl === 1 ? [10, 20, 25, 30, 50] : [8, 10, 12, 15, 20]), n = R.int(2, tier(lvl, 4, 5, 6)), v = b, i, prev; for (i = 0; i < n; i++) { prev = v; v = v * (1 + p / 100); }
    var goal = Math.round((prev + (v - prev) * 0.55) / 10) * 10; if (goal <= prev || goal > v) goal = Math.ceil(prev) + 1;
    var S = [b], x = b; for (i = 0; i < n; i++) { x = x * (1 + p / 100); S.push(Math.round(x * 100) / 100); }
    return { t: 'bank', base: b, p: p, goal: goal, n: n, max: 7, q: 'Pui la bancă ' + pl(b, 'leu', 'lei') + ' cu dobânda de ' + p + '% pe an. După câți ani ai pentru prima dată **peste ' + pl(goal, 'leu', 'lei') + '**?', why: DOB + ' Sumele sunt: ' + S.map(function (y) { return fd(F(Math.round(y * 100), 100)); }).join('; ') + '. Prima care trece de ' + goal + ' este după ' + pl(n, 'an', 'ani') + '.', hint: 'Fiecare an înmulțește suma cu ' + fd(F(100 + p, 100)) + '.' };
  };
  G.zIntNum = function (R, lvl) {
    var p = R.pick(lvl === 0 ? [10, 20, 50] : [5, 10, 20, 30]), n = lvl === 2 ? 3 : 2, b, v, k = F(100 + p, 100), g = 0, i; do { b = 100 * R.int(1, lvl === 0 ? 5 : 20); v = F(b); for (i = 0; i < n; i++) v = PM.mul(v, k); } while (v.d !== 1 && g++ < 500); var down = lvl > 0 && R.bool(0.35) && n === 2 && b * (100 - p) * (100 - p) % 10000 === 0;
    if (down) { v = F(b * (100 - p) * (100 - p) / 10000); return num('Un laptop costă ' + pl(b, 'leu', 'lei') + ' și pierde ' + p + '% din valoare în fiecare an. Cât valorează după 2 ani, în lei?', undefined, v, 'În fiecare an rămân ' + (100 - p) + '% din valoare: ' + b + ' · ' + fd(F(100 - p, 100)) + '^2 = ' + v.n + ' lei.', 'Înmulțește de două ori cu ' + fd(F(100 - p, 100)) + '.', { kind: 'zint', eq2: b + ' · ' + fd(F(100 - p, 100)) + '^2' }); }
    return num('Depui ' + pl(b, 'leu', 'lei') + ' cu dobânda de ' + p + '% pe an, adăugată la sumă în fiecare an. Câți lei ai după ' + n + ' ani?', undefined, v, DOB + ' Obținem ' + b + ' · ' + fd(k) + '^' + n + ' = ' + v.n + ' lei.', 'Înmulțește de ' + (n === 2 ? 'două' : 'trei') + ' ori cu ' + fd(k) + '.', { kind: 'zint', eq2: b + ' · ' + fd(k) + '^' + n });
  };
  G.zIntForm = function (R, lvl) {
    var b = 100 * R.int(2, 30), p = R.pick([3, 4, 5, 6, 8, 12, 15]), n = R.int(3, 9), k = fd(F(100 + p, 100)), dn = lvl > 0 && R.bool(), c = dn ? fd(F(100 - p, 100)) : k, o = dn ? k : fd(F(100 - p, 100));
    return mcS(R, dn ? 'O mașină de ' + pl(b, 'euro', 'euro') + ' pierde ' + p + '% din valoare pe an. Cât valorează după ' + n + ' ani?' : 'Depui ' + pl(b, 'leu', 'lei') + ' cu ' + p + '% pe an, cu dobânda adăugată la sumă. Ce calcul dă suma după ' + n + ' ani?', b + ' · ' + c + '^' + n, [b + ' · ' + n + ' · ' + c, b + ' · ' + o + '^' + n, b + ' + ' + n + ' · ' + p, b + ' · ' + fd(F(p, 100)) + '^' + n], { kind: 'zform', b: b, p: dn ? -p : p, n: n, why: 'În fiecare an suma se înmulțește cu ' + c + '. După ' + n + ' ani am înmulțit de ' + n + ' ori, adică am scris o putere.', hint: 'De câte ori înmulțim cu același număr?' });
  };
  G.zIntSteps = function (R, lvl) {
    var b = 1000 * R.int(1, 5), p = R.pick([10, 20]), c = [b]; for (var i = 0; i < 3; i++) c.push(c[i] * (100 + p) / 100); var k = fd(F(100 + p, 100));
    return orderQ('Depui ' + pl(b, 'leu', 'lei') + ' cu ' + p + '% pe an. Pune calculele în ordinea anilor.', [0, 1, 2].slice(0, tier(lvl, 3, 3, 3)).map(function (j) { return gs(c[j]) + ' · ' + k + ' = ' + gs(c[j + 1]); }), DOB, 'Fiecare an pornește de la suma anului dinainte.');
  };
  G.zIntFill = function (R, lvl) {
    var p = R.pick([5, 10, 20, 25, 50]), n = R.int(2, 5), k = fd(F(100 + p, 100)), b = 100 * R.int(1, 9), dn = lvl > 0 && R.bool(), c = dn ? fd(F(100 - p, 100)) : k;
    var o = fill(R, 'Completează calculul: ' + pl(b, 'leu', 'lei') + (dn ? ' scad cu ' : ' cresc cu ') + p + '% pe an, timp de ' + n + ' ani.', ['suma = ' + b + ' · ▢^{▢}'], [c, n, dn ? k : fd(F(100 - p, 100)), p, n + 1], function (z) { return z[0] === c && z[1] === String(n); }, 'Suma se înmulțește în fiecare an cu ' + c + '. Numărul de ani este exponentul.', 'O ' + (dn ? 'scădere' : 'creștere') + ' cu ' + p + '% înseamnă înmulțire cu ' + c + '.'); o.kind = 'zifill'; o.v = [dn ? -p : p, n]; return o;
  };
  G.zPctSwipe = function (R, lvl) {
    var T = [], W = []; for (var i = 0; i < 8; i++) { var p = R.pick([5, 10, 15, 20, 25, 30, 40]), q = R.pick([10, 20, 50]), a = 100 * R.int(2, 9); T.push({ t: a + ' · ' + fd(F(100 + p, 100)) + ' = ' + fd(F(a * (100 + p), 100)) }, { t: fd(F(100 + q, 100)) + '^2 = ' + fd(F((100 + q) * (100 + q), 10000)) }); W.push({ t: fd(F(100 + q, 100)) + '^2 = ' + fd(F(100 + 2 * q, 100)) }, { t: a + ' · ' + fd(F(100 - p, 100)) + ' = ' + (a - p) }); }
    return swipe(R, 'Adevărat sau fals?', T, W, 'O creștere cu 20% înseamnă înmulțire cu 1,2. Două creșteri de 20% înseamnă 1,2^2 = 1,44, adică 44%, nu 40%.', 'Calculează exact, nu aduna procentele.');
  };

  /* ================= 4.1 Radicalul de ordin n ================= */
  var RDEF = 'Radicalul de ordin impar există pentru orice număr. Cel de ordin par există doar pentru numere pozitive sau 0, iar rezultatul lui nu este negativ.';
  function pn(R, lvl) { var k = R.pick(tier(lvl, [3], [3, 4], [3, 4, 5])), b = R.int(2, k === 3 ? tier(lvl, 5, 6, 10) : k === 4 ? 4 : 3); return { k: k, b: b, n: ip(b, k) }; }
  G.zRootNum = function (R, lvl) {
    var z = pn(R, lvl), m = R.int(0, tier(lvl, 1, 2, 3)), neg = z.k % 2 === 1 && R.bool(), c;
    if (m === 2) { c = R.int(2, 5); if (PM.gcd(c, z.b) > 1) c = 1; if (c === 1) m = 0; }
    if (m === 2) { var a = F(c, z.b); return num('Calculează.', rt(z.k, '{' + ip(c, z.k) + '/' + z.n + '}'), a, 'Radicalul se ia sus și jos: ' + c + '^' + z.k + ' = ' + ip(c, z.k) + ' și ' + z.b + '^' + z.k + ' = ' + z.n + '. Deci rezultatul este ' + fs(a) + '.', 'Ce număr ridicat la puterea ' + z.k + ' dă ' + z.n + '?'); }
    if (m === 3) { var d = R.pick([[0.2, '0,2', '0,008', 3], [0.5, '0,5', '0,125', 3], [0.3, '0,3', '0,027', 3], [0.1, '0,1', '0,0001', 4], [0.2, '0,2', '0,0016', 4]]), sg = d[3] === 3 && R.bool(); return { t: 'num', q: 'Calculează. Scrie rezultatul ca număr zecimal.', eq: rt(d[3], (sg ? '−' : '') + d[2]), a: F((sg ? -1 : 1) * Math.round(d[0] * 10), 10), form: 'dec', why: d[1] + '^' + d[3] + ' = ' + d[2] + (sg ? ', iar ordinul este impar, deci semnul minus rămâne' : '') + '.', hint: 'Câte zecimale are rezultatul?' }; }
    return num('Calculează.', rt(z.k, (neg ? '−' : '') + z.n), neg ? -z.b : z.b, (neg ? '(−' + z.b + ')' : z.b) + '^' + z.k + ' = ' + (neg ? '−' : '') + z.n + ', deci rezultatul este ' + I(neg ? -z.b : z.b) + '.', 'Ce număr înmulțit cu el însuși de ' + z.k + ' ori dă ' + (neg ? '−' : '') + z.n + '?');
  };
  G.zRootPop = function (R, lvl) {
    var g = function () { return R.pick([function () { return rt(3, '−' + R.int(2, 40)); }, function () { return rt(4, R.int(2, 60)); }, function () { return rt(5, '−' + R.int(2, 40)); }, function () { return rt(6, R.int(2, 40)); }, function () { return '−' + rt(4, R.int(2, 40)); }])(); };
    var b = function () { return R.pick([function () { return rt(4, '−' + R.int(2, 60)); }, function () { return rt(6, '−' + R.int(2, 40)); }, function () { return rt(2, '−' + R.int(2, 40)); }, function () { return rt(8, '−' + R.int(2, 40)); }])(); };
    return X.pop(R, 'Sparge baloanele cu radicali care **există** în ℝ.', { k: 'sense' }, g, b, RDEF, 'Uită-te la ordin: este par sau impar?');
  };
  G.zRootMem = function (R, lvl) {
    var L = [['³√27', '3'], ['⁴√16', '2'], ['³√[−8]', '−2'], ['³√64', '4'], ['⁵√[−1]', '−1'], ['³√125', '5'], ['⁴√[{1/16}]', '{1/2}'], ['³√[{1/27}]', '{1/3}'], ['³√1000', '10'], ['³√[−27]', '−3'], ['⁶√1', '1'], ['³√0,001', '0,1']];
    return memory(R, lvl, 'Găsește perechile: radicalul și valoarea lui.', R.shuffle(L.slice(0, tier(lvl, 6, 9, 12))).slice(0, 6), RDEF + ' De exemplu, ³√[−8] = −2, pentru că (−2)^3 = −8.');
  };
  G.zRootSwipe = function (R, lvl) {
    var b = R.int(2, 5), c = R.int(2, 9), T = ['³√[−' + ip(b, 3) + '] = −' + b, '⁴√' + ip(b, 4) + ' = ' + b, '−⁴√16 = −2', '⁴√[(−' + c + ')^4] = ' + c, '³√[(−' + c + ')^3] = −' + c, '(⁴√' + c + ')^4 = ' + c, '⁵√0 = 0'], W = ['⁴√16 = −2', '³√[−' + ip(b, 3) + '] = ' + b, '⁴√[(−' + c + ')^4] = −' + c, '³√9 = 3', '³√' + ip(b, 3) + ' = ' + ip(b, 2), '⁴√8 = 2', '⁶√[(−2)^6] = −2'];
    return swipe(R, 'Adevărat sau fals?', st(T), st(W), RDEF + ' De aceea ⁴√[(−3)^4] = 3, dar ³√[(−3)^3] = −3.', 'Ordinul par nu dă niciodată un rezultat negativ.');
  };
  G.zCube = function (R, lvl) {
    var s = R.int(2, tier(lvl, 4, 5, 6)), fit = lvl > 0 && R.bool(0.7), v = ip(s, 3) + (fit ? R.int(1, ip(s + 1, 3) - ip(s, 3) - 1) : 0);
    return fit ? { t: 'cube', v: v, s: s, max: 7, q: 'Ai ' + pl(v, 'cubuleț', 'cubulețe') + '. Construiește cel mai mare cub plin.', why: s + '^3 = ' + ip(s, 3) + ' încape în ' + v + ', dar ' + (s + 1) + '^3 = ' + ip(s + 1, 3) + ' nu mai încape. De aici aflăm că ' + s + ' < ³√' + v + ' < ' + (s + 1) + '.', hint: 'Un cub cu latura n are n · n · n cubulețe.' }
      : { t: 'cube', v: v, s: s, max: 7, q: 'Construiește cubul cu volumul **' + v + '**. Latura lui este ³√' + v + '.', why: s + '^3 = ' + v + ', deci ³√' + v + ' = ' + s + '.', hint: 'Un cub cu latura n are n · n · n cubulețe.' };
  };
  G.zRootBetween = function (R, lvl) {
    var k = lvl === 2 && R.bool() ? 4 : 3, s = R.int(2, k === 4 ? 4 : tier(lvl, 4, 6, 9)), n = R.int(ip(s, k) + 1, ip(s + 1, k) - 1), o = function (x) { return 'între ' + x + ' și ' + (x + 1); };
    return mcS(R, 'Unde se află ' + rt(k, n) + ' pe axă?', o(s), [o(s + 1), o(s - 1), o(s + 2)], { kind: 'zbet', of: rt(k, n), why: s + '^' + k + ' = ' + ip(s, k) + ' și ' + (s + 1) + '^' + k + ' = ' + ip(s + 1, k) + ', iar ' + n + ' este între ele.', hint: 'Caută ' + (k === 3 ? 'cuburile' : 'puterile a patra') + ' vecine cu ' + n + '.' });
  };
  G.zEqN = function (R, lvl) {
    var k = lvl === 0 ? 3 : R.pick([3, 4, 5]), b = R.int(2, k === 3 ? 6 : 3), s = R.sign(), n = ip(b, k);
    if (k === 4) return { t: 'two', q: 'Rezolvă ecuația.', eq: 'x^4 = ' + n, a: [F(b), F(-b)], why: 'Exponentul este par, deci sunt două soluții: ⁴√' + n + ' = ' + b + ' și opusul lui, −' + b + '.', hint: 'Și un număr negativ la puterea a patra dă un rezultat pozitiv.' };
    return num('Rezolvă ecuația. Cât este x?', 'x^' + k + ' = ' + I(s * n), s * b, 'Exponentul este impar, deci există o singură soluție: x = ' + rt(k, I(s * n)) + ' = ' + I(s * b) + '.', 'Extrage radicalul de ordin ' + k + '.', { kind: 'zx' });
  };
  /* trei roți: fiecare se învârte separat, orice combinație adevărată e bună */
  G.zWheelRoot = function (R, lvl) {
    var z = pn(R, Math.max(lvl, 1)), y = pn(R, Math.max(lvl, 1)), ks = [2, 3, 4, 5], A = some(R, function (i) { return i === 0 ? z.n : i === 1 && R.bool() ? y.n : R.pick([8, 9, 16, 25, 27, 32, 64, 81, 125]); }, 4, String), C = some(R, function (i) { return i === 0 ? z.b : R.int(2, 7); }, 4, String);
    return { t: 'wheels', form: 'root', w: [R.shuffle(ks).map(String), R.shuffle(A).map(String), R.shuffle(C).map(String)], q: 'Învârte roțile până când egalitatea este adevărată.', ans: rt(z.k, z.n) + ' = ' + z.b, why: 'De exemplu, ' + rt(z.k, z.n) + ' = ' + z.b + ', pentru că ' + z.b + '^' + z.k + ' = ' + z.n + '.', hint: 'Alege rezultatul, apoi ridică-l la putere.' };
  };

  /* ================= 4.2 Proprietățile radicalilor ================= */
  var RPR = 'Radicalii cu același ordin se înmulțesc sub un singur radical. Radicalul din radical are ordinul egal cu **produsul** ordinelor.';
  var SPL = [[3, 2, 4, 2], [3, 4, 16, 4], [3, 3, 9, 3], [3, 9, 24, 6], [3, 5, 25, 5], [3, 2, 32, 4], [4, 2, 8, 2], [4, 3, 27, 3], [4, 4, 64, 4], [3, 6, 36, 6], [5, 4, 8, 2], [3, 10, 100, 10], [5, 9, 27, 3], [4, 9, 9, 3]];
  G.zRootProd = function (R, lvl) {
    var z = R.pick(SPL.slice(0, tier(lvl, 6, 10, 14))), k = z[0], p = z[1] * z[2], dv = lvl > 0 && R.bool();
    if (dv) { var c = R.int(2, 6), t = z[3], n = ip(t, k); return num('Calculează.', rt(k, n * c) + ' : ' + rt(k, c), t, 'Punem totul sub un singur radical: ' + n * c + ' : ' + c + ' = ' + n + ', iar ' + rt(k, n) + ' = ' + t + '.', 'Împarte numerele de sub radicali.'); }
    return num('Calculează.', rt(k, z[1]) + ' · ' + rt(k, z[2]), z[3], 'Punem totul sub un singur radical: ' + z[1] + ' · ' + z[2] + ' = ' + p + ', iar ' + rt(k, p) + ' = ' + z[3] + '.', 'Înmulțește numerele de sub radicali.');
  };
  G.zRootRoot = function (R, lvl) {
    var a = R.pick([2, 3]), b = R.pick(lvl === 0 ? [2, 3] : [2, 3, 4, 5]), n = R.pick([2, 3, 5, 7, 10, 11]), v = lvl === 2 && R.bool();
    if (v) { var L = R.pick([[2, 3, 64, 2], [3, 2, 64, 2], [2, 2, 81, 3], [2, 2, 16, 2], [2, 3, 729, 3], [2, 2, 625, 5]]); return num('Calculează.', rt(L[0], rt(L[1], L[2])), L[3], 'Ordinele se înmulțesc: ' + L[0] + ' · ' + L[1] + ' = ' + L[0] * L[1] + ', iar ' + L[3] + '^' + L[0] * L[1] + ' = ' + L[2] + '.', 'Scrie un singur radical.'); }
    return num('Scriem cu un singur radical: ' + rt(a, rt(b, n)) + '. Ce ordin are el?', undefined, a * b, 'Ordinele se înmulțesc: ' + a + ' · ' + b + ' = ' + a * b + ', deci ' + rt(a, rt(b, n)) + ' = ' + rt(a * b, n) + '.', 'Înmulțește ordinele celor doi radicali.', { kind: 'zord', of: [a, b, n] });
  };
  G.zRootPow = function (R, lvl) {
    var k = R.pick(lvl === 0 ? [3] : [3, 4, 5]), b = R.pick([2, 3, 5, 7]), j = R.int(1, b > 3 ? 2 : 3), m = k * j;
    return num('Calculează.', '(' + rt(k, b) + ')^{' + m + '}', ip(b, j), m + ' : ' + k + ' = ' + j + ', deci avem ' + pl(j, 'grupă', 'grupe') + ' în care radicalul dispare: ' + b + '^' + j + ' = ' + ip(b, j) + '.', '(' + rt(k, b) + ')^' + k + ' = ' + b);
  };
  G.zRootIdx = function (R, lvl) {
    var k = R.pick([2, 3, 4]), m = R.pick(lvl === 0 ? [2] : [2, 3]), b = R.pick(m === 3 ? [2, 3, 5] : [2, 3, 5, 6, 7, 10]), back = lvl > 0 && R.bool();
    if (back) return num('Ce număr lipsește?', rt(k * m, ip(b, m)) + ' = ' + rt(k, '▢'), b, 'Împărțim la ' + m + ' și ordinul, și exponentul: ' + ip(b, m) + ' = ' + b + '^' + m + ', deci rămâne ' + rt(k, b) + '.', 'Scrie ' + ip(b, m) + ' ca putere.', { kind: 'zbox' });
    return num('Ce număr lipsește?', rt(k, b) + ' = ' + rt(k * m, '▢'), ip(b, m), 'Ordinul s-a înmulțit cu ' + m + ', deci numărul se ridică la puterea ' + m + ': ' + b + '^' + m + ' = ' + ip(b, m) + '.', 'De câte ori a crescut ordinul?', { kind: 'zbox' });
  };
  G.zRootLaw = function (R, lvl) {
    var a = R.int(2, 6), b = R.int(2, 6), k = R.pick([3, 4]), T = [rt(k, a) + ' · ' + rt(k, b) + ' = ' + rt(k, a * b), '√[' + rt(3, a) + '] = ' + rt(6, a), rt(3, a) + ' = ' + rt(6, a * a), '(' + rt(k, a) + ')^' + k + ' = ' + a, rt(k, a * b) + ' : ' + rt(k, b) + ' = ' + rt(k, a), rt(4, a * a) + ' = √' + a], W = [rt(k, a) + ' + ' + rt(k, b) + ' = ' + rt(k, a + b), '√[' + rt(3, a) + '] = ' + rt(5, a), rt(3, a) + ' = ' + rt(6, a), rt(3, a) + ' · √' + b + ' = ' + rt(6, a * b), rt(4, a) + ' = ' + rt(2, a) + ' : 2', '(' + rt(3, a) + ')^2 = ' + a];
    return swipe(R, 'Adevărat sau fals?', st(T), st(W), RPR + ' La adunare regula nu merge: ³√8 + ³√8 = 4, dar ³√16 este mai mic decât 3.', 'Fii atent la ordine și la semnul dintre radicali.');
  };
  G.zRootDom = function (R, lvl) {
    var L = R.shuffle([['³√2 · ³√4', '⁴√16'], ['³√81 : ³√3', '√9'], ['√[√256]', '³√64'], ['(³√5)^3', '√25'], ['⁴√2 · ⁴√648', '³√216'], ['⁵√1', '³√[−1] + 2'], ['³√[−8]', '−⁴√16'], ['(√10)^2', '³√1000']]).slice(0, tier(lvl, 5, 5, 6));
    return domino(R, 'Pune piesele de domino. Unde se ating, valorile trebuie să fie egale.', L.map(function (z) { return R.bool() ? z : [z[1], z[0]]; }), RPR + ' De exemplu, ³√2 · ³√4 = ³√8 = 2.', 'Calculează fiecare parte a pieselor.');
  };
  G.zRootSteps = function (R, lvl) {
    var c = R.int(2, 4), d = R.pick([2, 3, 5]), T = [['³√' + 4 * c * c * c, '³√2'], ['³√' + ip(c, 3) * d, '³√' + d]][lvl === 0 ? 1 : R.int(0, 1)], p = +T[0].slice(2), q = +T[1].slice(2);
    if (q === 2 && p === 4 * c * c * c) return orderQ('Pune în ordine pașii calculului.', ['³√' + p + ' · ³√2', '= ³√[' + p + ' · 2]', '= ³√' + 2 * p, '= ' + 2 * c], RPR, 'Întâi totul merge sub un singur radical.');
    return orderQ('Pune în ordine pașii calculului.', ['³√' + p + ' : ³√' + q, '= ³√[' + p + ' : ' + q + ']', '= ³√' + ip(c, 3), '= ' + c], RPR, 'Întâi totul merge sub un singur radical.');
  };

  /* ================= 4.3 Scoatem și introducem factori ================= */
  function cf(R, lvl) { var k = lvl < 2 ? 3 : R.pick([3, 3, 4]), c = R.int(2, k === 4 ? 3 : tier(lvl, 3, 4, 5)), r = R.pick([2, 3, 5, 6, 7].slice(0, tier(lvl, 3, 4, 5))); return { k: k, c: c, r: r, n: ip(c, k) * r }; }
  G.zOutRoot = function (R, lvl) {
    var z = cf(R, lvl), neg = z.k === 3 && lvl > 0 && R.bool(0.3);
    return { t: 'rad', ord: z.k, coef: true, q: 'Scoate factorul de sub radical.', eq: rt(z.k, (neg ? '−' : '') + z.n), a: { c: F(neg ? -z.c : z.c), r: F(z.r) }, why: z.n + ' = ' + ip(z.c, z.k) + ' · ' + z.r + ' și ' + ip(z.c, z.k) + ' = ' + z.c + '^' + z.k + '. Deci ' + z.c + ' iese în fața radicalului' + (neg ? ', cu semnul minus' : '') + '.', hint: 'Caută un factor de forma n^' + z.k + ': ' + [2, 3, 4].map(function (x) { return ip(x, z.k); }).join(', ') + '.' };
  };
  G.zInRoot = function (R, lvl) {
    var z = cf(R, lvl);
    return num('Introdu factorul sub radical. Ce număr lipsește?', z.c + rt(z.k, z.r) + ' = ' + rt(z.k, '▢'), z.n, 'Numărul din față intră la puterea ' + z.k + ': ' + z.c + '^' + z.k + ' · ' + z.r + ' = ' + ip(z.c, z.k) + ' · ' + z.r + ' = ' + z.n + '.', 'Ridică ' + z.c + ' la puterea ' + z.k + '.', { kind: 'zbox' });
  };
  G.zOutMem = function (R, lvl) {
    var L = some(R, function () { return cf(R, lvl); }, 6, function (z) { return z.n + '|' + z.k; });
    return memory(R, lvl, 'Găsește perechile de numere egale.', L.map(function (z) { return [rt(z.k, z.n), z.c + rt(z.k, z.r)]; }), 'Căutăm un cub perfect sub radicalul de ordin 3: ³√54 = ³√[27 · 2] = 3³√2.');
  };
  G.zRankRoot = function (R, lvl) {
    var L = some(R, function (i) { if (i === 1) { var w = R.int(2, 6); return { t: String(w), n: w * w * w }; } var c = R.int(1, 4), r = R.pick([2, 3, 4, 5, 7]); return { t: (c > 1 ? c : '') + '³√' + r, n: c * c * c * r }; }, tier(lvl, 3, 4, 5), function (z) { return z.n; }).sort(function (a, b) { return a.n - b.n; }), ds = R.bool(); if (ds) L.reverse();
    return { t: 'rank', dir: ds ? 'desc' : 'asc', tiles: L.map(function (z) { return z.t; }), q: 'Pune numerele în ordine ' + (ds ? 'descrescătoare' : 'crescătoare') + '.', why: 'Introducem totul sub radicalul de ordin 3 și comparăm: ' + L.map(function (z) { return z.t + ' = ³√' + z.n; }).join(', ') + '.', hint: 'Ridică fiecare număr la cub.' };
  };
  G.zSameIdx = function (R, lvl) {
    var a = R.int(2, 8), b = R.int(2, 20), k = lvl === 2 && R.bool() ? 4 : 3, l = k === 4 ? 12 : 6, A = ip(a, k === 4 ? 6 : 3), B = ip(b, k === 4 ? 3 : 2), g = 0; while ((A === B || Math.abs(Math.log(A / B)) > 1.6) && g++ < 300) { a = R.int(2, 8); b = R.int(2, 40); A = ip(a, k === 4 ? 6 : 3); B = ip(b, k === 4 ? 3 : 2); }
    return cmp3('Alege semnul potrivit.', '√' + a + ' ▢ ' + rt(k, b), A - B, 'Aducem radicalii la același ordin, ' + l + ': √' + a + ' = ' + rt(l, A) + ' și ' + rt(k, b) + ' = ' + rt(l, B) + '. Comparăm numerele de sub radicali.', 'Scrie ambii radicali cu ordinul ' + l + '.');
  };
  G.zSimSum = function (R, lvl) {
    var r = R.pick([2, 3, 5]), a = R.int(1, 7), c = R.int(2, 4), d = lvl === 2 ? R.pick([2, 3, 4].filter(function (x) { return x !== c; })) : 0, m = R.bool(), v = a + c - (d ? (m ? d : -d) : 0); if (v <= 1) { m = false; v = a + c + d; }
    var e = (a > 1 ? a : '') + '³√' + r + ' + ³√' + ip(c, 3) * r + (d ? (m ? ' − ' : ' + ') + '³√' + ip(d, 3) * r : '');
    return num('Ce număr lipsește?', e + ' = ▢³√' + r, v, '³√' + ip(c, 3) * r + ' = ' + c + '³√' + r + (d ? ' și ³√' + ip(d, 3) * r + ' = ' + d + '³√' + r : '') + '. Adunăm numerele din față și obținem ' + v + '.', 'Scoate factorii, apoi adună radicalii asemenea.', { kind: 'zbox' });
  };
  G.zDuelRoot = function (R, lvl) {
    return duel(R, 'Duel! Atinge de fiecare dată numărul **mai mare**.', function () {
      var k = R.int(0, tier(lvl, 1, 2, 3)), a = R.int(2, 5), n;
      if (k === 0) { n = ip(a, 3) + R.pick([-4, -3, 2, 5, 9]); return ['³√' + n, String(a), Math.cbrt(n), a]; }
      if (k === 1) { var c = R.int(2, 4), r = R.pick([2, 3, 5]); n = c * c * c * r + R.pick([-6, -2, 3, 7]); return [c + '³√' + r, '³√' + n, c * Math.cbrt(r), Math.cbrt(n)]; }
      if (k === 2) { n = R.int(2, 40); return ['√' + n, '³√' + n, Math.sqrt(n), Math.cbrt(n)]; }
      n = R.int(3, 40); return ['³√[−' + n + ']', '−' + a, -Math.cbrt(n), -a];
    }, 'Ridicăm la cub ambele numere: 2 = ³√8, deci ³√9 > 2. Pentru numere mai mari ca 1, un ordin mai mare dă un rezultat mai mic: ³√5 < √5.', 'Ridică la cub ambele numere.');
  };

  /* ================= 5.1 Raționalizarea cu ordin n ================= */
  var RC = [[2, 4], [3, 9], [4, 2], [5, 25], [9, 3], [25, 5]];
  G.zRatCubeMc = function (R, lvl) {
    var z = R.pick(RC), v = Math.round(Math.cbrt(z[0] * z[1])), a = R.int(1, 9);
    return mcS(R, 'Cu ce amplificăm fracția {' + a + '/³√' + z[0] + '} ca să scăpăm de radical la numitor?', '³√' + z[1], ['³√' + z[0], '√' + z[0], '³√' + (z[0] + 6), String(z[0])], { kind: 'zamp', den: '³√' + z[0], why: '³√' + z[0] + ' · ³√' + z[1] + ' = ³√' + z[0] * z[1] + ' = ' + v + '. La ordinul 3 ne trebuie un **cub** perfect sub radical.', hint: 'Ce lipsește până la un cub perfect?' });
  };
  G.zRatCube = function (R, lvl) {
    var z = R.pick(RC.slice(0, tier(lvl, 3, 5, 6))), v = Math.round(Math.cbrt(z[0] * z[1])), c = R.int(2, tier(lvl, 4, 6, 8));
    return { t: 'rad', ord: 3, coef: true, q: 'Raționalizează numitorul.', eq: '{' + c * v + '/³√' + z[0] + '}', a: { c: F(c), r: F(z[1]) }, why: 'Amplificăm cu ³√' + z[1] + ': la numitor rămâne ³√' + z[0] * z[1] + ' = ' + v + ', iar ' + c * v + ' : ' + v + ' = ' + c + '. Rezultatul este ' + c + '³√' + z[1] + '.', hint: 'Amplifică astfel încât la numitor să apară un cub perfect.' };
  };
  G.zRatCubeBug = function (R, lvl) {
    var z = R.pick([[2, 4, 2], [3, 9, 3], [5, 25, 5]]), a = R.int(2, 9) * z[2], bad = R.int(1, 2), L = bad === 1 ? ['{' + a + '/³√' + z[0] + '}', '= {' + a + ' · ³√' + z[0] + '/' + z[0] + '}', '= ' + a / z[0] + '³√' + z[0]] : ['{' + a + '/³√' + z[0] + '}', '= {' + a + ' · ³√' + z[1] + '/³√' + z[0] * z[1] + '}', '= {' + a + '³√' + z[1] + '/' + z[0] * z[1] + '}'];
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: L, bad: bad, why: (bad === 1 ? '³√' + z[0] + ' · ³√' + z[0] + ' = ³√' + z[0] * z[0] + ', nu ' + z[0] + '. Trebuie amplificat cu ³√' + z[1] + '.' : '³√' + z[0] * z[1] + ' = ' + z[2] + ', nu ' + z[0] * z[1] + '.'), hint: 'Verifică numitorul după amplificare.' };
  };

  /* ================= 5.2 Conjugata și formulele cu cuburi ================= */
  G.zTelescope = function (R, lvl) {
    var a = R.int(1, 3), b = a + R.int(1, tier(lvl, 1, 2, 3)), s = a * a, n = b * b, T = [], i; if (n - s > 3) for (i = s; i < s + 2; i++) T.push(i); else for (i = s; i < n; i++) T.push(i);
    var f = function (k) { return '{1/√' + (k + 1) + ' + √' + k + '}'; }, e = n - s > 3 ? f(s) + ' + ' + f(s + 1) + ' + … + ' + f(n - 1) : T.map(f).join(' + ');
    return num('Calculează suma.', e, b - a, 'Fiecare fracție se raționalizează cu expresia conjugată: ' + f(s) + ' = √' + (s + 1) + ' − √' + s + '. Termenii din mijloc se reduc și rămâne √' + n + ' − √' + s + ' = ' + (b - a) + '.', 'Raționalizează prima fracție și vezi ce se repetă.', { kind: 'ztel', eq2: '√' + n + ' − √' + s });
  };
  G.zCubeForm = function (R, lvl) {
    var p, k = lvl > 0 && R.bool(); do { p = pick2(R, [2, 3, 5, 7, 10]); } while (!k && p[0] < p[1]); var a = p[0], b = p[1];
    return num('Calculează.', '(³√' + a + (k ? ' + ' : ' − ') + '³√' + b + ') · (³√' + a * a + (k ? ' − ' : ' + ') + '³√' + a * b + ' + ³√' + b * b + ')', k ? a + b : a - b, 'Este formula ' + (k ? '(a + b) · (a^2 − ab + b^2) = a^3 + b^3' : '(a − b) · (a^2 + ab + b^2) = a^3 − b^3') + '. Obținem ' + a + (k ? ' + ' : ' − ') + b + ' = ' + (k ? a + b : a - b) + '.', 'Recunoști formula ' + (k ? 'sumei' : 'diferenței') + ' cuburilor?');
  };
  G.zConjDuel = function (R, lvl) {
    return duel(R, 'Duel! Atinge numărul **mai mare**. Raționalizează în gând.', function () {
      var a = R.int(2, 7), b = a + R.int(1, 3), k = R.int(0, tier(lvl, 0, 1, 1));
      if (k === 0) return ['{1/√' + a + '}', '{1/√' + b + '}', 1 / Math.sqrt(a), 1 / Math.sqrt(b)];
      return ['{1/√' + (a + 1) + ' − √' + a + '}', '√' + b + ' + √' + (b + 1), 1 / (Math.sqrt(a + 1) - Math.sqrt(a)), Math.sqrt(b) + Math.sqrt(b + 1)];
    }, 'La numărător egal, fracția cu numitorul mai mare este mai mică: {1/√3} < {1/√2}. Cu expresia conjugată, {1/√3 − √2} = √3 + √2.', 'Compară numitorii sau raționalizează.');
  };

  /* ================= 5.3 Radical sub radical ================= */
  /* √[(x + y) + 2√(xy)] = √x + √y */
  function dbl(R, lvl) { var x, y; do { x = R.int(2, tier(lvl, 6, 8, 12)); y = lvl === 0 ? 1 : R.int(1, 7); } while (x <= y || H.isSq(x * y)); return { x: x, y: y, s: x + y, p: x * y, sg: lvl > 0 && R.bool() ? '−' : '+' }; }
  var sr = function (n) { return H.isSq(n) ? String(Math.round(Math.sqrt(n))) : '√' + n; };
  var dt = function (z) { return '√[' + z.s + ' ' + z.sg + ' 2√' + z.p + ']'; }, dr = function (z) { return sr(z.x) + ' ' + z.sg + ' ' + sr(z.y); };
  var DB = 'Căutăm două numere cu suma din față și cu produsul de sub radicalul mic.';
  G.zDblMc = function (R, lvl) {
    var z = dbl(R, lvl), W = [sr(z.s) + ' ' + z.sg + ' ' + sr(z.p), sr(z.x + 1) + ' ' + z.sg + ' ' + sr(z.y), sr(z.x) + ' ' + (z.sg === '+' ? '−' : '+') + ' ' + sr(z.y), sr(z.x + 2) + ' ' + z.sg + ' ' + sr(z.y + 1)];
    return mcS(R, 'Cum se scrie mai simplu ' + dt(z) + '?', dr(z), W, { kind: 'eqv', val: dt(z), why: DB + ' Aici ' + z.x + ' + ' + z.y + ' = ' + z.s + ' și ' + z.x + ' · ' + z.y + ' = ' + z.p + ', deci rezultatul este ' + dr(z) + '.', hint: 'Ce numere au suma ' + z.s + ' și produsul ' + z.p + '?' });
  };
  G.zDblFill = function (R, lvl) {
    var z = dbl(R, Math.max(lvl, 1)); if (H.isSq(z.x) || H.isSq(z.y)) return G.zDblFill(R, lvl);
    var o = fill(R, 'Alege numerele potrivite.', [dt(z) + ' = √▢ ' + z.sg + ' √▢'], [z.x, z.y, z.s, z.x + 1, z.y + 2 === z.x ? z.y + 3 : z.y + 2], function (L) { var a = Math.sqrt(+L[0]), b = Math.sqrt(+L[1]); return Math.abs((z.sg === '+' ? a + b : a - b) - Math.sqrt(z.s + (z.sg === '+' ? 2 : -2) * Math.sqrt(z.p))) < 1e-9; }, DB + ' ' + z.x + ' + ' + z.y + ' = ' + z.s + ' și ' + z.x + ' · ' + z.y + ' = ' + z.p + '.', z.sg === '−' ? 'Primul radical trebuie să fie mai mare.' : 'Suma lor este ' + z.s + '.'); return o;
  };
  G.zDblSum = function (R, lvl) {
    var z = dbl(R, lvl), A = '√[' + z.s + ' + 2√' + z.p + ']', B = '√[' + z.s + ' − 2√' + z.p + ']', hy = H.isSq(z.y), sum = !hy || !H.isSq(z.x) ? (hy ? 'd' : 'p') : 's', q = Math.round(Math.sqrt(z.y));
    if (sum === 'd') return num('Calculează.', A + ' − ' + B, 2 * q, A + ' = √' + z.x + ' + ' + q + ' și ' + B + ' = √' + z.x + ' − ' + q + '. Radicalii se reduc și rămâne ' + 2 * q + '.', DB.replace(/\.$/, '') + ': ' + z.s + ' și ' + z.p + '.');
    return num('Calculează.', A + ' · ' + B, z.x - z.y, 'Sub un singur radical avem suma înmulțită cu diferența: ' + z.s + '^2 − 4 · ' + z.p + ' = ' + (z.x - z.y) * (z.x - z.y) + ', iar √' + (z.x - z.y) * (z.x - z.y) + ' = ' + (z.x - z.y) + '.', 'Pune totul sub un singur radical și folosește (a + b) · (a − b).');
  };
  G.zDblSteps = function (R, lvl) {
    var z = dbl(R, lvl), y1 = sr(z.y), x1 = sr(z.x), y2 = H.isSq(z.y) ? y1 + '^2' : '(' + y1 + ')^2', x2 = H.isSq(z.x) ? x1 + '^2' : '(' + x1 + ')^2';
    return orderQ('Pune pașii în ordine.', [dt(z), '= √[' + z.x + ' ' + z.sg + ' 2√' + z.p + ' + ' + z.y + ']', '= √[(' + dr(z) + ')^2]', '= ' + dr(z)], DB + ' Apoi recunoaștem pătratul unei ' + (z.sg === '+' ? 'sume' : 'diferențe') + ': ' + x2 + ' = ' + z.x + ' și ' + y2 + ' = ' + z.y + '.', 'Desfă numărul ' + z.s + ' în două părți.');
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);
