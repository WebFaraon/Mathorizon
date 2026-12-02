/* ============================================================
   Teorema: the level test (test-nivel.html), structure of 2026-12-01
   ============================================================
   Four screens in one page: intro, who (first name, class, optional contact),
   run (one exercise per screen, 8 pills, a 50 minute timer), result.
   A link from the manager can carry ?clasa=7&nume=Ana&t=<token>.

   WHAT IS NOT HERE YET: the real exercises and their scoring. The page asks a
   bank for them through two hooks, so the bank can be written without touching
   the page:

     window.TeoremaTestBank = {
       questions(cls)            -> array of 8 questions for class cls (5 to 12)
       score(questions, answers) -> { grade, points, max, level, levelSub, topics, recs } or null
     }

   question: { id, topic, html, type: 'choice' | 'number' | 'text', options: [{ id, html }], points }
   answers:  an array, same order, '' when empty (a choice answer is the option id)
   topics:   [{ name, got, max }]       recs: [{ title, text }]

   Without a bank the page shows placeholders (nothing is scored). With
   ?macheta in the address it shows eight sample exercises and a sample result,
   only to look at the layout. When the test ends the page fires a `tn:finish`
   event on document with { token, cls, name, contact, answers, seconds, result }:
   that is where saving the result for the manager goes.
   ============================================================ */
(function () {
  'use strict';

  var N = 8;
  var DURATION = 50 * 60;                      // seconds
  var params = new URLSearchParams(location.search);
  var DEMO = params.has('macheta');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var de = document.documentElement;

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- the bank (placeholders, or a sample with ?macheta) ---------- */
  var DEMO_Q = [
    { topic: 'Fracții', type: 'choice', html: 'Cât face <b>3/4 + 1/2</b>?', options: ['5/4', '4/6', '3/8', '1/4'], answer: '0' },
    { topic: 'Calcul', type: 'number', html: 'Calculează: <b>12 · 5 − 18 : 3</b>.', answer: '54' },
    { topic: 'Numere zecimale', type: 'choice', html: 'Care dintre numere este mai mare?', options: ['0,7', '0,65', 'sunt egale', 'nu se poate compara'], answer: '0' },
    { topic: 'Ecuații', type: 'number', html: 'Rezolvă ecuația <b>2x + 6 = 20</b>. Cât este <b>x</b>?', answer: '7' },
    { topic: 'Geometrie', type: 'choice', html: 'Perimetrul unui pătrat cu latura de 6 cm este:', options: ['24 cm', '12 cm', '36 cm', '18 cm'], answer: '0' },
    { topic: 'Procente', type: 'number', html: 'Cât este <b>15%</b> din <b>200</b>?', answer: '30' },
    { topic: 'Geometrie', type: 'choice', html: 'Aria unui dreptunghi cu laturile de 5 cm și 8 cm este:', options: ['40 cm²', '26 cm²', '13 cm²', '80 cm²'], answer: '0' },
    { topic: 'Puteri', type: 'number', html: 'Calculează <b>2³ + 3²</b>.', answer: '17' }
  ];

  function norm(v) { return String(v == null ? '' : v).trim().toLowerCase().replace(/\s+/g, '').replace(',', '.'); }

  var Bank = (!DEMO && window.TeoremaTestBank) || {
    questions: function () {
      var out = [], i;
      if (DEMO) {
        for (i = 0; i < N; i++) {
          var d = DEMO_Q[i];
          out.push({ id: 'd' + i, topic: d.topic, html: d.html, type: d.type, points: 1, answer: d.answer,
            options: (d.options || []).map(function (h, k) { return { id: String(k), html: esc(h) }; }) });
        }
        return out;
      }
      for (i = 0; i < N; i++) out.push({ id: 'p' + i, topic: 'Tema exercițiului ' + (i + 1), type: 'text', placeholder: true, points: 1,
        html: 'Aici apare enunțul exercițiului ' + (i + 1) + '.', options: [] });
      return out;
    },
    score: function (qs, ans) {
      if (!DEMO) return null;
      var pts = 0, max = 0, byTopic = {}, order = [];
      qs.forEach(function (q, i) {
        var ok = q.type === 'choice' ? String(ans[i]) === q.answer : norm(ans[i]) === norm(q.answer);
        max += q.points; if (ok) pts += q.points;
        if (!byTopic[q.topic]) { byTopic[q.topic] = { name: q.topic, got: 0, max: 0 }; order.push(q.topic); }
        byTopic[q.topic].max += q.points; if (ok) byTopic[q.topic].got += q.points;
      });
      var share = max ? pts / max : 0;
      var grade = Math.max(1, Math.min(10, Math.round(1 + 9 * share)));
      var topics = order.map(function (t) { return byTopic[t]; });
      var weak = topics.filter(function (t) { return t.got < t.max; });
      var recs = weak.slice(0, 3).map(function (t) { return { title: 'Recapitulează: ' + t.name, text: 'Aici ai pierdut puncte. Începe cu lecțiile scurte din Învață.' }; });
      if (!recs.length) recs.push({ title: 'Ești pe drum bun', text: 'Poți trece direct la exerciții mai grele și la simulări.' });
      recs.push({ title: 'Ia o grupă, ca să nu înveți singur', text: 'Un profesor te ajută unde te blochezi. Scrie-ne și îți găsim grupa potrivită.' });
      return { grade: grade, points: pts, max: max, level: share >= 0.85 ? 'Avansat' : share >= 0.55 ? 'Mediu' : 'De început',
        levelSub: share >= 0.85 ? 'știi bine materia' : share >= 0.55 ? 'ai o bază, mai sunt lucruri de fixat' : 'începem de la bază, pas cu pas', topics: topics, recs: recs };
    }
  };

  /* ---------- state ---------- */
  var S = { screen: 'intro', cls: null, name: '', contact: '', q: [], i: 0, ans: [], endAt: 0, startedAt: 0, tick: 0, running: false };
  /* a link from the manager: ?l=<short code>. The name and class come from the database (no personal data in the address). */
  var linkCode = (params.get('l') || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12);

  /* ---------- screens ---------- */
  var screens = {};
  Array.prototype.forEach.call(document.querySelectorAll('.tn-screen'), function (el) { screens[el.getAttribute('data-screen')] = el; });

  function go(name) {
    Object.keys(screens).forEach(function (k) { screens[k].hidden = k !== name; });
    S.screen = name;
    S.running = name === 'run';
    de.classList.toggle('tn-run', S.running);
    window.scrollTo({ top: 0, behavior: 'instant' });
    var el = screens[name];
    el.classList.remove('is-in'); void el.offsetWidth; el.classList.add('is-in');
    var h = el.querySelector('h1, h2'); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-go]');
    if (b) go(b.getAttribute('data-go'));
  });

  /* ---------- who ---------- */
  var clsBox = $('tnCls');
  (function buildClasses() {
    var h = '';
    for (var c = 5; c <= 12; c++) h += '<button type="button" class="tn-clsk" data-c="' + c + '" aria-pressed="false"><small>clasa</small><b>a ' + c + '-a</b></button>';
    clsBox.innerHTML = h;
    clsBox.addEventListener('click', function (e) {
      var b = e.target.closest('.tn-clsk'); if (!b || b.disabled) return;
      pick(parseInt(b.getAttribute('data-c'), 10));
    });
  })();
  function pick(c) {
    S.cls = c;
    Array.prototype.forEach.call(clsBox.children, function (b) { b.setAttribute('aria-pressed', String(parseInt(b.getAttribute('data-c'), 10) === c)); });
    validate();
  }
  /* the start key lights up when the name, the class and (when it is asked) the parent's phone are filled in */
  function nameOk() { return $('tnName').value.replace(/[^\p{L}]/gu, '').length >= 2; }
  function phoneVal() {
    var m = /^(?:\+?373|0)?([67]\d{7})$/.exec($('tnContact').value.replace(/[^\d+]/g, ''));
    return m ? '+373' + m[1] : null;
  }
  function contactAsked() { return !$('tnContactField').hidden; }
  /* "Acum sunt gata testele pentru clasele a 7-a, a 8-a și a 9-a." from the bank */
  function readyText() {
    var l = typeof Bank.classes === 'function' ? Bank.classes().map(function (c) { return 'a ' + c + '-a'; }) : [];
    if (!l.length) return '';
    return ' Acum ' + (l.length === 1 ? 'e gata testul pentru clasa ' + l[0] : 'sunt gata testele pentru clasele ' + l.slice(0, -1).join(', ') + ' și ' + l[l.length - 1]) + '.';
  }
  function validate() {
    var miss = [];
    if (!nameOk()) miss.push('numele');
    if (!S.cls) miss.push('clasa');
    if (contactAsked() && phoneVal() === null) miss.push('telefonul părintelui');
    /* the bank may not have a test for this class yet (only some classes are written) */
    var soon = !!S.cls && typeof Bank.ready === 'function' && !Bank.ready(S.cls);
    var off = !!S.linkWait || miss.length > 0 || soon;
    $('tnStart').disabled = off;
    var h = $('tnWhoHint');
    if (S.linkWait) h.hidden = true;
    else if (miss.length) { h.hidden = false; h.textContent = 'Mai lipsește: ' + miss.join(', ').replace(/, ([^,]*)$/, ' și $1') + '.'; }
    else if (soon) { h.hidden = false; h.textContent = 'Testul pentru clasa a ' + S.cls + '-a se pregătește.' + readyText(); }
    else h.hidden = true;
    return miss.length === 0 && !soon;
  }
  $('tnName').addEventListener('input', function () {
    if ($('tnName').readOnly) return;
    var v = $('tnName').value.replace(/[^\p{L}\s'-]/gu, '').replace(/\s{2,}/g, ' ');
    if (v !== $('tnName').value) $('tnName').value = v;
    validate();
  });
  $('tnContact').addEventListener('input', function () {
    var v = $('tnContact').value.replace(/[^\d+\s()-]/g, '');
    if (v !== $('tnContact').value) $('tnContact').value = v;
    validate();
  });
  /* a link from the manager carries the name and the class: they are shown and cannot be changed (the database takes them from the link anyway) */
  function lock(on) {
    var n = $('tnName');
    n.readOnly = on; n.classList.toggle('is-locked', on);
    Array.prototype.forEach.call(clsBox.children, function (b) { b.disabled = on; });
    clsBox.classList.toggle('is-locked', on);
  }
  var pc = parseInt(params.get('clasa'), 10);
  if (!linkCode && pc >= 5 && pc <= 12) pick(pc);

  /* the client of the platform (js/auth.js builds it a moment after the page loads) */
  function getClient(ms) {
    return new Promise(function (res) {
      var t0 = Date.now();
      (function look() {
        var c = window.BMAuth && window.BMAuth.supabase;
        if (c) return res(c);
        if (Date.now() - t0 > ms) return res(null);
        setTimeout(look, 150);
      })();
    });
  }

  /* open the link: the page goes straight to the start screen with the name and class filled and locked,
     or says the link does not work. A visitor who comes without a link chooses everything. */
  if (linkCode) {
    S.linkWait = true;
    $('tnStart').disabled = true;
    lock(true);
    $('tnWhoT').textContent = 'Totul e pregătit';
    $('tnWhoP').textContent = 'Se verifică linkul...';
    $('tnWhoBack').hidden = true;
    var unlockOpen = function () {                     // the link could not be checked: the test still opens, the database keeps what the link says
      S.linkWait = false; lock(false);
      $('tnWhoT').textContent = 'Trei lucruri înainte să începem';
      $('tnWhoP').textContent = 'Ca să alegem exercițiile potrivite, să scriem rezultatul pe numele tău și să putem suna părintele după test.';
      $('tnWhoBack').hidden = false;
      validate();
    };
    var badLink = function (used) {
      S.linkWait = false; de.classList.remove('tn-linked');
      var w = $('tnLinkWarn'); w.textContent = used ? 'Linkul a fost deja folosit. Cere unul nou de la managerul care ți l-a trimis.' : 'Linkul nu e valid. Cere unul nou de la managerul care ți l-a trimis.';
      w.hidden = false;
      var st = document.querySelector('[data-screen=intro] [data-go=who]'); if (st) st.disabled = true;
      go('intro');
    };
    getClient(6000).then(function (c) {
      if (!c) { unlockOpen(); return; }
      return c.rpc('level_test_link_info', { p_code: linkCode }).then(function (r) {
        var d = r && r.data;
        if (!r || r.error) { unlockOpen(); return; }
        if (!d || !d.ok) { badLink(false); return; }
        if (d.used) { badLink(true); return; }
        S.linkWait = false;
        $('tnName').value = d.name || '';
        $('tnNameOpt').hidden = true; $('tnNameL').textContent = 'Numele elevului';
        $('tnClsL').textContent = 'Clasa elevului';
        if (d.cls >= 5 && d.cls <= 12) pick(d.cls);
        var named = !!d.name, classed = d.cls >= 5 && d.cls <= 12;
        lock(named || classed);                            // an old link without a class lets the pupil pick it
        if (!named) { $('tnName').readOnly = false; $('tnNameOpt').hidden = false; $('tnNameL').textContent = 'Cum te cheamă?'; }
        if (!classed) clsBox.classList.remove('is-locked');
        if (d.has_phone) $('tnContactField').hidden = true;
        $('tnLockNote').hidden = !(named && classed);
        $('tnWhoT').textContent = d.name ? 'Gata, ' + d.name.split(' ')[0] + '?' : 'Totul e pregătit';
        $('tnWhoP').textContent = 'Verifică datele și pornește testul când ești pregătit.';
        validate();
      });
    }).catch(function () { unlockOpen(); });
  }

  $('tnStart').addEventListener('click', function () {
    if (!validate()) return;
    S.name = $('tnName').value.replace(/\s+/g, ' ').trim();
    S.contact = contactAsked() ? phoneVal() : '';
    S.q = Bank.questions(S.cls) || [];
    if (!S.q.length) return;
    S.ans = S.q.map(function () { return ''; });
    S.i = 0;
    S.startedAt = Date.now();
    S.endAt = S.startedAt + DURATION * 1000;
    buildPills();
    renderQ();
    go('run');
    fitEq();                                   // the first exercise was drawn while the screen was still hidden
    clearInterval(S.tick); S.tick = setInterval(timer, 500); timer();
  });

  /* ---------- run ---------- */
  function fmt(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function timer() {
    var left = (S.endAt - Date.now()) / 1000;
    var t = $('tnTimer');
    t.querySelector('b').textContent = fmt(left);
    t.classList.toggle('is-low', left <= 300);
    if (left <= 0) { clearInterval(S.tick); finish(true); }
  }

  function buildPills() {
    var h = '';
    for (var i = 0; i < S.q.length; i++) h += '<li><button type="button" data-i="' + i + '" aria-label="Exercițiul ' + (i + 1) + '"></button></li>';
    $('tnPills').innerHTML = h;
  }
  $('tnPills').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return;
    saveCurrent(); S.i = parseInt(b.getAttribute('data-i'), 10); renderQ();
  });
  function paintPills() {
    Array.prototype.forEach.call($('tnPills').querySelectorAll('button'), function (b, i) {
      b.classList.toggle('is-cur', i === S.i);
      b.classList.toggle('is-done', i !== S.i && String(S.ans[i]) !== '');
      if (i === S.i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
  }

  function saveCurrent() {
    var q = S.q[S.i]; if (!q) return;
    if (q.type === 'choice') return;           // a choice is saved when it is tapped
    var f = $('tnQAns').querySelector('input');
    if (f) S.ans[S.i] = f.value.trim();
  }

  /* an expression or equation stays on one line: on a narrow screen its letters shrink (down to 68%) before it would scroll sideways */
  function fitEq() {
    Array.prototype.forEach.call($('tnQBody').querySelectorAll('.tn-eq'), function (el) {
      el.style.fontSize = '';
      if (el.scrollWidth <= el.clientWidth + 1) return;
      var base = parseFloat(getComputedStyle(el).fontSize) || 20;
      el.style.fontSize = (base * Math.max(0.68, el.clientWidth / el.scrollWidth)) + 'px';
    });
  }
  window.addEventListener('resize', function () { if (S.running) fitEq(); });
  if (document.fonts) { if (document.fonts.ready) document.fonts.ready.then(function () { if (S.running) fitEq(); }); if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { if (S.running) fitEq(); }); }

  function renderQ() {
    var q = S.q[S.i], last = S.i === S.q.length - 1;
    $('tnQN').textContent = S.i + 1;
    $('tnQTopic').textContent = q.topic || ('Exercițiul ' + (S.i + 1));
    $('tnQOf').textContent = 'exercițiul ' + (S.i + 1) + ' din ' + S.q.length;
    var body = q.html;
    if (q.placeholder) body = '<p class="tn-slot"><img src="assets/images/class/teme.svg" alt="" width="44" height="44"><span><b>Machetă</b>Aici apare enunțul exercițiului ' + (S.i + 1) + ', cu figură dacă are.</span></p>';
    $('tnQBody').innerHTML = body;
    fitEq();
    var a = $('tnQAns'), h = '';
    if (q.type === 'choice') {
      h = '<div class="tn-opts" role="group" aria-label="Variante de răspuns">';
      (q.options || []).forEach(function (o, k) {
        h += '<button type="button" class="tn-opt" data-o="' + esc(o.id) + '" aria-pressed="' + (String(S.ans[S.i]) === String(o.id)) + '"><i>' + 'ABCDEF'.charAt(k) + '</i><span>' + o.html + '</span></button>';
      });
      h += '</div>';
    } else {
      h = '<label class="tn-label" for="tnField">Răspunsul tău</label><input class="tn-input tn-input--ans" id="tnField" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Scrie răspunsul" value="' + esc(S.ans[S.i]) + '">';
    }
    a.innerHTML = h;
    $('tnPrev').hidden = S.i === 0;
    var nx = $('tnNext');
    nx.textContent = last ? 'Termină testul' : 'Următorul';
    paintPills();
    var card = document.querySelector('.tn-q');
    card.classList.remove('is-swap'); void card.offsetWidth; card.classList.add('is-swap');
    window.scrollTo({ top: 0, behavior: 'instant' });
    var f = a.querySelector('input'); if (f && !('ontouchstart' in window)) setTimeout(function () { f.focus({ preventScroll: true }); }, 60);
  }

  $('tnQAns').addEventListener('click', function (e) {
    var b = e.target.closest('.tn-opt'); if (!b) return;
    S.ans[S.i] = b.getAttribute('data-o');
    Array.prototype.forEach.call($('tnQAns').querySelectorAll('.tn-opt'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    paintPills();
  });
  $('tnQAns').addEventListener('input', function () { saveCurrent(); paintPills(); });
  $('tnQAns').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); $('tnNext').click(); } });

  $('tnPrev').addEventListener('click', function () { saveCurrent(); if (S.i > 0) { S.i--; renderQ(); } });
  $('tnNext').addEventListener('click', function () {
    saveCurrent();
    if (S.i < S.q.length - 1) { S.i++; renderQ(); return; }
    var blank = S.ans.filter(function (v) { return String(v) === ''; }).length;
    if (!blank) { finish(false); return; }
    ask({ title: 'Termini testul?', text: blank === 1 ? 'Ai un exercițiu fără răspuns.' : 'Ai ' + blank + ' exerciții fără răspuns.', yes: 'Termin testul', no: 'Mai verific', tone: 'go', owl: 'think' }).then(function (ok) { if (ok) finish(false); });
  });

  /* ---------- the dialog ---------- */
  var dlg = $('tnDlg'), dlgResolve = null;
  function ask(o) {
    $('tnDlgT').textContent = o.title;
    dlg.querySelector('p').textContent = o.text;
    $('tnDlgStay').textContent = o.no;
    var y = $('tnDlgLeave'); y.textContent = o.yes;
    y.className = 'sl-key ' + (o.tone === 'go' ? 'sl-key--go' : 'sl-key--rose');
    var ow = dlg.querySelector('.tn-dlg__owl'); if (ow && ow.__owl) ow.__owl.setMood(o.owl || 'wrong');
    dlg.hidden = false;
    requestAnimationFrame(function () { dlg.classList.add('is-in'); $('tnDlgStay').focus(); });
    return new Promise(function (res) { dlgResolve = res; });
  }
  function closeDlg(v) {
    dlg.classList.remove('is-in'); dlg.hidden = true;
    if (dlgResolve) { var r = dlgResolve; dlgResolve = null; r(v); }
  }
  $('tnDlgStay').addEventListener('click', function () { closeDlg(false); });
  $('tnDlgLeave').addEventListener('click', function () { closeDlg(true); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dlg.hidden) closeDlg(false); });

  $('tnExit').addEventListener('click', function () {
    ask({ title: 'Ieși din test?', text: 'Răspunsurile de până acum se pierd și cronometrul se oprește.', yes: 'Ies din test', no: 'Rămân', tone: 'rose', owl: 'wrong' })
      .then(function (ok) { if (ok) { clearInterval(S.tick); S.running = false; location.href = 'index.html'; } });
  });
  window.addEventListener('beforeunload', function (e) { if (S.running) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- result ---------- */
  function countUp(el, to, ms) {
    if (reduced || !to) { el.textContent = to; return; }
    var t0 = performance.now();
    (function step(t) { var p = Math.min(1, (t - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0);
  }

  function finish(timeUp) {
    clearInterval(S.tick);
    saveCurrent();
    var seconds = Math.min(DURATION, Math.round((Date.now() - S.startedAt) / 1000));
    var r = null;
    try { r = Bank.score(S.q, S.ans); } catch (e) { r = null; }
    S.running = false;
    show(r, seconds, timeUp);
    send(r, seconds);
    try { document.dispatchEvent(new CustomEvent('tn:finish', { detail: { link: linkCode, cls: S.cls, name: S.name, contact: S.contact, answers: S.ans.slice(), seconds: seconds, result: r } })); } catch (e) { /* ignore */ }
  }

  /* points can be fractional (0.75): shown with a comma and at most two decimals */
  function pt(n) { return String(Math.round(n * 100) / 100).replace('.', ','); }

  function show(r, seconds, timeUp) {
    $('tnResName').textContent = S.name ? 'Rezultatul lui ' + S.name : 'Rezultatul tău';
    $('tnResT').textContent = timeUp ? 'Timpul a expirat' : 'Testul e gata!';
    $('tnTime').textContent = fmt(seconds);
    var topics = $('tnTopics'), recs = $('tnRecs');
    if (!r) {
      $('tnGrade').textContent = '-';
      $('tnPoints').textContent = 'în curând';
      $('tnLevel').textContent = '-';
      $('tnLevelSub').textContent = 'în curând';
      $('tnResSum').textContent = 'Corectarea exercițiilor se leagă în pasul următor.';
      topics.innerHTML = '<li class="tn-empty">Aici apare cum ți-a mers la fiecare temă.</li>';
      recs.innerHTML = '<li class="tn-empty">Aici apar recomandările, pe baza răspunsurilor.</li>';
    } else {
      countUp($('tnGrade'), r.grade, 800);
      $('tnPoints').textContent = pt(r.points) + ' din ' + pt(r.max) + ' puncte';
      $('tnLevel').textContent = r.level;
      $('tnLevelSub').textContent = r.levelSub || '';
      $('tnResSum').textContent = r.grade >= 8 ? 'Foarte bine! Ai o bază solidă.' : r.grade >= 5 ? 'Ai o bază bună și lucruri de fixat.' : 'Am aflat de unde începem. E un început bun.';
      topics.innerHTML = r.topics.map(function (t) {
        var pc = t.max ? Math.round(100 * t.got / t.max) : 0;
        return '<li><div class="tn-topic__t"><b>' + esc(t.name) + '</b><span>' + pt(t.got) + ' din ' + pt(t.max) + '</span></div><div class="tn-bar"><i style="width:' + pc + '%"></i></div></li>';
      }).join('');
      recs.innerHTML = r.recs.map(function (x, n) {
        return '<li><span class="tn-rec__n">' + (n + 1) + '</span><div><b>' + esc(x.title) + '</b><span>' + esc(x.text) + '</span></div></li>';
      }).join('');
      var ow = $('tnResOwl'); if (ow && ow.__owl) ow.__owl.setMood(r.grade >= 5 ? 'happy' : 'idle');
    }
    go('result');
  }

  /* ---------- sending the result to the team (level_test_submit) ----------
     Only a scored result is sent. Without a bank (placeholders) nothing is sent, and the sample test of ?macheta sends only with ?trimite too. */
  function send(r, seconds) {
    var box = $('tnSent'); if (!box) return;
    if (!r || (DEMO && !params.has('trimite'))) { box.hidden = true; return; }
    var payload = { cls: S.cls, name: S.name, contact: S.contact, grade: r.grade, points: Math.round(r.points * 100) / 100, max: r.max, level: r.level, levelSub: r.levelSub || '',
      seconds: seconds, topics: r.topics || [], recs: r.recs || [], answers: S.ans.map(function (a) { return String(a == null ? '' : a).slice(0, 80); }) };
    function say(cls, html) { box.hidden = false; box.className = 'tn-sent ' + cls; box.innerHTML = html; }
    function attempt() {
      say('', '<span>Se trimite rezultatul...</span>');
      getClient(8000).then(function (c) {
        if (!c) throw new Error('offline');
        return c.rpc('level_test_submit', { p_code: linkCode || null, p: payload });
      }).then(function (res) {
        if (res && res.error) throw res.error;
        say('is-ok', '<b>Rezultatul a fost trimis.</b> <span>Echipa Teorema îl are acum.</span>');
      }).catch(function (e) {
        var m = String((e && e.message) || '');
        var why = /bad-phone/.test(m) ? 'Telefonul părintelui nu e valid.' : /bad-name/.test(m) ? 'Numele nu e valid.' : /link-used/.test(m) ? 'Linkul a fost deja folosit de prea multe ori.' : /bad-link/.test(m) ? 'Linkul nu mai e valid.' : /busy/.test(m) ? 'Sunt prea multe teste acum.' : 'Nu am putut trimite rezultatul.';
        var retry = /link-used|bad-link/.test(m) ? '' : ' <button type="button" class="sl-key" id="tnSendAgain">Încearcă din nou</button>';
        say('is-bad', '<b>' + why + '</b> <span>Salvează rezultatul cu butonul de mai jos și trimite-l managerului.</span>' + retry);
        var b = $('tnSendAgain'); if (b) b.addEventListener('click', attempt);
      });
    }
    attempt();
  }

  $('tnPrint').addEventListener('click', function () { window.print(); });
  $('tnAgain').addEventListener('click', function () { location.href = 'test-nivel.html' + (linkCode ? '?l=' + linkCode : (S.cls ? '?clasa=' + S.cls : '')); });

  if (!linkCode) validate();
  go(linkCode ? 'who' : 'intro');
})();
