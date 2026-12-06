/* ============================================================
   Profilul public al unui profesor sau elev (utilizator.html?u=<id>), deschis din clasament.
   Datele vin de la funcția public_profile (migrarea 20261207100000): poza, coperta, descrierea, nivelul, seria, locul,
   realizările. Pagina arată cardurile profilului tău, dar pentru altcineva, fără nicio unealtă de editare.
   "Urmărește" e doar design deocamdată: nu există încă relații de urmărire.
   ============================================================ */
(function () {
  'use strict';

  var content = document.getElementById('profileContent');
  var skeleton = document.getElementById('profileSkeleton');
  var esc = function (s) { return BM.esc ? BM.esc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ico = function (name, px) { return '<img class="pf-key__ico" src="assets/images/' + name + '.svg" alt="" width="' + px + '" height="' + px + '" decoding="async">'; };

  function whenAuth() {
    return new Promise(function (resolve) {
      if (window._bmAuthReady) return resolve(window.BMAuth);
      document.addEventListener('bmauth:ready', function () { resolve(window.BMAuth); }, { once: true });
    });
  }

  function show(html) {
    if (skeleton) skeleton.style.display = 'none';
    content.innerHTML = html;
    content.style.display = '';
  }

  /* înapoi acolo de unde ai venit (clasamentul e pe mai multe pagini); fără istoric, la Exerciții */
  function backKey() {
    return '<a class="pf-key up-back" id="upBack" href="capitole.html"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Înapoi</a>';
  }
  function bindBack() {
    var b = document.getElementById('upBack');
    if (!b) return;
    b.addEventListener('click', function (e) {
      var sameSite = document.referrer && document.referrer.indexOf(location.origin) === 0;
      if (sameSite && history.length > 1) { e.preventDefault(); history.back(); }
    });
  }

  function message(title, text, mood) {
    show('<div class="up-wrap">' + backKey() +
      '<section class="pf-card up-empty"><span class="up-empty__owl" data-owl="' + (mood || 'idle') + '"></span><h2 class="pf-h">' + esc(title) + '</h2><p>' + esc(text) + '</p></section></div>');
    bindBack();
  }

  function since(iso) {
    try { return iso ? new Date(iso).toLocaleDateString('ro-RO', { month: 'long', year: 'numeric' }) : ''; } catch (e) { return ''; }
  }

  function render(d) {
    var teacher = d.role === 'profesor';
    var nick = d.nickname ? '@' + d.nickname : '';
    var big = teacher ? (nick || d.name || 'Profesor') : (nick || 'Elev');
    var small = teacher && nick && d.name ? d.name : '';
    var avatar = d.avatar_url || BM.DEFAULT_AVATAR;
    var cover = d.cover_url;
    var roleText = teacher ? 'Profesor' : 'Elev';
    var tick = teacher ? '<img class="pf-tick" src="assets/images/gamification/bifa.svg" alt="" width="22" height="22" decoding="async">' : '';
    var bio = (d.bio || '').trim();

    document.title = big + ' | Teorema';

    var facts = [];
    if (d.country) facts.push(['Țară', esc(d.country), 'profile/tara']);
    if (teacher && d.social_url) {
      var disp = String(d.social_url).replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '');
      facts.push(['Link', '<a href="' + esc(d.social_url) + '" target="_blank" rel="noopener noreferrer">' + esc(disp) + '</a>', 'profile/link']);
    }
    if (teacher) {
      var n = Number(d.rating_count) || 0;
      facts.push(['Rating', n ? Number(d.rating_avg).toFixed(1).replace('.', ',') + ' din 5, ' + n + ' recenzi' + (n === 1 ? 'e' : 'i') : 'Fără recenzii încă', 'profile/rating']);
    }
    if (d.member_since) facts.push(['Membru din', esc(since(d.member_since)), 'profile/membru']);

    var about = facts.length ? '<section class="pf-card pf-about" aria-label="Detalii"><h2 class="pf-h">Detalii</h2><ul class="pf-facts">' +
      facts.map(function (f) { return '<li class="pf-fact"><img class="pf-fact__ico" src="assets/images/' + f[2] + '.svg" alt="" width="28" height="28" decoding="async"><span class="pf-fact__t"><small>' + f[0] + '</small><b>' + f[1] + '</b></span></li>'; }).join('') +
      '</ul></section>' : '';

    var card = window.BMRail && window.BMRail.publicHTML ? window.BMRail.publicHTML(d) : '';

    show('<div class="up-wrap">' + backKey() +
      '<section class="pf-plate" aria-label="Profil">' +
        '<div class="prof-cover pf-cover' + (cover ? '' : ' prof-cover--placeholder') + '"' + (cover ? ' style="background-image:url(\'' + esc(cover) + '\')"' : '') + '></div>' +
        '<div class="pf-id">' +
          '<div class="pf-avatar"><div class="prof-avatar-lg"><img src="' + esc(avatar) + '" alt="" class="prof-avatar-img" referrerpolicy="no-referrer"></div></div>' +
          '<div class="pf-id__main">' +
            '<h1 class="pf-name' + (nick ? ' pf-name--nick' : '') + '">' + esc(big) + '</h1>' +
            (small ? '<p class="pf-realname">' + esc(small) + '</p>' : '') +
            '<p class="pf-role">' + tick + roleText + '</p>' +
            '<p class="up-counts"><span><b>0</b> urmăritori</span><span><b>0</b> urmărești</span></p>' +
          '</div>' +
          '<div class="pf-id__actions"><button type="button" class="pf-key pf-key--primary up-follow" id="upFollow">' + ico('class/plus', 24) + 'Urmărește</button></div>' +
        '</div>' +
        '<p class="pf-bio' + (bio ? '' : ' pf-bio--empty') + '">' + (bio ? esc(bio) : (teacher ? 'Profesorul nu a adăugat încă o descriere.' : 'Nu a adăugat încă o descriere.')) + '</p>' +
      '</section>' +
      '<aside class="pf-railmount up-card">' + card + '</aside>' +
      about + '</div>');
    bindBack();
    var f = document.getElementById('upFollow');
    if (f) f.addEventListener('click', function () { if (BM.toast) BM.toast('Urmărirea apare în curând.', 'info', 2600); });
  }

  async function start() {
    var auth = await whenAuth();
    var id = new URLSearchParams(location.search).get('u');
    if (!auth || !auth.user) return;                       /* auth-hint trimite oricum vizitatorul fără cont pe prima pagină */
    if (!id) { location.replace('capitole.html'); return; }
    if (id === auth.user.id) { location.replace('profile.html'); return; }
    try {
      var r = await auth.supabase.rpc('public_profile', { p_user: id });
      if (r.error) throw r.error;
      if (!r.data) { message('Profilul nu e disponibil', 'Acest cont nu are un profil public sau nu mai există.', 'sleep'); return; }
      render(r.data);
    } catch (e) {
      console.error('[utilizator] public_profile failed:', (e && e.message) || e);
      message('Profilul nu se poate încărca acum', 'Încearcă din nou puțin mai târziu.', 'sleep');
    }
  }
  start();
})();
