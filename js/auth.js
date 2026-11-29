/* ============================================================
   Teorema — Authentication (Supabase)
   Manages session state and profile button across all pages.
   Auth forms live in auth.html / profile actions in profile.html
   ============================================================ */

(function () {
  'use strict';

  const SUPABASE_URL  = 'https://tfflpivehrrzmklvcyhe.supabase.co';
  const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRmZmxwaXZlaHJyem1rbHZjeWhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyNDUzNDMsImV4cCI6MjA5NzgyMTM0M30.-gGiOdro6z5vHC23bbKNdHppH1tf2x82GshFIGVCb6w';

  let sb             = null;
  let currentUser    = null;
  let currentSession = null;
  let _syncDone      = false;
  let _userRole      = null;
  let _userStatus    = null;
  let _userPlan      = null;
  /* Numele real ("Nume Prenume"), pus de persoana o singura data in wizard si schimbat apoi doar de administrator
     (user_profiles.real_name). _realNameKnown: true = baza are coloana (real_name poate fi null = inca nespus),
     false = migrarea nu e rulata (nu cerem numele), null = inca nu stim. */
  let _realName      = null;
  let _realNameKnown = null;

  /* ============================================================
     INIT
     ============================================================ */
  async function init() {
    if (!window.supabase) return;
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON);

    sb.auth.onAuthStateChange(async (event, session) => {
      console.log('[BMAuth] onAuthStateChange:', event, !!session?.user);
      const incomingUser = session?.user ?? null;
      const userChanged  = incomingUser?.id !== currentUser?.id;
      currentUser    = incomingUser;
      currentSession = session ?? null;
      _updateProfileBtn();
      if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && currentUser) {
        if (userChanged && _syncDone) {
          /* Alt user s-a logat fără SIGNED_OUT — curățăm datele celui vechi */
          _syncDone = false;
          BM.Storage.clearAll();
        }
        if (!_syncDone) {
          _syncDone = true;
          await _syncUserProfile();
          await _syncTokens();
          await _syncProgress();
          await _syncTrainingStats();
          /* Seria unui profesor, manager sau admin crește doar intrând pe site (o dată pe zi); elevul trebuie să termine o lecție în Învață
             (js/parcurs/engine.js). Se face după ce seria din cont a fost citită, ca să nu fie suprascrisă. */
          if (_userRole && _userRole !== 'elev') { try { BM.Storage.updateStreak(); } catch (e) { /* ignore */ } }
          document.dispatchEvent(new CustomEvent('bmauth:synced', { detail: { user: currentUser } }));
        }
      }
      if (event === 'SIGNED_OUT') {
        _syncDone = false;
        _userRole   = null;
        _userStatus = null;
        _userPlan   = null;
        _realName   = null;
        _realNameKnown = null;
        localStorage.setItem(BM.TOKEN_KEY, '0');
        localStorage.removeItem('bm_solved');
        localStorage.removeItem('bm_streak');
        localStorage.removeItem('bm_rail_html_v1');
        ['bm_nickname', 'bm_grade', 'bm_grade_view', 'bm_pp_pct', 'bm_nav_pill_user', 'bm_nav_counts_v1', 'bm_mistakes', 'bm_cache_uid'].forEach(k => localStorage.removeItem(k));
        localStorage.removeItem('bm_favorites');
        localStorage.removeItem('bm_history');
        localStorage.removeItem('bac-history');
        localStorage.removeItem(BM.Training?.TOTAL_XP_KEY    || 'bm_training_total_xp');
        localStorage.removeItem(BM.Training?.BEST_STREAK_KEY || 'bm_training_best_streak_persist');
        BM.refreshTokenWidgets();
        BM.Training?.refreshWidgets();
      }
    });

    const { data: { session } } = await sb.auth.getSession();
    console.log('[BMAuth] getSession:', !!session?.user);
    currentUser    = session?.user ?? null;
    currentSession = session       ?? null;
    _updateProfileBtn();

    /* Semnalem că auth-ul e gata — pagina poate randa imediat */
    window._bmAuthReady = true;
    document.dispatchEvent(new CustomEvent('bmauth:ready', { detail: { user: currentUser } }));

    /* Override BM.consumeToken — PATCH direct în DB */
    BM.consumeToken = function () {
      const n = BM.getTokens();
      if (n <= 0) return false;
      const newCount = n - 1;
      localStorage.setItem(BM.TOKEN_KEY, String(newCount));
      BM.refreshTokenWidgets();
      if (currentUser) {
        _dbFetch(`exam_tokens?user_id=eq.${currentUser.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ count: newCount }),
          headers: { 'Prefer': 'return=minimal' }
        }).catch(() => {});
      }
      return true;
    };

    /* Override BM.Training.addXp/reportBestStreak. XP-ul îl acordă SERVERUL (funcția award_xp, cu plafoane; browserul nu mai poate scrie
       în training_stats). Aici se pune doar o valoare locală imediată, apoi se aliniază la totalul întors de server (dacă serverul a refuzat,
       de exemplu din cauza plafonului, totalul local revine la cel real). `source` e 'lectie' (cu `ref` = lecția, plătește o singură dată)
       sau 'antrenament'. */
    if (BM.Training) {
      BM.Training.setTotalXp = function (n) {
        n = Math.max(0, Number(n) || 0);
        localStorage.setItem(BM.Training.TOTAL_XP_KEY, String(n));
        BM.Training.refreshWidgets();
        return n;
      };

      BM.Training.addXp = function (amount, source, ref) {
        /* doar elevii confirmați primesc XP (vezi BM.Training.xpAllowed în training-stats.js) */
        if (currentUser && _userRole !== 'elev') return BM.Training.getTotalXp();
        amount = Math.max(0, Math.floor(Number(amount) || 0));
        const n = Math.max(0, BM.Training.getTotalXp() + amount);
        localStorage.setItem(BM.Training.TOTAL_XP_KEY, String(n));
        BM.Training.refreshWidgets();
        if (currentUser && amount > 0 && sb) {
          Promise.resolve(sb.rpc('award_xp', { p_amount: amount, p_source: source || 'antrenament', p_ref: ref || null }))
            .then(function (r) {
              const d = r && r.data;
              if (d && typeof d.total === 'number') BM.Training.setTotalXp(d.total);
            })
            .catch(function () {});
        }
        return n;
      };

      BM.Training.reportBestStreak = function (streakValue) {
        const current = BM.Training.getBestStreak();
        if (!(streakValue > current)) return current;
        localStorage.setItem(BM.Training.BEST_STREAK_KEY, String(streakValue));
        BM.Training.refreshWidgets();
        if (currentUser && sb) {
          Promise.resolve(sb.rpc('report_best_streak', { p_value: Math.floor(streakValue) })).catch(function () {});
        }
        return streakValue;
      };
    }

    /* Override BM.Storage.toggleSolved — upsert/delete direct în DB */
    const _origToggleSolved = BM.Storage.toggleSolved;
    BM.Storage.toggleSolved = function (id) {
      const nowSolved = _origToggleSolved(id);
      if (currentUser) {
        if (nowSolved) {
          const ts = BM.Storage.getSolved()[id] || Date.now();
          _dbFetch('user_solved', {
            method: 'POST',
            body: JSON.stringify({ user_id: currentUser.id, exercise_id: id, solved_at: ts }),
            headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }
          }).catch(() => {});
        } else {
          _dbFetch(`user_solved?user_id=eq.${currentUser.id}&exercise_id=eq.${id}`, {
            method: 'DELETE'
          }).catch(() => {});
        }
      }
      return nowSolved;
    };

    /* Override BM.Storage.updateStreak: seria se crește pe server (funcția bump_streak, o singură dată pe zi, după ziua din Chișinău);
       valoarea locală se aliniază la ce întoarce serverul. */
    const _origUpdateStreak = BM.Storage.updateStreak;
    BM.Storage.updateStreak = function () {
      const bumped = _origUpdateStreak();
      if (bumped && currentUser && sb) {
        Promise.resolve(sb.rpc('bump_streak')).then(function (r) {
          const d = r && r.data;
          if (d && typeof d.count === 'number') {
            try { localStorage.setItem('bm_streak', JSON.stringify({ count: d.count, lastDate: d.last_date })); } catch (e) {}
            document.dispatchEvent(new CustomEvent('bmauth:streak-updated'));
          }
        }).catch(function () {});
      }
      return bumped;
    };

    /* Override BM.Storage.toggleFavorite — upsert/delete direct în DB */
    const _origToggleFav = BM.Storage.toggleFavorite;
    BM.Storage.toggleFavorite = function (id) {
      const nowFav = _origToggleFav(id);
      if (currentUser) {
        if (nowFav) {
          _dbFetch('user_favorites', {
            method: 'POST',
            body: JSON.stringify({ user_id: currentUser.id, exercise_id: id, added_at: Date.now() }),
            headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }
          }).catch(() => {});
        } else {
          _dbFetch(`user_favorites?user_id=eq.${currentUser.id}&exercise_id=eq.${id}`, {
            method: 'DELETE'
          }).catch(() => {});
        }
      }
      return nowFav;
    };

    /* Greșelile mele: upsert/delete direct în DB (tabelul poate lipsi: ignorăm erorile) */
    const _origAddMistake = BM.Storage.addMistake;
    BM.Storage.addMistake = function (id) {
      _origAddMistake(id);
      if (currentUser) {
        const m = BM.Storage.getMistakes()[id] || { n: 1, ts: Date.now() };
        _dbFetch('user_mistakes', {
          method: 'POST',
          body: JSON.stringify({ user_id: currentUser.id, exercise_id: id, wrong_count: m.n, last_at: m.ts }),
          headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }
        }).catch(() => {});
      }
    };
    const _origRemoveMistake = BM.Storage.removeMistake;
    BM.Storage.removeMistake = function (id) {
      const had = _origRemoveMistake(id);
      if (had && currentUser) {
        _dbFetch(`user_mistakes?user_id=eq.${currentUser.id}&exercise_id=eq.${id}`, { method: 'DELETE' }).catch(() => {});
      }
      return had;
    };

    /* Override BM.Storage.addToHistory — upsert direct în DB */
    const _origAddToHistory = BM.Storage.addToHistory;
    BM.Storage.addToHistory = function (exerciseId) {
      _origAddToHistory(exerciseId);
      if (currentUser) {
        _dbFetch('user_history', {
          method: 'POST',
          body: JSON.stringify({ user_id: currentUser.id, exercise_id: exerciseId, ts: Date.now() }),
          headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }
        }).catch(() => {});
      }
    };

  }

  /* ============================================================
     TOKEN SYNC
     ============================================================ */
  async function _dbFetch(path, options = {}) {
    const token = currentSession?.access_token || '';
    const res = await fetch(SUPABASE_URL + '/rest/v1/' + path, {
      ...options,
      headers: {
        'apikey': SUPABASE_ANON,
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(options.headers || {})
      }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  async function _syncTokens() {
    if (!sb || !currentUser) return;

    /* Arată imediat 3 tokenuri dacă sunt la 0 (după logout) */
    if (BM.getTokens() <= 0) {
      localStorage.setItem(BM.TOKEN_KEY, '3');
      BM.refreshTokenWidgets();
    }

    try {
      const rows = await _dbFetch(
        `exam_tokens?select=count&user_id=eq.${currentUser.id}`
      );
      if (rows && rows.length > 0) {
        localStorage.setItem(BM.TOKEN_KEY, String(rows[0].count));
        BM.refreshTokenWidgets();
        return;
      }
      /* Niciun rând — utilizator nou, inserăm 3 tokenuri (upsert pt siguranță) */
      await _dbFetch('exam_tokens', {
        method: 'POST',
        body: JSON.stringify({ user_id: currentUser.id, count: 3 }),
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }
      });
      localStorage.setItem(BM.TOKEN_KEY, '3');
      BM.refreshTokenWidgets();
    } catch (e) {
      console.error('[BMAuth] syncTokens error:', e.message);
      /* Păstrăm optimistic 3 setat mai sus */
    }
  }

  /* ============================================================
     TRAINING STATS SYNC — lifetime XP + best streak (Antrenament)
     ============================================================ */
  async function _syncTrainingStats() {
    if (!sb || !currentUser || !BM.Training) return;
    try {
      const rows = await _dbFetch(
        `training_stats?select=total_xp,best_streak&user_id=eq.${currentUser.id}`
      );
      if (rows && rows.length > 0) {
        localStorage.setItem(BM.Training.TOTAL_XP_KEY, String(rows[0].total_xp || 0));
        localStorage.setItem(BM.Training.BEST_STREAK_KEY, String(rows[0].best_streak || 0));
        BM.Training.refreshWidgets();
        return;
      }
      /* Niciun rând: utilizator nou. Rândul îl creează serverul la prima acordare de XP. */
      localStorage.setItem(BM.Training.TOTAL_XP_KEY, '0');
      localStorage.setItem(BM.Training.BEST_STREAK_KEY, '0');
      BM.Training.refreshWidgets();
    } catch (e) {
      console.error('[BMAuth] syncTrainingStats error:', e.message);
    }
  }

  /* ============================================================
     USER PROFILE SYNC — role + status
     ============================================================ */
  async function _syncUserProfile() {
    if (!currentUser) return;
    const uid = currentUser.id;
    try {
      // Fetched separately from role/status (below) and never allowed to
      // throw: the `plan` column ships in its own migration, and a role/
      // status query that's worked for every page on this site must keep
      // working even mid-rollout, before that migration has run.
      let rows;
      try {
        rows = await _dbFetch(`user_profiles?user_id=eq.${uid}&select=role,status,plan,real_name`);
      } catch {
        try {
          rows = await _dbFetch(`user_profiles?user_id=eq.${uid}&select=role,status,plan`);
        } catch {
          rows = await _dbFetch(`user_profiles?user_id=eq.${uid}&select=role,status`);
        }
      }
      if (Array.isArray(rows) && rows.length > 0) {
        _userRole   = rows[0].role;
        _userStatus = rows[0].status;
        _userPlan   = rows[0].plan || 'free';
        _realNameKnown = Object.prototype.hasOwnProperty.call(rows[0], 'real_name');
        _realName = (_realNameKnown && rows[0].real_name) || null;
        try {
          if (_realName) localStorage.setItem('bm_real_name_' + uid, _realName);
          else localStorage.removeItem('bm_real_name_' + uid);
        } catch (e) { /* ignore */ }
        /* Keeps display_name/avatar_url (used by the Capitole leaderboard
           — see get_xp_leaderboard, which reads them instead of touching
           auth.users) reasonably fresh, e.g. after the user changes their
           name or profile picture. A security-definer RPC, not a raw PATCH
           on user_profiles: that table has never had a self-service UPDATE
           policy (only SELECT/INSERT), so a client PATCH here silently 403s
           under RLS every time — see 20260921090000_user_profiles_self_
           identity_sync.sql for how that was found and why a blanket
           self-UPDATE policy isn't the fix (role/status/plan live on the
           same row). Still fire-and-forget like the XP/streak writes
           elsewhere in this file: staleness for the rest of one session is
           cosmetic, not worth blocking sync on or retrying.

           .then(null, ...), not .catch(...): the PostgrestFilterBuilder
           .rpc() returns here is thenable (works with await, as
           useLeaderboard.ts's own sb.rpc() call does) but doesn't
           implement a .catch() method of its own — calling it threw
           "sb.rpc(...).catch is not a function" synchronously, INSIDE
           this function's try block, which skipped straight to the catch
           below and, with it, the bmauth:profile dispatch a few lines
           down. That's a worse bug than the one this RPC call was meant
           to fix in the first place: instead of a stale role, no
           listener waiting on bmauth:profile (profile.html's own re-
           render once role/status arrive) ever fired at all. */
        sb.rpc('sync_own_profile_identity', {
          p_display_name: _displayName(),
          p_avatar_url:   _avatarUrl()
        }).then(null, () => {});
      } else {
        /* Utilizator fără profil — creăm unul bazat pe user_metadata */
        const wanted = currentUser.user_metadata?.role;
        const role   = wanted === 'profesor' || wanted === 'manager' ? wanted : 'elev';
        const status = role === 'elev' ? 'active' : 'pending';       // a teacher and a manager wait for the admin
        await _dbFetch('user_profiles', {
          method:  'POST',
          body:    JSON.stringify({
            user_id: uid, role, status,
            display_name: _displayName(),
            avatar_url: _avatarUrl()
          }),
          headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }
        });
        _userRole   = role;
        _userStatus = status;
        _userPlan   = 'free'; // matches the column's DB default
      }
      document.dispatchEvent(new CustomEvent('bmauth:profile', {
        detail: { role: _userRole, status: _userStatus, plan: _userPlan }
      }));
      // a student who has not picked a nickname and a class yet gets the wizard (js/onboarding.js decides, on calm pages only)
      let onbDone = false;
      try { onbDone = localStorage.getItem('bm_onb_' + currentUser.id) === '1'; } catch (e) {}
      /* numele real e obligatoriu pentru toti, mai putin administratorul: cine nu l-a spus inca primeste wizardul (js/onboarding.js hotaraste pasii) */
      const needName = !_realName && _realNameKnown !== false && _userRole !== 'admin';
      if (((_userRole === 'elev' || _userRole === 'profesor') && !onbDone) || needName) {
        if (window.BMOnboarding) window.BMOnboarding.maybe();
        else if (!document.querySelector('script[src*="js/onboarding.js"]')) {
          const ob = document.createElement('script');
          ob.src = 'js/onboarding.js';
          document.body.appendChild(ob);
        }
      }
      // The admin's home is the console: the default landing pages send an
      // admin there, unless they chose "Vezi site-ul" in this tab.
      if (_userRole === 'admin') {
        const page = (location.pathname.split('/').pop() || 'index.html');
        let browsing = false;
        try { browsing = sessionStorage.getItem('bm_admin_browse') === '1'; } catch (e) {}
        if (!browsing && (page === 'capitole.html' || page === 'parcurs.html' || page === 'index.html' || page === '')) {
          location.replace('admin.html');
          return;
        }
      }
      // a manager works in the console only: every page of the site sends him there (the sign-in page too, it is the way in)
      if (_userRole === 'manager') {
        const here = (location.pathname.split('/').pop() || 'index.html');
        if (here !== 'admin.html' && here !== 'auth.html') { location.replace('admin.html'); return; }
      }
      BM.refreshTokenWidgets();
    } catch (e) {
      console.error('[BMAuth] syncUserProfile error:', e.message);
    }
  }

  /* ============================================================
     PROGRESS SYNC — DB este sursa de adevăr, suprascrie localul.
     Datele de guest (nelogat) nu se combină cu contul.
     ============================================================ */
  async function _syncProgress() {
    if (!currentUser) return;
    const uid = currentUser.id;
    try {
      /* ---- Exerciții rezolvate ---- */
      const dbSolved = await _dbFetch(
        `user_solved?select=exercise_id,solved_at&user_id=eq.${uid}`
      );
      if (Array.isArray(dbSolved)) {
        const dbMap = Object.fromEntries(dbSolved.map(r => [r.exercise_id, r.solved_at]));
        try { localStorage.setItem('bm_solved', JSON.stringify(dbMap)); } catch {}
      }

      /* ---- Streak ---- */
      const streakRows = await _dbFetch(
        `user_streak?select=count,last_date&user_id=eq.${uid}`
      );
      const dbStreak = Array.isArray(streakRows) ? streakRows[0] || null : null;
      if (dbStreak) {
        // dbStreak.last_date is already "YYYY-MM-DD" (a Postgres `date`
        // column, echoed verbatim by PostgREST) — the exact format
        // _isoDate() writes. Do NOT round-trip it through `new Date(...)`:
        // a date-only string parses as UTC midnight, so reformatting it
        // back with a local-time formatter shifts the date by a day for
        // any user west of UTC.
        try { localStorage.setItem('bm_streak', JSON.stringify({ count: dbStreak.count, lastDate: dbStreak.last_date })); } catch {}
      } else {
        try { localStorage.setItem('bm_streak', JSON.stringify({ count: 0, lastDate: null })); } catch {}
        /* Utilizator nou: rândul îl creează serverul la prima creștere a seriei. */
      }

      /* ---- Favorite ---- */
      const dbFavs = await _dbFetch(
        `user_favorites?select=exercise_id&user_id=eq.${uid}&order=added_at.desc`
      );
      if (Array.isArray(dbFavs)) {
        try { localStorage.setItem('bm_favorites', JSON.stringify(dbFavs.map(r => r.exercise_id))); } catch {}
      }

      /* ---- Istoric exerciții ---- */
      const dbHist = await _dbFetch(
        `user_history?select=exercise_id,ts&user_id=eq.${uid}&order=ts.desc&limit=200`
      );
      if (Array.isArray(dbHist)) {
        try { localStorage.setItem('bm_history', JSON.stringify(dbHist.map(r => ({ id: r.exercise_id, ts: r.ts })))); } catch {}
      }

      /* ---- Greșelile mele (tabel opțional) ---- */
      const dbMis = await _dbFetch(
        `user_mistakes?select=exercise_id,wrong_count,last_at&user_id=eq.${uid}&order=last_at.desc&limit=500`
      ).catch(() => null);
      if (Array.isArray(dbMis)) {
        const mm = {};
        dbMis.forEach(r => { mm[r.exercise_id] = { n: r.wrong_count, ts: r.last_at }; });
        try { localStorage.setItem('bm_mistakes', JSON.stringify(mm)); } catch {}
      }

      /* ---- Simulări BAC ---- */
      const dbSims = await _dbFetch(
        `bac_simulations?select=ts,grade,earned,max_pts,duration_sec,breakdown&user_id=eq.${uid}&order=ts.desc&limit=20`
      );
      if (Array.isArray(dbSims)) {
        const sims = dbSims.map(r => ({
          ts:          r.ts,
          grade:       r.grade,
          earned:      r.earned,
          maxPts:      r.max_pts,
          durationSec: r.duration_sec,
          breakdown:   r.breakdown
        }));
        try { localStorage.setItem('bac-history', JSON.stringify(sims)); } catch {}
      }

    } catch (e) {
      console.error('[BMAuth] syncProgress exception:', e.message);
    }
  }

  /* ============================================================
     HELPERS
     ============================================================ */
  function _displayName() {
    if (!currentUser) return '';
    /* numele real din baza are intaietate (nu cel din contul Google); pana vine din baza, cel tinut minte pentru acest cont */
    if (_realName) return _realName;
    try {
      const cached = localStorage.getItem('bm_real_name_' + currentUser.id);
      if (cached) return cached;
    } catch (e) { /* ignore */ }
    return currentUser.user_metadata?.full_name
        || currentUser.user_metadata?.name
        || currentUser.email?.split('@')[0]
        || 'Utilizator';
  }

  function _avatarUrl() {
    if (!currentUser) return null;
    return currentUser.user_metadata?.custom_avatar_url
        || currentUser.user_metadata?.avatar_url
        || null;
  }

  function _initials() {
    const parts = _displayName().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return (_displayName().slice(0, 2).toUpperCase()) || '?';
  }

  /* ============================================================
     PROFILE BUTTON — redirect to pages
     ============================================================ */
  function _updateProfileBtn() {
    const btn = document.getElementById('navProfileBtn');
    if (!btn) return;
    // A visitor who looks signed in (token present) but whose session is not confirmed yet keeps the profile button as it is
    // (js/transitions.js puts the last seen one in): painting the "Conectare" button for a moment would shift the whole navbar.
    // bmauth:ready (below) repaints it once the real answer is known.
    if (!currentUser && document.documentElement.classList.contains('bm-auth-pending')) return;

    if (currentUser) {
      const av   = _avatarUrl();
      const name = _displayName();
      btn.classList.remove('nav-profile-btn--cta');
      btn.classList.add('nav-profile-btn--pill');
      btn.innerHTML = `<img src="${BM.esc(av || BM.DEFAULT_AVATAR)}" alt="${BM.esc(name)}" class="nav-profile-avatar"><span class="nav-profile-name">${BM.esc(name)}</span>`;
      btn.title   = name;
      btn.onclick = () => { window.location.href = 'profile.html'; };
    } else {
      btn.classList.remove('nav-profile-btn--pill');
      btn.classList.add('nav-profile-btn--cta');
      btn.innerHTML = `<span class="nav-profile-cta__full">Conectare / Înregistrare</span><span class="nav-profile-cta__short">Conectare</span>`;
      btn.title   = 'Conectează-te';
      btn.onclick = () => {
        const here = window.location.pathname.replace(/^\//, '') + window.location.search;
        window.location.href = 'auth.html?from=' + encodeURIComponent(here || 'capitole.html');
      };
    }
  }

  // navProfileBtn lives inside the async-injected nav (see js/nav-loader.js).
  // The DOMContentLoaded-time _updateProfileBtn() call above normally runs
  // after nav injection anyway (it waits on a Supabase round-trip, slower
  // than a same-origin partial fetch) but this re-syncs in case that race
  // ever goes the other way.
  BM.onNavReady(_updateProfileBtn);
  document.addEventListener('bmauth:ready', _updateProfileBtn);   // after auth-hint.js's own listener has cleared bm-auth-pending

  /* ============================================================
     PUBLIC API
     ============================================================ */
  window.BMAuth = {
    init,
    get user()      { return currentUser; },
    get supabase()  { return sb; },
    get role()      { return _userRole; },
    get status()    { return _userStatus; },
    get plan()      { return _userPlan; },
    displayName:    () => _displayName(),
    get realName()  { return _realName; },
    get realNameKnown() { return _realNameKnown; },
    /* chemata de wizard dupa ce serverul a salvat numele real */
    setRealName(n) {
      if (!n || !currentUser) return;
      _realName = n; _realNameKnown = true;
      try { localStorage.setItem('bm_real_name_' + currentUser.id, n); } catch (e) { /* ignore */ }
      document.dispatchEvent(new CustomEvent('bmauth:profile', { detail: { role: _userRole, status: _userStatus, plan: _userPlan, realName: n } }));
    },
    avatarUrl:      () => _avatarUrl(),
    initials:       () => _initials(),
    saveBacSimulation: (entry) => {
      if (!currentUser) return;
      _dbFetch('bac_simulations', {
        method: 'POST',
        body: JSON.stringify({
          user_id:      currentUser.id,
          ts:           entry.ts,
          grade:        entry.grade,
          earned:       entry.earned,
          max_pts:      entry.maxPts,
          duration_sec: entry.durationSec,
          breakdown:    entry.breakdown
        }),
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }
      }).catch(() => {});
    },
    // Deletes every bac_simulations row for this user. Returns a promise so
    // the caller can await it before reloading — _syncProgress() (above)
    // treats the DB as the source of truth and repopulates localStorage's
    // 'bac-history' from it on every load, so clearing only the local copy
    // without this made "Șterge tot istoricul" look like it did nothing.
    clearBacHistory: () => {
      if (!currentUser) return Promise.resolve();
      return _dbFetch(`bac_simulations?user_id=eq.${currentUser.id}`, {
        method: 'DELETE'
      });
    }
  };

  /* Seria zilnică nu mai crește la intrarea pe pagină: crește doar când se termină o lecție din Învață
     (js/parcurs/engine.js). Widgetul din navbar se repictează la bmauth:synced. */

  document.addEventListener('DOMContentLoaded', init);
})();
