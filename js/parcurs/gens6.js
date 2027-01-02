/* ============================================================
   Parcurs: generatoare pentru temele 8 - 11 ale clasei a 7-a: factori sub radical, operații cu radicali, puteri, ordinea operațiilor (ordinea și noțiunile din manual, exerciții proprii).
   Se adaugă în același obiect G din gens.js. „3√5” înseamnă 3 · √5.
   Tip nou (desenul în visuals.js, comportamentul în inter.js):
     pull {q, n, f: [factorii primi ai lui n], ans}   scoți perechile de factori egali de sub radical
   Tipul rad (gens4.js) are aici și eq: expresia a cărei valoare este c√r.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? (require('./gens.js'), require('./gens2.js'), require('./gens3.js'), require('./gens4.js'), require('./gens5.js')) : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS;
  var F = PM.F, fs = PM.fmtF, fd = PM.fmtDec;
  var fr = function (n, d) { return '{' + n + '/' + d + '}'; };
  var I = function (n) { return (n < 0 ? '−' : '') + Math.abs(n); };
  var P = function (n) { return n < 0 ? '(' + I(n) + ')' : String(n); };
  var FREE = [2, 3, 5, 6, 7, 10, 11];
  /* n = c^2 · r, cu r fără factori pătrați */
  function simp(n) { var c = 1; for (var k = 2; k * k <= n; k++) while (n % (k * k) === 0) { n /= k * k; c *= k; } return [c, n]; }
  function primes(n) { var o = []; for (var p = 2; p <= n; p++) while (n % p === 0) { o.push(p); n /= p; } return o; }
  function biggest(n) { var c = simp(n)[0]; return c * c; }
  /* c√r, scris ca în caiet */
  function rd(c, r) { if (r === 1 || c === 0) return I(c); return (c === 1 ? '' : c === -1 ? '−' : I(c)) + '√' + r; }
  function sum(parts) { return parts.map(function (x, i) { var t = rd(Math.abs(x[0]), x[1]); return i === 0 ? (x[0] < 0 ? '−' : '') + t : (x[0] < 0 ? '− ' : '+ ') + t; }).join(' '); }
  /* răspuns de forma c√r (sau întreg, dacă r = 1) */
  function ans(q, eq, c, r, why, hint) { return r === 1 ? { t: 'num', q: q, eq: eq, a: F(c), form: 'int', why: why, hint: hint } : { t: 'rad', coef: true, q: q + ' Scrie cel mai mic număr natural sub radical.', eq: eq, a: { c: F(c), r: F(r) }, why: why, hint: hint }; }
  function two(R, lo, hi) { var a = R.int(lo, hi), b; do { b = R.int(lo, hi); } while (b === a); return [a, b]; }
  var cmpOpts = ['<', '=', '>'];
  var cmp3 = function (q, eq, d, why, hint) { return { t: 'mc', q: q, eq: eq, opts: cmpOpts, a: Math.abs(d) < 1e-9 ? 1 : d < 0 ? 0 : 2, fixed: true, big: true, why: why, hint: hint }; };
  function bins(R, q, kind, labels, make, extra) {
    var cnt = [2, 2, 2], items = [], seen = {}, g = 0;
    for (var b = 0; b < 3; b++) for (var k = 0; k < cnt[b]; k++) { var t; do { t = make(b, k); } while (seen[t] && g++ < 400); if (!seen[t]) items.push({ t: t, b: b }); seen[t] = 1; }
    var o = { t: 'bins', kind: kind, q: q, bins: labels.map(function (l) { return { l: l[0], s: l[1] || '' }; }), items: R.shuffle(items) };
    for (var e in extra) o[e] = extra[e]; return o;
  }

  /* ================= 8.1 Radicalul unui produs și al unui cât ================= */
  G.rootMul = function (R, lvl) {
    var r = R.pick(FREE.slice(0, lvl ? 7 : 3)), t = two(R, 1, tier(lvl, 3, 5, 6)), a = r * t[0] * t[0], b = r * t[1] * t[1], v = r * t[0] * t[1];
    return { t: 'num', q: 'Calculează.', eq: '√' + a + ' · √' + b, a: F(v), form: 'int', why: 'Punem totul sub un singur radical: √' + a + ' · √' + b + ' = √[' + a + ' · ' + b + '] = √' + a * b + ' = ' + v + '.', hint: 'Produsul a doi radicali este radicalul produsului.' };
  };
  G.rootSplit = function (R, lvl) {
    var t = two(R, 2, tier(lvl, 7, 10, 12)), a = F(t[0] * t[0]), b = F(t[1] * t[1]), v = F(t[0] * t[1]), w = fd;
    if (lvl === 2) { b = F(t[1] * t[1], 100); v = F(t[0] * t[1], 10); }
    return { t: 'num', q: 'Calculează fără să înmulțești sub radical.', eq: '√[' + w(a) + ' · ' + w(b) + ']', a: v, form: v.d === 1 ? 'int' : 'dec', why: 'Radicalul unui produs este produsul radicalilor: √' + w(a) + ' · √' + w(b) + ' = ' + t[0] + ' · ' + w(PM.sqrtF(b)) + ' = ' + w(v) + '.', hint: 'Extrage rădăcina din fiecare factor.' };
  };
  G.rootDiv = function (R, lvl) {
    var r = R.pick(FREE), k = R.int(2, tier(lvl, 5, 8, 11)), a = r * k * k, frac = lvl > 0 && R.bool(), eq = frac ? '{√' + a + '/√' + r + '}' : '√' + a + ' : √' + r;
    return { t: 'num', q: 'Calculează.', eq: eq, a: F(k), form: 'int', why: 'Câtul a doi radicali este radicalul câtului: ' + eq + ' = √[' + a + ' : ' + r + '] = √' + k * k + ' = ' + k + '.', hint: 'Împarte întâi numerele de sub radicali.' };
  };
  G.rootOne = function (R, lvl) {
    var a, b, dv = lvl > 0 && R.bool(); do { a = R.int(2, 9); b = R.int(2, 9); } while (PM.sqrtF(F(a * b)) || a === b);
    if (dv) return { t: 'rad', q: 'Scrie rezultatul sub un singur radical.', eq: '√' + a * b + ' : √' + a, a: { r: F(b) }, why: '√' + a * b + ' : √' + a + ' = √[' + a * b + ' : ' + a + '] = √' + b + '.', hint: 'Împarte numerele de sub radicali.' };
    return { t: 'rad', q: 'Scrie rezultatul sub un singur radical.', eq: '√' + a + ' · √' + b, a: { r: F(a * b) }, why: '√' + a + ' · √' + b + ' = √[' + a + ' · ' + b + '] = √' + a * b + '.', hint: 'Înmulțește numerele de sub radicali.' };
  };
  G.rootTrue = function (R, lvl) {
    var t = R.pick([[3, 4], [6, 8], [5, 12], [2, 5], [2, 7], [3, 5]]), a = t[0] * t[0], b = t[1] * t[1];
    var T = ['√[' + a + ' · ' + b + '] = √' + a + ' · √' + b, '√[' + b + ' : ' + a + '] = √' + b + ' : √' + a], W = ['√[' + a + ' + ' + b + '] = √' + a + ' + √' + b, '√[' + b + ' − ' + a + '] = √' + b + ' − √' + a, '√' + a + ' + √' + b + ' = √' + (a + b), '√[' + a + ' · ' + b + '] = ' + a * b];
    return mcS(R, 'Care egalitate este adevărată?', T[lvl === 0 ? 0 : R.int(0, 1)], R.shuffle(W), { kind: 'eqs', why: 'Radicalul se poate desface la un produs sau la un cât, dar nu la o sumă sau la o diferență. √' + a + ' + √' + b + ' = ' + (t[0] + t[1]) + ', iar ' + (t[0] + t[1]) + '^2 = ' + (t[0] + t[1]) * (t[0] + t[1]) + ', nu ' + (a + b) + '.', hint: 'Verifică prin calcul fiecare parte.' });
  };

  /* ================= 8.2 Scoaterea factorilor ================= */
  function outN(R, lvl) { var c, r, n; do { c = R.int(2, tier(lvl, 5, 8, 12)); r = R.pick(FREE.slice(0, tier(lvl, 3, 5, 7))); n = c * c * r; } while (n > tier(lvl, 80, 200, 500)); return [c, r, n]; }
  G.pullOut = function (R, lvl) {
    var x; do { x = outN(R, lvl); } while (primes(x[2]).length > 7);
    var f = primes(x[2]);
    return { t: 'pull', q: 'Am descompus numărul din √' + x[2] + '. Scoate de sub radical tot ce se poate.', n: x[2], f: f, ans: '√' + x[2] + ' = ' + rd(x[0], x[1]), why: 'Fiecare pereche de factori egali iese ca un singur factor. √' + x[2] + ' = ' + rd(x[0], x[1]) + ', pentru că ' + x[0] + '^2 · ' + x[1] + ' = ' + x[2] + '.', hint: 'Caută doi factori egali.' };
  };
  G.outRad = function (R, lvl) {
    var x = outN(R, lvl), k = lvl === 2 && R.bool() ? R.int(2, 4) : 1, eq = rd(k, x[2]);
    return ans('Scoate factorul de sub radical.', eq, k * x[0], x[1], x[2] + ' = ' + x[0] * x[0] + ' · ' + x[1] + ', deci √' + x[2] + ' = √' + x[0] * x[0] + ' · √' + x[1] + ' = ' + rd(x[0], x[1]) + '.' + (k > 1 ? ' Apoi ' + k + ' · ' + rd(x[0], x[1]) + ' = ' + rd(k * x[0], x[1]) + '.' : ''), 'Caută cel mai mare pătrat perfect la care se împarte ' + x[2] + '.');
  };
  G.outSquare = function (R, lvl) {
    var x; do { x = outN(R, lvl || 1); } while (x[0] < 3);
    var W = [4, 9, 16, 25, 36, 49, 64].filter(function (s) { return s !== x[0] * x[0]; });
    W.sort(function (a, b) { return (x[2] % a ? 1 : 0) - (x[2] % b ? 1 : 0); });
    return mcS(R, 'Care este cel mai mare pătrat perfect la care se împarte ' + x[2] + '?', String(x[0] * x[0]), W.slice(0, 3).map(String), { kind: 'bigsq', n: x[2], why: x[2] + ' = ' + x[0] * x[0] + ' · ' + x[1] + ', iar ' + x[1] + ' nu se mai împarte la niciun pătrat mai mare decât 1. De aceea √' + x[2] + ' = ' + rd(x[0], x[1]) + '.', hint: 'Încearcă pe rând: 4, 9, 16, 25, 36…' });
  };
  G.outMatch = function (R, lvl) {
    var o = [], seen = {}, g = 0; while (o.length < 4 && g++ < 200) { var x = outN(R, lvl); if (seen[x[2]] || seen['r' + x[0] + x[1]]) continue; seen[x[2]] = 1; o.push(['√' + x[2], rd(x[0], x[1])]); }
    return { t: 'match', q: 'Unește numerele egale.', pairs: o, why: 'Scoatem factorii: ' + o.map(function (p) { return p[0] + ' = ' + p[1]; }).join('; ') + '.', hint: 'Ridică la pătrat numărul din fața radicalului și înmulțește.' };
  };
  G.outBug = function (R, lvl) {
    var x = outN(R, lvl);
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: ['√' + x[2], '= √[' + x[0] * x[0] + ' · ' + x[1] + ']', '= √' + x[0] * x[0] + ' · √' + x[1], '= ' + rd(x[0] * x[0], x[1])], bad: 3, why: '√' + x[0] * x[0] + ' = ' + x[0] + ', nu ' + x[0] * x[0] + '. Corect: √' + x[2] + ' = ' + rd(x[0], x[1]) + '.', hint: 'Cât este √' + x[0] * x[0] + '?' };
  };

  /* ================= 8.3 Introducerea factorilor ================= */
  G.inRad = function (R, lvl) {
    var c = R.int(2, tier(lvl, 5, 9, 12)), r = R.pick([2, 3, 5, 6, 7, 10]);
    return { t: 'rad', q: 'Introdu factorul sub radical.', eq: rd(c, r), a: { r: F(c * c * r) }, why: c + ' = √' + c * c + ', deci ' + rd(c, r) + ' = √[' + c * c + ' · ' + r + '] = √' + c * c * r + '.', hint: 'Ridică factorul la pătrat, apoi înmulțește.' };
  };
  G.inNeg = function (R, lvl) {
    var c = R.int(2, tier(lvl, 5, 8, 11)), r = R.pick([2, 3, 5, 6, 7]);
    return mcS(R, 'Cum scriem −' + c + '√' + r + ' cu factorul sub radical?', '−√' + c * c * r, ['√' + c * c * r, '−√' + c * r, '√' + c * r], { kind: 'eqv', val: '−' + c + '√' + r, why: 'Sub radical intră doar ' + c + ', ridicat la pătrat. Minusul rămâne în față: −' + c + '√' + r + ' = −√[' + c * c + ' · ' + r + '] = −√' + c * c * r + '.', hint: 'Numărul este negativ, iar un radical nu poate fi negativ.' });
  };
  G.inMatch = function (R, lvl) {
    var o = [], seen = {}, g = 0; while (o.length < 4 && g++ < 200) { var c = R.int(2, tier(lvl, 4, 7, 9)), r = R.pick([2, 3, 5, 6, 7]), n = c * c * r, s = lvl > 0 && R.bool(0.4) ? '−' : ''; if (seen[n]) continue; seen[n] = 1; o.push([s + c + '√' + r, s + '√' + n]); }
    return { t: 'match', q: 'Unește numerele egale.', pairs: o, why: 'Factorul intră sub radical la pătrat: ' + o.map(function (p) { return p[0] + ' = ' + p[1]; }).join('; ') + '.', hint: 'Factorul intră sub radical ridicat la pătrat.' };
  };
  G.inTrue = function (R, lvl) {
    var c = R.int(2, 9), r = R.pick([3, 5, 6, 7]), T = [c + '√' + r + ' = √' + c * c * r, '−' + c + '√' + r + ' = −√' + c * c * r], W = [c + '√' + r + ' = √' + c * r, '−' + c + '√' + r + ' = √' + c * c * r, c + '√' + r + ' = √' + c * r * r, c + '√' + r + ' = ' + c * r];
    if (c === r) W.splice(2, 1);
    return mcS(R, 'Care egalitate este adevărată?', T[lvl === 0 ? 0 : R.int(0, 1)], R.shuffle(W), { kind: 'eqs', why: c + '√' + r + ' = √' + c * c + ' · √' + r + ' = √' + c * c * r + '. Un minus din față rămâne în față.', hint: 'Cine este ' + c + ', scris ca radical?' });
  };
  G.inBug = function (R, lvl) {
    var c = R.int(2, 7), r = R.pick([2, 3, 5, 6]);
    if (R.bool()) return { t: 'bug', q: 'Care linie conține greșeala?', lines: ['−' + c + '√' + r, '= √[(−' + c + ')^2 · ' + r + ']', '= √[' + c * c + ' · ' + r + ']', '= √' + c * c * r], bad: 1, why: 'Un număr negativ nu poate fi egal cu un radical, care nu este negativ. Minusul rămâne în față: −' + c + '√' + r + ' = −√' + c * c * r + '.', hint: 'Compară semnele: ce semn are prima linie?' };
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: [c + '√' + r, '= √' + c * c + ' · √' + r, '= √[' + c * c + ' + ' + r + ']', '= √' + (c * c + r)], bad: 2, why: 'La înmulțirea radicalilor înmulțim numerele de sub ei: ' + c + '√' + r + ' = √[' + c * c + ' · ' + r + '] = √' + c * c * r + '.', hint: 'Ce facem cu numerele de sub radicali când îi înmulțim?' };
  };

  /* ================= 8.4 Compararea ================= */
  function pairCR(R, lvl) { var a, b, c, d; do { a = R.int(2, tier(lvl, 5, 8, 11)); c = R.int(2, tier(lvl, 5, 8, 11)); b = R.pick(FREE); d = R.pick(FREE); } while (b === d || a === c || Math.abs(a * a * b - c * c * d) > tier(lvl, 60, 40, 25)); return [a, b, c, d]; }
  G.cmpCoef = function (R, lvl) {
    var p = pairCR(R, lvl), x = p[0] * p[0] * p[1], y = p[2] * p[2] * p[3], s = lvl > 0 && R.bool() ? '−' : '', d = x - y;
    if (R.bool(0.15)) { p = [6, 2, 3, 8]; x = y = 72; d = 0; }
    var A = p[0] + '√' + p[1], B = p[2] + '√' + p[3], c = d === 0 ? '=' : d < 0 ? '<' : '>', cn = d === 0 ? '=' : d < 0 ? '>' : '<';
    return cmp3('Ce semn punem?', s + A + ' ▢ ' + s + B, s ? -d : d, A + ' = √' + x + ' și ' + B + ' = √' + y + '. ' + x + ' ' + c + ' ' + y + ', deci ' + A + ' ' + c + ' ' + B + '.' + (s && d ? ' La numerele negative ordinea se schimbă: −' + A + ' ' + cn + ' −' + B + '.' : ''), 'Introdu factorii sub radicali, apoi compară.');
  };
  G.rankCoef = function (R, lvl) {
    var o = [], g = 0; while (o.length < (lvl === 0 ? 3 : 4) && g++ < 400) { var c = R.int(1, 6), r = R.pick(FREE), n = c * c * r, t = rd(c, r); if (R.bool(0.3)) { c = R.int(2, 9); n = c * c; t = String(c); } if (n > 110 || o.some(function (x) { return Math.abs(x.n - n) < 2; })) continue; o.push({ t: t, n: n }); }
    o.sort(function (a, b) { return a.n - b.n; });
    return { t: 'rank', dir: 'asc', q: 'Ordonează crescător, de la cel mai mic.', tiles: o.map(function (x) { return x.t; }), why: 'Le scriem pe toate ca radicali: ' + o.map(function (x) { return x.t + ' = √' + x.n; }).join('; ').replace(/(^|; )(√\d+) = \2(?=;|$)/g, '$1$2') + '.', hint: 'Introdu fiecare factor sub radical.' };
  };
  G.binsCoef = function (R, lvl) {
    var n = R.int(5, tier(lvl, 7, 9, 12)), s = n * n, mk = function (lo, hi) { var c, r; do { c = R.int(2, 6); r = R.pick(FREE); } while (c * c * r <= lo || c * c * r >= hi); return c + '√' + r; };
    return bins(R, 'Compară fiecare număr cu ' + n + '.', 'cmp', [['Mai mici'], ['Egale'], ['Mai mari']], function (b, i) { return b === 0 ? mk(0, s) : b === 2 ? mk(s, 400) : i ? '√' + s : fr(n * 2, 2); }, { n: n, why: n + ' = √' + s + '. Introducem factorii sub radical și comparăm cu ' + s + '.', hint: 'Cât este pătratul lui ' + n + '?' });
  };
  G.coefBetween = function (R, lvl) {
    var c, r, n, k; do { c = R.int(2, tier(lvl, 4, 6, 9)); r = R.pick(FREE); n = c * c * r; k = Math.floor(Math.sqrt(n)); } while (k < 3);
    var o = function (x) { return 'între ' + x + ' și ' + (x + 1); };
    return mcS(R, 'Între ce numere naturale consecutive se află ' + c + '√' + r + '?', o(k), [o(k + 1), o(k - 1), o(c * r)], { why: c + '√' + r + ' = √' + n + ', iar ' + k * k + ' < ' + n + ' < ' + (k + 1) * (k + 1) + ', deci ' + k + ' < ' + c + '√' + r + ' < ' + (k + 1) + '.', hint: 'Scrie întâi numărul ca un singur radical.' });
  };

  /* ================= 9.1 Radicali asemenea ================= */
  G.addSim = function (R, lvl) {
    var r = R.pick(FREE), k = lvl === 0 ? 2 : 3, p, s; do { p = []; s = 0; for (var i = 0; i < k; i++) { var c = R.int(1, 9) * (i && R.bool(lvl ? 0.5 : 0.35) ? -1 : 1); p.push([c, r]); s += c; } } while (Math.abs(s) < 2 || Math.abs(s) > 20);
    return ans('Calculează.', sum(p), s, r, 'Adunăm doar numerele din fața radicalului: ' + p.map(function (x, i) { return i ? (x[0] < 0 ? '− ' : '+ ') + Math.abs(x[0]) : I(x[0]); }).join(' ') + ' = ' + I(s) + '. Radicalul √' + r + ' rămâne: ' + sum(p) + ' = ' + rd(s, r) + '.', 'Gândește-te la √' + r + ' ca la un obiect: câte ai în total?');
  };
  G.simMulti = function (R, lvl) {
    var r = R.pick([2, 3, 5]), other = [2, 3, 5, 6, 7].filter(function (x) { return x !== r; }), mk = function (q) { var c = R.int(2, 6); return lvl === 0 || R.bool(0.4) ? c + '√' + q : '√' + c * c * q; }, good = [], bad = [], g = 0;
    while (good.length < 2 && g++ < 99) { var x = mk(r); if (good.indexOf(x) < 0) good.push(x); } while (bad.length < 3 && g++ < 199) { var y = mk(R.pick(other)); if (bad.indexOf(y) < 0) bad.push(y); }
    var all = R.shuffle(good.map(function (t) { return [t, 1]; }).concat(bad.map(function (t) { return [t, 0]; }))), a = []; all.forEach(function (t, i) { if (t[1]) a.push(i); });
    return { t: 'multi', kind: 'similar', r: r, q: 'Care numere sunt radicali asemenea cu √' + r + '?', opts: all.map(function (t) { return t[0]; }), ans: a, why: 'Radicalii asemenea au același număr sub radical după ce scoatem factorii. Aici sunt ' + good.join(' și ') + '.', hint: lvl === 0 ? 'Uită-te la numărul de sub radical.' : 'Scoate întâi factorii de sub radical.' };
  };
  G.simBins = function (R, lvl) {
    var rs = [2, 3, 5];
    return bins(R, 'Cu cine este asemenea fiecare radical?', 'simbin', rs.map(function (r) { return ['Cu √' + r]; }), function (b) { var c = R.int(2, tier(lvl, 5, 7, 9)); return lvl === 0 && R.bool() ? c + '√' + rs[b] : '√' + c * c * rs[b]; }, { rs: rs, why: 'Scoatem factorii: √8 = 2√2, √27 = 3√3, √45 = 3√5. Contează ce rămâne sub radical.', hint: 'Împarte numărul de sub radical la 4, 9, 16 sau 25.' });
  };
  G.addWhy = function (R, lvl) {
    var t = R.pick([[2, 3], [3, 5], [2, 5], [5, 7], [3, 7]]), c = R.int(2, 6), d = R.int(2, 6);
    if (R.bool()) return mcS(R, 'Cât este ' + rd(c, t[0]) + ' + ' + rd(d, t[1]) + '?', 'Nu se poate scrie mai scurt', [rd(c + d, t[0] + t[1]), rd(c + d, t[0] * t[1]), rd(c * d, t[0] + t[1])], { why: '√' + t[0] + ' și √' + t[1] + ' nu sunt radicali asemenea, deci suma rămâne așa cum este.', hint: 'Sunt radicali asemenea?' });
    return mcS(R, 'Care egalitate este adevărată?', rd(c, t[0]) + ' + ' + rd(d, t[0]) + ' = ' + rd(c + d, t[0]), [rd(c, t[0]) + ' + ' + rd(d, t[0]) + ' = ' + rd(c + d, 2 * t[0]), '√' + t[0] + ' + √' + t[1] + ' = √' + (t[0] + t[1]), rd(c, t[0]) + ' + ' + d + ' = ' + rd(c + d, t[0])], { kind: 'eqs', why: 'Se adună doar numerele din fața aceluiași radical: ' + rd(c, t[0]) + ' + ' + rd(d, t[0]) + ' = ' + rd(c + d, t[0]) + '.', hint: 'Numărul de sub radical nu se schimbă la adunare.' });
  };

  /* ================= 9.2 Adunarea după scoaterea factorilor ================= */
  function addParts(R, lvl) {
    var r, p, s, seen; do { r = R.pick([2, 3, 5, 6]); p = []; s = 0; seen = {}; for (var i = 0; i < tier(lvl, 2, 2, 3); i++) { var c = R.int(2, 5), k = lvl === 0 ? 1 : R.int(1, 3); if (seen[c]) { s = 99; break; } seen[c] = 1; if (i && R.bool(0.45)) k = -k; p.push([k, c, c * c * r]); s += k * c; } } while (Math.abs(s) < 2 || Math.abs(s) > 25);
    return { r: r, p: p, s: s, eq: sum(p.map(function (x) { return [x[0], x[2]]; })), mid: sum(p.map(function (x) { return [x[0] * x[1], r]; })) };
  }
  G.addOut = function (R, lvl) {
    var x = addParts(R, lvl);
    return ans('Scoate factorii, apoi calculează.', x.eq, x.s, x.r, 'Scoatem factorii: ' + x.p.map(function (y) { return '√' + y[2] + ' = ' + rd(y[1], x.r); }).join('; ') + '. Avem ' + x.mid + ' = ' + rd(x.s, x.r) + '.', 'Scrie fiecare radical cu √' + x.r + '.');
  };
  G.addOutMc = function (R, lvl) {
    var x; do { x = addParts(R, 0); } while (x.s < 3 || x.p[1][0] < 0); var a = x.p[0][2], b = x.p[1][2];
    return mcS(R, 'Cu cât este egal ' + x.eq + '?', rd(x.s, x.r), ['√' + (a + b), rd(x.s, 2 * x.r), rd(x.p[0][1] * x.p[1][1], x.r)], { kind: 'eqv', val: x.eq, why: '√' + a + ' = ' + rd(x.p[0][1], x.r) + ' și √' + b + ' = ' + rd(x.p[1][1], x.r) + ', deci suma este ' + rd(x.s, x.r) + '. Nu adunăm numerele de sub radicali.', hint: 'Scoate factorii de sub fiecare radical.' });
  };
  G.addOutSteps = function (R, lvl) {
    var x; do { x = addParts(R, Math.max(1, lvl)); } while (x.p.some(function (y) { return Math.abs(y[0]) === 1; }));
    return { t: 'order', q: 'Pune în ordine calculul.', tiles: [x.eq, '= ' + x.p.map(function (y, i) { return (i ? (y[0] < 0 ? '− ' : '+ ') : '') + Math.abs(y[0]) + ' · ' + rd(y[1], x.r); }).join(' '), '= ' + x.mid, '= ' + rd(x.s, x.r)], why: 'Întâi scoatem factorii de sub radicali, apoi înmulțim, la sfârșit adunăm radicalii asemenea.', hint: 'Primul pas: numerele de sub radical devin mai mici.' };
  };
  G.addOutBug = function (R, lvl) {
    var x; do { x = addParts(R, 0); } while (x.s < 3 || x.p[1][0] < 0); var a = x.p[0], b = x.p[1];
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: [x.eq, '= ' + rd(a[1], x.r) + ' + ' + rd(b[1], x.r), '= ' + rd(x.s, 2 * x.r)], bad: 2, why: 'Adunăm numerele din față, iar sub radical rămâne ' + x.r + ': ' + rd(a[1], x.r) + ' + ' + rd(b[1], x.r) + ' = ' + rd(x.s, x.r) + '.', hint: 'Ce se întâmplă cu numărul de sub radical când adunăm?' };
  };

  /* ================= 9.3 Înmulțirea ================= */
  G.mulRad = function (R, lvl) {
    var c = R.int(1, 6), d = R.int(2, 6), a, b, s; do { a = R.pick(FREE); b = R.pick(FREE); s = simp(a * b); } while (lvl === 0 && s[0] !== 1 && a !== b);
    if (lvl === 0) c++;
    var v = c * d * s[0], eq = rd(c, a) + ' · ' + rd(d, b);
    return ans('Calculează.', eq, v, s[1], 'Înmulțim numerele din față între ele și radicalii între ei: ' + (c > 1 ? c + ' · ' + d + ' = ' + c * d + ' și ' : '') + '√' + a + ' · √' + b + ' = √' + a * b + (s[0] > 1 ? ' = ' + rd(s[0], s[1]) : '') + '. Rezultatul este ' + rd(v, s[1]) + '.', 'Separat numerele din față, separat radicalii.');
  };
  G.mulMatch = function (R, lvl) {
    var o = [], g = 0; while (o.length < 4 && g++ < 300) { var c = R.int(1, 4), d = R.int(2, 5), a = R.pick([2, 3, 5]), b = R.pick([2, 3, 5, 6]), s = simp(a * b), l = rd(c, a) + ' · ' + rd(d, b), r = rd(c * d * s[0], s[1]); if (o.some(function (p) { return p[0] === l || p[1] === r; })) continue; o.push([l, r]); }
    return { t: 'match', q: 'Unește produsele cu rezultatele lor.', pairs: o, why: 'De exemplu, ' + o[0][0] + ' = ' + o[0][1] + '. Înmulțim numerele din față, apoi radicalii.', hint: 'Doi radicali la fel dau numărul de sub ei: √3 · √3 = 3.' };
  };
  G.mulTrue = function (R, lvl) {
    var c = R.int(2, 5), d = R.int(2, 5), a = R.pick([2, 3, 5]), b = R.pick([7, 11]);
    return mcS(R, 'Care egalitate este adevărată?', R.bool() ? rd(c, a) + ' · ' + rd(d, b) + ' = ' + rd(c * d, a * b) : rd(c, b) + ' · ' + rd(d, b) + ' = ' + c * d * b, [rd(c, a) + ' · ' + rd(d, b) + ' = ' + rd(c + d, a * b), rd(c, a) + ' · ' + rd(d, b) + ' = ' + rd(c * d, a + b), rd(c, b) + ' · ' + rd(d, b) + ' = ' + rd(c * d, b)].filter(function (z) { return !(c === 2 && d === 2) || z.indexOf(rd(4, a * b)) < 0; }), { kind: 'eqs', why: 'Și numerele din față, și radicalii se înmulțesc: ' + rd(c, a) + ' · ' + rd(d, b) + ' = ' + rd(c * d, a * b) + '. Iar √' + b + ' · √' + b + ' = ' + b + '.', hint: 'Toate se înmulțesc, nimic nu se adună.' });
  };

  /* ================= 9.4 Împărțirea ================= */
  G.divRad = function (R, lvl) {
    var d = R.int(2, 6), q = R.int(2, 6), b = R.pick([2, 3, 5]), r = R.pick([2, 3, 5, 6, 7].filter(function (x) { return x !== b; })), s = simp(r), sq = lvl > 0 && R.bool(0.35), eq, v, rr, why;
    if (sq) { var k = R.int(2, 4); eq = rd(d * q, b * k * k) + ' : (' + rd(d, b) + ')'; v = q * k; rr = 1; why = d * q + ' : ' + d + ' = ' + q + ' și √' + b * k * k + ' : √' + b + ' = √' + k * k + ' = ' + k + '. Rezultatul este ' + q + ' · ' + k + ' = ' + v + '.'; }
    else { eq = rd(d * q, b * r) + ' : (' + rd(d, b) + ')'; v = q * s[0]; rr = s[1]; why = d * q + ' : ' + d + ' = ' + q + ' și √' + b * r + ' : √' + b + ' = √' + r + '. Rezultatul este ' + rd(v, rr) + '.'; }
    return ans('Calculează.', eq, v, rr, 'Împărțim numerele din față, apoi radicalii: ' + why, 'Separat numerele din față, separat radicalii.');
  };
  G.divRadMc = function (R, lvl) {
    var a = R.pick(FREE.slice(0, 5)), b = R.pick([2, 3, 5]), q = R.int(2, 7);
    return mcS(R, 'Cu cât este egală fracția ' + fr(rd(q * b, a), b) + '?', rd(q, a), [rd(q * b, a), '√' + q * a, String(q * a), rd(b, a)].filter(function (x) { return x !== rd(q, a); }), { kind: 'eqv', val: fr(rd(q * b, a), b), why: 'Împărțim doar numărul din fața radicalului: ' + q * b + ' : ' + b + ' = ' + q + ', deci rezultatul este ' + rd(q, a) + '.', hint: 'Simplifică fracția prin ' + b + '.' });
  };
  G.divInv = function (R, lvl) {
    var a = R.pick(FREE.slice(0, 5)), k = R.int(2, 6);
    if (lvl === 0) return mcS(R, 'Cu cât este egal ' + a + ' : √' + a + '?', '√' + a, [String(a), '1', a + '√' + a], { kind: 'eqv', val: a + ' : √' + a, why: a + ' = √' + a + ' · √' + a + ', deci ' + a + ' : √' + a + ' = √' + a + '.', hint: 'Scrie ' + a + ' ca √' + a + ' · √' + a + '.' });
    return ans('Calculează.', a * k + ' : √' + a, k, a, a + ' = √' + a + ' · √' + a + '. Atunci ' + a * k + ' : √' + a + ' = ' + rd(k, a) + '.', 'Scrie ' + a * k + ' ca ' + k + ' · √' + a + ' · √' + a + '.');
  };

  /* ================= 9.5 Distributivitate, perimetre și arii ================= */
  G.distRad = function (R, lvl) {
    var r = R.pick([2, 3, 5]), t = two(R, 1, 4), neg = R.bool(), a = r * t[0] * t[0], b = r * t[1] * t[1], x = r * t[0], y = r * t[1], v = neg ? x - y : x + y, op = neg ? ' − ' : ' + ';
    return { t: 'num', q: 'Desfă paranteza, apoi calculează.', eq: '√' + r + ' · (√' + a + op + '√' + b + ')', a: F(v), form: 'int', why: '√' + r + ' înmulțește fiecare termen: √' + r + ' · √' + a + ' = √' + r * a + ' = ' + x + ' și √' + r + ' · √' + b + ' = √' + r * b + ' = ' + y + '. Rezultatul este ' + x + op + y + ' = ' + I(v) + '.', hint: 'Înmulțește √' + r + ' cu fiecare termen din paranteză.' };
  };
  G.commonRad = function (R, lvl) {
    var r = R.pick(FREE), a = R.int(3, 9), b = R.int(2, 9), c = R.pick([7, 11, 13, 17]);
    return ans('Dă factor comun, apoi calculează.', a * 10 + b + '√' + r + ' − ' + b + '√' + r, a * 10, r, '√' + r + ' este factor comun. Rămâne (' + (a * 10 + b) + ' − ' + b + ') · √' + r + ' = ' + a * 10 + '√' + r + '.', 'Ce au în comun cei doi termeni?');
  };
  G.radRect = function (R, lvl) {
    var r = R.pick([2, 3, 5]), t = two(R, 2, tier(lvl, 6, 8, 9)), out = lvl === 2 && t[0] * t[0] * r < 200, A = out ? '√' + t[0] * t[0] * r : rd(t[0], r), B = rd(t[1], r), area = R.bool(), h = 'Un dreptunghi are laturile de ' + A + '\u00a0cm și ' + B + '\u00a0cm. ', pre = out ? A + ' = ' + rd(t[0], r) + '. ' : '';
    if (area) return { t: 'num', kind: 'radarea', eq2: A + ' · ' + B, q: h + 'Ce arie are?', a: F(t[0] * t[1] * r), form: 'int', unit: 'cm^2', why: pre + 'Aria: ' + rd(t[0], r) + ' · ' + B + ' = ' + t[0] * t[1] + ' · ' + r + ' = ' + t[0] * t[1] * r + '\u00a0cm^2.', hint: 'Aria este produsul laturilor, iar √' + r + ' · √' + r + ' = ' + r + '.' };
    return { t: 'rad', coef: true, eq2: '2 · (' + A + ' + ' + B + ')', q: h + 'Ce perimetru are, în centimetri?', a: { c: F(2 * (t[0] + t[1])), r: F(r) }, why: pre + 'Suma laturilor: ' + rd(t[0], r) + ' + ' + B + ' = ' + rd(t[0] + t[1], r) + '. Perimetrul: 2 · ' + rd(t[0] + t[1], r) + ' = ' + rd(2 * (t[0] + t[1]), r) + '\u00a0cm.', hint: 'Perimetrul este de două ori suma laturilor.' };
  };
  G.radTri = function (R, lvl) {
    var r = R.pick([2, 3, 5]), a = R.int(2, 4), b = R.int(a, a + 1), c = R.int(b, a + b - 1), L = [a, b, c].map(function (x) { return lvl === 0 ? rd(x, r) : '√' + x * x * r; }), s = a + b + c;
    return { t: 'rad', coef: true, eq2: L.join(' + '), q: 'Un triunghi are laturile de ' + L[0] + '\u00a0cm, ' + L[1] + '\u00a0cm și ' + L[2] + '\u00a0cm. Ce perimetru are, în centimetri?', a: { c: F(s), r: F(r) }, why: (lvl ? 'Scoatem factorii: ' + [a, b, c].map(function (x) { return '√' + x * x * r + ' = ' + rd(x, r); }).filter(function (x, i, z) { return z.indexOf(x) === i; }).join('; ') + '. ' : '') + 'Perimetrul: ' + [a, b, c].map(function (x) { return rd(x, r); }).join(' + ') + ' = ' + rd(s, r) + '\u00a0cm.', hint: 'Adună laturile. Sunt radicali asemenea?' };
  };

  /* ================= 10.1 Puterea unui număr real ================= */
  var pw = function (b, e) { return (typeof b === 'number' ? (b < 0 ? '(' + I(b) + ')' : String(b)) : b) + (e > 9 ? '^{' + e + '}' : '^' + e); };
  G.powNum = function (R, lvl) {
    var b = R.int(2, tier(lvl, 5, 5, 4)) * (lvl && R.bool() ? -1 : 1), e = R.int(tier(lvl, 2, 2, 3), tier(lvl, 3, 4, 5)), minus = lvl === 2 && R.bool(0.4), v = Math.pow(b, e), eq = pw(b, e);
    if (Math.abs(v) > 700) { e = 3; v = Math.pow(b, 3); eq = pw(b, 3); }
    if (minus) { b = Math.abs(b); e = 2 * R.int(1, 2); v = -Math.pow(b, e); eq = '−' + pw(b, e); }
    return { t: 'num', q: 'Calculează.', eq: eq, a: F(v), form: 'int', why: minus ? 'Puterea este doar a lui ' + b + ': ' + pw(b, e) + ' = ' + -v + '. Minusul rămâne în față: ' + eq + ' = ' + I(v) + '.' : 'Înmulțim ' + e + ' factori egali cu ' + I(b) + ': ' + eq + ' = ' + I(v) + '.' + (b < 0 ? ' Numărul de minusuri este ' + (e % 2 ? 'impar, deci rezultatul este negativ.' : 'par, deci rezultatul este pozitiv.') : ''), hint: minus ? 'Fără paranteze, puterea nu cuprinde și minusul.' : 'Câți factori se înmulțesc?' };
  };
  G.powSpecial = function (R, lvl) {
    var r = R.pick(FREE), n = R.int(2, 9), k = R.int(0, tier(lvl, 2, 4, 5)), e = R.int(5, 40), L = [['(√' + r + ')^0', 1, 'Orice număr diferit de 0, la puterea 0, este 1.'], [pw(1, e), 1, '1 înmulțit cu el însuși rămâne 1.'], [pw(-n, 0), 1, 'Orice număr diferit de 0, la puterea 0, este 1.'], [pw(-1, 2 * e), 1, 'Exponentul este par, deci minusurile se anulează două câte două.'], [pw(-1, 2 * e + 1), -1, 'Exponentul este impar, deci rămâne un minus.'], ['−' + pw(n, 0), -1, n + '^0 = 1, iar minusul rămâne în față.']];
    return { t: 'num', q: R.pick(['Calculează.', 'Cât este?']), eq: L[k][0], a: F(L[k][1]), form: 'int', why: L[k][2] + ' Deci ' + (/\d{2}/.test(L[k][0]) ? 'rezultatul este ' : L[k][0] + ' = ') + I(L[k][1]) + '.', hint: 'Este o putere specială: nu ai nevoie de calcule lungi.' };
  };
  G.powSign = function (R, lvl) {
    return bins(R, 'Fără calcule lungi: unde merge fiecare putere?', 'sign', [['Negative'], ['Zero'], ['Pozitive']], function (b, i) { var n = R.int(2, 6), r = R.pick(FREE), o = R.pick([3, 5, 7]), e = R.pick([2, 4, 6]); if (b === 1) return i ? '0^' + R.int(2, 9) : '(' + n + ' − ' + n + ')^' + e; if (b === 0) return R.pick([pw(-n, o), '−' + pw(n, e), '(−√' + r + ')^' + o]); return R.pick([pw(-n, e), '(−√' + r + ')^' + e, pw(n, o), '(−' + n + ')^0']); },
      { why: 'Un număr negativ la o putere pară este pozitiv, iar la o putere impară este negativ. La −3^2 minusul nu se ridică la pătrat, deci rezultatul este negativ.', hint: 'Uită-te la paranteze și la exponent: par sau impar?' });
  };
  G.powTrue = function (R, lvl) {
    var n = R.int(2, 7), r = R.pick(FREE.slice(1)), T = ['(−' + n + ')^2 = ' + n * n, '−' + n + '^2 = −' + n * n, '(√' + r + ')^0 = 1', '(√' + r + ')^2 = ' + r], W = ['(−' + n + ')^2 = −' + n * n, '−' + n + '^2 = ' + n * n, '(√' + r + ')^0 = 0', n + '^3 = ' + 3 * n, '(√' + r + ')^1 = 1'];
    return mcS(R, 'Care egalitate este adevărată?', T[R.int(0, lvl ? 3 : 1)], R.shuffle(W), { kind: 'eqs', why: '(−' + n + ')^2 = ' + n * n + ', dar −' + n + '^2 = −' + n * n + '. Orice număr diferit de 0 la puterea 0 este 1, iar la puterea 1 este chiar el.', hint: 'Fii atent la paranteze și la exponent.' });
  };

  /* ================= 10.2 Reguli de calcul ================= */
  G.expoFind = function (R, lvl) {
    var r = R.pick(FREE), B = lvl === 0 && R.bool() ? String(R.int(2, 9)) : '(√' + r + ')', k = R.int(0, tier(lvl, 1, 2, 3)), m = R.int(3, 9), n = R.int(2, 6), e, L, why, X = function (z) { return B + '^{' + z + '}'; };
    if (k === 0) { e = m + n; L = X(m) + ' · ' + X(n); why = 'La înmulțire adunăm exponenții: ' + m + ' + ' + n + ' = ' + e + '.'; }
    else if (k === 1) { m += n; e = m - n; L = X(m) + ' : ' + X(n); why = 'La împărțire scădem exponenții: ' + m + ' − ' + n + ' = ' + e + '.'; }
    else if (k === 2) { e = m * n; L = (B.charAt(0) === '(' ? '[' + X(m) + ']' : '(' + X(m) + ')') + '^{' + n + '}'; why = 'La puterea unei puteri înmulțim exponenții: ' + m + ' · ' + n + ' = ' + e + '.'; }
    else { var p = R.int(2, 5); e = m + n - p; L = X(m) + ' · ' + X(n) + ' : ' + X(p); why = 'Adunăm, apoi scădem exponenții: ' + m + ' + ' + n + ' − ' + p + ' = ' + e + '.'; }
    return { t: 'num', kind: 'expo', q: 'Ce exponent lipsește?', eq: L + ' = ' + B + '^{▢}', a: F(e), form: 'int', why: why, hint: 'Baza este aceeași. Ce facem cu exponenții?' };
  };
  G.ruleMatch = function (R, lvl) {
    var r = R.pick([2, 3, 5]), B = lvl ? '(√' + r + ')' : String(r), m = R.int(4, 6), n = R.int(2, 3), X = function (z) { return B + '^{' + z + '}'; }, o = [[X(m) + ' · ' + X(n), X(m + n)], [X(m) + ' : ' + X(n), X(m - n)], ['[' + X(m) + ']^' + n, X(m * n)], [X(m) + ' : ' + X(m), '1']];
    return { t: 'match', q: 'Unește expresiile egale.', pairs: o.filter(function (p, i) { return o.findIndex(function (z) { return z[1] === p[1]; }) === i; }), why: 'La înmulțire exponenții se adună, la împărțire se scad, iar la puterea unei puteri se înmulțesc.', hint: 'Numără factorii în fiecare caz.' };
  };
  G.powRule = function (R, lvl) {
    var n = R.pick([2, 3, 5, 10]), a = R.int(3, 7), b = R.int(2, 5), T = [[n + '^' + a + ' · ' + n + '^' + b, a + b], [n + '^{' + (a + b) + '} : ' + n + '^' + b, a], ['(' + n + '^' + a + ')^' + b, a * b]][R.int(0, 2)];
    var W = [a + b, a * b, a, a + b + 1, Math.abs(a - b) || 1, a * b + 1].filter(function (e, i, z) { return e !== T[1] && z.indexOf(e) === i; });
    return mcS(R, 'Cu cât este egal ' + T[0] + '?', n + '^{' + T[1] + '}', W.slice(0, 3).map(function (e) { return n + '^{' + e + '}'; }), { kind: 'eqv', val: T[0], why: 'Baza rămâne ' + n + '. La înmulțire exponenții se adună, la împărțire se scad, la puterea unei puteri se înmulțesc. Exponentul este ' + T[1] + '.', hint: 'Baza nu se schimbă, doar exponentul.' });
  };
  G.ruleBug = function (R, lvl) {
    var r = R.pick([2, 3, 5]), m = R.int(3, 5), n = R.int(2, 4), B = '(√' + r + ')'; if (m === n) m++;
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: [B + '^' + m + ' · ' + B + '^' + n, '= ' + B + '^{' + m + ' · ' + n + '}', '= ' + B + '^{' + m * n + '}'], bad: 1, why: 'La înmulțirea puterilor cu aceeași bază, exponenții se adună: ' + m + ' + ' + n + ' = ' + (m + n) + '.', hint: 'Câți factori √' + r + ' sunt în total?' };
  };

  /* ================= 10.3 Puteri de radicali ================= */
  function radPow(r, e) { var h = Math.floor(e / 2); return [Math.pow(r, h), e % 2 ? r : 1]; }
  G.radPowEven = function (R, lvl) {
    var r = R.pick(lvl === 0 ? [2, 3, 5, 7] : [2, 3, 5, 6, 10]), e = r > 5 ? 4 : R.pick(lvl === 0 ? [2, 4] : [4, 6]), neg = lvl === 2 && R.bool(), v = Math.pow(r, e / 2);
    return { t: 'num', q: 'Calculează.', eq: (neg ? '(−√' : '(√') + r + ')^' + e, a: F(v), form: 'int', why: 'Grupăm factorii doi câte doi: √' + r + ' · √' + r + ' = ' + r + '. Sunt ' + e / 2 + (e === 2 ? ' pereche' : ' perechi') + ', deci rezultatul este ' + r + '^' + e / 2 + ' = ' + v + '.' + (neg ? ' Exponentul este par, deci minusul dispare.' : ''), hint: '(√' + r + ')^2 = ' + r + '. Câte astfel de grupe sunt?' };
  };
  G.radPowOdd = function (R, lvl) {
    var r = R.pick(lvl === 0 ? [2, 3, 5] : [2, 3, 5, 6, 7]), e = lvl === 0 || r > 3 ? 3 : R.pick([3, 5, 7]), neg = lvl === 2 && R.bool(), x = radPow(r, e), h = (e - 1) / 2;
    return ans('Calculează.', (neg ? '(−√' : '(√') + r + ')^' + e, neg ? -x[0] : x[0], r, '(√' + r + ')^' + e + ' = (√' + r + ')^' + (e - 1) + ' · √' + r + ' = ' + (h > 1 ? r + '^' + h + ' · √' + r + ' = ' : '') + rd(x[0], r) + '.' + (neg ? ' Exponentul este impar, deci minusul rămâne.' : ''), 'Scoate un factor √' + r + ' și grupează restul doi câte doi.');
  };
  G.radPowMatch = function (R, lvl) {
    var L = R.shuffle([[2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [3, 2], [3, 3], [3, 4], [5, 2], [5, 3], [5, 4], [7, 2]]).slice(0, 4);
    return { t: 'match', q: 'Unește fiecare putere cu valoarea ei.', pairs: L.map(function (x) { var v = radPow(x[0], x[1]); return ['(√' + x[0] + ')^' + x[1], rd(v[0], v[1])]; }), why: 'Fiecare pereche √a · √a dă a. Dacă exponentul este impar, rămâne un radical. De exemplu, (√2)^3 = 2√2.', hint: 'Câte perechi de factori egali sunt?' };
  };
  G.radPowCmp = function (R, lvl) {
    var a = R.pick([2, 3, 5]), e = R.int(2, 6), b = R.pick([2, 3, 5, 6, 7]), f = R.int(2, 4); if (a === b && e === f) f++;
    var x = Math.pow(a, e), y = Math.pow(b, f), u = radPow(a, e), v = radPow(b, f), c = x === y ? '=' : x < y ? '<' : '>';
    return cmp3('Ce semn punem?', '(√' + a + ')^' + e + ' ▢ (√' + b + ')^' + f, x - y, '(√' + a + ')^' + e + ' = ' + rd(u[0], u[1]) + ' = √' + x + ', iar (√' + b + ')^' + f + ' = ' + rd(v[0], v[1]) + ' = √' + y + '. √' + x + ' ' + c + ' √' + y + '.', 'Scrie fiecare putere ca un singur radical.');
  };

  /* ================= 10.4 Produsul și câtul la putere ================= */
  G.prodPow = function (R, lvl) {
    var c = R.int(2, tier(lvl, 5, 4, 3)), r = R.pick([2, 3, 5, 7]), e = lvl === 0 ? 2 : R.pick([2, 3, 3, 4]); if (e === 4 && r > 3) e = 3; var x = radPow(r, e), v = Math.pow(c, e) * x[0], neg = lvl === 2 && R.bool();
    return ans('Calculează.', '(' + (neg ? '−' : '') + c + '√' + r + ')^' + e, neg && e % 2 ? -v : v, x[1], 'Ridicăm la putere fiecare factor: ' + c + '^' + e + ' = ' + Math.pow(c, e) + ' și (√' + r + ')^' + e + ' = ' + rd(x[0], x[1]) + '. Produsul este ' + rd(v, x[1]) + (neg ? e % 2 ? ', iar minusul rămâne, pentru că exponentul este impar.' : ', iar minusul dispare, pentru că exponentul este par.' : '.'), 'Puterea se aplică și lui ' + c + ', și lui √' + r + '.');
  };
  G.quotPow = function (R, lvl) {
    var r = R.pick([2, 3, 5, 7]), d = R.pick([2, 3, 5, 10].filter(function (x) { return x !== r; })), e = lvl === 2 && r < 5 && d < 5 ? 4 : 2, f = F(Math.pow(r, e / 2), Math.pow(d, e));
    return { t: 'num', q: 'Calculează. Scrie o fracție ireductibilă.', eq: '({√' + r + '/' + d + '})^' + e, a: f, form: 'frac', reduced: true, why: 'Ridicăm la putere și numărătorul, și numitorul: (√' + r + ')^' + e + ' = ' + Math.pow(r, e / 2) + ' și ' + d + '^' + e + ' = ' + Math.pow(d, e) + '.', hint: 'Puterea se aplică și sus, și jos.' };
  };
  G.powMix = function (R, lvl) {
    var c = R.int(2, 3), r = R.pick([2, 3, 5, 7, 11]), k = R.int(0, 2), eq, v, rr, why;
    if (k === 0) { eq = '(' + c + '√' + r + ')^3 : (√' + r + ')^2'; v = c * c * c; rr = r; why = '(' + c + '√' + r + ')^3 = ' + c + '^3 · (√' + r + ')^3. Împărțim la (√' + r + ')^2 și rămâne ' + c + '^3 · √' + r + ' = ' + rd(v, r) + '.'; }
    else if (k === 1) { var e = R.int(5, 9), h = R.pick([2, 4]); if (r > 5) { r = 3; } eq = '(√' + r + ')^' + e + ' : (√' + r + ')^' + (e - h); v = Math.pow(r, h / 2); rr = 1; why = 'Scădem exponenții: ' + e + ' − ' + (e - h) + ' = ' + h + '. Apoi (√' + r + ')^' + h + ' = ' + v + '.'; }
    else { eq = '(√' + r + ')^3 · √' + r; v = r * r; rr = 1; why = 'Adunăm exponenții: 3 + 1 = 4. Apoi (√' + r + ')^4 = ' + r + '^2 = ' + v + '.'; }
    return ans('Calculează.', eq, v, rr, why, 'Folosește regulile pentru puteri înainte să calculezi.');
  };
  G.prodPowBug = function (R, lvl) {
    var c = R.int(2, 6), r = R.pick([2, 3, 5, 7]);
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: ['(' + c + '√' + r + ')^2', '= ' + c + ' · (√' + r + ')^2', '= ' + c + ' · ' + r, '= ' + c * r], bad: 1, why: 'Și ' + c + ' se ridică la pătrat: (' + c + '√' + r + ')^2 = ' + c + '^2 · (√' + r + ')^2 = ' + c * c + ' · ' + r + ' = ' + c * c * r + '.', hint: 'Cine se ridică la pătrat?' };
  };

  /* ================= 11 Ordinea operațiilor ================= */
  function num(q, eq, v, why, hint) { return { t: 'num', q: q, eq: eq, a: F(v), form: 'int', why: why, hint: hint }; }
  G.ordPlain = function (R, lvl) {
    var a = R.int(2, 20), b = R.int(2, 9), s = R.int(2, 9), c = R.int(2, 6), k = R.int(0, tier(lvl, 1, 2, 3));
    if (k === 0) return num('Calculează.', a + ' + ' + b + ' · √' + s * s, a + b * s, 'Întâi radicalul, √' + s * s + ' = ' + s + ', apoi înmulțirea, ' + b + ' · ' + s + ' = ' + b * s + ', la sfârșit adunarea: ' + a + ' + ' + b * s + ' = ' + (a + b * s) + '.', 'Radicalul, apoi înmulțirea, apoi adunarea.');
    if (k === 1) return num('Calculează.', c * c * s + ' : √' + c * c + ' − ' + a, c * s - a, 'Întâi √' + c * c + ' = ' + c + ', apoi ' + c * c * s + ' : ' + c + ' = ' + c * s + ', la sfârșit ' + c * s + ' − ' + a + ' = ' + I(c * s - a) + '.', 'Radicalul, apoi împărțirea, apoi scăderea.');
    if (k === 2) return num('Calculează.', b + ' · ' + c + '^2 − √' + s * s + ' · ' + a, b * c * c - s * a, 'Puterea și radicalul: ' + c + '^2 = ' + c * c + ' și √' + s * s + ' = ' + s + '. Apoi ' + b + ' · ' + c * c + ' − ' + s + ' · ' + a + ' = ' + b * c * c + ' − ' + s * a + ' = ' + I(b * c * c - s * a) + '.', 'Puterile și radicalii sunt primii.');
    return num('Calculează.', '(−' + c + ')^2 + √' + s * s + ' : ' + s + ' − ' + a, c * c + 1 - a, '(−' + c + ')^2 = ' + c * c + ' și √' + s * s + ' = ' + s + '. Apoi ' + s + ' : ' + s + ' = 1, deci ' + c * c + ' + 1 − ' + a + ' = ' + I(c * c + 1 - a) + '.', 'Puterile și radicalii, apoi împărțirea.');
  };
  G.ordFirst = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(2, 9), s = R.int(2, 9), r = R.pick(FREE), L = [[a + ' + ' + b + ' · √' + s * s, 'Radicalul √' + s * s, ['Adunarea ' + a + ' + ' + b, 'Înmulțirea cu ' + b, 'Nu contează ordinea']], [a + ' · (' + b + ' + √' + s * s + ')^2', 'Radicalul din paranteză', ['Înmulțirea cu ' + a, 'Ridicarea la pătrat', 'Adunarea ' + a + ' + ' + b]], [a + '√' + r + ' + ' + b + ' · √' + r * 4, 'Scoatem factorul din √' + r * 4, ['Adunarea ' + a + ' + ' + b, 'Adunarea radicalilor', 'Nu contează ordinea']], ['[' + a + ' − (' + b + ' + ' + s + ')] · ' + a, 'Paranteza rotundă', ['Paranteza pătrată', 'Înmulțirea cu ' + a, 'Scăderea ' + a + ' − ' + b]]], x = L[R.int(0, tier(lvl, 1, 2, 3))];
    return mcS(R, 'Ce facem prima dată în calculul de mai jos?', x[1], x[2], { eq: x[0], why: 'Ordinea este: parantezele, de la cea din interior, apoi puterile și radicalii, apoi înmulțirile și împărțirile, la sfârșit adunările și scăderile.', hint: 'Caută întâi parantezele, apoi puterile și radicalii.' });
  };
  G.ordBug = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(2, 9), s = R.int(2, 7);
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: [a + ' + ' + b + ' · √' + s * s, '= ' + a + ' + ' + b + ' · ' + s, '= ' + (a + b) + ' · ' + s, '= ' + (a + b) * s], bad: 2, why: 'Înmulțirea se face înaintea adunării: ' + a + ' + ' + b + ' · ' + s + ' = ' + a + ' + ' + b * s + ' = ' + (a + b * s) + '.', hint: 'Ce are prioritate: adunarea sau înmulțirea?' };
  };
  G.ordCmp = function (R, lvl) {
    var a = R.int(2, 6), b = R.int(2, 6), s = R.int(2, 6), l = (a + b) * s, r = a + b * s;
    var A = ['(' + a + ' + ' + b + ') · √' + s * s, (a + b) + ' · ' + s + ' = ' + l, l], B = [a + ' + ' + b + ' · √' + s * s, a + ' + ' + b * s + ' = ' + r, r], C = ['√' + s * s + ' · ' + b + ' + ' + a, b * s + ' + ' + a + ' = ' + r, r], p = R.pick([[A, B], [B, A], [A, C], [B, C]]), x = p[0], y = p[1];
    return cmp3('Ce semn punem?', x[0] + ' ▢ ' + y[0], x[2] - y[2], 'În stânga: ' + x[1] + '. În dreapta: ' + y[1] + '. ' + x[2] + (x[2] === y[2] ? ' = ' : x[2] < y[2] ? ' < ' : ' > ') + y[2] + '.', 'Paranteza schimbă ordinea. Calculează fiecare parte.');
  };
  G.ordPar = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 6), s = R.int(2, 7), d = R.int(1, 9), k = R.int(0, lvl);
    if (k === 0) return num('Calculează.', '(' + a + ' − √' + s * s + ') · ' + c, (a - s) * c, 'În paranteză: ' + a + ' − ' + s + ' = ' + I(a - s) + '. Apoi ' + I(a - s) + ' · ' + c + ' = ' + I((a - s) * c) + '.', 'Începe cu paranteza.');
    if (k === 1) return num('Calculează.', '[' + a + ' + ' + c + ' · (' + b + ' − √' + s * s + ')] · 2', (a + c * (b - s)) * 2, 'Paranteza rotundă: ' + b + ' − ' + s + ' = ' + I(b - s) + '. Paranteza pătrată: ' + a + ' + ' + c + ' · ' + P(b - s) + ' = ' + I(a + c * (b - s)) + '. La sfârșit ' + I(a + c * (b - s)) + ' · 2 = ' + I((a + c * (b - s)) * 2) + '.', 'Întâi paranteza din interior.');
    var x = s + d, y = x * x - c * b, z = y;
    return num('Calculează.', '[(√' + s * s + ' + ' + d + ')^2 − ' + c + ' · ' + b + '] · ' + a, z * a, 'Paranteza rotundă: ' + s + ' + ' + d + ' = ' + x + ', iar ' + x + '^2 = ' + x * x + '. Paranteza pătrată: ' + x * x + ' − ' + c * b + ' = ' + I(y) + '. La sfârșit ' + I(y) + ' · ' + a + ' = ' + I(z * a) + '.', 'Din interior spre exterior.');
  };
  G.ordSteps = function (R, lvl) {
    var a = R.int(2, 9), c = R.int(2, 5), s = R.int(2, 6), b = s + R.int(2, 6), v = (a + c * (b - s)) * 2;
    return { t: 'order', q: 'Pune în ordine calculul.', tiles: ['[' + a + ' + ' + c + ' · (' + b + ' − √' + s * s + ')] · 2', '= [' + a + ' + ' + c + ' · (' + b + ' − ' + s + ')] · 2', '= [' + a + ' + ' + c + ' · ' + (b - s) + '] · 2', '= [' + a + ' + ' + c * (b - s) + '] · 2', '= ' + v].slice(0, 5), why: 'Radicalul, paranteza rotundă, înmulțirea din paranteza pătrată, apoi restul.', hint: 'La fiecare pas dispare o singură operație.' };
  };
  G.ordRad = function (R, lvl) {
    var r = R.pick([2, 3, 5]), a = R.int(2, 6), b = R.int(1, 4), c = R.int(2, 4), v, eq, why;
    if (lvl === 0) { v = a + b * c; eq = a + '√' + r + ' + ' + b + ' · √' + c * c * r; if (b === 1) { b = 2; v = a + b * c; eq = a + '√' + r + ' + 2 · √' + c * c * r; } why = '√' + c * c * r + ' = ' + rd(c, r) + ', apoi ' + b + ' · ' + rd(c, r) + ' = ' + rd(b * c, r) + '. La sfârșit ' + a + '√' + r + ' + ' + rd(b * c, r) + ' = ' + rd(v, r) + '.'; return ans('Calculează.', eq, v, r, why, 'Scoate factorul de sub radical, apoi înmulțește.'); }
    if (lvl === 1 || R.bool()) { var d = R.int(2, 5); v = c * (a + d) - b; if (Math.abs(v) < 2) v = c * (a + d) - (b = 1); eq = c + ' · (' + rd(a, r) + ' + √' + d * d * r + ') − ' + rd(b, r); why = 'În paranteză: ' + rd(a, r) + ' + ' + rd(d, r) + ' = ' + rd(a + d, r) + '. Apoi ' + c + ' · ' + rd(a + d, r) + ' = ' + rd(c * (a + d), r) + '. La sfârșit ' + rd(c * (a + d), r) + ' − ' + rd(b, r) + ' = ' + rd(v, r) + '.'; return ans('Calculează.', eq, v, r, why, 'Paranteza, apoi înmulțirea, apoi scăderea.'); }
    var m = R.int(2, 4), n = R.int(2, 3), inner = n * n * a - b; /* [n^2 · a√r − b√r] · √r */
    v = inner * r; eq = '[' + n + '^2 · ' + rd(a, r) + ' − ' + rd(b, r) + '] · √' + r; why = 'În paranteză: ' + n + '^2 = ' + n * n + ', ' + n * n + ' · ' + rd(a, r) + ' = ' + rd(n * n * a, r) + ', iar ' + rd(n * n * a, r) + ' − ' + rd(b, r) + ' = ' + rd(inner, r) + '. La sfârșit ' + rd(inner, r) + ' · √' + r + ' = ' + inner + ' · ' + r + ' = ' + v + '.';
    return ans('Calculează.', eq, v, 1, why, 'În paranteză: puterea, înmulțirea, scăderea.');
  };
  G.ordMod = function (R, lvl) {
    var a = R.int(2, 9), b = R.int(3, 12), c = R.int(2, 5), s = R.int(2, 7), n; do { n = R.pick([2, 3, 5, 6, 7]); } while (n >= a * a);
    if (lvl === 2 && R.bool()) return num('Calculează.', '|√' + n + ' − ' + a + '| + √' + n + ' + ' + c + '^2', a + c * c, '√' + n + ' < ' + a + ', deci |√' + n + ' − ' + a + '| = ' + a + ' − √' + n + '. Radicalii se anulează: ' + a + ' + ' + c * c + ' = ' + (a + c * c) + '.', 'Ce semn are √' + n + ' − ' + a + '?');
    return num('Calculează.', '|' + a + ' − ' + (a + b) + '| · ' + c + ' − √' + s * s, b * c - s, 'Modulul: |' + a + ' − ' + (a + b) + '| = |−' + b + '| = ' + b + '. Radicalul: √' + s * s + ' = ' + s + '. Apoi ' + b + ' · ' + c + ' − ' + s + ' = ' + I(b * c - s) + '.', 'Barele modulului se comportă ca o paranteză.');
  };
  G.eqSq = function (R, lvl) {
    var s = lvl === 2 && R.bool() ? F(R.pick([5, 12, 15, 25, 3, 7]), 10) : F(R.int(2, 12)), S = PM.mul(s, s), b = R.int(1, 20), c = R.int(2, 5), k = lvl === 0 ? 0 : R.int(0, 2), eq, how;
    s = F(s.n, s.d); if (s.d !== 1 && s.d !== 10 && s.d !== 5 && s.d !== 2) s = F(s.n, 10);
    if (k === 0) { eq = 'x^2 + ' + b + ' = ' + fd(PM.add(S, F(b))); how = 'x^2 = ' + fd(PM.add(S, F(b))) + ' − ' + b + ' = ' + fd(S); }
    else if (k === 1) { eq = 'x^2 − ' + b + ' = ' + fd(PM.sub(S, F(b))); how = 'x^2 = ' + fd(PM.sub(S, F(b))).replace(/^(−.*)$/, '$1') + ' + ' + b + ' = ' + fd(S); }
    else { eq = c + ' · x^2 = ' + fd(PM.mul(S, F(c))); how = 'x^2 = ' + fd(PM.mul(S, F(c))) + ' : ' + c + ' = ' + fd(S); }
    return { t: 'two', q: 'Rezolvă ecuația.', eq: eq, a: [s, PM.neg(s)], dec: true, why: how + '. Două numere au pătratul ' + fd(S) + ': √' + fd(S) + ' = ' + fd(s) + ' și −√' + fd(S) + ' = −' + fd(s) + '.', hint: 'Lasă x^2 singur, apoi extrage rădăcina. Nu uita de soluția negativă.' };
  };
  function eqn(eq, o) { o.eq2 = o.eq; o.eq = eq; return o; }
  G.eqRadX = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6, 7]), c = R.int(2, 5), d = R.int(2, 9), k = R.int(0, lvl);
    if (k === 0) return eqn('x − ' + rd(c, r) + ' = ' + rd(d, r), ans('Cât este x?', rd(d, r) + ' + ' + rd(c, r), c + d, r, 'x = ' + rd(d, r) + ' + ' + rd(c, r) + ' = ' + rd(c + d, r) + '.', 'Mută termenul în partea cealaltă: scăderea devine adunare.'));
    if (k === 1) return eqn('x · √' + r + ' = ' + r * d, ans('Cât este x?', r * d + ' : √' + r, d, r, 'x = ' + r * d + ' : √' + r + '. Cum ' + r + ' = √' + r + ' · √' + r + ', obținem x = ' + rd(d, r) + '.', 'Împarte la √' + r + '.'));
    return eqn('x : (' + rd(c, r) + ') = ' + rd(d, r), ans('Cât este x?', rd(d, r) + ' · ' + rd(c, r), c * d * r, 1, 'x = ' + rd(d, r) + ' · ' + rd(c, r) + ' = ' + c * d + ' · ' + r + ' = ' + c * d * r + '.', 'Înmulțirea este operația inversă împărțirii.'));
  };
  G.radProb = function (R, lvl) {
    var s = R.int(3, 9), t = R.int(2, 8), k = R.int(0, 2), u = '\u00a0m';
    if (k === 0) return { t: 'num', kind: 'calc', eq2: '4 · √' + s * s + ' + 4 · √' + t * t, form: 'int', a: F(4 * s + 4 * t), unit: 'm', q: 'Două straturi pătrate au ariile ' + s * s + '\u00a0m^2 și ' + t * t + '\u00a0m^2. Câți metri de gard trebuie ca să le împrejmuim separat pe amândouă?', why: 'Laturile: √' + s * s + ' = ' + s + ' și √' + t * t + ' = ' + t + '. Gardul: 4 · ' + s + ' + 4 · ' + t + ' = ' + (4 * s + 4 * t) + u + '.', hint: 'Află întâi latura fiecărui pătrat.' };
    if (k === 1) return { t: 'num', kind: 'calc', eq2: '(√' + s * s + ' + ' + t + ')^2', form: 'int', a: F((s + t) * (s + t)), unit: 'm^2', q: 'O grădină pătrată are aria ' + s * s + '\u00a0m^2. Latura ei se mărește cu ' + t + u + ', iar grădina rămâne pătrată. Ce arie are acum?', why: 'Latura era √' + s * s + ' = ' + s + u + '. Acum este ' + s + ' + ' + t + ' = ' + (s + t) + u + ', deci aria este ' + (s + t) + '^2 = ' + (s + t) * (s + t) + '\u00a0m^2.', hint: 'Nu aduna la arie. Află latura nouă.' };
    var w = R.int(2, 3), S = w * s * s;
    return { t: 'num', kind: 'calc', eq2: '√[' + S + ' : ' + w + ']', form: 'int', a: F(s), unit: 'm', q: 'O sală are aria ' + S + '\u00a0m^2 și este formată din ' + w + ' pătrate egale. Ce latură are un pătrat?', why: 'Aria unui pătrat: ' + S + ' : ' + w + ' = ' + s * s + '\u00a0m^2. Latura: √' + s * s + ' = ' + s + u + '.', hint: 'Află întâi aria unui singur pătrat.' };
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);
