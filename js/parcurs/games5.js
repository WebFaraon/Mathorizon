/* ============================================================
   Parcurs: jocurile clasei a 5-a, cu numere naturale (încărcat după games.js; puntea este window.PLZ).
   Tipuri (specificațiile vin din gens5a.js și gens5b.js):
     abac   {n, k}                                abacul: pui bile pe fiecare ordin până iese numărul
     safe   {code, clues: [text]}                 seiful: potrivești cifrele după indicii (o singură soluție)
     hilo   {lo, hi, n, tries, steps}             numărul ascuns: încerci și afli dacă e mai mare sau mai mic
     pay    {sum, notes: [valori], min, show}     plătești exact o sumă (min = cu cât mai puține bancnote, show = totalul se vede)
     share  {n, box, what, btn, plain}            umpli cofraje: câtul și restul (plain = fără desen)
     target {cards: [n], goal, sol, ops, base}    combini cardurile cu operații până ajungi la țintă (base = cardurile sunt puteri ale lui base)
     paren  {toks: [n, op, n ...], goal, ans}     pui o pereche de paranteze ca egalitatea să fie adevărată
     cols   {a, b, op, hide: [[rând, coloană]]}   calcul în coloană cu cifre lipsă (coloana 0 = unitățile)
     flag   {lo, step, k, lab: [i, j], at, read}  steagul pe axă: îl înfigi la un număr sau citești unde este
     bulbs  {n, k}                                becurile: aprinzi puteri ale lui 2 până iese numărul
     table  {head, rows, hide}                    tabel cu două coloane și numere lipsă
   Desene libere pentru paginile „Învață”: PLZ.game({k: 'abac' | 'roll' | 'split' | 'share' | 'bulbs'}).
   ============================================================ */
(function () {
  'use strict';
  var PLZ = window.PLZ, PM = window.PM, PV = window.PV, H5 = window.PG && window.PG.h5;
  if (!PLZ || !PM || !PV || !H5) return;
  var BUILD = PLZ.BUILD, m = PM.m, h = PV.h, pop = PV.pop, gs = PM.gs;
  var answering = function () { return PLZ.phase() === 'answer'; };
  var reduce = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var note = function (t) { return h('div', 'lz-note', t); };
  function btn(cls, html, label) { var b = h('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; }
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function finishSoon(ms) { PLZ.setGo(true); setTimeout(function () { if (answering()) PLZ.finish(); }, ms); }
  var sum = function (L) { return L.reduce(function (a, x) { return a + x; }, 0); };

  /* ================= abac ================= */
  var ORD = ['unități', 'zeci', 'sute', 'mii', 'zeci de mii', 'sute de mii', 'milioane'], SH = ['U', 'Z', 'S', 'M', 'ZM', 'SM', 'Mil.'];
  function abac(o) {
    var v = [], C = [], off = false, touched = false, wrap = h('div', 'g5-ab'), fr = h('div', 'g5-ab__f'), say = h('div', 'pv-say');
    for (var p = o.k - 1; p >= 0; p--) (function (p) {
      var c = h('div', 'g5-ab__c' + (p > 2 ? ' th' : '')), up = btn('g5-k', '+', 'Adaugă o bilă la ' + ORD[p]), rod = h('div', 'g5-ab__r'), dn = btn('g5-k', '−', 'Scoate o bilă de la ' + ORD[p]), d = h('b', '', '0');
      for (var i = 0; i < 9; i++) rod.appendChild(h('i'));
      rod.setAttribute('aria-hidden', 'true'); rod.onclick = up.onclick = function () { put(p, 1); }; dn.onclick = function () { put(p, -1); };
      [up, rod, dn, d, h('small', '', SH[p])].forEach(function (x) { c.appendChild(x); }); c.title = ORD[p]; fr.appendChild(c); v[p] = 0; C[p] = { c: c, rod: rod, d: d, up: up, dn: dn };
    })(p);
    wrap.appendChild(fr); if (o.live) wrap.appendChild(say);
    function get() { return v.reduce(function (a, x, i) { return a + x * Math.pow(10, i); }, 0); }
    function draw() {
      C.forEach(function (x, i) { [].forEach.call(x.rod.children, function (b, k) { b.classList.toggle('on', 9 - k <= v[i]); }); x.d.textContent = v[i]; });
      if (o.live) say.innerHTML = '<b>' + m(gs(get())) + '</b><br>' + H5.words(get());
    }
    function put(p, s) {
      if (off) return;
      if (v[p] + s > 9 && o.live && p + 1 < o.k && v[p + 1] < 9) { v[p] = 0; v[p + 1]++; draw(); pop(C[p + 1].d); say.innerHTML += '<br>10 bile la ' + ORD[p] + ' fac o bilă la ' + ORD[p + 1] + '.'; return; }
      if (v[p] + s > 9 || v[p] + s < 0) { shake(C[p].c); return; }
      v[p] += s; touched = true; draw(); if (o.onchange) o.onchange();
    }
    draw();
    return { el: wrap, get: get, touched: function () { return touched; }, lock: function (n) { off = true; C.forEach(function (x, i) { x.up.disabled = x.dn.disabled = true; x.c.classList.add(Math.floor(n / Math.pow(10, i)) % 10 === v[i] ? 'ok' : 'no'); }); } };
  }
  BUILD.abac = function (sp, el) {
    var a = abac({ k: sp.k, onchange: function () { PLZ.setGo(true); } }); el.appendChild(a.el); el.appendChild(note('Atinge + ca să adaugi o bilă și − ca să scoți una. Literele arată ordinele: U unități, Z zeci, S sute, M mii.'));
    return { canCheck: a.touched, isRight: function () { return a.get() === sp.n; }, mark: function () { a.lock(sp.n); }, okEl: function () { return a.el; }, answerText: function () { return gs(sp.n); } };
  };

  /* ================= safe: seiful ================= */
  BUILD.safe = function (sp, el) {
    var k = sp.code.length, v = [], ds = [], touched = false, off = false, wrap = h('div', 'g5-sf'), list = h('ul', 'g5-sf__c'), door = h('div', 'g5-sf__d');
    sp.clues.forEach(function (t) { list.appendChild(h('li', '', m(t))); });
    for (var i = 0; i < k; i++) (function (i) {
      v[i] = 0; var c = h('div', 'g5-sf__w'), nm = ORD[k - 1 - i], up = btn('g5-k', '▲', 'Mărește cifra de la ' + nm), d = h('b', '', '0'), dn = btn('g5-k', '▼', 'Micșorează cifra de la ' + nm);
      var go = function (s) { if (off) return; v[i] = (v[i] + s + 10) % 10; d.textContent = v[i]; pop(d); touched = true; PLZ.setGo(true); };
      up.onclick = function () { go(1); }; dn.onclick = function () { go(-1); }; [up, d, dn, h('small', '', nm)].forEach(function (x) { c.appendChild(x); }); door.appendChild(c); ds.push({ c: c, d: d, up: up, dn: dn });
    })(i);
    wrap.appendChild(list); wrap.appendChild(door); el.appendChild(wrap);
    return {
      canCheck: function () { return touched; }, isRight: function () { return v.join('') === sp.code; }, okEl: function () { return door; }, answerText: function () { return sp.code; },
      mark: function (ok) { off = true; ds.forEach(function (x, i) { x.up.disabled = x.dn.disabled = true; x.c.classList.add(String(v[i]) === sp.code.charAt(i) ? 'ok' : 'no'); }); door.classList.add(ok ? 'open' : 'shut'); }
    };
  };

  /* ================= hilo: numărul ascuns ================= */
  BUILD.hilo = function (sp, el) {
    var A = sp.lo, B = sp.hi, g = Math.min(sp.lo + sp.steps[0], sp.hi - 1), used = 0, won = false, lost = false, W = sp.hi - sp.lo;
    var wrap = h('div', 'g5-hl'), rel = h('div', 'g5-hl__r'), bar = h('div', 'g5-hl__b', '<i></i><u></u>'), val = h('b', 'g5-hl__v'), ctl = h('div', 'g5-hl__s'), tryB = btn('g5-go', 'Încearcă'), dots = h('div', 'gm-sw__dots'), say = h('div', 'pv-say', 'Alege un număr și apasă pe Încearcă.'), r = h('input', 'g5-hl__in');
    r.type = 'range'; r.min = sp.lo; r.max = sp.hi; r.step = 1; r.setAttribute('aria-label', 'Numărul pe care îl încerci'); bar.appendChild(r);
    for (var i = 0; i < sp.tries; i++) dots.appendChild(h('i'));
    sp.steps.map(function (x) { return -x; }).concat(sp.steps.slice().reverse()).forEach(function (s) { var b = btn('g5-k', (s < 0 ? '−' : '+') + Math.abs(s), (s < 0 ? 'Scade ' : 'Adaugă ') + Math.abs(s)); b.onclick = function () { set(g + s); }; ctl.appendChild(b); });
    ctl.style.setProperty('--n', sp.steps.length * 2);
    [rel, bar, val, ctl, tryB, dots, say].forEach(function (x) { wrap.appendChild(x); }); el.appendChild(wrap);
    r.oninput = function () { set(+r.value); };
    function set(x) { if (won || lost || !answering()) return; g = Math.max(A + 1, Math.min(B - 1, x)); draw(); }
    function draw() { rel.innerHTML = m(gs(A) + ' < x < ' + gs(B)); val.textContent = gs(g); r.value = g; bar.style.setProperty('--a', (A - sp.lo) / W); bar.style.setProperty('--b', (B - sp.lo) / W); bar.style.setProperty('--g', (g - sp.lo) / W); }
    tryB.onclick = function () {
      if (won || lost || !answering()) return; dots.children[used].className = 'no'; used++;
      if (g === sp.n) { won = true; dots.children[used - 1].className = 'ok'; say.innerHTML = m('Da! x = ' + gs(sp.n)); wrap.classList.add('ok'); pop(val); finishSoon(700); return; }
      var up = g < sp.n; say.innerHTML = m('Numărul meu este **' + (up ? 'mai mare' : 'mai mic') + '** decât ' + gs(g) + '.'); if (up) A = g; else B = g; pop(rel);
      if (used >= sp.tries) { lost = true; finishSoon(900); draw(); return; }
      set(up ? g + 1 : g - 1);
    };
    draw();
    return {
      canCheck: function () { return won || lost; }, isRight: function () { return won; }, okEl: function () { return wrap; }, answerText: function () { return 'x = ' + gs(sp.n); },
      mark: function (ok) { [].forEach.call(wrap.querySelectorAll('button, input'), function (b) { b.disabled = true; }); if (!ok) wrap.classList.add('no'); }
    };
  };

  /* ================= pay: plata cu bancnote ================= */
  BUILD.pay = function (sp, el) {
    var on = [], best = H5.notes(sp.sum, sp.notes), wrap = h('div', 'g5-py'), till = h('div', 'g5-py__t'), say = h('div', 'pv-say'), bank = h('div', 'g5-py__b'), B = [];
    wrap.appendChild(till); wrap.appendChild(say); wrap.appendChild(bank); el.appendChild(wrap); el.appendChild(note('Atinge o bancnotă ca să o pui pe masă. Atinge una de pe masă ca să o iei înapoi.'));
    var face = function (x) { return '<b>' + x + '</b><small>' + (x === 1 ? 'leu' : 'lei') + '</small>'; };
    function draw() {
      till.innerHTML = ''; on.sort(function (a, b) { return b - a; });
      on.forEach(function (x, i) { var b = btn('g5-nt v' + x, face(x), 'Ia înapoi ' + x + ' lei'); b.onclick = function () { if (!answering()) return; on.splice(i, 1); draw(); }; till.appendChild(b); });
      if (!on.length) till.appendChild(h('span', 'gm-sc__e', 'Masa este goală.'));
      say.innerHTML = sp.show ? m('Pe masă: ' + PM.pl(sum(on), 'leu', 'lei')) : on.length ? PM.pl(on.length, 'bancnotă', 'bancnote') + ' pe masă' : 'Socotește singur suma de pe masă.';
      PLZ.setGo(on.length > 0);
    }
    sp.notes.slice().sort(function (a, b) { return b - a; }).forEach(function (x) { var b = btn('g5-nt v' + x, face(x), 'Pune ' + x + ' lei'); b.onclick = function () { if (!answering()) return; if (on.length >= 18) { shake(till); return; } on.push(x); draw(); }; bank.appendChild(b); B.push(b); });
    draw();
    return {
      canCheck: function () { return on.length > 0; }, isRight: function () { return sum(on) === sp.sum && (!sp.min || on.length === best.length); }, okEl: function () { return till; },
      mark: function (ok) { [].forEach.call(wrap.querySelectorAll('button'), function (b) { b.disabled = true; }); till.classList.add(ok ? 'ok' : 'no'); say.innerHTML = m('Pe masă: ' + PM.pl(sum(on), 'leu', 'lei')); },
      answerText: function () { return best.join(' + '); },
      extra: function () { return sum(on) === sp.sum && sp.min && on.length > best.length ? 'Suma este bună, dar se poate plăti cu mai puține bancnote. O mai facem o dată la final.' : ''; }
    };
  };

  /* ================= share: câtul și restul ================= */
  function share(o) {
    var full = 0, left = o.n, off = false, wrap = h('div', 'g5-sh' + (/cofraj/.test(o.btn) ? '' : ' rd')), eggs = h('div', 'g5-sh__e'), boxes = h('div', 'g5-sh__b'), row = h('div', 'gm-co__ctl'), fillB = btn('pv-key', '<span>' + o.btn + '</span>'), back = btn('pv-key', '<span>Înapoi</span>'), say = h('div', 'pv-say');
    row.appendChild(fillB); row.appendChild(back); [eggs, boxes, row, say].forEach(function (x) { wrap.appendChild(x); });
    var dots = function (n) { var s = ''; for (var i = 0; i < n; i++) s += '<i></i>'; return s; };
    function draw() {
      eggs.innerHTML = left ? dots(left) : '<span class="gm-sc__e">Nu a mai rămas nimic.</span>'; boxes.innerHTML = ''; for (var i = 0; i < full; i++) boxes.appendChild(h('div', 'g5-sh__x', dots(o.box)));
      back.disabled = off || !full; fillB.disabled = off;
      if (o.live) say.innerHTML = left >= o.box ? 'Mai poți umple.' : m('**' + o.n + ' = ' + o.box + ' · ' + full + ' + ' + left + '**. Câtul este ' + full + ', restul este ' + left + '.');
    }
    fillB.onclick = function () { if (left < o.box) { shake(eggs); say.textContent = !left ? 'Nu a mai rămas nimic de pus.' : 'Nu mai poți umple: ' + (left === 1 ? 'a rămas doar 1.' : 'au rămas doar ' + left + '.'); return; } left -= o.box; full++; draw(); pop(boxes.lastChild); };
    back.onclick = function () { if (full) { full--; left += o.box; draw(); if (!o.live) say.textContent = ''; } };
    draw(); return { el: wrap, lock: function () { off = true; draw(); } };
  }
  BUILD.share = function (sp, el) {
    var s = sp.plain ? null : share(sp), row = h('div', 'g5-sh__q'), msg = h('div', 'lz-msg'), q = PLZ.smallIn('Câtul', /[^0-9]/g, false), r = PLZ.smallIn('Restul', /[^0-9]/g, true);
    [q, r].forEach(function (i) { i.setAttribute('inputmode', 'numeric'); i.maxLength = 5; });
    if (s) el.appendChild(s.el); var lab = function (i, t) { var c = h('label', 'g5-sh__l'); c.appendChild(i); c.appendChild(h('small', '', t)); return c; };
    row.appendChild(h('span', '', m(gs(sp.n) + ' = ' + sp.box + ' ·'))); row.appendChild(lab(q, 'câtul')); row.appendChild(h('span', '', m('+'))); row.appendChild(lab(r, 'restul')); el.appendChild(row); el.appendChild(msg);
    var W = PLZ.wireIns([q, r], msg), Q = Math.floor(sp.n / sp.box), R = sp.n % sp.box;
    return {
      canCheck: W.filled, focus: sp.plain ? W.focus : null, okEl: function () { return row; }, mark: function (ok) { W.mark(ok); if (s) s.lock(); },
      isRight: function () { if (+q.value * sp.box + +r.value === sp.n && +r.value >= sp.box) return W.bad('Egalitatea este bună, dar restul trebuie să fie mai mic decât ' + sp.box + '.', r); return +q.value === Q && +r.value === R; },
      answerText: function () { return gs(sp.n) + ' = ' + sp.box + ' · ' + Q + ' + ' + R; }
    };
  };

  /* ================= target: numărul țintă ================= */
  BUILD.target = function (sp, el) {
    var fc = function (v) { return sp.base ? sp.base + '^{' + v + '}' : String(v); }, hist = [], cur = sp.cards.map(function (x) { return { v: x }; }), a = -1, op = null, done = false, off = false;
    var wrap = h('div', 'g5-tg'), goal = h('div', 'g5-tg__g', '<small>Ținta</small><b>' + m(fc(sp.goal)) + '</b>'), cards = h('div', 'g5-tg__c'), ops = h('div', 'g5-tg__o'), log = h('div', 'g5-tg__l'), say = h('div', 'pv-say'), row = h('div', 'gm-co__ctl'), un = btn('pv-key', '<span>Înapoi</span>'), re = btn('pv-key', '<span>De la început</span>');
    var OB = sp.ops.map(function (o) { var b = btn('g5-k', o, { '+': 'plus', '−': 'minus', '·': 'ori', ':': 'împărțit la' }[o]); b.onclick = function () { if (off || done) return; if (a < 0) { say.textContent = 'Atinge întâi un card.'; return; } op = o; draw(); }; ops.appendChild(b); return { o: o, b: b }; });
    row.appendChild(un); row.appendChild(re); [goal, cards, ops, say, log, row].forEach(function (x) { wrap.appendChild(x); }); el.appendChild(wrap);
    function draw(t) {
      cards.innerHTML = ''; cur.forEach(function (c, i) { var b = btn('g5-tg__k' + (i === a ? ' on' : '') + (c.r ? ' nw' : '') + (done && c.v === sp.goal ? ' win' : ''), m(fc(c.v))); b.onclick = function () { tap(i, b); }; b.disabled = off; cards.appendChild(b); });
      OB.forEach(function (x) { x.b.classList.toggle('on', x.o === op); x.b.disabled = off; }); un.disabled = re.disabled = off || done || !hist.length;
      log.innerHTML = hist.map(function (x) { return '<span>' + m(x.t) + '</span>'; }).join(''); say.textContent = t || (done ? 'Ai ajuns la țintă!' : a < 0 ? 'Atinge un card, apoi o operație, apoi al doilea card.' : op ? 'Acum atinge al doilea card.' : 'Alege operația.');
    }
    function tap(i, b) {
      if (off || done) return; if (a < 0 || !op) { a = a === i ? -1 : i; draw(); return; } if (i === a) { a = -1; op = null; draw(); return; }
      var x = cur[a].v, y = cur[i].v, r = sp.base ? (op === '·' ? x + y : x - y) : op === '+' ? x + y : op === '−' ? x - y : op === '·' ? x * y : y ? x / y : NaN;
      if (r < 0 || r !== Math.floor(r) || r > 99999) { shake(b); var bad = sp.base ? 'Al doilea exponent este mai mare, deci împărțirea nu dă un număr natural.' : op === '−' ? 'Nu putem scădea un număr mai mare din unul mai mic.' : r > 99999 ? 'Iese un număr prea mare.' : 'Împărțirea nu se face exact.'; op = null; draw(bad); return; }
      hist.push({ cur: cur, t: fc(x) + ' ' + op + ' ' + fc(y) + ' = ' + fc(r) }); cur = cur.filter(function (_, k) { return k !== a && k !== i; }).concat([{ v: r, r: 1 }]); a = -1; op = null;
      if (r === sp.goal) { done = true; draw(); finishSoon(750); return; } draw(cur.length === 1 ? 'Nu a ieșit ținta. Dă înapoi și încearcă altfel.' : '');
    }
    un.onclick = function () { if (hist.length) { cur = hist.pop().cur; a = -1; op = null; draw(); } }; re.onclick = function () { if (hist.length) { cur = hist[0].cur; hist = []; a = -1; op = null; draw(); } };
    draw();
    return { canCheck: function () { return done; }, isRight: function () { return done; }, mark: function (ok) { off = true; draw(ok ? '' : ' '); wrap.classList.add(ok ? 'ok' : 'no'); }, okEl: function () { return goal; }, answerText: function () { return sp.sol + ' = ' + fc(sp.goal); } };
  };

  /* ================= paren: pune parantezele ================= */
  BUILD.paren = function (sp, el) {
    var a = -1, b = -1, off = false, box = h('div', 'g5-pr'), say = h('div', 'pv-say'), T = sp.toks;
    el.appendChild(box); el.appendChild(say);
    function toks() { var L = []; T.forEach(function (x, i) { if (i === a && b >= 0) L.push('('); L.push(x); if (i === b) L.push(')'); }); return L; }
    function draw() {
      box.innerHTML = ''; var line = h('div', 'g5-pr__l');
      T.forEach(function (x, i) {
        if (i === a) line.appendChild(h('span', 'g5-pr__p' + (b < 0 ? ' half' : ''), '('));
        if (i % 2) line.appendChild(h('span', 'g5-pr__o', x)); else { var k = btn('g5-pr__n' + (i === a || i === b || (b >= 0 && i > a && i < b) ? ' on' : ''), String(x)); k.disabled = off; k.onclick = function () { tap(i); }; line.appendChild(k); }
        if (i === b) line.appendChild(h('span', 'g5-pr__p', ')'));
      });
      line.appendChild(h('span', 'g5-pr__o', '= ' + sp.goal)); box.appendChild(line); say.textContent = a < 0 ? 'Atinge numărul de unde începe paranteza.' : b < 0 ? 'Acum atinge numărul unde se închide paranteza.' : 'Calculează și verifică. Atinge alt număr ca să o iei de la capăt.'; PLZ.setGo(b >= 0);
    }
    function tap(i) { if (!answering()) return; if (a < 0 || b >= 0) { a = i; b = -1; } else if (i === a) a = -1; else { b = Math.max(a, i); a = Math.min(a, i); } draw(); }
    draw();
    return {
      canCheck: function () { return b >= 0; }, isRight: function () { return H5.ev(toks()) === sp.goal; }, okEl: function () { return box; }, answerText: function () { return sp.ans + ' = ' + sp.goal; },
      mark: function (ok) { off = true; draw(); say.textContent = ''; box.classList.add(ok ? 'ok' : 'no'); },
      extra: function () { if (b < 0) return ''; var v = H5.ev(toks()); return v === sp.goal ? '' : v === null ? 'Cu parantezele tale nu iese un număr natural. O mai facem o dată la final.' : 'Cu parantezele tale iese ' + v + '. O mai facem o dată la final.'; }
    };
  };

  /* ================= cols: calculul în coloană ================= */
  BUILD.cols = function (sp, el) {
    var R = sp.op === '+' ? sp.a + sp.b : sp.op === '−' ? sp.a - sp.b : sp.a * sp.b, L = [String(sp.a), String(sp.b), String(R)], w = Math.max(L[0].length, L[1].length, L[2].length), g = h('div', 'g5-cl'), ins = [], msg = h('div', 'lz-msg'), hid = {};
    sp.hide.forEach(function (x) { hid[x.join()] = 1; }); g.style.setProperty('--w', w + 1);
    L.forEach(function (s, r) {
      var row = h('div', 'g5-cl__r' + (r === 2 ? ' res' : '')); row.appendChild(h('span', 'op', r === 1 ? sp.op : ''));
      for (var c = w - 1; c >= 0; c--) {
        var d = c < s.length ? s.charAt(s.length - 1 - c) : '';
        if (!hid[r + ',' + c]) { row.appendChild(h('span', 'd', d)); continue; }
        var i = PLZ.smallIn('Cifra de la ' + ORD[c] + ', rândul ' + (r + 1), /[^0-9]/g, false), cell = h('span', 'd hole'); i.maxLength = 1; i.setAttribute('inputmode', 'numeric'); cell.appendChild(i); row.appendChild(cell); ins.push({ i: i, d: d, c: c, r: r, el: cell });
      } g.appendChild(row);
    });
    ins.sort(function (x, y) { return x.c - y.c; }); el.appendChild(g); el.appendChild(msg); el.appendChild(note('Începe de la unități și nu uita ' + (sp.op === '−' ? 'împrumuturile' : 'cifrele care trec mai departe') + '.'));
    var W = PLZ.wireIns(ins.map(function (x) { return x.i; }), msg);
    ins.forEach(function (x, k) { x.i.addEventListener('input', function () { if (x.i.value && ins[k + 1] && !ins[k + 1].i.value) ins[k + 1].i.focus(); }); });
    return {
      canCheck: W.filled, focus: W.focus, okEl: function () { return g; }, isRight: function () { return ins.every(function (x) { return x.i.value === x.d; }); },
      mark: function () { ins.forEach(function (x) { var ok = x.i.value === x.d; x.i.readOnly = true; x.el.classList.add(ok ? 'ok' : 'no'); if (!ok) x.el.textContent = x.d; }); },
      answerText: function () { return gs(sp.a) + ' ' + sp.op + ' ' + gs(sp.b) + ' = ' + gs(R); }
    };
  };

  /* ================= flag: steagul pe axă ================= */
  BUILD.flag = function (sp, el) {
    var NS = 'http://www.w3.org/2000/svg', s = function (t, o, tx) { var e = document.createElementNS(NS, t); for (var k in o) e.setAttribute(k, o[k]); if (tx !== undefined) e.textContent = tx; return e; };
    var X = function (i) { return 18 + i * 284 / sp.k; }, at = sp.read ? sp.at : 0, moved = false, off = false, val = function (i) { return sp.lo + sp.step * i; };
    var box = h('div', 'g5-fl'), svg = s('svg', { viewBox: '0 0 332 120', role: sp.read ? 'img' : 'slider', 'aria-label': 'Axa numerelor' }); if (!sp.read) svg.setAttribute('tabindex', '0');
    svg.appendChild(s('line', { x1: 6, y1: 82, x2: 322, y2: 82, class: 'ax' })); svg.appendChild(s('path', { d: 'M316 75 L326 82 L316 89 Z', class: 'ar' }));
    for (var i = 0; i <= sp.k; i++) { svg.appendChild(s('line', { x1: X(i), y1: 74, x2: X(i), y2: 90, class: 'tk' })); if (sp.lab.indexOf(i) >= 0) svg.appendChild(s('text', { x: X(i), y: 110, class: 'lb' }, gs(val(i)))); }
    var flag = function (c) { var g = s('g', { class: 'fg ' + c }); g.appendChild(s('line', { x1: 0, y1: 0, x2: 0, y2: -58 })); g.appendChild(s('path', { d: 'M0 -58 L30 -48 L0 -37 Z' })); g.appendChild(s('circle', { cx: 0, cy: 0, r: 6 })); return g; }, f = flag('me'); svg.appendChild(f); box.appendChild(svg); el.appendChild(box);
    function put(k) { at = Math.max(0, Math.min(sp.k, k)); f.setAttribute('transform', 'translate(' + X(at) + ',82)'); svg.setAttribute('aria-valuenow', at); } put(at);
    if (!sp.read) {
      el.appendChild(note('Trage steagul sau atinge axa. Află întâi cât valorează o diviziune.')); var on = null, go = function (e) { var r = svg.getBoundingClientRect(); put(Math.round(((e.clientX - r.left) * 332 / r.width - 18) * sp.k / 284)); moved = true; PLZ.setGo(true); };
      svg.addEventListener('pointerdown', function (e) { if (off || !answering()) return; on = e.pointerId; try { svg.setPointerCapture(on); } catch (x) { /* ok */ } go(e); e.preventDefault(); });
      svg.addEventListener('pointermove', function (e) { if (on === e.pointerId && !off) go(e); }); ['pointerup', 'pointercancel'].forEach(function (n) { svg.addEventListener(n, function () { on = null; }); });
      svg.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d && !off) { e.preventDefault(); put(at + d); moved = true; PLZ.setGo(true); } });
      return { canCheck: function () { return moved; }, isRight: function () { return at === sp.at; }, okEl: function () { return box; }, answerText: function () { return 'o diviziune = ' + gs(sp.step); },
        mark: function (ok) { off = true; box.classList.add(ok ? 'ok' : 'no'); if (!ok) { var g = flag('good'); g.setAttribute('transform', 'translate(' + X(sp.at) + ',82)'); svg.appendChild(g); } } };
    }
    var row = h('div', 'lz-num-row'), inp = PLZ.smallIn('Numărul de la steag', /[^0-9 ]/g, true), msg = h('div', 'lz-msg'); inp.setAttribute('inputmode', 'numeric'); inp.classList.add('g5-w'); row.appendChild(inp); el.appendChild(row); el.appendChild(msg); var W = PLZ.wireIns([inp], msg);
    return { canCheck: W.filled, focus: W.focus, mark: W.mark, okEl: function () { return row; }, isRight: function () { return +inp.value.replace(/\s/g, '') === val(sp.at); }, answerText: function () { return gs(val(sp.at)); } };
  };

  /* ================= bulbs: becurile (baza 2) ================= */
  function bulbs(o) {
    var on = [], B = [], off = false, touched = false, wrap = h('div', 'g5-bb'), row = h('div', 'g5-bb__r'), say = h('div', 'pv-say'); wrap.appendChild(row); if (o.live) wrap.appendChild(say);
    for (var p = o.k - 1; p >= 0; p--) (function (p) { var v = Math.pow(2, p), b = btn('g5-bb__b', '<i></i><b>' + v + '</b><small>0</small>', 'Becul ' + v); b.setAttribute('aria-pressed', 'false'); b.onclick = function () { if (off) return; on[p] = !on[p]; touched = true; draw(); pop(b.firstChild); if (o.onchange) o.onchange(); }; row.appendChild(b); B[p] = b; on[p] = false; })(p);
    function get() { return sum(on.map(function (x, i) { return x ? Math.pow(2, i) : 0; })); }
    function draw() {
      B.forEach(function (b, i) { b.classList.toggle('on', on[i]); b.setAttribute('aria-pressed', on[i] ? 'true' : 'false'); b.lastChild.textContent = on[i] ? 1 : 0; });
      if (o.live) { var L = on.map(function (x, i) { return x ? Math.pow(2, i) : 0; }).filter(Boolean).reverse(), t = on.map(function (x) { return x ? 1 : 0; }).reverse().join('').replace(/^0+/, ''); say.innerHTML = L.length ? m((L.length > 1 ? L.join(' + ') + ' = ' : '') + '**' + get() + '**') + '<br>Calculatorul scrie ' + t + '.' : 'Aprinde un bec.'; }
    }
    draw(); return { el: wrap, get: get, touched: function () { return touched; }, lock: function (n) { off = true; B.forEach(function (b, i) { b.disabled = true; b.classList.add((Math.floor(n / Math.pow(2, i)) % 2 === 1) === on[i] ? 'ok' : 'no'); }); } };
  }
  BUILD.bulbs = function (sp, el) {
    var b = bulbs({ k: sp.k, onchange: function () { PLZ.setGo(true); } }); el.appendChild(b.el); el.appendChild(note('Numărul de sub bec arată cât valorează el când este aprins.'));
    return { canCheck: b.touched, isRight: function () { return b.get() === sp.n; }, mark: function () { b.lock(sp.n); }, okEl: function () { return b.el; }, answerText: function () { var L = []; for (var i = sp.k - 1; i >= 0; i--) if (Math.floor(sp.n / Math.pow(2, i)) % 2) L.push(Math.pow(2, i)); return L.join(' + ') + ' = ' + sp.n; } };
  };

  /* ================= table: tabelul cu numere lipsă ================= */
  BUILD.table = function (sp, el) {
    var g = h('div', 'g5-tb'), ins = [], msg = h('div', 'lz-msg'), hid = {}; sp.hide.forEach(function (x) { hid[x.join()] = 1; }); sp.head.forEach(function (t) { g.appendChild(h('div', 'hd', t)); });
    sp.rows.forEach(function (r, ri) { r.forEach(function (v, ci) { var c = h('div', 'c'); if (!hid[ri + ',' + ci]) c.innerHTML = m(gs(v)); else { var i = PLZ.smallIn(sp.head[ci] + ', rândul ' + (ri + 1), /[^0-9]/g, false); i.maxLength = 6; i.setAttribute('inputmode', 'numeric'); c.classList.add('hole'); c.appendChild(i); ins.push({ i: i, v: v, c: c }); } g.appendChild(c); }); });
    el.appendChild(g); el.appendChild(msg); var W = PLZ.wireIns(ins.map(function (x) { return x.i; }), msg);
    return { canCheck: W.filled, focus: W.focus, okEl: function () { return g; }, isRight: function () { return ins.every(function (x) { return +x.i.value === x.v; }); }, mark: function () { ins.forEach(function (x) { var ok = +x.i.value === x.v; x.i.readOnly = true; x.c.classList.add(ok ? 'ok' : 'no'); if (!ok) x.c.innerHTML = m(gs(x.v)); }); } };
  };

  /* ================= desene libere pentru „Învață” ================= */
  /* bila care se rostogolește la cea mai apropiată zece (sută): văile sunt numerele rotunde */
  function roll(o) {
    var NS = 'http://www.w3.org/2000/svg', st = o.step, lo = o.lo, hi = lo + 2 * st, x = lo + Math.round(st * 0.7), run = null, wrap = h('div', 'g5-ro'), svg = document.createElementNS(NS, 'svg'), say = h('div', 'pv-say'), r = h('input', 'g5-hl__in'), go = btn('pv-key', '<span>Dă-i drumul</span>');
    var px = function (v) { return 20 + (v - lo) * 280 / (hi - lo); }, py = function (v) { return 84 - 21 * (1 - Math.cos((v - lo) / st * 2 * Math.PI)); }, d = ''; for (var i = 0; i <= 80; i++) { var v = lo + (hi - lo) * i / 80; d += (i ? 'L' : 'M') + px(v).toFixed(1) + ' ' + py(v).toFixed(1); }
    svg.setAttribute('viewBox', '0 0 320 126'); svg.innerHTML = '<path class="hill" d="' + d + ' L300 100 L20 100 Z"/><circle class="ball" r="11"/><text class="n"></text>' + [0, 1, 2].map(function (k) { return '<text class="lb" x="' + px(lo + k * st) + '" y="120">' + (lo + k * st) + '</text>'; }).join('');
    var ball = svg.querySelector('.ball'), n = svg.querySelector('.n'), at = function (v) { ball.setAttribute('cx', px(v)); ball.setAttribute('cy', py(v) - 11); n.setAttribute('x', px(v)); n.setAttribute('y', py(v) - 28); };
    r.type = 'range'; r.min = lo + 1; r.max = hi - 1; r.value = x; r.setAttribute('aria-label', 'Numărul'); [svg, r, go, say].forEach(function (e) { wrap.appendChild(e); });
    function set(v) { if (run) cancelAnimationFrame(run); run = null; x = v; at(v); n.textContent = v; say.innerHTML = 'Unde crezi că se oprește bila?'; }
    r.oninput = function () { set(+r.value); };
    go.onclick = function () {
      if (run) return; var to = Math.floor((x + st / 2) / st) * st, s = null, end = function () { run = null; at(to); n.textContent = x; var half = x % st === st / 2; say.innerHTML = m('**' + x + ' ≈ ' + to + '**. ' + (x === to ? 'Era deja un număr rotund.' : half ? 'Este exact la mijloc, iar atunci mergem la numărul mai mare.' : 'Este mai aproape de ' + to + '.')); };
      if (reduce()) return end(); var tick = function (now) { if (!wrap.isConnected) { run = null; return; } if (s === null) s = now; var t = (now - s) / 900; if (t >= 1) return end(); at(x + (to - x) * (1 - Math.pow(1 - t, 3))); run = requestAnimationFrame(tick); }; run = requestAnimationFrame(tick);
    };
    set(x); return { el: wrap };
  }
  /* dreptunghiul tăiat în două: a · (b + c) = a · b + a · c */
  function split(o) {
    var b = o.b, wrap = h('div', 'g5-sp'), g = h('div', 'g5-sp__g'), say = h('div', 'pv-say'), row = h('div', 'gm-co__ctl'), L = btn('pv-key', '<span>← linia</span>', 'Mută linia la stânga'), R = btn('pv-key', '<span>linia →</span>', 'Mută linia la dreapta'); g.style.setProperty('--n', o.w);
    for (var i = 0; i < o.a * o.w; i++) g.appendChild(h('i')); row.appendChild(L); row.appendChild(R); [g, say, row].forEach(function (x) { wrap.appendChild(x); });
    function draw() { [].forEach.call(g.children, function (x, i) { x.className = i % o.w < b ? 'l' : 'r'; }); L.disabled = b <= 1; R.disabled = b >= o.w - 1; var c = o.w - b; say.innerHTML = m('**' + o.a + ' · ' + o.w + '** = ' + o.a + ' · ' + b + ' + ' + o.a + ' · ' + c) + '<br>' + m('= ' + o.a * b + ' + ' + o.a * c + ' = **' + o.a * o.w + '**'); }
    L.onclick = function () { b--; draw(); }; R.onclick = function () { b++; draw(); }; draw(); return { el: wrap };
  }
  var old = PLZ.game;
  PLZ.game = function (o) {
    if (o.k === 'abac') return abac({ k: o.n || 5, live: true });
    if (o.k === 'roll') return roll(o);
    if (o.k === 'split') return split(o);
    if (o.k === 'share') return share({ n: o.n, box: o.box, btn: o.btn, live: true });
    if (o.k === 'bulbs') return bulbs({ k: o.n || 5, live: true });
    return old(o);
  };
})();
