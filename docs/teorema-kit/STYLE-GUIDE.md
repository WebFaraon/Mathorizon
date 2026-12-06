# Ghid de stil Teorema

Stilul platformei Teorema, scris ca să-l poți reproduce într-o aplicație nouă fără să deschizi cele peste 40 de fișiere CSS ale platformei. Valorile de aici sunt luate din cod (stare la 2026-12-07), nu din intenții. Kitul de lângă acest fișier (`css/teorema-kit.css`, `index.html`) pune totul în practică.

**Dacă ai de ales între acest ghid și `DESIGN.md` din rădăcina proiectului, ia acest ghid.** `DESIGN.md` încă povestește faza "calculator științific" (colțuri de 3px, afișaj LCD verde-gri, fără gradienți), pe care platforma a lăsat-o în urmă.

---

## 1. Ideea, în zece rânduri

1. **Orice suprafață e un cadru:** față albă, linie fină de 1,5px, colțuri mari (18 până la 24px) și **o muchie plină, mai închisă, dedesubt** (`box-shadow: 0 5px 0 0 ...`). Nu există umbre moi pe carduri.
2. **Orice se apasă e o tastă.** În repaus stă pe muchie, la hover doar se întunecă puțin, la apăsare coboară exact cât muchia. Același mecanism pe taste, carduri-rânduri, taburi, butonul de închidere.
3. **Violetul e marca** (#3F236E, cu #5A31A6 pentru "violetul viu"). **Verdele (lime) are un singur job:** tasta GO (una pe ecran), LED-urile și progresul.
4. **Fundalul e hârtie milimetrică** foarte slabă, pătrate de 28px.
5. **Bufnița** (mascota) și **iconițele ilustrate** (forme pline cu muchie închisă dedesubt, ca tastele) dau personalitatea. Textul rămâne scurt.
6. **Plus Jakarta Sans** pentru tot textul, **Space Grotesk** pentru cifre, formule și coduri. Greutatea 800 duce ierarhia.
7. **Deschis și închis** sunt tokenizate complet. Închisul e o noapte luminată din spate (violet-grafit), nu o inversare.
8. **Mișcarea e de hardware:** intrări scurte și elastice, tasta care coboară, bara care se umple. Nimic nu strălucește sau plutește fără rost.
9. **Fără LCD, fără gradienți decorativi, fără sticlă, fără neon.** Blur doar pe suprapuneri (dialog).
10. **Ton:** română, scurt, direct, fără linia lungă (em dash) în texte.

---

## 2. Cum pornești proiectul nou

1. Copiază folderul `teorema-kit/` în proiect (sau doar `css/`, `js/`, `assets/`).
2. În `<head>`, în ordine: scriptul inline pentru temă (e în `index.html`), fonturile Google, `css/teorema-kit.css`.
3. `<body class="tk">`. Navigarea e `nav.tk-nav`, conținutul `main.tk-main` (vezi `index.html`).
4. La sfârșitul paginii: `js/teorema-kit.js`, `js/owl.js` (bufnița), `js/sfx.js` (sunet, opțional).
5. Pune sigla ta în `assets/images/` și schimbă `.tk-nav__brand`. Dacă marca ta are alt violet, schimbă doar `--pm-violet`, `--pm-band`, `--pm-key-ink`, `--k-blue` (și variantele din `[data-theme="dark"]`). Restul sistemului se sprijină pe ele. Bufnița e însă desenată în violet Teorema, deci o aplicație cu altă marcă ar trebui să-și facă propria mascotă sau să renunțe la ea.
6. Deschide `index.html` într-un server local (`python -m http.server`) ca să vezi fiecare componentă, deschis și închis, pe laptop și pe telefon.

Numele tokenilor (`--pm-*`, `--k-go*`) sunt aceleași ca în platformă, ca să poți urmări orice regulă în codul original.

---

## 3. Tokeni

### Culori (deschis, închis)

| Rol | Token | Deschis | Închis |
|---|---|---|---|
| Marcă, panou violet, tastă apăsată | `--pm-violet` | #3F236E | #6C47BC |
| Muchia sub violet | `--pm-violet-edge` | #1F1035 | #2A1752 |
| Violet "viu" (tastă activă, accente) | `--k-blue` | #5A31A6 | #8B66DC |
| Text pe taste albe | `--pm-key-ink` | #3F236E | #D5C6F5 |
| Text | `--pm-ink` | #1E1631 | #ECE7F6 |
| Text secundar | `--pm-ink-2` | #5B4F74 | #A99DC2 |
| Față de card | `--pm-face` | #FFFFFF | #241B35 |
| Tentă (placă liniștită, tab-uri, pastile) | `--pm-tint` | #EDE7F8 | #33264D |
| Linie card | `--pm-line` | #DDD6EA | #3A2E52 |
| Linie taste și câmpuri | `--pm-line-2` | #C9BFE0 | #4A3C68 |
| **Muchie plină** (sub carduri și taste) | `--pm-edge` | #CFC6E3 | #0F0A18 |
| Fundal pagină (hârtie) | `--pm-paper` | #F5F3FA | #1B1428 |
| Liniile hârtiei | `--pm-grid` | #E9E4F2 | #2A2040 |
| Șanț de bară de progres | `--pm-track` | #E3DDF0 | #33264D |
| **Verde GO** (față) | `--k-go` | #7CB800 | #8CC81E |
| Verde GO (muchie, margine) | `--k-go-edge` | #4C7A00 | #3F6B00 |
| Text pe GO | `--k-go-ink` | #14200A | #101A06 |
| Lime pentru LED și progres | `--pm-lime` | #7BB403 | #8CC81E |
| Verde citibil (text, bife) | `--k-green` | #4B7A0A | #9CCB3B |
| Roșu | `--k-red` | #BF3D29 | #EE7560 |
| Auriu (monede, nivel) | `--tk-gold` / `--tk-gold-edge` | #FFD23F / #C99600 | la fel |

Stări (pastile, toast, avertismente), fundal și text: ok `#E3F3C2` / `#3F6908`, eroare `#FBE0E4` / `#C2253F`, atenție `#FFE6B0` / `#7A4B00`, info `#EDE7F8` / `#5A31A6`. Închis: `#2A3A12` / `#B6E83A`, `#3E1722` / `#FF8FA3`, `#4A3512` / `#FFD58A`, `#33264D` / `#CDBFF0`.

**Regulile culorii**
- Pe lime nu se pune text alb (contrast 2,3:1). Pe GO textul e `--k-go-ink`.
- `--pm-lime` nu e pentru text pe fond deschis. Textul verde e `--k-green`.
- Culorile de stare au rol fix (verde = bine/activ, galben = în curs, roz = problemă, gri = oprit). Nu le folosi decorativ.
- Un card nu primește o culoare de accent pe margine ("bară colorată pe stânga"). Culoarea intră într-o pastilă, o iconiță sau o plăcuță.

### Formă

| Element | Rază | Linie | Muchie plină |
|---|---|---|---|
| Câmp, tastă mică | 12px | 1,5px | 3px (tastă) |
| Tastă | 14px (mare: 16px) | 1,5px | 4px |
| Card | 20px (cele mici 18px) | 1,5px | 5px |
| Panou mare, placă violet | 22px | 1,5px | 6px |
| Dialog | 24px | 1,5px | 6px |
| Pastilă | 999px | 1,5px | fără |
| Bară de taburi, bară de navigare | 18px / 22px | 1,5px | 5px |
| Placă de fapt (fără volum) | 14px | 1px | fără |

Înălțimi de taste: 48px (normală), 38px (mică), 56px (mare), 40px (în bara de taburi), 44px (butonul de închidere). Pe telefon tastele rămân cel puțin 38px.

### Spațiu și ritm

- Hârtia: pătrate de **28px**.
- Spațiu între secțiuni mari: 56px (laptop), 36 până la 40px (telefon). Între carduri: 18 până la 20px. Între taste: 10 până la 14px. Padding card: 20px (panou: 26px 24px).
- Conținutul începe la același loc în toate paginile principale (aceeași distanță de panoul lateral și de partea de sus). O pagină nouă nu-și alege marginea proprie.
- Lățime maximă de lectură: 54 de caractere pentru paragrafe, pagina până la ~1100 până la 1260px.

### Praguri de lățime

| Lățime | Navigare | Notă |
|---|---|---|
| până la 600px | bară de jos, 70px, 7 taburi doar cu poze | indicator care alunecă |
| 601 până la 1179px | panou lateral îngust (84px), doar poze | |
| 1180px și mai mult | panou lateral de 256px, poză + nume | sigla pe bloc violet sus |

Orice pagină trebuie să meargă de la 320 la 1440px fără derulare laterală.

---

## 4. Tipografie

- **Plus Jakarta Sans** 400 până la 800, pentru tot. Titluri: 800, `letter-spacing` între -0.025em și -0.035em, `line-height` 1.04 până la 1.1. Text: 1rem, `line-height` 1.5 până la 1.55, culoare secundară pentru explicații.
- **Space Grotesk** 500 și 700 pentru: cifre mari, formule, coduri (cod de invitație), răspunsuri tastate. `font-variant-numeric: tabular-nums lining-nums`.
- **Doto** (pixeli, stil afișaj) nu mai e folosit în paginile noi. E rămas doar ca opțiune în token (`--tk-font-lcd`).
- Etichete mici ("kicker"): 0.72 până la 0.74rem, 800, majuscule, `letter-spacing` 0.06 până la 0.1em.
- Dimensiuni: titlu hero `clamp(2.3rem, 4.8vw, 4rem)`, titlu de secțiune `clamp(1.7rem, 3vw, 2.4rem)`, titlu de card 1.2 până la 1.55rem, text 1rem, secundar 0.85 până la 0.95rem, pastile 0.74rem.
- Nu ascunde nimic în spatele a mai puțin de 0.72rem.
- Matematica (dacă aplicația ta are): toate numerele, fracțiile, puterile, `=` `+` `−` într-un `<span class="tk-num">`. Nu stiliza niciodată un `i` sau `span` gol în blocul unei lecții: fracțiile și puterile sunt făcute din ele.

---

## 5. Componentele, cu valorile exacte

Totul are exemplu viu în `index.html`.

### Tasta (`.tk-key`)
- Repaus: față albă, text `--pm-key-ink`, linie 1,5px `--pm-line-2`, rază 14px, muchie `0 4px 0 0 --pm-edge`, `font-weight: 800`, `min-height: 48px`, `padding: 0 22px`.
- Hover: **doar** `filter: brightness(0.95)`. Culorile se repetă explicit sub `:hover` ca nicio regulă mai veche să nu schimbe fața.
- Apăsare: `transform: translateY(4px)` și muchia devine `0` (tasta "aterizează" pe muchie). Tranziție 0.1s.
- Dimensiunea și forma stau **numai** în regula de repaus. O regulă de hover care le-ar repeta ar bate modificatorii (`--lg`, `--sm`) și tasta și-ar schimba mărimea sub cursor.
- Variante: `--violet` (acțiune de marcă), `--go` (porni/confirmă, **una pe ecran**), `--rose` (ștergere), `--sm`, `--lg`, `--ico` (doar pictogramă), `.is-on` (aprinsă: violet cu text alb), `:disabled` / `.is-off` (aceeași muchie, mai stinsă, nu se mișcă).
- Pictograma dintr-o tastă: 26px, ilustrată (nu cu linii).
- Comutatoarele repetate pe fiecare rând al unei liste (de exemplu "Arată" pe 30 de rânduri) nu sunt taste 3D, sunt link-uri simple (`.tk-link`).

### Cardul (`.tk-card`, `--panel`, `--lift`, `--press`, `--tint`)
- Față `--pm-face`, linie 1,5px `--pm-line`, rază 20px, muchie 5px `--pm-edge`, padding 20px.
- `--lift`: la hover se ridică 3px și muchia crește cu 3px (carduri de prezentare).
- `--press`: la hover față ușor tintată, la apăsare coboară 3px (rânduri de listă, carduri pe care dai click). Același mecanism pentru orice rând, indiferent de starea lui (un rând inactiv își stinge doar conținutul, nu fața cardului).
- Un card nu devine gri cu `opacity` pe tot cardul (arată "deja apăsat"): se stinge conținutul.
- Containerele cu `overflow` taie muchia plină. Un rând care derulează lateral (taburi) are 7 până la 14px de loc sub taste.

### Placa violet (`.tk-plate`)
Hero și antet de clasă: fond `--pm-band` cu rețea albă de 6% la 28px, linie `--pm-violet-edge`, muchie 6px, text alb. Poartă bufnița (variantă `data-owl-theme="dark"`, conturul alb) și un balon cu text.

### Pastila (`.tk-pill`) și LED-ul (`.tk-led`)
Pastilă: 999px, `padding: 4px 12px`, 0.74rem 800 majuscule, tentă `--pm-tint`. Variante de stare: `--ok`, `--warn`, `--err`, `--grey`. LED-ul e un punct de 9px cu halou; `--pulse` pulsează încet (doar pentru "activ acum"). O stare = o pastilă cu LED, nu o bară colorată.

### Câmpuri (`.tk-input`, `.tk-select`, `.tk-textarea`)
Înălțime 48px, rază 12px, linie 1,5px `--pm-line-2`. Focus: margine violet + inel de 3px (violet 20%). Greșeală: margine roșie + inel roșu 16% + text roșu sub câmp, cu ce are de făcut omul (nu doar "Invalid"). Câmpul de cod folosește Space Grotesk, litere mari, spațiere 0.18em.

### Comutator (`.tk-switch`)
54x30, șanț afundat, buton rotund 22px cu mică muchie. Pornit: lime cu margine verde închis, butonul alunecă elastic. Nu folosi LED în colț ca indicator de stare.

### Progres
- **Bara de XP** (`.tk-xp`): șanț de 20px afundat (umbră interioară), umplutură lime cu lumină sus și muchie închisă jos, o dungă de lumină subțire deasupra, moneda nivelului următor (violet cu inel auriu).
- **Segmente** (`.tk-segs`): pașii unui parcurs; gata = lime, curent = violet, rest = șanț.
- Cifra nu "alergă" cu animație dacă nu spune ceva (excepție: contorul seriei, care rulează de la valoarea veche la cea nouă).

### Taburi (`.tk-tabs`)
O bară rotunjită (18px, tentă, linie, muchie) care conține taste de 40px. Cea deschisă e violet cu text alb. Bara nu e lipită de marginile paginii și nu are linie până la marginea ecranului.

### Dialog (`.tk-overlay` + `.tk-dialog`) și butonul de închidere (`.tk-x`)
Suprapunere `rgba(30,22,49,.55)` cu `blur(4px)` (blurul stă doar pe suprapuneri). Dialog 24px, muchie 6px, intrare `tk-pop` 0.3s elastic. Antetul: titlu cu pictogramă ilustrată de 44px în stânga, `.tk-x` în dreapta. **Același buton de închidere peste tot:** 44px, 14px, muchie 4px, X-ul se rotește 90 de grade la hover, coboară la apăsare. În josul dialogului: Anulează (albă) și acțiunea principală (GO, dacă e singura acțiune lime de pe ecran). Esc închide, click pe fundal închide, focusul se întoarce pe butonul care a deschis.

### Toast (`.tk-toast`, `TK.toast(text, 'ok'|'err'|'info')`)
Card mic (16px, muchie 4px) cu o pictogramă pe o plăcuță rotunjită de 32px, colorată după fel. Jos-dreapta pe laptop, deasupra barei de jos pe telefon. Dispare în ~3s.

### Balon, stare goală, încărcare
- **Balon** (`.tk-bubble`): card cu un colț-săgeată, titlul 800 și un rând de text secundar.
- **Stare goală** (`.tk-empty`): bufnița (în starea potrivită) și două rânduri de text. Nu un pătrat cu pictogramă.
- **Încărcare** (`.tk-load`): bufnița în starea `load` și o bară lime care alunecă, **fără text**. Peste tot același loader.

### Cifră cu pictogramă (`.tk-fig`)
Pictogramă ilustrată de 60px în stânga, cifra mare (2rem, 800, tabulară) și o etichetă secundară. Folosită pentru statistici (serie, XP, tokenuri).

### Navigarea (`.tk-nav`)
Un singur markup, trei înfățișări (vezi tabelul de lățimi). Panoul lateral: alb, plutitor la 14px de margini, rază 22px, muchie 5px, sigla pe un bloc violet de 56px, taburile de 46px (cel deschis e o tastă tintată cu muchie). Bara de jos: 70px, indicator care alunecă (`translateX(i * 100%)`, 0.38s elastic), pictograma tabului curent crește 14%. Pe iPhone, culoarea barei continuă sub ea (160px) ca să nu se vadă pagina.

---

## 6. Efecte și animații

| Efect | Valoare |
|---|---|
| Tasta coboară | `transform` și `box-shadow` 0.1s `ease` |
| Hover pe taste | `filter` 0.15s |
| Intrare de element (`.tk-in`) | `tk-rise` 0.5s, `cubic-bezier(0.34, 1.56, 0.64, 1)`, `fill-mode: backwards`, întârziere în trepte de ~60ms (`--d`) |
| Apariție la derulare (`[data-reveal]`) | opacitate + 18px, 0.5s, declanșată de `IntersectionObserver` la 12% vizibil |
| Dialog | `tk-pop` 0.3s elastic; suprapunerea `tk-fade` 0.18s |
| Toast | intră 0.25s elastic, iese 0.2s |
| Bara de XP | `width` 0.6s `ease` |
| Indicator bară de jos | 0.38s `cubic-bezier(0.3, 1.35, 0.5, 1)` |
| Bufnița apare | `tk-owl-in` 0.6s elastic |
| Săritură / plutire (decor) | `tk-hop` 0.9s, `tk-float` 7s (doar pe ilustrații, nu pe text) |

**Reguli**
1. **`fill-mode` la animațiile de intrare: `backwards`, niciodată `both` sau `forwards`.** Cu `both` valoarea finală a lui `transform` rămâne fixată și tasta nu mai coboară la apăsare.
2. Cifrele nu "alunecă" și nu se animează decât când schimbarea e însăși mesajul (seria, nivelul).
3. Nimic nu strălucește, nu pulsează continuu fără motiv (LED-ul "activ acum" e singura excepție) și nu "plutește" lângă text.
4. `prefers-reduced-motion: reduce` oprește totul (kitul o face global; bufnița rămâne statică).
5. Animațiile de intrare rulează o dată, la prima afișare a paginii. Schimbarea unui tab în interiorul unei pagini nu reia intrarea antetului sau a barei.

### Schimbarea paginii fără "reload"
Platforma e făcută din pagini separate, dar schimbarea nu arată ca o reîncărcare:
- `@view-transition { navigation: auto; }` în CSS: vechea pagină se estompează în cea nouă (240ms) în Chrome, Edge, Safari. Panoul lateral are propriul `view-transition-name`, deci rămâne pe loc.
- Browserele fără suport (Firefox) primesc un fade-in din script, fără panou.
- Dacă încărcarea durează peste ~350ms apare bufnița de încărcare cu bara care alunecă; pagina nouă rămâne ascunsă până se așază (maxim ~2,6s), apoi apare întreagă.
- Meniul de navigare se păstrează în `localStorage` și se pune în pagină din primul cadru, ca să nu palpaie.
- Implementarea originală: `js/transitions.js` și ultimul bloc din `css/style.css` (nu e în kit, pentru că depinde de structura paginilor tale).

### Sunete (`js/sfx.js`, opțional)
Un "click" scurt la apăsarea oricărei taste (cel mult o dată la 40ms), un sunet de "corect" la un răspuns bun. Browserele permit sunet doar după prima atingere. Pe telefon clickul se aude când degetul se ridică fără să fi alunecat peste 8px (o derulare nu face zgomot), iar pe bara de jos se aude la atingere, pentru că pagina se schimbă imediat. Se oprește cu `localStorage bm_sound = "0"`. Un element cu `data-nosound` sare peste click.

---

## 7. Bufnița

- Orice element cu `data-owl="<stare>"` devine bufnița (`js/owl.js` încarcă `mascot.js` la prima nevoie). Mărimi: `.owl--xs` 84px, `--sm` 108px, `--md` 140px, `--lg` 190px, sau `--ow: 120px` direct.
- Stări: `idle` (atentă, ochii urmăresc cursorul), `happy` (bucurie), `think` (gândește), `wrong` (încurajare după o greșeală: nu o certare), `verify` (lupă: se verifică ceva), `load` (în loc de spinner), `sleep` (noaptea), `streak` (flacără). Accesorii: `data-owl-look="book,glasses,pencil"`.
- **Teme:** pe fond deschis e **plină** (corp violet, ochi albi, pântec alb, cioc verde, ca în siglă). Pe fond violet sau închis e **contur alb** (`data-owl-theme="dark"`, forțat pe plăci violet, chiar și în tema deschisă). Urmărește tema paginii singură.
- Unde apare: hero, stări goale, încărcări, greșeli, balon cu sfat, final de lecție, mesaj de seară. Nu o pune pe fiecare card și nu o face să "vorbească" mai mult de o propoziție.
- Reguli: maximum o bufniță mare pe ecran; la `prefers-reduced-motion` stă nemișcată; un spinner rotund nu există în sistem, loaderul e bufnița cu bară.

---

## 8. Iconițe ilustrate

Iconițele nu sunt cu linii. Sunt **forme pline cu o muchie solidă mai închisă dedesubt** (aceeași idee ca la taste), pe o grilă de 64x64, cu mici scântei ("sparkle") aurii sau lavandă.

- **Paleta:** violet `#3F236E #5B2FB3 #7C58D1`, lavandă `#B49AE8 #CFC4E8`, muchie violet `#2C1952`; lime `#7BB403` / muchie `#4F7A00`; auriu `#FFD23F` / `#C98600`; portocaliu `#FF8A12` / `#C9520A`; alb-lavandă `#F1ECFA` / `#B7A9DA`.
- Fiecare formă: o copie decalată cu 3px în jos în culoarea muchiei, apoi forma în culoarea feței. Funcțiile `sh()` (formă) și `st()` (contur gros) din `tools/icons.py` fac exact asta.
- Variante mini fără scântei pentru dimensiuni mici.
- Mărimi de folosire: 26px în taste, 32 până la 34px în navigare, 44px în titlu de dialog, 52 până la 60px în cifre cu pictogramă, 72 până la 88px în carduri de prezentare, 124px+ în stări goale.
- Generare: `python tools/icons.py` scrie SVG-urile în `assets/images/custom/`. Copiază una din cele două iconițe-exemplu și schimbă formele.
- Iconițele din `assets/images/` sunt cele ale Teorema (navigare, XP, serie, cod, catalog ...). Păstrează-le doar dacă aplicația ta e din aceeași familie; altfel generează-ți propriile.

---

## 9. Reguli de interfață (comportament)

- **O singură tastă GO pe ecran** (cea care pornește sau confirmă). Dacă mai sunt două acțiuni, una e albă.
- Tastă care nu se poate apăsa încă: rămâne cu volum (față și muchie mai stinse) și nu se mișcă. Nu o ascunde.
- Un card cu stare activă / inactivă își păstrează același hover în ambele stări.
- Selecția unui grup de taste: una aprinsă (violet, `aria-pressed`).
- Eroare în câmp: spune ce are de făcut omul, sub câmp, în roșu; marginea câmpului e roșie.
- Stare goală: bufniță, titlu, o propoziție. Nu "No data".
- Orice listă lungă pe telefon se transformă în carduri cu etichete (`data-l`) sub ~900px, nu într-un tabel care derulează lateral.
- Nu pune un text mai jos de 0.72rem. Ținte de atingere pe telefon: cel puțin 38px, de preferat 44px.
- Fără linia lungă (em dash) în texte: virgulă, două puncte sau punct.
- Cuvinte: scurte, la persoana a doua ("Alege clasa", "Pornește"), cu verb. Exemple: "Trimite cererea", "Nu acum, închide", "Intră la lecție".

---

## 10. Greșeli care s-au făcut deja (nu le repeta)

1. **Hover care schimbă mărimea.** Nu repeta padding sau border-width în regula de hover. Doar culori, filtru, poziție.
2. **Hover fără culorile repetate.** O regulă mai veche (`a:hover`, `.btn:hover`) schimbă fața tastei. Repetă fiecare proprietate de culoare sub `:hover`.
3. **`animation-fill-mode: both`** pe o tastă sau pe un părinte al ei: tasta nu mai coboară.
4. **`overscroll-behavior` pe `body`.** Pe telefon a oprit derularea cu degetul (body are `overflow-x: hidden`, deci e propriul container de derulare). Se pune **doar pe `html`**.
5. **Muchia plină tăiată.** Orice container cu `overflow` care se termină înainte de muchie o taie (rânduri de taburi, ultimul card dintr-o listă). Lasă 7 până la 14px de loc dedesubt sau `overflow: visible`.
6. **`opacity` pe tot cardul inactiv.** Arată ca un hover rămas blocat. Stinge conținutul.
7. **Atributul `hidden` bătut de `display`.** O regulă `display: flex` pe un element cu `hidden` îl face vizibil. Repetă `[hidden] { display: none }` unde setezi `display`.
8. **Clasă pe `body` numită `lg`** (sau alt nume scurt) care se ciocnește cu o clasă de componentă (`.lg { position: fixed }`). Pune prefix la clasele de pagină.
9. **`color-mix(var(...))` în `style=""` inline** se calculează greșit. Pune-l într-o regulă de stil; inline doar proprietatea simplă.
10. **Dialoguri în ecran complet.** În full screen browserul arată doar elementul pe ecran complet: dialogul și toast-ul trebuie montate în `document.fullscreenElement`.
11. **Un `z-index` mai mic pentru toast decât pentru dialoguri**: eroarea de validare apare în spatele suprapunerii. Toast-ul stă la `100000`.
12. **Deplasare de layout la schimbarea paginii** (meniul care dispare și revine, butonul de profil care se înlocuiește): păstrează ultimul meniu și ultimele cifre în `localStorage` și pune-le la primul cadru.
13. **Conturi diferite în același browser** care își amestecă cache-urile (nickname, progres, liste): leagă fiecare cache de id-ul contului și golește-l când se schimbă contul.
14. **Elemente goale (`i`, `span`) în blocuri de lecție** stilizate global: fracțiile și puterile sunt făcute din ele și primeau chenare.
15. **Text pe lime.** Alb pe `#7CB800` nu se citește; folosește `--k-go-ink`.

---

## 11. Lista de verificare înainte să zici "gata"

- [ ] Privit **cu ochii**, nu doar cu valorile calculate: laptop (1440), telefon (390 și 320), deschis și închis.
- [ ] Nicio derulare laterală de la 320 la 1440px.
- [ ] Fiecare tastă: repaus (muchie), hover (doar se întunecă), apăsare (coboară), focus de tastatură (inel violet).
- [ ] O singură tastă GO pe ecran.
- [ ] Muchiile pline nu sunt tăiate nicăieri (verifică sub containere cu `overflow`).
- [ ] Tema închisă are contrast bun la text, pastile și taste oprite.
- [ ] `prefers-reduced-motion` oprește mișcarea.
- [ ] Texte în română, scurte, fără linia lungă.
- [ ] Ce nu a fost testat pe date reale, spus clar, nu presupus.

---

## 12. Ce nu e în kit și unde îl găsești în platformă

| Subiect | Fișier din platformă |
|---|---|
| Descrierea completă a "calculatorului" (istoric) | `DESIGN.md` (parțial depășit) |
| Cardurile și tastele actuale, pe pagini | `css/premium.css` (tokenii `--pm-*`, ultimele blocuri) |
| Tokenii `--k-*` și fostul LCD | `css/calculator.css` |
| Pagina de start (cea mai curată aplicare) | `css/start.css`, `index.html` |
| Panoul lateral și bara de jos | `css/bnav.css`, `js/bnav.js` |
| Scene cu bufnița pe un drum de lecții | `css/parcurs.css`, `js/parcurs/scenes.js` |
| Ecranul de final de lecție, seria | `css/lectie.css`, `js/parcurs/engine.js`, `css/streak.css` |
| Bufnița, toate stările | `js/mascot.js`, `js/owl.js`, `css/owl.css`, `css/owl-empty.css` |
| Tranziții între pagini | `js/transitions.js`, ultimul bloc din `css/style.css` |
| Generatoarele de iconițe | `scripts/make-admin-icons.py`, `scripts/make-class-icons.py` |
| Consola de administrare (aceleași taste și cadre) | `css/admin/brand.css`, `css/admin/side.css` |

Kitul nu conține: tabla live, podiumul clasamentului, scenele cu bufnița de pe drum, ecranul seriei, consola de administrare. Toate se construiesc din aceleași piese (carduri cu muchie, taste, pastile, bufnița, iconițe) și pot fi copiate din fișierele de mai sus când ai nevoie de ele.
