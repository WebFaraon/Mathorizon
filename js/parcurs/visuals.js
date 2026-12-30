/* ============================================================
   Parcurs: desenele interactive ale lecțiilor (bară de fracții, axa numerelor, mulțimi, împărțire, semne, salturi, arie, adunare în coloană).
   Fiecare funcție întoarce un element DOM și, unde e cazul, un mic API ({get(), set(), el}) pentru motorul lecțiilor.
   Se bazează pe window.PM (lib.js). Culorile vin din tokenurile --pm-* ale site-ului, deci merg în tema deschisă și în cea închisă.
   ============================================================ */
(function (root) {
  'use strict';
  var PM = root.PM;
  var NS = 'http://www.w3.org/2000/svg';
  var $m = function (s) { return PM.m(s); };

  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function s(tag, attrs, html) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.textContent = html;
    return e;
  }
  var neg = function (n) { return n < 0 ? '−' + Math.abs(n) : String(n); };

  /* ---------- bara de fracții: d părți egale, n colorate ----------
     interactive: atingerea unei părți colorează până la ea (bara din lecțiile „Învață”)
     toggle:      fiecare parte se aprinde sau se stinge singură (exercițiile de colorat) */
  function bar(o) {
    var wrap = h('div', 'pv-bar' + (o.small ? ' sm' : '')), d = o.d, on = [], i;
    for (i = 0; i < d; i++) on.push(i < (o.n || 0) ? 1 : 0);
    function count() { var k = 0; for (var q = 0; q < on.length; q++) k += on[q]; return k; }
    function draw(first) {
      wrap.innerHTML = '';
      for (var j = 0; j < d; j++) {
        var c = h(o.interactive || o.toggle ? 'button' : 'span', 'pc' + (on[j] ? ' on' : ''));
        if (o.interactive || o.toggle) { c.type = 'button'; c.setAttribute('aria-label', 'Partea ' + (j + 1) + ' din ' + d); c.setAttribute('aria-pressed', on[j] ? 'true' : 'false'); c.onclick = (function (jj) { return function () { tap(jj); }; })(j); }
        if (first) c.style.animationDelay = (j * 35) + 'ms'; else c.style.animation = 'none';
        wrap.appendChild(c);
      }
    }
    function tap(j) {
      if (o.toggle) on[j] = on[j] ? 0 : 1;
      else { var n0 = count(); var n1 = (j + 1 === n0) ? j : j + 1; on = []; for (var q = 0; q < d; q++) on.push(q < n1 ? 1 : 0); }
      draw(false); pop(wrap.children[j]);
      if (o.onchange) o.onchange(count(), d);
    }
    draw(true);
    return { el: wrap, get: count, d: function () { return d; },
      set: function (n, nd) { if (nd) d = nd; on = []; for (var q = 0; q < d; q++) on.push(q < n ? 1 : 0); draw(false); },
      lock: function (ok, target) {
        wrap.classList.add(ok ? 'ok' : 'no');
        Array.prototype.forEach.call(wrap.children, function (c, j) { c.disabled = true; if (!ok && target != null && j < target) c.classList.add('miss'); });
      } };
  }
  function pop(el) { if (!el || !el.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return; el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.2,1.4,.4,1)' }); }

  /* ---------- axa numerelor ---------- */
  var AW = 640, AH = 130, PAD = 34, LY = 74;
  function axisSvg(o) {
    var svg = s('svg', { viewBox: '0 0 ' + AW + ' ' + AH, class: 'pv-axis', role: 'img' });
    var min = o.min, max = o.max, sub = o.sub || 1, span = max - min, W = AW - 2 * PAD;
    var X = function (v) { return PAD + (v - min) / span * W; };
    svg.appendChild(s('line', { x1: PAD - 14, y1: LY, x2: AW - PAD + 14, y2: LY, class: 'ln' }));
    svg.appendChild(s('path', { d: 'M' + (AW - PAD + 6) + ' ' + (LY - 6) + 'L' + (AW - PAD + 16) + ' ' + LY + 'L' + (AW - PAD + 6) + ' ' + (LY + 6), class: 'ar' }));
    for (var i = min * sub; i <= max * sub; i++) {
      var v = i / sub, major = i % sub === 0, x = X(v);
      svg.appendChild(s('line', { x1: x, y1: LY - (major ? 11 : 6), x2: x, y2: LY + (major ? 11 : 6), class: major ? 'tk mj' : 'tk' }));
      if (major) svg.appendChild(s('text', { x: x, y: LY + 32, class: "tl", "text-anchor": "middle" }, neg(v)));
    }
    (o.pts || []).forEach(function (p) {
      var x = X(PM.val(p.v));
      var g = s('g', { class: 'pt' + (p.cls ? ' ' + p.cls : '') });
      g.appendChild(s('circle', { cx: x, cy: LY, r: 9, class: 'dot' }));
      if (p.l) g.appendChild(s('text', { x: x, y: LY - 20, class: 'pl', 'text-anchor': 'middle' }, p.l));
      svg.appendChild(g);
    });
    svg._X = X; svg._cfg = { min: min, max: max, sub: sub, W: W };
    return svg;
  }
  /* axă statică (pentru desenul unei întrebări) */
  function axis(o) { var w = h('div', 'pv-axis-wrap'); w.appendChild(axisSvg(o)); return { el: w }; }

  /* axă cu punct de mutat: trage sau folosește săgețile; se oprește pe diviziuni */
  function axisPick(o) {
    var wrap = h('div', 'pv-axis-wrap pick'), svg = axisSvg({ min: o.min, max: o.max, sub: o.sub, pts: o.start ? [{ v: o.start, l: 'start', cls: 'st' }] : [] });
    var sub = o.sub || 1, lo = o.min * sub, hi = o.max * sub, k = null, moved = false;
    var g = s('g', { class: 'mk', tabindex: '0', role: 'slider', 'aria-label': 'Punct de mutat pe axă', 'aria-valuemin': lo, 'aria-valuemax': hi });
    g.appendChild(s('circle', { cx: 0, cy: 0, r: 16, class: 'halo' }));
    g.appendChild(s('circle', { cx: 0, cy: 0, r: 11, class: 'dot' }));
    var lbl = s('text', { x: 0, y: -26, class: 'ml', 'text-anchor': 'middle' }, o.markLabel || '');
    g.appendChild(lbl);
    g.style.display = 'none';
    svg.appendChild(g);
    var readout = h('div', 'pv-read', ''); readout.hidden = !o.readout;
    function place(i, user) {
      i = Math.max(lo, Math.min(hi, i));
      k = i; moved = true;
      var x = svg._X(i / sub);
      g.style.display = '';
      g.setAttribute('transform', 'translate(' + x + ',' + LY + ')');
      g.setAttribute('aria-valuenow', i);
      if (o.readout) { var f = PM.F(i, sub); readout.hidden = false; readout.innerHTML = o.sq ? '<b>' + $m(PM.par(f) + '^2 = ' + PM.fmtF(PM.mul(f, f))) + '</b>' : '<b>' + $m(PM.fmtF(f)) + '</b><span>' + $m(PM.fmtDec(f)) + '</span>'; }
      if (o.mirror) mirror(i);
      if (o.onchange) o.onchange(PM.F(i, sub), user);
    }
    var mir = null;
    function mirror(i) {
      if (!mir) { mir = s('g', { class: 'pt mir' }); mir.appendChild(s('circle', { cx: 0, cy: 0, r: 9, class: 'dot' })); mir.appendChild(s('text', { x: 0, y: -20, class: 'pl', 'text-anchor': 'middle' }, 'opusul')); svg.appendChild(mir); }
      var m = -i; if (m < lo || m > hi) { mir.style.display = 'none'; return; }
      mir.style.display = ''; mir.setAttribute('transform', 'translate(' + svg._X(m / sub) + ',' + LY + ')');
    }
    function fromEvent(ev) {
      var r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * AW;
      var v = min_((x - PAD) / svg._cfg.W * (o.max - o.min) + o.min);
      return Math.round(v * sub);
    }
    function min_(v) { return v; }
    var drag = false;
    svg.addEventListener('pointerdown', function (ev) { drag = true; try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* ok */ } place(fromEvent(ev), true); g.focus({ preventScroll: true }); ev.preventDefault(); });
    svg.addEventListener('pointermove', function (ev) { if (drag) place(fromEvent(ev), true); });
    svg.addEventListener('pointerup', function () { drag = false; });
    svg.addEventListener('pointercancel', function () { drag = false; });
    g.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') { place((k == null ? Math.round((lo + hi) / 2) : k) - 1, true); ev.preventDefault(); }
      else if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') { place((k == null ? Math.round((lo + hi) / 2) : k) + 1, true); ev.preventDefault(); }
    });
    wrap.appendChild(svg); wrap.appendChild(readout);
    if (o.hint !== false && !o.tapHint) { var th = h('div', 'pv-tap', 'Atinge sau trage pe axă'); wrap.appendChild(th); svg.addEventListener('pointerdown', function () { th.remove(); }, { once: true }); }
    return { el: wrap, svg: svg, get: function () { return k == null ? null : PM.F(k, sub); }, moved: function () { return moved; }, place: place,
      lock: function (ok, target) {
        svg.style.pointerEvents = 'none'; g.classList.add(ok ? 'ok' : 'no');
        if (!ok && target) { var x = svg._X(PM.val(target)); var t = s('g', { class: 'pt tg', transform: 'translate(' + x + ',' + LY + ')' }); t.appendChild(s('circle', { cx: 0, cy: 0, r: 11, class: 'dot' })); svg.appendChild(t); }
      } };
  }

  /* ---------- mulțimile ℕ ⊂ ℤ ⊂ ℚ ---------- */
  function sets(chips) {
    var wrap = h('div', 'pv-sets'), svg = s('svg', { viewBox: '0 0 420 230', class: 'pv-sets-svg', role: 'img', 'aria-label': 'Mulțimile N, Z și Q, una în alta' });
    var Q = s('ellipse', { cx: 210, cy: 115, rx: 200, ry: 108, class: 'set q' }), Z = s('ellipse', { cx: 210, cy: 125, rx: 135, ry: 78, class: 'set z' }), N = s('ellipse', { cx: 210, cy: 135, rx: 70, ry: 46, class: 'set n' });
    svg.appendChild(Q); svg.appendChild(Z); svg.appendChild(N);
    svg.appendChild(s('text', { x: 210, y: 26, class: 'sl', 'text-anchor': 'middle' }, 'ℚ'));
    svg.appendChild(s('text', { x: 210, y: 70, class: 'sl', 'text-anchor': 'middle' }, 'ℤ'));
    svg.appendChild(s('text', { x: 210, y: 140, class: 'sl', 'text-anchor': 'middle' }, 'ℕ'));
    var row = h('div', 'pv-chips'), say = h('div', 'pv-say', 'Atinge un număr.');
    (chips || []).forEach(function (c) {
      var b = h('button', 'pv-chip', $m(c)); b.type = 'button';
      b.onclick = function () {
        row.querySelectorAll('.pv-chip').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        var p = PM.parseAnswer(PM.plain(c).replace('−', '-')), set = p && p.kind === 'int' ? (p.f.n >= 0 ? 'n' : 'z') : 'q';
        [N, Z, Q].forEach(function (e) { e.classList.remove('lit'); });
        (set === 'n' ? N : set === 'z' ? Z : Q).classList.add('lit');
        say.innerHTML = $m(c) + ' este număr ' + (set === 'n' ? '**natural**, deci și întreg, și rațional: ℕ ⊂ ℤ ⊂ ℚ.' : set === 'z' ? '**întreg**, nu natural. Este și rațional: ℤ ⊂ ℚ.' : '**rațional**, dar nu întreg. Se scrie ca fracție.');
        say.innerHTML = say.innerHTML.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
        pop(b);
      };
      row.appendChild(b);
    });
    wrap.appendChild(svg); wrap.appendChild(row); wrap.appendChild(say);
    return { el: wrap };
  }

  /* ---------- împărțirea care nu se termină: n : d, pas cu pas ---------- */
  function divSteps(n, d) {
    var wrap = h('div', 'pv-div'), res = h('div', 'pv-div-res'), list = h('div', 'pv-div-list'), btn = h('button', 'pv-more', 'Mai departe'); btn.type = 'button';
    var ip = Math.floor(n / d), r = n % d, seen = {}, digits = '', steps = [], i;
    steps.push({ t: '**' + n + ' : ' + d + ' = ' + ip + '**, rest ' + r, res: ip + ',…' });
    seen[r] = 0;
    for (i = 1; i <= 12; i++) {
      var x = r * 10, dg = Math.floor(x / d), nr = x % d;
      digits += dg;
      var st = { t: '**' + x + ' : ' + d + ' = ' + dg + '**, rest ' + nr, res: ip + ',' + digits + '…' };
      if (nr === 0) { st.end = 'fin'; st.res = ip + ',' + digits; steps.push(st); break; }
      if (seen[nr] !== undefined) { st.end = 'per'; st.t += '. [[Restul ' + nr + ' a mai apărut!]]'; st.pre = digits.slice(0, seen[nr]); st.per = digits.slice(seen[nr]); st.res = ip + ',' + st.pre + '(' + st.per + ')'; steps.push(st); break; }
      steps.push(st); seen[nr] = i; r = nr;
    }
    var k = 0;
    function more() {
      if (k >= steps.length) return;
      var st = steps[k++], row = h('div', 'pv-div-row' + (st.end === 'per' ? ' again' : ''), $m(st.t));
      list.appendChild(row); res.innerHTML = $m(st.res); pop(row);
      if (st.end) {
        res.classList.add('done'); btn.disabled = true; btn.textContent = st.end === 'per' ? 'Perioada s-a găsit' : 'Gata';
        wrap.appendChild(h('div', 'pv-div-note', $m(st.end === 'per' ? 'De aici cifrele se repetă la nesfârșit. Scriem **' + st.res + '**.' : 'Restul a ajuns 0: zecimala se termină.')));
      }
    }
    btn.onclick = more;
    wrap.appendChild(res); wrap.appendChild(list); wrap.appendChild(btn); more();
    return { el: wrap };
  }

  /* ---------- semnul produsului ---------- */
  function signs() {
    var a = 1, b = -1, wrap = h('div', 'pv-signs'), out = h('div', 'pv-sg-out');
    function pair(label, set) {
      var box = h('div', 'pv-sg-pair'), lb = h('span', 'pv-sg-lb', label), p = h('button', 'pv-sg-k', '+'), m = h('button', 'pv-sg-k', '−'); p.type = m.type = 'button';
      function paint(v) { p.classList.toggle('on', v > 0); m.classList.toggle('on', v < 0); }
      p.onclick = function () { set(1); paint(1); render(); pop(p); }; m.onclick = function () { set(-1); paint(-1); render(); pop(m); };
      box.appendChild(lb); box.appendChild(p); box.appendChild(m); return { el: box, paint: paint };
    }
    var A = pair('primul factor', function (v) { a = v; }), B = pair('al doilea factor', function (v) { b = v; });
    function render() {
      var r = a * b, sg = function (v) { return v > 0 ? '+' : '−'; };
      out.innerHTML = '<span class="e">(' + sg(a) + ') · (' + sg(b) + ')</span><span class="eq">=</span><b class="' + (r > 0 ? 'p' : 'm') + '">(' + sg(r) + ')</b><small>' + (a === b ? 'Semne la fel: plus.' : 'Semne diferite: minus.') + '</small>';
      var bb = out.querySelector('b'); if (bb) pop(bb);
    }
    A.paint(a); B.paint(b); render();
    wrap.appendChild(A.el); wrap.appendChild(B.el); wrap.appendChild(out);
    return { el: wrap };
  }

  /* ---------- salturi pe axă (adunarea cu numere cu semn) ---------- */
  function jump(o) {
    var wrap = h('div', 'pv-jump'), svg = axisSvg({ min: -8, max: 8, sub: 1, pts: [] }), cur = o.start, k = 0;
    var X = svg._X, mk = s('g', { class: 'mk fix', transform: 'translate(' + X(cur) + ',' + LY + ')' });
    mk.appendChild(s('circle', { cx: 0, cy: 0, r: 11, class: 'dot' })); svg.appendChild(mk);
    var txt = h('div', 'pv-jump-tx', '<div>' + $m('Pornim de la **' + neg(o.start) + '**.') + '</div>');
    var btn = h('button', 'pv-more', 'Mai departe'); btn.type = 'button';
    btn.onclick = function () {
      if (k >= o.moves.length) return;
      var mv = o.moves[k++], from = cur, to = cur + mv, x1 = X(from), x2 = X(to);
      var arc = s('path', { d: 'M' + x1 + ' ' + (LY - 12) + ' Q' + ((x1 + x2) / 2) + ' ' + (LY - 62) + ' ' + x2 + ' ' + (LY - 12), class: 'arc' + (mv < 0 ? ' back' : '') });
      svg.insertBefore(arc, mk);
      var len = arc.getTotalLength ? arc.getTotalLength() : 200; arc.style.strokeDasharray = len; arc.style.strokeDashoffset = len;
      requestAnimationFrame(function () { arc.style.transition = 'stroke-dashoffset .5s ease'; arc.style.strokeDashoffset = 0; });
      mk.style.transition = 'transform .5s cubic-bezier(.5,0,.2,1)'; mk.setAttribute('transform', 'translate(' + x2 + ',' + LY + ')');
      cur = to;
      var line = h('div', 'pv-jump-ln', $m(neg(from) + ' + ' + (mv < 0 ? '(' + neg(mv) + ')' : mv) + ' = **' + neg(to) + '**'));
      txt.appendChild(line);
      if (k >= o.moves.length) { btn.disabled = true; btn.textContent = 'Gata'; }
    };
    wrap.appendChild(svg); wrap.appendChild(txt); wrap.appendChild(btn);
    return { el: wrap };
  }

  /* ---------- modelul cu arie: a/b · c/d ---------- */
  function area(o) {
    var A = o.a, B = o.b, wrap = h('div', 'pv-area'), W = 240, H = 180, svg = s('svg', { viewBox: '0 0 ' + (W + 20) + ' ' + (H + 20), class: 'pv-area-svg', role: 'img', 'aria-label': 'Pătrat împărțit în coloane și rânduri' });
    var cw = W / A[1], ch = H / B[1], cells = [];
    for (var r = 0; r < B[1]; r++) for (var c = 0; c < A[1]; c++) {
      var rect = s('rect', { x: 10 + c * cw, y: 10 + r * ch, width: cw, height: ch, class: 'cell', rx: 3 });
      svg.appendChild(rect); cells.push({ el: rect, c: c, r: r });
    }
    var txt = h('div', 'pv-area-tx'), btn = h('button', 'pv-more', 'Mai departe'); btn.type = 'button';
    var step = 0;
    var msgs = [
      'Împărțim pătratul în **' + A[1] + ' coloane**. Coloreaza **' + A[0] + '** dintre ele: {' + A[0] + '/' + A[1] + '}.',
      'Împărțim și în **' + B[1] + ' rânduri**. Colorăm **' + B[0] + '** dintre ele: {' + B[0] + '/' + B[1] + '}.',
      'Pătrățelele colorate de **două ori** sunt **' + (A[0] * B[0]) + '** din **' + (A[1] * B[1]) + '**: {' + A[0] + '/' + A[1] + '} · {' + B[0] + '/' + B[1] + '} = {' + A[0] * B[0] + '/' + A[1] * B[1] + '} = ' + PM.fmtF(PM.F(A[0] * B[0], A[1] * B[1]))
    ];
    msgs[0] = msgs[0].replace('Coloreaza', 'Colorăm');
    function show() {
      txt.innerHTML = $m(msgs[Math.max(0, step - 1)] || 'Apasă „Mai departe”.');
      cells.forEach(function (x) {
        var colA = x.c < A[0] && step >= 1, rowB = x.r < B[0] && step >= 2;
        x.el.setAttribute('class', 'cell' + (colA ? ' a' : '') + (rowB ? ' b' : '') + (colA && rowB ? ' ab' : ''));
      });
    }
    btn.onclick = function () { if (step < 3) { step++; show(); if (step >= 3) { btn.disabled = true; btn.textContent = 'Gata'; } } };
    wrap.appendChild(svg); wrap.appendChild(txt); wrap.appendChild(btn);
    txt.innerHTML = $m('Apasă „Mai departe”.');
    return { el: wrap };
  }

  /* ---------- adunarea în coloană, virgulă sub virgulă ---------- */
  function col(o) {
    var A = o.a, B = o.b, wrap = h('div', 'pv-col');
    var ia = A.split(',')[0], da = (A.split(',')[1] || ''), ib = B.split(',')[0], db = (B.split(',')[1] || '');
    var il = Math.max(ia.length, ib.length), dl = Math.max(da.length, db.length);
    var fa = PM.parseAnswer(A).f, fb = PM.parseAnswer(B).f, r = o.op === '−' ? PM.sub(fa, fb) : PM.add(fa, fb), R = PM.fmtDec(r);
    var ir = R.split(',')[0], dr = (R.split(',')[1] || ''); il = Math.max(il, ir.length); dl = Math.max(dl, dr.length);
    function rowHTML(i, d, op, cls) {
      var cells = '', p;
      cells += '<span class="op">' + (op || '') + '</span>';
      for (p = il - i.length; p > 0; p--) cells += '<span class="dg pad"> </span>';
      for (p = 0; p < i.length; p++) cells += '<span class="dg">' + i[p] + '</span>';
      cells += '<span class="cm">,</span>';
      for (p = 0; p < dl; p++) cells += d[p] !== undefined ? '<span class="dg">' + d[p] + '</span>' : '<span class="dg zero">0</span>';
      return '<div class="row ' + (cls || '') + '">' + cells + '</div>';
    }
    wrap.innerHTML = rowHTML(ia, da, '', '') + rowHTML(ib, db, o.op, '') + '<div class="rule"></div>' + rowHTML(ir, dr, '', 'res');
    var res = wrap.querySelectorAll('.row.res .dg'); Array.prototype.slice.call(res).reverse().forEach(function (e, i) { e.style.animationDelay = (400 + i * 160) + 'ms'; });
    var note = h('div', 'pv-col-note', $m('Zerourile gri completează locurile libere: **3,45 + 12,60**.'));
    wrap.appendChild(note);
    return { el: wrap };
  }

  /* ---------- bare multiple, cu etichetă (aceeași parte, alte numere) ---------- */
  function bars(list) {
    var wrap = h('div', 'pv-bars');
    list.forEach(function (p, i) {
      var row = h('div', 'pv-bars-row'), lab = h('span', 'pv-bars-lab', $m('{' + p[1] + '/' + p[0] + '}')), b = bar({ d: p[0], n: p[1], small: true });
      row.style.animationDelay = (i * 160) + 'ms'; row.appendChild(lab); row.appendChild(b.el); wrap.appendChild(row);
    });
    return { el: wrap };
  }

  /* ---------- bară cu butoane de numărător și numitor ---------- */
  function barCtl(o) {
    var wrap = h('div', 'pv-barctl'), read = h('div', 'pv-read big'), b = null, n = o.n, d = o.d;
    var ctl = h('div', 'pv-ctls');
    function key(lbl, label, fn) { var k = h('button', 'pv-k', lbl); k.type = 'button'; k.setAttribute('aria-label', label); k.onclick = function () { fn(); pop(k); }; return k; }
    function sync() {
      read.innerHTML = '<span class="fr-big">' + $m('{' + n + '/' + d + '}') + '</span><span class="eq">=</span><span>' + $m(n + ' : ' + d) + '</span>' + (o.dec ? '<span class="eq">=</span><b>' + $m(PM.fmtDec(PM.F(n, d))) + '</b>' : '');
    }
    function rebuild() {
      var old = b && b.el; b = bar({ d: d, n: n, interactive: true, onchange: function (v) { n = v; sync(); } }); if (old) wrap.replaceChild(b.el, old); else wrap.insertBefore(b.el, ctl);
      sync();
    }
    ctl.appendChild(h('span', 'pv-k-lb', 'numărător'));
    ctl.appendChild(key('−', 'Scade numărătorul', function () { n = Math.max(0, n - 1); b.set(n); sync(); }));
    ctl.appendChild(key('+', 'Crește numărătorul', function () { n = Math.min(d, n + 1); b.set(n); sync(); }));
    if (!o.lockD) {
      ctl.appendChild(h('span', 'pv-k-lb', 'numitor'));
      ctl.appendChild(key('−', 'Scade numitorul', function () { d = Math.max(2, d - 1); n = Math.min(n, d); rebuild(); }));
      ctl.appendChild(key('+', 'Crește numitorul', function () { d = Math.min(12, d + 1); rebuild(); }));
    }
    wrap.appendChild(ctl); wrap.appendChild(read); rebuild();
    return { el: wrap };
  }

  /* ---------- pătratul cu latura potrivită: tragi de colț (sau apeși − și +) ----------
     o: {side, max, unit (F, latura unui pătrățel; implicit 1), dec (scrie zecimal), live (arată și aria), onchange(n)} */
  function square(o) {
    var wrap = h('div', 'pv-sq'), MAX = o.max || 10, C = 24, W = MAX * C + 4, n = o.side || 1, unit = o.unit || PM.F(1), locked = false;
    var fmt = function (f) { return o.dec ? PM.fmtDec(f) : PM.fmtF(f); };
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + W, class: 'pv-sq__svg', role: 'img', 'aria-label': 'Pătrat pe o foaie cu pătrățele; tragi de colț ca să-i schimbi latura' });
    var i, grid = '';
    for (i = 0; i <= MAX; i++) grid += 'M' + (2 + i * C) + ' 2V' + (2 + MAX * C) + 'M2 ' + (2 + i * C) + 'H' + (2 + MAX * C);
    svg.appendChild(s('path', { d: grid, class: 'gr' }));
    var box = s('rect', { x: 2, class: 'sqr', rx: 3 }), cells = s('path', { class: 'ce' }), ok = s('rect', { x: 2, class: 'okr', rx: 3 }), knob = s('circle', { r: 11, class: 'kn' });
    ok.style.display = 'none';
    svg.appendChild(box); svg.appendChild(cells); svg.appendChild(ok); svg.appendChild(knob);
    var ctl = h('div', 'pv-ctls'), minus = h('button', 'pv-k', '−'), plus = h('button', 'pv-k', '+'), read = h('div', 'pv-read big');
    minus.type = plus.type = 'button'; minus.setAttribute('aria-label', 'Latura mai mică'); plus.setAttribute('aria-label', 'Latura mai mare');
    ctl.appendChild(h('span', 'pv-k-lb', 'latura')); ctl.appendChild(minus); ctl.appendChild(plus);
    wrap.appendChild(svg); wrap.appendChild(ctl); wrap.appendChild(read);
    function rectAt(el, k) { el.setAttribute('y', 2 + (MAX - k) * C); el.setAttribute('width', k * C); el.setAttribute('height', k * C); }
    function draw(live) {
      var y0 = 2 + (MAX - n) * C, d = '', j;
      rectAt(box, n);
      for (j = 1; j < n; j++) d += 'M' + (2 + j * C) + ' ' + y0 + 'V' + (2 + MAX * C) + 'M2 ' + (y0 + j * C) + 'H' + (2 + n * C);
      cells.setAttribute('d', d);
      knob.setAttribute('cx', 2 + n * C); knob.setAttribute('cy', y0);
      minus.disabled = locked || n <= 1; plus.disabled = locked || n >= MAX;
      var side = PM.mul(unit, PM.F(n)), ar = PM.mul(side, side), sd = fmt(side);
      read.innerHTML = live ? '<span>' + $m((side.d > 1 && !o.dec ? '(' + sd + ')' : sd) + '^2') + '</span><span class="eq">=</span><b>' + $m(fmt(ar)) + '</b>' : '<span>Latura</span><b>' + $m(sd) + '</b>';
    }
    function set(k) { k = Math.max(1, Math.min(MAX, k)); if (locked || k === n) return; n = k; draw(o.live); if (o.onchange) o.onchange(n); }
    minus.onclick = function () { set(n - 1); pop(read); }; plus.onclick = function () { set(n + 1); pop(read); };
    var on = false;
    function at(ev) { var r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * W, y = (r.bottom - ev.clientY) / r.height * W; set(Math.round(Math.max(x, y) / C)); }
    svg.addEventListener('pointerdown', function (ev) { if (locked) return; on = true; try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* ok */ } at(ev); ev.preventDefault(); });
    svg.addEventListener('pointermove', function (ev) { if (on) at(ev); });
    svg.addEventListener('pointerup', function () { on = false; }); svg.addEventListener('pointercancel', function () { on = false; });
    draw(o.live);
    return { el: wrap, svg: svg, get: function () { return n; }, lock: function (right, target) {
      locked = true; wrap.classList.add('off', right ? 'ok' : 'no'); draw(true);
      if (!right && target) { rectAt(ok, target); ok.style.display = ''; }
    } };
  }

  /* ---------- pătratele perfecte: atingi numărul și îi vezi rădăcina ---------- */
  function sqgrid(upTo) {
    var wrap = h('div', 'pv-sqg');
    for (var i = 1; i <= upTo; i++) (function (k) {
      var b = h('button', 'pv-sqg__c', $m(String(k * k))), open = false; b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.onclick = function () { open = !open; b.classList.toggle('on', open); b.setAttribute('aria-pressed', String(open)); b.innerHTML = $m(open ? '√' + (k * k) + ' = ' + k : String(k * k)); pop(b); };
      wrap.appendChild(b);
    })(i);
    return { el: wrap };
  }

  /* ---------- prindem √a între două numere, mărind axa ----------
     Fereastra {a, k} arată numerele de la a/10^k la (a+1)/10^k, în 10 intervale; k = −1 înseamnă de la 0 la 10.
     o: {a, k, lo, depth (de câte ori se alege un interval), guided (pagina „Învață”: butonul „Mai departe” alege singur), onchange(gata)} */
  function squeeze(o) {
    var A = PM.val(o.a), w = { a: o.lo || 0, k: o.k }, k0 = o.k, stack = [], sel = null, locked = false, last = o.k + o.depth - 1;
    var name = '√' + PM.fmtDec(o.a);
    var wrap = h('div', 'pv-sz'), top = h('div', 'pv-sz__top'), crumb = h('span'), back = h('button', 'lz-zoom__back', 'Înapoi'), shell = h('div', 'lz-zr'), inner = h('div', 'lz-zri pv-sz__ax'), read = h('div', 'pv-sz__read'), more = h('button', 'pv-more', o.guided ? 'Mai departe' : 'Mărește intervalul'), log = h('div', 'pv-sz__log');
    back.type = more.type = 'button';
    top.appendChild(crumb); top.appendChild(back); shell.appendChild(inner);
    wrap.appendChild(top); wrap.appendChild(shell); wrap.appendChild(read); wrap.appendChild(more); wrap.appendChild(log);
    var num = function (v, k) { return k < 0 ? PM.F(v * 10) : PM.F(v, Math.pow(10, k)); };
    var fmt = function (v, k) { return PM.fmtDec(num(v, k)); };
    var sq = function (v, k) { var f = num(v, k); return PM.fmtDec(PM.mul(f, f)); };
    function rightBand() { for (var i = 0; i < 10; i++) if (PM.val(num(10 * w.a + i, w.k + 1)) < A2 && A2 < PM.val(num(10 * w.a + i + 1, w.k + 1))) return i; return -1; }
    var A2 = Math.sqrt(A);
    function draw(anim) {
      var k1 = w.k + 1, i;
      inner.innerHTML = '';
      crumb.innerHTML = $m('Axa arată de la **' + fmt(w.a, w.k) + '** la **' + fmt(w.a + 1, w.k) + '**.');
      back.hidden = o.guided || locked || !stack.length;
      for (i = 0; i < 10; i++) {
        var b = h('button', 'lz-zb' + (sel === i ? ' on' : '')); b.type = 'button'; b.style.left = (i * 10) + '%'; b.disabled = locked || !!o.guided;
        b.setAttribute('aria-label', 'Intervalul de la ' + fmt(10 * w.a + i, k1) + ' la ' + fmt(10 * w.a + i + 1, k1));
        b.onclick = (function (j) { return function () { if (locked) return; sel = j; draw(false); }; })(i);
        inner.appendChild(b);
      }
      inner.appendChild(h('i', 'lz-zl-line'));
      for (i = 0; i <= 10; i++) {
        var tk = h('i', 'lz-zt' + (i === 0 || i === 10 ? ' mj' : '')); tk.style.left = (i * 10) + '%'; inner.appendChild(tk);
        var lb = h('span', 'lz-zlab' + (sel === i || sel === i - 1 && sel !== null ? ' hi' : ''), fmt(10 * w.a + i, k1)); lb.style.left = (i * 10) + '%'; inner.appendChild(lb);
      }
      if (sel === null) read.innerHTML = '<span class="q">' + (o.guided ? $m('Unde se află ' + name + '?') : 'Atinge un interval și vezi pătratele capetelor lui.') + '</span>';
      else {
        var x = 10 * w.a + sel, p = function (v) { return '<span class="pl">' + $m(fmt(v, k1) + '^2 = ' + sq(v, k1)) + '</span>'; };
        read.innerHTML = p(x) + p(x + 1);
      }
      if (!o.guided) more.hidden = locked || sel === null || w.k >= last;
      if (o.onchange) o.onchange(sel !== null && w.k === last);
      if (anim && !matchMedia('(prefers-reduced-motion: reduce)').matches) { inner.classList.remove('zin'); void inner.offsetWidth; inner.classList.add('zin'); }
    }
    function zoom() { stack.push({ a: w.a, k: w.k }); w = { a: 10 * w.a + sel, k: w.k + 1 }; sel = null; draw(true); }
    back.onclick = function () { if (stack.length) { w = stack.pop(); sel = null; draw(true); } };
    more.onclick = function () {
      if (!o.guided) { zoom(); return; }
      if (sel !== null) zoom();
      sel = rightBand(); draw(stack.length > 0);
      var x = 10 * w.a + sel, k1 = w.k + 1, ln = h('div', 'ln', $m(sq(x, k1) + ' < ' + PM.fmtDec(o.a) + ' < ' + sq(x + 1, k1) + ', deci ' + fmt(x, k1) + ' < ' + name + ' < ' + fmt(x + 1, k1)));
      log.appendChild(ln); PM.glue(ln); pop(ln);
      if (w.k >= last) { more.disabled = true; more.textContent = 'Gata'; }
    };
    draw(false);
    return { el: wrap, ax: shell, ready: function () { return sel !== null && w.k === last; }, right: function () { return w.k === last && sel === rightBand(); },
      lock: function (right) {
        locked = true; draw(false);
        var on = inner.querySelector('.lz-zb.on'); if (on) on.classList.add(right ? 'ok' : 'no');
        if (rightBand() >= 0) { var t = h('i', 'pv-sz__pt'); t.innerHTML = '<b>' + $m(name) + '</b>'; t.style.left = ((A2 - PM.val(num(w.a, w.k))) * Math.pow(10, w.k) * 100) + '%'; inner.appendChild(t); }
      } };
  }

  /* ---------- toate numerele reale: ℕ, ℤ, ℚ într-o parte, iraționalele în cealaltă ----------
     chips: [[scriere, 'n'|'z'|'q'|'i'], ...] */
  function reals(chips) {
    var wrap = h('div', 'pv-sets'), svg = s('svg', { viewBox: '0 0 460 250', class: 'pv-sets-svg', role: 'img', 'aria-label': 'Numerele reale: numerele raționale, cu N și Z în ele, și numerele iraționale' });
    var E = { r: s('rect', { x: 3, y: 3, width: 454, height: 244, rx: 24, class: 'set z' }), q: s('ellipse', { cx: 157, cy: 138, rx: 140, ry: 96, class: 'set q' }), z: s('ellipse', { cx: 157, cy: 150, rx: 96, ry: 66, class: 'set z' }), n: s('ellipse', { cx: 157, cy: 162, rx: 52, ry: 38, class: 'set n' }), i: s('ellipse', { cx: 377, cy: 138, rx: 66, ry: 96, class: 'set q' }) };
    ['r', 'q', 'z', 'n', 'i'].forEach(function (k) { svg.appendChild(E[k]); });
    [[230, 31, 'ℝ'], [157, 72, 'ℚ'], [157, 113, 'ℤ'], [157, 170, 'ℕ'], [377, 145, 'I']].forEach(function (t) { svg.appendChild(s('text', { x: t[0], y: t[1], class: 'sl', 'text-anchor': 'middle', style: t[2] === 'I' ? 'font-family: Georgia, serif' : '' }, t[2])); });
    var row = h('div', 'pv-chips'), say = h('div', 'pv-say', 'Atinge un număr.'), SAY = { n: '**natural**. Este și întreg, și rațional, și real.', z: '**întreg**, nu natural. Este și rațional, și real.', q: '**rațional**, nu întreg. Este și real.', i: '**irațional**. Este real, dar nu este rațional.' };
    chips.forEach(function (c) {
      var b = h('button', 'pv-chip', $m(c[0])); b.type = 'button';
      b.onclick = function () {
        row.querySelectorAll('.pv-chip').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        Object.keys(E).forEach(function (k) { E[k].classList.toggle('lit', k === c[1]); });
        say.innerHTML = $m(c[0] + ' este ' + SAY[c[1]]); pop(b);
      };
      row.appendChild(b);
    });
    wrap.appendChild(svg); wrap.appendChild(row); wrap.appendChild(say);
    return { el: wrap };
  }

  /* ---------- modulul ca distanță până la 0 ---------- */
  function modAxis(o) {
    var bar = null, pk, read = h('div', 'pv-read', '');
    pk = axisPick({ min: o.min, max: o.max, sub: o.sub || 1, onchange: function (f) {
      if (!bar) { bar = s('line', { y1: LY, y2: LY, class: 'ds' }); pk.svg.insertBefore(bar, pk.svg.querySelector('.mk')); }
      bar.setAttribute('x1', pk.svg._X(0)); bar.setAttribute('x2', pk.svg._X(PM.val(f)));
      read.innerHTML = '<b>' + $m('|' + PM.fmtDec(f) + '| = ' + PM.fmtDec(PM.abs(f))) + '</b>';
    } });
    pk.el.appendChild(read);
    pk.place((o.start != null ? o.start : -3) * (o.sub || 1));
    return { el: pk.el };
  }

  /* ---------- o mulțime de numere reale pe axă ----------
     o: {min, max, a, b (null = fără capăt), ca, cb (capăt inclus), la, lb (scrierea capetelor), edit, onchange()}
     La editare capetele merg din unitate în unitate; un pas dincolo de marginea axei înseamnă „fără capăt”. */
  function interval(o) {
    var wrap = h('div', 'pv-iv' + (o.edit ? ' box' : '')), svg = axisSvg({ min: o.min, max: o.max, sub: 1, pts: (o.pts || []).map(function (p) { return { v: { n: p[0], d: 1 }, l: p[1] }; }) }), X = svg._X, touched = false, locked = false;
    var st = o.edit ? { a: o.min, b: o.max, ca: false, cb: false } : { a: o.a, b: o.b, ca: o.ca, cb: o.cb };
    function xa(v) { return v == null ? PAD - 14 : X(v); } function xb(v) { return v == null ? AW - PAD + 14 : X(v); }
    function paint(t, cls) {
      var g = s('g', {});
      g.appendChild(s('line', { x1: xa(t.a), x2: xb(t.b), y1: LY, y2: LY, class: 'iv ' + (cls || '') }));
      [['a', t.ca, t.a, o.la], ['b', t.cb, t.b, o.lb]].forEach(function (e) {
        if (e[2] == null) return;
        g.appendChild(s('circle', { cx: X(e[2]), cy: LY, r: 9, class: 'en ' + (e[1] ? 'c ' : '') + (cls || '') }));
        if (e[3] && !cls) g.appendChild(s('text', { x: X(e[2]), y: LY - 24, class: 'el', 'text-anchor': 'middle' }, e[3]));
      });
      return g;
    }
    var layer = o.pts || o.list ? s('g', {}) : paint(st); svg.appendChild(layer); wrap.appendChild(svg);
    (o.list || []).forEach(function (t) { svg.appendChild(paint(t)); });
    if (!o.edit) return { el: wrap };
    var hd = {}, ka = h('button', 'pv-key'), kb = h('button', 'pv-key'), ctl = h('div', 'pv-ctls');
    ka.type = kb.type = 'button'; ctl.appendChild(ka); ctl.appendChild(kb); wrap.appendChild(ctl);
    function draw() {
      var n = paint(st); svg.replaceChild(n, layer); layer = n;
      ['a', 'b'].forEach(function (k) { hd[k].setAttribute('transform', 'translate(' + (k === 'a' ? xa(st.a) : xb(st.b)) + ',' + LY + ')'); hd[k].setAttribute('aria-valuetext', st[k] == null ? 'fără capăt' : neg(st[k])); svg.appendChild(hd[k]); });
      [[ka, 'a', 'ca', 'Stânga'], [kb, 'b', 'cb', 'Dreapta']].forEach(function (z) { var no = st[z[1]] == null; z[0].disabled = locked || no; z[0].className = 'pv-key' + (st[z[2]] && !no ? ' c on' : ''); z[0].innerHTML = '<i></i><span>' + z[3] + ': ' + (no ? 'fără capăt' : st[z[2]] ? 'inclus' : 'neinclus') + '</span>'; });
    }
    function put(k, v) {
      if (locked) return;
      if (k === 'a') { v = Math.min(v, (st.b == null ? o.max + 1 : st.b) - 1); st.a = v < o.min ? null : v; } else { v = Math.max(v, (st.a == null ? o.min - 1 : st.a) + 1); st.b = v > o.max ? null : v; }
      touched = true; draw(); if (o.onchange) o.onchange();
    }
    ['a', 'b'].forEach(function (k) {
      var g = s('g', { class: 'hd', tabindex: '0', role: 'slider', 'aria-label': k === 'a' ? 'Capătul din stânga' : 'Capătul din dreapta' });
      g.appendChild(s('circle', { r: 24, class: 'halo' })); hd[k] = g; svg.appendChild(g);
      g.addEventListener('keydown', function (ev) { var d = ev.key === 'ArrowLeft' ? -1 : ev.key === 'ArrowRight' ? 1 : 0; if (!d) return; ev.preventDefault(); put(k, (st[k] == null ? (k === 'a' ? o.min - 1 : o.max + 1) : st[k]) + d); });
    });
    ka.onclick = function () { st.ca = !st.ca; touched = true; draw(); pop(ka); if (o.onchange) o.onchange(); };
    kb.onclick = function () { st.cb = !st.cb; touched = true; draw(); pop(kb); if (o.onchange) o.onchange(); };
    var on = null, val = function (ev) { var r = svg.getBoundingClientRect(); return ((ev.clientX - r.left) / r.width * AW - PAD) / svg._cfg.W * (o.max - o.min) + o.min; };
    svg.addEventListener('pointerdown', function (ev) {
      if (locked) return; var v = val(ev), da = Math.abs(v - (st.a == null ? o.min - 0.5 : st.a)), db = Math.abs(v - (st.b == null ? o.max + 0.5 : st.b));
      on = da <= db ? 'a' : 'b'; try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* ok */ } put(on, Math.round(v)); ev.preventDefault();
    });
    svg.addEventListener('pointermove', function (ev) { if (on) put(on, Math.round(val(ev))); });
    svg.addEventListener('pointerup', function () { on = null; }); svg.addEventListener('pointercancel', function () { on = null; });
    draw();
    return { el: wrap, svg: svg, touched: function () { return touched; }, get: function () { return { a: st.a, b: st.b, ca: st.a != null && st.ca, cb: st.b != null && st.cb }; },
      lock: function (right, t) { locked = true; draw(); hd.a.remove(); hd.b.remove(); svg.style.pointerEvents = 'none'; wrap.classList.add(right ? 'ok' : 'no'); if (!right) { var g = paint(t, 'good'); g.setAttribute('transform', 'translate(0,-34)'); svg.appendChild(g); } } };
  }

  /* ---------- două mulțimi care se suprapun: regiunile A \ B, A ∩ B, B \ A ----------
     o: {a, m, b (liste de scrieri), na, nb (numele), tap, ops, on: [0,1,2], onchange()} */
  function venn(o) {
    var wrap = h('div', 'pv-venn'), svg = s('svg', { viewBox: '0 0 440 236', class: 'pv-venn__svg', role: 'img', 'aria-label': 'Două mulțimi care au o parte comună' }), on = {}, rg = [], say = null;
    /* cercurile: centre (162,132) și (278,132), raza 98; se taie la x = 220, y = 132 ± 79 */
    var P = ['M220 53A98 98 0 1 0 220 211A98 98 0 0 1 220 53Z', 'M220 53A98 98 0 0 1 220 211A98 98 0 0 1 220 53Z', 'M220 53A98 98 0 1 1 220 211A98 98 0 0 0 220 53Z'], NAME = ['Doar în ' + (o.na || 'A'), 'În amândouă', 'Doar în ' + (o.nb || 'B')];
    (o.on || []).forEach(function (i) { on[i] = 1; });
    P.forEach(function (d, i) {
      var p = s('path', { d: d, class: 'rg' + (o.tap ? ' t' : '') + (on[i] ? ' on' : '') }); rg.push(p); svg.appendChild(p);
      if (!o.tap) return;
      p.setAttribute('tabindex', '0'); p.setAttribute('role', 'checkbox'); p.setAttribute('aria-label', NAME[i]); p.setAttribute('aria-checked', 'false');
      var t = function () { if (p._off) return; on[i] = on[i] ? 0 : 1; p.classList.toggle('on', !!on[i]); p.setAttribute('aria-checked', String(!!on[i])); if (o.onchange) o.onchange(); };
      p.addEventListener('click', t); p.addEventListener('keydown', function (ev) { if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); ev.stopPropagation(); t(); } });
    });
    svg.appendChild(s('text', { x: 86, y: 34, class: 'nm', 'text-anchor': 'middle' }, o.na || 'A')); svg.appendChild(s('text', { x: 354, y: 34, class: 'nm', 'text-anchor': 'middle' }, o.nb || 'B'));
    [[o.a, 114, 2], [o.m, 220, 1], [o.b, 326, 2]].forEach(function (z) {
      var L = z[0] || [], per = L.length > 3 ? z[2] : 1, rows = Math.ceil(L.length / per);
      L.forEach(function (x, i) { var r = Math.floor(i / per), last = r === rows - 1 ? L.length - r * per : per; svg.appendChild(s('text', { x: z[1] + (i % per - (last - 1) / 2) * 44, y: 140 + (r - (rows - 1) / 2) * 34, 'text-anchor': 'middle' }, String(x))); });
    });
    wrap.appendChild(svg);
    if (o.ops) {
      var row = h('div', 'pv-chips'), A = o.a, M = o.m, B = o.b; say = h('div', 'pv-say', 'Atinge o operație.');
      [['A ∪ B', [0, 1, 2], 'toate elementele, din A sau din B'], ['A ∩ B', [1], 'elementele comune'], ['A \\ B', [0], 'cele din A care nu sunt în B'], ['B \\ A', [2], 'cele din B care nu sunt în A']].filter(function (x) { return o.ops === true || o.ops.indexOf(x[0]) >= 0; }).forEach(function (x) {
        var b = h('button', 'pv-chip', $m(x[0])); b.type = 'button';
        b.onclick = function () {
          row.querySelectorAll('.pv-chip').forEach(function (y) { y.classList.remove('on'); }); b.classList.add('on'); pop(b);
          rg.forEach(function (p, i) { p.classList.toggle('on', x[1].indexOf(i) >= 0); });
          var el = [].concat.apply([], x[1].map(function (i) { return [A, M, B][i]; })).sort(function (p, q) { return p - q; });
          say.innerHTML = $m('**' + x[0] + '** = ⟨' + el.join(', ') + '⟩: ' + x[2] + '.');
        };
        row.appendChild(b);
      });
      wrap.appendChild(row); wrap.appendChild(say);
    }
    return { el: wrap, svg: svg, get: function () { return [0, 1, 2].filter(function (i) { return on[i]; }); }, lock: function (t) { rg.forEach(function (p, i) { p._off = 1; var g = t.indexOf(i) >= 0; p.classList.remove('on', 't'); if (on[i]) p.classList.add(g ? 'ok' : 'no'); else if (g) p.classList.add('miss'); }); } };
  }

  /* ---------- grila perechilor A × B ----------
     o: {a, b, tap, blank (perechile nu sunt scrise), onchange()} ; fără tap, atingerea spune perechea */
  function cart(o) {
    var wrap = h('div', 'pv-cart'), g = h('div', 'pv-cart__g'), on = {}, cells = {}, say = o.tap ? null : h('div', 'pv-say', 'Atinge o căsuță.');
    g.style.gridTemplateColumns = 'minmax(26px, 0.5fr) repeat(' + o.b.length + ', minmax(0, 1fr))';
    g.appendChild(h('span', 'pv-cart__h', ''));
    o.b.forEach(function (y) { g.appendChild(h('span', 'pv-cart__h', $m(String(y)))); });
    o.a.forEach(function (x, i) {
      g.appendChild(h('span', 'pv-cart__h', $m(String(x))));
      o.b.forEach(function (y, j) {
        var t = '(' + x + ', ' + y + ')', k = i + ',' + j, b = h('button', 'pv-cart__c', o.blank ? '' : t); b.type = 'button'; b.setAttribute('aria-label', 'Linia ' + x + ', coloana ' + y); b.setAttribute('aria-pressed', 'false'); cells[k] = b;
        b.onclick = function () {
          if (!o.tap) { g.querySelectorAll('.on').forEach(function (z) { z.classList.remove('on'); }); b.classList.add('on'); b.textContent = t; say.innerHTML = $m('Perechea **' + t + '**: întâi ' + x + ', din A, apoi ' + y + ', din B.'); return; }
          on[k] = on[k] ? 0 : 1; b.classList.toggle('on', !!on[k]); b.setAttribute('aria-pressed', String(!!on[k])); if (o.blank) b.textContent = on[k] ? t : ''; if (o.onchange) o.onchange();
        };
        g.appendChild(b);
      });
    });
    wrap.appendChild(g); if (say) wrap.appendChild(say);
    return { el: wrap, get: function () { return Object.keys(on).filter(function (k) { return on[k]; }).sort(); }, lock: function (t) { Object.keys(cells).forEach(function (k) { var b = cells[k], good = t.indexOf(k) >= 0; b.disabled = true; b.classList.remove('on'); if (on[k]) b.classList.add(good ? 'ok' : 'no'); else if (good) { b.classList.add('miss'); } }); } };
  }

  /* ---------- factorii ies de sub radical doi câte doi ----------
     o: {f: [2, 2, 2, 3], live (arată rezultatul), onchange()} */
  function pull(o) {
    var wrap = h('div', 'pv-pull'), row = h('div', 'pv-pull__row'), O = h('div', 'pv-pull__out'), I = h('div', 'pv-pull__in'), say = h('div', 'pv-pull__say', 'Atinge doi factori egali.');
    var inn = o.f.slice(), out = [], sel = null, locked = false, prod = function (L) { return L.reduce(function (p, x) { return p * x; }, 1); };
    row.appendChild(O); row.appendChild(I); wrap.appendChild(row); wrap.appendChild(say);
    var result = function () { var a = prod(out), b = prod(inn); return (a > 1 || b === 1 ? a : '') + (b > 1 ? '√' + b : ''); };
    function draw() {
      O.innerHTML = ''; I.innerHTML = '<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.5 12.2L2.7 10.8L5.6 19L10 0"/></svg>';
      out.forEach(function (x) { var b = h('button', 'pv-pull__f out', String(x)); b.type = 'button'; b.disabled = true; O.appendChild(b); });
      if (!inn.length) I.appendChild(h('span', 'pv-pull__one', '1'));
      inn.forEach(function (x, i) {
        var b = h('button', 'pv-pull__f' + (sel === i ? ' sel' : ''), String(x)); b.type = 'button'; b.disabled = locked; b.setAttribute('aria-label', 'Factorul ' + x);
        b.onclick = function () {
          if (sel === null) { sel = i; draw(); return; }
          if (sel === i) { sel = null; draw(); return; }
          if (inn[sel] !== x) { say.innerHTML = $m(inn[sel] + ' și ' + x + ' nu sunt egali. Ies doar perechile de factori egali.'); sel = null; draw(); return; }
          inn.splice(Math.max(sel, i), 1); inn.splice(Math.min(sel, i), 1); out.push(x); sel = null; draw(); pop(O.lastChild);
          say.innerHTML = $m('√[' + x + '^2] = ' + x + ', deci perechea iese ca un singur **' + x + '**.' + (o.live ? ' √' + prod(o.f) + ' = ' + result().replace(/^(\d+)$/, '$1') : ''));
          if (o.onchange) o.onchange();
        };
        I.appendChild(b);
      });
    }
    draw();
    return { el: wrap, moved: function () { return out.length > 0; }, done: function () { return inn.every(function (x, i) { return inn.indexOf(x) === i; }); }, lock: function (right) { locked = true; sel = null; draw(); wrap.classList.add(right ? 'ok' : 'no'); } };
  }

  root.PV = { reals: reals, modAxis: modAxis, interval: interval, venn: venn, cart: cart, pull: pull, square: square, sqgrid: sqgrid, squeeze: squeeze, bar: bar, axis: axis, axisPick: axisPick, sets: sets, divSteps: divSteps, signs: signs, jump: jump, area: area, col: col, bars: bars, barCtl: barCtl, pop: pop, h: h };
})(window);
