/* Desenele de pe cardul violet al capitolului curent (ecranul Capitole din Învață): fiecare clasă are desenul ei.
   PMChapArt.back(clasa)  = fundalul: modelul de hârtie, desenul din colț, desenul de jos și semnele;
   PMChapArt.front(clasa) = ilustrația clasei, lângă cardul alb cu teme.
   O clasă nouă: o intrare în ART (g = semnele [stânga %, sus %, mărime, rotire, text, opacitate], corner 300 x 300, base 360 x 120, front 270 x 116)
   și modelul ei de hârtie în css/parcurs.css (.ch__art--gN). */
(function () {
  'use strict';
  var LIME = '#B6E83A', GOLD = '#FFC93C', LAV = '#CDBBF0', INK = '#2C1952', PAPER = '#F4F0FB';
  var r1 = function (n) { return Math.round(n * 10) / 10; };

  /* ---------- unelte de desen ---------- */
  function ln(d, o, w, c, dash) { return '<path d="' + d + '" stroke="' + (c || '#fff') + '" stroke-opacity="' + o + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function ci(x, y, r, o, w, dash) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" stroke-opacity="' + o + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function dot(x, y, r, c, o) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + (c || LIME) + '"' + (o ? ' fill-opacity="' + o + '"' : '') + ' stroke="none"/>'; }
  function tx(x, y, s, t, c, o) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="middle" fill="' + (c || '#fff') + '" stroke="none"' + (o ? ' fill-opacity="' + o + '"' : '') + '>' + t + '</text>'; }
  function box(x, y, w, h, r, c, o) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + r + '" fill="' + c + '"' + (o ? ' fill-opacity="' + o + '"' : '') + ' stroke="none"/>'; }
  function curve(f, a, b, n) { var d = '', i, x; for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; d += (i ? 'L' : 'M') + r1(x) + ' ' + r1(f(x)); } return d; }
  function hops(x0, step, n, y, h) { var d = '', i; for (i = 0; i < n; i++) d += 'M' + (x0 + i * step) + ' ' + y + 'q' + step / 2 + ' ' + (-2 * h) + ' ' + step + ' 0'; return d; }

  /* ---------- clasa a 5-a: abacul, cuburile cu cifre, rigla ---------- */
  function ruler() {
    var d = '', i; for (i = 0; i <= 26; i++) d += 'M' + (14 + i * 11) + ' 0v' + (i % 5 ? 13 : 24);
    var n = ''; for (i = 0; i <= 5; i++) n += tx(14 + i * 55, 42, 15, i, '#fff', 0.34);
    return '<g transform="translate(-6 96) rotate(24)">' + '<rect x="0" y="0" width="330" height="58" rx="8" fill="#fff" fill-opacity=".05" stroke-opacity=".2" stroke-width="2"/>' + ln(d, 0.28) + n + '</g>';
  }
  function abacus() {
    var c = [LIME, GOLD, LAV, '#FF9A3C'], n = [2, 4, 1, 3], s = '', i, k, x;
    s += box(8, 4, 152, 8, 4, PAPER) + box(8, 12, 7, 80, 0, PAPER) + box(153, 12, 7, 80, 0, PAPER);
    for (i = 0; i < 4; i++) {
      x = 34 + i * 33.5; s += box(x - 1.5, 12, 3, 80, 0, PAPER, 0.55);
      for (k = 0; k < n[i]; k++) s += box(x - 13, 77 - k * 16, 26, 15, 7, INK) + box(x - 13, 76 - k * 16, 26, 12, 6, c[i]);
    }
    s += box(2, 94, 164, 22, 7, INK) + box(2, 91, 164, 21, 7, PAPER);
    for (i = 0; i < 4; i++) s += tx(34 + i * 33.5, 107, 15, n[i], '#3F236E');
    [[184, 74, GOLD, 1], [226, 74, LAV, 2], [205, 34, LIME, 3]].forEach(function (b) { s += box(b[0], b[1] + 4, 38, 38, 8, INK) + box(b[0], b[1], 38, 37, 8, b[2]) + tx(b[0] + 19, b[1] + 27, 23, b[3], '#3F236E'); });
    return s;
  }

  /* ---------- clasa a 6-a: copacul factorilor, cercurile cu divizori, salturile ---------- */
  function tree() {
    var P = [[135, 17, 60], [76, 55, 6], [194, 55, 10], [44, 96, 2], [108, 96, 3], [162, 96, 2], [226, 96, 5]], s = '';
    s += ln('M135 17L76 55M135 17L194 55M76 55L44 96M76 55L108 96M194 55L162 96M194 55L226 96', 0.55, 3.5);
    P.forEach(function (p, i) { var pr = i > 2, r = i ? 16 : 17; s += dot(p[0], p[1] + 3, r, INK) + dot(p[0], p[1], r, pr ? LIME : (i ? LAV : GOLD)) + tx(p[0], p[1] + 5.5, 16, p[2], '#2C1952'); });
    return s;
  }

  /* ---------- clasa a 7-a: melcul radicalilor, diagonala pătratului pe axă, mulțimile una în alta ---------- */
  function snail() {
    var u = 37, a = 0.35, x0 = 158, y0 = 158, s = '', n, r, x, y, X, Y;
    x = x0 + u * Math.cos(a); y = y0 - u * Math.sin(a); s += ln('M' + x0 + ' ' + y0 + 'L' + r1(x) + ' ' + r1(y), 0.22);
    for (n = 1; n <= 14; n++) {
      a += Math.atan(1 / Math.sqrt(n)); r = u * Math.sqrt(n + 1); X = x0 + r * Math.cos(a); Y = y0 - r * Math.sin(a);
      s += ln('M' + x0 + ' ' + y0 + 'L' + r1(X) + ' ' + r1(Y), 0.15) + ln('M' + r1(x) + ' ' + r1(y) + 'L' + r1(X) + ' ' + r1(Y), n % 2 ? 0.55 : 0.3, 2.5, n % 2 ? LIME : '#fff'); x = X; y = Y;
    }
    return s;
  }
  function diagonal() {
    var s = box(34, 8, 84, 84, 0, '#fff', 0.13) + ln('M34 92V8H118V92', 0.75, 3) + ln('M10 92H256M249 86l8 6l-8 6', 0.75, 3);
    s += ln('M118 8A118.8 118.8 0 0 1 152.8 92', 0.95, 2.5, GOLD, '3 7') + ln('M34 92L118 8', 1, 4.5, LIME) + ln('M202 86v12', 0.75, 3) + dot(34, 92, 5, '#fff') + dot(118, 92, 5, '#fff') + dot(152.8, 92, 7, GOLD);
    return s + tx(34, 114, 15, 0) + tx(116, 114, 15, 1) + tx(156, 114, 16, '√2', GOLD) + tx(202, 114, 15, 2) + '<g transform="rotate(-45 68 44)">' + tx(68, 44, 16, '√2', LIME) + '</g>';
  }

  /* ---------- clasa a 8-a: pătratul (a + b)², teorema lui Pitagora, puterile lui 2 ---------- */
  function binom() {
    var s = box(10, 10, 104, 104, 9, INK) + box(12, 6, 62, 62, 6, LAV) + box(77, 6, 35, 62, 6, LIME) + box(12, 71, 62, 35, 6, LIME) + box(77, 71, 35, 35, 6, GOLD);
    s += tx(43, 44, 22, 'a²', '#3F236E') + tx(94.5, 43, 17, 'ab', '#2C1952') + tx(43, 94, 17, 'ab', '#2C1952') + tx(94.5, 94, 17, 'b²', '#2C1952');
    return s + tx(196, 48, 30, '(a + b)²') + tx(196, 78, 18, 'a² + 2ab + b²', LIME);
  }
  function pythagoras() {
    /* triunghi 3-4-5 cu pătratele de pe laturi */
    var u = 26, x = 120, y = 178, a = 3 * u, b = 4 * u, s = '';
    var sq = function (d, c, o) { return '<path d="' + d + '" fill="' + c + '" fill-opacity="' + o + '" stroke-opacity=".28" stroke-width="2"/>'; };
    s += sq('M' + x + ' ' + y + 'v' + (-a) + 'h' + (-a) + 'v' + a + 'z', '#fff', 0.06) + sq('M' + x + ' ' + y + 'h' + b + 'v' + b + 'h' + (-b) + 'z', '#fff', 0.06);
    s += sq('M' + x + ' ' + (y - a) + 'L' + (x + b) + ' ' + y + 'l' + a + ' ' + (-b) + 'l' + (-b) + ' ' + (-a) + 'z', LIME, 0.12);
    return s + ln('M' + x + ' ' + y + 'v' + (-a) + 'l' + b + ' ' + a + 'z', 0.6, 3, LIME) + ln('M' + (x + 13) + ' ' + y + 'v-13h-13', 0.5, 2) + tx(x - 39, y - 32, 22, '9', '#fff', 0.35);
  }

  /* ---------- clasa a 9-a: parabola, cercul cu triunghiul înscris, intervalul ---------- */
  function parabola() {
    var s = ln('M12 84H258M251 78l8 6l-8 6M78 114V6M72 13l6-8l6 8', 0.75, 3) + ln('M145 8V112', 0.45, 2, '#fff', '3 7');
    s += ln('M50 8Q145 204 240 8', 1, 4.5, LIME) + dot(100, 84, 6, '#fff') + dot(190, 84, 6, '#fff') + dot(145, 106, 7, GOLD);
    return s + tx(112, 75, 16, 'x₁') + tx(178, 75, 16, 'x₂') + tx(212, 24, 18, 'f(x)', LIME) + tx(262, 106, 15, 'x');
  }

  /* ---------- clasa a 10-a: cercul trigonometric care se desface în sinusoidă ---------- */
  function sine() {
    var R = 44, x0 = 54, y0 = 58, a = Math.PI / 4, px = x0 + R * Math.cos(a), py = y0 - R * Math.sin(a);
    var f = function (x) { return y0 - R * Math.sin(a + (x - 116) / 22); };
    var s = '<circle cx="54" cy="58" r="44" fill="#fff" fill-opacity=".1" stroke-opacity=".85" stroke-width="3"/>' + ln('M4 58H262M54 6V110', 0.45, 2);
    s += ln('M' + r1(px) + ' ' + r1(py) + 'H116', 0.8, 2, '#fff', '3 6') + ln('M54 58L' + r1(px) + ' ' + r1(py), 0.95, 3.5) + ln('M' + r1(px) + ' 58V' + r1(py), 1, 4, GOLD) + ln(curve(f, 116, 260, 48), 1, 4.5, LIME);
    return s + dot(px, py, 6.5, LIME) + dot(116, py, 6.5, LIME) + tx(210, 24, 18, 'sin x', LIME);
  }

  /* ---------- clasa a 11-a: tangenta la grafic și matricea ---------- */
  function tangent() {
    /* f(x) = 96 - 62 sin((x - 24) / 48): tangenta în x = 62 */
    var f = function (x) { return 88 - 62 * Math.sin((x - 24) / 52); }, m = -62 / 52 * Math.cos((62 - 24) / 52), y = f(62);
    var s = ln('M8 98H184M177 92l8 6l-8 6M22 114V4M16 11l6-8l6 8', 0.75, 3) + ln(curve(f, 24, 172, 40), 0.95, 4.5, LAV);
    s += ln('M' + 24 + ' ' + r1(y + m * (24 - 62)) + 'L' + 108 + ' ' + r1(y + m * (108 - 62)), 1, 4, LIME) + dot(62, y, 7, GOLD) + tx(150, 20, 18, 'f′(x)', LIME);
    return s + ln('M208 22h-9v72h9M256 22h9v72h-9', 0.95, 3.5) + tx(217, 52, 21, 1) + tx(247, 52, 21, 0, LAV) + tx(217, 84, 21, 0, LAV) + tx(247, 84, 21, 1);
  }

  /* ---------- clasa a 12-a: aria de sub grafic ---------- */
  function area() {
    var f = function (x) { return 52 - 30 * Math.sin((x - 60) / 34) - (x - 60) * 0.08; }, s = '', i, x, y;
    for (i = 0; i < 8; i++) { x = 82 + i * 20; y = f(x + 10); s += box(x, y, 18, 94 - y, 3, i % 2 ? LIME : LAV, i % 2 ? 0.85 : 0.75); }
    s += ln('M62 96H262M255 90l8 6l-8 6', 0.75, 3) + ln(curve(f, 70, 254, 48), 1, 4.5, GOLD) + tx(82, 114, 15, 'a') + tx(242, 114, 15, 'b');
    return s + '<path d="M44 12c-14-6-18 6-18 20v52c0 14-5 26-18 19" stroke-width="7" stroke-opacity="1"/>' + tx(50, 34, 14, 'b') + tx(40, 106, 14, 'a');
  }
  function sphere() {
    return ci(160, 150, 110, 0.2) + '<ellipse cx="160" cy="150" rx="110" ry="36" stroke-opacity=".3" stroke="' + LIME + '" stroke-width="2.5"/><ellipse cx="160" cy="150" rx="44" ry="110" stroke-opacity=".16" stroke-width="2"/><ellipse cx="160" cy="150" rx="84" ry="110" stroke-opacity=".12" stroke-width="2"/><ellipse cx="160" cy="96" rx="95" ry="28" stroke-opacity=".14" stroke-width="2"/><ellipse cx="160" cy="204" rx="95" ry="28" stroke-opacity=".14" stroke-width="2"/>';
  }

  var AX = 'M0 96H360';
  function ticks(x0, step, n, y) { var d = '', i; for (i = 0; i < n; i++) d += 'M' + (x0 + i * step) + ' ' + (y - 6) + 'v12'; return d; }
  function nested() { var s = '', i; for (i = 0; i < 9; i++) { var k = 150 * Math.pow(0.8, i); s += '<rect x="' + r1(-k) + '" y="' + r1(-k) + '" width="' + r1(2 * k) + '" height="' + r1(2 * k) + '" rx="4" transform="translate(150 150) rotate(' + i * 13 + ')" stroke="' + (i % 3 === 2 ? LIME : '#fff') + '" stroke-opacity="' + (i % 3 === 2 ? 0.45 : 0.17) + '" stroke-width="2"/>'; } return s; }

  var ART = {
    5: {
      g: [[4, 5, 30, -10, '7', 0.18], [17, 3, 26, 8, '+', 0.2], [30, 6, 28, -6, '108', 0.17], [45, 3, 32, 8, '3 · 4', 0.17], [61, 9, 34, -8, '25', 0.18], [57, 32, 26, 0, '&lt;', 0.18]],
      corner: ruler, base: function () { return ln(AX, 0.18) + ln(ticks(24, 38, 9, 96), 0.18) + ln(hops(24, 76, 4, 90, 34), 0.3, 2.5, LIME); }, front: abacus
    },
    6: {
      g: [[4, 5, 30, -8, '2³', 0.18], [18, 4, 26, 6, '12 ⋮ 3', 0.17], [37, 5, 28, -5, '1, 2, 3, 6', 0.16], [60, 8, 34, 8, '7²', 0.18], [57, 32, 24, 0, '[4, 6]', 0.16]],
      corner: function () { return '<path d="M150 93a78 78 0 0 1 0 134a78 78 0 0 1 0-134z" fill="' + LIME + '" fill-opacity=".16" stroke="none"/>' + ci(110, 160, 78, 0.24, 2.5) + ci(190, 160, 78, 0.24, 2.5) + tx(68, 150, 24, 4, '#fff', 0.3) + tx(74, 196, 24, 12, '#fff', 0.3) + tx(150, 148, 24, 2, LIME, 0.6) + tx(150, 192, 24, 6, LIME, 0.6); },
      base: function () { return ln(AX, 0.18) + ln(hops(12, 48, 7, 96, 22), 0.2, 2.5) + ln(hops(12, 72, 5, 96, 40), 0.3, 2.5, LIME) + dot(156, 96, 5, GOLD, 0.7) + dot(300, 96, 5, GOLD, 0.7); }, front: tree
    },
    7: {
      g: [[4, 5, 30, -8, '±', 0.17], [17, 4, 26, 6, '0,(3)', 0.17], [36, 4, 34, -6, '√x', 0.19], [50, 8, 24, 6, '|−5|', 0.17], [61, 7, 30, 8, '3/4', 0.17], [57, 32, 26, 0, 'π', 0.18]],
      corner: snail, base: function () { return '<g transform="translate(120 120)">' + [[196, 104], [146, 76], [96, 48], [48, 22]].map(function (e, i) { return '<ellipse cx="' + -i * 12 + '" cy="0" rx="' + e[0] + '" ry="' + e[1] + '" stroke-opacity="' + (i === 3 ? 0.4 : 0.15) + '" stroke="' + (i === 3 ? LIME : '#fff') + '" stroke-width="2"/>'; }).join('') + tx(-36, -4, 16, 'ℕ', LIME, 0.5) + tx(34, -10, 18, 'ℤ', '#fff', 0.25) + tx(88, -14, 18, 'ℚ', '#fff', 0.25) + tx(148, -20, 18, 'ℝ', '#fff', 0.25) + '</g>'; }, front: diagonal
    },
    8: {
      g: [[4, 5, 30, -8, 'x²', 0.18], [17, 4, 26, 5, '10⁻³', 0.17], [35, 4, 30, -5, '2√3', 0.18], [52, 5, 26, 6, 'aⁿ', 0.18], [61, 12, 28, -6, '≈', 0.18], [57, 32, 22, 0, 'a² − b²', 0.15]],
      corner: pythagoras, base: function () { var s = '', i, h = [3, 6, 12, 24, 48]; for (i = 0; i < 5; i++) s += '<rect x="' + (20 + i * 42) + '" y="' + (118 - h[i]) + '" width="34" height="' + (h[i] + 10) + '" rx="5" fill="#fff" fill-opacity=".05" stroke="' + (i === 4 ? LIME : '#fff') + '" stroke-opacity="' + (i === 4 ? 0.4 : 0.18) + '" stroke-width="2"/>'; return s; }, front: binom
    },
    9: {
      g: [[4, 5, 28, -6, 'Δ', 0.19], [16, 4, 26, 5, '[2; 5)', 0.17], [35, 4, 28, -5, '|x − 3|', 0.17], [55, 5, 28, 6, 'ℝ', 0.19], [64, 14, 28, -6, '≤', 0.18], [57, 32, 26, 0, '∪', 0.18]],
      corner: function () { return ci(158, 158, 112, 0.2, 2.5) + ln('M158 46L61 214L255 214z', 0.45, 2.5, LIME) + ci(158, 158, 56, 0.16, 2, '3 9') + ln('M158 158V214', 0.25) + dot(158, 158, 5, '#fff', 0.5) + dot(158, 46, 6, LIME, 0.7) + dot(61, 214, 6, LIME, 0.7); },
      base: function () { return ln('M0 92H360', 0.2) + ln(ticks(30, 44, 7, 92), 0.18) + ln('M74 92H242', 0.45, 7, LIME) + dot(74, 92, 9, LIME, 0.75) + '<circle cx="250" cy="92" r="8" stroke="' + LIME + '" stroke-opacity=".6" stroke-width="3"/>'; }, front: parabola
    },
    10: {
      g: [[4, 5, 28, -6, 'log₂ 8', 0.17], [22, 4, 26, 5, 'cos α', 0.17], [40, 4, 30, -5, '2ˣ', 0.19], [51, 6, 26, 6, '30°', 0.18], [62, 12, 28, -6, 'tg', 0.17], [57, 32, 28, 0, 'π', 0.19]],
      corner: function () { return ci(170, 150, 118, 0.18) + ci(170, 150, 76, 0.15, 2, '3 9') + ln('M170 150L250 90', 0.3, 2.5) + ln('M40 150H300M170 20V280', 0.16) + ln('M218 150a48 48 0 0 0-10-29', 0.8, 3, LIME) + dot(70, 90, 6, LIME, 0.7) + ln('M170 150L70 90', 0.3, 2.5); },
      base: function () { return ln(curve(function (x) { return 116 - 60 * Math.pow(2, (x - 250) / 55); }, 0, 262, 40), 0.35, 2.5, LIME) + ln(curve(function (x) { return 116 - 60 * Math.pow(2, (60 - x) / 55); }, 48, 340, 40), 0.18, 2.5); }, front: sine
    },
    11: {
      g: [[4, 5, 30, -6, 'lim', 0.18], [16, 4, 28, 5, '∞', 0.2], [28, 4, 26, -5, 'x → 0', 0.17], [47, 4, 30, 6, 'aₙ', 0.18], [61, 10, 28, -6, 'det A', 0.16], [57, 32, 26, 0, 'f′', 0.18]],
      corner: nested, base: function () { var s = ln('M0 84H360', 0.3, 2, LIME, '6 8'), i; for (i = 0; i < 12; i++) s += dot(20 + i * 28, 84 + 34 * Math.pow(0.76, i) * (i % 2 ? -1 : 1), 4.5, '#fff', 0.3); return s; }, front: tangent
    },
    12: {
      g: [[4, 5, 28, -6, 'dx', 0.18], [16, 4, 28, 5, 'n!', 0.18], [27, 4, 28, -5, 'F(b) − F(a)', 0.16], [53, 5, 28, 6, 'i²', 0.18], [62, 12, 28, -6, 'P(A)', 0.16], [57, 32, 28, 0, '∑', 0.19]],
      corner: sphere, base: function () { return ln('M0 112H360', 0.18) + ln(curve(function (x) { return 110 - 56 * Math.exp(-Math.pow((x - 160) / 58, 2)); }, 0, 340, 50), 0.32, 2.5, LIME) + ln('M160 112V56', 0.16, 2, '#fff', '3 8'); }, front: area
    }
  };
  var of = function (g) { return ART[g] || ART[7]; };
  var FONT = ' font-family="\'Space Grotesk\', \'Plus Jakarta Sans\', system-ui, sans-serif" font-weight="700"';
  function svg(cls, w, h, body) { return '<svg class="' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + FONT + '>' + body + '</svg>'; }

  window.PMChapArt = {
    back: function (g) {
      var a = of(g), h = '<div class="ch__art ch__art--g' + (ART[g] ? g : 7) + '" aria-hidden="true">' + svg('ch__art-ring', 300, 300, a.corner()) + svg('ch__art-wave', 360, 120, a.base());
      a.g.forEach(function (x) { h += '<b class="ch__sym" style="left:' + x[0] + '%;top:' + x[1] + '%;font-size:' + x[2] + 'px;opacity:' + x[5] + ';transform:rotate(' + x[3] + 'deg)">' + x[4] + '</b>'; });
      [[92, 52, 16, 0.85], [33, 91, 11, 0.6], [26, 14, 11, 0.55]].forEach(function (x) { h += '<i class="ch__sp" style="left:' + x[0] + '%;top:' + x[1] + '%;opacity:' + x[3] + '"><svg viewBox="-12 -12 24 24" width="' + x[2] + '" height="' + x[2] + '"><path d="M0 -11l3 8l8 3l-8 3l-3 8l-3 -8l-8 -3l8 -3z" fill="' + LIME + '"/></svg></i>'; });
      return h + '</div>';
    },
    front: function (g) { return svg('ch__pic', 270, 116, of(g).front()); }
  };
})();
