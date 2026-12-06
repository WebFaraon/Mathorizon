/* ============================================================
   Panoul de profil din stânga, la fel de permanent ca navbarul.
   Se desenează pe toate paginile publice cu navbar (body[data-rail]) și rămâne în același loc la schimbarea taburilor,
   inclusiv în profil, într-o clasă sau într-o simulare. Pe ecrane sub 1180 px nu are loc, deci apare doar pe paginile care
   îl pun singure într-o coloană (Exerciții și Învață: React creează <aside id="appRail"> și îl umple tot acest script).

   Date: numele, nickname-ul (doar elevii), rolul, XP-ul, seria zilnică și locul în clasament, citite din aceleași surse ca
   restul site-ului (BMAuth, BM.Training, BM.Storage, get_xp_leaderboard).
   ============================================================ */
(function () {
  'use strict';
  if (window.BMRail) return;

  var MIN = 1180;
  var ROLE = { elev: 'Elev', profesor: 'Profesor', admin: 'Admin' };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var state = { rank: null, rankXp: null, nick: '', nickRole: null, mounted: false };
  var scheduled = false;
  var IC = window.RAIL_ICONS || { streak: 'assets/images/gamification/streak-mini.svg', xp: 'assets/images/gamification/xp-mini.svg', liga: 'assets/images/gamification/liga.svg', trophy: 'assets/images/gamification/leaderboard-mini.svg', medal: 'assets/images/gamification/realizari.svg', owl: 'assets/images/avatar-owl.svg' };
  var seeded = false;
  var bootAt = Date.now();
  var sig = function (str) { var h = 5381, i; for (i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return String(h); };

  function wants() { return document.body && document.body.getAttribute('data-rail') === 'mount'; }   /* doar pagina de profil: cardul nu mai sta fix in stanga */
  function hostEl() { return document.getElementById('appRail'); }
  function mountEl() { return document.getElementById('appRailMount'); }   /* coloana "Profil" de pe telefon (React, Exerciții și Învață) */

  function ensureHost() {
    /* panoul fix din stanga nu mai exista: navigarea e in panoul lateral, iar cardul de profil sta in pagina de profil */
    var h = hostEl();
    if (h) h.remove();
    return null;
  }
  function dropHost() {
    var h = hostEl();
    if (h) h.remove();
    document.documentElement.classList.remove('has-rail');
  }

  /* in simularea propriu-zisa (examen sau rezultate) panoul dispare, ca sa nu distraga */
  function examOpen() {
    var ids = ['examView', 'resultsView'];
    for (var i = 0; i < ids.length; i++) { var e = document.getElementById(ids[i]); if (e && e.style.display !== 'none' && getComputedStyle(e).display !== 'none') return true; }
    return false;
  }
  function watchExam() {
    ['examView', 'resultsView'].forEach(function (id) {
      var e = document.getElementById(id); if (!e) return;
      new MutationObserver(schedule).observe(e, { attributes: true, attributeFilter: ['style', 'class'] });
    });
  }

  /* ---- date ---- */
  function snapshot() {
    var A = window.BMAuth, u = A && A.user;
    if (!u) return null;
    var BM = window.BM || {};
    var months = '';
    try { months = u.created_at ? new Intl.DateTimeFormat('ro-RO', { month: 'long', year: 'numeric' }).format(new Date(u.created_at)) : ''; } catch (e) { /* ignore */ }
    var role = A.role || state.cachedRole || null;
    return {
      name: A.displayName ? A.displayName() : '',
      username: (u.user_metadata && (u.user_metadata.username || u.user_metadata.user_name)) || '',
      avatar: A.avatarUrl ? A.avatarUrl() : null,
      cover: (u.user_metadata && u.user_metadata.custom_cover_url) || null,
      role: role,
      since: months,
      /* not every page loads training-stats.js: the XP total is read from the same key it uses */
      xp: (BM.Training && BM.Training.getTotalXp && BM.Training.getTotalXp()) || (function () { try { return Math.max(0, parseInt(localStorage.getItem('bm_training_total_xp') || '0', 10) || 0); } catch (e) { return 0; } })(),
      streak: (BM.Storage && BM.Storage.getStreak && (BM.Storage.getStreak() || {}).count) || 0,
      perLevel: 100   /* doar pentru cazul în care curba din training-stats.js lipsește */
    };
  }

  function loadExtras() {
    var A = window.BMAuth, sb = A && A.supabase, u = A && A.user;
    if (!sb || !u || state.loading) return;
    state.loading = true; state.extrasDone = true;
    try { state.nick = localStorage.getItem('bm_nickname') || state.nick; } catch (e) { /* ignore */ }
    Promise.resolve(sb.rpc('my_student_profile')).then(function (r) {
      var d = r && r.data;
      if (d) { state.nickRole = d.role || null; state.nick = d.role === 'elev' && d.nickname ? d.nickname : ''; }
    }, function () { /* migrarea poate lipsi */ }).then(function () {
      var cached = null;
      try { cached = JSON.parse(sessionStorage.getItem('bm_rail_rank') || 'null'); } catch (e) { /* ignore */ }
      if (cached && cached.u === u.id && Date.now() - cached.t < 90000) { state.rank = cached.rank; state.rankXp = cached.xp; return; }
      return Promise.resolve(sb.rpc('get_xp_leaderboard', { p_limit: 500 })).then(function (r) {
        var rows = (r && r.data) || [], mine = null;
        rows.forEach(function (x) { if (x.user_id === u.id) mine = x; });
        state.rank = mine ? mine.rank : null; state.rankXp = mine ? mine.total_xp : null;
        try { sessionStorage.setItem('bm_rail_rank', JSON.stringify({ u: u.id, t: Date.now(), rank: state.rank, xp: state.rankXp })); } catch (e) { /* ignore */ }
      }, function () { /* in tacere */ });
    }).then(function () { state.loading = false; var s2 = snapshot(); if (s2) loadAch(s2, (state.nickRole || s2.role) === 'elev'); schedule(); }, function () { state.loading = false; });
  }

  /* ---- desen ---- */
  function skeleton() { return '<div class="rl-card rl-skel" aria-hidden="true"></div>'; }

  /* Realizări: medaliile pentru elevi si pentru profesori vin din js/achievements.js (managerii si adminii nu au) */
  function achRole(s, isStudent) {
    if (isStudent) return 'elev';
    var r = state.nickRole || s.role;
    return r === 'profesor' || r === 'admin' ? 'profesor' : null;
  }
  function achHTML(s, isStudent) {
    var B = window.BMAch, r = achRole(s, isStudent);
    if (!B || !r) return '';
    return B.section(r, state.ach && state.ach.role === r ? state.ach.st : B.local(r));
  }
  function loadAch(s, isStudent) {
    var B = window.BMAch, r = achRole(s, isStudent);
    if (!B || !r || state.achBusy) return;
    state.achBusy = true;
    B.load(r).then(function (st) { state.ach = { role: r, st: st }; B.check(r, st); }, function () { /* in tacere */ })
      .then(function () { state.achBusy = false; schedule(); });
  }

  /* nivelul vine din curba care crește (js/training-stats.js): de la un nivel la următorul trebuie tot mai mult XP */
  function levelOf(xp, per) {
    var T = window.BM && window.BM.Training;
    if (T && T.levelAt) return T.levelAt(xp);
    return { level: Math.floor(xp / per) + 1, xpIntoLevel: xp % per, xpForNextLevel: per, pct: (xp % per) / per };
  }
  /* insigna mare a nivelului: un hexagon violet cu margine plină dedesubt, ca insignele de realizări */
  var BADGE = '<svg class="rl-badge__svg" viewBox="0 0 120 134" aria-hidden="true"><polygon class="rl-badge__edge" points="60,14 110,43 110,95 60,124 10,95 10,43" stroke-linejoin="round" stroke-width="12"/><polygon class="rl-badge__face" points="60,6 110,35 110,87 60,116 10,87 10,35" stroke-linejoin="round" stroke-width="12"/><polygon class="rl-badge__ring" points="60,17 100,40 100,82 60,105 20,82 20,40" fill="none" stroke-linejoin="round" stroke-width="3"/></svg>';

  function html(s) {
    var xpShown = Math.max(s.xp, state.rankXp != null ? state.rankXp : 0);
    var L = levelOf(xpShown, s.perLevel), level = L.level, into = L.xpIntoLevel, need = L.xpForNextLevel, pct = Math.round(L.pct * 100);
    var isStudent = (state.nickRole || s.role) === 'elev';
    var big = isStudent && state.nick ? '@' + state.nick : s.name;
    var small = isStudent && state.nick ? s.name : s.username;
    var rankTxt = state.rank != null ? '#' + state.rank : (isStudent ? '—' : '—');
    var avatar = s.avatar || IC.owl;
    var cover = s.cover ? ' style="background-image:url(\'' + esc(s.cover) + '\')"' : '';
    return '<div class="rl-card">' +
      '<div class="rl-cover"' + cover + '></div>' +
      '<div class="rl-avatar" aria-hidden="true"><img src="' + esc(avatar) + '" alt="" referrerpolicy="no-referrer"></div>' +
      '<div class="rl-body">' +
        '<h3 class="rl-name" title="' + esc(big) + '">' + esc(big) + '</h3>' +
        (small && small !== big ? '<p class="rl-user">' + esc(small) + '</p>' : '') +
        '<p class="rl-meta">' + (ROLE[s.role] ? '<span class="rl-role">' + ROLE[s.role] + '</span>' : '') + (s.since ? '<span>S-a alăturat în ' + esc(s.since) + '</span>' : '') + '</p>' +
        '<div class="rl-hero">' +
          '<div class="rl-hero__top">' +
            '<div class="rl-badge" role="img" aria-label="Nivelul tău: ' + level + '">' + BADGE + '<span class="rl-badge__in"><b>' + level + '</b></span></div>' +
            '<div class="rl-hero__t"><p class="rl-hero__k">Nivelul tău</p>' +
              '<p class="rl-hero__xp"><b>' + into + '</b><span> / ' + need + ' XP</span></p>' + '</div>' +
            '<div class="rl-follow"><button type="button" data-follow="following">Urmărești <b>0</b></button><button type="button" data-follow="followers"><b>0</b> urmăritori</button></div>' +
          '</div>' +
          '<div class="rl-xp"><div class="rl-xp__track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Nivel ' + level + ': ' + pct + '%"><i class="rl-xp__fill" style="--xp:' + pct + '%"></i></div><span class="rl-xp__next" title="Următorul nivel: ' + (level + 1) + '">' + (level + 1) + '</span></div>' +
        '</div>' +
        '<h4 class="rl-h">Statistici</h4>' +
        '<div class="rl-ps">' +
          '<div class="rl-ps__card"><img src="' + IC.streak + '" alt=""><div><b>' + s.streak + '</b><span>' + (s.streak === 1 ? 'zi la rând' : 'zile la rând') + '</span></div></div>' +
          '<div class="rl-ps__card"><img src="' + IC.xp + '" alt=""><div><b>' + xpShown + '</b><span>XP total</span></div></div>' +
          '<div class="rl-ps__card rl-ps__card--soon"><span class="rl-ps__tag">ÎN CURÂND</span><img src="' + IC.liga + '" alt=""><div><b>Ligi</b><span>Liga curentă</span></div></div>' +
          '<div class="rl-ps__card"><img src="' + IC.trophy + '" alt=""><div><b>' + rankTxt + '</b><span>în clasament</span></div></div>' +
        '</div>' +
        achHTML(s, isStudent) +
        (isStudent ? '<a class="rl-btn" href="profile.html#simulari-bac"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/></svg>Simulările tale anterioare</a>' : '') +
      '</div></div>';
  }

  function render() {
    scheduled = false;
    if (!wants()) return;
    var off = examOpen();
    document.documentElement.classList.toggle('rail-off', off);
    var s = snapshot(), role = window.BMAuth && window.BMAuth.role;
    var hasUser = !!s && role !== 'manager';
    var m = mountEl();
    if (off) { var hh = hostEl(); if (hh) hh.remove(); document.documentElement.classList.remove('has-rail'); }
    var h = off ? null : ensureHost();
    /* more than one #appRail (an old cached one next to a fresh one) would stack two cards: keep the first */
    var all = document.querySelectorAll('#appRail');
    for (var i = 1; i < all.length; i++) all[i].remove();
    if (!hasUser) { if (h && !h.firstChild) h.innerHTML = skeleton(); if (m && !m.firstChild) m.innerHTML = skeleton(); return; }
    /* the first draw continues from what the cached card showed (nickname, rank), so nothing flickers when the page changes */
    if (!seeded) {
      seeded = true;
      try {
        var c = JSON.parse(localStorage.getItem('bm_rail_html_v1') || 'null');
        if (c && c.u === window.BMAuth.user.id && c.x) { state.hadCache = true; state.cachedRole = c.x.role || null; state.nick = c.x.nick || ''; state.nickRole = c.x.nickRole || null; state.rank = c.x.rank == null ? null : c.x.rank; state.rankXp = c.x.rankXp == null ? null : c.x.rankXp; }
      } catch (e) { /* ignore */ }
    }
    /* until the role is known (profile still loading) the cached card stays: the first live draw would miss the role chip and blink */
    if ((!window.BMAuth.role || !state.synced) && state.hadCache && Date.now() - bootAt < 4000) { setTimeout(schedule, 400); return; }
    var markup = html(s), mark = sig(markup);
    [h, m].forEach(function (host) {
      if (!host) return;
      if (host.getAttribute('data-sig') === mark) return;          /* the same card is already there: leave it alone */
      var keep = host.querySelector('.rl-body'), top = keep ? keep.scrollTop : 0;
      host.innerHTML = markup; host.setAttribute('data-sig', mark);
      var nb = host.querySelector('.rl-body'); if (nb && top) nb.scrollTop = top;
    });
    if (h) document.documentElement.classList.add('has-rail');
    try { localStorage.setItem('bm_rail_html_v1', JSON.stringify({ u: window.BMAuth.user.id, html: markup, sig: mark, x: { role: s.role, nick: state.nick, nickRole: state.nickRole, rank: state.rank, rankXp: state.rankXp } })); } catch (e) { /* ignore */ }
    if (!state.extrasDone) loadExtras();
  }
  function schedule() { if (scheduled) return; scheduled = true; requestAnimationFrame(render); }

  /* ---- "Urmărești" si "Urmăritori": nu exista inca relatii de urmarire, deci o fereastra cinstita, goala ---- */
  function follow(kind) {
    var T = kind === 'following' ? ['Urmărești', 'Nu urmărești pe nimeni încă.'] : ['Urmăritori', 'Nu ai niciun urmăritor încă.'];
    var d = document.createElement('div');
    d.className = 'rl-dlg'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', T[0]);
    d.innerHTML = '<div class="rl-dlg__card"><div class="rl-dlg__h"><h3>' + T[0] + '</h3><button type="button" aria-label="Închide"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="rl-dlg__b"><p>' + T[1] + '</p><span>Funcția de urmărire vine în curând.</span></div></div>';
    var close = function () { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 180); document.removeEventListener('keydown', esck); };
    var esck = function (e) { if (e.key === 'Escape') close(); };
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('button')) close(); });
    document.addEventListener('keydown', esck);
    document.body.appendChild(d);
    requestAnimationFrame(function () { d.classList.add('on'); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#appRail [data-follow], #appRailMount [data-follow]');
    if (b) follow(b.getAttribute('data-follow'));
  });

  /* ---- porniri si reimprospatari ---- */
  function boot() {
    if (!wants()) return;
    /* aproape sigur autentificat (indiciul din auth-hint): rezervam loc din prima, ca pagina sa nu sara */
    if (document.documentElement.classList.contains('bm-authed') && window.innerWidth >= MIN) { var h = ensureHost(); if (h && !h.firstChild) h.innerHTML = skeleton(); }
    watchExam();
    schedule();
  }
  ['bmauth:ready', 'bmauth:synced', 'bmauth:profile', 'bmauth:streak-updated', 'bm:onboarded', 'nav:loaded'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (ev === 'bmauth:synced') state.synced = true; if (ev === 'bm:onboarded') { try { state.nick = localStorage.getItem('bm_nickname') || ''; } catch (e) { /* ignore */ } state.nickRole = 'elev'; } schedule(); });
  });
  window.addEventListener('focus', function () { if (document.visibilityState === 'visible') { state.rank = state.rank; schedule(); } });
  window.addEventListener('storage', schedule);
  var wasWide = window.innerWidth >= MIN;
  window.addEventListener('resize', function () {
    var wide = window.innerWidth >= MIN;
    if (wide === wasWide) return;
    wasWide = wide;
    if (!wide) dropHost(); else schedule();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  /* ---- cardul altcuiva (pagina utilizator.html): aceeași carte ca a ta, dar cu datele lui; identitatea (poza, numele) stă în placa paginii ---- */
  function publicHTML(d) {
    var xp = Math.max(0, Number(d.total_xp) || 0), L = levelOf(xp, 100), level = L.level, pct = Math.round(L.pct * 100);
    var role = d.role === 'elev' ? 'elev' : 'profesor', streak = Number(d.streak) || 0;
    var st = {}, ach = d.ach || {};
    Object.keys(ach).forEach(function (k) { st[k] = Number(ach[k]) || 0; });
    st.streak = Math.max(st.streak || 0, streak);
    var rankTxt = d.rank != null ? '#' + d.rank : '—';
    return '<div class="rl-card"><div class="rl-body">' +
      '<div class="rl-hero"><div class="rl-hero__top">' +
        '<div class="rl-badge" role="img" aria-label="Nivel ' + level + '">' + BADGE + '<span class="rl-badge__in"><b>' + level + '</b></span></div>' +
        '<div class="rl-hero__t"><p class="rl-hero__k">Nivel</p><p class="rl-hero__xp"><b>' + L.xpIntoLevel + '</b><span> / ' + L.xpForNextLevel + ' XP</span></p></div>' +
      '</div>' +
      '<div class="rl-xp"><div class="rl-xp__track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Nivel ' + level + ': ' + pct + '%"><i class="rl-xp__fill" style="--xp:' + pct + '%"></i></div><span class="rl-xp__next" title="Următorul nivel: ' + (level + 1) + '">' + (level + 1) + '</span></div></div>' +
      '<h4 class="rl-h">Statistici</h4><div class="rl-ps">' +
        '<div class="rl-ps__card"><img src="' + IC.streak + '" alt=""><div><b>' + streak + '</b><span>' + (streak === 1 ? 'zi la rând' : 'zile la rând') + '</span></div></div>' +
        '<div class="rl-ps__card"><img src="' + IC.xp + '" alt=""><div><b>' + xp + '</b><span>XP total</span></div></div>' +
        '<div class="rl-ps__card rl-ps__card--soon"><span class="rl-ps__tag">ÎN CURÂND</span><img src="' + IC.liga + '" alt=""><div><b>Ligi</b><span>Liga curentă</span></div></div>' +
        '<div class="rl-ps__card"><img src="' + IC.trophy + '" alt=""><div><b>' + rankTxt + '</b><span>în clasament</span></div></div>' +
      '</div>' +
      (window.BMAch ? window.BMAch.section(role, st, { view: true }) : '') +
    '</div></div>';
  }

  window.BMRail = { refresh: schedule, publicHTML: publicHTML };
})();
