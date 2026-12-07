# AGENT BRIEF: build this app in the Teorema look

You are an AI coding agent. The owner wants a NEW application whose look, feel, motion and tone are the same as the Teorema platform (a Romanian math-learning site). This file is your design contract. **Read all of it before writing any UI.** Where it says MUST or NEVER, there is no discretion. When something is not covered, choose what a Teorema page would do, and say so in your report.

This file is self-contained: the full stylesheet and the helper script are embedded below. Everything else the owner may have placed next to it (a `teorema-kit/` folder with an owl mascot, icons, sounds and a demo page) is a bonus, see section 9.

---

## 0. First, ask the owner (once, in one message), then proceed

1. App name, logo, and whether the brand colors stay violet `#3F236E` and green `#7CB800` (default: yes, keep them).
2. Language of the interface (default: Romanian). Write ALL user-facing text in it.
3. Whether the owl mascot is wanted (it is drawn in Teorema violet; for another brand it needs a new mascot or should be left out). Default: use it only if the `teorema-kit/` folder is present.
4. The screens/features to build.

If the owner does not answer, take the defaults, state them, and continue.

---

## 1. Non-negotiable rules

1. **Every surface is a frame:** white face, 1.5px quiet line, big radius, and a **solid darker bottom edge made with `box-shadow: 0 Npx 0 0 <edge color>`** (N = 4 key, 5 card, 6 panel). NEVER a soft blurred drop shadow on cards, NEVER a colored left border ("side tab"), NEVER a gradient on a card.
2. **Everything pressable is a key.** At rest it stands on its edge; on hover it only dims (`filter: brightness(.95)`); on press it sinks exactly the height of its edge (`translateY(Npx)` and edge to 0). Same mechanic on keys, clickable cards, tabs, the close button.
3. **Hover MUST NOT change size, padding or border width.** Restate every COLOR property under `:hover` so an older rule cannot leak a color swap.
4. **Violet is the brand. Green (lime) has ONE job set:** the single GO key per screen (start / commit), LEDs, and progress fills. NEVER use lime as a general accent or for text on a light ground. NEVER white text on lime (use `--k-go-ink`).
5. **ONE GO key per screen.** If two actions compete, the secondary is a white key.
6. **Plus Jakarta Sans** for all text, **Space Grotesk** for numerals, formulas, codes. Weight 800 carries headings and keys. NEVER add another typeface.
7. **Light and dark are both fully supported** through the tokens (`data-theme="dark"` on `<html>`). Dark is a lit-from-behind night mode, not an inversion. Every screen must be checked in both.
8. **Page ground is faint graph paper** (28px squares, `body.tk`). Content sits on white frames above it.
9. **No LCD/pixel displays, no glassmorphism, no neon, no decorative gradients, no emoji as icons.** Blur only on the dialog overlay.
10. **Entrance animations use `animation-fill-mode: backwards`, NEVER `both` or `forwards`** (they freeze `transform` and the key stops sinking on press).
11. **Honor `prefers-reduced-motion`** (the stylesheet does it globally; do not fight it).
12. **No em dash (the long dash) in any user-facing text.** Use a comma, colon or period.
13. UI text is short, direct, second person, starts with a verb on buttons ("Save", "Continue", "Start"). Empty states are the owl plus one sentence, never "No data". Error text says what to do, under the field, in red.

---

## 2. Setup (do this first)

1. Create `css/teorema-kit.css` with EXACTLY the stylesheet of section 10.
2. Create `js/teorema-kit.js` with EXACTLY the script of section 11. **In a React app (or any component framework) do NOT load it**: it manipulates the DOM directly and would fight the framework. Port its behavior into components and hooks as described in section 2b, keeping the same class names and the same behavior. Keep the file only as the behavioral reference.
3. Every HTML page starts like this (the inline theme script MUST come before the CSS so there is no flash):

```html
<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>App name</title>
<script>try{var t=localStorage.getItem('tk_theme');if(t)document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/teorema-kit.css">
</head>
<body class="tk">
  <nav class="tk-nav" aria-label="Main">…</nav>
  <main class="tk-main">…</main>
  <script src="js/teorema-kit.js"></script>
  <!-- optional, only if the folder is there: <script src="js/owl.js"></script> -->
</body>
</html>
```

4. Frameworks: the look lives in `css/teorema-kit.css` and its class names. Do not rewrite the look in a UI library (no Tailwind, MUI, shadcn, styled-components or CSS-in-JS on top). Components are thin wrappers that output these classes. The theme attribute stays on `<html>`. For React see section 2b.
5. Brand colors: to change the brand violet, change ONLY `--pm-violet`, `--pm-band`, `--pm-key-ink`, `--pm-violet-edge`, `--k-blue`, `--k-blue-edge` (light and the `[data-theme="dark"]` block) and keep contrast. Do not touch the rest of the token structure.

---

## 2b. React stack (when the owner asks for React, this is mandatory)

Use **React with TypeScript, built with Vite**, plain function components and hooks. Keep the kit's CSS as the single source of the look; React only produces markup with the kit's class names and owns the behavior.

1. **CSS:** copy `css/teorema-kit.css` verbatim to `src/styles/teorema-kit.css`, import it ONCE in `src/main.tsx`, then import the app's own `src/styles/app.css` after it. No CSS-in-JS, no Tailwind, no component library. In `index.html` keep the inline theme script, the font links and `<body class="tk">`, exactly as in section 2.
2. **Port the behavior of `js/teorema-kit.js` into `src/components/tk/`**, same class names, same behavior, no `data-tk-*` handlers:
   - `ThemeProvider` and `useTheme()`: read and write `localStorage tk_theme`, set `data-theme` on `document.documentElement`, expose `toggle`.
   - `ToastProvider` and `useToast()`: `toast(text, 'ok' | 'err' | 'info')`, a `.tk-toasts` container rendered by the provider, `.tk-toast` items with the icon chip, auto-dismiss about 3.2s, text rendered as a text child (never `dangerouslySetInnerHTML`).
   - `Dialog` component: renders `.tk-overlay.is-open > .tk-dialog` through a portal into `document.fullscreenElement ?? document.body`, locks body scroll, closes on Esc and on backdrop click, traps focus, restores focus to the opener, `role="dialog" aria-modal aria-labelledby`. The close button is `.tk-x`.
   - `Nav` component: `.tk-nav` with `NavLink`s from React Router (`.tk-nav__a`, `.is-on` from the active route, `aria-current="page"`), and the `.tk-nav__ind` indicator driven by CSS variables `--n` (number of tabs) and `--i` (active index) set via `style`, class `go` added after the first change so the first paint does not animate.
   - `Key`, `Card`, `Pill`, `Field`, `Switch`, `Tabs`, `Xp` components are optional thin wrappers; if you skip a wrapper, write the class names directly. Never put inline styles that duplicate kit rules.
   - `useReveal()` hook: IntersectionObserver that adds `.is-in` to elements with `data-reveal` (disabled under `prefers-reduced-motion`).
   - `OneOf` / segmented groups (day keys, tabs) are controlled components: state decides `.is-on` and `aria-pressed`.
3. **Entrance animations (`.tk-in`) must run once, on first mount only.** Do not put them on elements that re-mount on every render or on tab switches (use stable `key`s, keep the shell mounted, swap only the content). Never replay the header, nav or tab bar when the route changes.
4. **Routing:** React Router; one persistent layout component renders `Nav` and `<main className="tk-main">` and only the page inside changes. Give each screen a route (deep links work, reload keeps the screen).
5. **State and data:** keep server state in a query library (TanStack Query) and small UI state in hooks. Loading and empty states use the kit's `.tk-load` and `.tk-empty`, never a spinner library.
6. **Heavy imperative widgets (maps, charts, canvases):** create them inside `useEffect` with a ref, always clean up on unmount, create the instance ONCE (guard against React StrictMode running effects twice in development), and never re-create them because React state changed. Push updates into them through their own API, and keep their state out of React render when it changes many times per second.
7. **Accessibility:** buttons are `<button>`, links are `<a>`/`NavLink`, every icon-only control has an `aria-label`, focus ring comes from the kit (do not remove `outline`).
8. **Structure:** `src/components/tk/` (the ported kit pieces), `src/components/` (app components), `src/pages/`, `src/lib/`, `src/styles/`. Use TypeScript strict mode; run `tsc --noEmit` and the linter before every report.
9. **Verification is the same as section 13:** build and run the app (`vite`), look at it in a browser at 1440, 1024, 390 and 320 px in light and dark, press every key.

---

## 3. Layout and shell

- **Navigation (`nav.tk-nav`)** is ONE markup that becomes: a bottom bar up to 600px (pictures only, a sliding indicator), a narrow floating side panel 601 to 1179px (pictures only), a 256px floating side panel from 1180px (picture + name, logo on a violet block on top). Up to 7 tabs work best. Markup:

```html
<nav class="tk-nav" aria-label="Main">
  <a class="tk-nav__brand" href="/"><img class="tk-nav__word" src="assets/images/logo.svg" alt="Name"><img class="tk-nav__mark" src="assets/images/mark.svg" alt="Name"></a>
  <a class="tk-nav__a is-on" href="/learn"><img src="assets/images/tabs/learn.svg" alt=""><span>Learn</span></a>
  <a class="tk-nav__a" href="/practice"><img src="assets/images/tabs/practice.svg" alt=""><span>Practice</span></a>
  <i class="tk-nav__ind"></i>
</nav>
```
  The tab icons are **pictures** (illustrated, see section 8), never text-only on a phone. A page with no nav (login, onboarding) simply omits `<nav>` and `.tk-main` padding rules, use a centered `.tk-card--panel`.
- Content goes in `main.tk-main`. All main tab pages start their content at the SAME place (same distance from the side panel and the top). Do not give a page its own margin.
- Max readable line: 54 characters for paragraphs. Page width up to about 1100 to 1260px, centered inside `.tk-main`.
- Breakpoints that matter: 600, 1180. Every page MUST work from **320px to 1440px with no sideways scroll**. Long tables become stacked cards on a phone (label each cell with a small caption), never a sideways-scrolling table.
- Spacing: 56px between big sections on desktop (36 to 40 on phone), 18 to 20px between cards, 10 to 14px between keys, card padding 20px.

---

## 4. Components: use these classes, with this markup

**Keys** (`.tk-key`; modifiers `--violet --go --rose --sm --lg --ico --block`, state `.is-on`, `:disabled` or `.is-off`):
```html
<button class="tk-key">Cancel</button>
<button class="tk-key tk-key--violet">Save draft</button>
<button class="tk-key tk-key--go tk-key--lg">Start</button>
<button class="tk-key tk-key--rose">Delete</button>
<button class="tk-key tk-key--ico" aria-label="Catalog"><img src="assets/images/icon.svg" alt=""></button>
<div class="tk-keys" data-tk-one><!-- one lit key at a time --><button class="tk-key tk-key--sm is-on" aria-pressed="true">Mon</button><button class="tk-key tk-key--sm" aria-pressed="false">Tue</button></div>
```
Per-row repeated toggles (a "Show" on 30 rows) are plain text links (`.tk-link`), NOT 3D keys.

**Cards:** `.tk-card` (plain), `.tk-card--panel` (big), `.tk-card--lift` (presentation, rises on hover), `.tk-card--press` (clickable row/card, sinks like a key), `.tk-card--tint` (quiet), `.tk-fact` (flat small data plate, no volume), `.tk-plate` (violet plate with grid, for hero/headers, white text; owl inside uses `data-owl-theme="dark"`), `.tk-fig` (icon + big number stat card, put several in `.tk-grid`).
A clickable card MUST be `.tk-card--press` and focusable. NEVER dim a whole card with `opacity` for "inactive": dim its content only.

**Pills and LEDs:** `.tk-pill` (+ `--ok --warn --err --grey --plain`), `.tk-led` (+ `--off --pulse`). A status is a pill with a LED, never a colored bar on a card edge.

**Forms:** `.tk-label`, `.tk-input`, `.tk-select`, `.tk-textarea`, `.tk-input--code` (codes), `.tk-hint` (+ `.is-bad` for errors; also add `.is-bad` to the input), `.tk-switch` (an `<input type="checkbox" class="tk-switch">`).
```html
<div><label class="tk-label" for="n">Name</label><input class="tk-input" id="n"><p class="tk-hint">Letters only.</p></div>
```

**Progress:** `.tk-xp` > `.tk-xp__track` > `.tk-xp__fill` (`style="--xp:64%"`) plus `.tk-coin` for the next level; `.tk-segs` with `<i class="is-done|is-cur">` for steps.

**Tabs:** `.tk-tabs data-tk-one` containing `.tk-key` (the open one has `.is-on`). Leave room under keys inside a row that scrolls sideways (the stylesheet does).

**Dialog:** `.tk-overlay#id > .tk-dialog` with `.tk-dialog__head` (title with a 44px illustrated icon + `.tk-x` close button), body, `.tk-dialog__foot` (secondary white key, then the one GO key). Open with `TK.dialog.open('id')` or `data-tk-open="id"`; close with `data-tk-close`. Esc and backdrop click close it. The close button is ALWAYS `.tk-x` (44px, X turns 90deg on hover, sinks on press). In browser full screen, mount dialogs inside `document.fullscreenElement`.
```html
<div class="tk-overlay" id="dlg" role="dialog" aria-modal="true" aria-labelledby="dlgT"><div class="tk-dialog">
  <div class="tk-dialog__head"><h3 id="dlgT">Title</h3><button class="tk-x" data-tk-close aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
  …
  <div class="tk-dialog__foot"><button class="tk-key" data-tk-close>Cancel</button><button class="tk-key tk-key--go">Confirm</button></div>
</div></div>
```

**Toast:** `TK.toast('Saved', 'ok' | 'err' | 'info')`. Always `textContent`, never HTML from data.

**Speech bubble / empty / loading:** `.tk-bubble`, `.tk-empty` (owl + h3 + p), `.tk-load` (owl + `.tk-load__bar`, NO text). There is NO round spinner anywhere: loading is the owl (or, without the owl, only the sliding `.tk-load__bar`).

**Type helpers:** `.tk-h1 .tk-h2 .tk-h3 .tk-lede .tk-kicker .tk-muted .tk-num .tk-accent`. Numbers, math, codes: `.tk-num` (Space Grotesk, tabular).

**Motion helpers:** `.tk-in` (entrance, stagger with `style="--d:.06s"`), `data-reveal` (appears on scroll), `.tk-hop`, `.tk-float`. Do not animate text blocks continuously; decoration only.

---

## 5. Motion and effects (the budget)

| Effect | Value |
|---|---|
| Key sinks | `transform`/`box-shadow` 0.1s ease |
| Hover dim | `filter` 0.15s |
| Entrance | 0.5s `cubic-bezier(0.34, 1.56, 0.64, 1)`, `backwards`, stagger about 60ms |
| Scroll reveal | opacity + 18px, 0.5s, at 12% visible |
| Dialog | pop 0.3s elastic, overlay fade 0.18s |
| Toast | in 0.25s elastic, out 0.2s |
| XP fill | width 0.6s ease |
| Nav indicator | 0.38s `cubic-bezier(0.3, 1.35, 0.5, 1)` |

Rules: numbers change instantly except when the change IS the message (a streak counting up). Nothing glows, nothing pulses forever except a "live now" LED. Entrance animations run once on first paint; switching tabs inside a page must NOT replay the header or the tab bar. If the app is multi-page, make page changes feel continuous: `@view-transition { navigation: auto; }` plus keeping the nav markup cached so it is present on the first frame.

Optional sound (only if `teorema-kit/js/sfx.js` is provided): a short click on any press, a "correct" sound on a right answer; never autoplay, off with `localStorage bm_sound = "0"`.

---

## 6. The owl (only if its files are provided)

`data-owl="idle|happy|think|wrong|verify|load|sleep|streak"` on any element makes the owl (`js/owl.js` loads `js/mascot.js`). Sizes `.owl--xs/sm/md/lg` or `--ow`. On light grounds it is solid; on violet or dark plates add `data-owl-theme="dark"` (white outline). Accessories: `data-owl-look="book,glasses,pencil"`. Use it in: hero, empty states, loading, wrong answers (encouraging, never scolding), a short tip bubble, end of a task. At most one large owl per screen, at most one sentence of speech. If the owl files are missing, DO NOT draw a substitute mascot: omit it and use plain empty states.

---

## 7. Icons: illustrated, never line icons

Icons are solid shapes on a 64x64 grid with a **solid darker edge shifted 3px down** under every shape (the same idea as keys), plus an occasional tiny sparkle. Palette: violet `#3F236E #5B2FB3 #7C58D1`, lavender `#B49AE8 #CFC4E8`, violet edge `#2C1952`; lime `#7BB403` edge `#4F7A00`; gold `#FFD23F` edge `#C98600`; orange `#FF8A12` edge `#C9520A`; white-lavender `#F1ECFA` edge `#B7A9DA`. Sizes: 26px inside keys, 32 to 34px in navigation, 44px in dialog titles, 52 to 60px in stat cards, 72 to 88px on presentation cards, 124px+ in empty states. NEVER use emoji or a line-icon library for UI icons. If `teorema-kit/tools/icons.py` is available, generate new icons with it (copy an example, change shapes and colors). Otherwise write SVGs by hand following this rule.

---

## 8. Tokens at a glance (full values are in the stylesheet)

Light: paper `#F5F3FA`, grid `#E9E4F2`, face `#FFFFFF`, tint `#EDE7F8`, line `#DDD6EA`, line-2 `#C9BFE0`, edge `#CFC6E3`, ink `#1E1631`, ink-2 `#5B4F74`, violet `#3F236E`, violet-live `#5A31A6`, GO `#7CB800` (edge `#4C7A00`, ink `#14200A`), readable green `#4B7A0A`, red `#BF3D29`, gold `#FFD23F`.
Dark: paper `#1B1428`, face `#241B35`, tint `#33264D`, line `#3A2E52`, edge `#0F0A18`, ink `#ECE7F6`, violet `#6C47BC`, GO `#8CC81E`.
Shape: field 12px, key 14px (large 16), card 20px (small 18), panel 22px, dialog 24px, pill full; line 1.5px; edges 3/4 (keys), 5 (cards), 6 (panels, dialogs).
Type: headings 800, tracking -0.025 to -0.035em, line-height 1.04 to 1.1; body 1rem / 1.5 to 1.55; minimum text 0.72rem; touch targets at least 38px (44 preferred).
Status colors have fixed jobs: green = good/active, amber = in progress/attention, rose = problem/destructive, grey = off. Never decorative.

---

## 9. Optional assets (a `teorema-kit/` folder next to this file)

If present, use instead of inventing: `assets/images/` (logo, owl, tab icons, gamification icons, class icons), `js/owl.js` + `js/mascot.js` (owl), `js/sfx.js` + `assets/sounds/` (sounds), `tools/icons.py` (icon generator), `index.html` (a live demo of every component: open it with `python -m http.server` and look at it before building). If it is not present, build everything from this file alone; do not fabricate assets that look like the owl.

---

## 10. FILE `css/teorema-kit.css` (write verbatim)

```css
/* ============================================================
   Teorema kit: stilul platformei Teorema, scos din cod si facut portabil
   ============================================================
   Un singur fisier, fara dependente. Clasele incep cu tk-, tokenii pastreaza
   numele din platforma (--pm-*, --k-go*), ca sa poti compara cu codul original.

   Cele sapte reguli (mai pe larg in STYLE-GUIDE.md):
   1. Orice suprafata e un cadru: fata alba, linie de 1,5px, colturi mari si o
      MUCHIE PLINA mai inchisa dedesubt (box-shadow 0 Npx 0 0), nu umbra moale.
   2. Orice se apasa e o tasta: in repaus sta pe muchie, la hover doar se
      intuneca putin (filter), la apasare coboara pe muchie (translateY = muchia).
   3. Violetul e culoarea marcii, verdele (lime) are un singur job: tasta GO
      (una pe ecran), LED-urile si progresul.
   4. Textul e Plus Jakarta Sans, cifrele si formulele Space Grotesk. Greutatea
      tine ierarhia (800 pentru titluri si taste).
   5. Deschis si inchis sunt tokenizate complet; inchis nu e o inversare.
   6. Miscarea e de hardware: intrari scurte cu fill-mode `backwards` (nu `both`,
      altfel tasta nu mai coboara), nimic nu straluceste, totul se opreste la
      prefers-reduced-motion.
   7. Bufnita si iconitele ilustrate poarta personalitatea; textul e scurt.
   ============================================================ */

/* ---------- 1. Tokeni ---------- */
:root {
  --tk-font: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
  --tk-font-num: 'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif;   /* cifre, formule, coduri */
  --tk-font-lcd: 'Doto', monospace;                                              /* optional: doar afisaje de cifre */

  /* culori de marca si suprafete (aceleasi nume ca in premium.css) */
  --pm-violet: #3F236E;          /* marca: pasta, panouri violet, tasta apasata */
  --pm-violet-edge: #1F1035;     /* muchia de sub o suprafata violet */
  --pm-band: #3F236E;
  --pm-key-ink: #3F236E;         /* textul tastelor albe */
  --pm-ink: #1E1631;             /* text */
  --pm-ink-2: #5B4F74;           /* text secundar */
  --pm-line: #DDD6EA;            /* linia cardurilor */
  --pm-line-2: #C9BFE0;          /* linia tastelor si a campurilor */
  --pm-edge: #CFC6E3;            /* muchia plina de sub carduri si taste albe */
  --pm-face: #FFFFFF;            /* fata cardurilor */
  --pm-tint: #EDE7F8;            /* suprafata linistita: placi, tab-uri, pastile */
  --pm-paper: #F5F3FA;           /* fundalul paginii */
  --pm-grid: #E9E4F2;            /* liniile hartiei milimetrice */
  --pm-lime: #7BB403;            /* verdele marcii (umpleri, LED-uri, progres) */
  --pm-lime-edge: #4F7A00;
  --pm-lime-ink: #1E1631;
  --pm-lav: #CFC4E8;
  --pm-track: #E3DDF0;           /* santul unei bare de progres */

  --k-blue: #5A31A6;             /* violetul "viu": tasta activa, accente */
  --k-blue-edge: #3A1F70;
  --k-go: #7CB800;               /* tasta GO: o singura data pe ecran */
  --k-go-edge: #4C7A00;
  --k-go-ink: #14200A;
  --k-green: #4B7A0A;            /* verdele CITIBIL (text, bife) */
  --k-red: #BF3D29;
  --k-orange: #DE6A1E;

  /* stari (pastila, toast, avertisment): fond + text */
  --tk-ok-bg: #E3F3C2;   --tk-ok-ink: #3F6908;
  --tk-err-bg: #FBE0E4;  --tk-err-ink: #C2253F;
  --tk-warn-bg: #FFE6B0; --tk-warn-ink: #7A4B00;
  --tk-info-bg: #EDE7F8; --tk-info-ink: #5A31A6;
  --tk-gold: #FFD23F;    --tk-gold-edge: #C99600;

  /* tasta oprita: pastreaza volumul, doar mai stinsa */
  --tk-off-face: #ECEAF1; --tk-off-edge: #CFCBDA; --tk-off-ink: #655F7E;

  /* forma */
  --tk-r-field: 12px;   /* campuri, taste mici */
  --tk-r-key: 14px;     /* taste */
  --tk-r-card: 20px;    /* carduri */
  --tk-r-panel: 22px;   /* panouri mari, dialoguri (24px) */
  --tk-line: 1.5px;
  --tk-edge-key: 4px;   /* muchia unei taste */
  --tk-edge-card: 5px;  /* muchia unui card */
  --tk-edge-panel: 6px; /* muchia unui panou mare */

  /* miscare */
  --tk-ease: cubic-bezier(0.34, 1.56, 0.64, 1);   /* usor elastic, pentru intrari si sarituri */
  --tk-t-press: 0.1s;
}

[data-theme="dark"] {
  --pm-violet: #6C47BC;
  --pm-violet-edge: #2A1752;
  --pm-band: #33225A;
  --pm-key-ink: #D5C6F5;
  --pm-ink: #ECE7F6;
  --pm-ink-2: #A99DC2;
  --pm-line: #3A2E52;
  --pm-line-2: #4A3C68;
  --pm-edge: #0F0A18;
  --pm-face: #241B35;
  --pm-tint: #33264D;
  --pm-paper: #1B1428;
  --pm-grid: #2A2040;
  --pm-lime: #8CC81E;
  --pm-lime-edge: #3F6B00;
  --pm-lime-ink: #101A06;
  --pm-lav: #B9AAD8;
  --pm-track: #33264D;

  --k-blue: #8B66DC;
  --k-blue-edge: #3F2578;
  --k-go: #8CC81E;
  --k-go-edge: #3F6B00;
  --k-go-ink: #101A06;
  --k-green: #9CCB3B;
  --k-red: #EE7560;
  --k-orange: #F08A3C;

  --tk-ok-bg: #2A3A12;   --tk-ok-ink: #B6E83A;
  --tk-err-bg: #3E1722;  --tk-err-ink: #FF8FA3;
  --tk-warn-bg: #4A3512; --tk-warn-ink: #FFD58A;
  --tk-info-bg: #33264D; --tk-info-ink: #CDBFF0;

  --tk-off-face: #2A2140; --tk-off-edge: #120C1E; --tk-off-ink: #9C91B8;
}

/* ---------- 2. Baza ---------- */
.tk, .tk *, .tk *::before, .tk *::after { box-sizing: border-box; }
body.tk {
  margin: 0;
  font-family: var(--tk-font);
  color: var(--pm-ink);
  background-color: var(--pm-paper);
  /* hartie milimetrica: patrate de 28px, foarte slabe */
  background-image:
    linear-gradient(var(--pm-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--pm-grid) 1px, transparent 1px);
  background-size: 28px 28px;
  -webkit-font-smoothing: antialiased;
  line-height: 1.5;
}
.tk ::selection { background: var(--pm-lime); color: var(--pm-lime-ink); }
.tk h1, .tk h2, .tk h3, .tk p { margin: 0; }
.tk h1, .tk h2, .tk h3 { font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; }
.tk-h1, .tk-h2, .tk-h3 { font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; }
.tk-h1 { font-size: clamp(2.3rem, 4.8vw, 4rem); letter-spacing: -0.035em; line-height: 1.04; }
.tk-h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); }
.tk-h3 { font-size: 1.55rem; letter-spacing: -0.025em; }
.tk-lede { font-size: clamp(1.02rem, 1.5vw, 1.2rem); line-height: 1.55; color: var(--pm-ink-2); max-width: 54ch; }
.tk-kicker { font-size: 0.74rem; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--pm-ink-2); }
.tk-muted { color: var(--pm-ink-2); }
.tk-num { font-family: var(--tk-font-num); font-weight: 700; font-variant-numeric: tabular-nums lining-nums; }   /* cifre, formule, coduri */
.tk-accent { color: var(--pm-violet); }
[data-theme="dark"] .tk-accent { color: #CDBBF2; }

/* focus la tastatura: acelasi inel peste tot */
.tk :is(a, button, input, select, textarea, summary, [tabindex]):focus-visible { outline: 2px solid var(--pm-violet); outline-offset: 3px; }
[data-theme="dark"] .tk :is(a, button, input, select, textarea, summary, [tabindex]):focus-visible { outline-color: #A98BF0; }

/* ---------- 3. Tasta (tasta 3D) ----------
   Marimea si forma stau DOAR in regula de repaus: o regula de hover care le-ar repeta ar bate
   modificatorii (--lg, --sm) si tasta si-ar schimba marimea. La hover se repeta fiecare
   proprietate de CULOARE, ca o regula mai veche sa nu strecoare alta culoare. */
.tk-key {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  min-height: 48px; padding: 0 22px;
  border: var(--tk-line) solid var(--pm-line-2); border-radius: var(--tk-r-key);
  background: var(--pm-face); color: var(--pm-key-ink);
  font-family: inherit; font-size: 1rem; font-weight: 800; line-height: 1.1; text-align: center; text-decoration: none;
  cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;
  box-shadow: 0 var(--tk-edge-key) 0 0 var(--pm-edge);
  transition: transform var(--tk-t-press) ease, box-shadow var(--tk-t-press) ease, filter 0.15s ease;
}
.tk-key:hover { border-color: var(--pm-line-2); background: var(--pm-face); color: var(--pm-key-ink); filter: brightness(0.95); }
.tk-key:active { transform: translateY(var(--tk-edge-key)); box-shadow: 0 0 0 0 var(--pm-edge); }
.tk-key > img, .tk-key > svg { flex: none; width: 26px; height: 26px; display: block; }
.tk-key--ico { padding: 0; width: 48px; }                       /* tasta doar cu pictograma */
.tk-key--sm { min-height: 38px; padding: 0 14px; border-radius: var(--tk-r-field); font-size: 0.9rem; --tk-edge-key: 3px; }
.tk-key--lg { min-height: 56px; padding: 0 28px; border-radius: 16px; font-size: 1.08rem; }
.tk-key--block { display: flex; width: 100%; }

/* violet: tasta de marca (actiune importanta, dar nu GO) */
.tk-key--violet, .tk-key--violet:hover { border-color: var(--pm-violet-edge); background: var(--pm-violet); color: #fff; }
.tk-key--violet { box-shadow: 0 var(--tk-edge-key) 0 0 var(--pm-violet-edge); }
.tk-key--violet:active { box-shadow: 0 0 0 0 var(--pm-violet-edge); }

/* GO: tasta care porneste sau confirma. UNA singura pe ecran. Fata lime, text inchis (alb pe lime are 2,3:1). */
.tk-key--go, .tk-key--go:hover { border-color: var(--k-go-edge); background: var(--k-go); color: var(--k-go-ink); }
.tk-key--go { box-shadow: 0 var(--tk-edge-key) 0 0 var(--k-go-edge); }
.tk-key--go:active { box-shadow: 0 0 0 0 var(--k-go-edge); }

/* primejdie (stergere): trandafiriu, tot cu muchie */
.tk-key--rose, .tk-key--rose:hover { border-color: #E6A6B1; background: var(--tk-err-bg); color: var(--tk-err-ink); }
.tk-key--rose { box-shadow: 0 var(--tk-edge-key) 0 0 #E6A6B1; }
.tk-key--rose:active { box-shadow: 0 0 0 0 #E6A6B1; }
[data-theme="dark"] .tk-key--rose, [data-theme="dark"] .tk-key--rose:hover { border-color: #6B2A39; }
[data-theme="dark"] .tk-key--rose { box-shadow: 0 var(--tk-edge-key) 0 0 #1F0A10; }

/* aprinsa (selectata, ca in filtre): violet cu un LED lime in colt */
.tk-key.is-on, .tk-key.is-on:hover { border-color: var(--pm-violet-edge); background: var(--pm-violet); color: #fff; }
.tk-key.is-on { box-shadow: 0 var(--tk-edge-key) 0 0 var(--pm-violet-edge); }
.tk-key.is-on:active { box-shadow: 0 0 0 0 var(--pm-violet-edge); }

/* oprita: pastreaza volumul si muchia, doar mai stinsa, nu se misca */
.tk-key:disabled, .tk-key.is-off, .tk-key:disabled:hover, .tk-key.is-off:hover {
  border-color: var(--tk-off-edge); background: var(--tk-off-face); color: var(--tk-off-ink);
  box-shadow: 0 var(--tk-edge-key) 0 0 var(--tk-off-edge); filter: none; transform: none; cursor: not-allowed;
}

/* link simplu: pentru comutatoare repetate pe fiecare rand (nu sunt taste 3D) */
.tk-link { color: var(--pm-key-ink); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; background: none; border: 0; padding: 0; font: inherit; font-weight: 700; }
.tk-link:hover { color: var(--pm-key-ink); filter: brightness(0.8); }
[data-theme="dark"] .tk-link, [data-theme="dark"] .tk-link:hover { color: #CDBBF2; }

/* ---------- 4. Cardul si panoul ---------- */
.tk-card {
  background: var(--pm-face); color: var(--pm-ink);
  border: var(--tk-line) solid var(--pm-line); border-radius: var(--tk-r-card);
  box-shadow: 0 var(--tk-edge-card) 0 0 var(--pm-edge);
  padding: 20px;
}
.tk-card--panel { border-radius: var(--tk-r-panel); box-shadow: 0 var(--tk-edge-panel) 0 0 var(--pm-edge); padding: 26px 24px; }
/* card care se ridica la hover (carduri de prezentare) */
.tk-card--lift { transition: transform 0.15s ease, box-shadow 0.15s ease; }
.tk-card--lift:hover { transform: translateY(-3px); box-shadow: 0 calc(var(--tk-edge-card) + 3px) 0 0 var(--pm-edge); }
/* card care se apasa ca o tasta (randuri de lista, carduri pe care dai click) */
.tk-card--press { cursor: pointer; transition: transform var(--tk-t-press) ease, box-shadow var(--tk-t-press) ease, background-color 0.15s ease, border-color 0.15s ease; }
.tk-card--press:hover { background: color-mix(in srgb, var(--pm-tint) 45%, var(--pm-face)); border-color: var(--pm-line-2); }
.tk-card--press:active { transform: translateY(3px); box-shadow: 0 2px 0 0 var(--pm-edge); }
/* card linistit: fata tinta, aceeasi muchie */
.tk-card--tint { background: var(--pm-tint); }

/* placa de date fara volum: un fapt scurt (Tara, E-mail ...). Plata, doar o linie. */
.tk-fact { display: flex; align-items: center; gap: 12px; padding: 12px 14px; background: var(--pm-tint); border: 1px solid var(--pm-line); border-radius: 14px; }
.tk-fact b { display: block; font-size: 0.72rem; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: var(--pm-ink-2); }
.tk-fact span { font-weight: 700; }

/* placa violet cu hartie milimetrica (hero, antet de clasa) */
.tk-plate {
  position: relative; overflow: hidden; color: #fff;
  background-color: var(--pm-band);
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 28px 28px;
  border: var(--tk-line) solid var(--pm-violet-edge); border-radius: var(--tk-r-panel);
  box-shadow: 0 6px 0 0 var(--pm-violet-edge);
  padding: 28px;
}

/* ---------- 5. Pastila, LED, eticheta ---------- */
.tk-pill {
  display: inline-flex; align-items: center; gap: 8px; padding: 4px 12px;
  border-radius: 999px; border: var(--tk-line) solid var(--pm-line); background: var(--pm-tint);
  font-size: 0.74rem; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: var(--pm-violet); white-space: nowrap;
}
[data-theme="dark"] .tk-pill { color: #CDBBF2; }
.tk-pill--ok   { background: var(--tk-ok-bg);   border-color: transparent; color: var(--tk-ok-ink); }
.tk-pill--err  { background: var(--tk-err-bg);  border-color: transparent; color: var(--tk-err-ink); }
.tk-pill--warn { background: var(--tk-warn-bg); border-color: transparent; color: var(--tk-warn-ink); }
.tk-pill--grey { background: var(--tk-off-face); color: #5F5878; }
[data-theme="dark"] .tk-pill--grey { color: #B7ABD0; }
.tk-pill--plain { text-transform: none; letter-spacing: 0; font-size: 0.82rem; }
.tk-led { flex: none; width: 9px; height: 9px; border-radius: 50%; background: var(--pm-lime); box-shadow: 0 0 0 3px color-mix(in srgb, var(--pm-lime) 28%, transparent); }
.tk-led--off { background: #A9A3B8; box-shadow: none; }
.tk-led--pulse { animation: tk-pulse 2s ease-in-out infinite; }
@keyframes tk-pulse { 50% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--pm-lime) 12%, transparent); } }

/* ---------- 6. Campuri ---------- */
.tk-label { display: block; margin-bottom: 7px; font-size: 0.82rem; font-weight: 800; color: var(--pm-ink-2); }
.tk-input, .tk-select, .tk-textarea {
  display: block; width: 100%; min-height: 48px; padding: 0 14px;
  border: var(--tk-line) solid var(--pm-line-2); border-radius: var(--tk-r-field);
  background: var(--pm-face); color: var(--pm-ink);
  font-family: inherit; font-size: 1rem; font-weight: 600;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.tk-textarea { min-height: 110px; padding: 12px 14px; resize: vertical; line-height: 1.5; }
.tk-input::placeholder, .tk-textarea::placeholder { color: color-mix(in srgb, var(--pm-ink-2) 88%, transparent); font-weight: 500; }
.tk-input:focus, .tk-select:focus, .tk-textarea:focus { outline: none; border-color: var(--pm-violet); box-shadow: 0 0 0 3px color-mix(in srgb, var(--pm-violet) 20%, transparent); }
.tk-input.is-bad { border-color: var(--k-red); box-shadow: 0 0 0 3px color-mix(in srgb, var(--k-red) 16%, transparent); }
.tk-select { appearance: none; padding-right: 40px; cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235B4F74' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 14px center; background-size: 16px; }
.tk-hint { margin-top: 6px; font-size: 0.82rem; color: var(--pm-ink-2); }
.tk-hint.is-bad { color: var(--k-red); font-weight: 700; }
/* camp cu cifre/cod: Space Grotesk, litere mari */
.tk-input--code { font-family: var(--tk-font-num); font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; text-align: center; font-size: 1.2rem; }

/* comutator cu glisare 3D (checkbox) */
.tk-switch { appearance: none; -webkit-appearance: none; position: relative; flex: none; width: 54px; height: 30px; margin: 0; border-radius: 999px; cursor: pointer;
  background: var(--pm-track); border: var(--tk-line) solid var(--pm-line-2);
  box-shadow: inset 0 3px 4px rgba(30, 22, 49, 0.18); transition: background-color 0.2s ease, border-color 0.2s ease; }
.tk-switch::after { content: ''; position: absolute; left: 2px; top: 2px; width: 22px; height: 22px; border-radius: 50%;
  background: var(--pm-face); border: var(--tk-line) solid var(--pm-line-2); box-shadow: 0 2px 0 0 var(--pm-edge);
  transition: transform 0.22s var(--tk-ease); }
.tk-switch:checked { background: var(--pm-lime); border-color: var(--pm-lime-edge); }
.tk-switch:checked::after { transform: translateX(24px); border-color: var(--pm-lime-edge); box-shadow: 0 2px 0 0 var(--pm-lime-edge); }
.tk-switch:disabled { opacity: 0.5; cursor: not-allowed; }

/* ---------- 7. Progres ---------- */
/* bara de XP: sant afundat, umplutura lime cu lumina sus si muchie inchisa jos, moneda urmatorului nivel */
.tk-xp { display: flex; align-items: center; gap: 10px; }
.tk-xp__track { position: relative; flex: 1; height: 20px; border-radius: 999px; overflow: hidden; background: var(--pm-track);
  box-shadow: inset 0 3px 4px rgba(30, 22, 49, 0.22), 0 2px 0 rgba(255, 255, 255, 0.7); }
[data-theme="dark"] .tk-xp__track { box-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.5), 0 2px 0 rgba(255, 255, 255, 0.06); }
.tk-xp__fill { position: absolute; left: 0; top: 0; bottom: 0; width: var(--xp, 0%); border-radius: 999px; transition: width 0.6s ease;
  /* jos o fasie mai inchisa de 4px (volumul), sus o linie de lumina */
  background: linear-gradient(0deg, rgba(60, 100, 0, 0.55) 0 4px, transparent 4px), linear-gradient(180deg, #B6E83A 0%, #8FC90A 55%, #7BB403 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55); }
.tk-xp__fill::after { content: ''; position: absolute; left: 8px; right: 8px; top: 3px; height: 5px; border-radius: 999px; background: rgba(255, 255, 255, 0.5); }
.tk-coin { flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: var(--pm-violet); color: #fff;
  font-weight: 800; font-size: 0.95rem; font-variant-numeric: tabular-nums; border: 3px solid var(--tk-gold); box-shadow: 0 3px 0 var(--tk-gold-edge), inset 0 2px 0 rgba(255, 255, 255, 0.25); }
.tk-xp--lg .tk-xp__track { height: 26px; } .tk-xp--lg .tk-coin { width: 42px; height: 42px; font-size: 1.1rem; }

/* segmente: pasii unui parcurs (gata = lime, curent = violet) */
.tk-segs { display: flex; gap: 6px; }
.tk-segs > i { flex: 1; height: 10px; border-radius: 999px; background: var(--pm-track); box-shadow: inset 0 2px 2px rgba(30, 22, 49, 0.15); transition: background-color 0.3s ease; }
.tk-segs > i.is-done { background: var(--pm-lime); box-shadow: inset 0 -2px 0 rgba(60, 100, 0, 0.45); }
.tk-segs > i.is-cur { background: var(--pm-violet); }

/* ---------- 8. Taburi si grupuri de chei ---------- */
.tk-tabs { display: flex; gap: 8px; padding: 10px 10px 14px; overflow-x: auto; scrollbar-width: none;   /* loc sub taste pentru muchie: un rand care deruleaza lateral taie in jos */
  background: var(--pm-tint); border: var(--tk-line) solid var(--pm-line); border-radius: 18px; box-shadow: 0 var(--tk-edge-card) 0 0 var(--pm-edge); }
.tk-tabs::-webkit-scrollbar { display: none; }
.tk-tabs .tk-key { min-height: 40px; min-width: 96px; }
.tk-tabs .tk-key.is-on, .tk-tabs .tk-key.is-on:hover { background: var(--pm-violet); color: #fff; border-color: var(--pm-violet-edge); }
.tk-keys { display: flex; flex-wrap: wrap; gap: 10px; }

/* ---------- 9. Dialogul si toast-ul ---------- */
.tk-overlay { position: fixed; inset: 0; z-index: 1000; display: none; align-items: center; justify-content: center; padding: 18px;
  background: rgba(30, 22, 49, 0.55); backdrop-filter: blur(4px); }   /* blur doar pe suprapuneri */
.tk-overlay.is-open { display: flex; animation: tk-fade 0.18s ease; }
.tk-dialog { width: min(520px, 100%); max-height: calc(100dvh - 36px); overflow: auto; padding: 22px 22px 24px;
  background: var(--pm-face); color: var(--pm-ink); border: var(--tk-line) solid var(--pm-line); border-radius: 24px;
  box-shadow: 0 var(--tk-edge-panel) 0 0 var(--pm-edge); animation: tk-pop 0.3s var(--tk-ease); }
.tk-dialog__head { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 14px; }
.tk-dialog__head h3 { font-size: 1.3rem; display: flex; align-items: center; gap: 12px; }
.tk-dialog__head h3 img { width: 44px; height: 44px; }
.tk-dialog__foot { display: flex; gap: 12px; justify-content: flex-end; flex-wrap: wrap; margin-top: 22px; }
/* tasta de inchidere: aceeasi pe tot site-ul (44px, X-ul se roteste la hover) */
.tk-x { flex: none; width: 44px; height: 44px; display: grid; place-items: center; padding: 0; cursor: pointer;
  background: var(--pm-face); color: var(--pm-key-ink); border: var(--tk-line) solid var(--pm-line-2); border-radius: 14px; box-shadow: 0 4px 0 0 var(--pm-edge);
  transition: transform var(--tk-t-press) ease, box-shadow var(--tk-t-press) ease, background-color 0.15s ease; }
.tk-x svg { width: 18px; height: 18px; transition: transform 0.2s ease; }
.tk-x:hover { background: var(--pm-tint); color: var(--pm-key-ink); border-color: var(--pm-line-2); }
.tk-x:hover svg { transform: rotate(90deg); }
.tk-x:active { transform: translateY(4px); box-shadow: 0 0 0 0 var(--pm-edge); }

.tk-toasts { position: fixed; right: 20px; bottom: 20px; z-index: 100000; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
.tk-toast { display: flex; align-items: center; gap: 12px; max-width: 340px; padding: 11px 16px 11px 12px; pointer-events: all;
  background: var(--pm-face); color: var(--pm-ink); border: var(--tk-line) solid var(--pm-line); border-radius: 16px; box-shadow: 0 4px 0 var(--pm-edge);
  font-size: 0.9rem; font-weight: 700; line-height: 1.35; animation: tk-toast-in 0.25s var(--tk-ease); --tt-bg: var(--tk-info-bg); --tt-ink: var(--tk-info-ink); }
.tk-toast > i { flex: none; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 10px; background: var(--tt-bg); color: var(--tt-ink); font-style: normal; font-weight: 800; }
.tk-toast--ok { --tt-bg: var(--tk-ok-bg); --tt-ink: var(--tk-ok-ink); }
.tk-toast--err { --tt-bg: var(--tk-err-bg); --tt-ink: var(--tk-err-ink); }
.tk-toast.is-hiding { animation: tk-toast-out 0.2s ease forwards; }
@keyframes tk-toast-in { from { opacity: 0; transform: translateY(12px) scale(0.96); } }
@keyframes tk-toast-out { to { opacity: 0; transform: translateX(16px); } }

/* ---------- 10. Bufnita: balon, scena, incarcare ---------- */
.owl { display: block; flex: none; width: var(--ow, 140px); aspect-ratio: 300 / 270; pointer-events: none; }   /* umplut de js/owl.js dupa data-owl */
.owl svg { display: block; width: 100%; height: 100%; overflow: visible; }
.owl--xs { --ow: 84px; } .owl--sm { --ow: 108px; } .owl--md { --ow: 140px; } .owl--lg { --ow: 190px; }
.owl.is-owl { animation: tk-owl-in 0.6s var(--tk-ease) backwards; }
@keyframes tk-owl-in { from { opacity: 0; transform: translateY(14px) scale(0.7); } }
.tk-bubble { position: relative; display: flex; flex-direction: column; gap: 3px; padding: 14px 18px; max-width: 320px;
  background: var(--pm-face); color: var(--pm-ink); border: var(--tk-line) solid var(--pm-line); border-radius: 18px; box-shadow: 0 4px 0 0 var(--pm-edge); }
.tk-bubble::after { content: ''; position: absolute; right: -9px; bottom: 16px; width: 16px; height: 16px; background: var(--pm-face);
  border-right: var(--tk-line) solid var(--pm-line); border-top: var(--tk-line) solid var(--pm-line); transform: rotate(45deg); }
.tk-bubble--left::after { right: auto; left: -9px; transform: rotate(-135deg); }
.tk-bubble b { font-size: 1.05rem; font-weight: 800; letter-spacing: -0.01em; }
.tk-bubble span { font-size: 0.92rem; color: var(--pm-ink-2); }
/* stare goala: bufnita si cateva cuvinte, nu un patrat cu pictograma */
.tk-empty { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 20px; text-align: center; }
.tk-empty h3 { font-size: 1.2rem; } .tk-empty p { color: var(--pm-ink-2); max-width: 36ch; }
/* incarcare: bufnita si o bara care aluneca, fara text */
.tk-load { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 36px 20px; }
.tk-load__bar { position: relative; width: 150px; height: 8px; border-radius: 999px; overflow: hidden; background: var(--pm-track); box-shadow: inset 0 2px 2px rgba(30, 22, 49, 0.18); }
.tk-load__bar::after { content: ''; position: absolute; top: 0; bottom: 0; width: 45%; border-radius: 999px; background: var(--pm-lime); animation: tk-slide 1.15s ease-in-out infinite; }
@keyframes tk-slide { from { left: -45%; } to { left: 100%; } }

/* cifra cu pictograma (statistici): pictograma ilustrata in stanga, cifra mare */
.tk-fig { display: flex; align-items: center; gap: 16px; padding: 16px 22px 16px 16px;
  background: var(--pm-face); border: var(--tk-line) solid var(--pm-line); border-radius: var(--tk-r-card); box-shadow: 0 var(--tk-edge-card) 0 0 var(--pm-edge); }
.tk-fig > img { flex: none; width: 60px; height: 60px; }
.tk-fig div { display: flex; flex-direction: column; min-width: 0; }
.tk-fig b { font-size: 2rem; font-weight: 800; line-height: 1.05; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.tk-fig span { font-size: 0.95rem; font-weight: 600; line-height: 1.3; color: var(--pm-ink-2); }
.tk-grid { display: grid; gap: 18px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }

/* ---------- 11. Cadrul aplicatiei: panou lateral / bara de jos ----------
   O singura structura (nav.tk-nav cu a.tk-nav__a > img + span):
   - de la 1180px: panou alb plutitor in stanga, sigla pe bloc violet, pictograma + nume
   - 601 la 1179px: acelasi panou, doar pictograme
   - pana la 600px: bara de jos cu un indicator care aluneca la tabul curent (--i = indexul)
   Pagina pune <main class="tk-main"> si primeste padding-ul panoului. */
:root { --tk-gap: 14px; --tk-side-w: 84px; --tk-bar-h: 70px; --tk-side-off: calc(var(--tk-side-w) + var(--tk-gap) * 2); }
@media (min-width: 1180px) { :root { --tk-side-w: 256px; } }
.tk-nav { --n: 7; }
.tk-nav__brand { display: grid; place-items: center; height: 56px; border-radius: 14px; background: var(--pm-band); box-shadow: 0 3px 0 0 var(--pm-violet-edge); color: #fff; font-weight: 800; letter-spacing: -0.02em; }
.tk-nav__brand img { height: 26px; width: auto; display: block; }
.tk-nav__brand .tk-nav__mark { display: none; height: 34px; }   /* doar bufnita: panoul ingust */
.tk-nav__a { position: relative; display: flex; align-items: center; gap: 12px; min-height: 46px; padding: 0 12px; border-radius: 14px; color: var(--pm-ink); font-weight: 800; font-size: 0.98rem; text-decoration: none;
  border: var(--tk-line) solid transparent; transition: background-color 0.15s ease, transform var(--tk-t-press) ease; }
.tk-nav__a img { flex: none; width: 32px; height: 32px; object-fit: contain; transition: transform 0.18s var(--tk-ease); }
.tk-nav__a:hover { background: color-mix(in srgb, var(--pm-tint) 60%, transparent); }
.tk-nav__a:hover img { transform: scale(1.08); }
.tk-nav__a.is-on { background: var(--pm-tint); border-color: var(--pm-line-2); box-shadow: 0 3px 0 var(--pm-edge); }
.tk-nav__a.is-on:active { transform: translateY(3px); box-shadow: 0 0 0 var(--pm-edge); }
.tk-nav__ind { display: none; }

@media (min-width: 601px) {
  .tk-nav { position: fixed; z-index: 300; left: var(--tk-gap); top: var(--tk-gap); bottom: calc(var(--tk-gap) + 5px); width: var(--tk-side-w);
    display: flex; flex-direction: column; gap: 6px; padding: 10px; overflow-y: auto; scrollbar-width: none;
    background: var(--pm-face); border: var(--tk-line) solid var(--pm-line); border-radius: var(--tk-r-panel); box-shadow: 0 5px 0 0 var(--pm-edge); }
  .tk-nav__brand { margin-bottom: 8px; }
  .tk-main { padding: 18px 28px 40px calc(var(--tk-side-off) + 28px); }
}
@media (min-width: 601px) and (max-width: 1179px) {
  .tk-nav__a { justify-content: center; padding: 0; } .tk-nav__a span { display: none; }
  .tk-nav__brand .tk-nav__word { display: none; }
  .tk-nav__brand .tk-nav__mark { display: block; }
}
@media (max-width: 600px) {
  .tk-nav { position: fixed; z-index: 300; left: 0; right: 0; bottom: 0; display: flex; height: calc(var(--tk-bar-h) + env(safe-area-inset-bottom, 0px)); padding: 8px 6px env(safe-area-inset-bottom, 0px);
    background: var(--pm-face); border-top: var(--tk-line) solid var(--pm-line); }
  .tk-nav::after { content: ''; position: absolute; left: 0; right: 0; top: 100%; height: 160px; background: var(--pm-face); pointer-events: none; }   /* iPhone: nimic nu se vede sub bara */
  .tk-nav__brand, .tk-nav__a span { display: none; }
  .tk-nav__a { position: relative; z-index: 1; flex: 1; min-width: 0; height: 54px; justify-content: center; padding: 0; }
  .tk-nav__a.is-on { background: none; border-color: transparent; box-shadow: none; }
  .tk-nav__a.is-on img { transform: scale(1.14); }
  .tk-nav__ind { display: block; position: absolute; left: 6px; top: 8px; width: calc((100% - 12px) / var(--n)); height: 54px; border: var(--tk-line) solid var(--pm-line-2); border-radius: 16px;
    background: var(--pm-tint); box-shadow: 0 3px 0 var(--pm-edge); transform: translateX(calc(var(--i, 0) * 100%)); pointer-events: none; }
  .tk-nav__ind.go { transition: transform 0.38s cubic-bezier(0.3, 1.35, 0.5, 1); }
  .tk-main { padding: 14px 16px calc(var(--tk-bar-h) + 28px + env(safe-area-inset-bottom, 0px)); }
  .tk-toasts { bottom: calc(var(--tk-bar-h) + 12px + env(safe-area-inset-bottom, 0px)); right: 12px; left: 12px; }
  .tk-toast { max-width: none; }
  html { overscroll-behavior-y: none; }   /* NICIODATA pe body: opreste derularea cu degetul */
}

/* ---------- 12. Miscare ---------- */
/* intrare: fill-mode `backwards`, nu `both`: cu `both` transform-ul ramane fixat si tasta nu mai coboara la apasare */
.tk-in { animation: tk-rise 0.5s var(--tk-ease) backwards; animation-delay: var(--d, 0s); }
@keyframes tk-rise { from { opacity: 0; transform: translateY(16px); } }
@keyframes tk-pop { from { opacity: 0; transform: translateY(14px) scale(0.95); } }
@keyframes tk-fade { from { opacity: 0; } }
@keyframes tk-hop { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-10px); } 70% { transform: translateY(-3px); } }
@keyframes tk-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
.tk-hop { animation: tk-hop 0.9s ease-in-out infinite; } .tk-float { animation: tk-float 7s ease-in-out infinite; }
/* aparitie la derulare (kit.js adauga .is-in): inainte de .is-in elementul e ascuns, dupa el apare */
[data-reveal] { opacity: 0; transform: translateY(18px); transition: opacity 0.5s ease, transform 0.5s var(--tk-ease); transition-delay: var(--d, 0s); }
[data-reveal].is-in { opacity: 1; transform: none; }
/* o bucata de pagina care nu trebuie sa palpaie la schimbarea paginii poate sta in html.tk-instant */
@media (prefers-reduced-motion: reduce) {
  .tk *, .tk *::before, .tk *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
  [data-reveal] { opacity: 1; transform: none; }
}

/* ---------- 13. Bare de derulare ---------- */
.tk * { scrollbar-width: thin; scrollbar-color: var(--pm-lime) transparent; }
.tk .tk-nav, .tk .tk-tabs { scrollbar-width: none; }   /* navigarea si taburile deruleaza fara bara vizibila */
```

---

## 11. FILE `js/teorema-kit.js` (write verbatim)

```js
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
```

---

## 12. Gotchas that already cost time (do not repeat)

1. Hover that changes padding/border/size, or a hover rule that forgets to restate colors.
2. `animation-fill-mode: both|forwards` on a key or its parent.
3. `overscroll-behavior` on `body` (stops finger scrolling on phones; only on `html`).
4. A container with `overflow` that ends before a key's solid edge clips it: leave 7 to 14px under keys in a sideways-scrolling row, or `overflow: visible`.
5. `opacity` on a whole inactive card (looks stuck in hover): dim the content.
6. `display: flex` on an element that also has the `hidden` attribute makes it visible: restate `[hidden] { display: none }`.
7. A page class on `<body>` with a short generic name (`lg`, `sm`) colliding with a component class: prefix page classes.
8. `color-mix(var(...))` inside an inline `style=""` computes wrong: put it in a stylesheet rule.
9. In browser full screen only the full-screen element is shown: mount dialogs and toasts inside `document.fullscreenElement`.
10. Toast z-index must be above every dialog (`100000`).
11. Layout shift on navigation (menu or counters disappearing and returning): cache the last nav markup and counters in `localStorage` and paint them on the first frame.
12. Several accounts in one browser mixing their caches: key every cache by user id and clear it when the account changes.
13. Never style a bare `i` or `span` inside math blocks globally (fractions and powers are built from them).
14. White text on lime fails contrast. Use `--k-go-ink`.

---

## 13. How to work, and what to report

1. Build one screen at a time, reusing the classes above; add new CSS only in a separate `css/app.css` loaded after the kit, using the same tokens (`var(--pm-*)`). NEVER edit `teorema-kit.css`; if a token must change for the brand, say so in your report.
2. **Verify by looking, not by reading computed styles:** screenshot every screen at 1440px, 1024px, 390px and 320px, in light AND dark. Press every key and look at hover and pressed states. Confirm: no sideways scroll, no clipped solid edges, one GO key per screen, text readable in both themes (WCAG AA), focus ring visible on keyboard navigation.
3. Run any available linter or type-check for the stack, fix what it finds.
4. Final report: what was built; which of the 13 rules had to bend and why (ideally none); what you did NOT test (real data, real devices, real network). Do not claim a feature works end to end if it only ran against mocks.
