/* ============================================================
   BACMath — Category Page Logic
   ============================================================ */

(function() {
  'use strict';

  let currentCategory  = null;
  let currentSubcat    = null;
  let statusFilter     = 'all'; // 'all' | 'unsolved' | 'solved'
  let diffFilter       = 'all'; // 'all' | 'usor' | 'mediu' | 'dificil' | 'legendar'
  let allExercises     = [];
  let filtered         = [];
  let viewInitialized  = false;

  /* ---- Package-based access: students see only the first N exercises
     per subchapter; teachers/admin are unrestricted. ---- */
  const FREE_EXERCISES_PER_SUBCAT = 10;

  /* ---- Collectible-card ("rarity") redesign — opt-in per subcategory.
     See renderExercises/renderFilterBar below for what this toggles. ---- */
  const RARITY_SUBCATS = new Set([
    'calcul-algebric', 'polinoame', 'complexe',
    'inec-rationale', 'inec-irationale', 'ec-irationale', 'ec-exp', 'ec-log', 'inec-log', 'inec-exp', 'trigonometrie', 'matrici',
    'geo-plana', 'geo-spatiu',
    'limite', 'derivate', 'integrale', 'siruri', 'progresii',
    'ex1', 'ex2', 'ex3', 'ex4', 'ex5', 'ex6', 'ex7', 'ex8', 'ex9', 'ex10', 'ex11', 'ex12'   // clasa a 9-a: itemii examenului
  ]);

  /* tipurile din js/banca.js (clasele 5-8, 10, 11) au id-uri c<clasa>-... și sunt mereu pe carduri */
  const isRaritySub = id => RARITY_SUBCATS.has(id) || /^c\d+-/.test(id || '');

  /* ---- Fav / solved action-button icons: the illustrated heart and tick of the site, each with a quiet "not yet" version ---- */
  const actIcon = name => `<img src="assets/images/gamification/${name}.svg" alt="" width="26" height="26" draggable="false">`;
  const iconHeart = filled => actIcon(filled ? 'inima' : 'inima-gol');
  const iconCheck = done => actIcon(done ? 'bifa' : 'bifa-gol');
  /* fetched ahead, so the first press on a card does not blink */
  ['inima', 'inima-gol', 'bifa', 'bifa-gol'].forEach(n => { new Image().src = `assets/images/gamification/${n}.svg`; });

  function hasFullBankAccess() {
    const role = window.BMAuth?.role;
    return role === 'profesor' || role === 'admin';
  }

  /* ---- View transition helper ---- */
  function switchView(hideEl, showEl, renderFn) {
    const doShow = () => {
      hideEl.style.display = 'none';
      hideEl.classList.remove('view-exiting');
      renderFn();
      showEl.style.display = '';
      void showEl.offsetWidth; // force reflow so animation restarts
      showEl.classList.add('view-entering');
      showEl.addEventListener('animationend', () => showEl.classList.remove('view-entering'), { once: true });
      viewInitialized = true;
    };

    if (viewInitialized && hideEl.style.display !== 'none') {
      hideEl.classList.add('view-exiting');
      setTimeout(doShow, 160);
    } else {
      hideEl.style.display = 'none';
      doShow();
    }
  }

  /* ---- Init ---- */
  function init() {
    const catId = BM.getParam('id');
    if (!catId) { window.location.href = 'capitole.html'; return; }

    currentCategory = BM.getCategoryById(catId);
    if (!currentCategory) { window.location.href = 'capitole.html'; return; }

    allExercises = BM.EXERCISES.filter(e => e.categoryId === catId);

    /* Premium keys and frames (css/premium.css), for every chapter and subchapter. */
    document.body.classList.add('pm');

    renderHeader();
    initPanelBtns();
    BM.Storage.recordVisit();

    const subParam = BM.getParam('sub');
    if (subParam) {
      showExercisesView(subParam);
    } else if (currentCategory.flat) {
      /* un item de clasa a 9-a are o singură subcategorie ascunsă: se deschide direct pe exerciții */
      showExercisesView(currentCategory.subcategories[0].id);
    } else {
      showCardsView();
    }
    BM.initScrollTop();
  }

  /* ---- Header ---- */
  const PROG_LABEL = 'Progresul tău';
  function renderHeader() {
    const cat  = currentCategory;
    const prog = BM.Storage.getProgressForCategory(cat.id, BM.EXERCISES);

    document.title = `${cat.name} — Teorema`;

    const header = document.getElementById('catHeader');
    if (!header) return;
    // Chapter legend color for the whole page (css/calculator.css maps
    // body[data-cat] to --legend), the same color the chapter's key has
    // on Capitole. The data file's per-subcategory colors are not used.
    document.body.dataset.cat = cat.legend || cat.id;
    header.innerHTML = `
      <div class="container">
        <div class="ch">
          <div class="ch__key${cat.emblem ? ' ch__key--emblem' : ''}${cat.flat ? ' ch__key--num' : ''}" aria-hidden="true">${cat.emblem ? BM.chapterEmblem(cat, 76) : cat.symbol}</div>
          <div class="ch__titles">
            <div class="ch__line"><h1 class="ch__name">${BM.esc(cat.name)}</h1></div>
            <p class="ch__desc">${BM.esc(cat.description)}</p>
          </div>
          <div class="ch-prog" id="chProg">
            <img class="ch-prog__ico" src="assets/images/tabs/exercitii.svg" alt="" width="58" height="58">
            <div class="ch-prog__main">
              <div class="ch-prog__top">
                <span class="ch-prog__lbl" id="chProgLabel">${PROG_LABEL}</span>
                <span class="ch-prog__n"><b id="hdr-solved">${prog.solved}</b> din <span id="hdr-total">${prog.total}</span> rezolvate</span>
              </div>
              <div class="ch-prog__bar">
                <span class="ch-prog__track"><i id="chProgFill" style="width:${prog.percent}%"${prog.percent ? '' : ' data-zero'}></i></span>
                <span class="ch-prog__pct" id="hdr-pct">${prog.percent}%</span>
              </div>
            </div>
            <div class="ch-prog__rar" id="chProgRar"></div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---- Header progress ----
     Reads out one scope: the whole chapter, the open subcategory, or the
     subcategory deck under the pointer. Rarity breakdown per scope from
     BM.RARITY_BY_DIFF (Comun/Rar/Epic/Legendar). */
  const RARITIES = ['comun', 'rar', 'epic', 'legendar'];

  function rarityBreakdown(exs, solvedMap) {
    const out = {};
    RARITIES.forEach(r => { out[r] = { total: 0, solved: 0 }; });
    exs.forEach(e => {
      const r = BM.RARITY_BY_DIFF[e.difficulty] || 'comun';
      out[r].total++;
      if (solvedMap[e.id]) out[r].solved++;
    });
    return out;
  }

  function defaultScope() {
    const sub = currentSubcat ? BM.getSubcategoryById(currentCategory.id, currentSubcat) : null;
    return {
      label: PROG_LABEL,   // the name of the page is already the title above
      exs: sub ? allExercises.filter(e => e.subcategoryId === sub.id) : allExercises
    };
  }

  function progShow(scope) {
    const solvedMap = BM.Storage.getSolved();
    const total  = scope.exs.length;
    const solved = scope.exs.filter(e => solvedMap[e.id]).length;
    const pct    = total > 0 ? Math.round((solved / total) * 100) : 0;
    const rar    = rarityBreakdown(scope.exs, solvedMap);

    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('chProgLabel', scope.label);
    set('hdr-pct', pct + '%');
    set('hdr-solved', solved);
    set('hdr-total', total);

    const fill = document.getElementById('chProgFill');
    if (fill) { fill.style.width = pct + '%'; fill.toggleAttribute('data-zero', pct === 0); }

    const rarEl = document.getElementById('chProgRar');
    if (rarEl) {
      rarEl.innerHTML = RARITIES
        .filter(r => rar[r].total > 0)
        .map(r => `<span class="ch-prog__r ch-prog__r--${r}"><i aria-hidden="true"></i>${BM.rarityLabel[r]} <b>${rar[r].solved}/${rar[r].total}</b></span>`)
        .join('');
    }
  }

  /* ============================================================
     VIEW: Subcategory Cards
     ============================================================ */
  function showCardsView() {
    currentSubcat = null;
    const cardsEl = document.getElementById('subcatCardsSection');
    const exEl    = document.getElementById('exercisesSection');
    switchView(exEl, cardsEl, () => {
      resetHeaderToCategory();
      renderCatBreadcrumb();
      renderSubcatCards();
      refreshHeader();
    });
  }

  function renderCatBreadcrumb() {
    const cat = currentCategory;
    const bc  = document.getElementById('catBreadcrumb');
    if (!bc) return;
    const nameEl = document.getElementById('catBreadcrumbName');
    if (nameEl) {
      nameEl.textContent   = cat.name;
    }
    bc.style.display = '';
  }

  /* ---- Header helpers: swap between category and subcategory ---- */
  function updateHeaderForSubcat(sub) {
    if (!sub) return;
    if (currentCategory && currentCategory.flat) return;   // itemul își păstrează titlul și cifra
    const header = document.getElementById('catHeader');
    if (!header) return;
    const nameEl = header.querySelector('.ch__name');
    const iconEl = header.querySelector('.ch__key');
    const descEl = header.querySelector('.ch__desc');
    if (nameEl) nameEl.textContent = sub.name;
    if (iconEl) {
      iconEl.classList.remove('ch__key--emblem');
      iconEl.innerHTML = sub.symbol;
      iconEl.style.setProperty('--icon-color', sub.color);
    }
    if (descEl) descEl.textContent = sub.description || currentCategory.description;
  }

  function resetHeaderToCategory() {
    const cat    = currentCategory;
    const header = document.getElementById('catHeader');
    if (!header) return;
    const nameEl = header.querySelector('.ch__name');
    const iconEl = header.querySelector('.ch__key');
    const descEl = header.querySelector('.ch__desc');
    if (nameEl) nameEl.textContent = cat.name;
    if (iconEl) {
      iconEl.classList.toggle('ch__key--emblem', !!cat.emblem);
      iconEl.innerHTML = cat.emblem ? BM.chapterEmblem(cat, 76) : cat.symbol;
      iconEl.style.setProperty('--icon-color', cat.color);
    }
    if (descEl) descEl.textContent = cat.description;
  }

  /* Each subcategory is a deck of exercise cards: a key-face on top of a
     stack whose visible edges are its rarities (Comun/Rar/Epic/Legendar,
     only the ones it has), plus a strip showing how much of each rarity is
     solved. Hovering a deck fans the stack and reads it out in the header's
     progress block. The face is a real link (middle-click / new tab work); a plain
     click switches views in place, like before. */
  function renderSubcatCards() {
    const cat    = currentCategory;
    const grid   = document.getElementById('subcatCardsGrid');
    if (!grid) return;

    const solved = BM.Storage.getSolved();

    grid.innerHTML = cat.subcategories.map((sub, i) => {
      const exs    = allExercises.filter(e => e.subcategoryId === sub.id);
      const count  = exs.length;
      const done   = exs.filter(e => solved[e.id]).length;
      const pct    = count > 0 ? Math.round((done / count) * 100) : 0;
      const empty  = count === 0;
      const rar    = rarityBreakdown(exs, solved);
      const present = RARITIES.filter(r => rar[r].total > 0);

      const stack = present.map((r, k) =>
        `<span class="deck__card deck__card--${r}" style="--k:${k + 1}"></span>`).join('');

      const strip = present.map(r => `
        <span class="deck__seg deck__seg--${r}" style="flex-grow:${rar[r].total};--fill:${rar[r].solved / rar[r].total}"
              title="${BM.rarityLabel[r]}: ${rar[r].solved} din ${rar[r].total}">
          <span class="deck__seg-fill"></span>
        </span>`).join('');

      const legend = present.map(r =>
        `<span class="deck__lg deck__lg--${r}"><i></i>${BM.rarityLabel[r]} ${rar[r].solved}/${rar[r].total}</span>`).join('');

      const face = `
          <span class="deck__top">
            <span class="deck__symbol" aria-hidden="true">${sub.symbol}</span>
            ${empty ? '<span class="deck__soon">În curând</span>' : `<span class="deck__pct">${pct}%</span>`}
          </span>
          <span class="deck__name">${BM.esc(sub.name)}</span>
          ${sub.description ? `<span class="deck__desc">${BM.esc(sub.description)}</span>` : ''}
          ${empty ? '' : `
            <span class="deck__strip">${strip}</span>
            <span class="deck__legend">${legend}</span>
            <span class="deck__foot"><b>${done}</b>/${count} exerciții</span>`}`;

      return `
        <div class="deck${empty ? ' deck--soon' : ''}" style="--i:${i};--n:${present.length}" data-sub="${sub.id}">
          <span class="deck__stack" aria-hidden="true">${stack}</span>
          ${empty
            ? `<div class="deck__face" aria-disabled="true">${face}</div>`
            : `<a class="deck__face" href="category.html?id=${encodeURIComponent(cat.id)}&sub=${encodeURIComponent(sub.id)}"
                  onclick="return catDeckClick(event, '${sub.id}')">${face}</a>`}
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.deck:not(.deck--soon)').forEach(deck => {
      const sub = BM.getSubcategoryById(cat.id, deck.dataset.sub);
      const scope = { label: sub.name, exs: allExercises.filter(e => e.subcategoryId === sub.id) };
      deck.addEventListener('mouseenter', () => progShow(scope));
      deck.querySelector('.deck__face').addEventListener('focus', () => progShow(scope));
    });
    grid.onmouseleave = () => progShow(defaultScope());
  }

  // Plain click: switch views in place. Modified clicks (new tab/window)
  // keep the link's own behavior.
  window.catDeckClick = function(event, subcatId) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1) return true;
    event.preventDefault();
    selectSubcat(subcatId);
    return false;
  };

  window.selectSubcat = function(subcatId) {
    showExercisesView(subcatId);
  };

  /* ============================================================
     VIEW: Exercises
     ============================================================ */
  function showExercisesView(subcatId) {
    currentSubcat = subcatId;
    statusFilter  = 'all';
    diffFilter    = 'all';
    const cardsEl = document.getElementById('subcatCardsSection');
    const exEl    = document.getElementById('exercisesSection');
    switchView(cardsEl, exEl, () => {
      const bc = document.getElementById('catBreadcrumb');
      if (bc) bc.style.display = 'none';
      const sub = BM.getSubcategoryById(currentCategory.id, subcatId);
      updateHeaderForSubcat(sub);
      renderBreadcrumb(sub);
      renderFilterBar();
      applyFilters();
      refreshHeader();
      const exParam = BM.getParam('ex');
      if (exParam) handleTargetExercise(exParam);
    });
  }

  window.goBackToCards = function() {
    if (currentCategory && currentCategory.flat) { window.location.href = 'capitole.html'; return; }
    showCardsView();
  };

  function renderBreadcrumb(sub) {
    const cat = currentCategory;
    const el  = document.getElementById('subcatBreadcrumb');
    if (!el) return;
    if (cat.flat) {
      el.innerHTML = `
      <div class="container">
        <div class="subcat-bc__inner">
          <button class="subcat-bc__back" onclick="goBackToCards()">
            ${icon('arrow-left', { size: 16 })} Exerciții
          </button>
          <span class="subcat-bc__sep">›</span>
          <span class="subcat-bc__current">${BM.esc(cat.name)} · ${BM.esc(cat.topic || '')}</span>
        </div>
      </div>
    `;
      return;
    }
    el.innerHTML = `
      <div class="container">
        <div class="subcat-bc__inner">
          <button class="subcat-bc__back" onclick="goBackToCards()">
            ${icon('arrow-left', { size: 16 })} ${BM.esc(cat.name)}
          </button>
          <span class="subcat-bc__sep">›</span>
          <span class="subcat-bc__current">
            ${sub ? BM.esc(sub.name) : subcatId}
          </span>
        </div>
      </div>
    `;
  }

  /* ---- Filter Bar ----
     Status (Toate/Nerezolvate/Rezolvate) and Raritate/Dificultate (Comun/
     Rar/Epic/Legendar) are two independent axes — statusFilter + diffFilter
     — so any combination (e.g. "Nerezolvate" + "Rar") can be active at
     once. Each cluster is its own labeled, boxed group so it's clear at a
     glance which chips belong together. */
  function renderFilterBar() {
    const bar = document.getElementById('filterBar');
    if (!bar) return;
    const isRarityPage = isRaritySub(currentSubcat);
    bar.classList.toggle('filter-bar--rarity', isRarityPage);
    const diffLabel = isRarityPage ? 'Raritate' : 'Dificultate';

    // How many exercises each filter would show (the subcategory's whole
    // bank, not the current filtered list).
    const inSub     = allExercises.filter(e => e.subcategoryId === currentSubcat);
    const solvedMap = BM.Storage.getSolved();
    const nSolved   = inSub.filter(e => solvedMap[e.id]).length;
    const nDiff     = d => inSub.filter(e => e.difficulty === d).length;
    const cnt       = n => `<span class="fc-n">${n}</span>`;
    const pips      = r => isRarityPage ? rarityPips(r) : '';

    const statusChips = `
      <button class="filter-chip ${statusFilter === 'all'      ? 'active' : ''}" data-fg="status" data-fv="all"      onclick="setFilter('status','all')">Toate${cnt(inSub.length)}</button>
      <button class="filter-chip ${statusFilter === 'unsolved' ? 'active' : ''}" data-fg="status" data-fv="unsolved" onclick="setFilter('status','unsolved')">Nerezolvate${cnt(inSub.length - nSolved)}</button>
      <button class="filter-chip ${statusFilter === 'solved'   ? 'active' : ''}" data-fg="status" data-fv="solved"   onclick="setFilter('status','solved')">Rezolvate${cnt(nSolved)}</button>
    `;
    const diffChips = `
      <button class="filter-chip ${diffFilter === 'all' ? 'active' : ''}" data-fg="diff" data-fv="all" onclick="setFilter('diff','all')">Toate</button>
      <button class="filter-chip easy      ${diffFilter === 'usor'     ? 'active' : ''}" data-fg="diff" data-fv="usor"     onclick="setFilter('diff','usor')">${pips('comun')}${isRarityPage ? 'Comun' : 'Ușor'}${cnt(nDiff('usor'))}</button>
      <button class="filter-chip medium    ${diffFilter === 'mediu'    ? 'active' : ''}" data-fg="diff" data-fv="mediu"    onclick="setFilter('diff','mediu')">${pips('rar')}${isRarityPage ? 'Rar' : 'Mediu'}${cnt(nDiff('mediu'))}</button>
      <button class="filter-chip hard      ${diffFilter === 'dificil'  ? 'active' : ''}" data-fg="diff" data-fv="dificil"  onclick="setFilter('diff','dificil')">${pips('epic')}${isRarityPage ? 'Epic' : 'Greu'}${cnt(nDiff('dificil'))}</button>
      <button class="filter-chip legendary ${diffFilter === 'legendar' ? 'active' : ''}" data-fg="diff" data-fv="legendar" onclick="setFilter('diff','legendar')">${pips('legendar')}Legendar${cnt(nDiff('legendar'))}</button>
    `;

    /* Rarity page only: below a certain width even the boxed-group chip
       layout is cramped, so a pair of native <select>s (hidden on desktop,
       see CSS) stand in instead — same statusFilter/diffFilter state
       underneath, just a friendlier control for a small screen. */
    bar.innerHTML = `
      <div class="filter-bar__chips">
        <div class="filter-bar__group">
          <span class="filter-label">Stare:</span>
          ${statusChips}
        </div>
        <div class="filter-bar__group">
          <span class="filter-label">${diffLabel}:</span>
          ${diffChips}
        </div>
      </div>
      ${isRarityPage ? `
      <div class="filter-bar__selects">
        <select class="filter-select" data-fg="status">
          <option value="all">Toate</option>
          <option value="unsolved">Nerezolvate</option>
          <option value="solved">Rezolvate</option>
        </select>
        <select class="filter-select" data-fg="diff">
          <option value="all">Toate raritățile</option>
          <option value="usor">Comun</option>
          <option value="mediu">Rar</option>
          <option value="dificil">Epic</option>
          <option value="legendar">Legendar</option>
        </select>
      </div>` : ''}
    `;

    if (isRarityPage) {
      bar.querySelectorAll('.filter-select').forEach(sel => {
        sel.value = sel.dataset.fg === 'status' ? statusFilter : diffFilter;
        buildCustomFilterSelect(sel);
      });
      ensureFilterSelectGlobalListeners();
    }
  }

  /* A native <select>'s open option list is drawn by the browser/OS itself
     — its font, corners and colors ignore page CSS entirely, which is why
     it looked like a completely different, unstyled control next to the
     rest of the site. Progressively enhance it into the same custom
     dropdown (.cls-csel) already built for classes.html, so it actually
     matches — the native <select> stays in the DOM, hidden, purely as the
     value holder setFilter()/applyFilters() already know how to read. */
  function buildCustomFilterSelect(sel) {
    const group = sel.dataset.fg;
    const wrapper = document.createElement('div');
    wrapper.className = 'cls-csel';
    /* Rarity select only: tint the trigger with the tier's own color (same
       green/blue/purple/orange as the desktop chips) so the mobile dropdown
       isn't left flat and colorless next to them — see updateCselTierClass. */
    if (group === 'diff') updateCselTierClass(wrapper, sel.value);

    const trigger = document.createElement('div');
    trigger.className = 'cls-csel__trigger';

    const display = document.createElement('span');
    display.className = 'cls-csel__display';
    display.setAttribute('data-has-value', '');
    display.textContent = sel.options[sel.selectedIndex]?.text || '';

    const arrow = document.createElement('span');
    arrow.className = 'cls-csel__arrow';
    arrow.innerHTML = '<svg width="11" height="7" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M1 1l5 5 5-5"/></svg>';

    trigger.appendChild(display);
    trigger.appendChild(arrow);

    const dropdown = document.createElement('div');
    dropdown.className = 'cls-csel__dropdown';

    const addOption = (opt) => {
      const item = document.createElement('div');
      item.className = 'cls-csel__option' + (opt.value === sel.value ? ' cls-csel__option--sel' : '');
      item.textContent = opt.text;
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllFilterSelects();
        setFilter(group, opt.value);
      });
      dropdown.appendChild(item);
    };

    [...sel.children].forEach(child => {
      if (child.tagName === 'OPTGROUP') {
        const label = document.createElement('div');
        label.className = 'cls-csel__group-label';
        label.textContent = child.label;
        dropdown.appendChild(label);
        [...child.children].forEach(addOption);
      } else if (child.tagName === 'OPTION') {
        addOption(child);
      }
    });

    wrapper.appendChild(trigger);
    wrapper.appendChild(dropdown);

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = wrapper.classList.contains('cls-csel--open');
      closeAllFilterSelects();
      if (!wasOpen) wrapper.classList.add('cls-csel--open');
    });

    sel.style.display = 'none';
    sel.insertAdjacentElement('afterend', wrapper);
    /* Stashed so syncFilterUI() can keep this trigger's label/selected-
       option highlight correct whether the value changed via a click here
       or via a chip click elsewhere. */
    sel._cselWrapper = wrapper;
  }

  const CSEL_TIER_VALUES = ['all', 'usor', 'mediu', 'dificil', 'legendar'];
  function updateCselTierClass(wrapper, value) {
    CSEL_TIER_VALUES.forEach(v => wrapper.classList.remove('cls-csel--tier-' + v));
    wrapper.classList.add('cls-csel--tier-' + value);
  }

  function closeAllFilterSelects() {
    document.querySelectorAll('.cls-csel--open').forEach(w => w.classList.remove('cls-csel--open'));
  }

  let filterSelectListenersReady = false;
  function ensureFilterSelectGlobalListeners() {
    if (filterSelectListenersReady) return;
    filterSelectListenersReady = true;
    document.addEventListener('click', closeAllFilterSelects);
  }

  /* Status and difficulty/rarity are independent axes, each with its own
     "Toate" chip to fall back to — so setting either is just a plain
     assignment, no toggle-off trickery needed. */
  window.setFilter = function(group, value) {
    if (group === 'status') {
      statusFilter = value;
    } else {
      diffFilter = value;
    }
    syncFilterUI();
    applyFilters();
  };

  /* Keeps every chip and the mobile dropdowns (rarity page only, see
     renderFilterBar) in sync however the filter was actually changed —
     chip click, dropdown option click, or programmatic reset. */
  function syncFilterUI() {
    document.querySelectorAll('.filter-chip[data-fg="status"]').forEach(c => {
      c.classList.toggle('active', c.dataset.fv === statusFilter);
    });
    document.querySelectorAll('.filter-chip[data-fg="diff"]').forEach(c => {
      c.classList.toggle('active', c.dataset.fv === diffFilter);
    });
    document.querySelectorAll('.filter-select').forEach(sel => {
      const val = sel.dataset.fg === 'status' ? statusFilter : diffFilter;
      if (sel.value !== val) sel.value = val;
      const wrapper = sel._cselWrapper;
      if (!wrapper) return;
      const display = wrapper.querySelector('.cls-csel__display');
      if (display) display.textContent = sel.options[sel.selectedIndex]?.text || '';
      wrapper.querySelectorAll('.cls-csel__option').forEach((el, i) => {
        el.classList.toggle('cls-csel__option--sel', sel.options[i]?.value === sel.value);
      });
      if (sel.dataset.fg === 'diff') updateCselTierClass(wrapper, sel.value);
    });
  }

  /* ---- Apply Filters ---- */
  function applyFilters() {
    const solved   = BM.Storage.getSolved();
    const subExs   = currentSubcat
      ? allExercises.filter(e => e.subcategoryId === currentSubcat)
      : allExercises;

    /* Lock status is computed from the unfiltered per-subchapter order, so
       switching the difficulty/solved filter never changes which exercises
       count toward the free limit. */
    const fullAccess  = hasFullBankAccess();
    const unlockedIds = fullAccess ? null : new Set(subExs.slice(0, FREE_EXERCISES_PER_SUBCAT).map(e => e.id));

    filtered = subExs.filter(e => {
      if (statusFilter === 'solved'   && !solved[e.id]) return false;
      if (statusFilter === 'unsolved' &&  solved[e.id]) return false;
      if (diffFilter !== 'all' && e.difficulty !== diffFilter) return false;
      return true;
    }).map(e => Object.assign({}, e, { _locked: !fullAccess && !unlockedIds.has(e.id) }));

    renderExercises();
  }

  function getMathPreview(statement) {
    const display = statement.match(/\$\$([\s\S]*?)\$\$/);
    if (display) return '$$' + display[1].trim() + '$$';
    /* Among all inline math containing '=', pick the longest (most informative) */
    const allEq = [...statement.matchAll(/\$([^$\n]*=[^$\n]*)\$/g)];
    if (allEq.length > 0) {
      const best = allEq.reduce((a, b) => a[1].length >= b[1].length ? a : b);
      return '$$' + best[1].trim() + '$$';
    }
    /* Fallback: pick the longest inline math (handles ≥, ≤, etc.) */
    const allInline = [...statement.matchAll(/\$([^$\n]+)\$/g)];
    if (allInline.length > 0) {
      const best = allInline.reduce((a, b) => a[1].length >= b[1].length ? a : b);
      return '$$' + best[1].trim() + '$$';
    }
    return '';
  }

  /* ---- Rarity redesign (preview — see RARITY_SUBCATS above) ---- */
  const RARITY_BY_DIFF = BM.RARITY_BY_DIFF;

  /* Collectible marks printed on every card: 1 to 4 pips (Comun..Legendar)
     and the rarity name, on a band across the top of the card. */
  const RARITY_PIPS = { comun: 1, rar: 2, epic: 3, legendar: 4 };
  function rarityPips(rarity) {
    const on = RARITY_PIPS[rarity] || 1;
    return `<span class="rc-pips" aria-hidden="true">${[1, 2, 3, 4].map(n => `<i${n <= on ? ' class="on"' : ''}></i>`).join('')}</span>`;
  }
  function rarityBand(rarity, number) {
    return `
      <div class="rc-band">
        <span class="rc-rarity">${rarityPips(rarity)}${BM.rarityLabel[rarity]}</span>
        <span class="rc-no">#${String(number).padStart(3, '0')}</span>
      </div>`;
  }

  function renderRarityCards(container) {
    const solved = BM.Storage.getSolved();
    const favs   = BM.Storage.getFavorites();
    const cat    = currentCategory;
    // A card's number is its place in the whole subcategory, so it stays the
    // same whatever filter is on (a collection number, not a list index).
    const cardNo = new Map(allExercises
      .filter(e => e.subcategoryId === currentSubcat)
      .map((e, i) => [e.id, i + 1]));

    container.innerHTML = filtered.map((ex) => {
      const sub    = BM.getSubcategoryById(cat.id, ex.subcategoryId);
      const rarity = RARITY_BY_DIFF[ex.difficulty] || 'comun';

      if (ex._locked) {
        return `
        <div class="rarity-card rarity-card--locked" data-rarity="${rarity}" id="card-${ex.id}">
          ${rarityBand(rarity, cardNo.get(ex.id) || 0)}
          <div class="rarity-card__inner">
            <div class="rarity-card__title rarity-card__title--locked">${BM.esc(ex.title)}</div>
          </div>
          <div class="rarity-card__lock-overlay">
            <span class="rarity-card__lock-icon" aria-hidden="true">${icon('lock', { size: 24 })}</span>
            <span class="rarity-card__lock-text">Pachet Standard necesar</span>
          </div>
        </div>`;
      }

      const isSolved  = !!solved[ex.id];
      const isFav     = favs.includes(ex.id);
      const hasFigure = !!ex.figureSvg;
      /* o problemă în cuvinte din js/banca.js (fără formulă pe rând separat) își arată începutul textului, nu un număr scos din context */
      const asText    = /^(c\d+-|ex\d+-\d)/.test(ex.id) && !/\$\$/.test(ex.statement);
      const formula   = (!asText && getMathPreview(ex.statement)) || BM.trustedNl2br(ex.statement);

      /* Geometry cards carry a figure (drawn separately in the Geometry
         Figure Editor) — the single-formula preview that works for
         algebra/polinoame doesn't apply (a synthetic-geometry statement is
         prose, not one clean equation), so the diagram itself becomes the
         visual anchor, same footprint as the formula box (title + source +
         box only, no statement text — matches algebra/polinoame exactly).
         Cards without a figure (e.g. the odd coordinate-only problem) fall
         back to the plain formula/text preview exactly like algebra cards. */
      const previewBox = hasFigure
        ? `<div class="rarity-card__statement">
             <div class="rarity-card__figure-thumb">${BM.sanitizeSvg(ex.figureSvg)}</div>
           </div>`
        : `<div class="rarity-card__statement${asText ? ' rarity-card__statement--text' : ''}">
             <div class="rarity-card__statement-inner">
               <div class="rarity-card__statement-formula math-content math-pending">${formula}</div>
             </div>
           </div>`;

      const canEdit = window.BMAuth?.role === 'admin' && ex._custom;

      return `
        <div class="rarity-card${isSolved ? ' solved' : ''}" data-rarity="${rarity}" data-diff="${ex.difficulty}" id="card-${ex.id}" onclick="openRarityModal('${ex.id}', this)">
          ${rarityBand(rarity, cardNo.get(ex.id) || 0)}
          <div class="rarity-card__inner">
            <div class="rarity-card__top">
              <div class="rarity-card__tags">
                ${BM.pointsBadge(ex.puncteTotal, ex.puncteEstimat)}
                <span class="type-badge">${BM.esc(sub?.name || ex.subcategoryId)}</span>
              </div>
              <div class="rarity-card__actions" onclick="event.stopPropagation()">
                ${canEdit ? `<button class="ex-action-btn edit" onclick="editExercise('${ex.id}')" title="Editează exercițiul">${icon('pencil', { size: 16 })}</button>` : ''}
                <button class="ex-action-btn fav ${isFav ? 'active' : ''}"
                        onclick="toggleFav('${ex.id}', this)"
                        title="${isFav ? 'Elimină din favorite' : 'Adaugă la favorite'}">${iconHeart(isFav)}</button>
                <button class="ex-action-btn solved ${isSolved ? 'active' : ''}"
                        onclick="toggleSolved('${ex.id}', this)"
                        title="${isSolved ? 'Marchează ca nerezolvat' : 'Marchează ca rezolvat'}">${iconCheck(isSolved)}</button>
              </div>
            </div>
            <div class="rarity-card__title">${BM.esc(ex.title)}</div>
            <div class="rarity-card__source">${sourceText(ex)}</div>
            ${previewBox}
          </div>
        </div>`;
    }).join('');

    /* Only the cards that can be on screen play the entrance animation: 76
       staggered animations on cards far below the fold are pure cost. */
    container.querySelectorAll('.rarity-card').forEach((card, i) => {
      if (i >= ENTER_ANIMATED) return;
      card.style.animationDelay = `${Math.min(i * 30, 300)}ms`;
      card.classList.add('ex-entering');
      card.addEventListener('animationend', () => {
        card.classList.remove('ex-entering');
        card.style.animationDelay = '';
      }, { once: true });
    });

    /* KaTeX is the expensive part (about 3 ms a card on a laptop, far more on
       a phone), so only the cards near the viewport are typeset up front and
       the rest as they are scrolled toward. Each batch is fitted in one pass
       (see fitBoxes). Until a formula is typeset it is hidden (.math-pending)
       so no raw $$ source ever flashes. */
    lazyMath(container, '.rarity-card__statement-formula', fitBatch);
    /* The KaTeX web font can still be loading when a batch is measured, so
       scrollWidth is read off fallback-font metrics, usually narrower than
       the real glyphs. Re-measuring the cards typeset so far once fonts are
       ready corrects that (the ones typeset later already see the real font). */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => shrinkRarityFormulasToFit(container));
    }
  }

  const ENTER_ANIMATED = 12;

  /* Typeset the `selector` elements of `container` lazily: an IntersectionObserver
     with a generous margin queues the ones coming into view, and a rAF loop
     typesets a few per frame so the page never freezes on a long list.
     `after(els)` runs once per batch (used to fit rarity formulas). A newer
     call supersedes the previous one. */
  let mathIO = null, mathRaf = 0;
  function lazyMath(container, selector, after) {
    if (mathIO) mathIO.disconnect();
    cancelAnimationFrame(mathRaf);
    mathRaf = 0;
    const els = Array.from(container.querySelectorAll(selector));
    const done = el => { el.classList.remove('math-pending'); };
    if (!window.renderMathInElement || !('IntersectionObserver' in window)) {
      BM.renderMath(container);
      els.forEach(done);
      if (after) requestAnimationFrame(() => after(els));
      return;
    }
    const queue = [];
    const BATCH = 6;
    const pump = () => {
      mathRaf = 0;
      const batch = queue.splice(0, BATCH).filter(el => el.isConnected);
      batch.forEach(el => { BM.renderMath(el); done(el); });
      if (batch.length && after) after(batch);
      if (queue.length) mathRaf = requestAnimationFrame(pump);
    };
    mathIO = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        mathIO.unobserve(en.target);
        queue.push(en.target);
      });
      // nearest the top of the screen first
      queue.sort((x, y) => x.getBoundingClientRect().top - y.getBoundingClientRect().top);
      if (queue.length && !mathRaf) mathRaf = requestAnimationFrame(pump);
    }, { rootMargin: '700px 0px 900px 0px' });
    els.forEach(el => mathIO.observe(el));
  }
  /* Typeset the math inside one element on demand (a card's statement when it opens). */
  function ensureMath(el) {
    if (!el || !el.hasAttribute('data-math-lazy')) return;
    el.removeAttribute('data-math-lazy');
    BM.renderMath(el);
  }

  /* Polynomial/matrix statements (polinoame) commonly render wider than the
     radicals/logs calcul-algebric was designed around, so the fixed 88px
     preview box can't just rely on a single font-size fitting everything —
     see css/style.css's .rarity-card__statement-formula comment. Scale each
     formula down only as much as it needs so it fits the box uniformly,
     instead of letting overflow-x:hidden silently clip long expressions. */
  function fitBatch(formulas) {
    fitBoxes(formulas.map(f => f.closest('.rarity-card__statement')).filter(Boolean));
  }
  function shrinkRarityFormulasToFit(container) {
    fitBoxes(Array.from(container.querySelectorAll('.rarity-card__statement')).filter(box => {
      const f = box.querySelector('.rarity-card__statement-formula');
      return f && !f.classList.contains('math-pending');
    }));
  }
  /* Reads and writes are kept apart (reset all, measure all, scale all), so
     the browser lays the page out once per batch instead of once per card. */
  function fitBoxes(boxes) {
    const items = [];
    boxes.forEach(box => {
      const formula = box.querySelector('.rarity-card__statement-formula');
      if (!formula || box.classList.contains('rarity-card__statement--text')) return;
      formula.style.transform = '';
      items.push({ box, formula });
    });
    /* Measure the innermost KaTeX element, not `formula` itself: both it and
       .katex-display carry their own overflow-x:hidden (see CSS), and
       scrollWidth only reports what is visible past a *descendant's* own
       clipping, so formula.scrollWidth always read as "already fits". */
    const SAFETY = 6; // a shrunk formula never sits flush against the box edge
    const scales = items.map(({ box, formula }) => {
      const katex = formula.querySelector('.katex-display, .katex');
      if (!katex) return 1;
      const cs = getComputedStyle(box);
      const availW = box.clientWidth  - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)  - SAFETY;
      const availH = box.clientHeight - parseFloat(cs.paddingTop)  - parseFloat(cs.paddingBottom) - SAFETY;
      const needW  = katex.scrollWidth;
      const needH  = katex.scrollHeight;
      if (!needW || !needH) return 1;
      return Math.min(1, availW / needW, availH / needH);
    });
    items.forEach(({ formula }, i) => {
      if (scales[i] < 1) formula.style.transform = `scale(${scales[i].toFixed(3)})`;
    });
  }

  /* "BAC — Algebră" in the data reads "BAC, Algebră" on the page */
  const sourceText = ex => BM.esc(String(ex.source || '').replace(/\s+—\s+/g, ', '));
  /* The points as words on one line ("5 puncte"); an estimated value keeps its note in the tooltip and says "circa". */
  function modalPoints(ex) {
    const n = Number(ex.puncteTotal);
    if (!n) return '';
    const txt = (ex.puncteEstimat ? 'circa ' : '') + n + (n === 1 ? ' punct' : (n % 100 === 0 || n % 100 >= 20) ? ' de puncte' : ' puncte');
    return `<span class="points-badge"${ex.puncteEstimat ? ' title="Punctaj estimat de AI, neconfirmat oficial"' : ''}>${txt}</span>`;
  }
  const baremBtnHTML = open => open
    ? '<img src="assets/images/class/ochi-inchis.svg" alt="" width="28" height="28"> Ascunde baremul'
    : '<img src="assets/images/class/vezi-profil.svg" alt="" width="28" height="28"> Arată baremul';

  function buildRarityModalBody(ex) {
    const cat   = currentCategory;
    const sub   = BM.getSubcategoryById(cat.id, ex.subcategoryId);
    const barem = Array.isArray(ex.barem) ? ex.barem : [];
    const total = ex.puncteTotal || barem.reduce((s, b) => s + (Number(b.puncte_maxime) || 0), 0);

    // `descriere` is the official barem criterion, kept verbatim because it's
    // also what api/verify-exam.js grades against; `explicatie` is the
    // worked-out calculation behind it, shown only to the student and only
    // after they open it (each step's own button, or the toggle-all on top).
    // The markup lives in BM.baremStepsHtml (js/utils.js) rather than here so
    // scripts/lint-barem-explicatii.js renders the exact same code as the site
    // instead of a copy that can drift.
    const stepsHtml = BM.baremStepsHtml(barem);

    return `
      <div class="rarity-modal__meta">
        ${modalPoints(ex)}
        <span class="type-badge">${BM.esc(sub?.name || ex.subcategoryId)}</span>
        ${ex.source ? `<span class="source-text">${sourceText(ex)}</span>` : ''}
      </div>
      <h3 class="rarity-modal__title">${BM.esc(ex.title)}</h3>
      <div class="rarity-modal__statement math-content">${BM.trustedNl2br(ex.statement)}</div>
      ${BM.renderExerciseFigure(ex)}
      ${barem.length ? `
      <div class="rarity-modal__barem-head">
        <span class="rarity-modal__barem-title">Barem</span>
        <button type="button" class="rarity-modal__barem-btn" id="rarityBaremToggle">${baremBtnHTML(false)}</button>
      </div>
      <div class="rarity-modal__barem-gate" id="rarityBaremGate">
        <span class="rarity-modal__barem-gate-icon"><img src="assets/images/path/lacat.svg" alt="" width="48" height="48"></span>
        <p class="rarity-modal__barem-gate-text">Rezolvă exercițiul, apoi verifică-ți rezolvarea.</p>
      </div>
      <div class="rarity-modal__barem-content" id="rarityBaremContent" hidden>
        ${stepsHtml}
        <div class="rarity-modal__total">Total <strong>${total}p</strong></div>
      </div>` : ''}`;
  }

  function buildRarityModal(ex, rarity, hasPrev, hasNext) {
    return `
      <div class="classes-modal rarity-modal" id="rarityModal" data-rarity="${rarity}">
        <div class="classes-modal__backdrop"></div>
        <button class="rarity-modal__nav rarity-modal__nav--prev" id="rarityModalPrev" aria-label="Exercițiul anterior" ${hasPrev ? '' : 'hidden'}>${icon('chevron-left', { size: 20 })}</button>
        <button class="rarity-modal__nav rarity-modal__nav--next" id="rarityModalNext" aria-label="Exercițiul următor" ${hasNext ? '' : 'hidden'}>${icon('chevron-right', { size: 20 })}</button>
        <div class="classes-modal__dialog rarity-modal__dialog">
          <div class="rarity-modal__head">
            <span class="rarity-badge">${rarityPips(rarity)}${BM.rarityLabel[rarity]}</span>
            <button class="icon-btn" id="rarityModalClose" title="Închide" aria-label="Închide">${icon('x', { size: 20 })}</button>
          </div>
          <div class="rarity-modal__body">${buildRarityModalBody(ex)}</div>
        </div>
      </div>`;
  }

  window.openRarityModal = function(id, originEl) {
    /* Navigable list mirrors what's actually on screen (respects the active
       filters) and skips locked cards — those never open a modal, so they'd
       be a dead end if included in prev/next. */
    const navList = filtered.filter(e => !e._locked);
    let navIdx = navList.findIndex(e => e.id === id);
    const ex = navIdx >= 0 ? navList[navIdx] : BM.EXERCISES.find(e => e.id === id);
    if (!ex) return;
    const rarity = RARITY_BY_DIFF[ex.difficulty] || 'comun';

    document.getElementById('rarityModal')?.remove();

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    /* Measured after the scroll lock above (not before) — locking overflow
       can drop the scrollbar and shift page content sideways, and the card
       needs to be measured in the same post-shift layout the modal itself
       will be measured in, or the two rects fall out of sync by the
       scrollbar's width. */
    const originRect = originEl ? originEl.getBoundingClientRect() : null;
    if (originEl) {
      originEl.classList.add('rarity-card--opening');
      originEl.addEventListener('animationend', () => originEl.classList.remove('rarity-card--opening'), { once: true });
    }

    const hasPrev = navIdx > 0;
    const hasNext = navIdx >= 0 && navIdx < navList.length - 1;

    const wrap = document.createElement('div');
    wrap.innerHTML = buildRarityModal(ex, rarity, hasPrev, hasNext);
    const modal = wrap.firstElementChild;
    document.body.appendChild(modal);
    BM.renderMath(modal);
    BM.fitDisplayMath(modal);

    const dialog   = modal.querySelector('.rarity-modal__dialog');
    const backdrop = modal.querySelector('.classes-modal__backdrop');
    const prevBtn  = modal.querySelector('#rarityModalPrev');
    const nextBtn  = modal.querySelector('#rarityModalNext');
    const body     = modal.querySelector('.rarity-modal__body');

    /* Delegated (not bound to the toggle button itself) since body.innerHTML
       gets replaced wholesale on every prev/next nav below — a direct
       listener would go stale the moment the student flips to the next
       exercise. Each fresh buildRarityModalBody() render starts the new
       exercise's barem hidden again, which is the point: solving the
       previous card doesn't spoil the next one. */
    body.addEventListener('click', e => {
      const btn = e.target.closest('#rarityBaremToggle');
      if (!btn) return;
      const gate = body.querySelector('#rarityBaremGate');
      const content = body.querySelector('#rarityBaremContent');
      if (!gate || !content) return;
      const reveal = content.hidden; // currently hidden → this click reveals it
      content.hidden = !reveal;
      gate.hidden = reveal;
      btn.innerHTML = baremBtnHTML(reveal);
      // An explanation that was left open is sized against the width it had
      // when it opened; refit now that the content is on screen again.
      if (reveal) BM.fitDisplayMath(content);
    });

    // The per-step "Vezi explicația" buttons and the toggle-all on top of the
    // barem. Bound once here for the same reason as the handler above: the
    // body's innerHTML is replaced on every prev/next, and each new exercise
    // starts with every explanation closed again.
    BM.bindExplanationToggles(body);

    /* Swap the dialog's content in place for prev/next instead of closing
       and re-opening the whole modal — keeps the dialog anchored where it
       is (no card-fly animation to a card that may be scrolled off-screen)
       and reads as flipping a page rather than a fresh navigation. */
    let navAnimating = false;
    const goTo = (newIdx, direction) => {
      if (newIdx < 0 || newIdx >= navList.length || navAnimating) return;
      navAnimating = true;
      navIdx = newIdx;
      const newEx = navList[navIdx];
      const newRarity = RARITY_BY_DIFF[newEx.difficulty] || 'comun';
      modal.dataset.rarity = newRarity;
      modal.querySelector('.rarity-badge').innerHTML = rarityPips(newRarity) + BM.rarityLabel[newRarity];
      prevBtn.hidden = navIdx <= 0;
      nextBtn.hidden = navIdx >= navList.length - 1;

      const outOffset = direction === 'next' ? -24 : 24;
      body.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
      body.style.opacity   = '0';
      body.style.transform = `translateX(${outOffset}px)`;
      setTimeout(() => {
        body.innerHTML = buildRarityModalBody(newEx);
        BM.renderMath(body);
        BM.fitDisplayMath(body);
        body.scrollTop = 0;
        body.style.transition = 'none';
        body.style.transform  = `translateX(${-outOffset}px)`;
        body.getBoundingClientRect(); /* force reflow before transitioning back in */
        requestAnimationFrame(() => {
          body.style.transition = 'opacity 0.18s ease, transform 0.18s ease';
          body.style.opacity   = '1';
          body.style.transform = 'translateX(0)';
          setTimeout(() => { navAnimating = false; }, 180);
        });
      }, 150);
    };
    prevBtn.onclick = () => goTo(navIdx - 1, 'prev');
    nextBtn.onclick = () => goTo(navIdx + 1, 'next');

    /* Touch swipe (phone) — only acts on release past a horizontal
       threshold, and only when the gesture reads as clearly horizontal, so
       it never fights the body's own vertical scroll while it's happening. */
    let touchStartX = 0, touchStartY = 0, touchActive = false;
    dialog.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchActive = true;
    }, { passive: true });
    dialog.addEventListener('touchend', (e) => {
      if (!touchActive) return;
      touchActive = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) goTo(navIdx + 1, 'next');
        else        goTo(navIdx - 1, 'prev');
      }
    }, { passive: true });

    /* Fly the dialog in from the clicked card's exact position and size (a
       FLIP transition) so the card visually grows into the modal it opened,
       rather than the modal just popping up in the center of the screen.
       Falls back to a plain centered scale-in when there's no origin card
       (e.g. .rarity-modal__dialog { animation: none } in CSS hands entrance
       control entirely to this JS transition either way). */
    const targetRect = dialog.getBoundingClientRect();
    let fromTransform;
    if (originRect) {
      const scaleX = originRect.width  / targetRect.width;
      const scaleY = originRect.height / targetRect.height;
      const dx = (originRect.left + originRect.width  / 2) - (targetRect.left + targetRect.width  / 2);
      const dy = (originRect.top  + originRect.height / 2) - (targetRect.top  + targetRect.height / 2);
      fromTransform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`;
    } else {
      fromTransform = 'translateY(12px) scale(0.94)';
    }

    dialog.style.transition = 'none';
    dialog.style.transform  = fromTransform;
    dialog.style.opacity    = '0';
    backdrop.style.transition = 'none';
    backdrop.style.opacity    = '0';
    dialog.getBoundingClientRect(); /* force reflow before transitioning */

    requestAnimationFrame(() => {
      dialog.style.transition = 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.26s ease';
      dialog.style.transform  = 'translate(0, 0) scale(1, 1)';
      dialog.style.opacity    = '1';
      backdrop.style.transition = 'opacity 0.3s ease';
      backdrop.style.opacity    = '1';
    });

    const finishClose = () => {
      modal.remove();
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
    const close = () => {
      const currentRect = dialog.getBoundingClientRect();
      let toTransform;
      if (originRect) {
        const scaleX = originRect.width  / currentRect.width;
        const scaleY = originRect.height / currentRect.height;
        const dx = (originRect.left + originRect.width  / 2) - (currentRect.left + currentRect.width  / 2);
        const dy = (originRect.top  + originRect.height / 2) - (currentRect.top  + currentRect.height / 2);
        toTransform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`;
      } else {
        toTransform = 'translateY(12px) scale(0.94)';
      }
      dialog.style.transition = 'transform 0.26s ease, opacity 0.22s ease';
      dialog.style.transform  = toTransform;
      dialog.style.opacity    = '0';
      backdrop.style.transition = 'opacity 0.22s ease';
      backdrop.style.opacity    = '0';
      setTimeout(finishClose, 260);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft')  goTo(navIdx - 1, 'prev');
      else if (e.key === 'ArrowRight') goTo(navIdx + 1, 'next');
    };
    modal.querySelector('.classes-modal__backdrop').onclick = close;
    modal.querySelector('#rarityModalClose').onclick = close;
    document.addEventListener('keydown', onKey);
  };

  /* ---- Render exercises ---- */
  function renderExercises() {
    const container = document.getElementById('exercisesContainer');
    if (!container) return;

    if (filtered.length === 0) {
      container.classList.remove('exercises-container--rarity');
      container.innerHTML = `
        <div class="no-results">
          <div class="no-results__icon">${icon('search', { size: 48 })}</div>
          <p>Niciun exercițiu găsit cu filtrele selectate.</p>
          <p style="margin-top:8px;font-size:0.85rem;color:var(--text-muted)">
            Încearcă să schimbi filtrele.
          </p>
        </div>`;
      return;
    }

    const isRarityPage = isRaritySub(currentSubcat);
    container.classList.toggle('exercises-container--rarity', isRarityPage);
    if (isRarityPage) { renderRarityCards(container); return; }

    const solved = BM.Storage.getSolved();
    const favs   = BM.Storage.getFavorites();
    const cat    = currentCategory;

    container.innerHTML = filtered.map((ex, idx) => {
      const isSolved   = !!solved[ex.id];
      const isFav      = favs.includes(ex.id);
      const sub        = BM.getSubcategoryById(cat.id, ex.subcategoryId);
      const num        = String(idx + 1).padStart(2, '0');

      if (ex._locked) {
        return `
        <div class="ex-card ex-card--locked" id="card-${ex.id}" data-diff="${ex.difficulty}">
          <div class="ex-card__head">
            <div class="ex-card__num">${num}</div>
            <div class="ex-card__left">
              <div class="ex-card__meta">
                ${BM.diffBadge(ex.difficulty)}
                ${BM.pointsBadge(ex.puncteTotal, ex.puncteEstimat)}
                <span class="type-badge">${BM.esc(sub?.name || ex.subcategoryId)}</span>
              </div>
              <div class="ex-card__title ex-card__title--locked">${BM.esc(ex.title)}</div>
            </div>
          </div>
          <div class="ex-card__lock-overlay">
            <span class="ex-card__lock-icon" aria-hidden="true">${icon('lock', { size: 20 })}</span>
            <span class="ex-card__lock-text">Pachet Standard necesar</span>
          </div>
        </div>`;
      }

      const mathPrev   = getMathPreview(ex.statement);

      return `
        <div class="ex-card ${isSolved ? 'solved' : ''}" id="card-${ex.id}" data-diff="${ex.difficulty}">
          <div class="ex-card__head" onclick="toggleCard('${ex.id}')">
            <div class="ex-card__num">${num}</div>
            <div class="ex-card__left">
              <div class="ex-card__meta">
                ${BM.diffBadge(ex.difficulty)}
                ${BM.pointsBadge(ex.puncteTotal, ex.puncteEstimat)}
                <span class="type-badge">${BM.esc(sub?.name || ex.subcategoryId)}</span>
                ${ex._custom ? `<span class="type-badge type-badge--custom" title="Adăugat din panoul admin">${icon('sparkles', { size: 16 })} Adăugat</span>` : ''}
                <span class="source-text">${sourceText(ex)}</span>
              </div>
              <div class="ex-card__title">${BM.esc(ex.title)}</div>
              ${mathPrev ? `<div class="ex-card__math-preview math-content math-pending">${mathPrev}</div>` : ''}
            </div>
            <div class="ex-card__actions" onclick="event.stopPropagation()">
              ${window.BMAuth?.role === 'admin' && ex._custom ? `<button class="ex-action-btn edit" onclick="editExercise('${ex.id}')" title="Editează exercițiul">${icon('pencil', { size: 16 })}</button>` : ''}
              <button class="ex-action-btn fav ${isFav ? 'active' : ''}"
                      onclick="toggleFav('${ex.id}', this)"
                      title="${isFav ? 'Elimină din favorite' : 'Adaugă la favorite'}">
                ${iconHeart(isFav)}
              </button>
              <button class="ex-action-btn solved ${isSolved ? 'active' : ''}"
                      onclick="toggleSolved('${ex.id}', this)"
                      title="${isSolved ? 'Marchează ca nerezolvat' : 'Marchează ca rezolvat'}">
                ${iconCheck(isSolved)}
              </button>
              <button class="ex-action-btn ex-card__expand" onclick="toggleCard('${ex.id}')">${icon('chevron-down', { size: 16 })}</button>
            </div>
          </div>

          <div class="ex-card__body" id="body-${ex.id}" onclick="toggleCard('${ex.id}')">
            <div class="ex-card__statement math-content" data-math-lazy>${BM.trustedNl2br(ex.statement)}</div>
            ${BM.renderExerciseFigure(ex)}
            <div class="ex-card__solution math-content" id="sol-${ex.id}"></div>
            <div class="ex-card__foot">
              <button class="btn btn--ghost" onclick="event.stopPropagation(); toggleSolution('${ex.id}')">Arată soluția</button>
              <button class="btn btn--success ${isSolved ? 'active' : ''}"
                      id="solveBtn-${ex.id}"
                      onclick="event.stopPropagation(); toggleSolved('${ex.id}', document.querySelector('#card-${ex.id} .ex-action-btn.solved'))">
                ${isSolved ? icon('circle-check', { size: 16 }) + ' Rezolvat' : 'Marchează ca rezolvat'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    /* Stagger entry animation — class removed after animationend so reflows don't restart it */
    container.querySelectorAll('.ex-card').forEach((card, i) => {
      if (i >= ENTER_ANIMATED) return;
      card.style.animationDelay = `${Math.min(i * 30, 300)}ms`;
      card.classList.add('ex-entering');
      card.addEventListener('animationend', () => {
        card.classList.remove('ex-entering');
        card.style.animationDelay = '';
      }, { once: true });
    });

    lazyMath(container, '.ex-card__math-preview');
  }

  /* ---- Card toggle (accordion: max 1 deschis odată) ---- */
  window.toggleCard = function(id) {
    const card = document.getElementById(`card-${id}`);
    if (!card) return;
    const wasOpen = card.classList.contains('open');

    /* Închide toate cardurile deschise și resetează soluțiile */
    document.querySelectorAll('.ex-card.open').forEach(c => {
      c.classList.remove('open');
      const b = c.querySelector('.ex-card__expand');
      if (b) b.innerHTML = icon('chevron-down', { size: 16 });
      /* Ascunde soluția la închidere */
      const cId = c.id.replace('card-', '');
      const cSol = document.getElementById(`sol-${cId}`);
      if (cSol && cSol.classList.contains('visible')) {
        cSol.classList.remove('visible');
        cSol.innerHTML = '';
        const cBtn = cSol.parentElement?.querySelector('.btn--ghost');
        if (cBtn) cBtn.textContent = 'Arată soluția';
      }
    });

    /* Dacă nu era deschis, îl deschidem — soluția rămâne ascunsă */
    if (!wasOpen) {
      ensureMath(card.querySelector('.ex-card__statement'));
      card.classList.add('open');
      const btn = card.querySelector('.ex-card__expand');
      if (btn) btn.innerHTML = icon('chevron-up', { size: 16 });

      /* Scroll smooth la card */
      setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    }
  };

  /* ---- Solution toggle ---- */
  window.toggleSolution = function(id) {
    const sol = document.getElementById(`sol-${id}`);
    const ex  = BM.EXERCISES.find(e => e.id === id);
    if (!sol || !ex) return;
    if (sol.classList.contains('visible')) {
      sol.classList.remove('visible');
      sol.innerHTML = '';
      const btn = sol.parentElement.querySelector('.btn--ghost');
      if (btn) btn.textContent = 'Arată soluția';
    } else {
      sol.innerHTML = BM.trustedNl2br(ex.solution);
      sol.classList.add('visible');
      BM.renderMath(sol);
      const btn = sol.parentElement.querySelector('.btn--ghost');
      if (btn) btn.textContent = 'Ascunde soluția';
    }
  };

  /* ---- Solved toggle ---- */
  window.toggleSolved = function(id, actionBtn) {
    const nowSolved = BM.Storage.toggleSolved(id);
    const card      = document.getElementById(`card-${id}`);
    const solveBtn  = document.getElementById(`solveBtn-${id}`);

    if (card) card.classList.toggle('solved', nowSolved);
    if (actionBtn) {
      actionBtn.classList.toggle('active', nowSolved);
      actionBtn.innerHTML = iconCheck(nowSolved);
      actionBtn.title = nowSolved ? 'Marchează ca nerezolvat' : 'Marchează ca rezolvat';
    }
    if (solveBtn) {
      solveBtn.classList.toggle('active', nowSolved);
      solveBtn.innerHTML = nowSolved ? `${icon('circle-check', { size: 16 })} Rezolvat` : 'Marchează ca rezolvat';
    }

    /* Animație puls pe cardul întregului exercițiu */
    if (card) {
      card.classList.remove('anim-solved', 'anim-fav');
      void card.offsetWidth; /* forțează reflow pentru restart animație */
      if (nowSolved) card.classList.add('anim-solved');
      card.addEventListener('animationend', () => card.classList.remove('anim-solved', 'anim-fav'), { once: true });
    }

    BM.toast(
      nowSolved ? 'Exercițiu marcat ca rezolvat!' : 'Exercițiu marcat ca nerezolvat.',
      nowSolved ? 'success' : 'info'
    );
    refreshHeader();
    if (currentSubcat) renderFilterBar();
  };

  /* ---- Favorite toggle ---- */
  window.toggleFav = function(id, btn) {
    const nowFav = BM.Storage.toggleFavorite(id);
    if (btn) {
      btn.classList.toggle('active', nowFav);
      btn.innerHTML = iconHeart(nowFav);
      btn.title = nowFav ? 'Elimină din favorite' : 'Adaugă la favorite';
    }

    /* Animație puls pe cardul întregului exercițiu */
    const card = document.getElementById(`card-${id}`);
    if (card) {
      card.classList.remove('anim-solved', 'anim-fav');
      void card.offsetWidth;
      if (nowFav) card.classList.add('anim-fav');
      card.addEventListener('animationend', () => card.classList.remove('anim-solved', 'anim-fav'), { once: true });
    }

    BM.toast(nowFav ? 'Adăugat la favorite!' : 'Eliminat din favorite.',
             nowFav ? 'success' : 'info');
  };

  /* ---- Admin: edit an admin-added exercise (title/barem/figure) ----
     Only ever shown for ex._custom rows (see canEdit checks above) — static
     BM.EXERCISES seed content isn't in custom_exercises and has no id the
     edit wizard could load. */
  window.editExercise = function(id) {
    window.location.href = `adauga-exercitiu.html?edit=${encodeURIComponent(id)}`;
  };

  /* ---- Refresh header progress (categorie sau subcategorie) ---- */
  function refreshHeader() {
    progShow(defaultScope());
  }

  /* ---- Random set ---- */
  window.randomSet = function() {
    const pool = BM.shuffle(filtered).slice(0, 5);
    const ids  = pool.map(e => e.id);
    document.querySelectorAll('.ex-card').forEach(card => {
      const id = card.id.replace('card-', '');
      card.style.display = ids.includes(id) ? '' : 'none';
    });
    BM.toast(`Set aleatoriu de ${pool.length} exerciții generat!`, 'success');

    const container = document.getElementById('exercisesContainer');
    if (container && !document.getElementById('resetRandBtn')) {
      const wrap = document.createElement('div');
      wrap.id = 'resetRandBtn';
      wrap.style.marginBottom = '16px';
      wrap.innerHTML = `<button class="btn btn--surface" onclick="resetRandom(this)" style="font-size:0.85rem">Arată toate exercițiile</button>`;
      container.parentElement.insertBefore(wrap, container);
    }
  };

  window.resetRandom = function(btn) {
    document.querySelectorAll('.ex-card').forEach(c => c.style.display = '');
    btn?.parentElement?.remove();
  };

  /* ---- Handle target exercise from search ---- */
  function handleTargetExercise(exId) {
    setTimeout(() => {
      const card = document.getElementById(`card-${exId}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        ensureMath(card.querySelector('.ex-card__statement'));
        card.classList.add('open');
        card.style.borderColor = 'var(--accent)';
        setTimeout(() => { card.style.borderColor = ''; }, 2000);
      }
    }, 300);
  }

  /* ---- Panel buttons ---- */
  function initPanelBtns() {
    document.getElementById('favBtn')?.addEventListener('click', openFavPanel);
    document.getElementById('histBtn')?.addEventListener('click', openHistory);
  }
  // favBtn/histBtn live inside the async-injected nav (see js/nav-loader.js),
  // so the call in init() (DOMContentLoaded-timed) finds them null —
  // this re-binds once they actually exist.
  BM.onNavReady(initPanelBtns);

  window.clearHistory = function() {
    BM.Storage.clearHistory();
    const list = document.getElementById('histList');
    if (list) list.innerHTML = `<div class="empty-state"><div class="empty-icon">${icon('clock', { size: 48 })}</div><p>Nu ai rezolvat niciun exercițiu.</p><p class="text-muted">Exercițiile rezolvate vor apărea aici.</p></div>`;
    BM.toast('Istoricul a fost șters.', 'info');
  };

  function openHistory() {
    const hist = BM.Storage.getHistory();
    const list = document.getElementById('histList');
    if (!list) return;
    if (hist.length === 0) {
      list.innerHTML = `<div class="empty-state"><div class="empty-icon">${icon('clock', { size: 48 })}</div><p>Nu ai rezolvat niciun exercițiu.</p><p class="text-muted">Exercițiile rezolvate vor apărea aici.</p></div>`;
    } else {
      list.innerHTML = hist.slice(0, 50).map(h => {
        const ex = BM.EXERCISES.find(e => e.id === h.id);
        if (!ex) return '';
        const cat = BM.getCategoryById(ex.categoryId);
        return `
          <div class="panel-ex-item" data-cat="${ex.categoryId}" onclick="BM.gotoCategory('${ex.categoryId}', '${ex.subcategoryId}', '${ex.id}')">
            <span class="chap-emblem-cell">${BM.chapterEmblem(cat, 30)}</span>
            <div class="panel-ex-item__info">
              <div class="panel-ex-item__title">${BM.esc(ex.title)}</div>
              <div class="panel-ex-item__meta">${BM.esc(cat?.name || '')} · ${BM.rarityBadge(ex.difficulty)}</div>
            </div>
            <span class="panel-ex-item__date">${BM.formatDate(h.ts)}</span>
          </div>`;
      }).join('');
    }
    BM.openPanel('hist');
  }

  function openFavPanel() {
    const favIds  = BM.Storage.getFavorites();
    const list    = document.getElementById('favList');
    if (!list) return;
    const catFavs = favIds
      .map(id => BM.EXERCISES.find(e => e.id === id && e.categoryId === currentCategory.id))
      .filter(Boolean);

    if (catFavs.length === 0) {
      list.innerHTML = `<div class="empty-state"><div class="empty-icon">${icon('heart', { size: 48 })}</div><p>Niciun favorit în acest capitol.</p></div>`;
    } else {
      list.innerHTML = catFavs.map(ex => `
        <div class="panel-ex-item" data-cat="${ex.categoryId}" onclick="selectSubcat('${ex.subcategoryId}');BM.closeAllPanels()">
          <div class="panel-ex-item__info">
            <div class="panel-ex-item__title">${BM.esc(ex.title)}</div>
            <div class="panel-ex-item__meta">${BM.rarityBadge(ex.difficulty)}</div>
          </div>
        </div>`).join('');
    }
    BM.openPanel('fav');
  }

  /* ---- Re-render după sync cu DB ---- */
  document.addEventListener('bmauth:synced', () => {
    if (!currentCategory) return;
    const solved = BM.Storage.getSolved();

    /* Dacă suntem în view-ul de exerciții, refacem complet lista: reia atât
       starea de "rezolvat", cât și blocarea per-pachet, care depinde de
       BMAuth.role și era încă necunoscut la primul render (role se poate
       sincroniza după ce lista a fost deja afișată). */
    if (currentSubcat) {
      applyFilters();
    }

    /* Dacă suntem în view-ul cu carduri de subcategorii, actualizăm progresul în-place */
    if (!currentSubcat) {
      const grid = document.getElementById('subcatCardsGrid');
      if (grid) {
        const cards = grid.querySelectorAll('.subcat-card');
        currentCategory.subcategories.forEach((sub, i) => {
          const card = cards[i];
          if (!card) return;
          const exs   = allExercises.filter(e => e.subcategoryId === sub.id);
          const count = exs.length;
          const done  = exs.filter(e => solved[e.id]).length;
          const pct   = count > 0 ? Math.round((done / count) * 100) : 0;
          const bar   = card.querySelector('.subcat-card__bar');
          const prog  = card.querySelector('.subcat-card__prog');
          if (bar)  bar.style.width = pct + '%';
          if (prog) prog.innerHTML  =
            `<span>${done} / ${count} exerciții</span>` +
            `<span style="color:${sub.color};font-weight:700">${pct}%</span>`;
        });
      }
    }

    refreshHeader();
  });

  /* The grid's column count (and so each card's width) changes with
     viewport width via auto-fill/minmax — a scale computed once at render
     time goes stale across a resize or orientation change, leaving formulas
     either still-clipped or shrunk more than they now need to be. */
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const container = document.getElementById('exercisesContainer');
      if (container && container.classList.contains('exercises-container--rarity')) {
        shrinkRarityFormulasToFit(container);
      }
      // The open modal's barem formulas are fitted to a width too, so they go
      // stale on the same resize/rotation the cards do.
      const openModal = document.getElementById('rarityModal');
      if (openModal) BM.fitDisplayMath(openModal);
    }, 150);
  });

  /* ---- Start ---- */
  const start = async () => {
    await (BM.customExercisesReady ? BM.customExercisesReady() : Promise.resolve());
    init();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

})();
