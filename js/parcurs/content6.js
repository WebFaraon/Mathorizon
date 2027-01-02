/* ============================================================
   Parcurs, clasa a 6-a, capitolul 1: Numere naturale (paginile „Învață” și exercițiile fiecărui cerculeț).
   Structura e explicată în content7.js, care adaugă clasa în listă. Generatoarele sunt în gens6a.js și gens6b.js, jocurile în games6.js.
   CONȚINUT DE VALIDAT: textele sunt scrise de AI, după ordinea și noțiunile din manual, și trebuie citite de un profesor.
   În texte, spațiul dintre clasele unui număr mare devine la sfârșitul fișierului un spațiu care nu se rupe (ca la clasa a 5-a).
   ============================================================ */
(function (root) {
  'use strict';

  /* ------------------------------ tema 1 ------------------------------ */
  var S1 = {
    id: 's1', title: 'Mulțimea ℕ și operațiile', short: 'Mulțimea ℕ',
    circles: [
      { id: 'c1', title: 'Mulțimea numerelor naturale', icon: 'list',
        learn: [
          { title: 'ℕ și ℕ*', p: 'Toate numerele naturale formează mulțimea **ℕ**. Dacă îl scoatem pe 0, rămâne mulțimea **ℕ***. Amândouă sunt infinite: nu există un ultim număr.', rows: ['ℕ = ⟨0, 1, 2, 3, …⟩', 'ℕ* = ⟨1, 2, 3, …⟩', '0 ∈ ℕ, dar 0 ∉ ℕ*'] },
          { title: 'O mulțime descrisă', p: 'Putem descrie elementele printr-o condiție. Semnul **∣** se citește „astfel încât”.', rows: ['# A = ⟨x ∣ x ∈ ℕ, 12 ≤ x < 16⟩', '12 intră, semnul este ≤', '16 nu intră, semnul este <', 'A = ⟨12, 13, 14, 15⟩'] },
          { title: 'Câte elemente are', p: 'Numărul de elemente al unei mulțimi finite se numește **cardinal**. Un element se scrie o singură dată.', rows: ['A = ⟨12, 13, 14, 15⟩ are 4 elemente', '# Cifrele numărului 2 552', '⟨2, 5⟩ are 2 elemente'] }
        ],
        pools: [['c6InN', 'c6SetMc', 'c6Card', 'c6SetPick', 'c5IneqCount', 'c5Hilo', 'c5NextSwipe'], ['c6InN', 'c6SetMc', 'c6Card', 'c6SetPick', 'c5IneqCount', 'c5Hilo'], ['c6InN', 'c6SetMc', 'c6Card', 'c6SetPick', 'c5IneqCount']] },
      { id: 'c2', title: 'Calculăm isteț', icon: 'link',
        learn: [
          { title: 'Proprietățile operațiilor', p: 'Adunarea și înmulțirea sunt **comutative** și **asociative**: schimbăm ordinea și grupăm cum ne convine.', rows: ['36 · 25', '= 9 · (4 · 25)', '= 9 · 100', '= 900'] },
          { title: 'Desfacem paranteza', p: 'Înmulțirea este **distributivă** față de adunare și scădere: numărul din față înmulțește fiecare termen. Mută linia și vezi.', game: { k: 'split', a: 4, w: 13, b: 10 } },
          { title: 'Factorul comun', p: 'Mergem și invers: dacă un factor apare în ambele produse, îl scoatem în față.', rows: ['# 167 · 52 − 167 · 42', '= 167 · (52 − 42)', '= 167 · 10', '= 1 670'] },
          { title: 'Aproape de 100', p: 'Un număr apropiat de 100 îl scriem ca sumă sau diferență.', rows: ['103 · 8 = (100 + 3) · 8 = 800 + 24 = 824', '98 · 7 = (100 − 2) · 7 = 700 − 14 = 686'] }
        ],
        pools: [['c6Names', 'c6Common', 'c6CommonOrder', 'c6CommonFill', 'c6Near', 'c6CommonBug', 'c5MulSmart'], ['c6Common', 'c6CommonOrder', 'c6CommonFill', 'c6Near', 'c6CommonBug', 'c6CommonMem', 'c5DistFill', 'c5ColMul'], ['c6Common', 'c6CommonFill', 'c6Near', 'c6CommonBug', 'c6CommonMem', 'c5MulTarget']] },
      { id: 'c3', title: 'Ordinea operațiilor', icon: 'paren',
        learn: [
          { title: 'Cine este primul', p: 'Întâi calculăm **parantezele**, apoi **puterile**, apoi înmulțirile și împărțirile, la sfârșit adunările și scăderile.', rows: ['5 · 3^{2} + 6', '= 5 · 9 + 6', '= 45 + 6', '= 51'] },
          { title: 'Puterea se lipește de bază', p: 'Exponentul aparține doar numărului de lângă el. Dacă vrem mai mult, punem paranteze.', rows: ['2 · 3^{2} = 2 · 9 = 18', '(2 · 3)^{2} = 6^{2} = 36'] },
          { title: 'Cu paranteze', p: 'Paranteza se calculează prima, chiar dacă în afara ei este o putere.', rows: ['5 · (8 − 5)^{2} + 6', '= 5 · 3^{2} + 6', '= 5 · 9 + 6 = 51'] }
        ],
        pools: [['c6OpsPow', 'c6OpsPowOrder', 'c6OpsPop', 'c5Paren', 'c5OpsMaze', 'c5First'], ['c6OpsPow', 'c6OpsPowOrder', 'c6OpsPop', 'c5Paren', 'c5OpsMaze', 'c5OpsTarget', 'c5OpsBug'], ['c6OpsPow', 'c6OpsPowOrder', 'c6OpsPop', 'c5Paren', 'c5ParTarget', 'c5OpsBug']] }
    ]
  };

  /* ------------------------------ tema 2 ------------------------------ */
  var S2 = {
    id: 's2', title: 'Puteri cu exponent natural', short: 'Puteri',
    circles: [
      { id: 'c1', title: 'Ce este o putere', icon: 'power',
        learn: [
          { title: 'Bază și exponent', p: 'Puterea este o înmulțire repetată. **Baza** este numărul pe care îl înmulțim, **exponentul** arată de câte ori apare.', rows: ['2^{4} = 2 · 2 · 2 · 2 = 16', '2 este baza, 4 este exponentul'] },
          { title: 'Cazuri speciale', p: 'Exponentul 1 lasă numărul la fel. Orice număr **nenul** la puterea 0 este 1. Scrierea 0^{0} nu are sens.', rows: ['7^{1} = 7', '7^{0} = 1', '1^{25} = 1'] },
          { title: 'Pătrate din numere impare', p: 'Dacă adunăm numerele impare la rând, obținem mereu un **pătrat perfect**.', sqgrid: 6, rows: ['1 + 3 = 4 = 2^{2}', '1 + 3 + 5 = 9 = 3^{2}', '1 + 3 + 5 + 7 = 16 = 4^{2}'] },
          { title: 'Atenție la sumă', p: 'Pătratul unei sume nu este suma pătratelor. La produs însă merge.', rows: ['(3 + 4)^{2} = 49, dar 3^{2} + 4^{2} = 25', '(3 · 4)^{2} = 144 și 3^{2} · 4^{2} = 144'] }
        ],
        pools: [['c6PowAs', 'c6SumOdd', 'c6SqSum', 'c6PowTwin', 'c6PowTf', 'c5PowMaze', 'c5SqPop'], ['c6PowAs', 'c6SumOdd', 'c6SqSum', 'c6PowTwin', 'c6PowTf', 'c5PowMaze', 'c5SqPop'], ['c6PowAs', 'c6SumOdd', 'c6SqSum', 'c6PowTwin', 'c5PowMaze', 'c5PowMem']] },
      { id: 'c2', title: 'Aceeași bază', icon: 'times',
        learn: [
          { title: 'Înmulțim puteri', p: 'Când baza este aceeași, păstrăm baza și **adunăm exponenții**.', rows: ['2^{3} · 2^{4}', '= (2 · 2 · 2) · (2 · 2 · 2 · 2)', '= 2^{7}', '3 + 4 = 7'] },
          { title: 'Împărțim puteri', p: 'La împărțire păstrăm baza și **scădem exponenții**.', rows: ['2^{7} : 2^{4} = 2^{3}', '7 − 4 = 3', '5^{6} : 5^{6} = 5^{0} = 1'] },
          { title: 'Nu merge la sumă', p: 'Regulile sunt doar pentru înmulțire și împărțire. La adunare calculăm fiecare putere.', rows: ['2^{3} + 2^{2} = 8 + 4 = 12', '2^{5} = 32', '12 ≠ 32'] }
        ],
        pools: [['c6Same', 'c6SamePop', 'c6SameMaze', 'c6Fuse', 'c6SameTf', 'c6SameBug'], ['c6Same', 'c6SamePop', 'c6SameMaze', 'c6Fuse', 'c6SameTf', 'c6SameBug'], ['c6Same', 'c6SamePop', 'c6SameMaze', 'c6Fuse', 'c6SameTf', 'c6SameBug']] },
      { id: 'c3', title: 'Puterea unei puteri', icon: 'repeat',
        learn: [
          { title: 'Înmulțim exponenții', p: 'O putere ridicată la altă putere: păstrăm baza și **înmulțim exponenții**.', rows: ['(2^{3})^{2} = 2^{3} · 2^{3} = 2^{6}', '3 · 2 = 6'] },
          { title: 'Același exponent', p: 'Dacă exponentul este același, putem **înmulți bazele**. Așa apar numere rotunde.', rows: ['2^{4} · 5^{4}', '= (2 · 5)^{4}', '= 10^{4} = 10 000'] },
          { title: 'Schimbăm baza', p: 'Unele numere sunt ele însele puteri. Le rescriem ca să avem aceeași bază.', rows: ['# Scriem 8^{5} ca putere a lui 2', '8 = 2^{3}', '8^{5} = (2^{3})^{5} = 2^{15}'] }
        ],
        pools: [['c6PowPow', 'c6TenPair', 'c6PowRules', 'c6PowPairs', 'c6Base', 'c6PowPowTf'], ['c6PowPow', 'c6TenPair', 'c6PowRules', 'c6PowPairs', 'c6Base', 'c6PowPowTf'], ['c6PowPow', 'c6TenPair', 'c6PowRules', 'c6PowPairs', 'c6Base', 'c6PowPowTf']] },
      { id: 'c4', title: 'Ultima cifră și compararea', icon: 'order',
        learn: [
          { title: 'Roata ultimei cifre', p: 'Când înmulțim mereu cu același număr, ultimele cifre **se repetă**. Învârte roata și descoperă după câți pași.', game: { k: 'cyc', b: 3 } },
          { title: 'Exponenți uriași', p: 'Împărțim exponentul la lungimea repetării și ne uităm la **rest**.', rows: ['# Ultima cifră a lui 3^{22}', 'cifrele se repetă din 4 în 4: 3, 9, 7, 1', '22 : 4 = 5 rest 2', 'a doua cifră din listă este 9'] },
          { title: 'Comparăm puteri', p: 'La **aceeași bază** (mai mare decât 1) comparăm exponenții. La **același exponent** comparăm bazele.', rows: ['2^{9} < 2^{11}', '5^{7} < 6^{7}'] },
          { title: 'Când diferă amândouă', p: 'Le aducem noi la aceeași bază sau la același exponent.', rows: ['# 2^{12} și 3^{8}', '2^{12} = (2^{3})^{4} = 8^{4}', '3^{8} = (3^{2})^{4} = 9^{4}', '8^{4} < 9^{4}, deci 2^{12} < 3^{8}'] }
        ],
        pools: [['c6Cyc', 'c6LastNum', 'c6LastPop', 'c6PowCmp', 'c6PowRank'], ['c6Cyc', 'c6LastNum', 'c6LastPop', 'c6PowCmp', 'c6PowRank', 'c6Base'], ['c6Cyc', 'c6LastNum', 'c6LastPop', 'c6PowCmp', 'c6PowRank']] }
    ]
  };

  /* ------------------------------ tema 3 ------------------------------ */
  var S3 = {
    id: 's3', title: 'Divizori și multipli', short: 'Divizori, multipli',
    circles: [
      { id: 'c1', title: 'Divizor și multiplu', icon: 'divide',
        learn: [
          { title: 'Se împarte exact', p: 'Dacă 12 se împarte exact la 4, atunci 4 este **divizor** al lui 12, iar 12 este **multiplu** al lui 4.', rows: ['12 = 4 · 3', '4 și 3 sunt divizori ai lui 12', '12 este multiplu al lui 4 și al lui 3'] },
          { title: 'Două semne', p: 'Semnul **⋮** se citește „se divide cu”. Semnul **∣** se citește „divide”. Spun același lucru, din direcții diferite.', rows: ['12 ⋮ 4', '4 ∣ 12', 'la ⋮ numărul mare stă în stânga'] },
          { title: 'Câți sunt', p: 'Un număr nenul are un număr **finit** de divizori, dar o **infinitate** de multipli.', rows: ['# Divizorii lui 12', '1, 2, 3, 4, 6, 12', '# Multiplii lui 12', '0, 12, 24, 36, 48, …'] }
        ],
        pools: [['c6DivTf', 'c6DivSay', 'c6MulSieve', 'c6MulMaze', 'c6DivPop', 'c6MulCount', 'c6DmBins'], ['c6DivTf', 'c6DivSay', 'c6MulSieve', 'c6MulMaze', 'c6DivPop', 'c6MulCount', 'c6DmBins'], ['c6DivTf', 'c6MulSieve', 'c6MulMaze', 'c6DivPop', 'c6MulCount', 'c6DmBins']] },
      { id: 'c2', title: 'Toți divizorii', icon: 'grid',
        learn: [
          { title: 'Dreptunghiuri', p: 'Din 12 pătrățele facem dreptunghiuri. Fiecare dreptunghi întreg ne dă **doi divizori**. Schimbă rândurile și notează.', game: { k: 'rect', n: 12 } },
          { title: 'Divizorii merg în perechi', p: 'Căutăm pe rând: 1, 2, 3 și așa mai departe. Ne oprim când perechile încep să se repete.', rows: ['# Divizorii lui 18', '1 · 18 = 18', '2 · 9 = 18', '3 · 6 = 18', 'sunt 6 divizori: 1, 2, 3, 6, 9, 18'] },
          { title: 'Proprii și improprii', p: '1 și numărul însuși sunt divizori **improprii**. Ceilalți sunt divizori **proprii**.', rows: ['improprii pentru 18: 1 și 18', 'proprii pentru 18: 2, 3, 6, 9'] },
          { title: 'Numere perfecte', p: 'Un număr este **perfect** dacă este egal cu suma divizorilor săi mai mici decât el. Sunt foarte rare.', rows: ['6 = 1 + 2 + 3', '28 = 1 + 2 + 4 + 7 + 14', 'următorul este abia 496'] }
        ],
        pools: [['c6Rect', 'c6DivSieve', 'c6DivMiss', 'c6DivCount', 'c6Proper', 'c6DivFill', 'c6DivSafe'], ['c6Rect', 'c6DivSieve', 'c6DivMiss', 'c6DivCount', 'c6Proper', 'c6DivFill', 'c6Perfect', 'c6DivSafe'], ['c6Rect', 'c6DivSieve', 'c6DivMiss', 'c6DivCount', 'c6Proper', 'c6DivFill', 'c6Perfect', 'c6DivSafe']] },
      { id: 'c3', title: 'Divizibilitatea unei sume', icon: 'plus',
        learn: [
          { title: 'Suma a doi multipli', p: 'Dacă fiecare termen se împarte exact la un număr, atunci și suma, și diferența lor se împart.', rows: ['21 ⋮ 7 și 35 ⋮ 7', '21 + 35 = 56 și 56 = 7 · 8', '35 − 21 = 14 și 14 = 7 · 2'] },
          { title: 'Un singur termen strică', p: 'Dacă doar unul dintre termeni **nu** se împarte exact, atunci nici suma nu se împarte.', rows: ['70 ⋮ 7, dar 22 nu se împarte la 7', '70 + 22 = 92', '92 : 7 = 13 rest 1'] },
          { title: 'Resturile se adună', p: 'Pentru rest contează doar resturile termenilor.', rows: ['# La împărțirea cu 5', '13 dă restul 3, iar 24 dă restul 4', '3 + 4 = 7, iar 7 dă restul 2', '13 + 24 = 37 și 37 : 5 = 7 rest 2'] },
          { title: 'Par și impar', p: 'Numerele pare sunt multiplii lui 2. Cu două exemple mici găsești toate regulile.', rows: ['impar + impar = par: 3 + 5 = 8', 'par + impar = impar: 4 + 5 = 9', 'impar · impar = impar: 3 · 5 = 15'] }
        ],
        pools: [['c6SumMc', 'c6SumTf', 'c6Even', 'c6NextMul', 'c6RemSum', 'c6MulPop'], ['c6SumMc', 'c6SumTf', 'c6Even', 'c6NextMul', 'c6RemSum', 'c6MulPop'], ['c6SumMc', 'c6SumTf', 'c6NextMul', 'c6RemSum', 'c6MulPop', 'c6DivSafe']] }
    ]
  };

  /* ------------------------------ tema 4 ------------------------------ */
  var S4 = {
    id: 's4', title: 'Criterii de divizibilitate', short: 'Criterii',
    circles: [
      { id: 'c1', title: 'Cu 2, cu 5 și cu 10', icon: 'check',
        learn: [
          { title: 'Hotărăște ultima cifră', p: 'Nu trebuie să împărțim. Pentru 2, 5 și 10 ne uităm doar la **ultima cifră**.', rows: ['la 2: 0, 2, 4, 6, 8', 'la 5: 0 sau 5', 'la 10: numai 0'] },
          { title: 'De ce merge', p: 'Orice număr este format din zeci și unități. Zecile se împart exact la 2, la 5 și la 10, deci rămân unitățile.', rows: ['# 3 475', '3 475 = 347 · 10 + 5', '10 ⋮ 5 și 5 ⋮ 5, deci 3 475 ⋮ 5'] },
          { title: 'Și restul', p: 'Ultima cifră ne spune și **restul** împărțirii.', rows: ['4 387 : 10 dă restul 7', '4 387 : 5 dă restul 2, ca și 7', '4 387 : 2 dă restul 1, ca și 7'] }
        ],
        pools: [['c6Dig25', 'c6Bins25', 'c6Pop25', 'c6CritTf', 'c6Rest', 'c6Cards'], ['c6Dig25', 'c6Bins25', 'c6Pop25', 'c6Rest', 'c6Cards', 'c6AddMin'], ['c6Dig25', 'c6Bins25', 'c6Pop25', 'c6Cards', 'c6Rest']] },
      { id: 'c2', title: 'Cu 3 și cu 9', icon: 'plus',
        learn: [
          { title: 'Suma cifrelor', p: 'Un număr se împarte exact la **3** dacă suma cifrelor lui se împarte la 3. La fel pentru **9**.', rows: ['# 4 521', '4 + 5 + 2 + 1 = 12', '12 ⋮ 3, deci 4 521 ⋮ 3', '12 nu se împarte exact la 9'] },
          { title: 'De ce merge', p: '10, 100, 1 000 sunt cu 1 mai mari decât 9, 99, 999. De aceea fiecare cifră lasă ca rest chiar pe ea însăși.', rows: ['# 342', '342 = 3 · 100 + 4 · 10 + 2', '= 3 · 99 + 4 · 9 + 3 + 4 + 2', '3 + 4 + 2 = 9, deci 342 ⋮ 9'] },
          { title: '9 este mai tare', p: 'Orice număr divizibil cu 9 este divizibil și cu 3. Invers nu este mereu adevărat.', rows: ['45 ⋮ 9 și 45 ⋮ 3', '12 se împarte la 3, dar nu și la 9'] }
        ],
        pools: [['c6Dig39', 'c6Bins39', 'c6Pop39', 'c6Maze39', 'c6CritTf', 'c6Rest'], ['c6Dig39', 'c6Bins39', 'c6Pop39', 'c6Maze39', 'c6Rest', 'c6AddMin'], ['c6Dig39', 'c6Bins39', 'c6Pop39', 'c6Maze39', 'c6Rest', 'c6AddMin']] },
      { id: 'c3', title: 'Folosim criteriile', icon: 'bolt',
        learn: [
          { title: 'Două condiții deodată', p: 'Un număr se împarte exact la 6 dacă se împarte și la **2**, și la **3**. Verificăm pe rând.', rows: ['# 714', 'ultima cifră este 4, deci 714 ⋮ 2', '7 + 1 + 4 = 12, deci 714 ⋮ 3', '714 = 6 · 119'] },
          { title: 'Cifra lipsă', p: 'Căutăm cifra care face numărul divizibil. Pot fi mai multe răspunsuri.', rows: ['# 52▢ să se împartă exact la 3', '5 + 2 = 7', '7 + 2 = 9 și 7 + 5 = 12 și 7 + 8 = 15', 'cifrele bune sunt 2, 5, 8'] },
          { title: 'În viața de zi cu zi', p: 'Așezăm 234 de scaune în rânduri de câte 9. Rămâne vreunul?', rows: ['2 + 3 + 4 = 9', '234 ⋮ 9, deci nu rămâne niciunul', '234 : 9 = 26'] }
        ],
        pools: [['c6DigMix', 'c6Crit', 'c6CritSafe', 'c6Rows', 'c6AddMin', 'c6CritTf'], ['c6DigMix', 'c6Crit', 'c6CritSafe', 'c6Rows', 'c6AddMin', 'c6CritTf', 'c6Cards'], ['c6DigMix', 'c6Crit', 'c6CritSafe', 'c6Rows', 'c6AddMin', 'c6CritTf']] }
    ]
  };

  /* ------------------------------ tema 5 ------------------------------ */
  var S5 = {
    id: 's5', title: 'Numere prime și compuse', short: 'Numere prime',
    circles: [
      { id: 'c1', title: 'Prime și compuse', icon: 'bolt',
        learn: [
          { title: 'Exact doi divizori', p: 'Un număr **prim** are exact doi divizori: 1 și el însuși. Un număr **compus** are mai mulți. Numărul 1 nu este nici prim, nici compus.', rows: ['7 = 1 · 7, deci 7 este prim', '9 = 3 · 3, deci 9 este compus', '2 este singurul număr prim par'] },
          { title: 'Ciurul lui Eratostene', p: 'Eratostene, un savant grec, a găsit un mod de a „cerne” numerele prime. Taie multiplii și vezi ce rămâne.', game: { k: 'sieve', n: 50 } },
          { title: 'Este prim sau nu?', p: 'Încercăm împărțirea la **2, 3, 5, 7** și așa mai departe. Ne oprim când pătratul numărului încercat trece de numărul nostru.', rows: ['# 97', 'nu se împarte exact la 2, 3, 5, 7', '11 · 11 = 121 și 121 > 97', 'deci 97 este prim'] },
          { title: 'Capcane', p: 'Unele numere impare par prime, dar nu sunt.', rows: ['51 = 3 · 17', '57 = 3 · 19', '91 = 7 · 13'] }
        ],
        pools: [['c6PrimeSieve', 'c6PrimeTf', 'c6PrimePop', 'c6PrimeMaze', 'c6PrimeBins', 'c6Gold', 'c6PrimeMc'], ['c6PrimeSieve', 'c6PrimeTf', 'c6PrimePop', 'c6PrimeMaze', 'c6PrimeBins', 'c6Gold', 'c6PrimeNext', 'c6PrimeMc'], ['c6PrimeSieve', 'c6PrimePop', 'c6PrimeMaze', 'c6PrimeBins', 'c6Gold', 'c6PrimeNext', 'c6PrimeMc']] },
      { id: 'c2', title: 'Descompunerea în factori primi', icon: 'out',
        learn: [
          { title: 'Copacul factorilor', p: 'Orice număr compus se desface în **factori primi**. Atinge numărul și alege o înmulțire, până rămân doar numere prime.', game: { k: 'tree', n: 60 } },
          { title: 'Oricum ai merge', p: 'Poți începe cu orice înmulțire. La sfârșit ies **aceiași factori primi**.', rows: ['36 = 4 · 9 = 2^{2} · 3^{2}', '36 = 6 · 6 = 2 · 3 · 2 · 3', '36 = 2 · 18 = 2^{2} · 3^{2}'] },
          { title: 'Pe coloană', p: 'Împărțim mereu la cel mai mic număr prim posibil, până ajungem la 1.', rows: ['# 300', '300 : 2 = 150', '150 : 2 = 75', '75 : 3 = 25', '25 : 5 = 5 și 5 : 5 = 1', '300 = 2^{2} · 3 · 5^{2}'] }
        ],
        pools: [['c6Tree', 'c6FacNum', 'c6FacMatch', 'c6FacMc', 'c6FacOrder', 'c6FacBug', 'c6FacExp'], ['c6Tree', 'c6FacNum', 'c6FacMatch', 'c6FacMem', 'c6FacMc', 'c6FacOrder', 'c6FacBug', 'c6FacExp'], ['c6Tree', 'c6FacNum', 'c6FacMatch', 'c6FacMem', 'c6FacMc', 'c6FacBug', 'c6FacExp']] },
      { id: 'c3', title: 'Folosim descompunerea', icon: 'root',
        learn: [
          { title: 'Recunoaștem divizorii', p: 'Un divizor are doar factori primi ai numărului, fiecare cu exponent **cel mult egal**.', rows: ['# n = 2^{3} · 3 · 5', '2^{2} · 5 este divizor al lui n', '3^{2} nu este: exponent prea mare', '7 nu este: nu apare la n'] },
          { title: 'Împărțim fără numere mari', p: 'Scădem exponenții la fiecare factor.', rows: ['(2^{3} · 3 · 5) : (2 · 5)', '= 2^{2} · 3', '= 12'] },
          { title: 'Pătrate perfecte', p: 'Un număr este **pătrat perfect** când toți exponenții din descompunere sunt pari.', rows: ['144 = 2^{4} · 3^{2} = (2^{2} · 3)^{2} = 12^{2}', '72 = 2^{3} · 3^{2} nu este pătrat perfect', '72 · 2 = 144'] }
        ],
        pools: [['c6FacDiv', 'c6FacQuot', 'c6FacSq', 'c6FacLeast', 'c6Consec', 'c6FacMaze'], ['c6FacDiv', 'c6FacQuot', 'c6FacSq', 'c6FacLeast', 'c6Consec', 'c6FacMaze'], ['c6FacDiv', 'c6FacQuot', 'c6FacSq', 'c6FacLeast', 'c6Consec', 'c6FacMaze', 'c6Tree']] }
    ]
  };

  /* ------------------------------ tema 6 ------------------------------ */
  var S6 = {
    id: 's6', title: 'C.m.m.d.c. și c.m.m.m.c.', short: 'C.m.m.d.c., c.m.m.m.c.',
    circles: [
      { id: 'c1', title: 'Cel mai mare divizor comun', icon: 'interval',
        learn: [
          { title: 'Pachete la fel', p: 'Ai 18 mere și 24 de pere. Vrei pachete la fel, fără să rămână nimic. Câte pachete poți face **cel mult**?', game: { k: 'gifts', a: 18, b: 24, A: ['măr', 'mere'], B: ['pară', 'pere'] } },
          { title: 'C.m.m.d.c.', p: 'Numărul de pachete îl împarte exact și pe 18, și pe 24. Cel mai mare astfel de număr se numește **cel mai mare divizor comun** și se scrie (18, 24).', rows: ['# Divizorii', 'ai lui 18: 1, 2, 3, 6, 9, 18', 'ai lui 24: 1, 2, 3, 4, 6, 8, 12, 24', 'comuni: 1, 2, 3, 6', '(18, 24) = 6'] },
          { title: 'Cu factori primi', p: 'Luăm factorii **comuni**, fiecare la puterea **cea mai mică**.', rows: ['18 = 2 · 3^{2}', '24 = 2^{3} · 3', '(18, 24) = 2 · 3 = 6', '# La fel cu trei numere', '30 = 2 · 3 · 5', '(18, 24, 30) = 2 · 3 = 6'] },
          { title: 'Prime între ele', p: 'Dacă (a, b) = 1, numerele sunt **prime între ele**. Nu trebuie să fie ele însele prime.', rows: ['8 = 2^{3} și 15 = 3 · 5', '(8, 15) = 1', 'dacă b ∣ a, atunci (a, b) = b'] }
        ],
        pools: [['c6Gifts', 'c6Gcd', 'c6GcdMatch', 'c6Coprime', 'c6CommonDiv', 'c6DivsMulti', 'c6GcdFac'], ['c6Gifts', 'c6Gcd', 'c6GcdFac', 'c6GcdMatch', 'c6Coprime', 'c6CommonDiv', 'c6DivsMulti', 'c6Gcd3'], ['c6Gifts', 'c6Gcd', 'c6GcdFac', 'c6GcdMatch', 'c6Coprime', 'c6CommonDiv', 'c6DivsMulti', 'c6Gcd3']] },
      { id: 'c2', title: 'Cel mai mic multiplu comun', icon: 'repeat',
        learn: [
          { title: 'Două broaște', p: 'Broasca verde sare din 4 în 4, cea portocalie din 6 în 6. Unde se întâlnesc **prima dată**?', game: { k: 'frogs', a: 4, b: 6, max: 18 } },
          { title: 'C.m.m.m.c.', p: 'Locul întâlnirii se împarte exact la ambele numere. Cel mai mic astfel de număr nenul este **cel mai mic multiplu comun** și se scrie [4, 6].', rows: ['multiplii lui 4: 4, 8, 12, 16, 20, 24', 'multiplii lui 6: 6, 12, 18, 24', '[4, 6] = 12'] },
          { title: 'Cu factori primi', p: 'Luăm **toți** factorii, fiecare la puterea **cea mai mare**.', rows: ['12 = 2^{2} · 3', '18 = 2 · 3^{2}', '[12, 18] = 2^{2} · 3^{2} = 36', '# La fel cu trei numere', '8 = 2^{3}', '[8, 12, 18] = 2^{3} · 3^{2} = 72'] },
          { title: 'O legătură frumoasă', p: 'Dacă înmulțești c.m.m.d.c. cu c.m.m.m.c., obții produsul numerelor.', rows: ['(12, 18) = 6 și [12, 18] = 36', '6 · 36 = 216', '12 · 18 = 216'] }
        ],
        pools: [['c6Frogs', 'c6Lcm', 'c6LcmMatch', 'c6CommonMul', 'c6GlTf', 'c6LcmFac'], ['c6Frogs', 'c6Lcm', 'c6LcmFac', 'c6LcmMatch', 'c6CommonMul', 'c6GlProd', 'c6GlTf', 'c6Lcm3'], ['c6Frogs', 'c6Lcm', 'c6LcmFac', 'c6LcmMatch', 'c6CommonMul', 'c6GlProd', 'c6GlTf', 'c6Lcm3']] },
      { id: 'c3', title: 'Pe care îl folosim?', icon: 'scale',
        learn: [
          { title: 'Împărțim în părți egale', p: 'Când tăiem, împachetăm sau formăm echipe **cât mai mari** sau **cât mai multe**, căutăm c.m.m.d.c.', rows: ['# Sfori de 12 m și de 18 m, bucăți egale', '(12, 18) = 6', 'o bucată are cel mult 6 m'] },
          { title: 'Așteptăm un moment comun', p: 'Când două lucruri **se repetă** și vrem să știm când se potrivesc, căutăm c.m.m.m.c.', rows: ['# Autobuze la 12 și la 18 minute', '[12, 18] = 36', 'din nou împreună la 36 de minute'] },
          { title: 'Cu rest', p: 'Căutăm cel mai mic număr mai mare decât 1 care dă restul 1 și la împărțirea cu 4, și la împărțirea cu 6.', rows: ['fără rest: [4, 6] = 12', 'cu restul 1: 12 + 1 = 13', '13 : 4 = 3 rest 1 și 13 : 6 = 2 rest 1'] }
        ],
        pools: [['c6Which', 'c6Meet', 'c6Cut', 'c6RemOne', 'c6PackHow', 'c6Gifts', 'c6Frogs'], ['c6Which', 'c6Meet', 'c6Cut', 'c6RemOne', 'c6Gears', 'c6PackHow', 'c6Gifts'], ['c6Which', 'c6Meet', 'c6Cut', 'c6RemOne', 'c6Gears', 'c6PackHow', 'c6GlProd']] }
    ]
  };

  /* ------------------------------ tema 7 ------------------------------ */
  var S7 = {
    id: 's7', title: 'Expresii și ecuații', short: 'Expresii, ecuații',
    circles: [
      { id: 'c1', title: 'Expresii cu litere', icon: 'book',
        learn: [
          { title: 'Mașina secretă', p: 'O **expresie** cu x este ca o mașină: pui un număr în locul lui x și iese altul. Încearcă numere și ghicește regula.', game: { k: 'mach', f: '3x + 2', hi: 12 } },
          { title: 'Cum scriem', p: 'Între un număr și x, sau între un număr și o paranteză, punctul înmulțirii **nu se scrie**.', rows: ['4x înseamnă 4 · x', '2(x + 5) înseamnă 2 · (x + 5)', '# Pentru x = 3', '4 · 3 = 12 și 2 · (3 + 5) = 16'] },
          { title: 'Strângem x cu x', p: 'Adunăm și scădem doar termenii **asemenea**: x cu x, numere cu numere.', rows: ['2x + 3x = 5x', '7x − 4x = 3x', '5x − x = 4x', '2x + 3 rămâne așa'] },
          { title: 'Din cuvinte în expresii', p: '„**Cu**” înseamnă adunare sau scădere. „**De ... ori**” înseamnă înmulțire sau împărțire.', rows: ['cu 4 mai mult decât x: x + 4', 'de 4 ori mai mult decât x: 4x', 'cu 4 mai puțin decât x: x − 4', 'de 4 ori mai puțin decât x: x : 4'] }
        ],
        pools: [['c6Mach', 'c6Val', 'c6Like', 'c6LikeMatch', 'c6ExTf', 'c6Phrase', 'c6PhraseB', 'c6Geo'], ['c6Mach', 'c6Val', 'c6Like', 'c6LikeMatch', 'c6ExTf', 'c6Phrase', 'c6PhraseB', 'c6Geo'], ['c6Mach', 'c6Val', 'c6LikeMatch', 'c6ExTf', 'c6Phrase', 'c6PhraseB', 'c6Geo']] },
      { id: 'c2', title: 'Ecuații', icon: 'scale',
        learn: [
          { title: 'Balanța', p: 'O **ecuație** este ca o balanță în echilibru. Dacă faci **aceeași operație** pe ambele talere, rămâne în echilibru. Lasă un singur x.', game: { k: 'bal', l: [3, 4], r: [0, 19], ops: ['−4', ':3', '−3', ':2'] } },
          { title: 'Ce este o soluție', p: 'Partea din stânga egalului se numește **membrul stâng**, cea din dreapta **membrul drept**. O **soluție** face egalitatea adevărată.', rows: ['# 3x + 4 = 19', 'pentru x = 5: 3 · 5 + 4 = 19', 'deci 5 este soluție, S = ⟨5⟩'] },
          { title: 'Pas cu pas', p: 'Desfacem operațiile în ordine inversă, cu operația opusă.', rows: ['3x + 4 = 19', '3x = 19 − 4', '3x = 15', 'x = 15 : 3', 'x = 5'] },
          { title: 'Fără soluții în ℕ', p: 'Uneori niciun număr natural nu se potrivește. Atunci mulțimea soluțiilor este **vidă**: S = ∅.', rows: ['# 4x = 21', '21 nu se împarte exact la 4', 'S = ∅'] }
        ],
        pools: [['c6Bal', 'c6Eq', 'c6EqOrder', 'c6EqMatch', 'c6EqTf', 'c6EqPop', 'c6EqBug', 'c6EqChain'], ['c6Bal', 'c6Eq', 'c6EqOrder', 'c6EqMatch', 'c6EqTf', 'c6EqPop', 'c6EqBug', 'c6EqNo', 'c6EqChain'], ['c6Bal', 'c6Eq', 'c6EqMatch', 'c6EqTf', 'c6EqPop', 'c6EqBug', 'c6EqNo', 'c6EqChain']] },
      { id: 'c3', title: 'Ecuații mai lungi', icon: 'paren',
        learn: [
          { title: 'x în ambele părți', p: 'Când x apare pe ambele talere, scoatem câte un x din fiecare, până rămâne doar într-o parte.', game: { k: 'bal', l: [4, 2], r: [1, 14], ops: ['−x', '−2', ':3', '−1'] } },
          { title: 'Strângem termenii', p: 'Mai întâi adunăm termenii cu x și calculăm partea cu numere.', rows: ['2x + 5x = 100 − 2 · 15', '7x = 70', 'x = 70 : 7', 'x = 10'] },
          { title: 'Cu paranteze', p: 'Privim paranteza ca pe un singur număr. Aflăm întâi cât este ea.', rows: ['# 3(2 + x) = 27', '2 + x = 27 : 3', '2 + x = 9', 'x = 7'] },
          { title: 'x la împărțitor', p: 'Împărțitorul este egal cu deîmpărțitul împărțit la cât.', rows: ['# 42 : (x + 4) = 6', 'x + 4 = 42 : 6', 'x + 4 = 7', 'x = 3'] }
        ],
        pools: [['c6Bal2', 'c6Eq2', 'c6Eq2Order', 'c6Eq2Match', 'c6Eq2Tf', 'c6Eq2Bug', 'c6EqPop'], ['c6Bal2', 'c6Eq2', 'c6Eq2Order', 'c6Eq2Match', 'c6Eq2Tf', 'c6Eq2Bug', 'c6EqNo'], ['c6Bal2', 'c6Eq2', 'c6Eq2Order', 'c6Eq2Match', 'c6Eq2Tf', 'c6Eq2Bug', 'c6EqChain']] }
    ]
  };

  /* ------------------------------ tema 8 ------------------------------ */
  var S8 = {
    id: 's8', title: 'Probleme rezolvate cu ecuații', short: 'Probleme',
    circles: [
      { id: 'c1', title: 'De la poveste la ecuație', icon: 'link',
        learn: [
          { title: 'Alegem necunoscuta', p: 'Notăm cu **x** ceea ce nu știm. Apoi scriem povestea cu semne, bucată cu bucată.', rows: ['# 3 caiete și un stilou de 12 lei costă 27 de lei', 'un caiet: x', '3 caiete: 3x', 'totul: 3x + 12 = 27'] },
          { title: 'Când sunt două necunoscute', p: 'Pe a doua o scriem tot cu x, după legătura dintre ele.', rows: ['# Fetele sunt cu 4 mai multe decât băieții', 'băieți: x', 'fete: x + 4', 'împreună: x + x + 4'] },
          { title: 'Numere consecutive', p: 'Numerele vecine se scriu ușor cu x.', rows: ['x, x + 1, x + 2 sunt consecutive', 'x − 1 este predecesorul lui x', 'x + 1 este succesorul lui x'] }
        ],
        pools: [['c6Story', 'c6StoryB', 'c6StoryMatch', 'c6PhraseB', 'c6Phrase', 'c6Bal'], ['c6Story', 'c6StoryB', 'c6StoryMatch', 'c6PhraseB', 'c6Bal2', 'c6Phrase'], ['c6Story', 'c6StoryB', 'c6StoryMatch', 'c6PhraseB', 'c6Bal2']] },
      { id: 'c2', title: 'Rezolvăm probleme', icon: 'check',
        learn: [
          { title: 'Cinci pași', p: 'Citim, notăm cu x, scriem ecuația, o rezolvăm, apoi **verificăm** în poveste.', rows: ['# O clasă are 30 de elevi, fetele sunt cu 2 mai multe', 'x + x + 2 = 30', '2x = 28', 'x = 14 băieți și 14 + 2 = 16 fete', '14 + 16 = 30, se potrivește'] },
          { title: 'Restul de la cumpărături', p: 'Ce am plătit și restul fac împreună suma dată.', rows: ['# 4 cărți din 100 de lei, rest 28', '4x + 28 = 100', '4x = 72', 'x = 18'] },
          { title: 'Vârste', p: '„De 4 ori vârsta” se scrie 4x. Mama are de 4 ori vârsta fiicei, iar împreună au 45 de ani.', rows: ['x + 4x = 45', '5x = 45', 'x = 9', 'fiica are 9 ani, mama 36 de ani'] }
        ],
        pools: [['c6PrNum', 'c6PrClass', 'c6PrPens', 'c6PrRest', 'c6PrAge', 'c6PrCons', 'c6PrBus', 'c6StoryB'], ['c6PrNum', 'c6PrClass', 'c6PrPens', 'c6PrRest', 'c6PrAge', 'c6PrCons', 'c6PrPer', 'c6PrBus', 'c6StoryB'], ['c6PrNum', 'c6PrClass', 'c6PrPens', 'c6PrRest', 'c6PrAge', 'c6PrCons', 'c6PrPer', 'c6StoryB']] }
    ]
  };

  var API = {
    grade: 6, title: 'Clasa a 6-a', soon: ['Numere întregi', 'Numere raționale', 'Rapoarte și proporții', 'Elemente de geometrie'],
    chapters: [{ id: 'k1', n: 1, title: 'Numere naturale', sections: [S1, S2, S3, S4, S5, S6, S7, S8], upcoming: [] }]
  };
  /* spațiul dintre clasele unui număr mare nu se rupe la capăt de rând; numerele de 4 cifre se scriu legat, ca în exerciții */
  (function nb(o) { Object.keys(o).forEach(function (k) { if (typeof o[k] === 'string') o[k] = o[k].replace(/(^|[^\d ])( ?)(\d) (\d{3})(?! ?\d)/g, '$1$2$3$4').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0'); else if (o[k] && typeof o[k] === 'object') nb(o[k]); }); })(API.chapters);
  root.PCONTENT6 = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
