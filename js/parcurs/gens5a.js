/* ============================================================
   Parcurs: generatoare pentru clasa a 5-a, capitolul 1 (Numere naturale), temele 1 - 4.
   Ordinea și noțiunile sunt cele din manual, exercițiile sunt proprii. Se adaugă în același obiect G din gens.js; numele încep cu c5.
   Tipurile noi (abac, safe, hilo, pay, share, target, paren, cols, flag, bulbs, table) sunt descrise în games5.js; ajutoarele sunt în PG.h5.
   Numerele de la 10 000 în sus se scriu pe clase (gs), cu un spațiu care nu se rupe.
   ============================================================ */
(function (root) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports;
  var PM = node ? require('./lib.js') : root.PM;
  var PG = node ? require('./gens8b.js') : root.PG;
  var G = PG.G, tier = PG.tier, mcS = PG.helpers.mcS, H = PG.h9, X = PG.h8, F = PM.F, gs = PM.gs, pl = PM.pl;
  var some = H.some, maze = H.maze, memory = H.memory, orderQ = H.orderQ, multi = H.multi;
  var h = PG.h5 = {};

  /* ---------- ajutoare ---------- */
  /* cartonașe adevărat / fals; dacă ies prea puține scrieri diferite, null (generatorul mai încearcă o dată) */
  var swipe = h.swipe = function (R, q, T, W, why, hint) { var u = function (L) { var s = {}; L.forEach(function (x) { s[x.t] = 1; }); return Object.keys(s).length; }, a = u(T), b = u(W); return a < 2 || b < 2 || a + b < 6 ? null : H.swipe(R, q, T, W, why, hint); };
  var U1 = ['', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă'], T1 = ['zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'], Z1 = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
  function w3(n, fem) {   /* 1 - 999 în cuvinte; fem: o mie, două mii */
    var o = [], s = Math.floor(n / 100), r = n % 100, u = function (d) { return d === 1 ? (fem === 2 ? 'una' : 'unu') : d === 2 ? (fem ? 'două' : 'doi') : U1[d]; };
    if (s) o.push(s === 1 ? 'o sută' : (s === 2 ? 'două' : U1[s]) + ' sute');
    if (r >= 20) o.push(Z1[Math.floor(r / 10)] + (r % 10 ? ' și ' + u(r % 10) : '')); else if (r >= 10) o.push(r === 12 && fem ? 'douăsprezece' : T1[r - 10]); else if (r) o.push(u(r));
    return o.join(' ');
  }
  h.words = function (n) {
    if (n === 0) return 'zero';
    var o = [], cl = function (g, one, many, fem) { if (!g) return; var r = g % 100; o.push(g === 1 ? one : w3(g, fem) + (r === 0 || r >= 20 ? ' de ' : ' ') + many); };
    cl(Math.floor(n / 1e6), 'un milion', 'milioane', 1); cl(Math.floor(n / 1000) % 1000, 'o mie', 'mii', 2); if (n % 1000) o.push(w3(n % 1000, 0)); return o.join(' ');
  };
  /* valoarea unei expresii (text sau listă de semne) cu numere naturale: null dacă un pas nu dă număr natural; free = fără această limită */
  h.ev = function (x, free) {
    var T = String(x.join ? x.join(' ') : x).match(/\d+(?:\u00a0\d{3})*|\^\{?\d+\}?|[+−·:()\[\]⟨⟩]/g) || [], i = 0, ok = function (v) { if (v === null || !isFinite(v) || (!free && (v < 0 || v !== Math.floor(v)))) throw 0; return v; };
    function at() { var t = T[i++], v; if (t === '(' || t === '[' || t === '⟨') { v = add(); i++; } else if (/^\d/.test(t || '')) v = +t.replace(/\D/g, ''); else throw 0; while (/^\^/.test(T[i] || '')) v = Math.pow(v, +T[i++].replace(/\D/g, '')); return v; }
    function mul() { var v = at(); while (T[i] === '·' || T[i] === ':') { var o = T[i++], w = at(); v = ok(o === '·' ? v * w : v / w); } return v; }
    function add() { var v = mul(); while (T[i] === '+' || T[i] === '−') { var o = T[i++], w = mul(); v = ok(o === '+' ? v + w : v - w); } return v; }
    try { var r = add(); return i === T.length ? ok(r) : null; } catch (e) { return null; }
  };
  /* cele mai puține bancnote (valorile 1, 5, 10, 20, 50... permit alegerea celei mai mari de fiecare dată) */
  h.notes = function (sum, L) { var o = []; L.slice().sort(function (a, b) { return b - a; }).forEach(function (x) { while (sum >= x) { o.push(x); sum -= x; } }); return o; };
  /* fill: găsește singur toate așezările bune */
  h.fill = function (q, eqs, tiles, why, hint) {
    var k = eqs.join('').split('▢').length - 1, S = [], seen = {};
    (function go(L, u) {
      if (L.length === k) { var z = 0, good = eqs.every(function (e) { var p = e.replace(/▢/g, function () { return L[z++]; }).split(' = '), a = h.ev(p[0], true), b = h.ev(p[1], true); return a !== null && b !== null && Math.abs(a - b) < 1e-9; }); if (good && !seen[L.join('|')]) { seen[L.join('|')] = 1; S.push(L); } return; }
      tiles.forEach(function (t, i) { if (u.indexOf(i) < 0) go(L.concat([t]), u.concat([i])); });
    })([], []);
    return { t: 'fill', q: q, eqs: eqs, tiles: tiles, sols: S, why: why, hint: hint };
  };
  h.target = function (R, q, cards, goal, sol, why, hint, ops) { return { t: 'target', q: q, cards: R.shuffle(cards), goal: goal, sol: sol, ops: ops || ['+', '−', '·', ':'], why: why, hint: hint }; };
  /* scrieri diferite ale aceluiași număr */
  h.way = function (R, v, ops) {
    for (var g = 0; g < 60; g++) {
      var o = R.pick(ops), a, L;
      if (o === '+' && v > 3) { a = R.int(1, v - 1); return a + ' + ' + (v - a); }
      if (o === '−') { a = R.int(1, Math.max(9, Math.round(v / 2))); return v + a + ' − ' + a; }
      if (o === ':') { a = R.int(2, v > 40 ? 5 : 9); return v * a + ' : ' + a; }
      if (o === '·') { L = []; for (a = 2; a * 2 <= v; a++) if (v % a === 0) L.push(a); if (L.length) { a = R.pick(L); return a + ' · ' + v / a; } }
    } return String(v);
  };
  h.num = function (q, v, why, hint, extra) { var o = { t: 'num', q: q, a: F(v), form: 'int', why: why, hint: hint }; for (var k in extra) o[k] = extra[k]; return o; };
  var num = h.num, ev = h.ev, way = h.way;
  var near = function (R, v, d) { var x; do { x = v + R.int(-d, d); } while (x === v || x < 1); return x; };
  h.near = near;
  var ORD = h.ORD = ['unități', 'zeci', 'sute', 'mii', 'zeci de mii', 'sute de mii', 'milioane'], OF = ['unităților', 'zecilor', 'sutelor', 'miilor', 'zecilor de mii', 'sutelor de mii', 'milioanelor'];
  var dg = h.dg = function (n, p) { return Math.floor(n / Math.pow(10, p)) % 10; };
  /* număr cu k cifre; clasa miilor nu se termină în 01 (citirea ar fi nefirească) */
  var rk = h.rk = function (R, k, zero) { var n; do { n = R.int(Math.pow(10, k - 1), Math.pow(10, k) - 1); if (zero && k > 2) { var p = R.int(0, k - 2); n -= dg(n, p) * Math.pow(10, p); if (k > 4 && R.bool()) { p = R.int(0, k - 2); n -= dg(n, p) * Math.pow(10, p); } } } while (n >= 1000 && Math.floor(n / 1000) % 100 === 1 && n >= 2000); return n; };
  var sumPl = function (n) { var o = [], p; for (p = String(n).length - 1; p >= 0; p--) if (dg(n, p)) o.push(dg(n, p) * Math.pow(10, p)); return o; };

  /* ================= 1.1 Cifre, ordine și clase ================= */
  G.c5DigAt = function (R, lvl) {
    var k = tier(lvl, 4, 5, 7), n = rk(R, k, R.bool(0.4)), p = R.int(0, k - 1);
    return num('Ce cifră este la ordinul **' + OF[p] + '** în numărul ' + gs(n) + '?', dg(n, p), 'Numărăm de la dreapta: unități, zeci, sute, apoi mii. La ' + ORD[p] + ' este cifra ' + dg(n, p) + '.', 'Începe de la ultima cifră: ea arată unitățile.', { kind: 'digat' });
  };
  G.c5DigWhere = function (R, lvl) {
    var k = tier(lvl, 4, 5, 6), L = R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k), p = R.int(0, k - 1), n = +L.join(''), d = dg(n, p), W = ORD.slice(0, k).filter(function (_, i) { return i !== p; });
    return mcS(R, 'La ce ordin se află cifra **' + d + '** în numărul ' + gs(n) + '?', ORD[p], R.shuffle(W).slice(0, 3), { kind: 'digwhere', why: 'De la dreapta la stânga avem unități, zeci, sute, mii. Cifra ' + d + ' este la ' + ORD[p] + ', deci valorează ' + gs(d * Math.pow(10, p)) + '.', hint: 'Numără ordinele de la dreapta la stânga.' });
  };
  G.c5DigVal = function (R, lvl) {
    var k = tier(lvl, 4, 5, 6), n = +R.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k).join(''), P = R.shuffle(ORD.slice(0, k).map(function (_, i) { return i; })).slice(0, lvl === 0 ? 4 : 5);
    return { t: 'match', kind: 'place', n: n, q: 'Cât valorează fiecare cifră în numărul ' + gs(n) + '?', pairs: P.map(function (p) { return ['cifra ' + dg(n, p), gs(dg(n, p) * Math.pow(10, p))]; }), why: 'Aceeași cifră valorează altfel după locul ei: ' + gs(n) + ' = ' + sumPl(n).map(gs).join(' + ') + '.', hint: 'Câte cifre are după ea? Pune tot atâtea zerouri.' };
  };
  var unitsOf = function (n) { var o = [], p; for (p = String(n).length - 1; p >= 0; p--) if (dg(n, p)) o.push(dg(n, p) + ' ' + ORD[p]); return o.length > 1 ? o.slice(0, -1).join(', ') + ' și ' + o[o.length - 1] : o[0]; };
  function noOne(R, k) { var n; do { n = rk(R, k, true); } while (/1/.test(String(n)) || sumPl(n).length < 2); return n; }
  G.c5AbacUnits = function (R, lvl) {
    var k = tier(lvl, 4, 5, 6), n = noOne(R, k);
    return { t: 'abac', kind: 'units', n: n, k: k, q: 'Formează pe abac numărul cu **' + unitsOf(n) + '**.', why: 'Punem bilele pe rând, pentru fiecare ordin. Ordinele care nu apar au cifra 0. Numărul este ' + gs(n) + '.', hint: 'Ordinele despre care nu se spune nimic rămân goale.' };
  };
  function digGood(R, lvl, p, d, ok) { return function () { for (;;) { var k = Math.max(p + 1, R.int(3, tier(lvl, 4, 5, 5))), n = rk(R, k, false); if (ok) n += (d - dg(n, p)) * Math.pow(10, p); else if (R.bool(0.7)) { var z = R.int(0, k - 1); if (z !== p) n += (d - dg(n, z)) * Math.pow(10, z); } if ((dg(n, p) === d) === ok && String(n).length >= p + 1 && n >= 100) return gs(n); } }; }
  G.c5DigPop = function (R, lvl) {
    var p = R.int(0, tier(lvl, 2, 3, 3)), d = R.int(1, 9);
    return X.pop(R, 'Sparge baloanele cu numere care au cifra **' + OF[p] + '** egală cu ' + d + '.', { k: 'dig', v: d, p: p }, digGood(R, lvl, p, d, true), digGood(R, lvl, p, d, false), 'Cifra ' + OF[p] + ' este ' + ['prima', 'a doua', 'a treia', 'a patra'][p] + ' numărată de la dreapta.', 'Numără cifrele de la dreapta la stânga.');
  };
  G.c5DigMaze = function (R, lvl) {
    var p = R.int(0, tier(lvl, 1, 2, 3)), d = R.int(1, 9);
    return maze(R, 'Du bufnița la cadou. Calcă doar pe numere care au cifra **' + OF[p] + '** egală cu ' + d + '.', { k: 'dig', v: d, p: p }, digGood(R, lvl, p, d, true), digGood(R, lvl, p, d, false), 'Uită-te mereu la același ordin. Celelalte cifre nu contează.', 'Unitățile sunt ultimele, zecile sunt înaintea lor.');
  };
  /* seiful: alege indicii adevărate până rămâne un singur număr */
  var N3 = [OF.slice(0, 5)];
  function clueList(R, n, k) {
    var D = function (x, p) { return dg(x, p); }, L = [], p, q, S = function (x) { var s = 0; for (var i = 0; i < k; i++) s += dg(x, i); return s; }, nm = N3[0];
    for (p = 0; p < k; p++) (function (p) { L.push({ d: 1, t: 'Cifra ' + nm[p] + ' este ' + D(n, p) + '.', f: function (x) { return D(x, p) === D(n, p); } }); })(p);
    L.push({ t: 'Suma cifrelor este ' + S(n) + '.', f: function (x) { return S(x) === S(n); } });
    L.push({ w: 1, t: 'Numărul este ' + (n % 2 ? 'impar' : 'par') + '.', f: function (x) { return x % 2 === n % 2; } });
    for (p = 0; p < k; p++) for (q = 0; q < k; q++) if (p !== q) (function (p, q) {
      var a = D(n, p), b = D(n, q);
      if (a > b) L.push({ t: 'Cifra ' + nm[p] + ' este cu ' + (a - b) + ' mai mare decât cifra ' + nm[q] + '.', f: function (x) { return D(x, p) - D(x, q) === a - b; } });
      if (a === b && p > q) L.push({ t: 'Cifra ' + nm[p] + ' este egală cu cifra ' + nm[q] + '.', f: function (x) { return D(x, p) === D(x, q); } });
      if (b && a === 2 * b) L.push({ t: 'Cifra ' + nm[p] + ' este de două ori mai mare decât cifra ' + nm[q] + '.', f: function (x) { return D(x, p) === 2 * D(x, q); } });
    })(p, q);
    return L;
  }
  h.safe = function (R, k, maxDirect) {
    for (var g = 0; g < 400; g++) {
      var n = R.int(Math.pow(10, k - 1), Math.pow(10, k) - 1), left = [], L = R.shuffle(clueList(R, n, k)), use = [], dr = 0, i; for (i = Math.pow(10, k - 1); i < Math.pow(10, k); i++) left.push(i);
      for (i = 0; i < L.length && left.length > 1 && use.length < 4; i++) { if (L[i].d && dr >= maxDirect) continue; var nx = left.filter(L[i].f); if (nx.length < left.length * 0.6) { left = nx; use.push(L[i]); if (L[i].d) dr++; } }
      if (left.length === 1 && use.length >= 2) return { n: n, clues: use.map(function (c) { return c.t; }) };
    } return null;
  };
  G.c5Safe = function (R, lvl) {
    var k = tier(lvl, 2, 3, 3), s = h.safe(R, k, lvl === 1 ? 2 : 1);
    return { t: 'safe', q: 'Codul este un număr de ' + k + ' cifre. Descoperă-l și deschide seiful.', code: String(s.n), clues: s.clues, why: 'Singurul număr de ' + k + ' cifre care respectă toate indiciile este ' + s.n + '.', hint: 'Începe cu indiciul care spune cel mai mult, apoi verifică-le pe celelalte.' };
  };

  /* ================= 1.2 Citim și scriem numere ================= */
  var rN = function (R, lvl) { return rk(R, tier(lvl, 4, R.int(5, 6), R.int(6, 7)), R.bool(0.7)); };
  G.c5Write = function (R, lvl) {
    var n = rN(R, lvl);
    return num('Scrie cu cifre: **' + h.words(n) + '**.', n, 'Scriem pe rând clasa ' + (n >= 1e6 ? 'milioanelor, ' : '') + 'miilor și clasa unităților. Fiecare clasă are trei cifre, iar locurile goale primesc 0: ' + gs(n) + '.', 'Clasa unităților are mereu trei cifre. Unde lipsește ceva, scriem 0.', { kind: 'words' });
  };
  function twist(R, n) { var s = String(n).split(''), i, j, g = 0, r; do { r = s.slice(); i = R.int(0, s.length - 1); j = R.int(0, s.length - 1); var t = r[i]; r[i] = r[j]; r[j] = t; if (R.bool(0.3)) { r = s.slice(); r.splice(R.int(1, s.length - 1), 0, '0'); } } while ((r[0] === '0' || +r.join('') === n || (Math.floor(+r.join('') / 1000) % 100 === 1 && +r.join('') > 2000)) && g++ < 90); return +r.join(''); }
  G.c5ReadMc = function (R, lvl) {
    var n = rk(R, tier(lvl, 4, 5, 6), true), W = []; for (var i = 0; i < 12; i++) { var x = twist(R, n); if (i > 8) x = n + [9, 90, 900][i - 9] * (n % 1000 < 99 ? 1 : -1); if (x !== n && x < 1e7 && W.indexOf(x) < 0) W.push(x); }
    return mcS(R, 'Cum citim numărul ' + gs(n) + '?', h.words(n), W.slice(0, 3).map(h.words), { kind: 'read', why: gs(n) + ' = ' + sumPl(n).map(gs).join(' + ') + ', deci citim „' + h.words(n) + '”.', hint: 'Citește întâi clasa miilor, apoi clasa unităților.' });
  };
  G.c5WordMatch = function (R, lvl) {
    var m = R.int(2, 9), e = R.int(2, 9), L = [m * 1000 + e, m * 1000 + e * 10, m * 1000 + e * 100, m * 1000 + e * 100 + e, m * 1000 + e * 110]; if (lvl) L = L.map(function (x) { return x + (Math.floor(x / 1000)) * (lvl === 1 ? 9000 : 99000); }).filter(function (x) { return Math.floor(x / 1000) % 100 !== 1; });
    return { t: 'match', kind: 'words', q: 'Unește fiecare număr cu citirea lui.', pairs: R.shuffle(L).slice(0, 4).map(function (x) { return [gs(x), h.words(x)]; }), why: 'Locul cifrei schimbă citirea: ' + gs(L[0]) + ' este „' + h.words(L[0]) + '”, iar ' + gs(L[1]) + ' este „' + h.words(L[1]) + '”.', hint: 'Uită-te unde stă cifra ' + e + ': la unități, la zeci sau la sute?' };
  };
  G.c5ReadSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 6; i++) { var n = rk(R, tier(lvl, R.int(3, 4), R.int(4, 5), R.int(5, 6)), true); T.push({ t: gs(n) + '\n' + h.words(n) }); var x = twist(R, n); W.push({ t: gs(n) + '\n' + h.words(x) }); }
    return swipe(R, 'Numărul este citit corect?', T, W, 'Fiecare zero ține locul unui ordin gol. Fără el, celelalte cifre s-ar muta.', 'Citește tu numărul, apoi compară.') || G.c5ReadSwipe(R, lvl);
  };
  G.c5AbacWords = function (R, lvl) {
    var k = tier(lvl, 4, 5, 6), n = rk(R, k, true);
    return { t: 'abac', kind: 'words', n: n, k: k, q: 'Formează pe abac numărul **' + h.words(n) + '**.', why: 'Numărul este ' + gs(n) + ' = ' + sumPl(n).map(gs).join(' + ') + '.', hint: 'Începe cu clasa miilor, din stânga.' };
  };

  /* ================= 1.3 Descompunere și vecini ================= */
  G.c5Join = function (R, lvl) {
    var n; do { n = rk(R, tier(lvl, 4, 5, 6), lvl > 0 || R.bool()); } while (sumPl(n).length < 3); var L = []; for (var p = 6; p >= 0; p--) if (dg(n, p)) L.push(p === 0 ? dg(n, 0) : dg(n, p) + ' · ' + gs(Math.pow(10, p))); if (lvl === 2) L = R.shuffle(L);
    return num('Ce număr este?', n, 'Adunăm: ' + sumPl(n).map(gs).join(' + ') + ' = ' + gs(n) + '.', 'Pune fiecare cifră la ordinul ei. Ordinele care lipsesc au cifra 0.', { eq: L.join(' + ') });
  };
  G.c5JoinFill = function (R, lvl) {
    var k = tier(lvl, 3, 4, 5), D = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), P = R.shuffle([0, 1, 2, 3, 4].slice(0, k)).slice(0, 3).sort(function (a, b) { return b - a; }), n = P.reduce(function (s, p, i) { return s + D[i] * Math.pow(10, p); }, 0), T = [1, 10, 100, 1000, 10000].slice(0, Math.max(k, 4));
    return h.fill('Pune valorile ordinelor la locul lor.', [gs(n) + ' = ' + D.map(function (d) { return d + ' · ▢'; }).join(' + ')], T.map(gs), gs(n) + ' = ' + P.map(function (p, i) { return D[i] + ' · ' + gs(Math.pow(10, p)); }).join(' + ') + '.', 'La ce ordin stă fiecare cifră în numărul ' + gs(n) + '?');
  };
  G.c5JoinMatch = function (R, lvl) {
    var a = R.int(2, 9), b; do { b = R.int(2, 9); } while (a === b); var P = lvl === 0 ? [[2, 0], [2, 1], [1, 0], [3, 0], [3, 2]] : [[3, 0], [3, 1], [3, 2], [4, 3], [4, 1], [4, 0]];
    return { t: 'match', q: 'Unește fiecare sumă cu numărul ei.', pairs: R.shuffle(P).slice(0, 4).map(function (p) { return [a + ' · ' + gs(Math.pow(10, p[0])) + ' + ' + (p[1] ? b + ' · ' + gs(Math.pow(10, p[1])) : b), gs(a * Math.pow(10, p[0]) + b * Math.pow(10, p[1]))]; }), why: 'Cifra ' + a + ' și cifra ' + b + ' stau de fiecare dată la alte ordine, iar locurile libere se umplu cu 0.', hint: 'Câte zerouri are numărul cu care înmulțim?' };
  };
  G.c5PayPlace = function (R, lvl) {
    var n, s; do { n = R.int(tier(lvl, 100, 1000, 1000), tier(lvl, 999, 4999, 6999)); s = sumPl(n).reduce(function (a, x) { return a + +String(x).charAt(0); }, 0); } while (s > tier(lvl, 9, 12, 16) || s < 5 || (lvl === 2 && !/0/.test(String(n))));
    return { t: 'pay', sum: n, notes: [1, 10, 100, 1000].slice(0, lvl === 0 ? 3 : 4), min: true, show: lvl === 0, q: 'Pune pe masă exact ' + pl(n, 'leu', 'lei') + ', cu cât mai puține bancnote.', why: 'Fiecare cifră arată câte bancnote punem: ' + sumPl(n).join(' + ') + ' = ' + n + '.', hint: 'Cifra sutelor îți spune câte bancnote de 100 de lei pui.' };
  };
  G.c5Next = function (R, lvl) {
    var n = R.pick([R.int(20, 999), R.int(1, 9) * 100, R.int(1, 9) * 100 + 99, R.int(1, 9) * 1000, R.int(2, 9) * 1000 - 1]); if (lvl) n = R.pick([R.int(1, 9) * 1000 + 99, R.int(2, 9) * 10000, R.int(2, 9) * 10000 - 1, R.int(10, 99) * 100, R.int(11, 98) * 1000 - 1]); var z = R.int(0, lvl === 2 ? 3 : 1), v = z === 0 ? n + 1 : z === 1 ? n - 1 : z === 2 ? n + 1 : n - 1;
    return num(['Care este **succesorul** numărului ' + gs(n) + '?', 'Care este **predecesorul** numărului ' + gs(n) + '?', 'Trei numere consecutive îl au în mijloc pe ' + gs(n) + '. Care este cel mai **mare** dintre ele?', 'Trei numere consecutive îl au în mijloc pe ' + gs(n) + '. Care este cel mai **mic** dintre ele?'][z], v, (v > n ? 'Succesorul se află adunând 1: ' + gs(n) + ' + 1 = ' : 'Predecesorul se află scăzând 1: ' + gs(n) + ' − 1 = ') + gs(v) + '.', 'Succesorul vine imediat după număr, predecesorul este imediat înainte.', { kind: 'next' });
  };
  G.c5NextSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 12; i++) { var n = R.pick([R.int(10, 99), R.int(2, 9) * 100, R.int(1, 9) * 100 + 99, R.int(2, 9) * 1000 - 1, lvl ? R.int(2, 9) * 10000 : R.int(3, 20) * 10]), s = R.bool(), g = R.bool(), v = s ? n + 1 : n - 1; if (!g) v = R.pick([s ? n - 1 : n + 1, s ? n + 10 : n - 10, s ? n + 2 : n - 2]); (g ? T : W).push({ t: (s ? 'Succesorul' : 'Predecesorul') + ' lui ' + gs(n) + ' este ' + gs(v) }); }
    if (T.length < 2 || W.length < 2) return G.c5NextSwipe(R, lvl);
    return swipe(R, 'Adevărat sau fals?', T, W, 'Succesorul este cu 1 mai mare, iar predecesorul este cu 1 mai mic. Numărul 0 nu are predecesor natural.', 'Succesor înseamnă „cel care urmează”.') || G.c5NextSwipe(R, lvl);
  };
  G.c5Extreme = function (R, lvl) {
    var k = tier(lvl, R.int(2, 3), R.int(3, 4), R.int(3, 5)), big = R.bool(), df = lvl > 0 && R.bool(0.7), pr = lvl === 2 && R.bool(0.6), v = null, st = big ? -1 : 1;
    for (var n = big ? Math.pow(10, k) - 1 : Math.pow(10, k - 1); v === null; n += st) { var s = String(n), u = s.split('').filter(function (c, i) { return s.indexOf(c) === i; }).length === k; if ((!df || u) && (!pr || n % 2 === 0)) v = n; }
    return num('Care este cel mai **' + (big ? 'mare' : 'mic') + '** număr natural ' + (pr ? 'par ' : '') + 'de ' + k + ' cifre' + (df ? ' diferite' : '') + '?', v, (big ? 'Punem cele mai mari cifre în față' : 'Prima cifră nu poate fi 0, deci începem cu 1 și continuăm cu cele mai mici cifre') + '. Răspunsul este ' + gs(v) + '.', big ? 'Ce cifră pui la ordinul cel mai mare?' : 'Un număr nu începe cu cifra 0.', { kind: 'ext' });
  };
  G.c5Compose = function (R, lvl) {
    var k = tier(lvl, 3, 4, 5), D; do { D = R.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k); } while (D.indexOf(0) < 0 && lvl > 0); var big = R.bool(), L = D.slice().sort(function (a, b) { return big ? b - a : a - b; }); if (!L[0]) { L[0] = L[1]; L[1] = 0; } var v = +L.join('');
    return num('Formează cel mai **' + (big ? 'mare' : 'mic') + '** număr cu cifrele ' + D.join(', ') + '. Folosește fiecare cifră o singură dată.', v, big ? 'Așezăm cifrele de la cea mai mare la cea mai mică: ' + gs(v) + '.' : 'Așezăm cifrele de la cea mai mică la cea mai mare, dar numărul nu poate începe cu 0: ' + gs(v) + '.', big ? 'Cifra cea mai mare merge în față.' : 'Prima cifră nu poate fi 0.', { kind: 'perm' });
  };

  /* ================= 2.1 Comparăm și ordonăm ================= */
  function closeTo(R, n) { var s = String(n).split(''), z = R.int(0, 2), g = 0, x; do { if (z === 0) { var i = R.int(0, s.length - 2), r = s.slice(), t = r[i]; r[i] = r[i + 1]; r[i + 1] = t; x = +r.join(''); } else if (z === 1) x = n + R.pick([-1, 1, 10, -10, 100, -100, 9, -9]); else x = Math.floor(n / 10); if (g++ > 5) z = 1; } while (x === n || x < 1 || String(x).length > s.length || (x < n / 20)); return x; }
  G.c5Cmp = function (R, lvl) {
    var a = rk(R, tier(lvl, R.int(3, 4), 5, 6), R.bool()), b = R.bool(0.12) ? a : closeTo(R, a), la = String(a).length, lb = String(b).length;
    return H.cmp3('Ce semn se potrivește?', gs(a) + ' ▢ ' + gs(b), a - b, a === b ? 'Numerele au aceleași cifre la aceleași ordine, deci sunt egale.' : la !== lb ? 'Numărul cu mai multe cifre este mai mare. Primul are ' + pl(la, 'cifră', 'cifre') + ', al doilea are ' + pl(lb, 'cifră', 'cifre') + '.' : 'Au același număr de cifre, deci comparăm de la stânga la dreapta până la prima cifră diferită: ' + gs(Math.min(a, b)) + ' < ' + gs(Math.max(a, b)) + '.', 'Numără întâi cifrele. Dacă sunt tot atâtea, compară-le de la stânga.');
  };
  G.c5Hilo = function (R, lvl) {
    var hi = tier(lvl, 50, 100, 1000), n = R.int(2, hi - 1);
    return { t: 'hilo', lo: 0, hi: hi, n: n, tries: tier(lvl, 6, 7, 10), steps: lvl === 2 ? [100, 10, 1] : [10, 1], q: 'Mă gândesc la un număr natural între 0 și ' + hi + '. Îl găsești din cel mult ' + tier(lvl, 6, 7, 10) + ' încercări?', why: 'Încearcă mereu numărul din mijloc: de fiecare dată scapi de jumătate dintre posibilități.', hint: 'Începe cu numărul din mijloc, ' + hi / 2 + '.' };
  };
  G.c5NumWord = function (R, lvl) {
    var B = rk(R, tier(lvl, 3, 4, 5), false);
    return X.word(R, lvl, 'Descoperă cuvântul ascuns de numere.', function () { var x; do { x = R.bool(0.6) ? twist(R, B) : B + R.int(-12, 12) * tier(lvl, 9, 90, 900); } while (x < 10 || x > 999999); return { t: gs(x), v: x }; }, 0.5, 'Un număr cu mai puține cifre este mai mic. La același număr de cifre comparăm de la stânga la dreapta.', 'Caută întâi numerele cu cele mai puține cifre.');
  };
  G.c5Rank = function (R, lvl) {
    var B = rk(R, tier(lvl, 3, 5, 6), true), ds = R.bool(0.4), L = some(R, function (i) { return !i ? B : R.bool(0.7) ? twist(R, B) : near(R, B, 60 * Math.pow(10, lvl)); }, lvl === 0 ? 4 : 5, String).sort(function (a, b) { return ds ? b - a : a - b; });
    return { t: 'rank', dir: ds ? 'desc' : 'asc', q: ds ? 'Ordonează descrescător, de la cel mai mare.' : 'Ordonează crescător, de la cel mai mic.', tiles: L.map(gs), why: 'Ordinea este ' + L.map(gs).join('; ') + '. Numerele cu mai puține cifre sunt mai mici.', hint: 'Compară întâi câte cifre are fiecare număr.' };
  };
  function cond(R, lvl) { var a = R.int(2, tier(lvl, 9, 40, 90)), w = R.int(3, 7), c1 = R.bool(), c2 = R.bool(); return { a: a, b: a + w, c1: c1, c2: c2, t: a + (c1 ? ' ≤ ' : ' < ') + 'x' + (c2 ? ' ≤ ' : ' < ') + (a + w) }; }
  G.c5IneqMulti = function (R, lvl) {
    var s = cond(R, lvl), g = [], b = []; for (var x = Math.max(0, s.a - 1); x <= s.b + 1; x++) ((s.c1 ? x >= s.a : x > s.a) && (s.c2 ? x <= s.b : x < s.b) ? g : b).push(String(x)); g = R.shuffle([g[0], g[g.length - 1]].concat(R.shuffle(g.slice(1, -1)))).slice(0, 4);
    return multi(R, 'Alege numerele care verifică **' + s.t + '**.', g, b.slice(0, 3), { kind: 'ivin', cond: s.t, why: 'Se potrivesc: ' + g.slice().sort(function (p, q) { return p - q; }).join('; ') + '. Semnul ≤ primește și capătul, semnul < nu îl primește.', hint: 'Verifică atent capetele ' + s.a + ' și ' + s.b + '.' });
  };
  G.c5IneqCount = function (R, lvl) {
    var s = cond(R, lvl), lo, hi, t = s.t; if (lvl === 0 && R.bool(0.4)) { hi = R.int(4, 15); t = 'x' + (s.c2 ? ' ≤ ' : ' < ') + hi; lo = 0; hi = s.c2 ? hi : hi - 1; } else { lo = s.c1 ? s.a : s.a + 1; hi = s.c2 ? s.b : s.b - 1; }
    return num('Câte numere naturale x verifică **' + t + '**?', hi - lo + 1, 'Primul este ' + lo + ', ultimul este ' + hi + '. Sunt ' + hi + ' − ' + lo + ' + 1 = ' + (hi - lo + 1) + (lo === 0 ? '. Nu uita de numărul 0.' : '.'), lo === 0 ? 'Cu ce număr încep numerele naturale?' : 'Scrie-le pe toate. Este bun și capătul?', { kind: 'ncount', cond: t });
  };
  G.c5DigMax = function (R, lvl) {
    var k = tier(lvl, 3, 4, 5), a, b, p, lt, v, g = 0, mk; do { a = rk(R, k, false); p = R.int(0, k - 2); lt = R.bool(); b = near(R, a, 3 * Math.pow(10, p)); mk = function (d) { return a + (d - dg(a, p)) * Math.pow(10, p); }; v = null; for (var d = lt ? 9 : 0; d >= 0 && d <= 9 && v === null; d += lt ? -1 : 1) if (lt ? mk(d) < b : mk(d) > b) v = d; } while ((v === null || v === (lt ? 9 : 0) || String(b).length !== k) && g++ < 900);
    var s = String(a), t = s.slice(0, k - 1 - p) + '▢' + s.slice(k - p);
    return num('Care este cea mai **' + (lt ? 'mare' : 'mică') + '** cifră potrivită în casetă?', v, 'Încercăm pe rând: ' + gs(mk(v)) + (lt ? ' < ' : ' > ') + gs(b) + ' este adevărat, dar cu cifra ' + (lt ? v + 1 : v - 1) + ' nu mai merge.', 'Încearcă pe rând cifrele, începând cu ' + (lt ? 9 : 0) + '.', { kind: 'digmax', eq: t + (lt ? ' < ' : ' > ') + b });
  };
  function gtGame(R, lvl) { var v = rk(R, tier(lvl, 3, 4, 5), false), gt = R.bool(); v = v % Math.pow(10, tier(lvl, 2, 3, 4)) + R.int(2, 7) * Math.pow(10, tier(lvl, 2, 3, 4)); var mk = function (big) { return function () { var x, g = 0; do { x = R.bool(0.5) ? twist(R, v) : v + R.int(-30, 30) * tier(lvl, 3, 20, 300); } while ((x === v || (x > v) !== big || x < 10 || x > 99999) && g++ < 400); return gs(x > 99999 || x < 10 || (x > v) !== big ? v + (big ? R.int(1, 60) : -R.int(1, 60)) : x); }; }; return { v: v, gt: gt, mk: mk }; }
  G.c5GtMaze = function (R, lvl) { var z = gtGame(R, lvl); return maze(R, 'Du bufnița la cadou. Calcă doar pe numere **mai ' + (z.gt ? 'mari' : 'mici') + '** decât ' + gs(z.v) + '.', { k: z.gt ? 'gt' : 'lt', v: gs(z.v) }, z.mk(z.gt), z.mk(!z.gt), 'Numărăm întâi cifrele. Dacă sunt tot atâtea, comparăm de la stânga la dreapta.', 'Numărul ' + gs(z.v) + ' are ' + String(z.v).length + ' cifre.'); };
  G.c5LtPop = function (R, lvl) { var z = gtGame(R, lvl); return X.pop(R, 'Sparge baloanele cu numere **mai ' + (z.gt ? 'mari' : 'mici') + '** decât ' + gs(z.v) + '.', { k: z.gt ? 'gt' : 'lt', v: gs(z.v) }, z.mk(z.gt), z.mk(!z.gt), 'Numărăm întâi cifrele. Dacă sunt tot atâtea, comparăm de la stânga la dreapta.', 'Uită-te la prima cifră diferită.'); };
  G.c5IneqSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 16; i++) { var a = rk(R, tier(lvl, 3, 4, 5), true), b = R.bool(0.2) ? a : closeTo(R, a), s = R.pick(['<', '>', '≤', '≥']), ok = s === '<' ? a < b : s === '>' ? a > b : s === '≤' ? a <= b : a >= b; (ok ? T : W).push({ t: gs(a) + ' ' + s + ' ' + gs(b) }); }
    if (T.length < 2 || W.length < 2) return G.c5IneqSwipe(R, lvl);
    return swipe(R, 'Adevărat sau fals?', T, W, 'Semnul ≤ se citește „mai mic sau egal”, deci 7 ≤ 7 este adevărat, dar 7 < 7 este fals.', 'Vârful semnului arată spre numărul mai mic.') || G.c5IneqSwipe(R, lvl);
  };

  /* ================= 2.2 Axa numerelor ================= */
  function axis(R, lvl) {
    var st = R.pick(tier(lvl, [1, 2, 5, 10], [10, 20, 25, 50], [25, 50, 100, 250])), k = R.pick([8, 10]), lo = lvl === 0 ? 0 : lvl === 1 ? R.pick([0, 0, st * 2, st * 4]) : R.int(0, 6) * st, i = lvl === 0 ? 0 : R.int(0, 2), j = i + (lvl === 0 ? R.int(1, 2) : R.int(2, 4)), at; do { at = R.int(1, k); } while (at === i || at === j);
    if (st >= 100 && j - i < 2) j = i + 2; if (at === j) at = j < k ? j + 1 : j - 1; return { t: 'flag', lo: lo, step: st, k: k, lab: [i, j], at: at, v: lo + st * at, L: lo + st * i, M: lo + st * j };
  }
  var axWhy = function (z) { var d = z.lab[1] - z.lab[0]; return 'Între ' + z.L + ' și ' + z.M + (d === 1 ? ' este o diviziune' : ' sunt ' + d + ' diviziuni') + ', deci una valorează ' + (z.M - z.L) + ' : ' + d + ' = ' + z.step + '. '; };
  G.c5FlagPut = function (R, lvl) { var z = axis(R, lvl); z.q = 'Înfige steagul la numărul **' + z.v + '**.'; z.why = axWhy(z) + 'Mergem din ' + z.step + ' în ' + z.step + ' până la ' + z.v + '.'; z.hint = 'Câte diviziuni sunt între ' + z.L + ' și ' + z.M + '?'; delete z.L; delete z.M; return z; };
  G.c5FlagRead = function (R, lvl) { var z = axis(R, lvl); z.read = true; z.q = 'La ce număr este înfipt steagul?'; z.why = axWhy(z) + 'Steagul este la ' + z.v + '.'; z.hint = 'Află întâi cât valorează o diviziune.'; delete z.L; delete z.M; return z; };
  G.c5AxHop = function (R, lvl) {
    var st = R.pick(tier(lvl, [1, 2, 5], [10, 20, 25], [25, 50, 100])), k = 10, a = R.int(0, 3), j = R.pick(tier(lvl, [1, 2], [1, 2], [2, 3])), n = R.int(2, Math.floor((k - a) / j)), back = lvl > 0 && R.bool(0.4), s = back ? a + n * j : a, e = back ? a : s + n * j, lab = [0, 2]; if (lab.indexOf(e) >= 0) lab = [1, 3]; if (lab.indexOf(e) >= 0) lab = [4, 6];
    var who = R.pick(['O broscuță', 'Un iepuraș', 'O vrabie']);
    return { t: 'flag', kind: 'hop', lo: 0, step: st, k: k, lab: lab, at: e, v: e * st, eq2: s * st + (back ? ' − ' : ' + ') + n + ' · ' + j * st, q: who + ' pornește de la numărul ' + s * st + ' și face ' + pl(n, 'salt', 'salturi') + ' spre ' + (back ? 'stânga' : 'dreapta') + ', fiecare de câte ' + pl(j * st, 'unitate', 'unități') + '. Înfige steagul unde ajunge.', why: 'Salturile fac împreună ' + n + ' · ' + j * st + ' = ' + n * j * st + '. Ajunge la ' + s * st + (back ? ' − ' : ' + ') + n * j * st + ' = ' + e * st + '.', hint: 'Spre dreapta numerele cresc, spre stânga scad.' };
  };
  G.c5AxMid = function (R, lvl) {
    var a = R.int(0, tier(lvl, 10, 60, 400)), d = R.int(2, tier(lvl, 6, 25, 150)), z = R.int(0, 2), b = a + 2 * d;
    if (z === 0) return num('Pe axă sunt punctele A(' + a + ') și B(' + b + '). Ce coordonată are mijlocul segmentului AB?', a + d, 'Lungimea este ' + b + ' − ' + a + ' = ' + 2 * d + ', iar jumătate înseamnă ' + d + '. Mijlocul este la ' + a + ' + ' + d + ' = ' + (a + d) + '.', 'Câte unități sunt de la A la B? Mergi jumătate.', { eq2: '(' + a + ' + ' + b + ') : 2' });
    if (z === 1) return num('Pe axă sunt punctele A(' + a + ') și B(' + b + '). Câte unități are segmentul AB?', 2 * d, 'Scădem coordonatele: ' + b + ' − ' + a + ' = ' + 2 * d + '.', 'Din numărul mai mare îl scazi pe cel mai mic.', { eq2: b + ' − ' + a });
    return num('Punctul M este mijlocul segmentului AB. Avem A(' + a + ') și M(' + (a + d) + '). Ce coordonată are B?', b, 'De la A la M sunt ' + (a + d) + ' − ' + a + ' = ' + d + ' unități. Încă o dată atât ajungem la ' + (a + d) + ' + ' + d + ' = ' + b + '.', 'De la M la B este aceeași distanță ca de la A la M.', { eq2: a + d + ' + ' + d });
  };
  G.c5AxSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 14; i++) { var a = R.int(0, tier(lvl, 20, 200, 2000)), b = near(R, a, tier(lvl, 9, 30, 300)), l = R.bool(); ((a < b) === l ? T : W).push({ t: 'A(' + a + ') este la ' + (l ? 'stânga' : 'dreapta') + ' lui B(' + b + ')' }); }
    if (T.length < 2 || W.length < 2) return G.c5AxSwipe(R, lvl);
    return swipe(R, 'Axa merge de la stânga la dreapta. Adevărat sau fals?', T, W, 'Pe axă, numărul mai mic stă la stânga celui mai mare.', 'Compară coordonatele din paranteze.') || G.c5AxSwipe(R, lvl);
  };

  /* ================= 2.3 Rotunjirea ================= */
  var PN = { 10: 'zeci', 100: 'sute', 1000: 'mii' }, rnd = function (n, p) { return Math.floor((n + p / 2) / p) * p; };
  function rNum(R, lvl, p) { var n; do { n = R.int(p + 1, tier(lvl, 9 * p, 60 * p, 90 * p) + p); } while (n % p === 0 || n > 99999); return n; }
  var rndWhy = function (n, p) { var d = Math.floor(n % p / (p / 10)); return 'Ne uităm la cifra ' + { 10: 'unităților', 100: 'zecilor', 1000: 'sutelor' }[p] + ': este ' + d + (d < 5 ? ', mai mică decât 5, deci rotunjim în jos: ' : d === 5 ? ', deci rotunjim în sus: ' : ', mai mare decât 5, deci rotunjim în sus: '); };
  G.c5Round = function (R, lvl) {
    var p = R.pick(tier(lvl, [10, 100], [10, 100, 1000], [100, 1000])), n = rNum(R, lvl, p);
    return num('Rotunjește numărul ' + gs(n) + ' la **' + PN[p] + '**.', rnd(n, p), rndWhy(n, p) + gs(n) + ' ≈ ' + gs(rnd(n, p)) + '.', 'Uită-te la cifra din dreapta ordinului la care rotunjești.', { kind: 'roundn' });
  };
  G.c5RoundMatch = function (R, lvl) {
    var p = R.pick(tier(lvl, [10], [10, 100], [100, 1000])), B = R.int(3, 60), L = some(R, function (i) { return (B + i) * p + R.int(-p / 2, p / 2 - 1); }, 4, function (n) { return rnd(n, p); }).filter(function (n) { return n % p; }); if (L.length < 3) return G.c5RoundMatch(R, lvl);
    return { t: 'match', kind: 'round', p: p, q: 'Rotunjește la ' + PN[p] + ' și unește.', pairs: L.map(function (n) { return [gs(n), '≈ ' + gs(rnd(n, p))]; }), why: rndWhy(L[0], p) + gs(L[0]) + ' ≈ ' + gs(rnd(L[0], p)) + '.', hint: 'De la 5 în sus rotunjim la numărul mai mare.' };
  };
  G.c5RoundBins = function (R, lvl) {
    var p = R.pick(tier(lvl, [10, 100], [100], [1000])), B = R.int(2, 30), items = []; [2, 2, 2].forEach(function (c, b) { some(R, function () { var n; do { n = (B + b) * p + R.int(-p / 2, p / 2 - 1); } while (n % p === 0); return n; }, c, String).forEach(function (n) { items.push({ t: gs(n), b: b }); }); });
    return { t: 'bins', kind: 'round', p: p, q: 'Rotunjește fiecare număr la ' + PN[p] + ' și pune-l în cutia lui.', bins: [0, 1, 2].map(function (b) { return { l: gs((B + b) * p), s: '' }; }), items: R.shuffle(items), why: 'Mijlocul dintre ' + gs(B * p) + ' și ' + gs((B + 1) * p) + ' este ' + gs(B * p + p / 2) + '. De la mijloc în sus rotunjim la numărul mai mare.', hint: 'De ce număr rotund este mai aproape?' };
  };
  function rndGame(R, lvl) { var p = R.pick(tier(lvl, [10, 100], [100], [1000])), v = R.int(3, 40) * p; return { p: p, v: v, g: function () { return gs(v + R.int(-p / 2, p / 2 - 1)); }, b: function () { return gs(R.bool() ? v + p / 2 + R.int(0, p - 1) : v - p / 2 - R.int(1, p)); } }; }
  G.c5RoundPop = function (R, lvl) { var z = rndGame(R, Math.max(lvl, 1)); return X.pop(R, 'Sparge baloanele cu numere care, rotunjite la **' + PN[z.p] + '**, dau ' + gs(z.v) + '.', { k: 'rnd', v: gs(z.v), p: z.p }, z.g, z.b, 'Sunt bune numerele de la ' + gs(z.v - z.p / 2) + ' până la ' + gs(z.v + z.p / 2 - 1) + '.', 'Cel mai mic număr bun este ' + gs(z.v - z.p / 2) + '.'); };
  G.c5RoundMaze = function (R, lvl) { var z = rndGame(R, lvl); if (z.p === 10) z = rndGame(R, 1); return maze(R, 'Du bufnița la cadou. Calcă doar pe numere care, rotunjite la **' + PN[z.p] + '**, dau ' + gs(z.v) + '.', { k: 'rnd', v: gs(z.v), p: z.p }, z.g, z.b, 'Sunt bune numerele de la ' + gs(z.v - z.p / 2) + ' până la ' + gs(z.v + z.p / 2 - 1) + '.', 'De la 5 în sus rotunjim la numărul mai mare.'); };
  G.c5RoundBack = function (R, lvl) {
    var p = tier(lvl, 10, 100, 1000), v = R.int(2, 60) * p, big = R.bool(), a = big ? v + p / 2 - 1 : v - p / 2;
    return num('Care este cel mai **' + (big ? 'mare' : 'mic') + '** număr natural care, rotunjit la ' + PN[p] + ', dă ' + gs(v) + '?', a, gs(a) + ' ≈ ' + gs(v) + ', dar ' + gs(big ? a + 1 : a - 1) + ' s-ar rotunji la ' + gs(big ? v + p : v - p) + '.', 'Mijlocul dintre două numere rotunde se rotunjește în sus.', { kind: 'rndback' });
  };
  G.c5Estimate = function (R, lvl) {
    var p = tier(lvl, 100, 100, 1000), A = R.int(4, 9), mi = R.bool(0.4), B = mi ? R.int(1, A - 2) : R.int(1, 9); var a = A * p + R.pick([-1, 1]) * R.int(1, p / 20), b = B * p + R.pick([-1, 1]) * R.int(1, p / 20), v = (mi ? A - B : A + B) * p;
    return mcS(R, 'Cam cât face ' + gs(a) + (mi ? ' − ' : ' + ') + gs(b) + '? Alege cea mai bună estimare.', gs(v), [gs(v + 2 * p), gs(v * 10), gs(v > 2 * p ? v - 2 * p : v + 5 * p)], { kind: 'est', eq2: a + (mi ? ' − ' : ' + ') + b, why: 'Rotunjim la ' + PN[p] + ': ' + gs(A * p) + (mi ? ' − ' : ' + ') + gs(B * p) + ' = ' + gs(v) + '.', hint: 'Rotunjește întâi fiecare număr la ' + PN[p] + '.' });
  };

  /* ================= 3.1 Adunăm isteț ================= */
  G.c5Pairs = function (R, lvl) {
    var S = tier(lvl, 100, R.pick([100, 1000]), 1000), u = S === 1000 && lvl < 2 ? 10 : 1, mk = function () { return R.int(S === 100 ? 11 : 105 / u, S === 100 ? 89 : 895 / u) * u; }, a, b, c; do { a = mk(); b = mk(); c = mk(); } while (a === b || a + b === S || [a, b, S - a, S - b].indexOf(c) >= 0 || a * 2 === S || b * 2 === S || [a, b, S - a, S - b].indexOf(S - c) >= 0);
    return h.fill('Formează perechi care dau ' + S + '.', ['▢ + ▢ = ' + S, '▢ + ▢ = ' + S], R.shuffle([a, S - a, b, S - b, c].map(String)), 'Perechile sunt ' + a + ' + ' + (S - a) + ' = ' + S + ' și ' + b + ' + ' + (S - b) + ' = ' + S + '. Le căutăm și când avem de adunat mai multe numere.', S === 100 || u === 1 ? 'Caută cifre ale unităților care dau împreună 10.' : 'Câte sute și câte zeci lipsesc până la 1000?');
  };
  function smart(R, lvl) { var S = R.pick(tier(lvl, [100], [100, 200], [100, 1000])), a; do { a = R.int(11, S - 11); } while (a % 10 === 0); return { a: a, b: S - a, c: R.int(12, tier(lvl, 60, 99, 280)), S: S }; }
  G.c5SmartSum = function (R, lvl) {
    var z = smart(R, lvl), L = [z.a, z.c, z.b], v = z.S + z.c, e = ''; if (lvl === 2) { var d = R.int(11, 89); L = [z.a, d, z.b, 100 - d]; v = z.S + 100; e = ', iar ' + d + ' + ' + (100 - d) + ' = 100'; }
    return num('Calculează isteț.', v, 'Schimbăm ordinea: ' + z.a + ' + ' + z.b + ' = ' + z.S + e + '. Suma este ' + v + '.', 'Caută două numere care dau împreună un număr rotund.', { eq: L.join(' + ') });
  };
  G.c5SumMem = function (R, lvl) {
    var L = some(R, function () { var z = smart(R, lvl); return [z.a + ' + ' + z.c + ' + ' + z.b, String(z.S + z.c)]; }, 6, function (x) { return x[1]; });
    return memory(R, lvl, 'Găsește perechile: suma și rezultatul ei.', L, 'La adunare putem schimba ordinea și putem grupa termenii cum ne este mai ușor: ' + L[0][0] + ' = ' + L[0][1] + '.');
  };
  G.c5SumPyr = function (R, lvl) {
    var k = lvl === 0 ? 3 : 4, u = tier(lvl, 15, 25, 80), rows = [[]], i, j; for (i = 0; i < k; i++) rows[0].push(R.int(3, u)); while (rows[0].length > 1) { var r = [], b = rows[0]; for (j = 0; j + 1 < b.length; j++) r.push(b[j] + b[j + 1]); rows.unshift(r); }
    var all = []; rows.forEach(function (r, i) { r.forEach(function (_, j) { all.push([i, j]); }); }); var hide, ok, g = 0;
    do { hide = R.shuffle(all).slice(0, tier(lvl, 3, 5, 6)); var kn = rows.map(function (r, i) { return r.map(function (_, j) { return !hide.some(function (x) { return x[0] === i && x[1] === j; }); }); }); for (var z = 0; z < 9; z++) for (i = 0; i + 1 < k; i++) for (j = 0; j <= i; j++) { var T = [[i, j], [i + 1, j], [i + 1, j + 1]], un = T.filter(function (x) { return !kn[x[0]][x[1]]; }); if (un.length === 1) kn[un[0][0]][un[0][1]] = true; } ok = kn.every(function (r) { return r.every(Boolean); }); } while (!ok && g++ < 500);
    return { t: 'pyr', op: '+', rows: rows.map(function (r) { return r.map(function (x) { return F(x); }); }), hide: hide, q: 'Completează piramida.', why: 'De jos în sus adunăm, de sus în jos scădem. În vârf ajungem la ' + rows[0][0] + '.', hint: 'Începe de la o cărămidă care are două vecine cunoscute.' };
  };
  G.c5Magic = function (R, lvl) {
    var o = X.magic(R, lvl, R.int(12, tier(lvl, 20, 40, 60)), F(1)); o.q = 'Completează pătratul magic.'; o.why = 'Suma magică este ' + PM.val(o.S) + '. Pe o linie cu două numere cunoscute, îl aflăm pe al treilea prin scădere.'; o.hint = lvl < 2 ? 'Caută o linie în care lipsește un singur număr.' : 'Caută întâi o linie completă: ea îți dă suma magică.'; return o;
  };
  G.c5SumProp = function (R, lvl) {
    var n = function () { return R.int(12, tier(lvl, 60, 150, 900)); }, a = n(), b = n(), c = n(), d = n(), k = R.int(2, 9), L = [[a + ' + ' + b + ' = ' + b + ' + ' + a, 'comutativitate'], ['(' + a + ' + ' + c + ') + ' + d + ' = ' + a + ' + (' + c + ' + ' + d + ')', 'asociativitate'], [c + ' + 0 = ' + c, 'element neutru']]; if (a === b) return G.c5SumProp(R, lvl); if (lvl) L.push([k + ' · (' + 10 + ' + ' + 3 + ') = ' + k + ' · 10 + ' + k + ' · 3', 'distributivitate']);
    return { t: 'match', kind: 'prop', q: 'Ce proprietate folosește fiecare egalitate?', pairs: L, why: 'La comutativitate se schimbă ordinea. La asociativitate se mută paranteza. Numărul 0 este element neutru: adunat cu el, orice număr rămâne la fel.', hint: 'Uită-te ce s-a schimbat: ordinea, paranteza sau nimic?' };
  };
  G.c5SumTarget = function (R, lvl) {
    var a, b, c, d, v, s; do { a = R.int(5, tier(lvl, 20, 40, 60)); b = R.int(5, tier(lvl, 20, 40, 60)); c = R.int(3, tier(lvl, 12, 30, 50)); d = R.int(2, 9); v = a + b - c; s = a + ' + ' + b + ' − ' + c; if (lvl === 2) { v += d; s += ' + ' + d; } } while (a === b || v < 5 || [a, b, c, a + b, a - b, b - a, a - c, b - c, a + c, b + c].indexOf(v) >= 0 || c === a || c === b);
    var C = [a, b, c]; if (lvl) C.push(d); return h.target(R, 'Folosește numerele și semnele + și − ca să ajungi la țintă.', C, v, s, 'O cale este ' + s + ' = ' + v + '.' + (lvl === 1 ? ' Nu era nevoie de toate numerele.' : ''), 'Încearcă întâi să aduni două numere, apoi scade.', ['+', '−']);
  };
  G.c5Gauss = function (R, lvl) {
    var n = R.pick(tier(lvl, [10, 20], [30, 40, 50], [60, 80, 100])), st = lvl === 2 && R.bool() ? 2 : 1, T = st === 2 ? '2 + 4 + 6 + … + ' + 2 * n : '1 + 2 + 3 + … + ' + n, v = st * n * (n + 1) / 2;
    return num('Calculează suma ' + T + '.', v, 'Punem primul cu ultimul: ' + st + ' + ' + st * n + ' = ' + st * (n + 1) + '. Al doilea cu penultimul dau tot atât. Sunt ' + n / 2 + ' perechi, deci ' + n / 2 + ' · ' + st * (n + 1) + ' = ' + v + '.', 'Adună primul număr cu ultimul, apoi al doilea cu penultimul. Ce observi?', { kind: 'gauss', eq2: n / 2 + ' · ' + st * (n + 1) });
  };
  G.c5SumOrder = function (R, lvl) {
    var z = smart(R, lvl); return orderQ('Pune pașii calculului în ordine.', [z.a + ' + ' + z.c + ' + ' + z.b, '= (' + z.a + ' + ' + z.b + ') + ' + z.c, '= ' + z.S + ' + ' + z.c, '= ' + (z.S + z.c)], 'Schimbăm ordinea ca să adunăm întâi ' + z.a + ' + ' + z.b + ' = ' + z.S + '.', 'Primul rând este suma, așa cum e scrisă la început.');
  };
  G.c5SumScale = function (R, lvl) {
    var m = tier(lvl, 20, 60, 200), a = R.int(8, m), b = R.int(8, m), s = a + b, c, d, g, T; do { c = R.int(4, s - 4); d = s - c; T = [c, d]; g = 0; while (T.length < 5 && g++ < 99) { var x = R.int(3, s - 3); if (T.indexOf(x) < 0 && x !== s) T.push(x); } } while (c === d || c === a || c === b || T.length < 5);
    return X.scale('Echilibrează balanța.', [{ t: String(a), v: a }, { t: String(b), v: b }], R.shuffle(T).map(function (x) { return { t: String(x), v: x }; }), c + ' + ' + d, 'În stânga sunt ' + a + ' + ' + b + ' = ' + s + '. În dreapta punem ' + c + ' + ' + d + ' = ' + s + '.', 'Află întâi cât este în stânga.');
  };

  /* ================= 3.2 Scăderea și calculul în coloană ================= */
  function colHide(R, a, b, r, cnt) { var L = [a, b, r].map(String), w = Math.max(L[0].length, L[1].length, L[2].length), C = R.shuffle(L[0].split('').concat(L[2].split('')).map(function (_, i) { return i; }).filter(function (i) { return i < w; })).slice(0, cnt); return C.map(function (c) { var o = [0, 1, 2].filter(function (z) { return c < L[z].length; }); return [R.pick(o), c]; }); }
  h.colHide = colHide;
  G.c5ColAdd = function (R, lvl) {
    var k = tier(lvl, 3, 4, 5), a = rk(R, k, false), b = rk(R, lvl === 0 ? 3 : k - (R.bool() ? 1 : 0), false), r = a + b;
    return { t: 'cols', a: a, b: b, op: '+', hide: colHide(R, a, b, r, tier(lvl, 3, 4, 5)), q: 'Găsește cifrele care lipsesc.', why: 'Adunăm de la dreapta la stânga. Când iese 10 sau mai mult, scriem unitățile și trecem 1 mai departe: ' + gs(a) + ' + ' + gs(b) + ' = ' + gs(r) + '.', hint: 'Începe cu coloana unităților.' };
  };
  G.c5ColSub = function (R, lvl) {
    var k = tier(lvl, 3, 4, 5), b, r, a, g = 0; do { a = rk(R, k, lvl > 0); b = R.int(Math.pow(10, k - 2) * 2, a - 11); r = a - b; } while ((r < 20 || String(b).length < 2) && g++ < 200);
    return { t: 'cols', a: a, b: b, op: '−', hide: colHide(R, a, b, r, tier(lvl, 3, 4, 5)), q: 'Găsește cifrele care lipsesc.', why: 'Scădem de la dreapta la stânga. Când cifra de sus este prea mică, împrumutăm 1 de la ordinul următor: ' + gs(a) + ' − ' + gs(b) + ' = ' + gs(r) + '.', hint: 'Poți verifica prin adunare: diferența plus scăzătorul dă descăzutul.' };
  };
  G.c5Sub = function (R, lvl) {
    var a, b; if (R.bool()) { a = R.int(2, 9) * tier(lvl, 100, 1000, 10000); b = rk(R, tier(lvl, 2, 3, 4), false); } else { a = rk(R, tier(lvl, 3, 4, 5), false); b = rk(R, tier(lvl, 2, 3, 4), false); if (b >= a) return G.c5Sub(R, lvl); }
    return num('Calculează.', a - b, gs(a) + ' − ' + gs(b) + ' = ' + gs(a - b) + '. Proba: ' + gs(a - b) + ' + ' + gs(b) + ' = ' + gs(a) + '.', 'Verifică prin adunare.', { eq: gs(a) + ' − ' + gs(b) });
  };
  G.c5SubBug = function (R, lvl) {
    var T = R.int(tier(lvl, 3, 12, 31), tier(lvl, 9, 39, 89)) * 10, d = R.int(1, 3), a = T + R.int(15, 90) * tier(lvl, 1, 3, 9), b = T - d, bad = R.bool(0.75);
    return { t: 'bug', q: 'Care linie conține greșeala?', lines: bad ? [a + ' − ' + b, '= ' + a + ' − ' + T + ' − ' + d, '= ' + (a - T) + ' − ' + d, '= ' + (a - T - d)] : [a + ' − ' + b, '= ' + a + ' − ' + T + ' + ' + d, '= ' + (a - T) + ' + ' + d, '= ' + (a - T + d + 10)], bad: bad ? 1 : 3, why: (bad ? 'Am scăzut ' + T + ' în loc de ' + b + ', adică prea mult cu ' + d + '. De aceea trebuie să adunăm ' + d + ' înapoi: ' : 'Ultimul calcul este greșit: ') + (a - T) + ' + ' + d + ' = ' + (a - b) + '.', hint: 'Dacă scazi mai mult decât trebuia, ce faci apoi?' };
  };
  G.c5SumChain = function (R, lvl) {
    var n = tier(lvl, 3, 4, 4), u = tier(lvl, 1, 5, 25), v = R.int(10, 40) * u, s = v, ops = [], i; for (i = 0; i < n; i++) { var x = R.int(3, 15) * u, m = R.bool() && v - x > 0; ops.push(X.op(m ? '−' : '+', x)); v += m ? -x : x; } var hd = []; for (i = 1; i <= n; i++) hd.push(i); if (lvl === 2) { hd = [0, 1, 3, 4]; }
    var o = X.chain('Completează lanțul.', F(s), ops, hd, { hint: lvl === 2 ? 'Spre stânga facem operația inversă: în loc de adunare, scădere.' : 'Fă pe rând fiecare operație.' }); o.why = 'Numerele lanțului sunt ' + o.vals.map(PM.fmtF).join('; ') + '.'; return o;
  };
  G.c5MoreWord = function (R, lvl) {
    var a = R.int(tier(lvl, 20, 120, 400), tier(lvl, 80, 400, 900)), d = R.int(5, Math.floor(a / 3)), z = R.int(0, tier(lvl, 1, 3, 3)), N = R.pick([['Ana', 'Mihai'], ['Dan', 'Irina'], ['Vlad', 'Maria']]), T = R.pick([['timbre', 'de timbre'], ['puncte', 'de puncte'], ['pagini citite', 'de pagini citite']]), q = function (n) { var r = n % 100; return n + ' ' + (r === 0 || r >= 20 ? T[1] : T[0]); };
    if (z === 0) return num(N[0] + ' are ' + q(a) + ', iar ' + N[1] + ' are cu ' + d + ' mai multe. Câte are ' + N[1] + '?', a + d, '„Cu ' + d + ' mai multe” înseamnă adunare: ' + a + ' + ' + d + ' = ' + (a + d) + '.', 'Cine are mai multe?', { eq2: a + ' + ' + d });
    if (z === 1) return num(N[0] + ' are ' + q(a) + ', iar ' + N[1] + ' are cu ' + d + ' mai puține. Câte are ' + N[1] + '?', a - d, '„Cu ' + d + ' mai puține” înseamnă scădere: ' + a + ' − ' + d + ' = ' + (a - d) + '.', 'Cine are mai puține?', { eq2: a + ' − ' + d });
    if (z === 2) return num(N[0] + ' are ' + q(a) + ', iar ' + N[1] + ' are cu ' + d + ' mai puține. Câte au împreună?', 2 * a - d, N[1] + ' are ' + a + ' − ' + d + ' = ' + (a - d) + '. Împreună au ' + a + ' + ' + (a - d) + ' = ' + (2 * a - d) + '.', 'Sunt doi pași: întâi afli cât are ' + N[1] + '.', { eq2: a + ' + ' + a + ' − ' + d });
    return num(N[0] + ' are ' + q(a) + '. Are cu ' + d + ' mai multe decât ' + N[1] + '. Câte are ' + N[1] + '?', a - d, N[1] + ' are mai puține decât ' + N[0] + ', deci scădem: ' + a + ' − ' + d + ' = ' + (a - d) + '.', 'Citește atent: cine are mai multe?', { eq2: a + ' − ' + d });
  };
  G.c5DiffPop = function (R, lvl) {
    var v = R.int(tier(lvl, 12, 25, 60), tier(lvl, 30, 60, 150)), O = ['+', '−', '−'];
    return X.pop(R, 'Sparge baloanele cu rezultatul ' + v + '.', { k: 'eq', v: String(v) }, function () { return way(R, v, O); }, function () { return way(R, near(R, v, 10), O); }, 'Calculăm fiecare diferență. Dacă mărim ambele numere cu la fel de mult, diferența nu se schimbă.', 'Verifică întâi cifra unităților.');
  };

  /* ================= 3.3 Termenul necunoscut ================= */
  function unk(R, lvl) { var m = tier(lvl, 50, 200, 900), x = R.int(5, m), b = R.int(5, m), z = R.int(0, 3); return z === 0 ? { t: 'x + ' + b + ' = ' + (x + b), x: x, r: x + b + ' − ' + b, w: x + b + ' + ' + b, n: 'Termenul necunoscut se află prin scădere' } : z === 1 ? { t: b + ' + x = ' + (x + b), x: x, r: x + b + ' − ' + b, w: x + b + ' + ' + b, n: 'Termenul necunoscut se află prin scădere' } : z === 2 ? { t: 'x − ' + b + ' = ' + x, x: x + b, r: x + ' + ' + b, w: Math.max(x, b) + ' − ' + Math.min(x, b), n: 'Descăzutul se află adunând diferența cu scăzătorul' } : { t: x + b + ' − x = ' + b, x: x, r: x + b + ' − ' + b, w: x + b + ' + ' + b, n: 'Scăzătorul se află scăzând diferența din descăzut' }; }
  h.unk = unk;
  G.c5Unknown = function (R, lvl) { var z = unk(R, lvl); return num('Află numărul x.', z.x, z.n + ': x = ' + z.r + ' = ' + z.x + '.', 'Înlocuiește x cu răspunsul tău și verifică egalitatea.', { kind: 'solve', eq: z.t }); };
  G.c5UnkMatch = function (R, lvl) {
    var L = some(R, function () { return unk(R, lvl); }, 4, function (z) { return z.x; });
    return { t: 'match', kind: 'eqsol', q: 'Unește fiecare ecuație cu soluția ei.', pairs: L.map(function (z) { return [z.t, 'x = ' + z.x]; }), why: 'Verificăm prin înlocuire. De exemplu, ' + L[0].t.replace('x', L[0].x) + '.', hint: 'Pune valoarea lui x în ecuație și calculează.' };
  };
  G.c5UnkSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 6; i++) { var z = unk(R, lvl), y = unk(R, lvl), b = near(R, y.x, 10); T.push({ t: z.t + '\nx = ' + z.x, sol: { eq: z.t, x: z.x } }); W.push({ t: y.t + '\nx = ' + b, sol: { eq: y.t, x: b } }); }
    return swipe(R, 'Este bună soluția?', T, W, 'O soluție se verifică punând numărul în locul lui x. Egalitatea trebuie să fie adevărată.', 'Înlocuiește x și calculează.') || G.c5UnkSwipe(R, lvl);
  };
  G.c5UnkBug = function (R, lvl) {
    var z, w; do { z = unk(R, lvl); w = h.ev(z.w); } while (w === z.x || w === null); var bad = R.bool(0.7) ? 1 : 2;
    return { t: 'bug', kind: 'eqbug', eq: z.t, q: 'Care linie conține greșeala?', lines: bad === 1 ? [z.t, 'x = ' + z.w, 'x = ' + w] : [z.t, 'x = ' + z.r, 'x = ' + (z.x + 10)], bad: bad, why: z.n + ': x = ' + z.r + ' = ' + z.x + '.', hint: 'Ce operație se face ca să aflăm numărul x?' };
  };
  G.c5Think = function (R, lvl) {
    var z = R.int(0, tier(lvl, 1, 3, 3)), x = R.int(8, tier(lvl, 60, 200, 700)), b = R.int(6, tier(lvl, 40, 150, 500)), c = R.int(3, 30), v, q, e, w;
    if (z === 0) { v = x + b; q = 'I-am adăugat ' + b + ' și am obținut ' + v; e = 'x + ' + b + ' = ' + v; w = v + ' − ' + b + ' = ' + x; } else if (z === 1) { x += b; v = x - b; q = 'Din el am scăzut ' + b + ' și am obținut ' + v; e = 'x − ' + b + ' = ' + v; w = v + ' + ' + b + ' = ' + x; }
    else if (z === 2) { v = x; x = b + 5; v = x + c + b; q = 'I-am adăugat ' + c + ', apoi încă ' + b + ' și am obținut ' + v; e = 'x + ' + c + ' + ' + b + ' = ' + v; w = v + ' − ' + b + ' − ' + c + ' = ' + x; } else { v = x; x = v + b; q = 'L-am scăzut din ' + (x + v) + ' și am obținut ' + v; e = x + v + ' − x = ' + v; w = x + v + ' − ' + v + ' = ' + x; }
    return num('M-am gândit la un număr. ' + q + '. La ce număr m-am gândit?', x, 'Scriem ' + e + '. Aflăm x: ' + w + '.', 'Scrie povestea ca o ecuație cu x.', { kind: 'think', eqh: e });
  };
  G.c5UnkFill = function (R, lvl) {
    var m = tier(lvl, 40, 90, 400), a, b, c, d, T; do { a = R.int(6, m); b = R.int(6, m); c = R.int(6, m); d = R.int(6, m); T = [a, c, a + 10, Math.abs(c - 10) + 1, c + 1]; } while (T.some(function (x, i) { return T.indexOf(x) !== i; }));
    return h.fill('Completează egalitățile.', ['▢ + ' + b + ' = ' + (a + b), c + d + ' − ▢ = ' + d], R.shuffle(T.map(String)), 'La prima: ' + (a + b) + ' − ' + b + ' = ' + a + '. La a doua: ' + (c + d) + ' − ' + d + ' = ' + c + '.', 'Folosește scăderea ca să afli ce lipsește.');
  };

  /* ================= 4.1 Proprietățile înmulțirii ================= */
  G.c5MulProp = function (R, lvl) {
    var u = tier(lvl, 9, 20, 60), a = R.int(3, u), b, c = R.int(2, 9), d = R.int(2, 9), k = R.int(2, 9); do { b = R.int(3, u); } while (b === a); var L = [[a + ' · ' + b + ' = ' + b + ' · ' + a, 'comutativitate'], ['(' + a + ' · ' + c + ') · ' + d + ' = ' + a + ' · (' + c + ' · ' + d + ')', 'asociativitate'], [k + ' · (' + a + ' + ' + d + ') = ' + k + ' · ' + a + ' + ' + k + ' · ' + d, 'distributivitate'], [b + ' · 1 = ' + b, 'element neutru']];
    return { t: 'match', kind: 'prop', q: 'Ce proprietate folosește fiecare egalitate?', pairs: L, why: 'La înmulțire, elementul neutru este 1: orice număr înmulțit cu 1 rămâne la fel. Distributivitatea leagă înmulțirea de adunare.', hint: 'Ce s-a schimbat: ordinea, paranteza sau numărul de înmulțiri?' };
  };
  function round3(R, lvl) { var P = R.pick(tier(lvl, [[2, 5], [5, 20], [25, 4]], [[25, 4], [50, 2], [5, 20], [125, 8]], [[125, 8], [25, 4], [250, 4], [50, 20]])), c = R.int(3, tier(lvl, 19, 49, 99)); if (R.bool()) P = [P[1], P[0]]; return { a: P[0], b: P[1], c: c, S: P[0] * P[1] }; }
  G.c5MulSmart = function (R, lvl) { var z = round3(R, lvl); return num('Calculează isteț.', z.S * z.c, 'Schimbăm ordinea: ' + z.a + ' · ' + z.b + ' = ' + gs(z.S) + ', apoi ' + gs(z.S) + ' · ' + z.c + ' = ' + gs(z.S * z.c) + '.', 'Caută doi factori care dau un număr rotund.', { eq: z.a + ' · ' + z.c + ' · ' + z.b }); };
  G.c5MulMem = function (R, lvl) {
    var L = some(R, function () { var z = round3(R, lvl); return [z.a + ' · ' + z.c + ' · ' + z.b, gs(z.S * z.c)]; }, 6, function (x) { return x[1]; });
    return memory(R, lvl, 'Găsește perechile: produsul și rezultatul lui.', L, 'Înmulțim întâi factorii care dau 10, 100 sau 1000: 2 · 5 = 10, 25 · 4 = 100, 125 · 8 = 1000.');
  };
  G.c5DistFill = function (R, lvl) {
    var a = R.int(3, 9), b = tier(lvl, 10, R.pick([20, 30, 50]), 100), c, d; do { c = R.int(2, 9); d = R.int(2, 9); } while (c === d || c === a); var T = [c, b, a, d, b + c].filter(function (x, i, L) { return L.indexOf(x) === i; });
    return h.fill('Desparte înmulțirea în două mai ușoare.', [a + ' · ' + (b + c) + ' = ' + a + ' · ▢ + ' + a + ' · ▢', '= ' + a * b + ' + ' + a * c].slice(0, 1), R.shuffle(T.map(String)), a + ' · ' + (b + c) + ' = ' + a + ' · ' + b + ' + ' + a + ' · ' + c + ' = ' + a * b + ' + ' + a * c + ' = ' + a * (b + c) + '.', 'Scrie ' + (b + c) + ' ca sumă de două numere.');
  };
  G.c5MulOrder = function (R, lvl) {
    if (lvl && R.bool()) { var a = R.int(4, 9), b = R.pick([20, 30, 40, 60]), c = R.int(2, 9); return orderQ('Pune pașii calculului în ordine.', [a + ' · ' + (b + c), '= ' + a + ' · (' + b + ' + ' + c + ')', '= ' + a + ' · ' + b + ' + ' + a + ' · ' + c, '= ' + a * b + ' + ' + a * c, '= ' + a * (b + c)], 'Despărțim ' + (b + c) + ' în ' + b + ' + ' + c + ' și înmulțim fiecare parte cu ' + a + '.', 'Întâi despărțim factorul mai mare.'); }
    var z = round3(R, lvl); return orderQ('Pune pașii calculului în ordine.', [z.a + ' · ' + z.c + ' · ' + z.b, '= (' + z.a + ' · ' + z.b + ') · ' + z.c, '= ' + gs(z.S) + ' · ' + z.c, '= ' + gs(z.S * z.c)], 'Schimbăm ordinea factorilor ca să ajungem la ' + gs(z.S) + '.', 'Primul rând este produsul de la început.');
  };
  G.c5MulMaze = function (R, lvl) {
    var v = R.pick(tier(lvl, [24, 36, 40], [48, 60, 72], [72, 84, 96, 120])), O = ['·', '·', '·', ':', '+'];
    return maze(R, 'Du bufnița la cadou. Calcă doar pe calcule cu rezultatul ' + v + '.', { k: 'eq', v: String(v) }, function () { return way(R, v, O); }, function () { return way(R, near(R, v, 8), O); }, 'Numărul ' + v + ' se poate scrie ca produs în mai multe feluri: ' + [2, 3, 4].filter(function (d) { return v % d === 0; }).map(function (d) { return d + ' · ' + v / d + ' = ' + v; }).join('; ') + '.', 'Calculează în minte fiecare produs.');
  };
  G.c5MulSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 5; i++) { var a = R.int(3, 9), b = R.pick([10, 20, 30]), c = R.int(2, 9), k = R.int(2, tier(lvl, 9, 20, 40)); T.push({ t: a + ' · ' + (b + c) + ' = ' + a + ' · ' + b + ' + ' + a + ' · ' + c }, { t: k + ' · 0 = 0' }, { t: '4 · ' + k + ' · 25 = 100 · ' + k }); W.push({ t: a + ' · ' + (b + c) + ' = ' + a + ' · ' + b + ' + ' + c }, { t: k + ' · 1 = 1' }, { t: k + ' · 0 = ' + k }, { t: '5 · ' + k + ' · 20 = 25 · ' + k }); }
    return swipe(R, 'Adevărat sau fals?', T, W, 'La distributivitate, factorul din față înmulțește ambii termeni. Orice număr înmulțit cu 0 dă 0, iar înmulțit cu 1 rămâne la fel.', 'Compară cele două părți, fără să calculezi tot.') || G.c5MulSwipe(R, lvl);
  };

  /* ================= 4.2 Factorul comun și trucurile ================= */
  function fact(R, lvl) { var a = R.int(3, tier(lvl, 9, 25, 48)), S = R.pick(tier(lvl, [10, 20], [100], [100, 1000])), b, mi = lvl > 0 && R.bool(0.4); do { b = mi ? S + R.int(2, 19) : R.int(2, S - 2); } while (b === a || S - b === a || b - S === a); return mi ? { a: a, b: b, c: b - S, S: S, o: '−' } : { a: a, b: b, c: S - b, S: S, o: '+' }; }
  G.c5Factor = function (R, lvl) { var z = fact(R, lvl); return num('Calculează isteț.', z.a * z.S, 'Factorul comun este ' + z.a + ': ' + z.a + ' · (' + z.b + ' ' + z.o + ' ' + z.c + ') = ' + z.a + ' · ' + z.S + ' = ' + gs(z.a * z.S) + '.', 'Ce număr apare în ambele produse?', { eq: z.a + ' · ' + z.b + ' ' + z.o + ' ' + (lvl === 2 ? z.c + ' · ' + z.a : z.a + ' · ' + z.c) }); };
  G.c5FactOrder = function (R, lvl) { var z = fact(R, lvl); return orderQ('Pune pașii calculului în ordine.', [z.a + ' · ' + z.b + ' ' + z.o + ' ' + z.a + ' · ' + z.c, '= ' + z.a + ' · (' + z.b + ' ' + z.o + ' ' + z.c + ')', '= ' + z.a + ' · ' + z.S, '= ' + gs(z.a * z.S)], 'Scoatem factorul comun ' + z.a + ' în fața parantezei, apoi calculăm paranteza.', 'Primul rând este calculul de la început.'); };
  function trick(R, lvl) { var a = R.int(12, tier(lvl, 39, 89, 98)), k = R.pick(tier(lvl, [9, 11], [9, 11, 99, 101], [99, 101, 98, 999])), S = k < 20 ? 10 : k < 200 ? 100 : 1000, d = k - S; return { a: a, k: k, S: S, d: d, s: a + ' · ' + S + (d < 0 ? ' − ' : ' + ') + (Math.abs(d) === 1 ? a : a + ' · ' + Math.abs(d)), v: a * k }; }
  G.c5Trick = function (R, lvl) { var z = trick(R, lvl); return num('Calculează în minte, cu un truc.', z.v, z.k + ' este ' + z.S + (z.d < 0 ? ' − ' : ' + ') + Math.abs(z.d) + ', deci ' + z.a + ' · ' + z.k + ' = ' + z.s + ' = ' + gs(z.a * z.S) + (z.d < 0 ? ' − ' : ' + ') + z.a * Math.abs(z.d) + ' = ' + gs(z.v) + '.', 'Înmulțește cu ' + z.S + ', apoi ' + (z.d < 0 ? 'scade ce e în plus' : 'adaugă ce lipsește') + '.', { eq: z.a + ' · ' + z.k }); };
  G.c5TrickMatch = function (R, lvl) {
    var a = R.int(12, 89), K = lvl === 0 ? [9, 11, 12, 8] : [9, 11, 99, 101], L = K.map(function (k) { var S = k < 20 ? 10 : 100, d = k - S; return [a + ' · ' + k, a + ' · ' + S + (d < 0 ? ' − ' : ' + ') + (Math.abs(d) === 1 ? a : a + ' · ' + Math.abs(d))]; });
    return { t: 'match', q: 'Unește produsele cu trucul potrivit.', pairs: R.shuffle(L), why: 'Scriem factorul ca un număr rotund plus sau minus ceva mic: ' + L[0].join(' = ') + '.', hint: 'De ce număr rotund este aproape al doilea factor?' };
  };
  G.c5FactBug = function (R, lvl) {
    var a = R.int(12, 60), S = lvl === 0 ? 10 : 100, z = R.bool(); return { t: 'bug', q: 'Care linie conține greșeala?', lines: z ? [a + ' · ' + (S - 1), '= ' + a + ' · (' + S + ' − 1)', '= ' + a + ' · ' + S + ' − 1', '= ' + a * S + ' − 1', '= ' + (a * S - 1)] : [a + ' · ' + (S + 1), '= ' + a + ' · (' + S + ' + 1)', '= ' + a + ' · ' + S + ' + ' + a, '= ' + (a * S + a + S)], bad: z ? 2 : 3, why: z ? 'Și numărul 1 se înmulțește cu ' + a + ': ' + a + ' · ' + S + ' − ' + a + ' = ' + (a * S - a) + '.' : a * S + ' + ' + a + ' = ' + (a * S + a) + '.', hint: z ? 'Factorul din față înmulțește fiecare număr din paranteză.' : 'Refă ultima adunare.' };
  };
  G.c5MulCmp = function (R, lvl) {
    var a = R.int(12, tier(lvl, 40, 90, 400)), b = R.int(12, tier(lvl, 40, 90, 400)), z = R.int(0, 3), L, r, d, w; if (z === 0) { L = a + ' · ' + b; r = b + ' · ' + a; d = 0; w = 'Schimbarea ordinii factorilor nu schimbă produsul.'; } else if (z === 1) { L = a + ' · ' + b; r = a + ' · ' + (b + 1); d = -1; w = 'Primul factor este același, iar al doilea este mai mare în dreapta.'; } else if (z === 2) { L = a + ' · ' + b + ' + ' + a; r = a + ' · ' + b; d = 1; w = 'În stânga avem același produs și încă ' + a + '.'; } else { L = a + ' · ' + (b + 1); r = a + ' · ' + b + ' + ' + a; d = 0; w = 'Dintr-un factor mai mare cu 1 iese încă o dată ' + a + ' în plus.'; }
    return H.cmp3('Compară fără să calculezi produsele.', L + ' ▢ ' + r, d, w, 'Ce au la fel cele două părți?');
  };
  G.c5FactSwipe = function (R, lvl) {
    var T = [], W = [], i; for (i = 0; i < 4; i++) { var a = R.int(3, tier(lvl, 9, 30, 60)), b = R.int(3, 20), c = R.int(3, 20); if (b === c) c++; T.push({ t: a + ' · ' + b + ' + ' + a + ' · ' + c + ' = ' + a + ' · ' + (b + c) }, { t: a + ' · 99 = ' + a + ' · 100 − ' + a }); W.push({ t: a + ' · ' + b + ' + ' + a + ' · ' + c + ' = ' + a + ' · ' + b * c }, { t: a + ' · 101 = ' + a + ' · 100 + 1' }, { t: a + ' · ' + b + ' + ' + c + ' = ' + a + ' · ' + (b + c) }); }
    return swipe(R, 'Adevărat sau fals?', T, W, 'Factorul comun se scoate numai dacă apare în ambele produse, iar în paranteză rămâne suma: 7 · 3 + 7 · 5 = 7 · 8.', 'Caută numărul care apare în ambele produse.') || G.c5FactSwipe(R, lvl);
  };

  /* ================= 4.3 În coloană, zerouri, factorul necunoscut ================= */
  G.c5ColMul = function (R, lvl) {
    var k = tier(lvl, 2, 3, 4), a = rk(R, k, lvl > 0 && R.bool()), b = R.pick([3, 7, 9]), r, w, H2; if (R.bool()) b = R.int(3, 9); r = a * b; w = String(r).length;
    H2 = R.shuffle(String(r).split('').map(function (_, i) { return i; })).slice(0, tier(lvl, 2, 3, 4)).map(function (c) { return [c < k && [3, 7, 9].indexOf(b) >= 0 && R.bool() ? 0 : 2, c]; });
    return { t: 'cols', a: a, b: b, op: '·', hide: H2, q: 'Găsește cifrele care lipsesc.', why: 'Înmulțim fiecare cifră cu ' + b + ', de la unități spre stânga, și ținem minte ce trece mai departe: ' + gs(a) + ' · ' + b + ' = ' + gs(r) + '.', hint: 'Începe cu unitățile: ' + a % 10 + ' · ' + b + ' = ' + a % 10 * b + '.' };
  };
  G.c5Zeros = function (R, lvl) {
    var a = R.int(2, tier(lvl, 12, 25, 45)), b = R.int(2, tier(lvl, 9, 12, 25)), p = R.int(1, 2), q = R.int(0, lvl + 1), A = a * Math.pow(10, p), B = b * Math.pow(10, q); if (a % 10 === 0) return G.c5Zeros(R, lvl);
    return num('Calculează.', A * B, 'Înmulțim ' + a + ' · ' + b + ' = ' + a * b + ', apoi punem la sfârșit ' + pl(p + q, 'zero', 'zerouri') + ': ' + gs(A * B) + '.', 'Înmulțește fără zerourile de la sfârșit, apoi pune-le înapoi.', { eq: gs(A) + ' · ' + gs(B) });
  };
  G.c5ZeroMc = function (R, lvl) {
    var a = R.pick([25, 15, 35, 45, 12, 24, 75]), b = R.pick([2, 4, 6, 8]), p = R.int(1, tier(lvl, 1, 2, 3)), q = R.int(1, 2), v = a * b * Math.pow(10, p + q);
    return mcS(R, 'Cât face ' + gs(a * Math.pow(10, p)) + ' · ' + gs(b * Math.pow(10, q)) + '?', gs(v), [gs(v / 10), gs(v * 10), gs(v / 100)], { kind: 'eqv', val: a * Math.pow(10, p) + ' · ' + b * Math.pow(10, q), why: a + ' · ' + b + ' = ' + a * b + '. La sfârșit mai punem ' + pl(p + q, 'zero', 'zerouri') + ' din factori: ' + gs(v) + '.', hint: 'Produsul ' + a + ' · ' + b + ' poate avea și el un zero la sfârșit.' });
  };
  G.c5MulUnknown = function (R, lvl) {
    var x = R.int(3, tier(lvl, 12, 45, 120)), b = R.int(3, tier(lvl, 9, 12, 25)), z = R.bool(), v = x * b;
    return num('Află numărul x.', x, 'Factorul necunoscut se află împărțind produsul la celălalt factor: ' + gs(v) + ' : ' + b + ' = ' + x + '.', 'Înlocuiește x și verifică prin înmulțire.', { kind: 'solve', eq: (z ? 'x · ' + b : b + ' · x') + ' = ' + v });
  };
  var GOODS = [['Caiete', 6, 25], ['Bilete', 15, 60], ['Pixuri', 4, 14], ['Cărți', 45, 120], ['Mingi', 60, 150]];
  h.GOODS = GOODS;
  G.c5Price = function (R, lvl) {
    var g = R.pick(GOODS), p = R.int(g[1], g[2]), N = R.shuffle(tier(lvl, [2, 3, 4, 5, 10], [3, 5, 7, 10, 12], [6, 9, 11, 15, 20])).slice(0, 3), rows = [[1, p]].concat(N.sort(function (a, b) { return a - b; }).map(function (n) { return [n, n * p]; })), hide = [[1, 1], [2, 1], [3, lvl === 0 ? 1 : 0]];
    return { t: 'table', kind: 'prop', head: [g[0], 'Cost (lei)'], rows: rows, hide: hide, q: 'Completează tabelul.', why: 'Costul este numărul de bucăți înmulțit cu prețul: ' + rows.slice(1).map(function (r) { return r[0] + ' · ' + p + ' = ' + r[1]; }).join('; ') + '.', hint: 'O bucată costă ' + pl(p, 'leu', 'lei') + '.' };
  };
  G.c5MulTarget = function (R, lvl) {
    var a, b, c, d, v, s, z; do { a = R.int(2, 9); b = R.int(2, 9); c = R.int(2, tier(lvl, 9, 15, 25)); d = R.int(2, 9); z = R.bool(); v = a * b + (z ? c : -c); s = a + ' · ' + b + (z ? ' + ' : ' − ') + c; if (lvl === 2) { v = (a + b) * c - d; s = '(' + a + ' + ' + b + ') · ' + c + ' − ' + d; } } while (v < 3 || a === b || a === c || b === c || [a, b, c, d].indexOf(v) >= 0 || v > 300);
    return h.target(R, 'Combină numerele ca să ajungi la țintă.', lvl === 0 ? [a, b, c] : [a, b, c, d], v, s, 'O cale este ' + s + ' = ' + v + '.' + (lvl === 1 ? ' Un număr rămâne nefolosit.' : ''), 'Ce produs este aproape de ' + v + '?');
  };
  G.c5MulWord = function (R, lvl) {
    var r = R.int(6, tier(lvl, 12, 25, 40)), c = R.int(8, tier(lvl, 15, 30, 45)), l = R.int(3, 19), z = lvl === 0 ? 0 : R.int(0, 2);
    if (z === 0) return num('Într-o livadă sunt ' + pl(r, 'rând', 'rânduri') + ' de meri, cu câte ' + pl(c, 'copac', 'copaci') + ' pe fiecare rând. Câți meri sunt?', r * c, 'Adunăm de ' + r + ' ori numărul ' + c + ', adică înmulțim: ' + r + ' · ' + c + ' = ' + gs(r * c) + '.', 'De câte ori se repetă același număr?', { eq2: r + ' · ' + c });
    if (z === 1) return num('O sală are ' + pl(r, 'rând', 'rânduri') + ' cu câte ' + pl(c, 'scaun', 'scaune') + '. Au venit ' + pl(r * c - l, 'spectator', 'spectatori') + '. Câte scaune au rămas libere?', l, 'În sală sunt ' + r + ' · ' + c + ' = ' + gs(r * c) + ' scaune. Libere rămân ' + gs(r * c) + ' − ' + gs(r * c - l) + ' = ' + l + '.', 'Câte scaune are toată sala?', { eq2: r + ' · ' + c + ' − ' + (r * c - l) });
    return num('Un magazin a primit ' + pl(r, 'ladă', 'lăzi') + ' cu câte ' + pl(c, 'sticlă', 'sticle') + ' și încă ' + pl(l, 'sticlă', 'sticle') + ' separat. Câte sticle a primit?', r * c + l, 'În lăzi sunt ' + r + ' · ' + c + ' = ' + gs(r * c) + ' sticle. Cu cele separate: ' + gs(r * c) + ' + ' + l + ' = ' + gs(r * c + l) + '.', 'Află întâi câte sticle sunt în lăzi.', { eq2: r + ' · ' + c + ' + ' + l });
  };

  if (node) module.exports = PG;
})(typeof window !== 'undefined' ? window : globalThis);
