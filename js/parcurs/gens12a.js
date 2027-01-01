/* ============================================================
   Parcurs: generatoare pentru clasa a 12-a, capitolul 1 (Primitive și integrale nedefinite), temele 1 - 4: primitive, integrala nedefinită, tabelul, proprietățile.
   Ordinea și noțiunile sunt cele din manual, exercițiile sunt proprii. Se adaugă în același obiect G din gens.js; numele încep cu w și literă mare.
   Scriere: ∫ 2x dx, F′(x), sin 3x (argumentul după un spațiu), cos^2 x, e^{3x}, ln |x| (vezi lib.js, m).
   Tipurile noi (updown, pickg, lift, bingo, atelier, parts, road, tank) sunt descrise în games12.js; ajutoarele sunt în PG.h12.
   Câmpurile kind care încep cu w sunt recalculate separat în scripts/check-parcurs.mjs (check12), prin derivare și integrare numerică.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens11b.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, X = PG.h8, Z = PG.h10, F = PM.F, fs = PM.fmtF;
  var some = H.some, maze = H.maze, multi = H.multi, orderQ = H.orderQ, I = H.I, swipe = H.swipe, num = Z.num, fill = Z.fill;
  var h = PG.h12 = {};

  /* ---------- scrierea funcțiilor ---------- */
  var fx = function (c) { return c && c.d ? c : F(c); };
  var T = h.T = function (c) { return fs(fx(c)); };
  var px = h.px = function (n, v) { n = fx(n); v = v || 'x'; return n.n === 0 ? '1' : n.n === 1 && n.d === 1 ? v : v + '^' + (n.d === 1 && n.n > 0 && n.n < 10 ? n.n : '{' + Z.ex(n) + '}'); };
  /* c · x^n */
  var mono = h.mono = function (c, n, v) {
    c = fx(c); n = fx(n); var s = c.n < 0 ? '−' : '', a = Math.abs(c.n), b = px(n, v); if (!n.n) return T(c);
    if (c.d === 1) return s + (a === 1 ? '' : a) + b; if (n.d > 1) return s + '{' + a + '/' + c.d + '}' + b; return s + '{' + (a === 1 ? '' : a) + b + '/' + c.d + '}';
  };
  var join = h.join = function (L) { return L.filter(function (t) { return t && t !== '0'; }).map(function (t, i) { return !i ? t : t.charAt(0) === '−' ? '− ' + t.slice(1) : '+ ' + t; }).join(' '); };
  /* c · t, unde t este o funcție scrisă (e^x, sin x, {1/x}, −cos x) */
  var sc = h.sc = function (c, t) {
    c = fx(c); if (t.charAt(0) === '−') { c = PM.neg(c); t = t.slice(1); } var s = c.n < 0 ? '−' : '', a = PM.abs(c), m; if (a.n === 1 && a.d === 1) return s + t;
    if ((m = /^\{1\/(.+)\}$/.exec(t)) && a.d === 1) return s + '{' + a.n + '/' + m[1] + '}'; if (/^[\d{]/.test(t)) return s + T(a) + ' · ' + t;
    return s + T(a) + (/^(sin|cos|tg|ctg|arc|ln)/.test(t) ? ' ' : '') + t;
  };
  /* polinoame: liste [coeficient, exponent] */
  var pt = h.pt = function (P, v) { return join(P.map(function (z) { return mono(z[0], z[1], v); })); };
  var pD = h.pD = function (P) { return P.filter(function (z) { return fx(z[1]).n; }).map(function (z) { return [PM.mul(fx(z[0]), fx(z[1])), PM.sub(fx(z[1]), F(1))]; }); };
  var pI = h.pI = function (P) { return P.map(function (z) { var n = PM.add(fx(z[1]), F(1)); return [PM.div(fx(z[0]), n), n]; }); };
  var pv = h.pv = function (P, x) { return P.reduce(function (s, z) { var p = F(1), i; for (i = 0; i < fx(z[1]).n; i++) p = PM.mul(p, fx(x)); return PM.add(s, PM.mul(fx(z[0]), p)); }, F(0)); };
  /* ∫ f dx, cu paranteze la sume */
  var sum = h.sum = function (t) { var d = 0, i; if (t.charAt(0) === '−') return true; for (i = 0; i < t.length; i++) { if ('{([|'.indexOf(t[i]) >= 0 && !(t[i] === '|' && d && /[^{(\[]*\|$/.test(t.slice(0, i)) && t.slice(0, i).split('|').length % 2 === 0)) d++; else if ('})]|'.indexOf(t[i]) >= 0) d--; else if (!d && (t[i] === '+' || t[i] === '−')) return true; } return false; };
  var int = h.int = function (t, v) { return '∫ ' + (sum(t) ? '(' + t + ')' : t) + ' d' + (v || 'x'); };
  var C = h.C = function (t) { return t + ' + C'; };
  var der = h.der = function (t) { return '(' + t + ')′'; };
  var nz = h.nz = function (R, lo, hi) { var x; do { x = R.int(lo, hi); } while (!x); return x; };
  /* polinomul f ales ca primitiva lui să aibă coeficienți întregi (la nivelul 2, și fracții) */
  var rp = h.rp = function (R, lvl, k) { var N = R.shuffle([0, 1, 2, 3, 4, 5].slice(0, tier(lvl, 3, 4, 6))).slice(0, k || R.int(2, 3)).sort(function (a, b) { return b - a; }); if (N[0] === 0) N = [2, 0]; return N.map(function (n, i) { var c = nz(R, lvl ? -5 : -3, 5); if (!i && c < 0) c = -c; return [F(c * (lvl > 1 && R.bool(0.3) ? 1 : n + 1)), F(n)]; }); };

  /* ---------- perechi: f, o primitivă F, greșeli pentru F (wF) și pentru f (wf) ---------- */
  var mk = h.mk = function (R, k, c) {
    var n, a, o, s = function (t) { return sc(c, t); };
    if (k === 'pow') { n = R.int(2, 6); return { k: k, F: mono(c, n), f: mono(c * n, n - 1), wF: [mono(c * n, n), mono(c * n * (n - 1), n - 2), mono(c, n - 1), mono(c * n, n + 1)], wf: [mono(c, n - 1), mono(c * n, n), mono(F(c, n + 1), n + 1)] }; }
    o = {
      exp: ['e^x', 'e^x', ['e^{x + 1}', 'x e^x', '{1/e^x}'], ['x e^{x − 1}', 'e^{x − 1}', '{1/x}']],
      sin: ['cos x', 'sin x', ['−sin x', 'cos x', '−cos x'], ['−cos x', 'sin x', '−sin x']], cos: ['sin x', '−cos x', ['cos x', 'sin x', '−sin x'], ['−sin x', 'cos x', '−cos x']],
      ln: ['{1/x}', 'ln |x|', ['−{1/x^2}', '{1/x^2}', 'e^x'], ['−{1/x^2}', '{1/x^2}', 'e^x']],
      tg: ['{1/cos^2 x}', 'tg x', ['−tg x', 'ctg x', '−ctg x'], ['{1/sin^2 x}', 'ctg x', '−{1/cos^2 x}']], ctg: ['{1/sin^2 x}', '−ctg x', ['ctg x', 'tg x', '−tg x'], ['−{1/sin^2 x}', '{1/cos^2 x}', '−tg x']],
      atg: ['{1/1 + x^2}', 'arctg x', ['ln (1 + x^2)', 'arcsin x', 'tg x'], ['{1/1 − x^2}', '{1/√[1 − x^2]}', '{1/cos^2 x}']], asn: ['{1/√[1 − x^2]}', 'arcsin x', ['arctg x', '√[1 − x^2]', 'ln (1 − x^2)'], ['{1/1 + x^2}', '{1/√[1 + x^2]}', 'cos x']],
      rt: ['{1/√x}', '2√x', ['√x', '{1/2√x}', 'ln √x'], ['{1/2√x}', '{2/√x}', '√x']], inv: ['{1/x^2}', '−{1/x}', ['{1/x}', '−{2/x^3}', 'ln x^2'], ['−{1/x^2}', '{1/x}', '−{2/x^3}']]
    }[k];
    if (k === 'ax') { a = R.int(2, 7); return { k: k, a: a, f: s(a + '^x'), F: c === 1 ? '{' + a + '^x/ln ' + a + '}' : (c < 0 ? '−' : '') + '{' + (Math.abs(c) === 1 ? '' : Math.abs(c) + ' · ') + a + '^x/ln ' + a + '}', wF: [s(a + '^x · ln ' + a), s(a + '^x'), s('{' + a + '^{x + 1}/x + 1}')], wf: [s(a + '^x · ln ' + a), s('x · ' + a + '^{x − 1}'), s('{' + a + '^x/ln ' + a + '}')] }; }
    if (k === 'rt') return { k: k, f: s('{1/√x}'), F: sc(2 * c, '√x'), wF: [s('√x'), c === 1 ? '{1/2√x}' : sc(c, 'x√x'), sc(c, 'ln x')], wf: [c === 1 ? '{1/2√x}' : sc(c, '√x'), sc(2 * c, '{1/√x}'), sc(c, '{1/x}')] };
    return { k: k, f: s(o[0]), F: s(o[1]), wF: o[2].map(s), wf: o[3].map(s) };
  };
  var KS = ['pow', 'exp', 'sin', 'cos', 'ln', 'tg', 'ctg', 'rt', 'inv', 'atg', 'asn', 'ax'];
  var pr = h.pr = function (R, lvl, ks) { var k = R.pick(ks || KS.slice(0, tier(lvl, 4, 8, 12))), c = tier(lvl, R.pick([1, 1, 2, 3]), R.int(1, 6), nz(R, -5, 7)); if (k === 'ax' && Math.abs(c) > 1) c = 1; return mk(R, k, c); };
  /* k perechi cu texte diferite; dacă f-ul uneia este F-ul alteia, textele s-ar confunda */
  var prs = h.prs = function (R, lvl, k, ks) { var o = [], u = {}, g = 0; while (o.length < k && g++ < 500) { var z = pr(R, lvl, ks); if (u[z.f] || u[z.F]) continue; u[z.f] = u[z.F] = 1; o.push(z); } return o; };
  /* o sumă de 2 - 3 funcții din tabel */
  var mix = h.mix = function (R, lvl, ks, k) { var L = [], g = 0, u = {}; k = k || (lvl > 1 ? R.int(2, 3) : 2); while (L.length < k && g++ < 200) { var z = pr(R, lvl, ks); if (u[z.k]) continue; u[z.k] = 1; L.push(z); } L.sort(function (a, b) { return (b.f.charAt(0) !== '−') - (a.f.charAt(0) !== '−'); }); var tx = function (f) { return join(L.map(f)); }; return { L: L, f: tx(function (z) { return z.f; }), F: tx(function (z) { return z.F; }), wF: [0, 1, 2, 3].map(function (i) { var j = i % L.length; return tx(function (z, q) { return q === j ? z.wF[i >> 1] : z.F; }); }), wf: [0, 1, 2, 3].map(function (i) { var j = i % L.length; return tx(function (z, q) { return q === j ? z.wf[i >> 1] : z.f; }); }) }; };
  var WP = 'F este o primitivă a lui f dacă **F′(x) = f(x)**.', WV = function (z) { return 'Verificăm: ' + der(z.F) + ' = ' + z.f + '.'; };
  var TB = h.TB = function (z) { return int(z.f) + ' = ' + C(z.F); };

  /* ================= 1.1 Derivata, pe scurt ================= */
  G.wDer = function (R, lvl) {
    var z = lvl > 1 || (lvl && R.bool()) ? mix(R, lvl) : pr(R, lvl);
    return mcS(R, R.pick(['Care este derivata funcției?', 'Derivează funcția.', 'Alege derivata corectă.']), z.f, z.wf, { kind: 'wder', eq: 'F(x) = ' + z.F, why: der(z.F) + ' = ' + z.f + '.' + (z.L ? ' Derivăm fiecare termen pe rând.' : z.k === 'pow' ? ' Exponentul coboară în față și scade cu 1.' : ' Este o formulă din tabelul derivatelor.'), hint: z.L ? 'Derivata unei sume este suma derivatelor.' : 'Caută funcția în tabelul derivatelor.' });
  };
  G.wDerVal = function (R, lvl) {
    var P = h.pI(rp(R, Math.min(lvl, 1))), D = pD(P), x = tier(lvl, R.int(1, 2), R.int(1, 3), nz(R, -2, 3)); if (lvl) P.push([F(nz(R, -9, 9)), F(0)]);
    return num('Cât este f′(' + I(x) + ')?', 'f(x) = ' + pt(P), pv(D, x), 'Derivăm: f′(x) = ' + pt(D) + '. Punem ' + I(x) + ' în locul lui x și obținem ' + T(pv(D, x)) + '.', 'Derivează întâi, apoi înlocuiește x.', { kind: 'wdval' });
  };
  G.wDerMem = function (R, lvl) { return { t: 'memory', kind: 'wpair', q: 'Găsește perechile: funcția și derivata ei.', pairs: prs(R, lvl, lvl ? 6 : 4, ['pow', 'sin', 'cos', 'ln', 'tg', 'atg', 'ctg'].slice(0, tier(lvl, 4, 6, 7))).map(function (z) { return [z.F, z.f]; }), why: 'Derivata lui sin x este cos x, iar derivata lui x^n este n · x^{n − 1}.', hint: 'La fiecare funcție gândește-te la derivata ei.' }; };
  G.wDerLadder = function (R, lvl) {
    var k = R.int(0, lvl ? 2 : 1), L, q = 'Pune funcțiile în ordine: fiecare este **derivata** celei dinaintea ei.', c = R.int(1, 4), i;
    if (k === 0 || k === 1) { var n = R.int(3, 4), P = [[F(c), F(n)], [F(nz(R, -4, 5)), F(k ? 1 : 2)]]; L = [pt(P)]; for (i = 0; i < 3; i++) { P = pD(P); L.push(pt(P)); } }
    else { var b = R.int(2, 3); L = [0, 1, 2, 3].map(function (j) { return sc(c * Math.pow(b, j), 'e^{' + b + 'x}'); }); }
    return orderQ(q, L, k === 2 ? 'La fiecare derivare apare încă un factor egal cu numărul de lângă x.' : 'La fiecare derivare gradul scade cu 1. Derivata unei constante este 0.', k === 2 ? '(e^{kx})′ = k · e^{kx}.' : 'Începe cu funcția de gradul cel mai mare.');
  };
  G.wDerSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 14; i++) { var z = pr(R, lvl), t = der(z.F) + ' = '; if (i % 2) A.push({ t: t + z.f }); else B.push({ t: t + R.pick(z.wf) }); }
    return swipe(R, 'Derivata este corectă?', A, B, 'Semnele contează: (sin x)′ = cos x, dar (cos x)′ = −sin x.', 'Atenție la semne și la exponenți.');
  };
  G.wDerDom = function (R, lvl) {
    var o = Z.domino(R, 'Leagă piesele: după o funcție vine **derivata** ei.', prs(R, lvl, 5, ['pow', 'sin', 'cos', 'ln', 'tg', 'inv']).map(function (z) { return [z.F, z.f]; }), 'Fiecare piesă începe cu derivata funcției de pe piesa dinainte.', 'Derivează funcția din capătul lanțului.');
    o.kind = 'wddom'; o.ask = 'Ce piesă începe cu derivata lui'; o.nope = 'nu este derivata lui'; return o;
  };

  /* ================= 1.2 Ce este o primitivă ================= */
  G.wPrim = function (R, lvl) {
    var z = lvl ? mix(R, lvl - (R.bool() ? 1 : 0)) : pr(R, 0);
    return mcS(R, R.pick(['Care funcție este o **primitivă** a lui f?', 'Alege o primitivă a funcției f.']), 'F(x) = ' + z.F, z.wF.map(function (t) { return 'F(x) = ' + t; }), { kind: 'wprim', eq: 'f(x) = ' + z.f, why: WP + ' ' + WV(z), hint: 'Derivează fiecare variantă și compară cu f.' });
  };
  G.wOf = function (R, lvl) {
    var z = lvl ? mix(R, lvl - 1) : pr(R, 0), c = nz(R, -9, 9);
    return mcS(R, 'F este o primitivă a cărei funcții?', 'f(x) = ' + z.f, z.wf.map(function (t) { return 'f(x) = ' + t; }), { kind: 'wder', eq: 'F(x) = ' + z.F + (c < 0 ? ' − ' : ' + ') + Math.abs(c), why: 'Derivăm F. Constanta dispare, pentru că derivata ei este 0. Rămâne f(x) = ' + z.f + '.', hint: 'Calculează F′(x).' });
  };
  G.wPrimMatch = function (R, lvl) { return { t: 'match', kind: 'wpairF', q: 'Unește fiecare funcție cu o primitivă a ei.', pairs: prs(R, lvl, 4, ['pow', 'exp', 'sin', 'cos', 'ln', 'tg', 'rt', 'atg'].slice(0, tier(lvl, 4, 6, 8)).concat('pow', 'pow')).map(function (z) { return [z.f, z.F + (z.F === z.f ? ' + 1' : '')]; }), why: WP, hint: 'Derivează funcțiile din dreapta.' }; };
  /* f dat ca polinom (coeficienți de la gradul 0 în sus); semnul lui f pe interval spune dacă F crește */
  var ev = function (c, x) { return c.reduceRight(function (s, a) { return s * x + a; }, 0); };
  G.wUpDown = function (R, lvl) {
    var mkr = function () {
      var r1 = R.int(-3, 1), r2 = r1 + R.int(2, 4), s = R.sign(), c = lvl === 0 || R.bool(0.4) ? [-s * r1, s] : [s * r1 * r2, -s * (r1 + r2), s], roots = c.length === 2 ? [r1] : [r1, r2], k = R.int(0, 2), a, b, g = 0, ok;
      do { a = R.int(-4, 3); b = a + R.int(1, 4); ok = b <= 4; var ins = roots.some(function (r) { return r > a && r < b; }), m = ev(c, (a + b) / 2); ok = ok && (k === 2 ? ins : !ins && (k === 0 ? m > 0 : m < 0)); } while (!ok && g++ < 300);
      if (!ok) return mkr(); return { c: c, a: a, b: b, k: k };
    };
    return { t: 'updown', kind: 'wud', labels: ['F crește', 'F scade', 'Și crește, și scade'], q: 'Graficul este al lui **f**. Cum este primitiva **F** pe intervalul marcat?', rounds: some(R, mkr, 5, function (z) { return z.c.join() + z.a + z.b; }), why: 'F′ = f. Unde f este deasupra axei Ox, F crește. Unde f este sub axă, F scade.', hint: 'Uită-te la semnul lui f pe interval.' };
  };
  G.wGraph = function (R, lvl) {
    var s = R.sign(), r = R.int(-1, 1), q = lvl > 0 && R.bool(0.6), f, Fq, W, sc2 = function (c, k) { return c.map(function (a) { return a * k; }); };
    if (!q) { f = [-2 * s * r, 2 * s]; Fq = [0, -2 * s * r, s]; W = [[0, 2 * s * r, -s], [r * s, s], r ? [0, 2 * s * r, s] : [0, 0, 0, s / 3]]; }
    else { f = [-3 * s, 0, 3 * s]; Fq = [0, -3 * s, 0, s]; W = [[0, 3 * s, 0, -s], [-3 * s, 0, 3 * s].map(function (a) { return a / 1.5; }), [0, 0, s]]; }
    var O = R.shuffle([Fq].concat(W)), a = O.indexOf(Fq);
    return { t: 'pickg', kind: 'wgr', f: f, opts: O, a: a, q: 'Sus este graficul lui **f**. Care dintre grafice poate fi al unei primitive **F**?', why: 'Unde f este pozitivă, F crește. Unde f este negativă, F scade. Unde f trece prin 0, F are un punct de maxim sau de minim.', hint: 'Caută unde f taie axa Ox: acolo F își schimbă mersul.' };
  };
  /* scrieri diferite ale unei primitive a lui 2kx */
  var same2 = function (R, k) { var a = R.int(1, 6), K = k === 1 ? '' : k; return R.pick([function () { return K + 'x^2 + ' + R.int(1, 20); }, function () { return K + 'x^2 − ' + R.int(1, 20); }, function () { return R.int(2, 20) + ' + ' + K + 'x^2'; }, function () { return k === 1 ? '(x − ' + a + ')(x + ' + a + ')' : K + '(x − ' + a + ')(x + ' + a + ')'; }, function () { return k === 1 ? 'x(x + ' + a + ') − ' + (a === 1 ? '' : a) + 'x' : K + '(x^2 + ' + a + ')'; }])(); };
  var not2 = function (R, k) { var a = R.int(1, 6), K = k === 1 ? '' : k; return R.pick([function () { return (k + 1) + 'x^2 + ' + a; }, function () { return K + 'x^2 + ' + (a === 1 ? '' : a) + 'x'; }, function () { return K + '(x + ' + a + ')^2'; }, function () { return K + 'x^3 + ' + a; }, function () { return a + ' − ' + K + 'x^2'; }, function () { return 2 * k + 'x + ' + a; }, function () { return K + 'x(x − ' + a + ')'; }])(); };
  G.wPrimMaze = function (R, lvl) {
    var k = tier(lvl, 1, R.int(1, 3), R.int(2, 5)), f = 2 * k + 'x';
    return maze(R, 'Du bufnița la cadou. Calcă doar pe primitive ale funcției **f(x) = ' + f + '**.', { k: 'wprim', f: f }, function () { return same2(R, k); }, function () { return not2(R, k); }, 'Primitivele lui ' + f + ' sunt ' + (k === 1 ? '' : k) + 'x^2 + C, oricare ar fi numărul C. Dacă apare un termen în plus cu x, derivata este alta.', 'Desfă parantezele, apoi derivează.');
  };

  /* ================= 1.3 Constanta C ================= */
  var LF = [{ c: [0, 0, 1], t: 'x^2' }, { c: [0, 2], t: '2x' }, { c: [0, -1], t: '−x' }, { c: [0, -2, 1], t: 'x^2 − 2x' }, { c: [0, 0, -1], t: '−x^2' }, { c: [0, 2, 1], t: 'x^2 + 2x' }, { c: [0, -3, 0, 1], t: 'x^3 − 3x' }, { c: [0, 0, 0, 1], t: 'x^3' }, { c: [0, 3, 0, -1], t: '3x − x^3' }];
  G.wLift = function (R, lvl) {
    var z = R.pick(LF.slice(0, tier(lvl, 4, 7, 9))), x = R.int(-2, 2), cc = nz(R, -4, 4), g = 0; while ((Math.abs(ev(z.c, x) + cc) > 5 || (lvl && x === 0)) && g++ < 99) { x = R.int(-2, 2); cc = nz(R, -4, 4); } if (Math.abs(ev(z.c, x) + cc) > 5) x = 0;
    var y = ev(z.c, x) + cc, d = pt(pD(z.c.map(function (a, i) { return [F(a), F(i)]; }).filter(function (q) { return q[0].n; }).reverse()));
    return { t: 'lift', c: z.c, tx: z.t, x: x, y: y, C: cc, q: 'Mută graficul în sus sau în jos până trece prin punctul **M(' + I(x) + '; ' + I(y) + ')**. Ce valoare are C?', eq: 'F(x) = ' + z.t + ' + C', why: 'Punem ' + I(x) + ' în locul lui x: ' + I(ev(z.c, x)) + ' + C = ' + I(y) + ', deci C = ' + I(cc) + '. Toate graficele au aceeași formă, pentru că au aceeași derivată: ' + d + '.', hint: 'Coordonatele punctului M trebuie să verifice F(x) = ' + z.t + ' + C.' };
  };
  G.wCnum = function (R, lvl) {
    var P = pI(rp(R, Math.min(lvl, 1))), x = tier(lvl, R.int(1, 2), R.int(1, 3), nz(R, -2, 3)), cc = F(R.int(-9, 12)), v = pv(P, x), y = PM.add(v, cc);
    return num('Știm că F(' + I(x) + ') = ' + T(y) + '. Cât este C?', 'F(x) = ' + C(pt(P)), cc, 'F(' + I(x) + ') = ' + T(v) + ' + C. Din ' + T(v) + ' + C = ' + T(y) + ' obținem C = ' + T(cc) + '.', 'Pune ' + I(x) + ' în locul lui x.', { kind: 'wc' });
  };
  G.wDiff = function (R, lvl) {
    var d = nz(R, -6, 8), a = R.int(-3, 3), b = a + R.int(1, 5), Fa = R.int(-6, 9), Fb = R.int(-6, 15);
    return num('F și G sunt primitive ale **aceleiași** funcții pe ℝ. Știm că F(' + I(a) + ') = ' + I(Fa) + ', G(' + I(a) + ') = ' + I(Fa + d) + ' și F(' + I(b) + ') = ' + I(Fb) + '. Cât este G(' + I(b) + ')?', undefined, Fb + d, 'Două primitive ale aceleiași funcții diferă printr-o **constantă**. Aici G(x) − F(x) = ' + I(Fa + d) + ' − ' + H.P(Fa) + ' = ' + I(d) + ' peste tot, deci G(' + I(b) + ') = ' + I(Fb) + (d < 0 ? ' − ' : ' + ') + Math.abs(d) + ' = ' + I(Fb + d) + '.', 'Cu cât este mai mare G decât F în punctul ' + I(a) + '?', { kind: 'wdiff' });
  };
  G.wPrimMulti = function (R, lvl) {
    var z = lvl ? mix(R, lvl - 1, null, 2) : pr(R, 0), cs = some(R, function () { return nz(R, -15, 15); }, 3, String), k = R.int(2, 3), W = some(R, function (i) { return R.pick(z.wF) + (R.bool() ? ' + ' + R.int(1, 9) : ''); }, 5 - k, String), w = function (c) { return z.F + (c < 0 ? ' − ' : ' + ') + Math.abs(c); };
    return multi(R, 'Care dintre funcții sunt primitive ale lui f(x) = ' + z.f + '?', cs.slice(0, k).map(w), W, { kind: 'wpm', of: z.f, why: 'Toate primitivele lui f au forma ' + C(z.F) + '. Constanta poate fi orice număr, dar partea cu x rămâne aceeași.', hint: 'Constanta nu schimbă derivata.' });
  };
  G.wFam = function (R, lvl) {
    var L = prs(R, Math.min(lvl, 1), 3, ['pow', 'sin', 'cos', 'exp', 'ln', 'pow'].slice(0, tier(lvl, 4, 6, 6))), it = [], i, u = {};
    for (i = 0; i < 6; i++) { var b = i < 3 ? i : R.int(0, 2), c, t; do { c = nz(R, -12, 12); t = R.bool(0.4) && c > 0 && L[b].F.charAt(0) !== '−' ? c + ' + ' + L[b].F : L[b].F + (c < 0 ? ' − ' : ' + ') + Math.abs(c); } while (u[t]); u[t] = 1; it.push({ t: t, b: b }); }
    return { t: 'bins', kind: 'wfam', q: 'Trage fiecare primitivă la funcția ei.', bins: L.map(function (z) { return { l: z.f, s: '' }; }), items: R.shuffle(it), why: 'Derivăm fiecare funcție. Constanta dispare, deci primitivele aceleiași funcții diferă doar prin ea.', hint: 'Derivata unei constante este 0.' };
  };
  G.wPrimPop = function (R, lvl) {
    var k = tier(lvl, 1, R.int(1, 3), R.int(2, 5)), f = 2 * k + 'x';
    return X.pop(R, 'Sparge baloanele cu primitive ale funcției **f(x) = ' + f + '**.', { k: 'wprim', f: f }, function () { return same2(R, k); }, function () { return not2(R, k); }, 'O primitivă a lui ' + f + ' are derivata exact ' + f + '. Primitivele sunt ' + (k === 1 ? '' : k) + 'x^2 + C.', 'Derivează în gând fiecare balon.');
  };

  /* ================= 1.4 Verificăm o primitivă ================= */
  /* F scrisă ca produs sau funcție compusă, cu derivata ei */
  var comp = h.comp = function (R, lvl) {
    var a = R.int(2, 6), b = nz(R, -6, 6), n = R.int(2, 4), L = [
      { F: 'x e^x', f: '(x + 1)e^x', w: ['x e^x', 'e^x', '(x − 1)e^x'] }, { F: 'sin ' + a + 'x', f: a + ' cos ' + a + 'x', w: ['cos ' + a + 'x', '−' + a + ' cos ' + a + 'x', a + ' sin ' + a + 'x'] },
      { F: 'e^{' + a + 'x}', f: a + 'e^{' + a + 'x}', w: ['e^{' + a + 'x}', a + 'x e^{' + a + 'x}', '{1/' + a + '}e^{' + a + 'x}'] }, { F: 'cos ' + a + 'x', f: '−' + a + ' sin ' + a + 'x', w: [a + ' sin ' + a + 'x', '−sin ' + a + 'x', 'sin ' + a + 'x'] },
      { F: 'x sin x', f: 'sin x + x cos x', w: ['cos x', 'x cos x', 'sin x − x cos x'] }, { F: 'x ln x', f: 'ln x + 1', w: ['ln x', '{1/x}', 'ln x + x'] },
      { F: '(x^2 + ' + a + ')^' + n, f: 2 * n + 'x(x^2 + ' + a + ')' + (n === 2 ? '' : '^' + (n - 1)), w: [n + '(x^2 + ' + a + ')' + (n === 2 ? '' : '^' + (n - 1)), '2x(x^2 + ' + a + ')' + (n === 2 ? '' : '^' + (n - 1)), n + 'x(x^2 + ' + a + ')' + (n === 2 ? '' : '^' + (n - 1))] },
      { F: 'ln (x^2 + ' + a + ')', f: '{2x/x^2 + ' + a + '}', w: ['{1/x^2 + ' + a + '}', '{x/x^2 + ' + a + '}', '{1/2x}'] }, { F: '√[x^2 + ' + a + ']', f: '{x/√[x^2 + ' + a + ']}', w: ['{1/2√[x^2 + ' + a + ']}', '{2x/√[x^2 + ' + a + ']}', '√[2x]'] },
      { F: 'sin^2 x', f: '2 sin x cos x', w: ['2 sin x', 'cos^2 x', '2 cos x'] }];
    return R.pick(L.slice(0, tier(lvl, 4, 7, 10)));
  };
  G.wVerSwipe = function (R, lvl) {
    var A = [], B = []; for (var i = 0; i < 16; i++) { var z = comp(R, lvl); if (i % 2) A.push({ t: 'F(x) = ' + z.F + '\nf(x) = ' + z.f }); else B.push({ t: 'F(x) = ' + z.F + '\nf(x) = ' + R.pick(z.w) }); }
    return swipe(R, 'Este F o primitivă a lui f?', A, B, WP + ' La o funcție compusă înmulțim și cu derivata din interior: (sin 3x)′ = 3 cos 3x.', 'Derivează F. Nu uita derivata din interior.');
  };
  G.wVerPick = function (R, lvl) { var z = comp(R, Math.max(lvl, 1)); return mcS(R, 'F este o primitivă a cărei funcții?', 'f(x) = ' + z.f, z.w.map(function (t) { return 'f(x) = ' + t; }), { kind: 'wder', eq: 'F(x) = ' + z.F, why: 'Calculăm derivata: ' + der(z.F) + ' = ' + z.f + '.', hint: /^(x|e\^x) /.test(z.F) ? '(u · v)′ = u′v + uv′.' : 'Derivează exteriorul, apoi înmulțește cu derivata interiorului.' }); };
  G.wVerNum = function (R, lvl) {
    var k = R.int(0, tier(lvl, 1, 2, 3)), a = nz(R, lvl ? -6 : 2, 7), n = R.int(2, 5), b = nz(R, -6, 7), e, w; if (Math.abs(a) === 1) a = 3;
    if (k === 0) { e = ['ax^' + n + (b < 0 ? ' − ' : ' + ') + Math.abs(b), mono(a * n, n - 1)]; w = 'F′(x) = ' + n + 'a' + px(n - 1); } else if (k === 1) { e = ['x^' + n + ' + ax', join([mono(n, n - 1), I(a)])]; w = 'F′(x) = ' + mono(n, n - 1) + ' + a'; }
    else if (k === 2) { e = ['a sin ' + n + 'x', sc(a * n, 'cos ' + n + 'x')]; w = 'F′(x) = ' + n + 'a cos ' + n + 'x'; } else { e = ['(x + a)e^x', '(x' + (a + 1 < 0 ? ' − ' : ' + ') + Math.abs(a + 1) + ')e^x']; if (a === -1) { a = 4; e = ['(x + a)e^x', '(x + 5)e^x']; } w = 'F′(x) = (x + a + 1)e^x'; }
    return num('Pentru ce număr **a** este F o primitivă a lui f(x) = ' + e[1] + '?', 'F(x) = ' + e[0], a, w + '. Comparăm cu f(x) = ' + e[1] + ' și obținem a = ' + I(a) + '.', 'Derivează F, apoi compară cu f.', { kind: 'wab' });
  };
  G.wVerBug = function (R, lvl) {
    var L = mix(R, Math.min(lvl, 1), ['pow', 'sin', 'cos', 'exp', 'ln'], 2).L, b = R.int(0, 1), bad = R.pick(['l', 'e']), parts = L.map(function (z) { return z.f; }), w = parts.slice(); w[b] = L[b].wf[0]; if (w[b] === parts[b]) w[b] = L[b].wf[1];
    var lines = ['F(x) = ' + join(L.map(function (z) { return z.F; })), 'F′(x) = ' + join(L.map(function (z) { return z.F.charAt(0) === '−' ? '−' + der(z.F.slice(1)) : der(z.F); })), 'F′(x) = ' + join(w)];
    return { t: 'bug', kind: 'wbug', fin: bad, q: 'Cineva derivează F ca să verifice o primitivă. Care linie conține prima greșeală?', lines: lines.concat(['F este o primitivă a lui f(x) = ' + join(w)]), bad: 2, why: 'Corect: F′(x) = ' + join(parts) + '. Greșeala este la ' + der(L[b].F) + ' = ' + L[b].f + '.', hint: 'Derivează fiecare termen separat.' };
  };
  /* afirmații teoretice; valoarea lor e scrisă încă o dată în check-parcurs.mjs (TF12) */
  h.TF = [['Orice funcție continuă pe un interval are primitive', 1], ['O funcție care are o primitivă are o infinitate de primitive', 1], ['Două primitive ale unei funcții pe un interval diferă printr-o constantă', 1], ['Graficele primitivelor se obțin unul din altul prin mutare pe verticală', 1], ['Dacă F este o primitivă a lui f, atunci F′ = f', 1], ['Dacă f este pozitivă pe un interval, primitivele ei cresc acolo', 1],
    ['O funcție are o singură primitivă', 0], ['Dacă F este o primitivă a lui f, atunci f′ = F', 0], ['Primitiva unui produs este produsul primitivelor', 0], ['Dacă F este o primitivă a lui f, atunci 2F este tot o primitivă a lui f, pentru orice f', 0], ['Funcția x^2 + x este o primitivă a lui 2x', 0], ['Toate primitivele unei funcții au aceeași valoare în 0', 0]];
  G.wFacts = function (R) { var A = [], B = []; h.TF.forEach(function (z) { (z[1] ? A : B).push({ t: z[0], tf: z[1] }); }); return swipe(R, 'Adevărat sau fals?', A, B, 'Dacă F este o primitivă a lui f, toate primitivele sunt F + C, cu C orice număr. Regula F′ = f le verifică pe toate.', 'Gândește-te la f(x) = 2x și la primitivele ei x^2 + C.'); };

  /* ================= 2.1 Semnul ∫ ================= */
  G.wNames = function (R, lvl) {
    var z = pr(R, 0, ['sin', 'cos', 'exp', 'pow']), P = [['C', 'constanta de integrare'], ['dx', 'arată variabila'], ['∫', 'semnul integralei']]; if (z.F === z.f) z = mk(R, 'sin', R.int(2, 5));
    return { t: 'match', kind: 'wnames', of: [z.f, z.F], q: 'Cum se numesc părțile egalității ' + TB(z) + '?', pairs: R.shuffle(P).slice(0, 2).concat([[z.f, 'funcția integrată'], [z.F, 'o primitivă']]), why: 'Sub semnul ∫ stă funcția pe care o integrăm. Rezultatul este o primitivă a ei, la care adunăm constanta C.', hint: 'Derivata rezultatului este funcția integrată.' };
  };
  G.wUndo = function (R, lvl) {
    var z = lvl > 1 ? mix(R, 1, null, 2) : pr(R, lvl), k = R.int(0, 1), d = k ? null : z.f;
    if (!k) return mcS(R, 'Cu ce este egală expresia?', z.f, [C(z.f), C(z.F), z.F].concat(z.F === z.f ? ['0', '1'] : []), { kind: 'wundo', of: 0, eq: '(' + int(z.f) + ')′', why: 'Întâi integrăm, apoi derivăm. Operațiile se anulează și rămâne exact funcția de la început, ' + z.f + '.', hint: 'Derivarea și integrarea sunt operații inverse.' });
    return mcS(R, 'Cu ce este egală expresia?', C(z.F), [z.F, z.f, C(z.f)].concat(z.F === z.f ? ['0', '1'] : []), { kind: 'wundo', of: 1, sameValueOk: true, eq: '∫ ' + der(z.F) + ' dx', why: 'Integrăm derivata lui ' + z.F + ', deci ajungem înapoi la ea. La integrare apare și **constanta C**.', hint: 'La integrare apare mereu o constantă.' });
  };
  G.wInt = function (R, lvl) { var z = pr(R, lvl, lvl ? undefined : ['pow', 'exp', 'sin', 'cos']); return mcS(R, 'Calculează integrala nedefinită.', C(z.F), z.wF.map(C), { kind: 'wint', eq: int(z.f), why: TB(z) + '. ' + WV(z), hint: 'Ce funcție are derivata ' + z.f + '?' }); };
  var iSwipe = h.iSwipe = function (R, lvl, ks, why, hint, mkz) { var A = [], B = []; for (var i = 0; i < 16; i++) { var z = mkz ? mkz(R, lvl) : pr(R, lvl, ks); if (i % 2) A.push({ t: TB(z) }); else B.push({ t: int(z.f) + ' = ' + C(R.pick(z.wF)) }); } return swipe(R, 'Egalitatea este adevărată?', A, B, why, hint); };
  G.wIntSwipe = function (R, lvl) { return iSwipe(R, lvl, ['pow', 'exp', 'sin', 'cos', 'ln'], 'Derivăm membrul drept. Trebuie să obținem funcția de sub integrală. De exemplu, ∫ cos x dx = sin x + C.', 'Derivează rezultatul.'); };
  G.wIntMem = function (R, lvl) { return { t: 'memory', kind: 'wpair', q: 'Găsește perechile: integrala și rezultatul ei.', pairs: prs(R, Math.min(lvl, 1), lvl ? 6 : 4, ['pow', 'exp', 'sin', 'cos', 'ln', 'pow']).map(function (z) { return [int(z.f), C(z.F)]; }), why: 'Rezultatul este corect dacă derivata lui este funcția de sub semnul ∫.', hint: 'Derivează rezultatele.' }; };

  /* ================= 2.2 Puterile lui x ================= */
  var PWF = '∫ x^n dx = {x^{n + 1}/n + 1} + C';
  var pwz = h.pwz = function (R, lvl) { var n = R.int(1, tier(lvl, 6, 9, 11)), a = tier(lvl, 1, R.int(1, 8), nz(R, -9, 12)), Fq = F(a, n + 1); return { n: n, a: a, k: 'pow', f: mono(a, n), F: mono(Fq, n + 1), wF: [mono(a * n, n - 1), mono(F(a, n), n + 1), mono(a === 1 ? 1 : a, n + 1), mono(a * (n + 1), n + 1)] }; };
  G.wPow = function (R, lvl) { var z = pwz(R, lvl); return mcS(R, 'Calculează integrala.', C(z.F), z.wF.map(C), { kind: 'wint', eq: int(z.f), why: 'Exponentul **crește cu 1**, apoi împărțim la exponentul nou, ' + (z.n + 1) + ': ' + TB(z) + '.', hint: PWF + '.' }); };
  G.wPowFill = function (R, lvl) {
    var n = R.int(2, 7), k = R.int(2, 9), a; if (k === n + 1) k = k === 9 ? 2 : k + 1; if (k === n) k = k > 8 ? 2 : k + 1; if (k === n + 1) k++; a = k * (n + 1);
    var e = R.pick(['∫ ' + a + px(n) + ' dx = ▢x^{▢} + C', '∫ ▢x^{▢} dx = ' + k + px(n + 1) + ' + C']), first = /dx = ▢/.test(e), t = first ? [k, n + 1, n, a] : [a, n, n + 1, k], o = fill(R, 'Completează egalitatea.', [e], t.concat(t.indexOf(k + 1) < 0 ? [k + 1] : [n + 3]), function (S) { return first ? +S[0] === k && +S[1] === n + 1 : +S[0] === a && +S[1] === n; }, 'Exponentul crește cu 1, apoi coeficientul se împarte la exponentul nou: ' + a + ' : ' + (n + 1) + ' = ' + k + '.', 'Derivează membrul drept și compară.');
    o.kind = 'wfill'; return o;
  };
  G.wPowCoef = function (R, lvl) { var z = pwz(R, Math.max(1, lvl)); return num('Ce număr lipsește?', int(z.f) + ' = ▢ · ' + px(z.n + 1) + ' + C', F(z.a, z.n + 1), 'Împărțim coeficientul la exponentul nou: ' + I(z.a) + ' : ' + (z.n + 1) + ' = ' + T(F(z.a, z.n + 1)) + '.', 'Care este exponentul nou?', { kind: 'wbox' }); };
  G.wPowSwipe = function (R, lvl) { return iSwipe(R, lvl, null, 'La integrare exponentul crește cu 1 și împărțim la exponentul nou. La derivare este invers: înmulțim și scădem 1.', 'Derivează rezultatul. Obții funcția integrată?', pwz); };
  G.wPowWheels = function (R, lvl) {
    var n = R.int(1, 5), k = R.int(1, tier(lvl, 3, 5, 8)), a = k * (n + 1), ns = some(R, function (i) { return i ? R.int(1, 6) : n; }, 4, String), as = some(R, function (i) { return i ? R.int(2, 12) * R.pick([1, 2]) : a; }, 4, String), rs = some(R, function (i) { return i ? (R.bool(0.3) ? '' : R.int(2, 9)) + 'x^' + R.int(2, 7) : (k === 1 ? '' : k) + 'x^' + (n + 1); }, 4, String);
    return { t: 'wheels', form: 'int', w: [R.shuffle(as).map(String), R.shuffle(ns).map(String), R.shuffle(rs)], q: 'Învârte roțile până când egalitatea este adevărată.', ans: '∫ ' + a + px(n) + ' dx = ' + C(mono(k, n + 1)), why: 'De exemplu, ∫ ' + a + px(n) + ' dx = ' + C(mono(k, n + 1)) + ', pentru că ' + a + ' : ' + (n + 1) + ' = ' + k + '.', hint: 'Alege rezultatul, apoi derivează-l.' };
  };
  G.wPowBug = function (R, lvl) {
    var n = R.int(2, 6), k = R.int(2, 6), a = k * (n + 1), b = R.int(1, 2), L, w = R.int(0, 1);
    if (b === 1) { var m = w ? n - 1 : n + 1, d = w ? n - 1 : n; L = [int(mono(a, n)), '= ' + a + ' · {' + px(m) + '/' + d + '} + C', '= ' + mono(F(a, d), m) + ' + C']; } else L = [int(mono(a, n)), '= ' + a + ' · {' + px(n + 1) + '/' + (n + 1) + '} + C', '= ' + mono(w ? k + 1 : a - n - 1, n + 1) + ' + C'];
    return { t: 'bug', kind: 'wbugi', q: 'Cineva calculează o integrală. Care linie conține prima greșeală?', lines: L, bad: b, why: 'Corect: ' + int(mono(a, n)) + ' = ' + a + ' · {' + px(n + 1) + '/' + (n + 1) + '} + C = ' + mono(k, n + 1) + ' + C.', hint: 'Exponentul nou este ' + n + ' + 1. La el împărțim.' };
  };

  /* ================= 2.3 Radicali și fracții ca puteri ================= */
  /* funcția scrisă cu radical sau fracție, exponentul ei, scrierea primitivei */
  var RT = h.RT = function (R, lvl) {
    var n = R.int(2, 5), L = [
      { t: '√x', e: F(1, 2), G: '{2/3}x√x' }, { t: '{1/x^' + n + '}', e: F(-n), G: '−{1/' + (n - 1) + px(n - 1) + '}' }, { t: 'x√x', e: F(3, 2), G: '{2/5}x^2√x' }, { t: '{1/√x}', e: F(-1, 2), G: '2√x' },
      { t: '³√x', e: F(1, 3), G: '{3/4}x · ³√x' }, { t: '³√[x^2]', e: F(2, 3), G: '{3/5}x · ³√[x^2]' }, { t: 'x^2√x', e: F(5, 2), G: '{2/7}x^3√x' }, { t: '{1/³√x}', e: F(-1, 3), G: '{3/2} · ³√[x^2]' }, { t: '⁴√x', e: F(1, 4), G: '{4/5}x · ⁴√x' }, { t: '{1/x√x}', e: F(-3, 2), G: '−{2/√x}' }];
    var z = R.pick(L.slice(0, tier(lvl, 4, 7, 10))); z.G = z.G.replace('{1/1x}', '{1/x}'); return z;
  };
  G.wAsPow = function (R, lvl) { var L = some(R, function () { return RT(R, lvl); }, 4, function (z) { return z.t; }); return { t: 'match', kind: 'weqm', q: 'Scrie fiecare funcție ca o putere a lui x, cu x > 0.', pairs: L.map(function (z) { return [z.t, px(z.e)]; }), why: 'Un radical de ordin n înseamnă exponentul {1/n}. O putere de la numitor are exponent negativ.', hint: '√x = x^{1/2} și {1/x^2} = x^{−2}.' }; };
  var e1 = function (z) { return PM.add(z.e, F(1)); };
  G.wRootInt = function (R, lvl) {
    var z = RT(R, lvl), q = e1(z), k = PM.div(F(1), q);
    return mcS(R, 'Calculează integrala. Aici x > 0.', C(mono(k, q)), [C(mono(1, q)), C(mono(q, q)), C(mono(z.e, PM.sub(z.e, F(1)))), C(mono(PM.neg(k), q))], { kind: 'wint', pos: true, eq: int(z.t), why: z.t + ' = ' + px(z.e) + '. Exponentul nou este ' + T(z.e) + ' + 1 = ' + T(q) + ', iar împărțirea la ' + T(q) + ' înseamnă înmulțire cu ' + T(k) + '. Deci ' + int(px(z.e)) + ' = ' + C(mono(k, q)) + '.', hint: 'Scrie întâi funcția ca putere a lui x.' });
  };
  G.wRootBack = function (R, lvl) {
    var z = RT(R, lvl), ok = C(z.G), W = [], g = 0; while (W.length < 3 && g++ < 60) { var y = RT(R, 2); if (!PM.eq(y.e, z.e) && W.indexOf(C(y.G)) < 0) W.push(C(y.G)); }
    return mcS(R, 'Calculează integrala. Aici x > 0.', ok, W, { kind: 'wint', pos: true, eq: int(z.t), why: int(px(z.e)) + ' = ' + C(mono(PM.div(F(1), e1(z)), e1(z))) + '. Scris ca la început, fără exponenți negativi sau fracționari: ' + C(z.G) + '.', hint: 'Treci la puteri, integrează, apoi scrie din nou cu radicali sau fracții.' });
  };
  G.wRootNum = function (R, lvl) { var z = RT(R, lvl), q = e1(z); return num('Ce exponent apare după integrare? Aici x > 0.', int(z.t) + ' = k · x^{▢} + C', q, z.t + ' = ' + px(z.e) + ', iar la integrare exponentul crește cu 1: ' + T(z.e) + ' + 1 = ' + T(q) + '.', 'Scrie funcția ca putere a lui x.', { kind: 'wexpn' }); };
  G.wRootSteps = function (R, lvl) {
    var z; do { z = RT(R, lvl); } while (z.e.d === 1 && z.e.n === -1); var q = e1(z), k = PM.div(F(1), q);
    return Object.assign(orderQ('Calculăm ' + int(z.t) + ', unde x > 0. Pune pașii în ordine.', ['= ' + int(px(z.e)), '= ' + (q.d > 1 ? px(q) + ' : ' + (q.n < 0 ? '(' + T(q) + ')' : T(q)) : '{' + px(q) + '/' + T(q) + '}') + ' + C', '= ' + C(mono(k, q)), '= ' + C(z.G)].filter(function (t, i, L) { return L.indexOf(t) === i; }), 'Scriem funcția ca putere, mărim exponentul cu 1, împărțim la el, apoi revenim la scrierea obișnuită.', 'Începe cu scrierea ca putere a lui x.'), { kind: 'wsteps', of: z.t, pos: true });
  };
  G.wRootSwipe = function (R, lvl) { return iSwipe(R, lvl, null, 'Scriem funcția ca putere a lui x. De exemplu, {1/x^2} = x^{−2}, iar ∫ x^{−2} dx = −{1/x} + C.', 'Derivează rezultatul. Aici x > 0.', function (R, lvl) { var z = RT(R, lvl), q = e1(z), k = PM.div(F(1), q); return { f: z.t, F: mono(k, q), wF: [mono(1, q), mono(PM.neg(k), q), mono(q, q)].filter(function (t) { return t !== mono(k, q); }) }; }); };

  /* ================= 3 Tabelul integralelor ================= */
  var TA = ['exp', 'ln', 'ax', 'pow', 'rt'], TBk = ['sin', 'cos', 'tg', 'ctg'];
  /* formulele cu a^2: fiecare cu scrierea, rezultatul și greșeli */
  var TC = h.TC = function (R, lvl, ks) {
    var a = R.int(2, 9), A = a * a, k = ks ? R.pick(ks) : R.int(0, tier(lvl, 2, 4, 6)), q = '{x/' + a + '}';
    return [
      { f: '{1/1 + x^2}', F: 'arctg x', wF: ['arcsin x', 'ln (1 + x^2)', 'tg x'] }, { f: '{1/√[1 − x^2]}', F: 'arcsin x', wF: ['arctg x', 'ln |1 − x^2|', '√[1 − x^2]'] },
      { f: '{1/' + A + ' + x^2}', F: '{1/' + a + '} arctg ' + q, wF: ['arctg ' + q, '{1/' + a + '} arcsin ' + q, '{1/' + A + '} arctg ' + q] }, { f: '{1/√[' + A + ' − x^2]}', F: 'arcsin ' + q, wF: ['{1/' + a + '} arcsin ' + q, '{1/' + a + '} arctg ' + q, 'arcsin {x/' + A + '}'] },
      { f: '{1/√[x^2 + ' + A + ']}', F: 'ln (x + √[x^2 + ' + A + '])', wF: ['arcsin ' + q, '√[x^2 + ' + A + ']', '{1/' + a + '} arctg ' + q] }, { f: '{1/' + A + ' − x^2}', F: '{1/' + 2 * a + '} ln |{' + a + ' + x/' + a + ' − x}|', wF: ['{1/' + a + '} arctg ' + q, 'ln |' + A + ' − x^2|', '{1/' + a + '} ln |{' + a + ' + x/' + a + ' − x}|'] },
      { f: '{1/√[x^2 − ' + A + ']}', F: 'ln |x + √[x^2 − ' + A + ']|', wF: ['arcsin ' + q, '√[x^2 − ' + A + ']', '{1/' + a + '} arcsin ' + q] }
    ].map(function (z, i) { z.i = i; z.a = a; return z; })[k];
  };
  var tabMc = function (z, R, hint) { return mcS(R, R.pick(['Calculează integrala.', 'Alege rezultatul corect.']), C(z.F), z.wF.map(C), { kind: 'wint', eq: int(z.f), why: TB(z) + '. ' + WV(z), hint: hint }); };
  G.wTabA = function (R, lvl) { return tabMc(pr(R, lvl, ['exp', 'ln', 'ax', 'ax', 'ln']), R, 'Ce funcție are derivata egală cu funcția integrată?'); };
  G.wTabAMem = function (R, lvl) { return { t: 'memory', kind: 'wpair', q: 'Găsește perechile: integrala și rezultatul ei.', pairs: prs(R, 1, lvl ? 6 : 4, ['exp', 'ln', 'ax', 'ax', 'rt', 'pow']).map(function (z) { return [int(z.f), C(z.F)]; }), why: 'Reține: ∫ e^x dx = e^x + C, ∫ {1/x} dx = ln |x| + C, iar la ∫ a^x dx împărțim la ln a.', hint: 'La a^x apare ln a la numitor.' }; };
  G.wTabASwipe = function (R, lvl) { return iSwipe(R, Math.max(lvl, 1), ['exp', 'ln', 'ax', 'rt', 'inv'], 'La derivarea lui a^x înmulțim cu ln a, deci la integrare împărțim la ln a. Integrala lui {1/x} este ln |x| + C.', 'Derivează rezultatul.'); };
  G.wLnFill = function (R, lvl) {
    var k = R.int(0, 1), a = R.int(2, 9), b = R.int(2, 9), e, t, f, w; if (a === b) b = a === 9 ? 2 : a + 1;
    if (!k) { e = '∫ (▢^x + {▢/x}) dx = {' + a + '^x/ln ' + a + '} + ' + b + ' ln |x| + C'; f = function (S) { return +S[0] === a && +S[1] === b; }; t = [a, b, a + b, a + 10]; w = 'Derivata lui {' + a + '^x/ln ' + a + '} este ' + a + '^x, iar derivata lui ' + b + ' ln |x| este {' + b + '/x}.'; }
    else { e = '∫ (' + a + 'e^x + {' + b + '/x}) dx = ▢e^x + ▢ ln |x| + C'; f = function (S) { return +S[0] === a && +S[1] === b; }; t = [a, b, a * b === a + b ? a * b + 1 : a * b, 1]; w = 'Coeficienții rămân aceiași: ∫ ' + a + 'e^x dx = ' + a + 'e^x + C și ∫ {' + b + '/x} dx = ' + b + ' ln |x| + C.'; }
    var o = fill(R, 'Completează egalitatea.', [e], t, f, w, 'Derivează membrul drept.'); o.kind = 'wfill'; return o;
  };
  /* bingo: 9 rezultate pe tablă, integralele se strigă pe rând; ultima strigare completează o linie */
  var LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  var bingo = h.bingo = function (R, L, why, hint) {
    L = R.shuffle(L).slice(0, 9); var ln = R.pick(LN), ot = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8].filter(function (i) { return ln.indexOf(i) < 0; })), C0 = [], g = 0;
    do { ot = R.shuffle(ot); C0 = R.shuffle(ln.slice(0, 2).concat(ot.slice(0, 2))).concat([ln[2]]); g++; } while (g < 60 && LN.some(function (l) { return l.every(function (i) { return C0.slice(0, 4).indexOf(i) >= 0; }); }));
    return { t: 'bingo', q: 'Bingo! Atinge rezultatul fiecărei integrale până se completează o linie.', cells: L.map(function (z) { return z.F; }), calls: C0.map(function (i) { return { f: int(L[i].f), k: i }; }), why: why, hint: hint };
  };
  var uniqF = function (L) { var u = {}; return L.filter(function (z) { if (u[z.F] || u[z.f]) return false; u[z.F] = u[z.f] = 1; return true; }); };
  G.wBingoA = function (R, lvl) { var L = prs(R, 1, 9, ['exp', 'ln', 'ax', 'pow', 'rt', 'sin', 'cos', 'ax', 'pow']); return bingo(R, L, 'Fiecare rezultat se verifică prin derivare. Constanta C nu este scrisă pe tablă, dar ea apare mereu.', 'Ce funcție are derivata cerută?'); };
  G.wTabB = function (R, lvl) { return tabMc(pr(R, lvl, TBk), R, 'Derivata lui sin x este cos x, iar a lui cos x este −sin x.'); };
  G.wTabBMatch = function (R, lvl) { var c = function () { return lvl ? R.int(1, 6) : 1; }; return { t: 'match', kind: 'wpairF', q: 'Unește integrala cu rezultatul ei.', pairs: R.shuffle(TBk).map(function (k) { var z = mk(R, k, c()); return [int(z.f), C(z.F)]; }), why: '∫ sin x dx = −cos x + C și ∫ {1/sin^2 x} dx = −ctg x + C: aici apare minus. La cos x și la {1/cos^2 x} nu apare.', hint: 'Derivează rezultatele din dreapta.' }; };
  G.wTabBSwipe = function (R, lvl) { return iSwipe(R, lvl, TBk, 'Minus apare la ∫ sin x dx = −cos x + C și la ∫ {1/sin^2 x} dx = −ctg x + C.', 'Ai grijă la semnul minus.'); };
  G.wBingoB = function (R, lvl) { var L = []; ['sin', 'cos', 'tg', 'ctg', 'sin', 'cos', 'tg', 'ctg', 'exp'].forEach(function (k, i) { var c = i < 4 ? 1 : R.int(2, lvl ? 7 : 4); L.push(mk(R, k, lvl > 1 && R.bool(0.3) ? -c : c)); }); L = uniqF(L); while (L.length < 9) { L.push(mk(R, R.pick(TBk), R.int(8, 12))); L = uniqF(L); } return bingo(R, L, 'Semnul minus apare la sin x și la {1/sin^2 x}. Derivata rezultatului trebuie să fie funcția integrată.', 'Derivează rezultatele care se potrivesc.'); };
  G.wTrigLadder = function (R, lvl) {
    var c = R.int(1, 5), L = ['sin x', '−cos x', '−sin x', 'cos x'], k = R.int(0, 3), o = [0, 1, 2, 3].map(function (i) { return sc(c, L[(k + i) % 4]); });
    return orderQ('Începe cu **' + o[0] + '**. Fiecare funcție este o **primitivă** a celei dinaintea ei.', o, 'Integrăm pe rând: sin x, −cos x, −sin x, cos x, apoi din nou sin x. După patru integrări ne întoarcem de unde am plecat.', 'O primitivă a lui sin x este −cos x.');
  };
  G.wTabC = function (R, lvl) { return tabMc(TC(R, lvl), R, 'Uită-te dacă apare radical și ce semn are x^2.'); };
  G.wTabCNum = function (R, lvl) {
    var z = TC(R, 2, [2, 3, 5]), A = z.a * z.a, e, q = z.i === 2 ? R.int(0, 1) : 0, v = z.a;
    if (z.i === 2) e = q ? int(z.f) + ' = {1/' + z.a + '} arctg {x/▢} + C' : int(z.f) + ' = {1/▢} arctg {x/' + z.a + '} + C'; else if (z.i === 3) e = int(z.f) + ' = arcsin {x/▢} + C'; else { e = int(z.f) + ' = {1/▢} ln |{' + z.a + ' + x/' + z.a + ' − x}| + C'; v = 2 * z.a; }
    return num('Ce număr lipsește?', e, v, TB(z) + '. Aici ' + A + ' = ' + z.a + '^2, deci a = ' + z.a + '.', 'Scrie ' + A + ' ca a^2.', { kind: 'wbox' });
  };
  G.wTabCBins = function (R, lvl) {
    var L = some(R, function (i) { var k = [2, 3, 4][i < 3 ? i : R.int(0, 2)], z = TC(R, 2, k === 2 ? [0, 2] : k === 3 ? [1, 3] : lvl ? [4, 5, 6] : [4, 5]); return { t: z.f, b: k - 2 }; }, 6, function (z) { return z.t; });
    return { t: 'bins', kind: 'wtc', q: 'Ce funcție apare în rezultatul integralei?', bins: [{ l: 'arctg', s: '' }, { l: 'arcsin', s: '' }, { l: 'ln', s: '' }], items: R.shuffle(L), why: 'Fără radical și cu plus: **arctg**. Cu radical și cu minus în fața lui x^2: **arcsin**. În celelalte cazuri apare **ln**.', hint: 'Este radical? Ce semn are x^2?' };
  };
  G.wTabCFill = function (R, lvl) {
    var a = R.int(2, 9), A = a * a, k = R.int(0, 1), o = fill(R, 'Completează egalitatea.', [k ? '∫ {1/√[▢ − x^2]} dx = arcsin {x/▢} + C' : '∫ {1/▢ + x^2} dx = {1/▢} arctg {x/' + a + '} + C'], [A, a, 2 * a, A + 1, a + 1].filter(function (x, i, L) { return L.indexOf(x) === i; }), function (S) { return +S[0] === A && +S[1] === a; }, (k ? '∫ {1/√[' + A + ' − x^2]} dx = arcsin {x/' + a + '} + C' : '∫ {1/' + A + ' + x^2} dx = {1/' + a + '} arctg {x/' + a + '} + C') + ', pentru că ' + A + ' = ' + a + '^2.', 'În integrală apare a^2, în rezultat apare a.'); o.kind = 'wfill'; return o;
  };
  G.wBingoC = function (R, lvl) { var L = [], g = 0; while (L.length < 9 && g++ < 300) { L.push(TC(R, 2, lvl ? [0, 1, 2, 3, 3, 2] : [0, 1, 2, 3])); L = uniqF(L); } return bingo(R, L, 'La {1/a^2 + x^2} apare {1/a} arctg {x/a}, iar la {1/√[a^2 − x^2]} apare arcsin {x/a}.', 'Scrie numărul de sub linie ca a^2.'); };

  /* ================= 4.1 Sumă și factor constant ================= */
  var SK = ['pow', 'exp', 'sin', 'cos', 'ln', 'tg', 'rt', 'atg'];
  G.wSum = function (R, lvl) { var z = R.bool(0.4) ? null : mix(R, lvl, SK.slice(0, tier(lvl, 4, 6, 8))), P; if (!z) { P = rp(R, lvl, 3); var q = pI(P); z = { f: pt(P), F: pt(q), wF: [pt(pD(P)), pt(q.map(function (x, i) { return i ? x : [PM.mul(x[0], F(2)), x[1]]; })), pt(q.map(function (x, i) { return i === 1 ? [PM.neg(x[0]), x[1]] : x; })), pt(P.map(function (x) { return [x[0], PM.add(x[1], F(1))]; }))].filter(function (t) { return t && t !== pt(q); }) }; } return mcS(R, 'Calculează integrala.', C(z.F), z.wF.map(C), { kind: 'wint', eq: int(z.f), why: 'Integrăm **fiecare termen** separat, iar coeficienții rămân în față. La final scriem un singur C: ' + TB(z) + '.', hint: 'Integrala unei sume este suma integralelor.' }); };
  G.wSumFill = function (R, lvl) {
    var n = R.int(2, 5), k = R.int(2, 7), b = R.int(2, 9), a = k * (n + 1); while (b === k) b = R.int(2, 9); var g = R.pick([['e^x', 'e^x', ''], [' cos x', ' sin x', ' '], ['{/x}', ' ln |x|', ' ']]), f1 = g[0] === '{/x}' ? '{' + b + '/x}' : b + g[0];
    var o = fill(R, 'Completează rezultatul.', ['∫ (' + a + px(n) + ' + ' + f1 + ') dx = ▢' + px(n + 1) + ' + ▢' + g[1] + ' + C'], [k, b, a, b === 2 ? 1 : 2 * b, k + 1].filter(function (x, i, L) { return L.indexOf(x) === i; }), function (S) { return +S[0] === k && +S[1] === b; }, 'Primul coeficient: ' + a + ' : ' + (n + 1) + ' = ' + k + '. Al doilea rămâne ' + b + '.', 'La puteri împărțim la exponentul nou.'); o.kind = 'wfill'; return o;
  };
  G.wSumCoef = function (R, lvl) {
    var P = rp(R, Math.max(lvl, 1), 3), q = pI(P), x = R.int(1, 2); return num('F este primitiva funcției f cu **F(0) = 0**. Cât este F(' + x + ')?', 'f(x) = ' + pt(P), pv(q, x), 'F(x) = ' + pt(q) + ', fără alt termen, pentru că F(0) = 0. Deci F(' + x + ') = ' + T(pv(q, x)) + '.', 'Integrează fiecare termen, apoi pune ' + x + ' în locul lui x.', { kind: 'wf0' });
  };
  G.wSumSwipe = function (R, lvl) {
    var a = R.int(2, 5), L = [['∫ f(x) dx + ∫ g(x) dx = ∫ (f(x) + g(x)) dx', 1], ['∫ ' + a + 'f(x) dx = ' + a + ' ∫ f(x) dx', 1], ['∫ (f(x) − g(x)) dx = ∫ f(x) dx − ∫ g(x) dx', 1], ['∫ f(x) · g(x) dx = ∫ f(x) dx · ∫ g(x) dx', 0], ['∫ x f(x) dx = x ∫ f(x) dx', 0], ['∫ (f(x) + ' + a + ') dx = ∫ f(x) dx + ' + a, 0], ['(∫ f(x) dx)′ = f(x)', 1], ['∫ f(x) dx = f′(x) + C', 0]];
    var A = [], B = []; L.forEach(function (z) { (z[1] ? A : B).push({ t: z[0], fg: 1 }); }); return swipe(R, 'Adevărat pentru orice funcții continue f și g?', A, B, 'Sumele și factorii **constanți** ies din integrală. Produsele nu: ∫ x · x dx nu este egal cu {x^2/2} · {x^2/2}.', 'Încearcă cu f(x) = x și g(x) = 1.');
  };
  G.wSumBug = function (R, lvl) {
    var L = mix(R, Math.min(1, lvl), ['pow', 'sin', 'cos', 'exp', 'ln'], 2).L, b = R.int(0, 1), f = L.map(function (z) { return z.f; }), w = L.map(function (z, i) { return i === b ? z.wF[1] === z.F ? z.wF[0] : z.wF[0] : z.F; }), sg = function (t) { return t.charAt(0) === '−' ? '− ∫ ' + t.slice(1) + ' dx' : '+ ∫ ' + t + ' dx'; };
    return { t: 'bug', kind: 'wbugi', q: 'Cineva calculează o integrală. Care linie conține prima greșeală?', lines: [int(join(f)), '= ∫ ' + f[0] + ' dx ' + sg(f[1]), '= ' + C(join(w))], bad: 2, why: 'Corect: ' + int(join(f)) + ' = ' + C(join(L.map(function (z) { return z.F; }))) + '. Greșeala este la ' + int(L[b].f) + ' = ' + C(L[b].F) + '.', hint: 'Derivează fiecare termen din ultima linie.' };
  };
  G.wSumSteps = function (R, lvl) {
    var n = R.int(2, 4), k = R.int(2, 5), b = R.int(2, 6), a = k * (n + 1), g = R.pick([['e^x', 'e^x', ''], ['cos x', 'sin x', ' '], ['{1/x}', 'ln |x|', ' ']]);
    return Object.assign(orderQ('Calculăm ' + int(a + px(n) + ' + ' + sc(b, g[0])) + '. Pune pașii în ordine.', ['= ∫ ' + a + px(n) + ' dx + ∫ ' + sc(b, g[0]) + ' dx', '= ' + a + ' ∫ ' + px(n) + ' dx + ' + b + ' ∫ ' + g[0] + ' dx', '= ' + a + ' · {' + px(n + 1) + '/' + (n + 1) + '} + ' + b + g[2] + g[1] + ' + C', '= ' + k + px(n + 1) + ' + ' + b + g[2] + g[1] + ' + C'], 'Despărțim suma, scoatem factorii constanți, folosim tabelul, apoi simplificăm.', 'Întâi despărțim în două integrale.'), { kind: 'wsteps', of: a + px(n) + ' + ' + sc(b, g[0]) });
  };

  /* ================= 4.2 Întâi prelucrăm ================= */
  /* z: funcția, forma desfăcută, primitiva */
  var SPL = h.SPL = function (R, lvl) {
    var a = R.int(2, 6), b = R.int(1, 7), s = R.sign(), sg = s < 0 ? ' − ' : ' + ', k = R.int(0, tier(lvl, 2, 4, 6)), P;
    if (k === 0) { var n = R.int(2, 4); P = [[1, n], [s * a, 2], [b, 1]].filter(function (z) { return z[1] !== n || z[0] === 1; }); if (n === 2) P = [[1, 2], [b, 1]]; return { f: '{' + pt(P) + '/x}', g: pt(P.map(function (z) { return [z[0], z[1] - 1]; })), F: pt(pI(P.map(function (z) { return [F(z[0]), F(z[1] - 1)]; }))) }; }
    if (k === 1) { P = [[F(1), F(2)], [F(2 * s * a), F(1)], [F(a * a), F(0)]]; return { f: '(x' + sg + a + ')^2', g: pt(P), F: pt(pI(P)) }; }
    if (k === 2) { P = [[F(1), F(2)], [F(s * a), F(1)]]; return { f: 'x(x' + sg + a + ')', g: pt(P), F: pt(pI(P)) }; }
    if (k === 3) return { f: '{x^2 + ' + b + '/x}', g: 'x + {' + b + '/x}', F: '{x^2/2} + ' + sc(b, 'ln |x|') };
    if (k === 4) { P = [[F(1), F(2)], [F(a - b), F(1)], [F(-a * b), F(0)]].filter(function (z) { return z[0].n; }); return { f: '(x + ' + a + ')(x − ' + b + ')', g: pt(P), F: pt(pI(P)) }; }
    if (k === 5) return { f: '{x + ' + b + '/√x}', g: 'x^{1/2} + ' + (b === 1 ? '' : b) + 'x^{−1/2}', F: '{2/3}x√x + ' + 2 * b + '√x', pos: true };
    return { f: '{x^2/x^2 + 1}', g: '1 − {1/x^2 + 1}', F: 'x − arctg x' };
  };
  var splW = function (R, z) { var W = [], g = 0; while (W.length < 4 && g++ < 80) { var t = R.pick([z.F.replace(/ [+−] /, function (q) { return q === ' + ' ? ' − ' : ' + '; }), z.g, z.F.replace(/\/(\d)\}/, function (_, d) { return '/' + (+d + 1) + '}'; }), z.F.replace(/^\{?x\^(\d)/, function (q, d) { return q.replace(d, +d + 1); }), SPL(R, 2).F, z.F + ' + x']); if (t !== z.F && W.indexOf(t) < 0) W.push(t); } return W; };
  G.wSplit = function (R, lvl) { var z = SPL(R, lvl); return mcS(R, 'Calculează integrala.' + (z.pos ? ' Aici x > 0.' : ''), C(z.F), splW(R, z).map(C), { kind: 'wint', pos: z.pos, eq: int(z.f), why: 'Scriem întâi funcția ca sumă: ' + z.f + ' = ' + z.g + '. Apoi ' + int(z.g) + ' = ' + C(z.F) + '.', hint: 'Desfă parantezele sau împarte fiecare termen.' }); };
  G.wSplitMatch = function (R, lvl) { var L = some(R, function () { return SPL(R, Math.max(lvl, 1)); }, 4, function (z) { return z.g.length > 24 ? 'x' : z.g; }); return { t: 'match', kind: 'weqm', q: 'Unește fiecare funcție cu forma ei ușor de integrat.', pairs: L.map(function (z) { return [z.f, z.g]; }), why: 'Desfacem parantezele, iar la fracții împărțim fiecare termen de la numărător.', hint: '{a + b/x} = {a/x} + {b/x}.' }; };
  G.wSplitSteps = function (R, lvl) { var z; do { z = SPL(R, lvl); } while (/arctg|√/.test(z.F) && lvl < 2); var T1 = z.g.split(/ (?=[+−] (?![^{]*\}))/), s = T1.map(function (t, i) { var q = t.replace(/^[+−] /, ''); return (i ? t.charAt(0) + ' ' : '') + int(q); }).join(' '); return Object.assign(orderQ('Calculăm ' + int(z.f) + (z.pos ? ', unde x > 0' : '') + '. Pune pașii în ordine.', ['= ' + int(z.g), '= ' + s, '= ' + C(z.F)], 'Întâi transformăm funcția într-o sumă, apoi integrăm fiecare termen.', 'Ultimul pas este rezultatul, cu + C.'), { kind: 'wsteps', of: z.f, pos: z.pos }); };
  G.wSplitFirst = function (R, lvl) {
    var z = SPL(R, lvl), a = R.int(2, 6), W = some(R, function () { return SPL(R, 2).g; }, 6, String).filter(function (g) { return g !== z.g; }); if (/\)\^2$/.test(z.f)) { var n = /(\d+)\)/.exec(z.f)[1]; W.unshift('x^2' + (/−/.test(z.f) ? ' − ' : ' + ') + n * n); } if (/^\{.*\/x\}$/.test(z.f)) W.unshift(z.f.slice(1, -3)); return mcS(R, 'Cum scriem funcția ca să o putem integra ușor?' + (z.pos ? ' Aici x > 0.' : ''), z.g, W, { kind: 'wsame', eq: 'f(x) = ' + z.f, pos: z.pos, why: z.f + ' = ' + z.g + '. Acum fiecare termen este în tabel.', hint: 'Verifică variantele pentru x = 1.' });
  };

  /* ================= 4.3 Formule trigonometrice ================= */
  var TR = h.TR = function (R, lvl) {
    return R.pick([{ f: 'tg^2 x', g: '{1/cos^2 x} − 1', F: 'tg x − x' }, { f: 'sin^2 x', g: '{1 − cos 2x/2}', F: '{x/2} − {1/4} sin 2x' }, { f: 'cos^2 x', g: '{1 + cos 2x/2}', F: '{x/2} + {1/4} sin 2x' }, { f: 'ctg^2 x', g: '{1/sin^2 x} − 1', F: '−ctg x − x' }, { f: 'sin x cos x', g: '{1/2} sin 2x', F: '−{1/4} cos 2x' }, { f: '{1/sin^2 x cos^2 x}', g: '{1/cos^2 x} + {1/sin^2 x}', F: 'tg x − ctg x' }, { f: '{cos 2x/cos^2 x}', g: '2 − {1/cos^2 x}', F: '2x − tg x' }, { f: '(sin x + cos x)^2', g: '1 + sin 2x', F: 'x − {1/2} cos 2x' }, { f: 'sin^2 {x/2}', g: '{1 − cos x/2}', F: '{x/2} − {1/2} sin x' }, { f: 'cos^2 {x/2}', g: '{1 + cos x/2}', F: '{x/2} + {1/2} sin x' }].slice(0, tier(lvl, 5, 8, 10)));
  };
  G.wTrig = function (R, lvl) { var z = TR(R, lvl), W = some(R, function () { return TR(R, 2).F; }, 7, String).filter(function (t) { return t !== z.F; }); W.unshift(z.F.replace(/ ([+−]) /, function (_, q) { return q === '+' ? ' − ' : ' + '; })); W = W.filter(function (t) { return t !== z.F; }); return mcS(R, 'Calculează integrala.', C(z.F), W.map(C), { kind: 'wint', eq: int(z.f), why: 'Folosim formula ' + z.f + ' = ' + z.g + '. Apoi ' + int(z.g) + ' = ' + C(z.F) + '.', hint: 'Transformă funcția cu o formulă trigonometrică.' }); };
  G.wTrigMatch = function (R, lvl) { return { t: 'match', kind: 'weqm', q: 'Unește expresiile egale.', pairs: some(R, function () { return TR(R, lvl); }, 4, function (z) { return z.f; }).map(function (z) { return [z.f, z.g]; }), why: 'Din sin^2 x + cos^2 x = 1 și din formulele pentru cos 2x obținem forme care se integrează ușor.', hint: 'cos 2x = 1 − 2 sin^2 x = 2 cos^2 x − 1.' }; };
  G.wTrigSwipe = function (R, lvl) { var A = [], B = [], i; for (i = 0; i < 16; i++) { var z = TR(R, lvl), y = TR(R, lvl), k = R.bool(); if (i % 2) A.push({ t: k ? z.f + ' = ' + z.g : int(z.f) + ' = ' + C(z.F) }); else if (y.f !== z.f) B.push({ t: k ? z.f + ' = ' + y.g : int(z.f) + ' = ' + C(y.F) }); } return swipe(R, 'Egalitatea este adevărată?', A, B, 'sin^2 x și cos^2 x se scriu cu ajutorul lui cos 2x, iar tg^2 x = {1/cos^2 x} − 1.', 'Verifică pentru x = 0, dacă se poate, sau derivează.'); };
  G.wTrigSteps = function (R, lvl) { var z = R.pick([{ f: 'sin^2 x', s: ['= ∫ {1 − cos 2x/2} dx', '= {1/2} ∫ 1 dx − {1/2} ∫ cos 2x dx', '= {x/2} − {1/2} · {sin 2x/2} + C', '= {x/2} − {1/4} sin 2x + C'] }, { f: 'cos^2 x', s: ['= ∫ {1 + cos 2x/2} dx', '= {1/2} ∫ 1 dx + {1/2} ∫ cos 2x dx', '= {x/2} + {1/2} · {sin 2x/2} + C', '= {x/2} + {1/4} sin 2x + C'] }, { f: 'tg^2 x', s: ['= ∫ {sin^2 x/cos^2 x} dx', '= ∫ {1 − cos^2 x/cos^2 x} dx', '= ∫ ({1/cos^2 x} − 1) dx', '= tg x − x + C'] }, { f: 'ctg^2 x', s: ['= ∫ {cos^2 x/sin^2 x} dx', '= ∫ {1 − sin^2 x/sin^2 x} dx', '= ∫ ({1/sin^2 x} − 1) dx', '= −ctg x − x + C'] }]); return Object.assign(orderQ('Calculăm ' + int(z.f) + '. Pune pașii în ordine.', z.s, 'Transformăm funcția cu o formulă, despărțim integrala și folosim tabelul.', 'Primul pas este formula trigonometrică.'), { kind: 'wsteps', of: z.f }); };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);
