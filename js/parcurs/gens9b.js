/* ============================================================
   Parcurs: generatoare pentru clasa a 9-a, capitolul 1, temele 4 - 6: radicali, raționalizarea numitorului, puteri cu exponent întreg.
   Continuarea lui gens9.js (ajutoarele comune sunt în PG.h9). „3√5” înseamnă 3 · √5.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens9.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, F = PM.F, fs = PM.fmtF, fd = PM.fmtDec;
  var fr = H.fr, I = H.I, some = H.some, swipe = H.swipe, st = H.st, maze = H.maze, memory = H.memory, orderQ = H.orderQ, nonSq = H.nonSq, isSq = H.isSq;
  var FREE = [2, 3, 5, 6, 7, 10, 11];
  function free(n) { for (var k = 2; k * k <= n; k++) if (n % (k * k) === 0) return false; return n > 1; }
  function rd(c, r) { if (r === 1 || c === 0) return I(c); return (c === 1 ? '' : c === -1 ? '−' : I(c)) + '√' + r; }
  function pw(b, e) { return b + '^{' + I(e) + '}'; }
  /* toate așezările de k carduri diferite care trec testul */
  function solve(T, k, ok) { var S = [], seen = {}; (function go(L, used) { if (L.length === k) { if (ok(L.map(Number))) { var t = L.join('|'); if (!seen[t]) { seen[t] = 1; S.push(L); } } return; } T.forEach(function (x, i) { if (!used[i]) { var u = used.slice(); u[i] = 1; go(L.concat([x]), u); } }); })([], []); return S; }
  function rad(q, eq, c, r, why, hint, eq2) { var o = r === 1 ? { t: 'num', q: q, a: F(c), form: 'int', why: why, hint: hint } : { t: 'rad', coef: true, q: q + ' Scrie cel mai mic număr natural sub radical.', a: { c: F(c), r: F(r) }, why: why, hint: hint }; if (eq) o.eq = eq; if (eq2) o.eq2 = eq2; return o; }
  function abr(q, eq, a, b, r, sg, why, hint, extra) { var o = { t: 'abr', q: q, a: { a: F(a), b: F(b) }, r: r, sg: sg, ans: I(a) + ' ' + sg + ' ' + rd(b, r), why: why, hint: hint }; if (eq) o.eq = eq; for (var k in extra) o[k] = extra[k]; return o; }

  /* ================= 4.1 Proprietățile radicalilor ================= */
  /* radicali cu o literă: semnul lui x hotărăște rezultatul (kind radlet, verificat prin înlocuire) */
  G.radLet = function (R, lvl) {
    var k = R.int(2, 9), neg = lvl === 0 ? true : R.bool(0.7), c = ' pentru x ' + (neg ? '< 0' : '> 0'), z = R.int(0, tier(lvl, 0, 2, 3)), q, A, W, why, r = R.pick([2, 3, 5]);
    if (z === 0) { q = '√[' + k * k + 'x^2]'; A = (neg ? '−' : '') + k + 'x'; W = [(neg ? '' : '−') + k + 'x', k * k + 'x', k + 'x^2']; why = '√[' + k * k + 'x^2] = ' + k + ' · |x|. ' + (neg ? 'Aici x este negativ, deci |x| = −x.' : 'Aici x este pozitiv, deci |x| = x.'); }
    else if (z === 1) { q = '√[' + k * k + 'x^4]'; A = k + 'x^2'; W = ['−' + k + 'x^2', k * k + 'x^2', k + 'x^4']; why = 'x^4 = (x^2)^2, iar x^2 nu este negativ. De aceea rezultatul este ' + k + 'x^2, oricare ar fi semnul lui x.'; }
    else if (z === 2) { q = '√[' + r + 'x^2]'; A = (neg ? '−' : '') + 'x√' + r; W = [(neg ? '' : '−') + 'x√' + r, r + 'x', 'x^2 · √' + r]; why = '√[' + r + 'x^2] = |x| · √' + r + '. ' + (neg ? 'Aici x este negativ, deci |x| = −x.' : 'Aici x este pozitiv, deci |x| = x.'); }
    else { q = 'x√' + r; A = (neg ? '−' : '') + '√[' + r + 'x^2]'; W = [(neg ? '' : '−') + '√[' + r + 'x^2]', '√[' + r + 'x]', '√[' + r * r + 'x^2]']; why = 'Sub radical intră x^2. ' + (neg ? 'Numărul x√' + r + ' este negativ, deci minusul rămâne în față.' : 'Numărul x√' + r + ' este pozitiv, deci nu punem minus.'); }
    return mcS(R, 'Cu cât este egal ' + q + c + '?', A, W, { kind: 'radlet', of: q, neg: neg, why: why, hint: 'Un radical nu este niciodată negativ. Încearcă x = ' + (neg ? '−1' : '2') + '.' });
  };
  G.powLet = function (R, lvl) {
    var a, b, c, v, e, how, k, g = 0; do { a = R.int(-6, 8); b = R.int(-8, 6); k = R.int(0, tier(lvl, 1, 2, 3)); if (k === 0) { v = a + b; e = pw('x', a) + ' · ' + pw('x', b); how = I(a) + ' + ' + H.P(b); } else if (k === 1) { v = a - b; e = pw('x', a) + ' : ' + pw('x', b); how = I(a) + ' − ' + H.P(b); } else { c = R.pick([-3, -2, 2, 3]); v = k === 2 ? a * c : a * c + b; e = '(' + pw('x', a) + ')^{' + I(c) + '}' + (k === 3 ? ' · ' + pw('x', b) : ''); how = I(a) + ' · ' + H.P(c) + (k === 3 ? ' + ' + H.P(b) : ''); } } while ((Math.abs(a) < 2 || Math.abs(b) < 2 || (a > 0 && b > 0) || Math.abs(v) > 15) && g++ < 500);
    return { t: 'num', kind: 'expo', q: 'Fie x diferit de 0. Ce exponent lipsește?', eq: e + ' = x^{▢}', a: F(v), form: 'int', why: 'Regulile sunt aceleași și când baza este o literă. Aici ' + how + ' = ' + I(v) + '.', hint: 'Lucrează doar cu exponenții.' };
  };
  G.rootSwipe = function (R, lvl) {
    var a = R.int(2, 6), b = R.int(a + 1, 9), A = a * a, B = b * b, r = R.pick([2, 3, 5]);
    var T = ['√[' + A + ' · ' + B + '] = ' + a + ' · ' + b, '√[' + B + ' : ' + A + '] = ' + b + ' : ' + a, '√[(−' + a + ')^2] = ' + a, '√' + r + ' · √' + r + ' = ' + r, '√' + 2 * r + ' : √2 = √' + r, '√[' + r + '^2 · ' + (r + 2) + '] = ' + r + '√' + (r + 2), '(−√' + r + ')^2 = ' + r];
    var W = ['√[' + A + ' + ' + B + '] = ' + a + ' + ' + b, '√[(−' + a + ')^2] = −' + a, '√' + r + ' + √' + r + ' = √' + 2 * r, '√[' + B + ' − ' + A + '] = ' + b + ' − ' + a, '√' + A + ' = ' + (a === 2 ? 3 : A % 2 ? a + 2 : A / 2), '(3√' + r + ')^2 = 3 · ' + r];
    return swipe(R, 'Adevărat sau fals?', st(T), st(W), 'Radicalul se desparte la înmulțire și la împărțire, dar nu la adunare sau la scădere. Mereu √[a^2] = |a|, un număr pozitiv.', 'Calculează separat fiecare parte.');
  };
  G.rootMem9 = function (R, lvl) {
    var v = some(R, function (i) { return i % 3 === 0 ? F(R.int(2, 15)) : i % 3 === 1 ? H.frac(R, 7, 9) : F(R.int(2, 15), 10); }, 6, function (f) { return f.n + '/' + f.d; });
    return memory(R, lvl, 'Găsește perechile: radicalul și valoarea lui.', v.map(function (f, i) { var q = PM.mul(f, f); return i % 3 === 2 && PM.isFiniteDec(f) ? ['√[' + fd(q) + ']', fd(f)] : ['√[' + fs(q) + ']', fs(f)]; }), 'Rădăcina pătrată a unei fracții se ia separat, sus și jos: √[{25/4}] = {5/2}. La un număr zecimal, 0,36 are două zecimale, iar √[0,36] = 0,6 are una.');
  };
  G.rootMix9 = function (R, lvl) {
    var x = R.int(2, 9), y = R.int(2, 6), p = R.pick([2, 3, 5]), q = R.pick([2, 3, 5, 6, 7].filter(function (z) { return z !== p; })), dec = lvl === 2, N1 = F(x * x * p, dec ? 100 : 1), N2 = y * y * q, v = PM.mul(F(x, dec ? 10 : 1), F(y));
    if (lvl === 0) return { t: 'num', q: 'Calculează.', eq: '{√' + x * x * p + '/√' + p + '} · √' + y * y, a: F(x * y), form: 'int', why: '√' + x * x * p + ' : √' + p + ' = √' + x * x + ' = ' + x + ', iar √' + y * y + ' = ' + y + '. Produsul este ' + x * y + '.', hint: 'Câtul radicalilor este radicalul câtului.' };
    return { t: 'num', q: 'Calculează.', eq: '{√[' + fd(N1) + ']/√' + q + '} · {√' + N2 + '/√' + p + '}', a: v, form: v.d === 1 ? 'int' : 'dec', why: 'Punem totul sub un radical și grupăm: √[' + fd(N1) + ' : ' + p + '] = √[' + fd(F(x * x, dec ? 100 : 1)) + '] = ' + fd(F(x, dec ? 10 : 1)) + ' și √[' + N2 + ' : ' + q + '] = √' + y * y + ' = ' + y + '. Produsul este ' + fd(v) + '.', hint: 'Schimbă numitorii între ei.' };
  };
  G.rootMixed9 = function (R, lvl) {
    var d = R.int(2, tier(lvl, 4, 6, 9)), n; do { n = R.int(d + 1, 4 * d); } while (PM.gcd(n, d) !== 1); var w = Math.floor(n * n / (d * d)), r = n * n - w * d * d;
    return { t: 'num', q: 'Calculează.', eq: '√[' + w + fr(r, d * d) + ']', a: F(n, d), form: 'frac', why: 'Introducem întregii în fracție: ' + w + fr(r, d * d) + ' = ' + fr(n * n, d * d) + '. Rădăcina este ' + fr(n, d) + ', pentru că ' + n + '^2 = ' + n * n + ' și ' + d + '^2 = ' + d * d + '.', hint: 'Transformă întâi numărul mixt în fracție.' };
  };

  /* ================= 4.2 Factori sub radical ================= */
  G.simMaze = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6]), hi = tier(lvl, 7, 9, 12), other = FREE.filter(function (x) { return x !== r; });
    var mk = function (z) { return function () { var c = R.int(1, hi), k = R.int(0, lvl ? 2 : 1); return k === 0 ? '√' + c * c * z() : k === 1 ? R.int(2, 9) + '√' + z() : '−√' + (c + 1) * (c + 1) * z(); }; };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe radicali **asemenea cu √' + r + '**.', { k: 'free', r: r }, mk(function () { return r; }), mk(function () { return R.pick(other); }), 'Scoatem factorii de sub radical. Sunt asemenea cu √' + r + ' numerele în care sub radical rămâne ' + r + ', de exemplu √' + 4 * r + ' = 2√' + r + '.', 'Împarte numărul de sub radical la ' + r + '. Rămâne un pătrat perfect?');
  };
  G.outFill = function (R, lvl) {
    var r = R.pick([2, 3, 5]), c = R.int(3, tier(lvl, 5, 8, 9)), n = c * c * r, T = [c * c, r, c, r, lvl ? 4 : 8, c + 1].map(String);
    var S = solve(T, 4, function (z) { return z[0] * z[1] === n && z[2] * z[2] * z[3] === n; });
    return { t: 'fill', q: 'Scoate factorul de sub radical. Pune cardurile la locul lor.', eqs: ['√' + n + ' = √[▢ · ▢] = ▢√▢'], tiles: T, sols: S, why: 'Cel mai mare pătrat perfect la care se împarte ' + n + ' este ' + c * c + '. Deci √' + n + ' = √[' + c * c + ' · ' + r + '] = ' + c + '√' + r + '.', hint: 'Unul dintre factori trebuie să fie pătrat perfect.' };
  };

  /* ================= 4.3 Operații cu radicali ================= */
  G.addFill = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6]), a, b; do { a = R.int(2, 6); b = R.int(2, 6); } while (a === b); var s = a + b, T = [a, b, s, s + 1, R.pick([8, 9, 12, 13].filter(function (x) { return x !== s && x !== s + 1; }))].map(String);
    var S = solve(T, 3, function (z) { return z[0] + z[1] === s && z[2] === s; });
    return { t: 'fill', q: 'Completează calculul.', eqs: ['√' + a * a * r + ' + √' + b * b * r + ' = ▢√' + r + ' + ▢√' + r + ' = ▢√' + r], tiles: T, sols: S, why: '√' + a * a * r + ' = ' + a + '√' + r + ' și √' + b * b * r + ' = ' + b + '√' + r + '. Adunăm numerele din față: ' + a + ' + ' + b + ' = ' + s + '.', hint: 'Scoate întâi factorii de sub radical.' };
  };
  G.radSum9 = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6, 7]), a = R.int(2, 7), b = R.int(2, 6), k = R.int(2, 4), c = a + k * b, m2; if (lvl === 0) return rad('Calculează.', '√' + a * a * r + ' + ' + (b === 1 ? '' : b) + '√' + r, a + b, r, '√' + a * a * r + ' = ' + a + '√' + r + ', deci suma este ' + a + '√' + r + ' + ' + b + '√' + r + ' = ' + (a + b) + '√' + r + '.', 'Scoate factorul de sub primul radical.');
    m2 = R.int(1, c - 2); return rad('Calculează.', '√' + a * a * r + ' + ' + k + '√' + b * b * r + ' − ' + rd(m2, r), c - m2, r, '√' + a * a * r + ' = ' + a + '√' + r + ' și ' + k + '√' + b * b * r + ' = ' + k * b + '√' + r + '. În față avem ' + a + ' + ' + k * b + ' − ' + m2 + ' = ' + (c - m2) + '.', 'Scoate factorii, apoi adună radicalii asemenea.');
  };

  /* ================= 4.4 Formule cu radicali ================= */
  var FR2 = [[2, 3], [2, 5], [2, 7], [3, 5], [3, 7], [5, 7], [2, 11], [5, 6], [3, 10]];
  G.conjNum = function (R, lvl) {
    var p, q, A, B, v, sw = R.bool(); do { p = lvl === 0 ? 0 : R.int(0, 2); if (p === 0) { q = R.int(2, 9); A = String(q); v = q * q; } else if (p === 1) { q = nonSq(R, 5, 40); A = '√' + q; v = q; } else { q = R.int(2, 4); var z = R.pick([2, 3, 5]); A = q + '√' + z; v = q * q * z; } B = nonSq(R, 2, 30); } while (v === B || (v < B && lvl < 2));
    var X = '(' + A + ' − √' + B + ')', Y = '(' + A + ' + √' + B + ')';
    return { t: 'num', q: 'Calculează.', eq: sw ? Y + ' · ' + X : X + ' · ' + Y, a: F(v - B), form: 'int', why: 'Folosim (a − b) · (a + b) = a^2 − b^2. Pătratele sunt ' + v + ' și ' + B + ', deci rezultatul este ' + v + ' − ' + B + ' = ' + I(v - B) + '.', hint: '(a − b) · (a + b) = a^2 − b^2' };
  };
  G.sqForm = function (R, lvl) {
    var sg = R.bool() ? '+' : '−', p, a, b, r, A, B;
    if (lvl === 0 || R.bool()) { p = R.pick(FR2); if (R.bool()) p = [p[1], p[0]]; a = p[0] + p[1]; b = 2; r = p[0] * p[1]; A = '√' + p[0]; B = '√' + p[1]; }
    else { var k = R.int(1, 4), c = R.int(1, 3); r = R.pick([2, 3, 5, 6, 7]); a = k * k + c * c * r; b = 2 * k * c; A = R.bool() ? String(k) : null; B = rd(c, r); if (A === null) { A = B; B = String(k); } }
    var sq = function (t) { return /^\d+$/.test(t) || /^√\d+$/.test(t) ? (t.charAt(0) === '√' ? '(' + t + ')^2' : t + '^2') : '(' + t + ')^2'; };
    return abr('Ridică la pătrat și adu la forma cea mai simplă.', '(' + A + ' ' + sg + ' ' + B + ')^2', a, b, r, sg, 'Folosim (a ± b)^2 = a^2 ± 2ab + b^2. Pătratele dau ' + sq(A) + ' + ' + sq(B) + ' = ' + a + ', iar dublul produsului este 2 · ' + A + ' · ' + B + ' = ' + rd(b, r) + '.', 'Nu uita dublul produsului.');
  };
  G.sqFill = function (R, lvl) {
    var p = R.pick(FR2.slice(0, 7)), a = p[0], b = p[1], sg = R.bool() ? '+' : '−', T = [a, b, a * b, a + b, R.pick([4, 9, 12, 20])].filter(function (x, i, L) { return L.indexOf(x) === i; }).map(String), e = Math.pow(Math.sqrt(a) + (sg === '+' ? 1 : -1) * Math.sqrt(b), 2);
    var S = solve(T, 3, function (z) { return Math.abs(z[0] + (sg === '+' ? 2 : -2) * Math.sqrt(z[1]) + z[2] - e) < 1e-9; });
    return { t: 'fill', q: 'Completează formula pătratului.', eqs: ['(√' + a + ' ' + sg + ' √' + b + ')^2 = ▢ ' + sg + ' 2√▢ + ▢'], tiles: T, sols: S, why: 'Pătratul primului este ' + a + ', pătratul celui de-al doilea este ' + b + ', iar dublul produsului este 2 · √' + a + ' · √' + b + ' = 2√' + a * b + '.', hint: '(a ± b)^2 = a^2 ± 2ab + b^2' };
  };
  G.sqBug9 = function (R, lvl) {
    var p = R.pick(FR2), a = p[0], b = p[1], k = R.int(2, 4), r = R.pick([2, 3, 5]);
    if (R.bool()) return { t: 'bug', q: 'Care linie conține greșeala?', lines: ['(√' + a + ' + √' + b + ')^2', '= (√' + a + ')^2 + (√' + b + ')^2', '= ' + a + ' + ' + b, '= ' + (a + b)], bad: 1, why: 'Lipsește dublul produsului. Corect: ' + a + ' + 2√' + a * b + ' + ' + b + ' = ' + (a + b) + ' + 2√' + a * b + '.', hint: 'Câți termeni are pătratul unei sume?' };
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: ['(' + k + ' − √' + r + ')^2', '= ' + k + '^2 − 2 · ' + k + ' · √' + r + ' + (√' + r + ')^2', '= ' + k * k + ' − ' + 2 * k + '√' + r + ' − ' + r, '= ' + I(k * k - r) + ' − ' + 2 * k + '√' + r], bad: 2, why: 'Pătratul lui √' + r + ' se adună: ' + k * k + ' + ' + r + ' = ' + (k * k + r) + '. Corect: ' + (k * k + r) + ' − ' + 2 * k + '√' + r + '.', hint: 'Verifică semnul fiecărui termen.' };
  };
  G.compRad = function (R, lvl) {
    var k, r; do { k = R.int(1, 5); r = R.pick([2, 3, 5, 6, 7]); } while (k * k === r || Math.abs(k - Math.sqrt(r)) < 0.05 || (lvl === 0 && k * k < r)); var plus = lvl === 0 || R.bool(), big = k * k > r, x = k * k + r, A = k + ' + √' + r, D = big ? k + ' − √' + r : '√' + r + ' − ' + k, N = big ? '√' + r + ' − ' + k : k + ' − √' + r, eq = '√[' + x + (plus ? ' + ' : ' − ') + 2 * k + '√' + r + ']';
    return mcS(R, 'Cu cât este egal ' + eq + '?', plus ? A : D, [plus ? D : N, plus ? N : A, x + (plus ? ' + ' : ' − ') + '√' + r, plus ? k + 1 + ' + √' + r : A], { kind: 'eqv', val: eq, why: x + (plus ? ' + ' : ' − ') + 2 * k + '√' + r + ' = (' + k + (plus ? ' + ' : ' − ') + '√' + r + ')^2. ' + (plus ? 'Rădăcina este ' + A + '.' : 'Rădăcina este |' + k + ' − √' + r + '| = ' + D + ', un număr pozitiv.'), hint: 'Scrie numărul de sub radical ca pătratul unei ' + (plus ? 'sume' : 'diferențe') + '.' });
  };
  G.areaRad9 = function (R, lvl) {
    var k = R.int(2, 7), r; do { r = R.pick([2, 3, 5, 6, 7]); } while (r >= k * k); if (lvl === 0 || R.bool()) return { t: 'num', eq2: '(' + k + ' − √' + r + ') · (' + k + ' + √' + r + ')', q: 'Un dreptunghi are laturile de (' + k + ' − √' + r + ') cm și (' + k + ' + √' + r + ') cm. Ce arie are?', a: F(k * k - r), form: 'int', unit: 'cm^2', why: 'Aria este (' + k + ' − √' + r + ') · (' + k + ' + √' + r + ') = ' + k * k + ' − ' + r + ' = ' + (k * k - r) + ' cm^2.', hint: '(a − b) · (a + b) = a^2 − b^2' };
    return abr('Un pătrat are latura de (' + k + ' + √' + r + ') cm. Ce arie are, în cm^2?', null, k * k + r, 2 * k, r, '+', 'Aria este (' + k + ' + √' + r + ')^2 = ' + k * k + ' + ' + 2 * k + '√' + r + ' + ' + r + ' = ' + (k * k + r) + ' + ' + 2 * k + '√' + r + '.', 'Aria pătratului este latura la pătrat.', { eq2: '(' + k + ' + √' + r + ')^2' });
  };

  /* ================= 5.1 Un radical la numitor ================= */
  G.ampMc = function (R, lvl) {
    var r = R.pick(FREE), c = lvl === 0 ? 1 : R.int(2, 6), a; do { a = R.int(1, 9); } while (a % r === 0);
    return mcS(R, 'Cu ce amplificăm fracția {' + a + '/' + rd(c, r) + '} ca să scăpăm de radicalul de la numitor?', '√' + r, [String(r), '−1', c === 1 ? '√' + (r + 1) : String(c), '√' + 2 * r], { kind: 'amp', den: rd(c, r), why: 'Numitorul devine ' + rd(c, r) + ' · √' + r + ' = ' + c * r + ', un număr rațional.', hint: '√a · √a = a' });
  };
  G.ratOne = function (R, lvl) {
    var r = R.pick(FREE.slice(0, tier(lvl, 4, 6, 7))), b = lvl === 0 ? 1 : R.int(2, 4), c = R.int(2, tier(lvl, 5, 6, 8)), a = c * b * r;
    return rad('Raționalizează numitorul.', '{' + a + '/' + rd(b, r) + '}', c, r, 'Amplificăm cu √' + r + ': {' + a + '√' + r + '/' + (b === 1 ? r : b + ' · ' + r) + '} = ' + c + '√' + r + ', pentru că ' + a + ' : ' + b * r + ' = ' + c + '.', 'Înmulțește sus și jos cu √' + r + '.');
  };
  G.ratFill = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6, 7]), c = R.int(2, 6), a = c * r; if (r === c) c++; a = c * r;
    var T = [r, c, a, c + r, R.pick([10, 12, 15, 20, 21, 30])].filter(function (x, i, L) { return L.indexOf(x) === i; }).map(String), S = solve(T, 2, function (z) { return z[0] === r && z[1] === c; });
    return { t: 'fill', q: 'Completează raționalizarea.', eqs: ['{' + a + '/√' + r + '} = {' + a + ' · √' + r + '/√' + r + ' · √' + r + '}', '{' + a + '/√' + r + '} = {' + a + '√' + r + '/▢} = ▢√' + r], tiles: T, sols: S, why: '√' + r + ' · √' + r + ' = ' + r + ', apoi simplificăm: ' + a + ' : ' + r + ' = ' + c + '.', hint: 'Cât este √' + r + ' · √' + r + '?' };
  };
  G.ratMem = function (R, lvl) {
    var L = some(R, function () { var r = R.pick([2, 3, 5, 6, 7]), c = R.int(1, 5); return [c, r]; }, 6, function (z) { return z.join(); });
    return memory(R, lvl, 'Găsește perechile de numere egale.', L.map(function (z) { return ['{' + z[0] * z[1] + '/√' + z[1] + '}', rd(z[0], z[1])]; }), 'Amplificăm cu radicalul de la numitor: {6/√3} = {6√3/3} = 2√3. De aici se vede și că {5/√5} = √5.');
  };
  G.ratBug9 = function (R, lvl) {
    var r = R.pick([3, 5, 7]), b = R.int(2, 4), a = R.pick([1, 2, 4, 8].filter(function (x) { return PM.gcd(x, b) === 1; })), w = R.bool();
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: ['{' + a + '/' + rd(b, r) + '}', w ? '= {' + a + '/' + rd(b, r) + ' · √' + r + '}' : '= {' + a + ' · √' + r + '/' + rd(b, r) + ' · √' + r + '}', w ? '= {' + a + '/' + b * r + '}' : '= {' + rd(a, r) + '/' + b + ' · ' + r * r + '}'], bad: w ? 1 : 2, why: w ? 'Am înmulțit doar numitorul, deci valoarea s-a schimbat. Amplificăm și numărătorul: {' + rd(a, r) + '/' + b * r + '}.' : '√' + r + ' · √' + r + ' = ' + r + ', nu ' + r * r + '. Corect: {' + rd(a, r) + '/' + b * r + '}.', hint: 'Amplificarea schimbă și sus, și jos.' };
  };
  G.ratFrac = function (R, lvl) {
    var r = R.pick([2, 3, 5, 7]), b = R.int(2, 5), a; do { a = R.int(1, 9); } while (PM.gcd(a, b * r) !== 1);
    var x = function (n, d) { return '{' + n + '/' + d + '}'; }, eq = x(a, rd(b, r)); return mcS(R, 'Cu cât este egal ' + eq + '?', x(rd(a, r), b * r), [x(rd(a, r), b), x(a, b * r), x(rd(a, r), b * b * r), x(a * r, rd(b, r))], { kind: 'eqv', val: eq, why: 'Amplificăm cu √' + r + ': numărătorul devine ' + rd(a, r) + ', iar numitorul ' + b + ' · ' + r + ' = ' + b * r + '.', hint: 'Ce devine numitorul după amplificare?' });
  };

  /* ================= 5.2 Expresii conjugate ================= */
  G.conjPick = function (R, lvl) {
    var a = lvl === 2 ? '√' + R.pick([11, 13, 17, 19]) : String(R.int(2, 9)), b = rd(lvl ? R.int(1, 3) : 1, R.pick([2, 3, 5, 6, 7])), pl = R.bool(), rf = R.bool(), A = rf ? b : a, B = rf ? a : b;
    return mcS(R, 'Care este expresia conjugată cu ' + A + (pl ? ' + ' : ' − ') + B + '?', A + (pl ? ' − ' : ' + ') + B, ['−' + A + (pl ? ' − ' : ' + ') + B, A + ' · ' + B, '−' + A + (pl ? ' + ' : ' − ') + B], { kind: 'conj', of: A + (pl ? ' + ' : ' − ') + B, why: 'La expresia conjugată se schimbă doar semnul dintre termeni. Produsul lor nu mai are radicali.', hint: 'Primul termen rămâne la fel.' });
  };
  G.conjMem = function (R, lvl) {
    var L = some(R, function () { return [R.int(2, 9), R.pick([2, 3, 5, 6, 7])]; }, 6, function (z) { return z.join(); });
    return memory(R, lvl, 'Găsește perechile de expresii **conjugate**.', L.map(function (z, i) { return i % 2 ? ['√' + z[1] + ' − ' + z[0], '√' + z[1] + ' + ' + z[0]] : [z[0] + ' − √' + z[1], z[0] + ' + √' + z[1]]; }), 'Două expresii conjugate au aceiași termeni și semn diferit între ei, ca 4 − √10 și 4 + √10.', { kind: 'conj' });
  };
  G.conjFill = function (R, lvl) {
    var a = R.int(2, 5), n; do { n = R.int(2, a * a - 1); } while (isSq(n) || n === a); var v = a * a - n, T = [a, n, a, n, lvl ? n + 1 : a + 1].map(String);
    var S = solve(T, 4, function (z) { return Math.abs((z[0] - Math.sqrt(z[1])) * (z[2] + Math.sqrt(z[3])) - v) < 1e-9; });
    return { t: 'fill', q: 'Găsește două expresii conjugate cu produsul ' + v + '.', eqs: ['(▢ − √▢) · (▢ + √▢) = ' + v], tiles: T, sols: S, why: '(' + a + ' − √' + n + ') · (' + a + ' + √' + n + ') = ' + a * a + ' − ' + n + ' = ' + v + '.', hint: 'Caută un pătrat perfect puțin mai mare decât ' + v + '.' };
  };
  G.conjSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 9; i++) { var a = R.int(2, 7), n; do { n = R.pick([2, 3, 5, 6, 7, 10, 11]); } while (n === a * a); var A = '(' + a + ' − √' + n + ') · (' + a + ' + √' + n + ')', B = '(√' + n + ' + ' + a + ') · (√' + n + ' − ' + a + ')', v = a * a - n; T.push(i % 2 ? A + ' = ' + I(v) : B + ' = ' + I(-v)); W.push([A + ' = ' + (a * a + n), B + ' = ' + I(v), A + ' = ' + I(2 * a - n)][i % 3]); if (/ = (.+)$/.exec(W[i])[1] === I(i % 3 === 1 ? -v : v)) W.pop(), W.push(A + ' = ' + (a * a + n)); }
    return swipe(R, 'Adevărat sau fals?', st(T), st(W), 'O sumă înmulțită cu diferența acelorași numere dă diferența pătratelor: (a − b) · (a + b) = a^2 − b^2. Primul pătrat este al termenului care nu își schimbă semnul.', 'Calculează doar pătratele.');
  };

  /* ================= 5.3 Numitor cu doi termeni ================= */
  function cj(R, lvl) { var a, n, d, m, rf = R.bool(), pl = lvl > 0 && R.bool(), g = 0; do { a = R.int(1, 6); n = R.pick([2, 3, 5, 6, 7, 10, 11]); d = rf ? n - a * a : a * a - n; m = R.int(1, tier(lvl, 2, 3, 4)); } while ((d < 1 || d * m > 30 || d * m < 2) && g++ < 500); return { a: a, n: n, d: d, m: m, k: d * m, pl: pl, rf: rf, den: (rf ? '√' + n + (pl ? ' + ' : ' − ') + a : a + (pl ? ' + ' : ' − ') + '√' + n), con: (rf ? '√' + n + (pl ? ' − ' : ' + ') + a : a + (pl ? ' − ' : ' + ') + '√' + n) }; }
  G.ratConj = function (R, lvl) {
    var z = cj(R, lvl); if (z.rf && z.pl) { z.pl = false; z.den = '√' + z.n + ' − ' + z.a; z.con = '√' + z.n + ' + ' + z.a; }
    return abr('Raționalizează numitorul.', '{' + z.k + '/' + z.den + '}', z.m * z.a, z.m, z.n, z.pl ? '−' : '+', 'Amplificăm cu conjugata ' + z.con + '. Numitorul devine ' + (z.rf ? z.n + ' − ' + z.a * z.a : z.a * z.a + ' − ' + z.n) + ' = ' + z.d + '. ' + (z.d === 1 ? 'Rămâne ' : 'Simplificăm cu ' + z.d + ' și rămâne ') + (z.m === 1 ? '' : z.m + ' · (' + z.con + ') = ') + (z.rf ? rd(z.m, z.n) + ' + ' + z.m * z.a : z.m * z.a + (z.pl ? ' − ' : ' + ') + rd(z.m, z.n)) + '.', 'Înmulțește sus și jos cu ' + z.con + '.');
  };
  G.ratConjFill = function (R, lvl) {
    var z; do { z = cj(R, 0); } while (z.rf || z.d === z.a || z.n === z.d || z.n === z.a); var T = [z.a, z.n, z.d, z.a * z.a, z.a + z.n].filter(function (x, i, L) { return L.indexOf(x) === i; }), e = z.k / (z.a - Math.sqrt(z.n)); while (T.length < 5) T.push(T[T.length - 1] + 3);
    T = T.map(String); var S = solve(T, 3, function (y) { return Math.abs(z.k * (y[0] + Math.sqrt(y[1])) / y[2] - e) < 1e-9; });
    return { t: 'fill', q: 'Amplificăm cu expresia conjugată. Completează.', eqs: ['{' + z.k + '/' + z.den + '} = {' + z.k + ' · (▢ + √▢)/▢}'], tiles: T, sols: S, why: 'Conjugata este ' + z.con + ', iar numitorul devine ' + z.a + '^2 − ' + z.n + ' = ' + z.d + '.', hint: 'Numitorul nou este ' + z.a + '^2 − (√' + z.n + ')^2.' };
  };
  G.ratSteps = function (R, lvl) {
    var z; do { z = cj(R, lvl); } while (z.rf || z.d === 1 || z.m === 1);
    return orderQ('Pune în ordine raționalizarea.', ['{' + z.k + '/' + z.den + '}', '= {' + z.k + ' · (' + z.con + ')/(' + z.den + ') · (' + z.con + ')}', '= {' + z.k + ' · (' + z.con + ')/' + z.a * z.a + ' − ' + z.n + '}', '= {' + z.k + ' · (' + z.con + ')/' + z.d + '}', '= ' + z.m + ' · (' + z.con + ')'], 'Întâi amplificăm cu conjugata, apoi calculăm numitorul, la sfârșit simplificăm cu ' + z.d + '.', 'Conjugata apare la al doilea pas.');
  };
  G.ratConjBug = function (R, lvl) {
    var z; do { z = cj(R, 0); } while (z.rf || z.d === 1); var w = R.bool();
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: ['{' + z.k + '/' + z.den + '}', w ? '= {' + z.k + ' · (' + z.den + ')/(' + z.den + ') · (' + z.con + ')}' : '= {' + z.k + ' · (' + z.con + ')/(' + z.den + ') · (' + z.con + ')}', w ? '= {' + z.k + ' · (' + z.den + ')/' + z.a * z.a + ' − ' + z.n + '}' : '= {' + z.k + ' · (' + z.con + ')/' + z.a * z.a + ' + ' + z.n + '}'], bad: w ? 1 : 2, why: w ? 'Sus și jos trebuie înmulțit cu aceeași expresie, ' + z.con + '.' : 'Produsul expresiilor conjugate este o diferență: ' + z.a * z.a + ' − ' + z.n + ' = ' + z.d + '.', hint: 'Compară numărătorul cu numitorul la fiecare pas.' };
  };
  G.ratConjMc = function (R, lvl) {
    var z; do { z = cj(R, 1); } while (z.d < 2); var k; do { k = R.int(1, 7); } while (PM.gcd(k, z.d) !== 1); var x = function (e, d) { return '{' + (k === 1 ? e : k + ' · (' + e + ')') + '/' + d + '}'; }, eq = '{' + k + '/' + z.den + '}';
    return mcS(R, 'Cu cât este egal ' + eq + '?', x(z.con, z.d), [x(z.den, z.d), x(z.con, z.a * z.a + z.n), k === 1 ? z.con : k + ' · (' + z.con + ')', x(z.con, z.d + 1)], { kind: 'eqv', val: eq, why: 'Amplificăm cu ' + z.con + '. Numitorul devine ' + (z.rf ? z.n + ' − ' + z.a * z.a : z.a * z.a + ' − ' + z.n) + ' = ' + z.d + '.', hint: 'Cât este produsul numitorului cu conjugata lui?' });
  };

  /* ================= 5.4 Calcule ca la examen ================= */
  G.egSum = function (R, lvl) {
    var n = R.pick([2, 3, 5, 6, 7, 10, 11]), a = R.int(1, 4), d = n - a * a, m, k, c = R.int(1, 9), v, eq; if (d === 0) return G.egSum(R, lvl); m = lvl === 2 ? R.int(1, 3) : 1; k = Math.abs(d) * m; if (k > 24 || k < 1) return G.egSum(R, lvl);
    if (d < 0) { eq = '{' + k + '/√' + n + ' − ' + a + '} + ' + rd(m, n) + ' + ' + c; v = c - m * a; }
    else { eq = '{' + k + '/√' + n + ' − ' + a + '} − ' + rd(m, n) + ' + ' + c; v = c + m * a; }
    return { t: 'num', q: 'Calculează.', eq: eq, a: F(v), form: 'int', why: 'Raționalizăm fracția cu √' + n + ' + ' + a + '. Numitorul devine ' + n + ' − ' + a * a + ' = ' + I(d) + ', deci fracția este ' + (d < 0 ? '−' : '') + (m === 1 ? (d < 0 ? '(√' + n + ' + ' + a + ')' : '√' + n + ' + ' + a) : m + ' · (√' + n + ' + ' + a + ')') + '. Radicalii se reduc și rămâne ' + I(v) + '.', hint: 'Raționalizează întâi numitorul.' };
  };
  G.egDiff = function (R, lvl) {
    var n, a, d; do { n = R.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15]); a = R.int(1, 3); d = n - a * a; } while (d < 1 || d > 12); var pl = lvl === 2 && R.bool(), k = lvl === 0 ? d : R.int(1, 6), r = '√' + n;
    if (pl) return rad('Calculează.', '{' + d + '/' + r + ' − ' + a + '} + {' + d + '/' + r + ' + ' + a + '}', 2, n, 'Raționalizăm fiecare fracție: prima este ' + r + ' + ' + a + ', a doua este ' + r + ' − ' + a + '. Suma este 2' + r + '.', 'Raționalizează fiecare fracție.');
    var v = F(2 * a * k, d); return { t: 'num', q: 'Calculează.', eq: '{' + k + '/' + r + ' − ' + a + '} − {' + k + '/' + r + ' + ' + a + '}', a: v, form: v.d === 1 ? 'int' : 'frac', why: 'Numitorul comun este (' + r + ' − ' + a + ') · (' + r + ' + ' + a + ') = ' + d + '. Sus radicalii se reduc și rămâne ' + k + ' · ' + 2 * a + ' = ' + 2 * a * k + '. Rezultatul este ' + fs(v) + '.', hint: 'Numitorul comun este produsul expresiilor conjugate.' };
  };
  G.egSplit = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6, 7]), a = R.int(2, 9), b = R.int(1, 5); return { t: 'num', q: 'Calculează.', eq: '{' + rd(a, r) + ' + ' + b * r + '/√' + r + '} − ' + (b === 1 ? '√' + r : '√' + b * b * r), a: F(a), form: 'int', why: 'Împărțim fiecare termen la √' + r + ': primul dă ' + a + ', al doilea dă ' + b * r + ' : √' + r + ' = ' + rd(b, r) + '. ' + (b === 1 ? '' : 'De asemenea, √' + b * b * r + ' = ' + rd(b, r) + '. ') + 'Rămâne ' + a + '.', hint: 'Desparte fracția în două.' };
  };
  G.egRad = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6]), a, b, c, v; do { a = R.int(3, 9); b = R.int(2, 6); c = R.int(1, 5); v = a - b - c; } while (v < 2 && !(v === 0 && lvl)); return rad('Calculează.', '√' + a * a * r + ' − √' + b * b * r + ' − {' + c * r + '/√' + r + '}', v, v === 0 ? 1 : r, '√' + a * a * r + ' = ' + rd(a, r) + ', √' + b * b * r + ' = ' + rd(b, r) + ', iar {' + c * r + '/√' + r + '} = ' + rd(c, r) + '. În față avem ' + a + ' − ' + b + ' − ' + c + ' = ' + v + '.', 'Adu toți termenii la √' + r + '.');
  };
  G.egSteps = function (R, lvl) {
    var n = R.pick([6, 7]), a = 2, d = n - 4, c = R.int(5, 9);
    return orderQ('Pune în ordine calculul.', ['{' + d + '/√' + n + ' − 2} − √' + n + ' + ' + c, '= {' + d + ' · (√' + n + ' + 2)/' + n + ' − 4} − √' + n + ' + ' + c, d === 1 ? '= √' + n + ' + 2 − √' + n + ' + ' + c : '= {' + d + ' · (√' + n + ' + 2)/' + d + '} − √' + n + ' + ' + c, d === 1 ? '= 2 + ' + c : '= √' + n + ' + 2 − √' + n + ' + ' + c, '= ' + (a + c)], 'Raționalizăm fracția, simplificăm, apoi radicalii opuși dispar: √' + n + ' − √' + n + ' = 0.', 'Întâi scăpăm de radicalul de la numitor.');
  };

  /* ================= 6.1 Exponent negativ ================= */
  var NEG = 'O putere cu exponent negativ este inversul puterii cu exponentul opus: a^{−n} = {1/a^n}.';
  G.powNeg = function (R, lvl) {
    var k = lvl === 0 ? 0 : R.int(0, 2), b = R.int(2, 10), n = b <= 3 ? R.int(1, 4) : R.int(1, b === 10 ? 3 : 2), f, v, x, w;
    if (k === 0) { v = F(1, Math.pow(b, n)); return { t: 'num', q: 'Calculează. Scrie rezultatul ca fracție.', eq: pw(b, -n), a: v, form: 'frac', why: NEG + ' Deci ' + pw(b, -n) + ' = {1/' + b + '^' + n + '} = ' + fs(v) + '.', hint: 'Minusul de la exponent înseamnă „inversul”.' }; }
    if (k === 1) { f = H.frac(R, 7, 7); if (f.n === 1) f = F(1, f.d); n = R.int(1, f.d > 4 || f.n > 4 ? 2 : 3); v = F(Math.pow(f.d, n), Math.pow(f.n, n)); return { t: 'num', q: 'Calculează.', eq: '(' + fs(f) + ')^{−' + n + '}', a: v, form: v.d === 1 ? 'int' : 'frac', why: 'Răsturnăm fracția și schimbăm semnul exponentului: (' + fs(f) + ')^{−' + n + '} = ' + (f.n === 1 ? f.d + '^' + n : '(' + fr(f.d, f.n) + ')^' + n) + ' = ' + fs(v) + '.', hint: 'Răstoarnă fracția.' }; }
    x = R.pick([[5, 10, 2], [2, 10, 5], [1, 10, 10], [25, 100, 4]]); w = x[2]; n = R.int(1, w > 5 ? 3 : 2); return { t: 'num', q: 'Calculează.', eq: '(' + fd(F(x[0], x[1])) + ')^{−' + n + '}', a: F(Math.pow(w, n)), form: 'int', why: fd(F(x[0], x[1])) + ' = {1/' + w + '}, iar inversul lui este ' + w + '. Deci rezultatul este ' + w + '^' + n + ' = ' + Math.pow(w, n) + '.', hint: 'Scrie numărul zecimal ca fracție.' };
  };
  G.powMem = function (R, lvl) {
    var L = [['2^{−1}', '{1/2}'], ['2^{−2}', '{1/4}'], ['2^{−3}', '{1/8}'], ['3^{−1}', '{1/3}'], ['3^{−2}', '{1/9}'], ['5^{−2}', '{1/25}'], ['7^{0}', '1'], ['({1/2})^{−2}', '4'], ['({1/3})^{−1}', '3'], ['10^{−2}', '0,01'], ['10^{−1}', '0,1'], ['2^{3}', '8'], ['({2/3})^{−1}', '{3/2}']];
    return memory(R, lvl, 'Găsește perechile: puterea și valoarea ei.', R.shuffle(lvl === 0 ? L.slice(0, 7) : L).slice(0, 6), NEG + ' Orice număr diferit de 0 la puterea 0 este 1.');
  };
  G.powBins9 = function (R, lvl) {
    var sm = ['2^{−3}', '5^{−1}', '10^{−4}', '({1/2})^{3}', '({3/4})^{2}', '3^{−2}', '({5/3})^{−2}', '7^{−1}'], one = ['7^{0}', '({2/9})^{0}', '1^{−5}', '(√3)^{0}', '1^{12}'], bg = ['({1/2})^{−2}', '({2/3})^{−1}', '3^{2}', '({1/5})^{−3}', '({3/7})^{−2}', '(0,1)^{−1}', '({5/4})^{3}'], o = [];
    [sm, one, bg].forEach(function (L, b) { R.shuffle(L).slice(0, 2).forEach(function (t) { o.push({ t: t, b: b }); }); });
    return { t: 'bins', kind: 'cmp', n: 1, q: 'Compară fiecare putere cu 1. Fără calcule lungi!', bins: [{ l: 'Mai mici', s: '' }, { l: 'Egale', s: '' }, { l: 'Mai mari', s: '' }], items: R.shuffle(o), why: 'Exponentul 0 dă mereu 1. Exponentul negativ dă inversul: un număr mai mare decât 1 devine mai mic decât 1, iar o fracție subunitară devine mai mare decât 1.', hint: 'La exponent negativ, gândește-te la invers.' };
  };
  G.powSwipe = function (R, lvl) {
    var b = R.int(2, 5), T = [b + '^{−1} = {1/' + b + '}', '2^{−3} = {1/8}', '10^{−2} = 0,01', '({1/' + b + '})^{−1} = ' + b, '9^{0} = 1', '({2/5})^{−2} = {25/4}', '(−2)^{−2} = {1/4}', '3^{−1} + 3^{0} = {4/3}'], W = [b + '^{−1} = −' + b, '2^{−3} = −8', '10^{−2} = −100', '9^{0} = 0', '2^{−3} = −6', '({2/5})^{−2} = {4/25}', '(−3)^{−1} = 3', '5^{−2} = {1/10}'];
    return swipe(R, 'Adevărat sau fals?', st(T), st(W), NEG + ' Exponentul negativ nu face rezultatul negativ.', 'Înlocuiește puterea cu inversul ei.');
  };

  /* ================= 6.2 Proprietățile puterilor ================= */
  var LAW = 'La înmulțire exponenții se adună, la împărțire se scad, iar la puterea unei puteri se înmulțesc.';
  G.expNeg = function (R, lvl) {
    var b = R.pick([2, 3, 5, 7]), a, c, d, eq, v, how, g = 0, k; do { a = R.int(-7, 6); c = R.int(-6, 7); d = R.int(-4, 5); k = R.int(0, tier(lvl, 1, 2, 3)); if (k === 0) { v = a + c; eq = pw(b, a) + ' · ' + pw(b, c); how = I(a) + ' + ' + H.P(c); } else if (k === 1) { v = a - c; eq = pw(b, a) + ' : ' + pw(b, c); how = I(a) + ' − ' + H.P(c); } else if (k === 2) { d = R.pick([-3, -2, 2, 3]); v = a * d; eq = '(' + pw(b, a) + ')^{' + I(d) + '}'; how = I(a) + ' · ' + H.P(d); } else { v = a + c - d; eq = '{' + pw(b, a) + ' · ' + pw(b, c) + '/' + pw(b, d) + '}'; how = I(a) + ' + ' + H.P(c) + ' − ' + H.P(d); } } while ((!a || !c || !d || (a > 0 && c > 0) || Math.abs(v) > 12) && g++ < 300);
    return { t: 'num', kind: 'expo', q: 'Ce exponent lipsește?', eq: eq + ' = ' + b + '^{▢}', a: F(v), form: 'int', why: LAW + ' Aici ' + how + ' = ' + I(v) + '.', hint: 'Lucrează doar cu exponenții.' };
  };
  G.powPyr = function (R, lvl) {
    var b = R.pick([2, 3, 5, 10]), hi = tier(lvl, 5, 6, 8), mk = function () { var x; do { x = R.int(-hi, hi); } while (!x); return F(x); }, r3 = [mk(), mk(), mk()], r2 = [PM.add(r3[0], r3[1]), PM.add(r3[1], r3[2])], r1 = [PM.add(r2[0], r2[1])];
    var hide = R.pick(lvl === 0 ? [[[1, 0], [0, 0]], [[1, 1], [0, 0]]] : [[[0, 0], [1, 0], [2, 2]], [[2, 0], [1, 1], [0, 0]], [[2, 1], [0, 0], [2, 2]]]);
    return { t: 'pyr', op: '·', base: b, rows: [r1, r2, r3], hide: hide, q: 'Completează piramida cu puteri ale lui ' + b + '.', why: 'La înmulțire exponenții se adună. În rândul din mijloc sunt ' + r2.map(function (f) { return pw(b, f.n); }).join(' și ') + ', iar în vârf ' + pw(b, r1[0].n) + '.', hint: 'Adună exponenții celor două cărămizi de jos.' };
  };
  G.powFill = function (R, lvl) {
    var b = R.pick([2, 3, 5]), k = R.int(0, lvl === 0 ? 1 : 2), T = some(R, function () { var x; do { x = R.int(-6, 6); } while (!x); return x; }, 5, String), p = R.shuffle(T), v, S, f, eq;
    if (k === 0) { f = function (z) { return z[0] + z[1]; }; eq = b + '^{▢} · ' + b + '^{▢}'; } else if (k === 1) { f = function (z) { return z[0] - z[1]; }; eq = b + '^{▢} : ' + b + '^{▢}'; } else { f = function (z) { return z[0] * z[1]; }; eq = '(' + b + '^{▢})^{▢}'; }
    v = f(p); if (Math.abs(v) > 12) return G.powFill(R, lvl); S = solve(T.map(String), 2, function (z) { return f(z) === v; }).map(function (L) { return L.map(function (x) { return I(+x); }); });
    return { t: 'fill', q: 'Alege exponenții potriviți.', eqs: [eq + ' = ' + pw(b, v)], tiles: T.map(I), sols: S, why: LAW + ' O soluție este ' + S[0].join(' și ') + '.', hint: k === 0 ? 'Caută două numere cu suma ' + I(v) + '.' : k === 1 ? 'Caută două numere cu diferența ' + I(v) + '.' : 'Caută două numere cu produsul ' + I(v) + '.' };
  };
  G.powMaze = function (R, lvl) {
    var b = R.pick([2, 3]), v = R.pick(b === 2 ? [-4, -3, -2, 4] : [-2, -3, 2]), V = Math.pow(b, Math.abs(v)), form = function (e) {
      return R.pick([function () { var x = R.int(-7, 7); return pw(b, x) + ' · ' + pw(b, e - x); }, function () { var x = R.int(-6, 7); return pw(b, x) + ' : ' + pw(b, x - e); }, function () { var L = [-3, -2, -1, 2, 3].filter(function (z) { return e % z === 0; }); if (!L.length) return pw(b, e); var z = R.pick(L); return '(' + pw(b, e / z) + ')^{' + I(z) + '}'; }, function () { return '(' + fr(1, b) + ')^{' + I(-e) + '}'; }])(); };
    var good = function () { return form(v); }, bad = function () { var e; do { e = v + R.pick([-3, -2, -1, 1, 2, 3, -2 * v]); } while (e === v); return form(e); };
    return maze(R, 'Du bufnița la cadou. Calcă doar pe expresii egale cu ' + (v < 0 ? fr(1, V) : V) + '.', { k: 'eq', v: v < 0 ? fr(1, V) : String(V) }, good, bad, (v < 0 ? fr(1, V) : V) + ' = ' + pw(b, v) + '. ' + LAW, 'Scrie numărul ca putere a lui ' + b + '.');
  };
  G.powBug9 = function (R, lvl) {
    var b = R.pick([2, 3, 5]), a = R.int(2, 6), c = R.int(2, 5), k = R.int(0, 2);
    if (k === 0) return { t: 'bug', q: 'Care linie conține greșeala?', lines: [pw(b, a) + ' : ' + pw(b, -c), '= ' + b + '^{' + a + ' − ' + c + '}', '= ' + pw(b, a - c)], bad: 1, why: 'La împărțire scădem exponentul, iar el este −' + c + ': ' + a + ' − (−' + c + ') = ' + (a + c) + '. Corect: ' + pw(b, a + c) + '.', hint: 'Atenție la minus minus.' };
    if (k === 1) return { t: 'bug', q: 'Care linie conține greșeala?', lines: [pw(b, -a) + ' · ' + pw(b, c), '= ' + b + '^{−' + a + ' + ' + c + '}', '= ' + pw(b, -(a + c))], bad: 2, why: '−' + a + ' + ' + c + ' = ' + I(c - a) + ', deci rezultatul este ' + pw(b, c - a) + '.', hint: 'Calculează din nou exponentul.' };
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: ['(' + pw(b, -2) + ')^{3} · ' + pw(b, 7), '= ' + b + '^{−2 + 3} · ' + pw(b, 7), '= ' + pw(b, 8)], bad: 1, why: 'La puterea unei puteri exponenții se înmulțesc: −2 · 3 = −6. Corect: ' + pw(b, -6) + ' · ' + pw(b, 7) + ' = ' + b + '.', hint: 'Ce facem cu exponenții la puterea unei puteri?' };
  };

  /* ================= 6.3 Scrierea a · 10^n ================= */
  function sci(R, lvl) { var a = lvl === 0 ? R.int(2, 9) : R.int(11, 99); if (a % 10 === 0) a++; var s = String(a), e = R.bool() ? R.int(-6, -2) : R.int(3, 7), A = s.charAt(0) + (s.length > 1 ? ',' + s.slice(1) : ''), D, p0; if (e < 0) { D = new Array(-e + 1).join('0') + s; p0 = 1; } else { D = s + new Array(Math.max(0, e - s.length + 2)).join('0'); p0 = e + 1; } return { a: A, e: e, D: D, p0: p0, dec: e < 0 ? '0,' + D.slice(1) : D, t: A + ' · 10^{' + I(e) + '}' }; }
  var SCI = 'Un număr în scriere științifică este a · 10^n, cu a de la 1 până la 10. Dacă virgula merge la dreapta, exponentul este negativ. Dacă merge la stânga, exponentul este pozitiv.';
  G.commaSci = function (R, lvl) {
    var z = sci(R, lvl), p = z.e < 0 ? 1 - z.e : 1;
    return { t: 'comma', digits: z.D, p0: z.p0, p: p, e: z.e, live: lvl === 0, ans: z.t, q: 'Scrie numărul ' + z.dec + ' în formă științifică.', why: SCI + ' Aici virgula trece peste ' + PM.pl(Math.abs(z.e), 'loc', 'locuri') + ', deci ' + z.dec + ' = ' + z.t + '.', hint: 'Virgula trebuie să fie imediat după prima cifră diferită de 0.' };
  };
  G.sciMatch = function (R, lvl) {
    var a = lvl === 0 ? String(R.int(2, 9)) : R.int(1, 9) + ',' + R.int(1, 9), es = R.shuffle([-4, -3, -2, 2, 3, 4]).slice(0, 4), d = a.replace(',', '');
    return { t: 'match', q: 'Unește fiecare număr cu scrierea lui științifică.', pairs: es.map(function (e) { var s = e < 0 ? '0,' + new Array(-e).join('0') + d : d + new Array(e - d.length + 2).join('0'); return [s, a + ' · 10^{' + I(e) + '}']; }), why: SCI, hint: 'Numără peste câte cifre trece virgula.' };
  };
  G.sciNorm = function (R, lvl) {
    var z, g = 0; do { z = sci(R, 1); } while (z.e > 5 && g++ < 50); var d = z.a.replace(',', ''), c = d.charAt(0), u = d.charAt(1);
    return mcS(R, 'Care este scrierea științifică a numărului ' + z.dec + '?', z.t, [d + ' · 10^{' + I(z.e - 1) + '}', '0,' + d + ' · 10^{' + I(z.e + 1) + '}', z.a + ' · 10^{' + I(-z.e) + '}'], { kind: 'sci', sameValueOk: true, val: z.dec, why: 'Regula: numărul din față este cel puțin 1 și mai mic decât 10, deci ' + c + ',' + u + '. Apoi alegem exponentul: ' + z.dec + ' = ' + z.t + '.', hint: 'Numărul din față trebuie să fie între 1 și 10.' });
  };
  G.sciCalc = function (R, lvl) {
    var dv = lvl > 0 && R.bool(), p = R.pick([[25, 8], [15, 4], [12, 5], [35, 2], [45, 2], [24, 5], [16, 5]]), a = p[0], b = p[1], m, n, v, g = 0; do { m = R.int(-5, 4); n = R.int(-3, 6); } while ((dv ? m - n < 0 || m - n > 3 : m + n < 1 || m + n > 4) && g++ < 400);
    if (dv) { var q = PM.mul(F(a * b, 10), F(1)), r = Math.pow(10, m - n); v = PM.mul(F(a, 10), F(r)); return { t: 'num', q: 'Calculează.', eq: '(' + fd(q) + ' · 10^{' + I(m) + '}) : (' + b + ' · 10^{' + I(n) + '})', a: v, form: v.d === 1 ? 'int' : 'dec', why: 'Împărțim numerele din față: ' + fd(q) + ' : ' + b + ' = ' + fd(F(a, 10)) + '. Scădem exponenții: ' + I(m) + ' − ' + H.P(n) + ' = ' + I(m - n) + '. Obținem ' + fd(F(a, 10)) + ' · 10^{' + I(m - n) + '} = ' + fd(v) + '.', hint: 'Separă numerele de puterile lui 10.' }; }
    v = PM.mul(F(a * b, 10), F(Math.pow(10, m + n))); return { t: 'num', q: 'Calculează.', eq: '(' + fd(F(a, 10)) + ' · 10^{' + I(m) + '}) · (' + b + ' · 10^{' + I(n) + '})', a: v, form: v.d === 1 ? 'int' : 'dec', why: 'Înmulțim numerele din față: ' + fd(F(a, 10)) + ' · ' + b + ' = ' + fd(F(a * b, 10)) + '. Adunăm exponenții: ' + I(m) + ' + ' + H.P(n) + ' = ' + I(m + n) + '. Rezultatul este ' + fd(v) + '.', hint: 'Separă numerele de puterile lui 10.' };
  };
  G.sciRank = function (R, lvl) {
    var L = some(R, function () { var e = R.int(-4, 4), a = R.int(11, 99); if (a % 10 === 0) a++; return { t: fd(F(a, 10)) + ' · 10^{' + I(e) + '}', v: a / 10 * Math.pow(10, e) }; }, lvl === 0 ? 4 : 5, function (x) { return x.t; }), desc = lvl > 0 && R.bool(0.4); L.sort(function (a, b) { return desc ? b.v - a.v : a.v - b.v; });
    return { t: 'rank', dir: desc ? 'desc' : 'asc', q: desc ? 'Ordonează descrescător, de la cel mai mare.' : 'Ordonează crescător, de la cel mai mic.', tiles: L.map(function (x) { return x.t; }), why: 'Comparăm întâi exponenții lui 10. Doar dacă sunt egali comparăm și numerele din față. Ordinea este ' + L.map(function (x) { return x.t; }).join('; ') + '.', hint: 'Exponentul contează cel mai mult.' };
  };
  G.sciSpace = function (R, lvl) {
    var k = R.int(0, 2), t, d;
    if (k === 0) { t = R.pick([100, 200, 300, 400, 500]); d = 3 * t; return mcS(R, 'Lumina parcurge circa 3 · 10^5 km într-o secundă. Câți kilometri parcurge în ' + t + ' de secunde?', d / 100 < 10 ? d / 100 + ' · 10^{7}' : fd(F(d, 1000)) + ' · 10^{8}', [d / 100 < 10 ? d / 100 + ' · 10^{10}' : fd(F(d, 1000)) + ' · 10^{10}', d / 100 < 10 ? d / 100 + ' · 10^{5}' : fd(F(d, 1000)) + ' · 10^{5}', fd(F(d + 300, 1000)) + ' · 10^{7}'], { kind: 'eqv', val: '3 · 10^{5} · ' + t, why: t + ' = ' + t / 100 + ' · 10^2. Înmulțim: 3 · ' + t / 100 + ' = ' + 3 * t / 100 + ' și 10^5 · 10^2 = 10^7. ' + (d >= 1000 ? 'Apoi ' + d / 100 + ' · 10^7 = ' + fd(F(d, 1000)) + ' · 10^8.' : ''), hint: 'Scrie și timpul ca putere a lui 10.' }); }
    t = R.int(2, 9); if (k === 1) return { t: 'num', eq2: '(' + 2 * t + ' · 10^{−6}) : (2 · 10^{−7})', q: 'O bacterie are lungimea ' + 2 * t + ' · 10^{−6} m, iar un virus 2 · 10^{−7} m. De câte ori este mai lungă bacteria?', a: F(10 * t), form: 'int', why: 'Împărțim: ' + 2 * t + ' : 2 = ' + t + ' și 10^{−6} : 10^{−7} = 10. Bacteria este de ' + 10 * t + ' ori mai lungă.', hint: 'Scade exponenții: −6 − (−7).' };
    return { t: 'num', eq2: '(' + t + ' · 10^{9}) : (' + t + ' · 10^{6})', q: 'O memorie are ' + t + ' · 10^9 octeți, iar o poză ocupă ' + t + ' · 10^6 octeți. Câte poze încap?', a: F(1000), form: 'int', why: 'Numerele din față se simplifică, iar 10^9 : 10^6 = 10^3 = 1000.', hint: 'Împarte puterile lui 10.' };
  };

  /* ================= 6.4 Puteri, ca la examen ================= */
  G.baseFill = function (R, lvl) {
    var Z = [['4', 2, 2], ['8', 2, 3], ['16', 2, 4], ['9', 3, 2], ['27', 3, 3], ['25', 5, 2], ['{1/8}', 2, -3], ['{1/9}', 3, -2], ['{1/4}', 2, -2], ['0,01', 10, -2]], L = some(R, function () { var z = R.pick(lvl === 0 ? Z.slice(0, 6) : Z), n = lvl === 0 ? R.int(1, 3) : R.pick([1, 2, 3, -1]); return { z: z, n: n, e: z[2] * n }; }, 2, function (x) { return x.z[0]; });
    if (L[0].e === L[1].e) return G.baseFill(R, lvl); var T = [L[0].e, L[1].e], g = 0; while (T.length < 5 && g++ < 60) { var x = R.pick([-T[0], T[0] + 1, T[1] - 1, -T[1], T[0] + 2, T[1] + 3, T[1] + 4]); if (x && T.indexOf(x) < 0) T.push(x); }
    return { t: 'fill', q: 'Scrie fiecare număr cu baza cerută.', eqs: L.map(function (x) { return (x.n === 1 ? x.z[0] : /[{,]/.test(x.z[0]) ? '(' + x.z[0] + ')^{' + I(x.n) + '}' : x.z[0] + '^{' + I(x.n) + '}') + ' = ' + x.z[1] + '^{▢}'; }), tiles: T.map(I), sols: [[I(L[0].e), I(L[1].e)]], why: L.map(function (x) { return x.z[0] + ' = ' + pw(x.z[1], x.z[2]); }).join(' și ') + '. La puterea unei puteri înmulțim exponenții.', hint: 'De exemplu, 8 = 2^3 și {1/9} = 3^{−2}.' };
  };
  G.egPow = function (R, lvl) {
    var b = R.pick([2, 3, 5]), S = b === 2 ? [['4', 2], ['8', 3], ['16', 4]] : b === 3 ? [['9', 2], ['27', 3]] : [['25', 2], ['125', 3]], x = R.pick(S), y = R.pick(S.filter(function (z) { return z !== x; })), p, q, n, v, g = 0;
    if (lvl === 0) { do { p = R.int(2, 5); v = R.int(0, 3); n = p * x[1] + v; } while (n > 20); return { t: 'num', q: 'Calculează.', eq: '{' + pw(b, n) + '/' + pw(x[0], p) + '}', a: F(Math.pow(b, v)), form: 'int', why: x[0] + '^' + p + ' = (' + b + '^' + x[1] + ')^' + p + ' = ' + pw(b, p * x[1]) + '. Exponentul rezultatului este ' + n + ' − ' + p * x[1] + ' = ' + v + ', deci obținem ' + Math.pow(b, v) + '.', hint: 'Scrie totul ca putere a lui ' + b + '.' }; }
    do { p = R.int(-4, 5); q = R.int(-3, 4); n = R.int(-5, 9); v = p * x[1] + q * y[1] - n; } while ((!p || !q || !n || Math.abs(v) > (b === 5 ? 2 : 4)) && g++ < 900); if (Math.abs(v) > 4) return G.egPow(R, 0);
    var val = v < 0 ? F(1, Math.pow(b, -v)) : F(Math.pow(b, v)); return { t: 'num', q: 'Calculează.', eq: '{' + pw(x[0], p) + ' · ' + pw(y[0], q) + '/' + pw(b, n) + '}', a: val, form: val.d === 1 ? 'int' : 'frac', why: 'Trecem totul în baza ' + b + ': ' + pw(x[0], p) + ' = ' + pw(b, p * x[1]) + ' și ' + pw(y[0], q) + ' = ' + pw(b, q * y[1]) + '. Exponentul este ' + I(p * x[1]) + ' + ' + H.P(q * y[1]) + ' − ' + H.P(n) + ' = ' + I(v) + ', deci rezultatul este ' + (v === 0 || v === 1 ? '' : pw(b, v) + ' = ') + fs(val) + '.', hint: 'Scrie totul ca putere a lui ' + b + '.' };
  };
  G.egPowSteps = function (R, lvl) {
    var n = R.int(12, 20), p = R.int(2, 3), q = R.int(2, 3), e = n - 2 * p - 3 * q; if (e < 1 || e > 6) return G.egPowSteps(R, lvl);
    return orderQ('Pune în ordine calculul.', ['{' + pw(2, n) + '/4^' + p + ' · 8^' + q + '}', '= {' + pw(2, n) + '/(2^2)^' + p + ' · (2^3)^' + q + '}', '= {' + pw(2, n) + '/2^' + 2 * p + ' · 2^' + 3 * q + '}', '= {' + pw(2, n) + '/' + pw(2, 2 * p + 3 * q) + '}', '= ' + pw(2, e) + ' = ' + Math.pow(2, e)], 'Scriem 4 și 8 ca puteri ale lui 2, înmulțim exponenții, îi adunăm la numitor, apoi scădem.', 'Primul pas este baza comună, 2.');
  };
  G.egTen = function (R, lvl) {
    var a = R.int(2, 4), b = R.int(1, 3), k = R.bool(), z = R.pick([[2, 5], [4, 25]]), n = R.int(2, 4), v = Math.pow(z[0] * z[1], n);
    if (lvl === 0 || k) return { t: 'num', q: 'Calculează cât mai ușor.', eq: pw(z[0], n) + ' · ' + pw(z[1], n), a: F(v), form: 'int', why: 'Exponenții sunt egali, deci înmulțim bazele: (' + z[0] + ' · ' + z[1] + ')^' + n + ' = ' + z[0] * z[1] + '^' + n + ' = ' + v + '.', hint: 'a^n · b^n = (a · b)^n' };
    var c = R.pick([2, 3, 5]), w = Math.pow(c, a + b - a); return { t: 'num', q: 'Calculează.', eq: '{' + pw(2 * c, a) + ' · ' + pw(2, -a) + '/' + pw(c, -b) + '}', a: F(Math.pow(c, a + b)), form: 'int', why: pw(2 * c, a) + ' = 2^' + a + ' · ' + c + '^' + a + '. Factorii 2^' + a + ' și ' + pw(2, -a) + ' dau 1, iar ' + c + '^' + a + ' : ' + pw(c, -b) + ' = ' + pw(c, a + b) + ' = ' + Math.pow(c, a + b) + '.', hint: 'Desfă ' + 2 * c + ' în factori primi.' };
  };
  G.powRad9 = function (R, lvl) {
    var a = R.pick([2, 3]), b = R.pick([5, 7, 10]), m = R.int(1, 3) * 2, n = R.int(1, 2) * 2, v = F(Math.pow(a, m / 2), Math.pow(b, n / 2)); if (v.d === 1) return G.powRad9(R, lvl);
    return { t: 'num', q: 'Calculează.', eq: '√[{' + a + '^' + m + '/' + b + '^' + n + '}]', a: v, form: 'frac', why: 'La radical, exponentul par se împarte la 2: √[' + a + '^' + m + '] = ' + (m === 2 ? a : a + '^' + m / 2) + ' și √[' + b + '^' + n + '] = ' + (n === 2 ? b : b + '^' + n / 2) + '. Rezultatul este ' + fs(v) + '.', hint: 'a^6 = (a^3)^2' };
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);
