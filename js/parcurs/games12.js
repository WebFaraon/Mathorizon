/* ============================================================
   Parcurs: jocurile clasei a 12-a, cu primitive și integrale (încărcat după games11.js; puntea este window.PLZ).
   Polinoamele sunt liste de coeficienți [c0, c1, c2, …]. Tipuri (specificațiile vin din gens12a.js și gens12b.js):
     updown  {rounds: [{c, a, b, k}], labels}   semnul lui f pe un interval: F crește, scade sau ambele
     pickg   {f, opts, a}                       graficul lui f sus, patru grafice jos: care poate fi F
     lift    {c, x, y, C}                       muți graficul în sus sau în jos până trece prin M
     bingo   {cells, calls: [{f, k}]}           tabla 3 pe 3: atingi rezultatul fiecărei integrale
     atelier {eq, steps: [{q, o, k}]}           schimbarea de variabilă, pas cu pas
     parts   {eq, ans, cards, res, F}           tabelul u, dv, du, v din cartonașe
     road    {v, x0, T, D, max}                 pui steagul unde ajunge mașina
     tank    {r, v0, n, goal, max}              alegi minutele, apoi se umple rezervorul
   În road și tank, v și r sunt liste [coeficient, exponent].
   Desene libere pentru paginile „Învață”: PLZ.game({k: 'tangent' | 'field' | 'dial' | 'lift' | 'road' | 'tank'}).
   ============================================================ */
(function () {
  'use strict';
  var PLZ = window.PLZ, PM = window.PM, PV = window.PV;
  if (!PLZ || !PM || !PV) return;
  var BUILD = PLZ.BUILD, m = PM.m, h = PV.h, pop = PV.pop;
  var reduce = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var answering = function () { return PLZ.phase() === 'answer'; };
  function btn(cls, html, label) { var b = h('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; }
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function finishSoon(ms) { PLZ.setGo(true); setTimeout(function () { if (answering()) PLZ.finish(); }, ms); }
  function add(p) { [].slice.call(arguments, 1).forEach(function (x) { p.appendChild(x); }); return p; }
  var state = function (el, r) { el.classList.remove('ok', 'no'); el.classList.add(r ? 'ok' : 'no'); };
  var nr = function (v) { return String(Math.round(v * 1000) / 1000).replace('-', '−').replace('.', ','); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function stepper(unit, less, more, on) {
    var a = btn('g5-k', '−', less), z = btn('g5-k', '+', more), v = h('b'), u = h('small', '', unit);
    a.onclick = function () { on(-1); }; z.onclick = function () { on(1); };
    return { el: add(h('div', 'g6-st'), a, add(h('div', 'g6-st__v'), v, u), z), set: function (t, lo, hi) { v.innerHTML = t; a.disabled = lo; z.disabled = hi; } };
  }
  function drag(el, on, move, start) {
    var id = null;
    el.addEventListener('pointerdown', function (e) { if (!on() || id !== null) return; id = e.pointerId; try { el.setPointerCapture(id); } catch (x) { /* fără captură merge oricum */ } if (start) start(e.clientX, e.clientY); move(e.clientX, e.clientY); });
    el.addEventListener('pointermove', function (e) { if (e.pointerId === id && on()) move(e.clientX, e.clientY); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { el.addEventListener(t, function (e) { if (e.pointerId === id) id = null; }); });
  }
  var val = function (c, x) { return c.reduceRight(function (s, k) { return s * x + k; }, 0); };
  var prim = function (c) { return [0].concat(c.map(function (k, i) { return k / (i + 1); })); };
  var deriv = function (c) { return c.slice(1).map(function (k, i) { return k * (i + 1); }); };
  var wsum = function (L, t) { return L.reduce(function (s, z) { return s + z[0] * Math.pow(t, z[1]); }, 0); };
  var wint = function (L, t) { return L.reduce(function (s, z) { return s + z[0] * Math.pow(t, z[1] + 1) / (z[1] + 1); }, 0); };
  function slider(el, label, lo, hi) { el.tabIndex = 0; el.setAttribute('role', 'slider'); el.setAttribute('aria-label', label); el.setAttribute('aria-valuemin', lo); el.setAttribute('aria-valuemax', hi); }
  function dotsRow(Q, box, got, at) { [].forEach.call(box.children, function (d, i) { d.className = got[i] === undefined ? (i === at ? 'cur' : '') : got[i] ? 'ok' : 'no'; }); }

  /* Un sistem de axe: x în [x0, x1], y în [y0, y1]; put = desenul de deasupra */
  function plot(o) {
    var W = o.w || 340, H = o.h || 220, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], X = function (x) { return (x - x0) / (x1 - x0) * W; }, Y = function (y) { return H - (y - y0) / (y1 - y0) * H; }, s = '', i, d;
    if (o.grid !== false) { d = ''; for (i = Math.ceil(x0); i <= x1; i++) if (i) d += 'M' + X(i).toFixed(1) + ' 0V' + H; for (i = Math.ceil(y0 / (o.gy || 1)) * (o.gy || 1); i <= y1; i += o.gy || 1) if (i) d += 'M0 ' + Y(i).toFixed(1) + 'H' + W; s += '<path class="gd" d="' + d + '"/>'; }
    if (o.under) s += o.under(X, Y, H, W);
    s += '<path class="ax" d="M0 ' + Y(0).toFixed(1) + 'H' + W + 'M' + X(0).toFixed(1) + ' 0V' + H + '"/>';
    if (!o.bare) { var t = Math.max(12, Math.min(H - 4, Y(0) + 14)); s += '<text x="' + (X(1)).toFixed(1) + '" y="' + t + '">1</text><text x="' + (X(0) - 8).toFixed(1) + '" y="' + t + '">0</text>'; }
    var line = function (f, cls, a, b) { var p = '', n = 90, u = a === undefined ? x0 : a, v = b === undefined ? x1 : b, k, x, y, up = true; for (k = 0; k <= n; k++) { x = u + (v - u) * k / n; y = Y(f(x)); if (y < -3 * H || y > 4 * H) { up = true; continue; } p += (up ? 'M' : 'L') + X(x).toFixed(1) + ' ' + y.toFixed(1); up = false; } return '<path class="' + cls + '" d="' + p + '"/>'; };
    s += o.put ? o.put(X, Y, line, H, W) : '';
    return { svg: '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + s + '</svg>', X: X, Y: Y, W: W, H: H };
  }
  var poly = function (c) { return function (x) { return val(c, x); }; };

  /* ================= updown: semnul lui f și mersul lui F ================= */
  function udGraph(q, small) { return plot({ h: small ? 210 : 200, x: [-5, 5], y: [-4.5, 4.5], bare: small, grid: !small, under: function (X, Y, H) { return '<rect class="bn" x="' + X(q.a).toFixed(1) + '" y="0" width="' + (X(q.b) - X(q.a)).toFixed(1) + '" height="' + H + '"/>'; }, put: function (X, Y, line) { return line(poly(q.c), 'cv') + line(poly(q.c), 'cv hot', q.a, q.b); } }).svg; }
  BUILD.updown = function (sp, el) {
    var Q = sp.rounds, at = 0, busy = false, got = [], wrap = h('div', 'g6-w'), dt = h('div', 'gm-sw__dots'), gx = h('div', 'g10-p g12-gr'), ks = h('div', 'g11-tr'), say = h('div', 'pv-say');
    Q.forEach(function () { dt.appendChild(h('i')); }); var bad = function () { return got.filter(function (x) { return x === false; }).length; };
    var K = sp.labels.map(function (t, i) { var b = btn('g11-tr__k', t); ks.appendChild(b); b.onclick = function () { pick(i); }; return b; });
    function deal() { gx.innerHTML = udGraph(Q[at]); say.textContent = 'Graficul ' + (at + 1) + ' din ' + Q.length; K.forEach(function (b) { b.classList.remove('ok', 'no'); }); dotsRow(Q, dt, got, at); }
    function pick(i) {
      if (busy || !answering() || at >= Q.length) return; busy = true; var k = Q[at].k, ok = i === k; got[at] = ok; K[k].classList.add('ok'); if (!ok) { K[i].classList.add('no'); shake(K[i]); } else pop(gx.firstChild);
      say.textContent = ['f este pozitivă aici, deci F crește.', 'f este negativă aici, deci F scade.', 'f își schimbă semnul aici.'][k]; dt.children[at].className = ok ? 'ok' : 'no';
      setTimeout(function () { busy = false; if (!answering()) return; at++; if (at < Q.length) deal(); else finishSoon(60); }, reduce() ? (ok ? 600 : 1200) : ok ? 1000 : 1900);
    }
    add(wrap, dt, gx, ks, say); el.appendChild(wrap); deal();
    return {
      canCheck: function () { return at >= Q.length; }, isRight: function () { return at >= Q.length && bad() <= 1; }, okEl: function () { return wrap; },
      mark: function () { var L = h('div', 'g11-tr__l'); Q.forEach(function (q, i) { L.appendChild(h('div', got[i] === false ? 'no' : 'ok', udGraph(q, true) + '<span>' + sp.labels[q.k] + '</span>')); }); wrap.innerHTML = ''; wrap.appendChild(L); L.classList.add('g12-l'); },
      extra: function () { return at >= Q.length && bad() > 1 ? 'Ai greșit la ' + bad() + ' din ' + Q.length + '. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= pickg: alege graficul lui F ================= */
  BUILD.pickg = function (sp, el) {
    var sel = -1, off = false, wrap = h('div', 'g6-w'), top = h('div', 'g10-p g12-gr g12-pk__t'), gr = h('div', 'g12-pk'), g = function (c, cls, H) { return plot({ h: H, x: [-4, 4], y: [-4, 4], grid: false, bare: true, put: function (X, Y, line) { return line(poly(c), cls); } }).svg; };
    top.innerHTML = '<span class="g12-tag">f</span>' + g(sp.f, 'cv hot', 190);
    var K = sp.opts.map(function (c, i) { var b = btn('g12-pk__k g12-gr', '<span class="g12-tag">' + 'ABCD'.charAt(i) + '</span>' + g(c, 'cv', 230), 'Graficul ' + 'ABCD'.charAt(i)); b.onclick = function () { if (off || !answering()) return; sel = i; K.forEach(function (x, j) { x.classList.toggle('on', j === i); }); PLZ.setGo(true); }; gr.appendChild(b); return b; });
    add(wrap, top, gr); el.appendChild(wrap);
    return {
      canCheck: function () { return sel >= 0; }, isRight: function () { return sel === sp.a; }, okEl: function () { return K[sp.a]; }, answerText: function () { return 'graficul ' + 'ABCD'.charAt(sp.a); },
      key: function (k) { var i = '1234'.indexOf(k); if (i >= 0 && K[i] && !off) K[i].click(); },
      mark: function (r) { off = true; K.forEach(function (b, i) { b.disabled = true; b.classList.remove('on'); if (i === sp.a) b.classList.add('ok'); else if (i === sel && !r) b.classList.add('no'); }); }
    };
  };

  /* ================= lift: constanta C mută graficul ================= */
  function lift(o) {
    var C = 0, off = false, st, from = 0, c0 = 0, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g12-gr g12-lf'), say = h('div', 'pv-say'), G, LIM = o.live ? 6 : 9, R = o.live ? 8 : 10;
    slider(bx, 'Constanta C', -LIM, LIM);
    function draw() {
      G = plot({ h: 280, x: [-5, 5], y: [-R, R], gy: 2, put: function (X, Y, line) {
        var s = '', i; if (o.live) for (i = -6; i <= 6; i += 2) s += line(function (x) { return val(o.c, x) + i; }, 'cv gh');
        s += line(function (x) { return val(o.c, x) + C; }, 'cv hot');
        if (o.live) { var x = o.x, y = val(o.c, x) + C, k = val(deriv(o.c), x); s += line(function (t) { return y + k * (t - x); }, 'cv tg', x - 1.3, x + 1.3) + '<circle class="pt" cx="' + X(x) + '" cy="' + Y(y) + '" r="7"/>'; }
        else { var dy = Y(o.y) < 22 ? 20 : -11, dx = o.x > 3 ? -14 : 14; s += '<circle class="tr" cx="' + X(o.x) + '" cy="' + Y(o.y) + '" r="8"/><text class="nm" x="' + (X(o.x) + dx) + '" y="' + (Y(o.y) + dy) + '">M</text>'; }
        return s;
      } });
      bx.innerHTML = G.svg; st.set(m('C = ' + nr(C)), off || C <= -LIM, off || C >= LIM); bx.setAttribute('aria-valuenow', C);
      if (o.live) say.innerHTML = m('F(x) = ' + o.tx + (C ? (C < 0 ? ' − ' : ' + ') + Math.abs(C) : '')) + '. Panta în punctul ales rămâne ' + m(nr(val(deriv(o.c), o.x))) + '.';
    }
    function go(v) { v = clamp(Math.round(v), -LIM, LIM); if (off || v === C) return; C = v; draw(); if (o.on) o.on(); }
    st = stepper('', 'Mută în jos', 'Mută în sus', function (d) { go(C + d); });
    drag(bx, function () { return !off; }, function (x, y) { go(c0 + (from - y) / bx.getBoundingClientRect().height * 2 * R); }, function (x, y) { from = y; c0 = C; });
    bx.addEventListener('keydown', function (e) { var d = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0; if (d) { e.preventDefault(); go(C + d); } });
    add(wrap, bx); if (o.live) add(wrap, say); add(wrap, st.el); draw();
    return { el: wrap, box: bx, get: function () { return C; }, lock: function (v) { off = true; C = v; draw(); } };
  }
  BUILD.lift = function (sp, el) {
    var moved = false, x = lift({ c: sp.c, x: sp.x, y: sp.y, on: function () { moved = true; if (answering()) PLZ.setGo(true); } });
    el.appendChild(x.el);
    return { canCheck: function () { return moved; }, isRight: function () { return x.get() === sp.C; }, okEl: function () { return x.box; }, answerText: function () { return 'C = ' + nr(sp.C); }, mark: function (r) { x.lock(sp.C); state(x.box, r); } };
  };

  /* ================= bingo ================= */
  BUILD.bingo = function (sp, el) {
    var at = 0, miss = 0, wrap = h('div', 'g6-w'), call = h('div', 'g12-eq g12-bg__c'), gr = h('div', 'g12-bg'), say = h('div', 'pv-say'), N = sp.calls.length;
    var K = sp.cells.map(function (t, i) { var b = btn('g12-bg__k' + (t.replace(/[{}^√\[\]]/g, '').length > 13 ? ' sm' : ''), '<span>' + m(t) + '</span>'); gr.appendChild(b); b.onclick = function () { pick(i, b); }; return b; });
    function deal() { call.innerHTML = m(sp.calls[at].f + ' = ?'); pop(call); say.textContent = 'Integrala ' + (at + 1) + ' din ' + N; }
    function pick(i, b) {
      if (!answering() || at >= N || b.classList.contains('ok')) return;
      if (i !== sp.calls[at].k) { miss++; shake(b); say.textContent = 'Nu este aceasta. Derivează rezultatul de pe pătrat.'; return; }
      b.classList.add('ok'); pop(b); at++; if (at < N) deal(); else { line(); call.textContent = 'Bingo!'; say.textContent = ''; finishSoon(reduce() ? 50 : 900); }
    }
    function line() { var on = sp.calls.map(function (c) { return c.k; }); [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]].forEach(function (L) { if (L.every(function (i) { return on.indexOf(i) >= 0; })) L.forEach(function (i) { K[i].classList.add('win'); }); }); }
    add(wrap, call, gr, say); el.appendChild(wrap); PM.glue(gr); deal();
    return {
      canCheck: function () { return at >= N; }, isRight: function () { return at >= N && miss <= 1; }, okEl: function () { return gr; },
      mark: function () { sp.calls.forEach(function (c, i) { K[c.k].classList.add(i < at ? 'ok' : 'miss'); }); line(); K.forEach(function (b) { b.disabled = true; }); call.remove(); say.remove(); if (at < N || miss > 1) { var L = h('div', 'gm-sw__list'); sp.calls.forEach(function (c) { L.appendChild(h('div', 'gm-sw__li tr', '<i>✓</i><span>' + m(c.f + ' = ' + sp.cells[c.k] + ' + C') + '</span>')); }); wrap.appendChild(L); PM.glue(L); } },
      extra: function () { return at >= N && miss > 1 ? 'Ai atins ' + PM.pl(miss, 'pătrat greșit', 'pătrate greșite') + '. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= atelier: schimbarea de variabilă ================= */
  BUILD.atelier = function (sp, el) {
    var S = sp.steps, at = 0, miss = 0, wrap = h('div', 'g6-w'), done = h('div', 'g12-at'), q = h('div', 'g12-at__q'), ks = h('div', 'g12-at__o');
    function line(i, cls) { var d = h('div', 'g12-at__l' + (cls ? ' ' + cls : ''), '<i>' + (i + 1) + '</i><span>' + m((i > 1 ? '= ' : '') + S[i].o[S[i].k]) + '</span>'); done.appendChild(d); PM.glue(d); return d; }
    function deal() {
      q.textContent = S[at].q; ks.innerHTML = '';
      S[at].o.forEach(function (t, i) { var b = btn('g11-lk__k', m(t)); ks.appendChild(b); b.onclick = function () { if (!answering()) return; if (i !== S[at].k) { miss++; shake(b); b.disabled = true; return; } pop(line(at)); at++; if (at < S.length) deal(); else { q.remove(); ks.remove(); finishSoon(reduce() ? 50 : 500); } }; }); PM.glue(ks);
    }
    add(wrap, done, q, ks); el.appendChild(wrap); deal();
    return {
      canCheck: function () { return at >= S.length; }, isRight: function () { return at >= S.length && miss <= 1; }, okEl: function () { return done; },
      mark: function (r) { done.innerHTML = ''; S.forEach(function (_, i) { line(i, r ? 'ok' : i < at ? '' : 'miss'); }); q.remove(); ks.remove(); },
      extra: function () { return at >= S.length && miss > 1 ? 'Ai greșit de ' + miss + ' ori. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= parts: tabelul u, dv, du, v ================= */
  BUILD.parts = function (sp, el) {
    var NM = ['u', 'dv', 'du', 'v'], put = [-1, -1, -1, -1], act = 0, off = false, wrap = h('div', 'g6-w'), tb = h('div', 'g12-pt'), tray = h('div', 'g11-lk'), end = h('div', 'g12-pt__e');
    var full = function () { return put.every(function (x) { return x >= 0; }); };
    var S = NM.map(function (n, i) { var b = btn('g12-pt__s', '', 'Locul pentru ' + n); b.onclick = function () { if (off || !answering()) return; put[i] = -1; act = i; draw(); }; return b; });
    var K = sp.cards.map(function (t, j) { var b = btn('g11-lk__k', m(t)); tray.appendChild(b); b.onclick = function () { if (off || !answering() || put.indexOf(j) >= 0 || full()) return; put[act] = j; pop(S[act]); var n = put.indexOf(-1); act = n; draw(); }; return b; });
    [0, 1, 2, 3].forEach(function (i) { tb.appendChild(S[i]); });
    function draw() {
      S.forEach(function (b, i) { b.innerHTML = '<i>' + m(NM[i] + ' =') + '</i><span>' + (put[i] < 0 ? '' : m(sp.cards[put[i]])) + '</span>'; b.classList.toggle('on', !off && i === act); b.classList.toggle('full', put[i] >= 0); });
      K.forEach(function (b, j) { var u = put.indexOf(j) >= 0; b.classList.toggle('gone', u); b.disabled = u || off; }); if (!off && answering()) PLZ.setGo(full());
    }
    add(wrap, tb, tray, end); el.appendChild(wrap); draw(); PLZ.setGo(false);
    return {
      canCheck: full, isRight: function () { return put.every(function (j, i) { return sp.cards[j] === sp.ans[i]; }); }, okEl: function () { return tb; },
      mark: function (r) {
        var was = put.map(function (j, i) { return j >= 0 && sp.cards[j] === sp.ans[i]; }); off = true; put = sp.ans.map(function (t) { return sp.cards.indexOf(t); }); draw();
        S.forEach(function (b, i) { b.disabled = true; b.classList.add(was[i] ? 'ok' : 'no'); }); tray.remove(); end.innerHTML = '<div>' + m('= ' + sp.res) + '</div><div>' + m('= ' + sp.F) + '</div>'; PM.glue(end);
      }
    };
  };

  /* ================= road: drumul din viteză ================= */
  var CAR = '<svg viewBox="0 0 52 30" aria-hidden="true"><path d="M3 20v-5c0-2 1-3 3-3l6-1 6-7c1-1 2-2 4-2h11c2 0 3 1 4 2l5 7 5 1c2 0 3 2 3 4v4c0 1-1 2-2 2H5c-1 0-2-1-2-2z" fill="var(--pm-violet)"/><path d="M19 11l4-5h4v5zM30 6h4l4 5h-8z" fill="#fff" opacity=".85"/><circle cx="14" cy="22" r="6" fill="#2A1750"/><circle cx="39" cy="22" r="6" fill="#2A1750"/><circle cx="14" cy="22" r="2.4" fill="#fff"/><circle cx="39" cy="22" r="2.4" fill="#fff"/></svg>';
  var FLAG = '<svg viewBox="0 0 26 44" aria-hidden="true"><path d="M5 3v40" stroke="var(--pm-ink)" stroke-width="3" stroke-linecap="round"/><path d="M6 4h17l-5 6 5 6H6z" fill="#7CB800" stroke="#4F7A00" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  function road(o) {
    var at = o.x0, t = 0, off = false, st, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g12-rd'), tr = h('div', 'g12-rd__t'), car = h('div', 'g12-rd__c', CAR), fl = h('div', 'g12-rd__f', FLAG), say = h('div', 'pv-say'), stp = o.max <= 30 ? 5 : o.max <= 60 ? 10 : 20, i;
    var pos = function (v) { return 100 * v / o.max + '%'; };
    for (i = 0; i <= o.max; i += stp) { var k = h('i', '', '<b>' + i + '</b>'); k.style.left = pos(i); tr.appendChild(k); }
    add(tr, car); if (!o.live) add(tr, fl); bx.appendChild(tr); if (!o.live) slider(bx, 'Locul steagului, în metri', 0, o.max);
    function draw() {
      if (o.live) { var x = o.x0 + wint(o.v, t); car.style.left = pos(x); st.set(m('t = ' + t), t <= 0, t >= o.T); say.innerHTML = 'Viteza: ' + m('v(' + t + ') = ' + nr(wsum(o.v, t))) + '. Poziția: ' + m('x(' + t + ') = ' + nr(x)) + '.'; }
      else { fl.style.left = pos(at); st.set(at + ' m', off || at <= 0, off || at >= o.max); bx.setAttribute('aria-valuenow', at); }
    }
    function go(v) { v = clamp(Math.round(v), 0, o.max); if (off || v === at) return; at = v; draw(); if (o.on) o.on(); }
    st = stepper(o.live ? 'secunde' : 'steagul', 'Înapoi', 'Înainte', function (d) { if (o.live) { t = clamp(t + d, 0, o.T); draw(); } else go(at + d); });
    if (!o.live) { drag(bx, function () { return !off; }, function (x) { var r = tr.getBoundingClientRect(); go((x - r.left) / r.width * o.max); }); bx.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); go(at + d); } }); }
    car.style.left = pos(o.x0); add(wrap, bx); if (o.live) add(wrap, say); add(wrap, st.el); draw();
    return { el: wrap, box: bx, get: function () { return at; }, drive: function (v, r) { off = true; draw(); car.classList.add('go'); void car.offsetWidth; car.style.left = pos(v); if (!r) fl.classList.add('miss'); } };
  }
  BUILD.road = function (sp, el) {
    var moved = false, x = road({ v: sp.v, x0: sp.x0, max: sp.max, on: function () { moved = true; if (answering()) PLZ.setGo(true); } }); el.appendChild(x.el);
    return { canCheck: function () { return moved; }, isRight: function () { return x.get() === sp.D; }, okEl: function () { return x.box; }, answerText: function () { return PM.pl(sp.D, 'metru', 'metri'); }, mark: function (r) { x.drive(sp.D, r); state(x.box, r); } };
  };

  /* ================= tank: rezervorul ================= */
  function tank(o) {
    var at = o.live ? 0 : 1, off = false, st, top = o.goal * 1.3, wrap = h('div', 'g6-w'), bx = h('div', 'g12-tk'), w = h('i', 'g12-tk__w'), g = h('span', 'g12-tk__g', '<b>' + o.goal + ' l</b>'), say = h('div', 'pv-say'), V = function (t) { return o.v0 + wint(o.r, t); };
    var lev = function (v) { w.style.height = Math.min(100, 100 * v / top) + '%'; }; add(bx, w, g); g.style.bottom = 100 / 1.3 + '%'; lev(o.v0);
    function draw() {
      st.set(String(at), off || at <= (o.live ? 0 : 1), off || at >= o.max);
      if (o.live) { lev(V(at)); say.innerHTML = 'Viteza apei: ' + m('r(' + at + ') = ' + nr(wsum(o.r, at))) + '. În rezervor: ' + m('V(' + at + ') = ' + nr(V(at))) + '.'; }
    }
    st = stepper('minute', 'Mai puțin', 'Mai mult', function (d) { var v = clamp(at + d, o.live ? 0 : 1, o.max); if (off || v === at) return; at = v; draw(); if (o.on) o.on(); });
    add(wrap, bx, say, st.el); draw(); if (!o.live) say.textContent = 'Alege minutele, apoi verifică.';
    return { el: wrap, box: bx, get: function () { return at; }, fill: function (n, mine) { off = true; at = n; draw(); lev(V(n)); say.innerHTML = m('V(' + n + ') = ' + nr(V(n))) + (mine !== n ? '. Tu ai ales ' + m(String(mine)) + ', iar ' + m('V(' + mine + ') = ' + nr(V(mine))) + '.' : ''); } };
  }
  BUILD.tank = function (sp, el) {
    var moved = false, x = tank({ r: sp.r, v0: sp.v0, goal: sp.goal, max: sp.max, on: function () { moved = true; if (answering()) PLZ.setGo(true); } }); el.appendChild(x.el);
    return { canCheck: function () { return moved; }, isRight: function () { return x.get() === sp.n; }, okEl: function () { return x.box; }, answerText: function () { return PM.pl(sp.n, 'minut', 'minute'); }, mark: function (r) { x.fill(sp.n, moved ? x.get() : sp.n); state(x.box, r); } };
  };

  /* ================= desene libere ================= */
  /* F sus cu tangenta, f jos cu punctul: o.c = coeficienții lui F */
  function tangent(o) {
    var x = o.x || 1, f = deriv(o.c), wrap = h('div', 'g6-w'), A = h('div', 'g10-p g12-gr g12-tn'), B = h('div', 'g10-p g12-gr g12-tn'), say = h('div', 'pv-say'), st;
    [A, B].forEach(function (b, i) { slider(b, i ? 'Punctul de pe graficul lui f' : 'Punctul de pe graficul lui F', -3, 3); drag(b, function () { return true; }, function (cx) { var r = b.getBoundingClientRect(); go(-4 + 8 * (cx - r.left) / r.width); }); b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 0.5 : e.key === 'ArrowLeft' ? -0.5 : 0; if (d) { e.preventDefault(); go(x + d); } }); });
    function draw() {
      var y = val(o.c, x), k = val(f, x);
      A.innerHTML = '<span class="g12-tag">F</span>' + plot({ h: 170, x: [-4, 4], y: o.y || [-3, 5], put: function (X, Y, line) { return line(poly(o.c), 'cv') + line(function (t) { return y + k * (t - x); }, 'cv tg', x - 1.6, x + 1.6) + '<circle class="pt" cx="' + X(x) + '" cy="' + Y(y) + '" r="7"/>'; } }).svg;
      B.innerHTML = '<span class="g12-tag">f</span>' + plot({ h: 170, x: [-4, 4], y: o.z || [-4, 4], put: function (X, Y, line) { return line(poly(f), 'cv hot') + '<path class="dn" d="M' + X(x) + ' ' + Y(0) + 'V' + Y(k) + '"/><circle class="pt" cx="' + X(x) + '" cy="' + Y(k) + '" r="7"/>'; } }).svg;
      st.set(m('x = ' + nr(x)), x <= -3, x >= 3); [A, B].forEach(function (b) { b.setAttribute('aria-valuenow', x); });
      say.innerHTML = 'Panta tangentei: ' + m(nr(k)) + '. Jos: ' + m('f(' + nr(x) + ') = ' + nr(k)) + '. F ' + (k > 0 ? 'crește' : k < 0 ? 'scade' : 'are tangenta orizontală') + ' aici.';
    }
    function go(v) { v = clamp(Math.round(v * 2) / 2, -3, 3); if (v !== x) { x = v; draw(); } }
    st = stepper('', 'La stânga', 'La dreapta', function (d) { go(x + d * 0.5); }); add(wrap, add(h('div', 'g12-two'), A, B), say, st.el); draw(); return { el: wrap };
  }
  /* câmpul de pante: o.c = coeficienții lui f; atingi un punct și vezi primitiva care trece prin el */
  function field(o) {
    var px = 0, py = o.y === undefined ? -1 : o.y, F = prim(o.c), wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g12-gr g12-fd'), say = h('div', 'pv-say');
    bx.tabIndex = 0; bx.setAttribute('role', 'application'); bx.setAttribute('aria-label', 'Câmpul de pante. Săgețile mută punctul.');
    function draw() {
      var C = py - val(F, px);
      bx.innerHTML = plot({ h: 300, x: [-4.5, 4.5], y: [-4, 4], grid: false, put: function (X, Y, line) { var s = '', i, j; for (i = -4; i <= 4; i++) for (j = -3.5; j <= 3.5; j++) { var k = val(o.c, i), a = Math.atan2(k * 300 / 8, 340 / 9), u = Math.cos(a) * 10, v = Math.sin(a) * 10; s += '<path class="sl" d="M' + (X(i) - u).toFixed(1) + ' ' + (Y(j) + v).toFixed(1) + 'L' + (X(i) + u).toFixed(1) + ' ' + (Y(j) - v).toFixed(1) + '"/>'; } return s + line(function (x) { return val(F, x) + C; }, 'cv hot') + '<circle class="pt" cx="' + X(px) + '" cy="' + Y(py) + '" r="8"/>'; } }).svg;
      say.innerHTML = 'Primitiva prin ' + m('(' + nr(px) + '; ' + nr(py) + ')') + ' are ' + m('C = ' + nr(C)) + '.';
    }
    function go(x, y) { x = clamp(Math.round(x), -4, 4); y = clamp(Math.round(y * 2) / 2, -3.5, 3.5); if (x === px && y === py) return; px = x; py = y; draw(); }
    drag(bx, function () { return true; }, function (cx, cy) { var r = bx.getBoundingClientRect(); go(-4.5 + 9 * (cx - r.left) / r.width, 4 - 8 * (cy - r.top) / r.height); });
    bx.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[e.key]; if (d) { e.preventDefault(); go(px + d[0], py + d[1]); } });
    add(wrap, bx, say); draw(); return { el: wrap };
  }
  /* alegi coeficientul până când derivata este funcția cerută: o.F = funcția, o.f = ținta, o.n = factorul care apare, o.opts */
  function dial(o) {
    var at = 0, wrap = h('div', 'g6-w'), bx = h('div', 'g10-p g12-di'), say = h('div', 'pv-say'), r = h('div', 'g11-lk'), K = o.opts.map(function (t, i) { var b = btn('g11-lk__k', m(t)); b.onclick = function () { at = i; draw(); }; r.appendChild(b); return b; });
    function draw() {
      var t = o.opts[at], P = /^\{(\d+)\/(\d+)\}$/.exec(t), c = P ? P[1] / P[2] : +t, v = c * o.n, ok = Math.abs(v - 1) < 1e-9, s = ok ? '' : Math.abs(v - Math.round(v)) < 1e-9 ? nr(v) + ' ' : '{' + Math.round(v * 2) + '/' + 2 + '} ';
      K.forEach(function (b, i) { b.classList.toggle('on', i === at); }); bx.innerHTML = '<div>' + m('(' + (t === '1' ? '' : t + ' ') + o.F + ')′ = ' + s + o.f) + '</div>'; bx.classList.toggle('ok', ok); say.innerHTML = ok ? 'Exact! ' + m('∫ ' + o.f + ' dx = ' + t + ' ' + o.F + ' + C') : 'Vrem să obținem ' + m(o.f) + '. Încearcă alt coeficient.'; PM.glue(bx); PM.glue(say);
    }
    add(wrap, bx, r, say); draw(); return { el: wrap };
  }
  var old = PLZ.game;
  PLZ.game = function (o) {
    if (o.k === 'tangent') return tangent(o);
    if (o.k === 'field') return field(o);
    if (o.k === 'dial') return dial(o);
    if (o.k === 'lift') return lift({ c: o.c, tx: o.tx, x: o.x, live: true });
    if (o.k === 'road') return road({ v: o.v, x0: o.x0 || 0, T: o.T, max: o.max, live: true });
    if (o.k === 'tank') return tank({ r: o.r, v0: o.v0 || 0, goal: o.goal, max: o.max, live: true });
    return old(o);
  };
})();
