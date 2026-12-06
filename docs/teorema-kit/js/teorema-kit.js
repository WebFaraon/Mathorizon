/* ============================================================
   Teorema kit: ajutoare mici, fara dependente.
   window.TK = { theme, toast, dialog, nav, reveal, fit }
   ============================================================
   Tema: pune ACEST SCRIPT INLINE in <head>, inainte de CSS, ca sa nu palpaie la incarcare:
     <script>try{var t=localStorage.getItem('tk_theme');if(t)document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
   ============================================================ */
(function () {
  'use strict';
  var root = document.documentElement;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- tema: deschis / inchis (data-theme pe <html>, tinuta in localStorage) ---- */
  var theme = {
    get: function () { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; },
    set: function (t) {
      root.setAttribute('data-theme', t);
      try { localStorage.setItem('tk_theme', t); } catch (e) {}
      document.dispatchEvent(new CustomEvent('tk:theme', { detail: t }));
    },
    toggle: function () { theme.set(theme.get() === 'dark' ? 'light' : 'dark'); }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-tk-theme]');
    if (b) theme.toggle();
  });

  /* ---- toast: TK.toast('Salvat', 'ok' | 'err' | 'info') ---- */
  function toast(msg, kind, ms) {
    var box = document.querySelector('.tk-toasts');
    if (!box) { box = document.createElement('div'); box.className = 'tk-toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    var t = document.createElement('div');
    t.className = 'tk-toast' + (kind === 'ok' ? ' tk-toast--ok' : kind === 'err' ? ' tk-toast--err' : '');
    var i = document.createElement('i'); i.textContent = kind === 'ok' ? '✓' : kind === 'err' ? '!' : 'i';
    var s = document.createElement('span'); s.textContent = msg;       /* textContent: niciodata HTML din date */
    t.appendChild(i); t.appendChild(s); box.appendChild(t);
    setTimeout(function () { t.classList.add('is-hiding'); setTimeout(function () { t.remove(); }, 220); }, ms || 3200);
  }

  /* ---- dialog: <div class="tk-overlay" id="x">...</div>; TK.dialog.open('x'); inchide cu Esc, X sau click pe fundal ---- */
  var lastFocus = null;
  var dialog = {
    open: function (id) {
      var o = typeof id === 'string' ? document.getElementById(id) : id; if (!o) return;
      lastFocus = document.activeElement; o.classList.add('is-open'); document.body.style.overflow = 'hidden';
      var f = o.querySelector('[autofocus], input, select, textarea, .tk-key--go, .tk-key'); if (f) setTimeout(function () { f.focus(); }, 30);
    },
    close: function (id) {
      var o = typeof id === 'string' ? document.getElementById(id) : id; if (!o) return;
      o.classList.remove('is-open'); document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
  };
  document.addEventListener('click', function (e) {
    var op = e.target.closest && e.target.closest('[data-tk-open]');
    if (op) { dialog.open(op.getAttribute('data-tk-open')); return; }
    var cl = e.target.closest && e.target.closest('[data-tk-close]');
    if (cl) { dialog.close(cl.closest('.tk-overlay')); return; }
    if (e.target.classList && e.target.classList.contains('tk-overlay')) dialog.close(e.target);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var o = document.querySelector('.tk-overlay.is-open'); if (o) dialog.close(o); }
  });

  /* ---- navigarea: marcheaza tabul curent si muta indicatorul (bara de jos) ----
     <nav class="tk-nav"><span class="tk-nav__brand">..</span><a class="tk-nav__a" href="..">..</a>...<i class="tk-nav__ind"></i></nav> */
  var nav = {
    init: function (el) {
      el = el || document.querySelector('.tk-nav'); if (!el) return;
      var tabs = [].slice.call(el.querySelectorAll('.tk-nav__a'));
      el.style.setProperty('--n', tabs.length);
      var ind = el.querySelector('.tk-nav__ind');
      function set(i, animate) {
        tabs.forEach(function (t, k) { t.classList.toggle('is-on', k === i); if (k === i) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); });
        el.style.setProperty('--i', i);
        if (ind) { if (animate && !calm) ind.classList.add('go'); }
      }
      var cur = tabs.findIndex(function (t) { return t.classList.contains('is-on'); });
      set(Math.max(cur, 0), false);
      tabs.forEach(function (t, k) { t.addEventListener('click', function (e) { if (t.getAttribute('href') === '#' || t.dataset.tkDemo != null) { e.preventDefault(); set(k, true); } }); });
      return { set: set };
    }
  };

  /* ---- aparitie la derulare: <div data-reveal style="--d:.1s"> ---- */
  function reveal(scope) {
    var els = [].slice.call((scope || document).querySelectorAll('[data-reveal]:not(.is-in)'));
    if (!('IntersectionObserver' in window) || calm) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---- comutator de tip tasta-selectata (grup de chei, una singura aprinsa): <div data-tk-one> .tk-key... ---- */
  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('[data-tk-one] > .tk-key'); if (!k) return;
    k.parentNode.querySelectorAll('.tk-key.is-on').forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); });
    k.classList.add('is-on'); k.setAttribute('aria-pressed', 'true');
  });

  window.TK = { theme: theme, toast: toast, dialog: dialog, nav: nav, reveal: reveal };
  function boot() { nav.init(); reveal(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
