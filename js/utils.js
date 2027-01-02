/* ============================================================
   BACMath — Shared Utilities
   ============================================================ */

window.BM = window.BM || {};
/* the picture of everyone who has not set a profile photo: the violet Teorema owl (never the initials) */
BM.DEFAULT_AVATAR = 'assets/images/avatar-owl.svg';

/* ---- Hamburger menu ----
   Bound on 'nav:loaded' (dispatched by js/nav-loader.js), not
   DOMContentLoaded — the nav markup itself is fetched asynchronously and
   isn't in the DOM yet when DOMContentLoaded fires. */
BM.onNavReady(function () {
  const hamburger = document.getElementById('navHamburger');
  const menu      = document.getElementById('navMobileMenu');
  if (!hamburger || !menu) return;

  // Locks page scroll while the menu is open (position:fixed + negative
  // top, not just overflow:hidden — the latter still lets iOS Safari
  // rubber-band-scroll the content behind a fixed overlay) and restores
  // the exact scroll position on close.
  let lockedY = 0;

  /* Rows land one after another, top to bottom. The order is read off
     the screen (not the DOM): the sign-in key is moved to the top, the
     status chips and theme key are re-ordered by CSS, and which rows
     exist differs for guests and signed-in users. Hidden rows (no
     layout boxes) are skipped, so the sequence has no gaps. */
  function orderRows() {
    const rows = Array.from(menu.querySelectorAll(':scope > *, .nav__mobile-utility-row > *'))
      .filter(el => el.getClientRects().length);
    rows.sort((a, b) => {
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      return (ra.top - rb.top) || (ra.left - rb.left);
    });
    rows.forEach((el, i) => el.style.setProperty('--i', i));
  }

  function openMenu() {
    lockedY = window.scrollY;
    orderRows();
    menu.classList.add('open');
    hamburger.classList.add('open');
    document.body.style.position = 'fixed';
    document.body.style.top = `-${lockedY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
  }

  function closeMenu() {
    if (!menu.classList.contains('open')) return;
    menu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    window.scrollTo(0, lockedY);
  }

  hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    if (menu.classList.contains('open')) closeMenu(); else openMenu();
  });

  // Exposed so the "Exerciții favorite" / "Istoric rezolvări" buttons
  // inside the dropdown (partials/nav.html) can close the menu the same
  // way the hamburger itself does. They must call THIS, not just remove
  // the menu's 'open' class inline: an inline handler runs before the
  // click listener bound to every .nav__mobile-link below, so removing
  // the class first made that listener's closeMenu() see a menu that was
  // "already closed" and return early, leaving the hamburger stuck on its
  // X icon and the body's scroll-lock (position:fixed) never released.
  BM.closeMobileMenu = closeMenu;

  document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !menu.contains(e.target)) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  menu.querySelectorAll('.nav__mobile-link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
  // navGuestSignup isn't inside #navMobileMenu yet at this point — it's
  // only relocated there on narrow screens (see the guest-signup
  // relocation IIFE below) — so this binds by id instead of querying
  // within menu, and stays correct regardless of which parent it's
  // currently under.
  document.getElementById('navGuestSignup')?.addEventListener('click', closeMenu);
});

/* ---- Debounce ---- */
BM.debounce = function(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
};

/* ---- Shuffle ---- */
BM.shuffle = function(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ---- Format date ---- */
BM.formatDate = function(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const now = new Date();
  const diff = now - d;
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(diff / 3600000);
  const day = Math.floor(diff / 86400000);
  if (min < 1) return 'acum';
  if (min < 60) return `acum ${min}m`;
  if (hr < 24) return `acum ${hr}h`;
  if (day === 1) return 'ieri';
  if (day < 7) return `acum ${day}z`;
  return d.toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' });
};

/* ---- Difficulty label ---- */
BM.diffLabel = { usor: 'Ușor', mediu: 'Mediu', dificil: 'Greu', legendar: 'Legendar' };
BM.diffClass = { usor: 'usor', mediu: 'mediu', dificil: 'dificil', legendar: 'legendar' };

BM.diffBadge = function(difficulty) {
  return `<span class="diff-badge ${BM.diffClass[difficulty] || ''}">${BM.diffLabel[difficulty] || difficulty}</span>`;
};

/* ---- Rarity badge ----
   The exercise bank's current terminology (Comun/Rar/Epic/Legendar,
   BM.RARITY_BY_DIFF) on the same .diff-badge shape, colored by the
   .diff-badge.comun/.rar/.epic/.legendar rules. Ușor/Mediu/Greu is
   retired wherever exercises are browsed. */
BM.rarityLabel = { comun: 'Comun', rar: 'Rar', epic: 'Epic', legendar: 'Legendar' };
BM.rarityBadge = function(difficulty) {
  const rarity = (BM.RARITY_BY_DIFF && BM.RARITY_BY_DIFF[difficulty]) || 'comun';
  return `<span class="diff-badge ${rarity}">${BM.rarityLabel[rarity]}</span>`;
};

/* ---- Points badge ---- */
// Renders nothing when puncteTotal isn't set yet (most non-calcul-algebric
// exercises still don't have one assigned — see [[ai-grading-barem-coverage]])
// rather than showing a misleading placeholder. When puncteEstimat is true,
// the value wasn't derived from the exam's fixed slot structure or an
// official barem — Gemini judged it from the solution's complexity — so it
// renders with a distinct dashed style + tooltip instead of looking equally
// certain as a confirmed one.
BM.pointsBadge = function(puncteTotal, puncteEstimat) {
  if (!puncteTotal) return '';
  if (puncteEstimat) {
    return `<span class="points-badge points-badge--estimat" title="Punctaj estimat de AI, neconfirmat oficial">circa ${puncteTotal}p</span>`;
  }
  return `<span class="points-badge">${puncteTotal}p</span>`;
};

/* ---- Escape HTML ---- */
BM.esc = function(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
};

/* ---- Sanitizer: exercise text and figures are written by teachers and shown to other people's browsers.
   Without this, a teacher account could store <img onerror=...> in a statement and run code for every student who opens it
   (and read their session from localStorage). Parsing happens in a <template>, which never runs scripts or loads images.
   HTML: a small allowlist of tags (formatting, lists, tables, images, links); anything else is unwrapped to its text.
   SVG (figures): everything except script-like elements, event handlers and non-local references. ---- */
(function () {
  var HTML_OK = { B:1, STRONG:1, I:1, EM:1, U:1, SUB:1, SUP:1, SMALL:1, BR:1, SPAN:1, DIV:1, P:1, UL:1, OL:1, LI:1, CODE:1, PRE:1,
                  BLOCKQUOTE:1, HR:1, TABLE:1, THEAD:1, TBODY:1, TR:1, TD:1, TH:1, IMG:1, A:1, H3:1, H4:1 };
  var HTML_ATTR = { 'class':1, colspan:1, rowspan:1, alt:1, width:1, height:1, src:1, href:1, title:1 };
  var SVG_DROP = /^(script|foreignobject|iframe|object|embed|link|meta|animate|animatemotion|animatetransform|set|a|use|image|style|handler|listener)$/i;
  function okUrl(v, imgOnly) {
    v = String(v || '').replace(/[\u0000- ]+/g, '');
    if (/^(https?:|\/(?!\/)|\.\/|\.\.\/|assets\/|#)/i.test(v) || /^[a-z0-9_.\/-]+$/i.test(v)) return !(imgOnly && /^#/.test(v));
    if (/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(v)) return true;
    return !imgOnly && /^mailto:/i.test(v);
  }
  function cleanHtmlNode(parent) {
    Array.prototype.slice.call(parent.childNodes).forEach(function (n) {
      if (n.nodeType === 3) return;
      if (n.nodeType !== 1) { parent.removeChild(n); return; }
      var tag = n.tagName.toUpperCase();
      if (!HTML_OK[tag]) {
        // unknown or dangerous: keep only harmless text (script, style, iframe... are dropped with their content)
        if (/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|SVG|MATH|LINK|META|FORM|INPUT|BUTTON|TEXTAREA|SELECT|BASE|TEMPLATE|NOSCRIPT)$/.test(tag)) { parent.removeChild(n); return; }
        cleanHtmlNode(n);
        while (n.firstChild) parent.insertBefore(n.firstChild, n);
        parent.removeChild(n);
        return;
      }
      Array.prototype.slice.call(n.attributes).forEach(function (a) {
        var k = a.name.toLowerCase();
        if (!HTML_ATTR[k]) { n.removeAttribute(a.name); return; }
        if ((k === 'src' && !okUrl(a.value, true)) || (k === 'href' && !okUrl(a.value, false))) n.removeAttribute(a.name);
      });
      if (tag === 'A') { n.setAttribute('rel', 'noopener noreferrer'); n.setAttribute('target', '_blank'); }
      cleanHtmlNode(n);
    });
  }
  BM.sanitizeHtml = function (html) {
    html = String(html == null ? '' : html);
    if (html.indexOf('<') === -1) return html;               // no tag can exist: nothing to clean (the common case)
    var t = document.createElement('template');
    t.innerHTML = html;
    cleanHtmlNode(t.content);
    return t.innerHTML;
  };
  function cleanSvgNode(parent) {
    Array.prototype.slice.call(parent.childNodes).forEach(function (n) {
      if (n.nodeType === 3 || n.nodeType === 4) return;
      if (n.nodeType !== 1) { parent.removeChild(n); return; }
      if (SVG_DROP.test(n.localName)) { parent.removeChild(n); return; }
      Array.prototype.slice.call(n.attributes).forEach(function (a) {
        var k = a.name.toLowerCase(), v = a.value;
        if (/^on/.test(k)) { n.removeAttribute(a.name); return; }
        if (/href$/.test(k) && !/^#/.test(v)) { n.removeAttribute(a.name); return; }
        if (/javascript:|expression\(|@import|data:text|<script/i.test(v)) { n.removeAttribute(a.name); return; }
        if (/url\(/i.test(v) && !/^\s*url\(\s*['"]?#[^)]*\)\s*$/i.test(v) && k !== 'style') { n.removeAttribute(a.name); return; }
        if (k === 'style' && /url\(\s*(?!['"]?#)/i.test(v)) n.removeAttribute(a.name);
      });
      cleanSvgNode(n);
    });
  }
  BM.sanitizeSvg = function (svg) {
    svg = String(svg == null ? '' : svg);
    if (!svg) return '';
    var t = document.createElement('template');
    t.innerHTML = svg;
    cleanSvgNode(t.content);
    return t.innerHTML;
  };
})();

/* ---- Newlines to <br>, for exercise text (statements, solutions, barem). The text is written by teachers, so it goes
   through BM.sanitizeHtml: formatting and math stay, scripts and event handlers are removed. ---- */
BM.trustedNl2br = function(str) {
  /* Convertim \n la <br>, dar NUMAI în afara blocurilor $$ ... $$ */
  str = String(str == null ? '' : str);
  const parts = str.split(/([ \t]*\$\$[\s\S]*?\$\$[ \t]*)/g);
  const out = parts.map((p, i) => {
    if (i % 2 === 1) return p;           /* bloc $$...$$ — lăsat intact */
    return p
      .replace(/\n/g, '<br>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      /* a short formula stays on one line with the sign after it: no ":" alone on a row, no "c =" / "-1" */
      .replace(/[(\u201E]*\$([^$]+)\$[.,:;!?)\u201D]*/g, (m, f) => f.length > 28 ? m : '<span class="nb">' + m + '</span>');
  }).join('');
  return BM.sanitizeHtml(out);
};

/* ---- Geometry figure (hand-drawn, admin-authored SVG) shown next to an
   exercise statement. Inserted inline via innerHTML (not <img src>) so the
   SVG's embedded var(--text)/var(--text-secondary) strokes resolve against
   the page's live theme — see js/geometry-figure-editor.js's export. ---- */
BM.renderExerciseFigure = function(ex) {
  if (!ex || !ex.figureSvg) return '';
  return `<div class="bac-exercise-figure">${BM.sanitizeSvg(ex.figureSvg)}</div>`;
};

/* ---- Newlines to <br> ---- */
BM.nl2br = function(str) {
  return BM.esc(str).replace(/\n/g, '<br>');
};

/* ---- Extract the last \boxed{...} value out of a solution string (brace-depth aware) ---- */
BM.extractBoxedAnswer = function(solution) {
  if (!solution) return null;
  const marker = '\\boxed{';
  const idx = solution.lastIndexOf(marker);
  if (idx === -1) return null;
  let depth = 1, content = '';
  for (let i = idx + marker.length; i < solution.length; i++) {
    if      (solution[i] === '{') { depth++; content += '{'; }
    else if (solution[i] === '}') { if (--depth === 0) break; content += '}'; }
    else                            content += solution[i];
  }
  // Some exercises write "\boxed{= 4}" (equals sign included) instead of
  // "\boxed{4}" — an inconsistency in the source content. Strip a leading
  // "=" so the extracted value is always just the answer itself.
  content = content.trim().replace(/^=\s*/, '');
  return content || null;
};

/* ---- Convert a raw-LaTeX final answer (from \boxed{...} or Gemini's
   raspuns_final) into the plain, Unicode-symbol form a student would
   actually type with the Simulări answer toolbar — e.g. "\frac{3}{2}" -> "3/2",
   "\sqrt{5}" -> "√5". Without this, a teacher who accepts the AI/bank
   suggestion as-is stores a correct_answer no real student's plain-text
   input could ever match, even when mathematically identical. Best-effort:
   covers the LaTeX that shows up in this app's own exercises/AI output, not
   arbitrary LaTeX. ---- */
BM.latexToPlain = function(str) {
  if (!str) return '';
  let s = String(str).trim();

  // Gemini sometimes wraps raspuns_final in its own $...$/$$...$$ even
  // though the prompt asks for bare LaTeX (same quirk admin-exercise.js
  // works around) — strip a surrounding pair before converting, or a stray
  // "$" would otherwise end up sitting in the plain-text answer.
  s = s.replace(/^\$\$?(.*?)\$\$?$/s, '$1').trim();

  s = s.replace(/\\left|\\right/g, '');

  // LaTeX spacing commands (\,  \;  \!  \quad  \qquad  \<space>) carry no
  // value of their own — "6\,426" is the single number 6426 with a
  // thousands-grouping hint, not "6 426" with an actual space in it. Strip
  // them to nothing (not a literal space) so a student typing "6426" with
  // zero spaces matches the stored correct_answer.
  s = s.replace(/\\(?:,|;|!|quad|qquad|thinspace|medspace|thickspace|enspace|\s)/g, '');

  s = s.replace(/\\sqrt\[(\d+)\]\{([^{}]*)\}/g, (m, n, x) => {
    const rootGlyph = { '2': '√', '3': '∛', '4': '∜' }[n];
    return rootGlyph ? rootGlyph + x : `${x}^(1/${n})`;
  });
  s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√$1');
  s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  // A few frac/sqrt args are themselves simple enough to only need one more
  // pass (nested one level deep, e.g. \frac{1}{2}-style fractions inside a
  // \sqrt already replaced above) — safe to run twice since a plain (no
  // remaining braces) input is a no-op on the second pass.
  s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');

  const SYMBOLS = {
    '\\cdot': '·', '\\times': '×', '\\pm': '±', '\\mp': '∓',
    '\\pi': 'π', '\\infty': '∞',
    '\\neq': '≠', '\\leq': '≤', '\\geq': '≥', '\\le': '≤', '\\ge': '≥',
    '\\in': '∈', '\\notin': '∉', '\\subset': '⊂', '\\subseteq': '⊆',
    '\\cup': '∪', '\\cap': '∩', '\\emptyset': '∅', '\\varnothing': '∅',
    '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\theta': 'θ'
  };
  for (const [cmd, glyph] of Object.entries(SYMBOLS)) {
    s = s.split(cmd).join(glyph);
  }

  const SUPERSCRIPT = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹' };
  s = s.replace(/\^\{(-?\d+)\}/g, (m, n) => [...n].map(c => c === '-' ? '⁻' : (SUPERSCRIPT[c] || c)).join(''));
  s = s.replace(/\^(-?\d)/g,      (m, n) => [...n].map(c => c === '-' ? '⁻' : (SUPERSCRIPT[c] || c)).join(''));

  // \{ / \} are LaTeX's escaped literal braces (set notation, e.g. \{1,2\})
  // — protect them before stripping the *unescaped* braces that are just
  // LaTeX grouping syntax (like the ones \frac/\sqrt left behind above).
  s = s.replace(/\\\{/g, '\x01').replace(/\\\}/g, '\x02');
  s = s.replace(/[{}]/g, '');
  s = s.replace(/\x01/g, '{').replace(/\x02/g, '}');

  return s.trim();
};

/* ---- KaTeX macros for LaTeX commands the AI (or an admin transcribing a
   barem by hand) reaches for that plain KaTeX doesn't ship natively — without
   these, throwOnError:false below renders the raw, unrecognized command in
   errorColor instead of throwing, which reads to a student as literal broken
   code ("m(\overparenBC)") rather than math. \overparen{arc} is standard
   notation for a circle arc (e.g. Gemini uses it for "arcul BC") but isn't in
   KaTeX's supported-function list; \stackrel{\frown}{..} is KaTeX's own
   equivalent construction for the same little arc-over-letters glyph. Add
   more entries here if another unsupported command turns up the same way. */
BM.KATEX_MACROS = {
  '\\overparen': '\\stackrel{\\frown}{#1}'
};

/* ---- Render KaTeX math în element ---- */
BM.renderMath = function(el) {
  if (!el || !window.renderMathInElement) return;
  try {
    renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true  },
        { left: '$',  right: '$',  display: false }
      ],
      throwOnError: false,
      errorColor: '#ef4444',
      macros: BM.KATEX_MACROS
    });
  } catch(e) { /* silently ignore */ }
};

/* ---- Fit display formulas into narrow columns ----
   KaTeX display math never wraps: a long equation just overflows and
   .katex-display's own overflow-x:auto turns it into a sideways-scrollable
   strip. That's fine on a desktop, where it rarely triggers, but a barem step
   on a 320px phone gives a formula about 280px, and students don't reliably
   discover that a formula can be dragged — they just read a truncated
   equation. So shrink the ones that don't fit until they do.

   Scaling font-size rather than applying a transform is deliberate: font-size
   reflows KaTeX (which sizes everything in em), so widths, scrollWidth and the
   element's own height all stay truthful. A transform would leave the layout
   box at its original size, so the overflow would still be there underneath
   and a band of dead space would open up below each shrunken formula.

   Call it after BM.renderMath, and again on resize/orientation change, since
   a ratio computed at one width goes stale at another. */
BM.fitDisplayMath = function(root) {
  if (!root || !root.querySelectorAll) return;
  const run = () => BM._fitDisplayMathPass(root);
  run();
  /* KaTeX loads its fonts from a CDN. Until they land, every formula is
     measured in a fallback font and comes out noticeably narrower, so a fit
     computed now is stale the moment the real fonts swap in — the formula
     grows back past the edge and the shrink looks like it never happened.
     Re-run once the fonts are actually ready. */
  if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
    document.fonts.ready.then(run).catch(() => {});
  }
};

BM._fitDisplayMathPass = function(root) {
  root.querySelectorAll('.katex-display').forEach(disp => {
    const inner = disp.querySelector('.katex');
    if (!inner) return;
    // Always reset first: on a resize the element may currently be shrunk
    // more than the new width requires, and measuring it in that state would
    // lock in the smaller size forever.
    inner.style.fontSize = '';
    const base = parseFloat(getComputedStyle(inner).fontSize);
    if (!base) return;
    // Floor the shrink: past this the formula is technically whole but too
    // small to read, and leaving it scrollable is the better trade.
    const floor = base * 0.62;
    let size = base;
    /* Measure, shrink, measure again. A single pass lands a few pixels short:
       the ratio is computed while the content is still overflowing, and
       KaTeX's internal struts and delimiter sizing don't scale perfectly
       linearly with the root font-size. Measuring the .katex-display wrapper
       (not the inner .katex) is deliberate — that's the element that actually
       carries overflow-x, so its own scrollWidth is the honest answer to
       "would this need dragging". Converges in two or three passes. */
    for (let pass = 0; pass < 4; pass++) {
      const avail = disp.clientWidth;
      const need  = disp.scrollWidth;
      if (!avail || !need || need - avail <= 1) break;
      size = Math.max(size * (avail / need), floor);
      inner.style.fontSize = size.toFixed(2) + 'px';
      if (size <= floor + 0.01) break;
    }
  });
};

/* ---- Barem step explanations: collapsed until asked for ----
   A step's `explicatie` (the worked calculation, see docs/barem-explicatii.md)
   is long, and most students only need the official criterion and its points
   to check their own work. So the barem shows just those, and each step that
   has an explanation gets a button to open it, plus one button on top that
   opens or closes all of them. The two levels share one delegated handler.

   Conventions the markup carries (BM.baremStepsHtml here, buildSolutionBlockHtml
   in js/training.js):
     [data-expl-scope]       container the "toggle all" button acts on
     [data-expl-step]        one barem step
     [data-expl-toggle]      that step's button
     [data-expl-panel]       the explanation itself, `hidden` until opened
     [data-expl-toggle-all]  the button that opens/closes every panel in scope
   Panels are display:none while closed, so a formula inside has clientWidth 0
   and BM.fitDisplayMath can't size it; it runs when the panel opens instead. */
BM.EXPL_LABELS = {
  show:    'Vezi explicația',
  hide:    'Ascunde explicația',
  showAll: 'Arată toate explicațiile',
  hideAll: 'Ascunde toate explicațiile'
};
BM._explSeq = 0;

BM.explParts = function() {
  const id = 'expl-' + (++BM._explSeq);
  return {
    button: `<button type="button" class="expl-btn" data-expl-toggle aria-expanded="false" aria-controls="${id}"><span class="expl-btn__chev" aria-hidden="true"></span><span class="expl-btn__label">${BM.EXPL_LABELS.show}</span></button>`,
    panelAttrs: `id="${id}" data-expl-panel hidden`
  };
};

BM.explToggleAllHtml = function() {
  return `<button type="button" class="expl-btn expl-btn--all" data-expl-toggle-all aria-expanded="false"><span class="expl-btn__chev" aria-hidden="true"></span><span class="expl-btn__label">${BM.EXPL_LABELS.showAll}</span></button>`;
};

/* The barem's steps for the rarity modal (js/category.js). The toolbar is a
   <header>, not a <div>, on purpose: `.rarity-step:first-of-type` (no top
   border on the first step) counts siblings by element type, and a <div>
   toolbar in front would take that slot from the real first step. */
BM.baremStepsHtml = function(barem) {
  const list = Array.isArray(barem) ? barem : [];
  const withExpl = list.filter(b => b && b.explicatie).length;
  // With a single explanation the step's own button does the same job.
  const toolbar = withExpl >= 2 ? `<header class="expl-toolbar">${BM.explToggleAllHtml()}</header>` : '';
  const steps = list.map((b, i) => {
    let expl = '';
    if (b.explicatie) {
      const p = BM.explParts();
      expl = `
        <div class="rarity-step__expl-row">${p.button}</div>
        <div class="rarity-step__detail math-content" ${p.panelAttrs}>${BM.trustedNl2br(b.explicatie)}</div>`;
    }
    return `
      <div class="rarity-step" data-expl-step style="animation-delay:${i * 70}ms">
        <span class="rarity-step__num">${i + 1}</span>
        <div class="rarity-step__crit math-content">${BM.trustedNl2br(b.descriere || '')}</div>
        <span class="rarity-step__pts">${b.puncte_maxime}p</span>${expl}
      </div>`;
  }).join('');
  return `<div class="rarity-steps" data-expl-scope>${toolbar}${steps}</div>`;
};

BM.setExplanationOpen = function(panel, open) {
  if (!panel) return;
  panel.hidden = !open;
  const step = panel.closest('[data-expl-step]');
  const btn = step && step.querySelector('[data-expl-toggle]');
  if (btn) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    const label = btn.querySelector('.expl-btn__label');
    if (label) label.textContent = open ? BM.EXPL_LABELS.hide : BM.EXPL_LABELS.show;
  }
  // Only measurable once it's displayed (see the note above).
  if (open) BM.fitDisplayMath(panel);
};

BM._syncExplToolbar = function(scope) {
  if (!scope) return;
  const all = scope.querySelector('[data-expl-toggle-all]');
  if (!all) return;
  const panels = [...scope.querySelectorAll('[data-expl-panel]')];
  const allOpen = panels.length > 0 && panels.every(p => !p.hidden);
  all.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
  const label = all.querySelector('.expl-btn__label');
  if (label) label.textContent = allOpen ? BM.EXPL_LABELS.hideAll : BM.EXPL_LABELS.showAll;
};

BM.setAllExplanations = function(scope, open) {
  if (!scope) return;
  scope.querySelectorAll('[data-expl-panel]').forEach(p => BM.setExplanationOpen(p, open));
  BM._syncExplToolbar(scope);
};

/* Delegated on a long-lived ancestor, because the barem's HTML gets replaced
   wholesale (prev/next in the rarity modal, a fresh reveal in training) and a
   listener bound to a button itself would go stale. Safe to call repeatedly. */
BM.bindExplanationToggles = function(root) {
  if (!root || root._explBound) return;
  root._explBound = true;
  root.addEventListener('click', e => {
    const one = e.target.closest('[data-expl-toggle]');
    if (one && root.contains(one)) {
      const step = one.closest('[data-expl-step]');
      const panel = step && step.querySelector('[data-expl-panel]');
      if (!panel) return;
      BM.setExplanationOpen(panel, panel.hidden);
      BM._syncExplToolbar(one.closest('[data-expl-scope]'));
      return;
    }
    const all = e.target.closest('[data-expl-toggle-all]');
    if (all && root.contains(all)) {
      const scope = all.closest('[data-expl-scope]');
      if (!scope) return;
      const anyClosed = [...scope.querySelectorAll('[data-expl-panel]')].some(p => p.hidden);
      BM.setAllExplanations(scope, anyClosed);
    }
  });
};

/* ---- Extrage preview plain text (fără LaTeX) ---- */
BM.plainPreview = function(str) {
  return str
    .replace(/\$\$[\s\S]*?\$\$/g, '')   /* elimină blocuri display */
    .replace(/\$[^$\n]+\$/g, '')         /* elimină inline math */
    .replace(/\*\*([^*]+)\*\*/g, '$1')   /* elimină bold */
    .split('\n').map(l => l.trim()).filter(Boolean)[0] || '';
};

/* ---- Fotografie → base64 pentru API-urile AI ----
   Every "upload a photo of the exercise" flow used to FileReader the picked
   file straight into base64 and POST it as-is. A modern phone photo is
   4-12 MB, which meant a multi-megabyte JSON body on a mobile connection
   before Gemini even started thinking, and a body large enough to be rejected
   outright by a serverless host's request-size limit. Downscaling to
   MAX_W and re-encoding as JPEG turns the same photo into ~200-600 KB with no
   loss of legibility for text/handwriting — and, as a side effect, normalises
   HEIC/odd formats into something Gemini definitely accepts.

   Same MAX_W/quality as PhotoUpload._compress in js/photo-upload.js, which
   has been doing exactly this for the BAC answer-sheet upload all along. */
BM.MAX_PHOTO_W = 1500;

BM.compressImageFile = function (file, opts) {
  const maxW    = (opts && opts.maxWidth) || BM.MAX_PHOTO_W;
  const quality = (opts && opts.quality)  || 0.8;

  return new Promise(function (resolve, reject) {
    if (!file || !file.type || file.type.indexOf('image/') !== 0) {
      reject(new Error('Fișierul selectat nu este o imagine.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
        const w = Math.max(1, Math.round(img.naturalWidth  * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width  = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        // Flattens transparency (e.g. a pasted PNG screenshot) onto white
        // before JPEG encoding, which has no alpha channel of its own.
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        try {
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve({
            dataUrl: dataUrl,
            base64:  dataUrl.split(',')[1] || '',
            mimeType: 'image/jpeg',
            width: w, height: h
          });
        } catch (err) { reject(err); }
      };
      // A format the browser itself can't decode (some HEIC on non-Safari):
      // fall back to the original bytes rather than blocking the upload —
      // Gemini accepts HEIC/HEIF directly.
      img.onerror = function () {
        const dataUrl = String(e.target.result || '');
        const base64  = dataUrl.split(',')[1] || '';
        if (base64) resolve({ dataUrl: dataUrl, base64: base64, mimeType: file.type, width: 0, height: 0 });
        else reject(new Error('Nu am putut citi imaginea.'));
      };
      img.src = e.target.result;
    };
    reader.onerror = function () { reject(new Error('Nu am putut citi fișierul.')); };
    reader.readAsDataURL(file);
  });
};

/* ---- POST JSON către /api/* ----
   Two things every AI call site was missing:

   1. A response that isn't JSON. When a Gemini call outlives the hosting
      gateway's limit, what comes back is the gateway's own HTML/text error
      page with a 502/504 — and `await res.json()` on that throws
      «Unexpected token 'A', "An error o"... is not valid JSON», which is what
      the admin then saw in the toast instead of anything actionable.
   2. A client-side deadline. Without one the browser just spins for as long
      as the platform allows, with no way to tell "still working" from "this
      is never coming back".

   Rejects with a human-readable Romanian Error in both cases; on a non-2xx
   JSON body it prefers the server's own `error` text (the API routes now send
   a translated message for quota/timeout/overload). */
BM.postJson = async function (url, body, opts) {
  const timeoutMs = (opts && opts.timeoutMs) || 240000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, (opts && opts.headers) || {}),
      body: JSON.stringify(body),
      signal: controller.signal
    });
  } catch (e) {
    if (e.name === 'AbortError') {
      throw new Error(`Cererea a depășit ${Math.round(timeoutMs / 1000)}s și a fost oprită. Încearcă din nou.`);
    }
    throw new Error('Conexiune întreruptă. Verifică internetul și încearcă din nou.');
  } finally {
    clearTimeout(timer);
  }

  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { /* not JSON — handled below */ }

  if (!res.ok) {
    if (data && data.error) throw new Error(data.error);
    // A gateway error page, not our API: say so in plain language instead of
    // echoing a wall of HTML.
    if (res.status === 504 || res.status === 502 || res.status === 503) {
      throw new Error(`Serverul nu a răspuns la timp (${res.status}). Analiza AI a durat prea mult — încearcă din nou.`);
    }
    throw new Error(`Eroare server (${res.status}).`);
  }
  if (data === null) throw new Error('Serverul a răspuns cu un conținut neașteptat (nu JSON).');
  return data;
};

/* ---- Toast ----
   opts is optional and backward-compatible with every existing 3-arg call:
   - opts.id: replaces (not stacks on top of) any currently-showing toast
     with the same id — used by the guest-nav click toast so rapid repeat
     clicks refresh one toast instead of piling up five.
   - opts.link: {href, label} — an inline action link (e.g. "Conectare").
   - opts.closable: adds a manual close (x) button. */
BM.toast = function(msg, type = 'info', duration = 2800, opts) {
  const container = document.getElementById('toastContainer');
  // in the browser's full screen only the full-screen element is shown: the container follows it there and comes back to the body after
  if (container) {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    const host = fsEl || document.body;
    if (container.parentNode !== host) host.appendChild(container);
  }
  if (!container) return;
  opts = opts || {};
  if (opts.id) {
    const existing = document.getElementById(opts.id);
    if (existing) existing.remove();
  }
  const el = document.createElement('div');
  el.className = `toast ${type}` + (opts.link ? ' toast--action' : '');
  if (opts.id) el.id = opts.id;
  const icons = { success: 'circle-check', error: 'circle-x', info: 'info' };
  const iconClass = { success: 'icon--success', error: 'icon--error', info: 'icon--accent' };
  let html = `<span>${icon(icons[type] || 'info', { size: 16, className: iconClass[type] || 'icon--accent' })}</span><span class="toast__msg">${BM.esc(msg)}</span>`;
  if (opts.link) html += `<a href="${BM.esc(opts.link.href)}" class="toast__link">${BM.esc(opts.link.label)}</a>`;
  if (opts.closable) html += `<button type="button" class="toast__close" aria-label="Închide">${icon('x', { size: 14 })}</button>`;
  el.innerHTML = html;
  container.appendChild(el);
  const remove = () => {
    el.classList.add('hiding');
    el.addEventListener('animationend', () => el.remove());
  };
  const timer = setTimeout(remove, duration);
  if (opts.closable) {
    el.querySelector('.toast__close').addEventListener('click', () => { clearTimeout(timer); remove(); });
  }
};

/* ---- Panel / Modal ---- */
BM.openPanel = function(id) {
  document.getElementById('overlay')?.classList.add('open');
  document.getElementById(`panel-${id}`)?.classList.add('open');
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
};

BM.closeAllPanels = function() {
  document.getElementById('overlay')?.classList.remove('open');
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('open'));
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
};

/* ---- Progress ring update ---- */
BM.updateProgressRing = function(ringId, percent) {
  const ring = document.getElementById(ringId);
  if (!ring) return;
  const circumference = 2 * Math.PI * 18;
  const offset = circumference - (percent / 100) * circumference;
  ring.style.strokeDashoffset = offset;
};

/* ---- Get URL param ---- */
BM.getParam = function(name) {
  return new URLSearchParams(window.location.search).get(name);
};

/* ---- Navigate to category page ---- */
BM.gotoCategory = function(categoryId, subcategoryId, exerciseId) {
  let url = `category.html?id=${categoryId}`;
  if (subcategoryId) url += `&sub=${subcategoryId}`;
  if (exerciseId) url += `&ex=${exerciseId}`;
  window.location.href = url;
};

/* ---- ExamToken system ---- */
BM.TOKEN_KEY     = 'bac_exam_tokens';
BM.TOKEN_DEFAULT = 0;

BM.getTokens = function () {
  const v = localStorage.getItem(BM.TOKEN_KEY);
  if (v === null) {
    localStorage.setItem(BM.TOKEN_KEY, String(BM.TOKEN_DEFAULT));
    return BM.TOKEN_DEFAULT;
  }
  return Math.max(0, parseInt(v, 10) || 0);
};

BM.consumeToken = function () {
  const n = BM.getTokens();
  if (n <= 0) return false;
  localStorage.setItem(BM.TOKEN_KEY, String(n - 1));
  BM.refreshTokenWidgets();
  return true;
};

BM.refreshTokenWidgets = function () {
  const isAdmin = window.BMAuth?.role === 'admin';
  const n = BM.getTokens();
  document.querySelectorAll('[data-token-count]').forEach(el => {
    el.textContent = isAdmin ? '∞' : n;
  });
  const w = document.getElementById('tokenWidget');
  if (!w) return;
  w.classList.toggle('token-widget--low',   !isAdmin && n === 1);
  w.classList.toggle('token-widget--empty', !isAdmin && n === 0);
  w.title = isAdmin ? 'Tokenuri nelimitate (cont admin)' : n === 0
    ? 'Nu mai ai ExamTokenuri. Achiziționează pentru a continua.'
    : `${n} ExamToken${n === 1 ? '' : 'uri'} disponibil${n === 1 ? '' : 'e'}`;
};

document.addEventListener('DOMContentLoaded', BM.refreshTokenWidgets);
document.addEventListener('nav:loaded', BM.refreshTokenWidgets);

/* ---- Streak widget (header pill next to Tokenuri) ----
   Reads BM.Storage.getStreak() directly — same daily-bump counter the
   Capitole page shows, just mirrored here so it's visible from every tab,
   not only capitole.html. No new sync path: js/auth.js is what actually
   writes bm_streak into localStorage (from Supabase on sign-in, bumped
   once/day after that) — this only re-paints the pill whenever that value
   might have changed. */
BM.refreshStreakWidgets = function () {
  const n = BM.Storage?.getStreak ? BM.Storage.getStreak().count : 0;
  document.querySelectorAll('[data-streak-count]').forEach(el => {
    el.textContent = n;
  });
  const w = document.getElementById('streakWidget');
  if (!w) return;
  if (!w.hasAttribute('role')) { w.setAttribute('role', 'button'); w.setAttribute('tabindex', '0'); w.setAttribute('aria-haspopup', 'dialog'); w.setAttribute('aria-expanded', 'false'); }
  w.title = n > 0
    ? `${n} ${n === 1 ? 'zi consecutivă' : 'zile consecutive'}`
    : 'Fără zile consecutive încă';
};

/* Apăsarea pe flacără deschide fereastra seriei (js/streak.js + css/streak.css, încărcate la prima apăsare). */
BM.openStreak = function (anchor) {
  const show = () => window.BMStreak && window.BMStreak.toggle(anchor);
  if (window.BMStreak) return show();
  if (!document.getElementById('bmStreakCss')) {
    const l = document.createElement('link'); l.id = 'bmStreakCss'; l.rel = 'stylesheet'; l.href = 'css/streak.css'; document.head.appendChild(l);
  }
  const sc = document.createElement('script'); sc.src = 'js/streak.js'; sc.onload = show; document.head.appendChild(sc);
};
document.addEventListener('click', (e) => {
  const w = e.target.closest && e.target.closest('#streakWidget');
  if (w) BM.openStreak(w);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const w = e.target.closest && e.target.closest('#streakWidget');
  if (w) { e.preventDefault(); BM.openStreak(w); }
});

document.addEventListener('DOMContentLoaded', BM.refreshStreakWidgets);
document.addEventListener('nav:loaded', BM.refreshStreakWidgets);
// The two moments the count can actually change after first paint: a
// logged-in sync overwriting it from Supabase, and the once-a-day bump
// (js/auth.js dispatches both once its own work is done).
document.addEventListener('bmauth:synced', BM.refreshStreakWidgets);
document.addEventListener('bmauth:streak-updated', BM.refreshStreakWidgets);

/* ---- Nav: relocate theme toggle + token widget + streak widget into the
   hamburger dropdown on narrow screens, instead of showing them (cramped)
   in the top bar. Moves the actual elements, not copies — same id, same
   listeners, same refreshTokenWidgets()/refreshStreakWidgets()/
   BM.toggleTheme() wiring, just re-parented — so there's never two token
   counts, two streak counts or two theme buttons to keep in sync. */
(function () {
  const mq = window.matchMedia('(max-width: 600px)');
  let inMobile = false;
  let tokenAnchor  = null;
  let streakAnchor = null;
  let themeAnchor  = null;
  let mobileRow    = null;

  function apply(matches) {
    // Guests get their own relocation below (themeBtn alone, no
    // tokenWidget/streakWidget — guests have neither) at a different
    // breakpoint — skip here so the two don't fight over the same themeBtn.
    if (document.documentElement.classList.contains('bm-guest')) return;
    /* telefon, cont conectat: seria și tokenurile rămân sus; taburile sunt în bara de jos (js/bnav.js), nu mai există meniul din colț */
    return;
    if (matches === inMobile) return;
    const tokenWidget  = document.getElementById('tokenWidget');
    const streakWidget = document.getElementById('streakWidget');
    const themeBtn     = document.getElementById('themeBtn');
    const mobileMenu   = document.getElementById('navMobileMenu');
    if (!tokenWidget || !streakWidget || !themeBtn || !mobileMenu) return;

    if (matches) {
      tokenAnchor  = document.createComment('nav-token-anchor');
      streakAnchor = document.createComment('nav-streak-anchor');
      themeAnchor  = document.createComment('nav-theme-anchor');
      tokenWidget.before(tokenAnchor);
      streakWidget.before(streakAnchor);
      themeBtn.before(themeAnchor);
      mobileRow = document.createElement('div');
      mobileRow.className = 'nav__mobile-utility-row';
      mobileRow.append(themeBtn, streakWidget, tokenWidget);
      mobileMenu.appendChild(mobileRow);
    } else {
      tokenAnchor?.replaceWith(tokenWidget);
      streakAnchor?.replaceWith(streakWidget);
      themeAnchor?.replaceWith(themeBtn);
      mobileRow?.remove();
      mobileRow = null;
    }
    inMobile = matches;
  }

  // 'nav:loaded', not DOMContentLoaded — tokenWidget/themeBtn/navMobileMenu
  // live inside the async-injected nav (see js/nav-loader.js).
  BM.onNavReady(() => {
    apply(mq.matches);
    mq.addEventListener('change', e => apply(e.matches));
  });
})();

/* ---- Guest nav: relocate "Creează cont" into the dropdown menu as its
   first item on narrow screens — desktop shows it inline next to
   "Conectare", mobile moves it into the menu instead of the bar (see
   task spec). Same move-the-real-element pattern as the relocation
   above, just a different breakpoint (this one only matters once the
   hamburger has already taken over, well past 600px). CSS (html.bm-guest
   #navMobileMenu .nav__guest-signup) handles visibility — this only
   moves it, doesn't show/hide it. */
(function () {
  const mq = window.matchMedia('(max-width: 768px)');
  let inMobile = false;
  let anchor = null;

  function apply(matches) {
    if (matches === inMobile) return;
    if (document.documentElement.classList.contains('bm-gnav')) return;   // the landing page's panel layout keeps both keys in the top plate
    const signup = document.getElementById('navGuestSignup');
    const menu   = document.getElementById('navMobileMenu');
    if (!signup || !menu) return;

    if (matches) {
      anchor = document.createComment('nav-guest-signup-anchor');
      signup.before(anchor);
      menu.insertBefore(signup, menu.firstChild);
    } else if (anchor) {
      anchor.replaceWith(signup);
      anchor = null;
    }
    inMobile = matches;
  }

  BM.onNavReady(() => {
    apply(mq.matches);
    mq.addEventListener('change', e => apply(e.matches));
  });
})();

/* ---- Guest nav: relocate the dark-mode toggle into the dropdown menu as
   its last item, below the 5 tabs — desktop already shows it inline
   ("Dark mode rămâne"), mobile previously dropped it entirely once
   guests got their own simplified menu. Same themeBtn element the
   authenticated relocation above moves (guarded there to skip guests,
   so only one of the two ever claims it), just appended at the end
   instead of bundled with tokenWidget into .nav__mobile-utility-row. */
(function () {
  const mq = window.matchMedia('(max-width: 768px)');
  let inMobile = false;
  let anchor = null;

  function apply(matches) {
    const isGuest = document.documentElement.classList.contains('bm-guest');
    const themeBtn = document.getElementById('themeBtn');
    const menu      = document.getElementById('navMobileMenu');
    if (!isGuest || !themeBtn || !menu || document.documentElement.classList.contains('bm-gnav')) {
      if (inMobile && anchor) {
        anchor.replaceWith(themeBtn);
        anchor = null;
        inMobile = false;
      }
      return;
    }
    if (matches === inMobile) return;

    if (matches) {
      anchor = document.createComment('nav-guest-theme-anchor');
      themeBtn.before(anchor);
      menu.appendChild(themeBtn);
    } else if (anchor) {
      anchor.replaceWith(themeBtn);
      anchor = null;
    }
    inMobile = matches;
  }

  BM.onNavReady(() => {
    apply(mq.matches);
    mq.addEventListener('change', e => apply(e.matches));
  });
})();

/* ---- Scroll-to-top button ---- */
BM.initScrollTop = function() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', function() {
    btn.classList.toggle('visible', window.scrollY > 350);
  }, { passive: true });
  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

/* ============================================================
   Custom select — replaces a native <select class="cls-form-select">
   (hidden globally via CSS, `.cls-form-select { display: none; }`) with
   a styled dropdown. Any such <select> MUST be passed through
   BM.initCustomSelects() after being added to the DOM, or it stays
   invisible/unusable.
   ============================================================ */
BM.makeCustomSelect = function(sel) {
  const wrapper = document.createElement('div');
  wrapper.className = 'cls-csel';

  const trigger = document.createElement('div');
  trigger.className = 'cls-csel__trigger';

  const display = document.createElement('span');
  display.className = 'cls-csel__display';
  const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
  display.textContent = selectedOpt?.text || '';
  if (selectedOpt?.value) display.setAttribute('data-has-value', '');

  const arrow = document.createElement('span');
  arrow.className = 'cls-csel__arrow';
  arrow.innerHTML = `<svg width="11" height="7" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M1 1l5 5 5-5"/></svg>`;

  trigger.appendChild(display);
  trigger.appendChild(arrow);

  const dropdown = document.createElement('div');
  dropdown.className = 'cls-csel__dropdown';

  [...sel.options].forEach(opt => {
    const item = document.createElement('div');
    item.className = 'cls-csel__option' + (!opt.value ? ' cls-csel__option--placeholder' : '');
    if (opt.value && opt.value === sel.value) item.classList.add('cls-csel__option--sel');
    item.dataset.value = opt.value;
    item.textContent = opt.text;
    item.addEventListener('click', e => {
      e.stopPropagation();
      sel.value = opt.value;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      display.textContent = opt.text;
      if (opt.value) display.setAttribute('data-has-value', ''); else display.removeAttribute('data-has-value');
      dropdown.querySelectorAll('.cls-csel__option--sel').forEach(el => el.classList.remove('cls-csel__option--sel'));
      if (opt.value) item.classList.add('cls-csel__option--sel');
      BM._closeAllCsels();
    });
    dropdown.appendChild(item);
  });

  wrapper.appendChild(trigger);
  wrapper.appendChild(dropdown);

  trigger.addEventListener('click', e => {
    e.stopPropagation();
    const wasOpen = wrapper.classList.contains('cls-csel--open');
    BM._closeAllCsels();
    if (!wasOpen) {
      wrapper.classList.add('cls-csel--open');
      BM._positionCselDropdown(trigger, dropdown);
    }
  });

  sel.style.display = 'none';
  sel.parentNode.insertBefore(wrapper, sel);
};

/* Fixed-position the dropdown off the trigger's viewport rect so it escapes
   clipping by a scrollable modal body (an absolutely-positioned dropdown
   was cut off whenever its field sat near the bottom of the scroll area).
   Flips upward if there's no room below. */
BM._positionCselDropdown = function(trigger, dropdown) {
  const rect   = trigger.getBoundingClientRect();
  const maxH   = 216;
  const below  = window.innerHeight - rect.bottom;
  const openUp = below < maxH + 8 && rect.top > below;
  dropdown.style.position = 'fixed';
  dropdown.style.left     = rect.left + 'px';
  dropdown.style.width    = rect.width + 'px';
  dropdown.style.right    = 'auto';
  if (openUp) {
    dropdown.style.top    = 'auto';
    dropdown.style.bottom = (window.innerHeight - rect.top + 5) + 'px';
  } else {
    dropdown.style.bottom = 'auto';
    dropdown.style.top    = (rect.bottom + 5) + 'px';
  }
};

BM._closeAllCsels = function() {
  document.querySelectorAll('.cls-csel--open').forEach(w => w.classList.remove('cls-csel--open'));
};
document.addEventListener('click', () => BM._closeAllCsels());
// Scrolling INSIDE an open dropdown's own option list also fires a native
// 'scroll' event — since capture-phase listeners see it regardless of
// bubbling, a plain document-level listener can't tell that apart from the
// page/modal scrolling underneath it, and was closing the dropdown the
// instant you tried to scroll through its options.
document.addEventListener('scroll', (e) => {
  if (e.target?.closest && e.target.closest('.cls-csel__dropdown')) return;
  BM._closeAllCsels();
}, true);

BM.initCustomSelects = function(container) {
  (container || document).querySelectorAll('.cls-form-select').forEach(sel => BM.makeCustomSelect(sel));
};
