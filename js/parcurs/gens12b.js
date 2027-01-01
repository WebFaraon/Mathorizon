/* ============================================================
   Parcurs: generatoare pentru clasa a 12-a, capitolul 1, temele 5 - 8: funcții de kx + b, condiții inițiale și mișcare, schimbarea de variabilă, integrarea prin părți.
   Ajutoarele sunt în PG.h12 (gens12a.js), jocurile noi în games12.js.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens12a.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, Z = PG.h10, F = PM.F, pl = PM.pl;
  var some = H.some, orderQ = H.orderQ, I = H.I, swipe = H.swipe, num = Z.num, fill = Z.fill;
  var h = PG.h12, T = h.T, px = h.px, mono = h.mono, join = h.join, sc = h.sc, pt = h.pt, pD = h.pD, pI = h.pI, pv = h.pv, int = h.int, C = h.C, der = h.der, nz = h.nz, rp = h.rp, TB = h.TB, iSwipe = h.iSwipe, bingo = h.bingo;
  var mcI = function (R, z, why, hint, q) { return mcS(R, (q || 'Calculează integrala.') + (z.pos ? ' Aici x > 0.' : ''), C(z.F), z.wF.map(C), { kind: 'wint', eq: int(z.f), pos: z.pos, why: why, hint: hint }); };
  var diff = function (L) { return L.filter(function (x, i) { return L.indexOf(x) === i; }); };
  var steps = function (z, q, L, why, hint) { return Object.assign(orderQ(q + ' Pune pașii în ordine.', diff(L), why, hint), { kind: 'wsteps', of: z.f, pos: z.pos, phi: z.phi }); };

  /* ================= 5.1 Funcții de kx + b ================= */
  var la = h.la = function (k, b) { if (k < 0 && b > 0) return b + ' − ' + (k === -1 ? '' : -k) + 'x'; return (k === 1 ? '' : k === -1 ? '−' : I(k)) + 'x' + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : ''); };
  /* {c/den}, redus; 1 rămâne fără fracție */
  var linz = h.linz = function (R, lvl, ks) {
    var k = tier(lvl, R.int(2, 6), R.int(2, 9), R.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6, 7])), b = lvl ? (k < 0 ? R.int(1, 9) : nz(R, -7, 9)) : 0, a = la(k, b), A = b || k < 0 ? '(' + a + ')' : a, t = R.pick(ks || ['sin', 'cos', 'exp', 'tg', 'ctg'].slice(0, tier(lvl, 3, 4, 5))), i = F(1, k);
    var o = { sin: ['cos ' + A, 'sin ' + A, 'cos ' + A], cos: ['sin ' + A, '−cos ' + A, 'sin ' + A], exp: ['e^{' + a + '}', 'e^{' + a + '}', 'e^{' + a + '}'], tg: ['{1/cos^2 ' + A + '}', 'tg ' + A, 'ctg ' + A], ctg: ['{1/sin^2 ' + A + '}', '−ctg ' + A, 'tg ' + A] }[t];
    return { t: t, k: k, b: b, a: a, f: o[0], F0: o[1], F: sc(i, o[1]), wF: diff([o[1], sc(k, o[1]), sc(PM.neg(i), o[1]), sc(i, o[2])]).filter(function (x) { return x !== sc(i, o[1]); }) };
  };
  var LW = 'Când în locul lui x apare kx + b, împărțim rezultatul din tabel la **k**.';
  G.wLin = function (R, lvl) { var z = linz(R, lvl); return mcI(R, z, LW + ' Aici k = ' + I(z.k) + ': ' + TB(z) + '.', 'Derivează ' + z.F0 + '. Ce factor apare în plus?'); };
  G.wLinNum = function (R, lvl) { var z = linz(R, lvl, ['sin', 'cos', 'exp', 'tg']), g = z.F0.replace(/^−/, ''), c = z.F0.charAt(0) === '−' ? F(-1, z.k) : F(1, z.k), m = lvl ? R.int(1, 3) * (R.bool() ? z.k : 1) : 1; c = PM.mul(c, F(m)); return num('Ce coeficient lipsește?', int(sc(m, z.f)) + ' = ▢ · ' + g + ' + C', c, LW + ' Aici k = ' + I(z.k) + ', deci ' + int(sc(m, z.f)) + ' = ' + C(sc(c, g)) + '.', 'Împarte la numărul de lângă x.', { kind: 'wbox' }); };
  G.wLinSwipe = function (R, lvl) { return iSwipe(R, lvl, null, 'La derivarea lui sin 3x apare factorul 3, deci la integrare apare {1/3}: ∫ cos 3x dx = {1/3} sin 3x + C.', 'Derivează rezultatul și numără factorii.', linz); };
  G.wLinMem = function (R, lvl) { var L = some(R, function () { return linz(R, 0); }, lvl ? 6 : 4, function (z) { return z.f; }); return { t: 'memory', kind: 'wpair', q: 'Găsește perechile: integrala și rezultatul ei.', pairs: L.map(function (z) { return [int(z.f), C(z.F)]; }), why: LW, hint: 'Numărul de lângă x trece la numitor.' }; };
  G.wLinFill = function (R, lvl) {
    var z = linz(R, Math.max(lvl, 1), ['sin', 'exp', 'tg']), k = Math.abs(z.k), b = Math.abs(z.b), a = k, c; if (k === b) return G.wLinFill(R, lvl); if (z.k < 0) return G.wLinFill(R, 0);
    c = R.pick([2, 3, 4, 5].filter(function (x) { return x !== k; })); var e = '∫ ' + sc(c * k, z.f) + ' dx = ▢' + (z.t === 'exp' ? '' : ' ') + z.F0.replace(String(a) + 'x', '▢x') + ' + C';
    var o = fill(R, 'Completează egalitatea.', [e], diff([c, k, c * k, b, k + c]), function (S) { return +S[0] === c && +S[1] === k; }, 'Argumentul rămâne ' + z.a + ', iar coeficientul se împarte la ' + k + ': ' + c * k + ' : ' + k + ' = ' + c + '.', 'Argumentul funcției nu se schimbă.'); o.kind = 'wfill'; return o;
  };
  G.wBingoL = function (R, lvl) { var L = some(R, function () { return linz(R, lvl ? 1 : 0, ['sin', 'cos', 'exp', 'tg']); }, 9, function (z) { return z.f; }); return bingo(R, L, LW, 'Cât este k? La el împărțim.'); };

  /* ================= 5.2 Puteri, fracții și radicali cu kx + b ================= */
  var lpz = h.lpz = function (R, lvl, ks) {
    var k = tier(lvl, R.int(2, 5), R.int(2, 7), R.pick([-4, -3, -2, 2, 3, 4, 5, 6])), b = k < 0 ? R.int(1, 9) : nz(R, -7, 9), a = la(k, b), n = R.int(2, tier(lvl, 5, 9, 12)), t = R.pick(ks || ['pow', 'inv', 'rt', 'irt', 'sq'].slice(0, tier(lvl, 2, 4, 5))), N = function (c, x) { c = F(c.n, c.d); var s = c.n < 0 ? '−' : '', u = Math.abs(c.n); return c.d === 1 ? s + (u === 1 ? '' : u) + x : s + '{' + (u === 1 ? '' : u) + x + '/' + c.d + '}'; };
    var pn = function (m) { return '(' + a + ')^' + (m < 10 ? m : '{' + m + '}'); };
    if (t === 'pow') return { t: t, k: k, n: n, a: a, f: pn(n), F: N(F(1, k * (n + 1)), pn(n + 1)), wF: [N(F(1, n + 1), pn(n + 1)), N(F(k * n), pn(n - 1).replace(/\^1$/, '')), N(F(k, n + 1), pn(n + 1)), N(F(1, k * n), pn(n + 1))] };
    if (t === 'inv') return { t: t, k: k, a: a, f: '{1/' + a + '}', F: sc(F(1, k), 'ln |' + a + '|'), wF: ['ln |' + a + '|', sc(k, 'ln |' + a + '|'), '−{1/(' + a + ')^2}', sc(F(-1, k), 'ln |' + a + '|')] };
    if (t === 'rt') return { t: t, k: k, a: a, f: '√[' + a + ']', F: '' + T(F(2, 3 * k)) + (F(2, 3 * k).d === 1 ? '' : '') + '(' + a + ')√[' + a + ']', wF: ['{2/3}(' + a + ')√[' + a + ']', sc(F(k), '{1/2√[' + a + ']}').replace('−−', ''), T(F(2, k)) + '√[' + a + ']'].filter(function (x) { return !/^−?1[(√]/.test(x); }).concat(T(F(3 * k, 2)) + '(' + a + ')√[' + a + ']') };
    if (t === 'irt') return { t: t, k: k, a: a, f: '{1/√[' + a + ']}', F: sc(F(2, k), '√[' + a + ']'), wF: [sc(2, '√[' + a + ']'), sc(F(1, 2 * k), '√[' + a + ']'), sc(F(1, k), 'ln √[' + a + ']')].filter(function (x) { return x !== sc(F(2, k), '√[' + a + ']'); }).concat(sc(F(k), '√[' + a + ']')) };
    return { t: t, k: k, a: a, f: '{1/(' + a + ')^2}', F: sc(F(-1), '{1/' + I(Math.abs(k)) + '(' + a + ')}').replace('−', k < 0 ? '' : '−'), wF: ['{1/' + a + '}', '−{1/' + a + '}', sc(F(1, k), 'ln (' + a + ')^2')] };
  };
  var LP = { pow: 'Exponentul crește cu 1, apoi împărțim la exponentul nou și la k.', inv: 'Ca la {1/x}, apare logaritmul, apoi împărțim la k.', rt: 'Scriem radicalul ca putere cu exponentul {1/2}. După integrare exponentul este {3/2}.', irt: 'Ca la {1/√x}, a cărei integrală este 2√x + C, apoi împărțim la k.', sq: 'Ca la {1/x^2}, a cărei integrală este −{1/x} + C, apoi împărțim la k.' };
  G.wLinPow = function (R, lvl) { var z = lpz(R, lvl); return mcI(R, z, LP[z.t] + ' Aici k = ' + I(z.k) + ': ' + TB(z) + '.', 'Integrează ca și cum ' + z.a + ' ar fi x, apoi împarte la ' + I(z.k) + '.'); };
  G.wLinPowNum = function (R, lvl) {
    var z = lpz(R, lvl, ['pow', 'inv']), a = z.a, e, v; if (z.t === 'pow') { v = Math.abs(z.k) * (z.n + 1); e = int(z.f) + ' = ' + (z.k < 0 ? '−' : '') + '{(' + a + ')^{' + (z.n + 1) + '}/▢} + C'; } else { v = F(1, z.k); e = int(z.f) + ' = ▢ · ln |' + a + '| + C'; }
    return num('Ce număr lipsește?', e, v, LP[z.t] + ' Obținem ' + TB(z) + '.', 'Nu uita să împarți și la ' + I(z.k) + '.', { kind: 'wbox' });
  };
  G.wLinPowSwipe = function (R, lvl) { return iSwipe(R, lvl, null, 'La derivarea lui (2x + 1)^5 apare și factorul 2. De aceea la integrare împărțim la 2.', 'Derivează rezultatul și verifică factorii.', lpz); };
  G.wLinBug = function (R, lvl) {
    var k = R.int(2, 6), b = nz(R, -6, 7), n = R.int(2, 6), a = la(k, b), w = R.int(0, 1), m = n + 1;
    return { t: 'bug', kind: 'wbugi', q: 'Cineva calculează o integrală. Care linie conține prima greșeală?', phi: a, lines: [int('(' + a + ')^' + n), '= {1/' + k + '} ∫ t^' + n + ' dt, cu t = ' + a, '= {1/' + k + '} · {t^' + (w ? n : m) + '/' + (w ? n : n) + '} + C', '= {(' + a + ')^' + (w ? n : m) + '/' + k * n + '} + C'], bad: 2, why: 'La integrare exponentul crește cu 1, apoi împărțim la exponentul nou: ∫ t^' + n + ' dt = {t^' + m + '/' + m + '} + C. Corect: ' + int('(' + a + ')^' + n) + ' = {(' + a + ')^' + m + '/' + k * m + '} + C.', hint: 'Derivează rezultatul fiecărei linii.' };
  };
  G.wLinMatch = function (R, lvl) { var ks = ['pow', 'inv', 'rt', 'irt', 'sq'], L = R.shuffle(ks).slice(0, 4).map(function (t) { return lpz(R, t === 'rt' ? 0 : Math.min(lvl, 1), [t]); }); return { t: 'match', kind: 'wpairF', q: 'Unește integrala cu rezultatul ei.', pairs: L.map(function (z) { return [int(z.f), C(z.F)]; }), why: 'Recunoaștem formula din tabel: putere, {1/x}, √x, {1/√x} sau {1/x^2}. Apoi împărțim la k.', hint: 'Logaritmul apare doar la {1/kx + b}.' }; };

  /* ================= 5.3 f′/f ================= */
  var lgz = h.lgz = function (R, lvl, kk) {
    var a = R.int(1, 9), c = R.int(2, 6), k = kk === undefined ? R.int(0, tier(lvl, 2, 5, 7)) : kk, b = R.int(2, 7);
    return [
      { f: '{2x/x^2 + ' + a + '}', d: 'x^2 + ' + a, n: '2x', c: F(1), p: 1 }, { f: '{x/x^2 + ' + a + '}', d: 'x^2 + ' + a, n: 'x', c: F(1, 2), p: 1 }, { f: '{' + 2 * c + 'x/x^2 + ' + a + '}', d: 'x^2 + ' + a, n: 2 * c + 'x', c: F(c), p: 1 },
      { f: '{e^x/e^x + ' + a + '}', d: 'e^x + ' + a, n: 'e^x', c: F(1), p: 1 }, { f: '{cos x/sin x}', d: 'sin x', n: 'cos x', c: F(1) }, { f: '{sin x/cos x}', d: 'cos x', n: 'sin x', c: F(-1) },
      { f: '{x^2/x^3 + ' + a + '}', d: 'x^3 + ' + a, n: 'x^2', c: F(1, 3) }, { f: '{cos x/' + b + ' + sin x}', d: b + ' + sin x', n: 'cos x', c: F(1), p: 1 }
    ].map(function (z, i) { z.i = i; var L = z.p ? 'ln (' + z.d + ')' : 'ln |' + z.d + '|'; z.L = L; z.F = sc(z.c, L); z.wF = [sc(PM.mul(z.c, F(2)), L), sc(PM.neg(z.c), L), z.p ? 'arctg (' + z.d + ')' : '{1/' + z.d + '}', '{' + z.d + '/' + 2 + '}', sc(PM.mul(z.c, F(1, 3)), L)]; return z; })[k];
  };
  G.wLog = function (R, lvl) { var z = lgz(R, lvl); return mcI(R, z, 'La numărător este derivata numitorului' + (PM.eq(z.c, F(1)) ? '' : ', înmulțită cu ' + T(z.c)) + ': ' + der(z.d) + ' = ' + { 'x^2': '2x', 'e^x': 'e^x', 'sin': 'cos x', 'cos': '−sin x', 'x^3': '3x^2' }[/^(x\^2|e\^x|sin|cos|x\^3)/.exec(z.d.replace(/^\d \+ /, ''))[1]] + '. Deci ' + TB(z) + '.', 'Derivează numitorul și compară cu numărătorul.'); };
  G.wLogNum = function (R, lvl) { var z = lgz(R, lvl, R.int(0, 1) ? undefined : R.int(1, 2)); return num('Ce coeficient lipsește?', int(z.f) + ' = ▢ · ' + z.L + ' + C', z.c, 'Derivăm ' + z.L + ' și obținem ' + 'numărătorul înmulțit cu un număr. Ca să iasă exact funcția, coeficientul este ' + T(z.c) + ': ' + TB(z) + '.', 'Derivează ' + z.L + '.', { kind: 'wbox' }); };
  G.wLogBins = function (R, lvl) {
    var mk = function (b) { var a = R.int(1, 9), c = R.int(2, 5), q = a + 1; return { b: b, t: b === 0 ? R.pick(['{2x/x^2 + ' + a + '}', '{x/x^2 + ' + a + '}', '{e^x/e^x + ' + a + '}', '{1/x + ' + a + '}', '{3x^2/x^3 + ' + a + '}', '{cos x/sin x}', '{sin x/cos x}', '{' + c + '/x}']) : b === 1 ? R.pick(['{1/x^2 + ' + q * q + '}', '{' + c + '/x^2 + 1}', '{1/' + q * q + ' + x^2}', '{' + c + '/x^2 + ' + q * q + '}']) : R.pick(['x^' + c, '{1/x^' + c + '}', '(x + ' + a + ')^' + c, '{1/(x + ' + a + ')^2}', '√x', '{1/√x}', c + 'x^' + (c + 1)]) }; };
    return { t: 'bins', kind: 'wlogb', q: 'Ce apare în rezultatul integralei?', bins: [{ l: 'ln', s: '' }, { l: 'arctg', s: '' }, { l: 'o putere', s: '' }], items: R.shuffle(some(R, function (i) { return mk(i < 3 ? i : R.int(0, 2)); }, 6, function (z) { return z.t; })), why: 'Dacă numărătorul este derivata numitorului (sau derivata înmulțită cu un număr), apare **ln**. La {1/x^2 + a^2} apare **arctg**.', hint: 'Derivează numitorul.' };
  };
  G.wLogSwipe = function (R, lvl) { return iSwipe(R, Math.max(lvl, 1), null, 'Dacă numărătorul este derivata numitorului, rezultatul este logaritmul numitorului.', 'Derivează logaritmul din dreapta.', lgz); };
  G.wLogFill = function (R, lvl) {
    var n = R.int(2, 5), c = R.int(2, 6), a = R.int(1, 9); if (c === n) c = c === 6 ? 7 : c + 1;
    var o = fill(R, 'Completează egalitatea.', ['∫ {' + c * n + px(n - 1) + '/' + px(n) + ' + ' + a + '} dx = ▢ ln |' + 'x^{▢} + ' + a + '| + C'], diff([c, n, c * n, n - 1, c + 1]), function (S) { return +S[0] === c && +S[1] === n; }, 'Derivata numitorului este ' + mono(n, n - 1) + '. Numărătorul este de ' + c + ' ori mai mare, deci coeficientul este ' + c + '.', 'Derivează numitorul.'); o.kind = 'wfill'; return o;
  };

  /* ================= 6.1 Primitiva care trece printr-un punct ================= */
  var ptz = function (R, lvl) { var P = rp(R, Math.min(lvl, 1), tier(lvl, 2, 2, 3)), q = pI(P), x = tier(lvl, R.int(0, 2), R.int(1, 2), nz(R, -2, 3)), c = nz(R, -9, 9), v = pv(q, x); return { P: P, q: q, x: x, c: c, v: v, y: PM.add(v, F(c)) }; };
  var wc = function (t, c) { return t + (c < 0 ? ' − ' : ' + ') + Math.abs(c); };
  G.wPoint = function (R, lvl) {
    var z = ptz(R, lvl), t = pt(z.q), W = [z.y.n !== z.c || z.y.d !== 1 ? join([t, T(z.y)]) : wc(t, z.c + 1), wc(t, -z.c), t, wc(pt(z.P), z.c)];
    return mcS(R, 'Care primitivă a lui f verifică **F(' + I(z.x) + ') = ' + T(z.y) + '**?', 'F(x) = ' + wc(t, z.c), W.map(function (w) { return 'F(x) = ' + w; }), { kind: 'wpoint', at: [z.x, T(z.y)], eq: 'f(x) = ' + pt(z.P), why: 'F(x) = ' + C(t) + '. Punem x = ' + I(z.x) + ': ' + T(z.v) + ' + C = ' + T(z.y) + ', deci C = ' + I(z.c) + '.', hint: 'Integrează, apoi află C din condiție.' });
  };
  G.wPointVal = function (R, lvl) {
    var z = ptz(R, lvl), b = z.x + R.pick(tier(lvl, [1], [1, 2], [1, 2, -1])), v = PM.add(pv(z.q, b), F(z.c));
    return num('F este primitiva lui f cu F(' + I(z.x) + ') = ' + T(z.y) + '. Cât este F(' + I(b) + ')?', 'f(x) = ' + pt(z.P), v, 'F(x) = ' + C(pt(z.q)) + '. Din F(' + I(z.x) + ') = ' + T(z.y) + ' rezultă C = ' + I(z.c) + '. Atunci F(' + I(b) + ') = ' + T(pv(z.q, b)) + (z.c < 0 ? ' − ' : ' + ') + Math.abs(z.c) + ' = ' + T(v) + '.', 'Află întâi constanta C.', { kind: 'wpval' });
  };
  G.wPointFun = function (R, lvl) {
    var k = R.int(0, tier(lvl, 2, 3, 4)), a = R.int(2, 7), y = R.int(-5, 9), z = [{ f: 'cos x', F: 'sin x', v: 0 }, { f: 'e^x', F: 'e^x', v: 1 }, { f: 'sin x', F: '−cos x', v: -1 }, { f: 'e^{' + a + 'x}', F: '{1/' + a + '}e^{' + a + 'x}', v: F(1, a) }, { f: '{1/1 + x^2}', F: 'arctg x', v: 0 }][k], m = R.int(1, 5), c, V; if (k === 3) m = a; V = PM.mul(z.v.d ? z.v : F(z.v), F(m)); c = PM.sub(F(y), V);
    var f = sc(m, z.f), G0 = k === 3 ? z.f : sc(m, z.F); return num('Graficul primitivei F trece prin punctul M(0; ' + I(y) + '). Cât este constanta C?', 'F(x) = ' + int(f) + ' = ' + C(G0), c, 'Punem x = 0 în ' + G0 + ' și obținem ' + T(V) + '. Din ' + T(V) + ' + C = ' + I(y) + ' rezultă C = ' + T(c) + '.', k === 1 || k === 3 ? 'e^0 = 1.' : k === 2 ? 'cos 0 = 1.' : 'Cât este funcția în punctul 0?', { kind: 'wpc' });
  };
  G.wPointSteps = function (R, lvl) { var z = ptz(R, Math.max(lvl, 1)); return Object.assign(orderQ('Căutăm primitiva lui f(x) = ' + pt(z.P) + ' cu F(' + I(z.x) + ') = ' + T(z.y) + '. Pune pașii în ordine.', ['F(x) = ' + int(pt(z.P)), 'F(x) = ' + C(pt(z.q)), T(z.v) + ' + C = ' + T(z.y), 'C = ' + I(z.c), 'F(x) = ' + wc(pt(z.q), z.c)], 'Integrăm, punem condiția, aflăm C, apoi scriem primitiva căutată.', 'Întâi integrăm, apoi folosim condiția.'), { kind: 'wpsteps', at: [z.x, T(z.y)] }); };

  /* ================= 6.2 Viteză, drum, apă ================= */
  var AX = function (P, c) { return join([pt(P, 't')].concat(c ? [I(c)] : [])); };
  G.wRoad = function (R, lvl) {
    var a = R.int(0, tier(lvl, 2, 3, 3)), b = R.int(a ? 0 : 2, 6), n, x0 = lvl ? R.int(0, 8) : 0, c3 = lvl > 1 && R.bool(0.5), P, q, D, g = 0;
    do { n = R.int(2, c3 ? 3 : 5); P = c3 ? [[F(3), F(2)], [F(b), F(0)]] : [[F(2 * a), F(1)], [F(b), F(0)]]; P = P.filter(function (z) { return z[0].n; }); q = pI(P); D = PM.val(pv(q, n)) + x0; } while ((D > 60 || D < 4) && g++ < 99);
    if (D > 60 || D < 4) { P = [[F(2), F(1)], [F(1), F(0)]]; q = pI(P); n = 3; x0 = 0; D = 12; } var mx = Math.max(20, Math.ceil(D * 1.25 / 10) * 10);
    return { t: 'road', v: P.map(function (z) { return [z[0].n, z[1].n]; }), x0: x0, T: n, D: D, max: mx, q: 'Mașina pornește de la ' + (x0 ? 'metrul ' + x0 : 'metrul 0') + ' cu viteza **v(t) = ' + AX(P) + '** (metri pe secundă). Pune steagul unde ajunge după **' + n + ' secunde**.', why: 'Drumul este o primitivă a vitezei: x(t) = ' + AX(q, x0) + '. Pentru t = ' + n + ' obținem x(' + n + ') = ' + D + '.', hint: 'Integrează viteza, apoi pune t = ' + n + '.' };
  };
  G.wTank = function (R, lvl) {
    var a = R.int(1, tier(lvl, 2, 3, 4)), b = R.int(0, 6), v0 = lvl ? R.int(0, 10) : 0, n = R.int(2, tier(lvl, 5, 7, 8)), V = a * n * n + b * n + v0, P = [[F(2 * a), F(1)], [F(b), F(0)]].filter(function (z) { return z[0].n; }), q = pI(P);
    return { t: 'tank', r: P.map(function (z) { return [z[0].n, z[1].n]; }), v0: v0, n: n, goal: V, max: 10, q: (v0 ? 'În rezervor sunt ' + pl(v0, 'litru', 'litri') + '. ' : 'Rezervorul este gol. ') + 'Apa curge cu viteza **r(t) = ' + AX(P) + '** (litri pe minut). După câte minute sunt în rezervor **' + pl(V, 'litru', 'litri') + '**?', why: 'Cantitatea de apă este o primitivă a vitezei: V(t) = ' + AX(q, v0) + '. Pentru t = ' + n + ' obținem V(' + n + ') = ' + V + '.', hint: 'Integrează r(t), apoi încearcă t = 1, 2, 3.' };
  };
  G.wMove = function (R, lvl) {
    var a = R.int(1, 4), b = R.int(0, 8), t1 = lvl ? R.int(1, 3) : 0, t2 = t1 + R.int(2, 4), P = [[F(2 * a), F(1)], [F(b), F(0)]].filter(function (z) { return z[0].n; }), q = pI(P), s1 = pv(q, t1), s2 = pv(q, t2), d = PM.sub(s2, s1);
    return num('Un corp are viteza v(t) = ' + AX(P) + ' (metri pe secundă). Câți metri parcurge între secunda ' + t1 + ' și secunda ' + t2 + '?', undefined, d, 'Drumul este primitiva s(t) = ' + C(AX(q)) + '. Scădem: s(' + t2 + ') − s(' + t1 + ') = ' + T(s2) + ' − ' + T(s1) + ' = ' + T(d) + '. Constanta C se reduce.', 'Ia o primitivă a vitezei și calculează diferența valorilor.', { kind: 'wmove' });
  };
  G.wBrake = function (R, lvl) {
    var n = R.int(2, tier(lvl, 4, 6, 8)), a = R.pick([2, 4, 6].slice(0, lvl ? 3 : 2)), v = a * n, d = v * n / 2;
    return num('O mașină frânează, iar viteza ei este v(t) = ' + v + ' − ' + a + 't (metri pe secundă). Câți metri mai merge până se oprește?', undefined, d, 'Se oprește când ' + v + ' − ' + a + 't = 0, deci la t = ' + n + '. Drumul este s(t) = ' + v + 't − ' + (a === 2 ? '' : a / 2) + 't^2, iar s(' + n + ') = ' + v * n + ' − ' + d + ' = ' + d + '.', 'Află întâi când devine viteza 0.', { kind: 'wbrake' });
  };
  G.wMoveEq = function (R, lvl) {
    var a = 2 * R.int(1, 5), v = R.int(1, 9), x = R.int(1, 9); if (x === v) x = v === 9 ? 1 : v + 1; var A = a / 2, k = function (c, e) { return (c === 1 ? '' : c) + e; }, ok = k(A, 't^2') + ' + ' + k(v, 't') + ' + ' + x;
    return mcS(R, 'Un corp are accelerația constantă ' + a + ', viteza inițială ' + v + ' și pornește din punctul ' + x + '. Cum se scrie poziția lui?', 'x(t) = ' + ok, [k(a, 't^2') + ' + ' + k(v, 't') + ' + ' + x, k(A, 't^2') + ' + ' + k(x, 't') + ' + ' + v, a + 't + ' + v, k(A, 't^2') + ' + ' + (v + x)].map(function (t) { return 'x(t) = ' + t; }), { kind: 'wmveq', of: [a, v, x], why: 'Integrăm de două ori. Viteza este v(t) = ' + a + 't + ' + v + ', iar poziția este x(t) = ' + ok + '. Constantele sunt valorile de la t = 0.', hint: 'Viteza este primitiva accelerației, poziția este primitiva vitezei.' });
  };
  G.wMoveBins = function (R, lvl) {
    var L = [['Derivata poziției', 0], ['Derivata vitezei', 1], ['O primitivă a accelerației', 0], ['O primitivă a vitezei', 2], ['Derivata a doua a poziției', 1], ['Ce arată vitezometrul mașinii', 0], ['Cât de repede se schimbă viteza', 1], ['Locul în care se află corpul', 2], ['Accelerația integrată de două ori', 2]], o = [], i; for (i = 0; i < 3; i++) o.push(R.pick(L.filter(function (z) { return z[1] === i && o.indexOf(z) < 0; }))); R.shuffle(L).forEach(function (z) { if (o.length < 6 && o.indexOf(z) < 0) o.push(z); });
    return { t: 'bins', kind: 'wmb', q: 'Ce mărime este descrisă?', bins: [{ l: 'Viteza', s: '' }, { l: 'Accelerația', s: '' }, { l: 'Poziția', s: '' }], items: R.shuffle(o).map(function (z) { return { t: z[0], b: z[1] }; }), why: 'Prin derivare trecem de la poziție la viteză, apoi la accelerație. Prin integrare mergem înapoi.', hint: 'Derivarea coboară de la poziție la viteză și la accelerație.' };
  };

  /* ================= 6.3 Probleme ================= */
  G.wF2 = function (R, lvl) {
    var a = R.int(1, 4), b = lvl ? nz(R, -4, 5) : 0, m = nz(R, -5, 6), n = R.int(-6, 9), x = R.int(1, tier(lvl, 2, 2, 3)), f2 = join([mono(6 * a, 1)].concat(b ? [I(2 * b)] : [])), v = a * x * x * x + b * x * x + m * x + n, fq = pt([[F(a), F(3)], [F(b), F(2)], [F(m), F(1)], [F(n), F(0)]].filter(function (z) { return z[0].n; }));
    return num('Știm că f″(x) = ' + f2 + ', f′(0) = ' + I(m) + ' și f(0) = ' + I(n) + '. Cât este f(' + x + ')?', undefined, v, 'Integrăm de două ori: f′(x) = ' + join([mono(3 * a, 2)].concat(b ? [mono(2 * b, 1)] : []).concat([I(m)])) + ', apoi f(x) = ' + fq + '. Pentru x = ' + x + ' obținem ' + I(v) + '.', 'La fiecare integrare apare o constantă, aflată din valoarea în 0.', { kind: 'wf2' });
  };
  G.wSlope = function (R, lvl) {
    var a = nz(R, -4, 5), b = nz(R, -6, 6), x = lvl ? R.int(1, 2) : 0, c = nz(R, -6, 8), y = a * x * x + b * x + c, P = [[F(2 * a), F(1)], [F(b), F(0)]], t = pt([[F(a), F(2)], [F(b), F(1)]]);
    return mcS(R, 'În fiecare punct al graficului lui f, panta tangentei este **' + pt(P) + '**. Graficul trece prin M(' + x + '; ' + I(y) + '). Care este f?', 'f(x) = ' + wc(t, c), [wc(t, y === c ? -c : y), wc(pt([[F(2 * a), F(2)], [F(b), F(1)]]), c), pt(P), wc(t, c > 0 ? c + 3 : c - 3)].map(function (w) { return 'f(x) = ' + w; }), { kind: 'wslope', at: [x, I(y)], of: pt(P), why: 'Panta tangentei este f′(x), deci f(x) = ' + C(t) + '. Din f(' + x + ') = ' + I(y) + ' obținem C = ' + I(c) + '.', hint: 'Panta tangentei este derivata.' });
  };
  G.wRate = function (R, lvl) {
    var a = R.int(1, 4), b = R.int(1, 9), s = R.int(2, 30), n = R.int(2, tier(lvl, 3, 4, 5)), cub = lvl > 1 && R.bool(), P = cub ? [[F(3 * a), F(2)], [F(b), F(0)]] : [[F(2 * a), F(1)], [F(b), F(0)]], q = pI(P), v = PM.add(pv(q, n), F(s)), t = pt(P, 't'), k = R.int(0, 3);
    return num(['La început sunt ' + pl(s, 'gram', 'grame') + ' de alge într-un acvariu. Ele cresc cu viteza m′(t) = ' + t + ' (grame pe zi). Câte grame sunt după ' + n + ' zile?', 'Un copac are ' + pl(s, 'centimetru', 'centimetri') + '. Crește cu viteza h′(t) = ' + t + ' (centimetri pe an). Câți centimetri are după ' + n + ' ani?', 'Un canal are ' + pl(s, 'abonat', 'abonați') + '. Numărul lor crește cu viteza N′(t) = ' + t + ' (abonați pe zi). Câți abonați are după ' + n + ' zile?', 'O firmă are costul fix de ' + pl(s, 'leu', 'lei') + '. Costul crește cu viteza c′(t) = ' + t + ' (lei pe produs). Cât costă producerea a ' + n + ' produse?'][k], undefined, v, 'Integrăm viteza și obținem ' + pt(q, 't') + ' + C. La t = 0 valoarea este ' + s + ', deci C = ' + s + '. Pentru t = ' + n + ' obținem ' + T(pv(q, n)) + ' + ' + s + ' = ' + T(v) + '.', 'Valoarea de la început este constanta C.', { kind: 'wrate' });
  };
  G.wDecay = function (R, lvl) {
    var k = R.int(2, 9), c = R.int(2, 12) * 5, s = R.sign(), e = function (m) { return 'e^{' + (m < 0 ? '−' : '') + Math.abs(m) + 'x}'; };
    return mcS(R, 'O cantitate ' + (s > 0 ? 'crește' : 'scade') + ' astfel încât **f′(x) = ' + I(s * k) + ' · f(x)** și f(0) = ' + c + '. Care este f?', 'f(x) = ' + c + e(s * k), [c + e(-s * k), e(s * k), I(s * k) + e(c), c + 'e^x ' + (s > 0 ? '+ ' : '− ') + k].map(function (t) { return 'f(x) = ' + t; }), { kind: 'wdecay', of: [s * k, c], why: 'Derivata lui e^{kx} este k · e^{kx}, deci funcția se înmulțește cu k. Din f(0) = ' + c + ' rezultă f(x) = ' + c + e(s * k) + '.', hint: 'Derivează fiecare variantă și verifică f(0).' });
  };
  G.wF2Steps = function (R, lvl) {
    var a = R.int(1, 4), m = R.int(2, 9), n = R.int(1, 9); if (m === n) n = n === 9 ? 1 : n + 1;
    return Object.assign(orderQ('Știm că f″(x) = ' + 6 * a + 'x, f′(0) = ' + m + ' și f(0) = ' + n + '. Pune pașii în ordine.', ['f′(x) = ' + mono(3 * a, 2) + ' + C', 'f′(x) = ' + mono(3 * a, 2) + ' + ' + m, 'f(x) = ' + mono(a, 3) + ' + ' + m + 'x + C', 'f(x) = ' + mono(a, 3) + ' + ' + m + 'x + ' + n], 'Integrăm o dată și aflăm constanta din f′(0). Integrăm încă o dată și aflăm constanta din f(0).', 'După fiecare integrare aflăm constanta.'), { kind: 'wf2s', of: [a, m, n] });
  };

  /* ================= 7 Schimbarea de variabilă ================= */
  /* f, phi = t, d = derivata lui t (fără dx), g = integrala nouă, Ft, F, wF, wt (alegeri nepotrivite pentru t), W = greșeli pentru integrala nouă */
  var SB = h.SB = function (R, lvl, ks) {
    var a = R.int(1, 9), n = R.int(2, tier(lvl, 4, 6, 8)), m = n + 1, p = 'x^2 + ' + a, pw = function (e) { return '(' + p + ')^' + e; };
    var L = [
      { f: '2x' + pw(n), phi: p, d: '2x', g: '∫ t^' + n + ' dt', Ft: '{t^' + m + '/' + m + '}', F: '{' + pw(m) + '/' + m + '}', wF: ['{' + pw(m) + '/' + 2 * m + '}', '{' + pw(n) + '/' + n + '}', 'x^2' + pw(n)], wt: ['2x', 'x^3 + ' + a, 'x'] },
      { f: 'x' + pw(n), phi: p, d: '2x', g: '{1/2} ∫ t^' + n + ' dt', Ft: '{t^' + m + '/' + 2 * m + '}', F: '{' + pw(m) + '/' + 2 * m + '}', wF: ['{' + pw(m) + '/' + m + '}', '{' + pw(n) + '/' + 2 * n + '}', '{x^2/2}' + pw(n)], wt: ['x', 'x^3 + ' + a, 'x^4'] },
      { f: 'x√[' + p + ']', phi: p, d: '2x', g: '{1/2} ∫ √t dt', Ft: '{1/3}t√t', F: '{1/3}(' + p + ')√[' + p + ']', wF: ['{2/3}(' + p + ')√[' + p + ']', '{1/2}(' + p + ')√[' + p + ']', '√[' + p + ']'], wt: ['x', 'x√[' + p + ']', 'x^3'] },
      { f: '{x/√[' + p + ']}', phi: p, d: '2x', g: '{1/2} ∫ {1/√t} dt', Ft: '√t', F: '√[' + p + ']', wF: ['2√[' + p + ']', '{1/2}√[' + p + ']', 'ln (' + p + ')'], wt: ['x', '{1/x}', 'x^3'] },
      { f: '(2x + ' + a + ')(x^2 + ' + (a === 1 ? '' : a) + 'x)^' + n, phi: 'x^2 + ' + (a === 1 ? '' : a) + 'x', d: '(2x + ' + a + ')', g: '∫ t^' + n + ' dt', Ft: '{t^' + m + '/' + m + '}', F: '{(x^2 + ' + (a === 1 ? '' : a) + 'x)^' + m + '/' + m + '}', wF: ['{(x^2 + ' + (a === 1 ? '' : a) + 'x)^' + m + '/' + 2 * m + '}', '{(x^2 + ' + (a === 1 ? '' : a) + 'x)^' + n + '/' + n + '}', '(x^2 + ' + (a === 1 ? '' : a) + 'x)^' + m], wt: ['2x + ' + a, 'x', 'x^3'] },
      { f: 'e^{sin x} cos x', phi: 'sin x', d: 'cos x', g: '∫ e^t dt', Ft: 'e^t', F: 'e^{sin x}', wF: ['e^{cos x}', 'e^{sin x} sin x', '−e^{sin x}'], wt: ['cos x', 'e^x', 'x'] },
      { f: 'sin^' + n + ' x cos x', phi: 'sin x', d: 'cos x', g: '∫ t^' + n + ' dt', Ft: '{t^' + m + '/' + m + '}', F: '{sin^' + m + ' x/' + m + '}', wF: ['{cos^' + m + ' x/' + m + '}', '{sin^' + n + ' x/' + n + '}', '−{sin^' + m + ' x/' + m + '}'], wt: ['cos x', 'x', 'sin x cos x'] },
      { f: '{ln x/x}', phi: 'ln x', d: '{1/x}', g: '∫ t dt', Ft: '{t^2/2}', F: '{(ln x)^2/2}', wF: ['(ln x)^2', 'ln |ln x|', '{ln x/x^2}'], wt: ['x', '{1/x}', '{ln x/x}'], pos: true },
      { f: 'x e^{x^2}', phi: 'x^2', d: '2x', g: '{1/2} ∫ e^t dt', Ft: '{1/2}e^t', F: '{1/2}e^{x^2}', wF: ['e^{x^2}', '2e^{x^2}', '{x^2/2}e^{x^2}'], wt: ['x', 'e^x', 'x^3'] },
      { f: '{2x/' + p + '}', phi: p, d: '2x', g: '∫ {1/t} dt', Ft: 'ln |t|', F: 'ln (' + p + ')', wF: ['{1/2} ln (' + p + ')', '2 ln (' + p + ')', '−{1/' + p + '}'], wt: ['2x', 'x', '{1/x}'] },
      { f: '{e^x/e^x + ' + a + '}', phi: 'e^x + ' + a, d: 'e^x', g: '∫ {1/t} dt', Ft: 'ln |t|', F: 'ln (e^x + ' + a + ')', wF: ['x + ln ' + (a + 1), 'e^x ln (e^x + ' + a + ')', '−{1/e^x + ' + a + '}'], wt: ['x', '{1/e^x}', 'x + ' + a] },
      { f: '{cos x/sin^2 x}', phi: 'sin x', d: 'cos x', g: '∫ {1/t^2} dt', Ft: '−{1/t}', F: '−{1/sin x}', wF: ['{1/sin x}', '−{1/cos x}', 'ln (sin^2 x)'], wt: ['cos x', 'x', 'cos^2 x'] },
      { f: 'e^{cos x} sin x', phi: 'cos x', d: '−sin x', g: '−∫ e^t dt', Ft: '−e^t', F: '−e^{cos x}', wF: ['e^{cos x}', 'e^{sin x}', '−e^{cos x} cos x'], wt: ['sin x', 'e^x', 'x'] },
      { f: '{1/x ln x}', phi: 'ln x', d: '{1/x}', g: '∫ {1/t} dt', Ft: 'ln |t|', F: 'ln |ln x|', wF: ['ln x^2', '{(ln x)^2/2}', '−{1/(ln x)^2}'], wt: ['x', '{1/x}', 'x ln x'], pos: true },
      { f: '{arctg x/1 + x^2}', phi: 'arctg x', d: '{1/1 + x^2}', g: '∫ t dt', Ft: '{t^2/2}', F: '{(arctg x)^2/2}', wF: ['(arctg x)^2', 'ln (1 + x^2)', '{arctg x/2}'], wt: ['1 + x^2', 'x', 'x^2'] },
      { f: '{x^2/x^3 + ' + a + '}', phi: 'x^3 + ' + a, d: '3x^2', g: '{1/3} ∫ {1/t} dt', Ft: '{1/3} ln |t|', F: '{1/3} ln |x^3 + ' + a + '|', wF: ['ln |x^3 + ' + a + '|', '3 ln |x^3 + ' + a + '|', '{1/2} ln |x^3 + ' + a + '|'], wt: ['x^2', 'x', '{1/x^3}'] }
    ];
    var k = R.pick(ks); L.forEach(function (z, i) { z.i = i; z.dt = z.d + ' dx'; }); return L[k];
  };
  var KP = [0, 1, 2, 3, 4], KF = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], KA = KP.concat(KF), sk = function (lvl, K) { return K.slice(0, tier(lvl, Math.ceil(K.length * 0.5), Math.ceil(K.length * 0.75), K.length)); };
  var SW = function (z) { return 'Notăm t = ' + z.phi + ', deci dt = ' + z.dt + '. Obținem ' + z.g + ' = ' + C(z.Ft) + '. Punem înapoi x: ' + TB(z) + '.'; };
  G.wSubT = function (R, lvl) { var z = SB(R, lvl, sk(lvl, [0, 5, 7, 9, 1, 6, 8, 10, 12, 14, 11, 15])); return mcS(R, 'Ce notăm cu **t** ca integrala să devină simplă?' + (z.pos ? ' Aici x > 0.' : ''), 't = ' + z.phi, z.wt.map(function (t) { return 't = ' + t; }), { kind: 'wsubt', phi: z.phi, g: z.g, eq: int(z.f), pos: z.pos, why: 'Derivata lui ' + z.phi + ' este ' + z.d + ', iar ea apare sub integrală (poate înmulțită cu un număr). Cu t = ' + z.phi + ' obținem ' + z.g + '.', hint: 'Caută o parte a cărei derivată apare și ea sub integrală.' }); };
  G.wSubDt = function (R, lvl) { var P = [['x^2 + ' + R.int(1, 9), '2x dx'], ['sin x', 'cos x dx'], ['ln x', '{1/x} dx'], ['x^3', '3x^2 dx'], ['cos x', '−sin x dx'], ['e^x', 'e^x dx'], ['5x + ' + R.int(1, 9), '5 dx'], ['√x', '{1/2√x} dx'], ['arctg x', '{1/1 + x^2} dx'], ['tg x', '{1/cos^2 x} dx']]; return { t: 'match', kind: 'wdt', q: 'Unește notația cu dt.', pairs: R.shuffle(P.slice(0, tier(lvl, 6, 8, 10))).slice(0, 4).map(function (p) { return ['t = ' + p[0], 'dt = ' + p[1]]; }), why: 'Derivăm notația și înmulțim cu dx. De exemplu, dacă t = x^2, atunci dt = 2x dx.', hint: 'dt = t′ · dx.' }; };
  G.wAtelier = function (R, lvl) {
    var z = SB(R, lvl, sk(lvl, [0, 5, 7, 1, 6, 9, 8, 3, 12, 11, 15, 10, 14, 2])), mix3 = function (ok, W, n) { var o = R.shuffle([ok].concat(diff(W).filter(function (x) { return x !== ok; }).slice(0, n || 2))); return { o: o, k: o.indexOf(ok) }; }, c0 = /^(−|\{\d\/\d\} )?/.exec(z.g)[0], core = z.g.slice(c0.length);
    var bad = { '{1/2} ': ['', '2 '], '{1/3} ': ['', '3 '], '−': ['', '{1/2} '], '': ['{1/2} ', '2 '] }[c0].map(function (c) { return c + core; }), dd = z.d.charAt(0) === '−' ? z.d.slice(1) : '−' + z.d; if (/^\(/.test(z.d)) dd = '2x';
    var s = [mix3('t = ' + z.phi, z.wt.map(function (t) { return 't = ' + t; })), mix3('dt = ' + z.dt, ['dt = dx', 'dt = ' + dd + ' dx']), mix3(z.g, bad), mix3(C(z.F), z.wF.map(C))]; ['Ce notăm cu t?', 'Cât este dt?', 'Cum arată integrala cu t?', 'Integrăm și punem înapoi x. Ce obținem?'].forEach(function (q, i) { s[i].q = q; });
    return { t: 'atelier', q: 'Atelierul: calculează integrala pas cu pas.' + (z.pos ? ' Aici x > 0.' : ''), eq: int(z.f), steps: s, phi: z.phi, pos: z.pos, why: SW(z), hint: 'Derivata lui t trebuie să apară sub integrală.' };
  };
  G.wSubNew = function (R, lvl) {
    var z = SB(R, lvl, sk(lvl, KA)), c0 = /^(−|\{\d\/\d\} )?/.exec(z.g)[0], core = z.g.slice(c0.length), W = diff(['', '{1/2} ', '2 ', '−', '3 '].map(function (c) { return c + core; })).filter(function (x) { return x !== z.g; }).slice(0, 3);
    return mcS(R, 'Notăm **t = ' + z.phi + '**. Cum arată integrala?' + (z.pos ? ' Aici x > 0.' : ''), z.g, W, { kind: 'wsubn', phi: z.phi, pos: z.pos, eq: int(z.f), why: 'Dacă t = ' + z.phi + ', atunci dt = ' + z.dt + '. Înlocuim și obținem ' + z.g + '.', hint: 'Calculează dt și compară cu ce ai sub integrală.' });
  };
  var subMc = function (R, z) { return mcI(R, z, SW(z), 'Încearcă t = ' + z.phi + '.'); };
  G.wSubPow = function (R, lvl) { return subMc(R, SB(R, lvl, sk(lvl, KP))); };
  G.wSubCoef = function (R, lvl) {
    var z = SB(R, lvl, [0, 1, 1]), a = z.phi, n = +/\^(\d)$/.exec(z.f)[1], c = R.int(1, lvl ? 9 : 4), f = (2 * c) + 'x(' + a + ')^' + n, k = F(c, n + 1); if (lvl > 1) { f = (c === 1 ? '' : c) + 'x(' + a + ')^' + n; k = F(c, 2 * (n + 1)); }
    return num('Ce coeficient lipsește?', int(f) + ' = ▢ · (' + a + ')^' + (n + 1) + ' + C', k, 'Cu t = ' + a + ' avem dt = 2x dx. Integrala devine ' + (function (w) { return w === '1' ? '' : w + ' '; })(T(lvl > 1 ? F(c, 2) : F(c))) + '∫ t^' + n + ' dt, deci coeficientul este ' + T(k) + '.', 'Notează t = ' + a + '.', { kind: 'wbox' });
  };
  G.wSubPowSwipe = function (R, lvl) { return iSwipe(R, lvl, null, 'Derivăm rezultatul ca funcție compusă. Derivata interiorului trebuie să apară sub integrală.', 'Derivează rezultatul. Nu uita derivata interiorului.', function (R, lvl) { return SB(R, lvl, KP.slice(0, 4)); }); };
  G.wSubSteps = function (R, lvl) { var z = SB(R, lvl, sk(lvl, [0, 5, 1, 6, 9, 8, 12, 11, 15, 2])); return steps(z, 'Calculăm ' + int(z.f) + ' cu **t = ' + z.phi + '**.', ['dt = ' + z.dt, '= ' + z.g, '= ' + C(z.Ft), '= ' + C(z.F)], 'Aflăm dt, trecem la t, integrăm, apoi punem înapoi x.', 'După notație calculăm dt.'); };
  G.wSubFill = function (R, lvl) {
    var n = R.int(2, 6), a = R.int(1, 9), c = R.int(2, 6), m = n + 1; if (c === m) c = c > 5 ? 2 : c + 1; if (c === m) c++; var o = fill(R, 'Completează egalitatea.', ['∫ ' + 2 * c * m + 'x(x^2 + ' + a + ')^' + n + ' dx = ▢(x^2 + ' + a + ')^{▢} + C'], diff([c, m, n, 2 * c, c + m]), function (S) { return +S[0] === c && +S[1] === m; }, 'Cu t = x^2 + ' + a + ' integrala devine ' + c * m + ' ∫ t^' + n + ' dt = ' + c + 't^' + m + ' + C.', 'Notează t = x^2 + ' + a + '.'); o.kind = 'wfill'; return o;
  };
  G.wSubFun = function (R, lvl) { return subMc(R, SB(R, lvl, sk(lvl, KF))); };
  G.wSubFunMatch = function (R, lvl) { var L = some(R, function () { return SB(R, lvl, sk(lvl, [5, 7, 8, 9, 10, 11, 12, 6, 15])); }, 4, function (z) { return z.i; }); return { t: 'match', kind: 'wpairF', pos: L.some(function (z) { return z.pos; }), q: 'Unește integrala cu rezultatul ei.' + (L.some(function (z) { return z.pos; }) ? ' Aici x > 0.' : ''), pairs: L.map(function (z) { return [int(z.f), C(z.F)]; }), why: 'Căutăm de fiecare dată partea a cărei derivată apare sub integrală. Ea devine t.', hint: 'Derivează rezultatele din dreapta.' }; };
  G.wSubFunSwipe = function (R, lvl) { return iSwipe(R, lvl, null, 'Derivăm rezultatul ca funcție compusă și comparăm cu funcția integrată.', 'Derivează rezultatul. Aici x > 0.', function (R, lvl) { return SB(R, lvl, sk(lvl, KF)); }); };
  G.wBingoS = function (R, lvl) { var L = [], u = {}; R.shuffle(KA).forEach(function (k) { var z = SB(R, 1, [k]); if (L.length < 9 && !u[z.F] && !u[z.f]) { u[z.F] = u[z.f] = 1; L.push(z); } }); var o = bingo(R, L, 'Fiecare integrală se calculează cu o notație potrivită pentru t. Verificarea se face prin derivare.', 'Caută funcția a cărei derivată apare sub integrală.'); o.pos = L.some(function (z) { return z.pos; }); if (o.pos) o.q += ' Aici x > 0.'; return o; };

  /* ================= 7.4 Alegem notația ================= */
  G.wSubBins = function (R, lvl) {
    var S = [['e^{sin x} cos x', 'sin^3 x cos x', '{cos x/sin^2 x}', '{cos x/sin x}', '√[sin x] cos x', '{cos x/1 + sin^2 x}'], ['{ln x/x}', '{1/x ln x}', '{(ln x)^3/x}', '{1/x(ln x)^2}', '{√[ln x]/x}', '{cos (ln x)/x}'], ['x e^{x^2}', 'x sin (x^2)', '{x/1 + x^4}', 'x cos (x^2)', '{x/√[1 − x^4]}', 'x e^{−x^2}']];
    return { t: 'bins', kind: 'wsubb', q: 'Ce notație se potrivește? Aici x > 0.', bins: [{ l: 't = sin x', s: '' }, { l: 't = ln x', s: '' }, { l: 't = x^2', s: '' }], items: R.shuffle(some(R, function (i) { var b = i < 3 ? i : R.int(0, 2); return { t: R.pick(S[b].slice(0, tier(lvl, 4, 6, 6))), b: b }; }, 6, function (z) { return z.t; })), why: 'Derivata lui sin x este cos x, a lui ln x este {1/x}, iar a lui x^2 este 2x. Ea trebuie să apară sub integrală.', hint: 'Caută cos x, {1/x} sau x ca factor.' };
  };
  G.wSubMix = function (R, lvl) { return subMc(R, SB(R, Math.max(1, lvl), KA)); };
  G.wSubBug = function (R, lvl) {
    var z = SB(R, lvl, [1, 2, 3, 8, 15, 12]), c0 = /^(−|\{\d\/\d\} )?/.exec(z.g)[0], core = z.g.slice(c0.length), b = R.int(1, 3), c = { 1: 2, 2: 2, 3: 2, 8: 2, 15: 3, 12: -1 }[z.i], X1 = [int(z.f), 't = ' + z.phi + ', dt = ' + z.dt, '= ' + z.g, '= ' + C(z.Ft), '= ' + C(z.F)], up = C(z.F);
    if (b === 1) { X1[1] = 't = ' + z.phi + ', dt = dx'; X1[2] = '= ∫ x · ' + core.slice(2, -3) + ' dt'; X1 = X1.slice(0, 2).concat(['= ' + c + ' ' + core]); } else if (b === 2) { X1[2] = '= ' + (c < 0 ? '' : c + ' ') + core; X1 = X1.slice(0, 3); } else { var w = { 1: '{' + '(' + z.phi + ')/2}', 2: '{2/3}(' + z.phi + ')√[' + z.phi + ']', 3: '2√[' + z.phi + ']', 8: 'e^{x^2}', 15: 'ln |' + z.phi + '|', 12: 'e^{cos x}' }[z.i]; X1[3] = '= ' + C({ 1: 't^2', 2: '{2/3}t√t', 3: '2√t', 8: 'e^t', 15: 'ln |t|', 12: 'e^t' }[z.i]); X1[4] = '= ' + C(w); }
    return { t: 'bug', kind: 'wbugi', phi: z.phi, q: 'Cineva face o schimbare de variabilă. Care linie conține prima greșeală?', lines: X1, bad: b, why: 'Corect: dt = ' + z.dt + ', deci integrala este ' + z.g + ' = ' + C(z.Ft) + ' = ' + up + '.', hint: 'Verifică dt, apoi numărul din fața integralei.' };
  };

  /* ================= 8 Integrarea prin părți ================= */
  /* f, u, dv (fără dx), du (fără dx), v, N = ce rămâne: − ∫ v du, scris frumos; F, wF */
  var PB = h.PB = function (R, lvl, ks) {
    var k = R.int(2, 5), K = k * k, a = R.int(1, 7), n = R.int(2, 4), m = n + 1, i = R.pick(ks);
    return [
      { f: 'x e^x', u: 'x', dv: 'e^x', du: '1', v: 'e^x', N: '− ∫ e^x dx', F: 'x e^x − e^x', wF: ['x e^x + e^x', '{x^2/2}e^x', 'x e^x'] }, { f: 'x cos x', u: 'x', dv: 'cos x', du: '1', v: 'sin x', N: '− ∫ sin x dx', F: 'x sin x + cos x', wF: ['x sin x − cos x', '{x^2/2} sin x', '−x sin x + cos x'] },
      { f: 'x sin x', u: 'x', dv: 'sin x', du: '1', v: '−cos x', N: '+ ∫ cos x dx', F: '−x cos x + sin x', wF: ['x cos x − sin x', '−x cos x − sin x', '−{x^2/2} cos x'] }, { f: 'x e^{' + k + 'x}', u: 'x', dv: 'e^{' + k + 'x}', du: '1', v: '{1/' + k + '}e^{' + k + 'x}', N: '− {1/' + k + '} ∫ e^{' + k + 'x} dx', F: '{1/' + k + '}x e^{' + k + 'x} − {1/' + K + '}e^{' + k + 'x}', wF: ['x e^{' + k + 'x} − e^{' + k + 'x}', '{1/' + k + '}x e^{' + k + 'x} + {1/' + K + '}e^{' + k + 'x}', k + 'x e^{' + k + 'x} − ' + K + 'e^{' + k + 'x}'] },
      { f: '(x + ' + a + ')e^x', u: 'x + ' + a, dv: 'e^x', du: '1', v: 'e^x', N: '− ∫ e^x dx', F: '(x + ' + a + ')e^x − e^x', wF: ['(x + ' + a + ')e^x + e^x', '(x + ' + a + ')e^x', '{(x + ' + a + ')^2/2}e^x'] }, { f: 'x cos ' + k + 'x', u: 'x', dv: 'cos ' + k + 'x', du: '1', v: '{1/' + k + '} sin ' + k + 'x', N: '− {1/' + k + '} ∫ sin ' + k + 'x dx', F: '{1/' + k + '}x sin ' + k + 'x + {1/' + K + '} cos ' + k + 'x', wF: ['{1/' + k + '}x sin ' + k + 'x − {1/' + K + '} cos ' + k + 'x', 'x sin ' + k + 'x + cos ' + k + 'x', k + 'x sin ' + k + 'x + ' + K + ' cos ' + k + 'x'] },
      { f: '(' + k + 'x + ' + a + ') sin x', u: k + 'x + ' + a, dv: 'sin x', du: k, v: '−cos x', N: '+ ' + k + ' ∫ cos x dx', F: '−(' + k + 'x + ' + a + ') cos x + ' + k + ' sin x', wF: ['(' + k + 'x + ' + a + ') cos x − ' + k + ' sin x', '−(' + k + 'x + ' + a + ') cos x − ' + k + ' sin x', '−(' + k + 'x + ' + a + ') cos x + sin x'] }, { f: 'x · ' + k + '^x', u: 'x', dv: k + '^x', du: '1', v: '{' + k + '^x/ln ' + k + '}', N: '− {1/ln ' + k + '} ∫ ' + k + '^x dx', F: '{x · ' + k + '^x/ln ' + k + '} − {' + k + '^x/(ln ' + k + ')^2}', wF: ['x · ' + k + '^x − ' + k + '^x', '{x · ' + k + '^x/ln ' + k + '} + {' + k + '^x/(ln ' + k + ')^2}', '{x · ' + k + '^x/ln ' + k + '} − ' + k + '^x'] },
      { f: 'ln x', u: 'ln x', dv: '1', du: '{1/x}', v: 'x', N: '− ∫ 1 dx', F: 'x ln x − x', wF: ['{1/x}', 'x ln x', 'x ln x + x'], pos: true }, { f: 'x ln x', u: 'ln x', dv: 'x', du: '{1/x}', v: '{x^2/2}', N: '− {1/2} ∫ x dx', F: '{x^2/2} ln x − {x^2/4}', wF: ['{x^2/2} ln x + {x^2/4}', '{x^2/2} ln x − {x^2/2}', '{x^2/2} ln x'], pos: true },
      { f: 'arctg x', u: 'arctg x', dv: '1', du: '{1/1 + x^2}', v: 'x', N: '− ∫ {x/1 + x^2} dx', F: 'x arctg x − {1/2} ln (1 + x^2)', wF: ['x arctg x + {1/2} ln (1 + x^2)', 'x arctg x − ln (1 + x^2)', '{1/1 + x^2}'] }, { f: px(n) + ' ln x', u: 'ln x', dv: px(n), du: '{1/x}', v: '{' + px(m) + '/' + m + '}', N: '− {1/' + m + '} ∫ ' + px(n) + ' dx', F: '{' + px(m) + '/' + m + '} ln x − {' + px(m) + '/' + m * m + '}', wF: ['{' + px(m) + '/' + m + '} ln x − {' + px(m) + '/' + m + '}', '{' + px(m) + '/' + m + '} ln x + {' + px(m) + '/' + m * m + '}', px(m) + ' ln x − ' + px(m)], pos: true },
      { f: '{ln x/x^2}', u: 'ln x', dv: '{1/x^2}', du: '{1/x}', v: '−{1/x}', N: '+ ∫ {1/x^2} dx', F: '−{ln x/x} − {1/x}', wF: ['−{ln x/x} + {1/x}', '{ln x/x} − {1/x}', '{(ln x)^2/x}'], pos: true }, { f: '(x + ' + a + ') cos x', u: 'x + ' + a, dv: 'cos x', du: '1', v: 'sin x', N: '− ∫ sin x dx', F: '(x + ' + a + ') sin x + cos x', wF: ['(x + ' + a + ') sin x − cos x', '(x + ' + a + ') sin x', '−(x + ' + a + ') sin x + cos x'] }
    ].map(function (z, j) { z.i = j; z.dvx = z.dv === '1' ? 'dx' : z.dv + ' dx'; z.dux = z.du === '1' ? 'dx' : z.du + ' dx'; return z; })[i];
  };
  var PA = [0, 1, 2, 4, 3, 13, 5, 6, 7], PL = [8, 9, 11, 10, 12], PX = PA.concat(PL);
  var prod = h.prod = function (u, v) { var s = ''; if (v.charAt(0) === '−') { s = '−'; v = v.slice(1); } if (/ [+−] /.test(u)) u = '(' + u + ')'; if (/^(ln|arctg)/.test(u) ) { if (v === 'x') return s + 'x ' + u; return s + v + ' ' + u; } return s + u + (/^\{?\d/.test(v) || v.charAt(0) === '{' ? ' · ' : / /.test(v) || u === 'x' ? ' ' : '') + v; };
  var PWY = function (z) { return 'Alegem u = ' + z.u + ' și dv = ' + z.dvx + '. Atunci du = ' + z.dux + ' și v = ' + z.v + '. Formula dă ' + int(z.f) + ' = ' + prod(z.u, z.v) + ' ' + z.N + ' = ' + C(z.F) + '.'; };
  G.wUV = function (R, lvl) { var z = PB(R, lvl, sk(lvl, [0, 9, 1, 4, 11, 2, 3, 12, 5, 13, 7])), P = [z.dv, z.f, '{1/x}'].filter(function (t) { return t !== z.u; }); return mcS(R, 'Integrăm prin părți. Ce alegem ca **u**?' + (z.pos ? ' Aici x > 0.' : ''), 'u = ' + z.u, P.map(function (t) { return 'u = ' + t; }), { kind: 'wuv', eq: int(z.f), pos: z.pos, of: z.f, why: 'Alegem ca u partea care devine mai simplă prin derivare: ' + der(z.u) + ' = ' + z.du + '. Ce rămâne, ' + z.dvx + ', se integrează ușor.', hint: 'Logaritmul și arctangenta se aleg ca u. Altfel, alege polinomul.' }); };
  G.wParts = function (R, lvl) {
    var z = PB(R, lvl, sk(lvl, [0, 1, 9, 4, 2, 8, 11, 3, 13, 5, 12, 10, 6])), ok = [z.u, z.dvx, z.dux, z.v], ex = diff([z.v.charAt(0) === '−' ? z.v.slice(1) : '−' + z.v, z.u === 'x' ? 'x dx' : z.u + ' dx', z.i === 9 ? '1' : z.dv === '1' ? '1' : z.dv]).filter(function (t) { return ok.indexOf(t) < 0; }).slice(0, lvl ? 2 : 1);
    return { t: 'parts', q: 'Completează tabelul pentru integrarea prin părți.' + (z.pos ? ' Aici x > 0.' : ''), eq: int(z.f), of: z.f, pos: z.pos, ans: ok, cards: R.shuffle(ok.concat(ex)), res: prod(z.u, z.v) + ' ' + z.N, F: C(z.F), why: PWY(z), hint: 'u este partea care se simplifică prin derivare. Din u aflăm du, din dv aflăm v.' };
  };
  G.wUVBins = function (R, lvl) {
    var S = [['x e^x', 'x cos x', 'x sin 2x', 'x e^{3x}', 'x · 2^x', 'x cos 4x'], ['ln x', 'x ln x', 'x^2 ln x', '{ln x/x^2}', 'x^3 ln x', '√x ln x'], ['arctg x', 'x arctg x', 'x^2 arctg x', '{arctg x/x^2}']];
    return { t: 'bins', kind: 'wuvb', q: 'Integrăm prin părți. Ce alegem ca u?', bins: [{ l: 'u = x', s: '' }, { l: 'u = ln x', s: '' }, { l: 'u = arctg x', s: '' }], items: R.shuffle(some(R, function (i) { var b = i < 3 ? i : R.int(0, 2); return { t: R.pick(S[b]), b: b }; }, 6, function (z) { return z.t; })), why: 'Dacă apare ln x sau arctg x, le alegem ca **u**, pentru că derivata lor este o fracție simplă. La x înmulțit cu e^x, sin x sau cos x alegem u = x.', hint: 'Ce parte devine mai simplă prin derivare?' };
  };
  G.wPartsNew = function (R, lvl) { var z = PB(R, lvl, sk(lvl, [0, 1, 9, 2, 8, 4, 3, 11, 13, 5, 10, 12])), p = prod(z.u, z.v), fl = function (s) { return s.charAt(0) === '−' ? '+' + s.slice(1) : '−' + s.slice(1); }; return mcS(R, 'Alegem **u = ' + z.u + '** și **dv = ' + z.dvx + '**. Ce obținem cu formula?' + (z.pos ? ' Aici x > 0.' : ''), p + ' ' + z.N, [p + ' ' + fl(z.N), p.charAt(0) === '−' ? p.slice(1) + ' ' + z.N : '−' + p + ' ' + z.N, p + ' ' + z.N.charAt(0) + ' ' + int(z.f)], { kind: 'wsame2', pos: z.pos, eq: int(z.f), why: 'Avem du = ' + z.dux + ' și v = ' + z.v + '. Formula este ∫ u dv = u · v − ∫ v du, deci obținem ' + p + ' ' + z.N + '.', hint: 'Află întâi du și v.' }); };
  var byMc = function (R, z) { return mcI(R, z, PWY(z), 'Alege u = ' + z.u + '.'); };
  G.wByA = function (R, lvl) { return byMc(R, PB(R, lvl, sk(lvl, PA))); };
  G.wByB = function (R, lvl) { return byMc(R, PB(R, lvl, tier(lvl, [8, 9], [8, 9, 11, 10], PL))); };
  G.wBySteps = function (R, lvl) { var z = PB(R, lvl, sk(lvl, [0, 1, 2, 4, 9, 11, 3, 5, 13, 12, 6])); return steps(z, 'Calculăm ' + int(z.f) + ' prin părți' + (z.pos ? ', unde x > 0' : '') + '.', ['u = ' + z.u + ', dv = ' + z.dvx, 'du = ' + z.dux + ', v = ' + z.v, '= ' + prod(z.u, z.v) + ' ' + z.N, '= ' + C(z.F)], 'Alegem u și dv, aflăm du și v, folosim formula, apoi calculăm integrala rămasă.', 'Întâi alegem u și dv.'); };
  G.wByASwipe = function (R, lvl) { return iSwipe(R, lvl, null, 'Derivăm rezultatul ca produs: (u · v)′ = u′v + uv′. Termenii în plus trebuie să se reducă.', 'Derivează rezultatul ca produs.', function (R, lvl) { return PB(R, lvl, sk(lvl, [0, 1, 2, 4, 13, 3, 5])); }); };
  G.wByBSwipe = function (R, lvl) { return iSwipe(R, lvl, null, 'Derivăm rezultatul ca produs. De exemplu, (x ln x − x)′ = ln x + 1 − 1 = ln x.', 'Derivează rezultatul. Aici x > 0.', function (R, lvl) { return PB(R, lvl, [8, 9, 11, 12]); }); };
  G.wByNum = function (R, lvl) { var z = PB(R, lvl, [3, 5]), k = +/(\d)x/.exec(z.f)[1], e = z.i === 3 ? '{1/' + k + '}x e^{' + k + 'x} − ▢ · e^{' + k + 'x}' : '{1/' + k + '}x sin ' + k + 'x + ▢ · cos ' + k + 'x'; return num('Ce coeficient lipsește?', int(z.f) + ' = ' + e + ' + C', F(1, k * k), 'Împărțim la ' + k + ' de două ori: o dată când aflăm v și o dată când calculăm integrala rămasă. Obținem {1/' + k * k + '}.', 'Împărțim la ' + k + ' la fiecare integrare.', { kind: 'wbox' }); };
  G.wByFill = function (R, lvl) { var n = R.int(1, tier(lvl, 3, 5, 7)), m = n + 1; if (m === 2 && lvl) { n = 2; m = 3; } var o = fill(R, 'Completează egalitatea. Aici x > 0.', ['∫ ' + px(n) + ' ln x dx = {' + px(m) + '/▢} ln x − {' + px(m) + '/▢} + C'], diff([m, m * m, 2 * m, n === 1 ? 5 : n, m + 1]), function (S) { return +S[0] === m && +S[1] === m * m; }, 'u = ln x și dv = ' + px(n) + ' dx, deci v = {' + px(m) + '/' + m + '}. Rămâne {1/' + m + '} ∫ ' + px(n) + ' dx = {' + px(m) + '/' + m * m + '} + C.', 'Împarți la ' + m + ' de două ori.'); o.kind = 'wfill'; o.pos = true; return o; };
  G.wByBug = function (R, lvl) {
    var z = PB(R, lvl, [0, 1, 2, 9, 11, 4, 13]), b = R.int(1, 3), p = prod(z.u, z.v), L = [int(z.f), 'u = ' + z.u + ', dv = ' + z.dvx, 'du = ' + z.dux + ', v = ' + z.v, '= ' + p + ' ' + z.N, '= ' + C(z.F)], fl = function (s) { return s.charAt(0) === '−' ? '+' + s.slice(1) : '−' + s.slice(1); };
    if (b === 1) b = 2; if (b === 2) { L[2] = 'du = ' + z.dux + ', v = ' + (z.v.charAt(0) === '−' ? z.v.slice(1) : '−' + z.v); L = L.slice(0, 3).concat(['= ' + (p.charAt(0) === '−' ? p.slice(1) : '−' + p) + ' ' + fl(z.N)]); } else { L[3] = '= ' + p + ' ' + fl(z.N); L[4] = '= ' + C(z.wF[{ 0: 0, 1: 0, 2: 1, 9: 0, 11: 1, 4: 0, 13: 0 }[z.i]]); }
    return { t: 'bug', kind: 'wbugi', parts: z.f, pos: z.pos, q: 'Cineva integrează prin părți. Care linie conține prima greșeală?' + (z.pos ? ' Aici x > 0.' : ''), lines: L, bad: b, why: (b === 2 ? 'Din dv = ' + z.dvx + ' obținem v = ' + z.v + '.' : 'Formula are minus: u · v − ∫ v du.') + ' Corect: ' + int(z.f) + ' = ' + C(z.F) + '.', hint: 'Verifică v prin derivare, apoi semnul din formulă.' };
  };
  /* ================= 8.4 De două ori, ce metodă alegem ================= */
  var TW = h.TW = function (R) {
    return R.pick([{ f: 'x^2 e^x', F: 'x^2 e^x − 2x e^x + 2e^x', s: ['= x^2 e^x − 2 ∫ x e^x dx', '= x^2 e^x − 2(x e^x − ∫ e^x dx)'], wF: ['x^2 e^x − 2x e^x', 'x^2 e^x + 2x e^x + 2e^x', '{x^3/3}e^x'] }, { f: 'x^2 cos x', F: 'x^2 sin x + 2x cos x − 2 sin x', s: ['= x^2 sin x − 2 ∫ x sin x dx', '= x^2 sin x − 2(−x cos x + ∫ cos x dx)'], wF: ['x^2 sin x − 2x cos x + 2 sin x', 'x^2 sin x + 2x cos x', '{x^3/3} sin x'] }, { f: 'x^2 sin x', F: '−x^2 cos x + 2x sin x + 2 cos x', s: ['= −x^2 cos x + 2 ∫ x cos x dx', '= −x^2 cos x + 2(x sin x − ∫ sin x dx)'], wF: ['−x^2 cos x + 2x sin x − 2 cos x', 'x^2 cos x − 2x sin x', '−{x^3/3} cos x'] }, { f: 'e^x cos x', F: '{1/2}e^x(sin x + cos x)', s: ['= e^x sin x − ∫ e^x sin x dx', '= e^x sin x + e^x cos x − ∫ e^x cos x dx'], wF: ['e^x(sin x + cos x)', '{1/2}e^x(sin x − cos x)', 'e^x sin x'] }, { f: 'e^x sin x', F: '{1/2}e^x(sin x − cos x)', s: ['= −e^x cos x + ∫ e^x cos x dx', '= −e^x cos x + e^x sin x − ∫ e^x sin x dx'], wF: ['e^x(sin x − cos x)', '{1/2}e^x(sin x + cos x)', '−e^x cos x'] }]);
  };
  G.wByTwice = function (R, lvl) { var z = TW(R); return mcI(R, z, (/^e/.test(z.f) ? 'După două integrări prin părți apare din nou integrala de la început. O trecem în stânga și împărțim la 2. ' : 'Integrăm prin părți de două ori. De fiecare dată gradul polinomului scade cu 1. ') + TB(z) + '.', 'Integrează prin părți de două ori.'); };
  G.wTwiceSteps = function (R, lvl) { var z = TW(R); return steps(z, 'Calculăm ' + int(z.f) + ' prin părți, de două ori.', z.s.concat(['= ' + C(z.F)]), 'După prima integrare prin părți rămâne o integrală mai simplă sau asemănătoare. O calculăm la fel.', 'Prima linie are o singură integrală și un produs.'); };
  var MT = [['x^3 + 2x', '{5/x}', 'e^x − 3', '{1/x^2 + 9}', '{1/cos^2 x}', '√x', '{1/√[4 − x^2]}'], ['2x(x^2 + 1)^5', 'e^{sin x} cos x', '{ln x/x}', 'x e^{x^2}', 'sin^3 x cos x', '{x/√[x^2 + 1]}'], ['x e^x', 'ln x', 'x cos x', 'x^2 ln x', 'arctg x', 'x^2 e^x', 'x sin x']];
  G.wMethod = function (R, lvl) { return { t: 'bins', kind: 'wmet', q: 'Ce metodă alegem?', bins: [{ l: 'Direct din tabel', s: '' }, { l: 'Notăm cu t', s: '' }, { l: 'Prin părți', s: '' }], items: R.shuffle(some(R, function (i) { var b = i < 3 ? i : R.int(0, 2); return { t: R.pick(MT[b]), b: b }; }, 6, function (z) { return z.t; })), why: 'Întâi căutăm în **tabel**. Dacă vedem o funcție și derivata ei, notăm cu **t**. La produse ca x e^x sau la ln x integrăm **prin părți**.', hint: 'Apare sub integrală o funcție împreună cu derivata ei?' }; };
  G.wAll = function (R, lvl) { var k = R.int(0, 3); return k === 0 ? subMc(R, SB(R, lvl, KA)) : k === 1 ? byMc(R, PB(R, lvl, PX)) : k === 2 ? G.wLin(R, Math.max(lvl, 1)) : G.wSplit(R, lvl); };
  G.wBingoX = function (R, lvl) { var L = [], u = {}; R.shuffle([0, 1, 2, 3, 4, 8, 9, 10, 13]).slice(0, 5).forEach(function (k) { L.push(PB(R, 1, [k])); }); R.shuffle(KF).slice(0, 4).forEach(function (k) { L.push(SB(R, 1, [k])); }); L = L.filter(function (z) { if (u[z.F]) return false; return (u[z.F] = 1); }); var o = bingo(R, L, 'Alegem metoda potrivită, apoi verificăm rezultatul prin derivare.', 'Derivează rezultatul pe care îl bănuiești.'); o.pos = true; o.q += ' Aici x > 0.'; return o; };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);
