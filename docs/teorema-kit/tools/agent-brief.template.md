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
{{CSS}}
```

---

## 11. FILE `js/teorema-kit.js` (write verbatim)

```js
{{JS}}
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
