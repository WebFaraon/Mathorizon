/* ============================================================
   Parcurs: generatoare pentru clasa a 8-a, capitolul 1, temele 4 - 6: puteri cu exponent întreg, rădăcina pătrată, operații cu radicali.
   Continuarea lui gens8.js. „3√5” înseamnă 3 · √5.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens8.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, X = PG.h8, F = PM.F, fs = PM.fmtF, fd = PM.fmtDec;
  var fr = H.fr, I = H.I, some = H.some, swipe = H.swipe, st = H.st, orderQ = H.orderQ, nonSq = H.nonSq, cmp3 = H.cmp3, op = X.op, vf = PM.val;
  function rd(c, r) { return (c === 1 ? '' : I(c)) + '√' + r; }
  function pw(b, e) { return b + (e >= 0 && e < 10 ? '^' + e : '^{' + I(e) + '}'); }

  /* ================= 4.1 Exponent negativ ================= */
  var SAME = [
    ['{1/16}', ['2^{−4}', '4^{−2}', '16^{−1}', '({1/2})^4', '({1/4})^2', '(−2)^{−4}'], ['−16', '2^4', '{1/8}', '−2^4', '2^{−3}', '4^{−4}', '(−4)^2', '8^{−2}']],
    ['{1/9}', ['3^{−2}', '9^{−1}', '({1/3})^2', '0,(1)', '(−3)^{−2}', '{3/27}'], ['−9', '3^2', '3^{−3}', '−3^2', '9^{−2}', '−6', '({1/3})^{−2}', '9^0']],
    ['{1/64}', ['2^{−6}', '4^{−3}', '8^{−2}', '64^{−1}', '({1/4})^3', '({1/8})^2'], ['−64', '2^6', '8^{−3}', '4^{−2}', '−8^2', '6^{−2}', '({1/2})^{−6}', '−4^3']],
    ['9', ['({1/3})^{−2}', '({1/9})^{−1}', '(−3)^2', '3^2', '81 : 3^2', '3^5 : 3^3'], ['3^{−2}', '−3^2', '9^{−1}', '({1/3})^2', '3^3', '9^0', '6^2']],
    ['0,01', ['10^{−2}', '100^{−1}', '0,1^2', '({1/10})^2', '{1/100}', '(−10)^{−2}'], ['10^2', '−100', '10^{−1}', '−10^2', '0,1^{−2}', '2^{−10}', '100^0', '10^{−3}']]
  ];
  G.negPop = function (R, lvl) {
    var z = R.pick(lvl === 0 ? SAME.slice(0, 2) : SAME), a = R.shuffle(z[1]), b = R.shuffle(z[2]);
    return X.pop(R, 'Sparge baloanele cu numere egale cu ' + z[0] + '.', { k: 'eq', v: z[0] }, function (i) { return a[i % a.length]; }, function (i) { return b[i % b.length]; }, 'Exponentul negativ întoarce baza: 3^{−2} = {1/3^2} = {1/9}. Rezultatul nu devine negativ.', 'Scrie fiecare putere fără exponent negativ.');
  };
  G.negFrac = function (R, lvl) {
    var a, b, n = R.int(1, tier(lvl, 2, 2, 3)), s = lvl > 0 && R.bool(0.4) ? -1 : 1; do { a = R.int(1, tier(lvl, 4, 5, 5)); b = R.int(2, tier(lvl, 5, 7, 6)); } while (PM.gcd(a, b) !== 1); var v = F((s < 0 && n % 2 ? -1 : 1) * Math.pow(b, n), Math.pow(a, n)), t = (s < 0 ? '−' : '') + fr(a, b), u = (s < 0 ? '−' : '') + (a === 1 ? b : fr(b, a)); if (s < 0 || a > 1) u = '(' + u + ')';
    return { t: 'num', q: 'Calculează.', eq: '(' + t + ')^{−' + n + '}', a: v, form: v.d === 1 ? 'int' : 'frac', why: 'Întoarcem fracția și exponentul devine pozitiv: (' + t + ')^{−' + n + '} = ' + u + '^' + n + ' = ' + fs(v) + '.', hint: 'Schimbă numărătorul cu numitorul.' };
  };
  G.negSum = function (R, lvl) {
    var a = R.pick([2, 3, 4, 5]), b, m = lvl === 0 ? 1 : R.int(1, 2), n = R.int(1, tier(lvl, 1, 1, 2)), inv = lvl === 2 && R.bool(), s; do { b = R.pick([2, 3, 4, 6, 10]); } while (b === a); s = PM.add(F(1, Math.pow(a, m)), F(1, Math.pow(b, n))); var v = inv ? F(s.d, s.n) : s, e = a + '^{−' + m + '} + ' + b + '^{−' + n + '}';
    return { t: 'num', q: 'Calculează.', eq: inv ? '(' + e + ')^{−1}' : e, a: v, form: v.d === 1 ? 'int' : 'frac', why: a + '^{−' + m + '} = ' + fr(1, Math.pow(a, m)) + ' și ' + b + '^{−' + n + '} = ' + fr(1, Math.pow(b, n)) + '. Suma este ' + fs(s) + '.' + (inv ? ' La puterea −1 întoarcem fracția: ' + fs(v) + '.' : ''), hint: 'Transformă fiecare putere în fracție, apoi adu la același numitor.' };
  };

  /* ================= 4.2 Reguli, cu litere ================= */
  function let1(R, lvl) {
    var m, n, z = R.int(0, 2), e; do { m = R.int(-5, 6); n = R.int(-4, 5); e = z === 0 ? m + n : z === 1 ? m - n : m * n; } while (!m || !n || !e || Math.abs(e) > 5 || m === 1 || n === 1 || (lvl === 0 ? m < 0 && n < 0 : m > 0 && n > 0));
    return { z: z, m: m, n: n, e: e, t: z === 0 ? pw('a', m) + ' · ' + pw('a', n) : z === 1 ? pw('a', m) + ' : ' + pw('a', n) : '(' + pw('a', m) + ')^{' + I(n) + '}' };
  }
  function pwe(e) { return e === 1 ? 'a' : pw('a', e); }
  var RUL = 'La înmulțire exponenții se adună, la împărțire se scad, iar la puterea unei puteri se înmulțesc.';
  G.letPow = function (R, lvl) {
    if (lvl === 2 && R.bool(0.6)) {
      var p, q, r, s, x, y; do { p = R.int(-3, 4); q = R.int(-3, 4); r = R.int(-3, 3); s = R.int(-3, 3); x = p - r; y = q - s; } while (!p || !q || !r || !s || !x || !y || p === 1 || q === 1 || r === 1 || s === 1 || Math.abs(x) > 4 || Math.abs(y) > 4 || Math.abs(x) === 1 || Math.abs(y) === 1); var two = function (u, w) { return pw('a', u) + ' · ' + pw('b', w); }, bad = [two(p + r, q + s), two(-x, y), two(x, -y), two(x + 1, y)].filter(function (t) { return !/\^[01] |\^[01]$/.test(t); });
      return mcS(R, 'Simplifică expresia. Literele sunt numere nenule.', two(x, y), bad, { kind: 'lawmc', eq: '{' + two(p, q) + '/' + two(r, s) + '}', why: 'Lucrăm separat cu fiecare literă. La a exponentul este ' + I(p) + ' − ' + H.P(r) + ' = ' + I(x) + ', iar la b este ' + I(q) + ' − ' + H.P(s) + ' = ' + I(y) + '.', hint: 'La împărțire exponenții se scad.' });
    }
    var z = let1(R, lvl), W = [z.m + z.n, z.m - z.n, z.m * z.n, -z.e, z.e + 1, z.e - 2].filter(function (e, i, L) { return e !== z.e && e !== 0 && Math.abs(e) < 13 && L.indexOf(e) === i; }).map(pwe);
    return mcS(R, 'Scrie ca o singură putere a lui a. Litera a este un număr nenul.', pwe(z.e), W, { kind: 'lawmc', eq: z.t, why: RUL + ' Aici ' + I(z.m) + (z.z === 0 ? ' + ' : z.z === 1 ? ' − ' : ' · ') + H.P(z.n) + ' = ' + I(z.e) + '.', hint: 'Ce facem cu exponenții la această operație?' });
  };
  G.letSwipe = function (R, lvl) {
    var m = R.int(2, 5), n = R.int(2, 4), k = R.int(2, 4); if (m === n) m++;
    var T = [pw('a', m) + ' · ' + pw('a', n) + ' = ' + pw('a', m + n), '(' + pw('a', k) + ')^3 = ' + pw('a', 3 * k), 'a^{−1} · a = 1', pw('a', m + k) + ' : ' + pw('a', m) + ' = ' + pw('a', k), 'a^2 : a^{−' + n + '} = ' + pw('a', 2 + n), '(a · b)^' + n + ' = a^' + n + ' · b^' + n, '(' + k + 'a)^2 = ' + k * k + 'a^2', '(−a)^2 = a^2', 'a^{−2} = {1/a^2}'];
    var W = [pw('a', m) + ' · ' + pw('a', n) + ' = ' + pw('a', m * n), '(' + pw('a', k) + ')^3 = ' + pw('a', 3 + k), 'a^{−2} = −a^2', pw('a', 6) + ' : a^2 = a^3', '(a + b)^2 = a^2 + b^2', '(' + k + 'a)^2 = ' + k + 'a^2', 'a^2 + a^2 = a^4', '(−a)^3 = a^3', pw('a', n) + ' · ' + pw('b', n) + ' = (a · b)^{' + 2 * n + '}'], f = function (t) { return { t: t, law: true }; };
    return swipe(R, 'Este egalitatea adevărată pentru orice numere nenule?', T.map(f), W.map(f), RUL + ' Puterea se împarte la fiecare factor al unui produs, dar nu la termenii unei sume.', 'Încearcă cu a = 2 și b = 1.');
  };
  G.letMatch = function (R, lvl) {
    var L = some(R, function () { return let1(R, lvl); }, 4, function (z) { return z.e; });
    return { t: 'match', kind: 'law', q: 'Unește expresiile egale. Litera a este un număr nenul.', pairs: L.map(function (z) { return [z.t, pwe(z.e)]; }), why: RUL, hint: 'Calculează doar exponenții.' };
  };

  /* ================= 4.3 Notația științifică ================= */
  G.sciPop = function (R, lvl) {
    var e = function () { var x; do { x = R.int(-7, 9); } while (x === 0 || x === 1); return '10^{' + I(x) + '}'; }, dec = function (lo, hi) { var x; do { x = R.int(lo, hi); } while (x % 10 === 0); return fd(F(x, 10)); };
    return X.pop(R, 'Sparge baloanele care arată corect o scriere **științifică**.', { k: 'sci' }, function () { return (R.bool(0.35) ? R.int(1, 9) : dec(11, 99)) + ' · ' + e(); }, function () { var z = R.int(0, 2); return (z === 0 ? R.int(10, 95) : z === 1 ? dec(1, 9) : dec(101, 480)) + ' · ' + e(); }, 'Scrierea științifică este a · 10^n, unde 1 ≤ a < 10. De exemplu, 12 · 10^3 se scrie 1,2 · 10^4.', 'Uită-te doar la numărul din fața lui 10.');
  };
  G.sciWord = function (R, lvl) {
    var used = {}; return X.word(R, lvl, 'Așază numerele în ordine și află cuvântul.', function () { var e; do { e = R.int(tier(lvl, 2, -4, -5), 7); } while (e === 0 || e === 1); var c = R.int(11, 99); if (c % 10 === 0) c++; var v = c / 10 * Math.pow(10, e), k = Math.round(Math.log(v) / Math.LN10 * 12); if (used[k]) return { t: '', v: NaN }; used[k] = 1; return { t: fd(F(c, 10)) + ' · ' + (e >= 2 && e < 10 ? '10^' + e : '10^{' + I(e) + '}'), v: v }; }, 0, 'Comparăm întâi exponenții lui 10. La exponenți egali comparăm numerele din față.', 'Cel mai mic exponent dă cel mai mic număr.');
  };

  /* ================= 4.4 Calcule ================= */
  G.negMag = function (R, lvl) {
    var b = R.pick([2, 3, 10]), o = X.magic(R, lvl, R.int(-3, 3), F(1), b); o.q = 'Completează pătratul magic. Unii exponenți sunt negativi.'; o.why = 'La înmulțire exponenții se adună. Pe fiecare linie suma lor este ' + I(o.S.n) + ', deci în mijloc este ' + b + '^{' + I(o.v[4].n) + '}.'; o.hint = 'Lucrează doar cu exponenții.'; return o;
  };

  /* ================= 5.1 Rădăcina pătrată ================= */
  G.rootChain = function (R, lvl) {
    var a, k, c, m, g = 0; do { a = R.int(2, tier(lvl, 7, 10, 13)); k = R.int(2, 5); m = R.int(3, tier(lvl, 8, 10, 12)); c = m * m - a * k; } while ((c === 0 || Math.abs(c) > tier(lvl, 20, 40, 60)) && g++ < 900);
    var ops = [op('√'), op('·', F(k)), op(c < 0 ? '−' : '+', F(Math.abs(c))), op('√')], n = R.int(1, 9), back = lvl > 0 && R.bool(); if (lvl === 2) ops.push(op('−', F(n)));
    if (back) { ops = ops.slice(0, 3); var ob = X.chain('M-am gândit la un număr. Vezi ce am făcut cu el și află numărul.', F(a * a), ops, [0, 1, 2], { hint: 'Mergi înapoi, cu operațiile inverse.' }); ob.why = 'Mergem înapoi: ' + m * m + (c < 0 ? ' + ' : ' − ') + Math.abs(c) + ' = ' + a * k + ', apoi ' + a * k + ' : ' + k + ' = ' + a + '. Numărul cu rădăcina ' + a + ' este ' + a + '^2 = ' + a * a + '.'; return ob; }
    var o = X.chain('Completează lanțul, pas cu pas.', F(a * a), ops, ops.map(function (_, i) { return i + 1; }), { hint: '√x este numărul nenegativ al cărui pătrat este x.' });
    o.why = '√' + a * a + ' = ' + a + ', apoi ' + a + ' · ' + k + ' = ' + a * k + ' și ' + a * k + (c < 0 ? ' − ' : ' + ') + Math.abs(c) + ' = ' + m * m + '. La sfârșit √' + m * m + ' = ' + m + '.'; return o;
  };
  G.rootPop = function (R, lvl) {
    return X.pop(R, 'Sparge baloanele cu valoare **număr natural**.', { k: 'nat' }, function () { var a = R.int(2, 12), z = R.int(0, 3), k = R.int(2, 4); return z === 0 ? '√' + a * a : z === 1 ? '√[' + a + '^2]' : z === 2 ? '√[{' + a * a * k + '/' + k + '}]' : lvl ? '√[(−' + a + ')^2]' : '√' + a * a; }, function () { var a = R.int(2, 9), z = R.int(0, 3), k = R.int(2, 7); if (a % k === 0) k = a + 1; return z < 2 ? '√' + nonSq(R, 2, 150) : z === 2 ? '√[{' + a * a + '/' + k * k + '}]' : '√[' + fd(F(a * a + (a % 10 ? 0 : 1), 100)) + ']'; }, 'Căutăm pătratele perfecte: 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. O fracție se simplifică întâi.', 'Este numărul de sub radical un pătrat perfect?');
  };

  /* ================= 5.2 Estimare ================= */
  G.babStep = function (R, lvl) {
    var a = R.pick(lvl === 0 ? [2, 5, 10] : [2, 4, 5, 10]), b = R.int(1, a === 2 ? 2 : 3), n = a * a + b, x = F(b, 2 * a), v = PM.add(F(a), x);
    return { t: 'num', q: 'O aproximare rapidă este √[a^2 + b] ≈ a + {b/2a}. Folosește-o pentru √' + n + ' = √[' + a + '^2 + ' + b + ']. Scrie un număr zecimal.', eq2: a + ' + ' + fr(b, 2 * a), a: v, form: v.d === 1 ? 'int' : 'dec', why: 'Aici a = ' + a + ' și b = ' + b + '. Obținem ' + a + ' + ' + fr(b, 2 * a) + ' = ' + fd(v) + '. Verificare: ' + fd(v) + '^2 = ' + fd(PM.mul(v, v)) + ', foarte aproape de ' + n + '.', hint: 'Pune în formulă a = ' + a + ' și b = ' + b + '.' };
  };
  G.rootWord = function (R, lvl) {
    return X.word(R, lvl, 'Așază numerele în ordine și află cuvântul.', function () { var z = R.int(0, 3), v; if (z < 2) { v = nonSq(R, 2, tier(lvl, 60, 90, 120)); return { t: '√' + v, v: Math.sqrt(v) }; } if (z === 2) { v = R.int(1, 10); return { t: String(v), v: v }; } v = R.int(11, 99); if (v % 10 === 0) v++; return { t: fd(F(v, 10)), v: v / 10 }; }, tier(lvl, 0.2, 0.1, 0.07), 'Comparăm pătratele. De exemplu, 5 = √25 și 5,5 = √30,25, deci √28 este între ele.', 'Ridică la pătrat numerele fără radical.');
  };

  /* ================= 5.3 Proprietăți ================= */
  function sqd(R, lvl) { var u, v; do { u = R.int(lvl === 0 ? 2 : 3, 9); v = R.int(u + 2, tier(lvl, 10, 12, 14)); } while ((v - u) % 2 || (u * u + v * v) / 2 > 110); return { u: u, v: v, a: (u * u + v * v) / 2, b: (v * v - u * u) / 2 }; }
  G.sqDiff = function (R, lvl) {
    var z = sqd(R, lvl); return { t: 'num', q: 'Calculează cu formula a^2 − b^2 = (a − b) · (a + b).', eq: '√[' + z.a + '^2 − ' + z.b + '^2]', a: F(z.u * z.v), form: 'int', why: 'Sub radical avem (' + z.a + ' − ' + z.b + ') · (' + z.a + ' + ' + z.b + ') = ' + z.u * z.u + ' · ' + z.v * z.v + '. Rădăcina este ' + z.u + ' · ' + z.v + ' = ' + z.u * z.v + '.', hint: 'Nu ridica la pătrat. Desfă în produs.' };
  };
  G.sqDiffSteps = function (R, lvl) {
    var z = sqd(R, lvl); return orderQ('Pune în ordine calculul.', ['√[' + z.a + '^2 − ' + z.b + '^2]', '= √[(' + z.a + ' − ' + z.b + ') · (' + z.a + ' + ' + z.b + ')]', '= √[' + z.u * z.u + ' · ' + z.v * z.v + ']', '= ' + z.u + ' · ' + z.v, '= ' + z.u * z.v], 'Desfacem diferența de pătrate, apoi luăm rădăcina fiecărui factor.', 'Formula este al doilea pas.');
  };

  /* ================= 5.4 Când are sens radicalul ================= */
  function lin(R, lvl, whole) { var a, b, g = 0; do { a = tier(lvl, 1, R.int(1, 4), R.int(-4, 4)); b = R.int(-12, 12); } while ((!a || !b || (whole && b % a) || Math.abs(b / a) > 5.5) && g++ < 900); var r = F(-b, a); return { a: a, b: b, r: r, t: a < 0 && b > 0 ? b + ' − ' + (a === -1 ? '' : -a) + 'x' : H.axb(a, b) }; }
  var SENSE = 'Un radical are sens doar dacă numărul de sub el este mai mare sau egal cu 0.';
  G.senseMc = function (R, lvl) {
    var z = lin(R, lvl, lvl === 0), r = fs(z.r), o = fs(PM.neg(z.r)), ge = z.a > 0;
    return mcS(R, 'Pentru ce valori ale lui x are sens √[' + z.t + ']?', 'x ' + (ge ? '≥ ' : '≤ ') + r, ['x ' + (ge ? '≤ ' : '≥ ') + r, 'x ' + (ge ? '> ' : '< ') + r, 'x ' + (ge ? '≥ ' : '≤ ') + o], { kind: 'sense', of: z.t, why: SENSE + ' Punem condiția ' + z.t + ' ≥ 0 și obținem x ' + (ge ? '≥ ' : '≤ ') + r + '.' + (ge ? '' : ' Semnul s-a schimbat, pentru că am împărțit la un număr negativ.'), hint: 'Rezolvă ' + z.t + ' ≥ 0.' });
  };
  G.senseSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 24; i++) { var z = lin(R, Math.max(1, lvl)), x = R.int(-6, 9); (z.a * x + z.b >= 0 ? T : W).push({ t: 'Pentru x = ' + I(x) + ', √[' + z.t + '] are sens' }); }
    if (T.length < 4 || W.length < 4) return G.senseSwipe(R, lvl);
    return swipe(R, 'Adevărat sau fals?', T, W, SENSE + ' Radicalul din 0 are sens și este 0.', 'Pune valoarea lui x sub radical.');
  };
  G.sensePop = function (R, lvl) {
    return X.pop(R, 'Sparge baloanele cu radicali care **au sens**.', { k: 'sense' }, function () { var a = R.int(2, 9), b = R.int(1, a), z = R.int(0, 3); return z === 0 ? '√[(−' + a + ')^2]' : z === 1 ? '√[' + a + ' − ' + b + ']' : z === 2 ? '−√' + a : lvl ? '√[' + a + ' − √' + R.int(2, a * a - 1) + ']' : '√0'; }, function () { var a = R.int(2, 9), z = R.int(0, 3); return z === 0 ? '√[−' + a + ']' : z === 1 ? '√[' + a + ' − ' + (a + R.int(1, 9)) + ']' : z === 2 ? '√[−' + a + '^2]' : lvl ? '√[' + Math.min(a, 5) + ' − √' + (Math.min(a, 5) * Math.min(a, 5) + R.int(1, 9)) + ']' : '√[−' + a + ' + 1]'; }, SENSE + ' Atenție: −√4 are sens, pentru că minusul este în fața radicalului.', 'Află semnul numărului de sub radical.');
  };
  G.senseDraw = function (R, lvl) {
    var z = lin(R, lvl, true), r = z.r.n, ge = z.a > 0, a = ge ? r : null, b = ge ? null : r;
    return { t: 'interval', q: 'Arată pe axă valorile lui x pentru care √[' + z.t + '] are sens.', min: -6, max: 6, a: a, b: b, ca: ge, cb: !ge, cond: z.t + ' ≥ 0', ans: H.cond(a, b, ge, !ge), why: SENSE + ' Din ' + z.t + ' ≥ 0 obținem ' + H.cond(a, b, ge, !ge) + '. Capătul este inclus.', hint: 'Pentru ce x este ' + z.t + ' egal cu 0?' };
  };
  G.senseInts = function (R, lvl) {
    var a = R.int(1, tier(lvl, 1, 3, 5)), c = R.int(3, tier(lvl, 9, 20, 30)), n = Math.floor(c / a) + 1, t = c + ' − ' + (a === 1 ? '' : a) + 'x';
    return { t: 'num', kind: 'nats', cond: t + ' ≥ 0', q: 'Pentru câte numere naturale x are sens √[' + t + ']?', a: F(n), form: 'int', why: SENSE + ' Din ' + t + ' ≥ 0 rezultă x ≤ ' + fs(F(c, a)) + '. Numerele naturale potrivite sunt de la 0 la ' + (n - 1) + ', adică ' + PM.pl(n, 'număr', 'numere') + '.', hint: 'Nu uita de x = 0.' };
  };

  /* ================= 6.1 - 6.2 Factori și comparare ================= */
  G.coefWord = function (R, lvl) {
    return X.word(R, lvl, 'Așază numerele în ordine și află cuvântul.', function () { var c = R.int(2, tier(lvl, 4, 5, 6)), r = R.pick([2, 3, 5, 6, 7]), z = R.int(0, 4), s = lvl === 2 && R.bool(0.3) ? -1 : 1, x = z === 0 ? { t: String(c + 2), v: c + 2 } : z === 1 ? { t: '√' + (c * c * r + 1), v: Math.sqrt(c * c * r + 1) } : { t: rd(c, r), v: c * Math.sqrt(r) }; return s < 0 ? { t: '−' + x.t, v: -x.v } : x; }, 0.12, 'Introducem factorii sub radical și comparăm numerele de sub radicali: 3√2 = √18 și 2√5 = √20, deci 3√2 < 2√5.', 'Scrie fiecare număr ca un singur radical.');
  };
  G.cmpFracCoef = function (R, lvl) {
    var c, d, e, f, a, b, x, y, eqv = R.bool(0.4); do { if (eqv) { c = R.int(2, 7); d = R.int(2, 7); a = d; b = c; e = c; f = d; } else { c = R.int(2, 6); d = R.int(2, 6); a = R.int(1, 7); b = R.int(2, 6); e = R.int(1, 7); f = R.int(2, 6); } x = F(c * c * a, b); y = F(d * d * e, f); } while (c === d || PM.gcd(a, b) !== 1 || PM.gcd(e, f) !== 1 || (!eqv && PM.eq(x, y)));
    var A = c + '√[' + fr(a, b) + ']', B = d + '√[' + fr(e, f) + ']', w = function (k, n, m2, z) { return k + '^2 · ' + fr(n, m2) + ' = ' + fs(z); };
    return cmp3('Ce semn punem?', A + '  ▢  ' + B, PM.cmp(x, y), 'Introducem factorii sub radical. În stânga obținem ' + w(c, a, b, x) + ', iar în dreapta ' + w(d, e, f, y) + '. Comparăm ' + fs(x) + ' cu ' + fs(y) + '.', 'Ridică la pătrat ce este în fața radicalului și înmulțește cu fracția.');
  };

  /* ================= 6.3 Operații ================= */
  G.radScale = function (R, lvl) {
    var r = R.pick([2, 3, 5]), a = R.int(2, 5), b = R.int(1, 5), s = a + b, c, d, ex = [], g = 0; do { c = R.int(1, s - 1); d = s - c; } while (c === d && s > 2 && g++ < 50 || c === s); if (c === d) { a++; s++; c = 1; d = s - 1; }
    for (var i = 1; i < 60 && ex.length < tier(lvl, 2, 2, 3); i++) { var x = R.int(1, 9); if (x !== c && x !== d && x !== s && ex.indexOf(x) < 0) ex.push(x); }
    var used = {}, sm = function (k) { var t = k > 1 && (lvl > 0 && R.bool(0.6)) ? '√' + k * k * r : rd(k, r); used[t] = 1; return { t: t, v: k * Math.sqrt(r) }; }, big = function (k) { return { t: k > 1 ? '√' + k * k * r : '√' + r, v: k * Math.sqrt(r) }; }, T = [sm(c), sm(d)].concat(ex.map(sm));
    return X.scale('Echilibrează balanța. Scoate factorii de sub radical.', [big(a), big(b)], T, T[0].t + ' + ' + T[1].t, 'În stânga sunt ' + rd(a, r) + ' + ' + rd(b, r) + ' = ' + rd(s, r) + '. În dreapta punem ' + rd(c, r) + ' + ' + rd(d, r) + ' = ' + rd(s, r) + '.', 'Scrie toate greutățile sub forma a√' + r + '.');
  };

  /* ================= 6.4 Factor comun, rapoarte, probleme ================= */
  G.comFactor = function (R, lvl) {
    var p = R.pick([2, 3, 5, 7]), r, s = R.pick([' + ', ' − ']), own = lvl > 0 && R.bool(), e, a, W; do { r = R.pick([3, 5, 7, 11, 13]); } while (r === p);
    if (own) { r = R.pick([3, 5, 7, 11, 13]); e = '√' + r + s + r; if (s === ' − ') e = r + ' − √' + r; a = '√' + r + ' · (' + (s === ' − ' ? '√' + r + ' − 1' : '1 + √' + r) + ')'; W = ['√' + r + ' · (' + r + s + '1)', r + ' · (√' + r + s + '1)', '√' + r + ' · √' + r]; }
    else { e = '√' + p * r + s + '√' + r; a = '√' + r + ' · (√' + p + s + '1)'; W = ['√' + r + ' · (√' + p + s + '√' + r + ')', r + ' · (√' + p + s + '1)', '√' + r + ' · √' + p]; }
    return mcS(R, 'Dăm factor comun. Cu cât este egal ' + e + '?', a, W, { kind: 'eqv', val: e, why: (own ? r + ' = √' + r + ' · √' + r : '√' + p * r + ' = √' + r + ' · √' + p) + ', deci √' + r + ' apare în ambii termeni. Obținem ' + a + '.', hint: 'Scrie primul termen ca produs de radicali.' });
  };
  G.ratioSimp = function (R, lvl) {
    var r = R.pick([2, 3, 5, 6, 7]), p, a = lvl === 2 ? R.int(2, 4) : 1, b = lvl === 0 ? 1 : R.int(1, 5), s = R.pick([' + ', ' − ']); do { p = R.pick([2, 3, 5, 7, 11]); } while (p === r || r % p === 0); var e = '{' + rd(a, p * r) + s + rd(b, r) + '/√' + r + '}', x = rd(a, p);
    return mcS(R, 'Simplifică raportul ' + e + '.', x + s + b, [rd(a, p * r) + s + b, x + s + '√' + r, x + (s === ' + ' ? ' − ' : ' + ') + b, String(p + b)], { kind: 'eqv', val: e, why: 'Împărțim fiecare termen la √' + r + ': ' + rd(a, p * r) + ' : √' + r + ' = ' + x + ' și ' + rd(b, r) + ' : √' + r + ' = ' + b + '.', hint: 'Dă factor comun √' + r + ' la numărător.' });
  };
  G.icicle = function (R, lvl) {
    var t = R.int(1, tier(lvl, 3, 4, 6)), h = 5 * t * t, bk = lvl > 0 && R.bool(), o = R.pick(['Un țurțure', 'O castană', 'O minge']);
    if (bk) return { t: 'num', q: o + ' cade timp de ' + PM.pl(t, 'secundă', 'secunde') + '. Timpul este √[{h/5}], unde h este înălțimea în metri. De la ce înălțime a căzut?', eq2: '5 · ' + t + '^2', a: F(h), form: 'int', unit: 'm', why: 'Ridicăm la pătrat: ' + '{h/5} este ' + t + '^2 = ' + t * t + ', deci h este 5 · ' + t * t + ' = ' + h + ' m.', hint: 'Ce număr are rădăcina pătrată ' + t + '?' };
    return { t: 'num', q: o + ' cade de la ' + PM.pl(h, 'metru', 'metri') + '. Timpul de cădere, în secunde, este √[{h/5}], unde h este înălțimea în metri. În câte secunde ajunge jos?', eq2: '√[{' + h + '/5}]', a: F(t), form: 'int', unit: 's', why: '√[{' + h + '/5}] = √' + t * t + ' = ' + t + ' secunde.', hint: 'Împarte înălțimea la 5, apoi extrage radicalul.' };
  };
  G.lichen = function (R, lvl) {
    var k = R.int(1, tier(lvl, 4, 6, 9)), T = 12 + k * k, bk = lvl > 0 && R.bool(), i = 'După topirea unui ghețar, pe pietre cresc licheni în formă de cerc. Diametrul lor, în milimetri, este d = 7 · √[t − 12], unde t este numărul de ani trecuți. ';
    if (bk) return { t: 'num', q: i + 'Un lichen are diametrul de ' + 7 * k + ' mm. Câți ani au trecut?', eq2: '(' + 7 * k + ' : 7)^2 + 12', a: F(T), form: 'int', why: 'Radicalul este ' + 7 * k + ' : 7 = ' + k + ', deci t − 12 este ' + k + '^2 = ' + k * k + '. Atunci t este ' + k * k + ' + 12 = ' + T + '.', hint: 'Împarte diametrul la 7, apoi ridică la pătrat.' };
    return { t: 'num', q: i + 'Ce diametru au după ' + PM.pl(T, 'an', 'ani') + '?', eq2: '7 · √[' + T + ' − 12]', a: F(7 * k), form: 'int', unit: 'mm', why: '7 · √[' + T + ' − 12] = 7 · √' + k * k + ' = 7 · ' + k + ' = ' + 7 * k + ' mm.', hint: 'Calculează întâi ce este sub radical.' };
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);
