/* ============================================================
   Parcurs, clasa a 9-a, capitolul 1: Mulțimea numerelor reale (paginile „Învață” și exercițiile fiecărui cerculeț).
   Structura e explicată în content7.js, care adaugă clasa în listă. Generatoarele noi sunt în gens9.js și gens9b.js, restul vin de la clasa a 7-a.
   CONȚINUT DE VALIDAT: textele sunt scrise de AI, după ordinea și noțiunile din manual, și trebuie citite de un profesor.
   ============================================================ */
(function (root) {
  'use strict';

  /* ------------------------------ tema 1 ------------------------------ */
  var S1 = {
    id: 's1', title: 'Mulțimea numerelor reale. Intervale', short: 'Numere reale și intervale',
    circles: [
      { id: 'c1', title: 'Ce fel de numere sunt', icon: 'link',
        learn: [
          { title: 'Mulțimi care se cuprind una pe alta', p: 'Începem cu **ℕ**, numerele naturale. Adăugăm numerele negative și obținem **ℤ**. Adăugăm fracțiile și obținem **ℚ**. Adăugăm numerele iraționale și obținem **ℝ**. Atinge un număr și vezi unde stă.', reals: [['7', 'n'], ['−4', 'z'], ['{3/8}', 'q'], ['√25', 'n'], ['√11', 'i'], ['0,(3)', 'q'], ['π', 'i']] },
          { title: 'Rațional sau irațional?', p: 'Un număr **rațional** se scrie ca fracție. Zecimalele lui se termină sau se repetă. Un număr **irațional** are zecimale fără sfârșit, care nu se repetă.', rows: ['# Raționale', '√36 = 6', '0,(27) = {3/11}', '# Iraționale', '√2 = 1,41421356…', 'π = 3,14159265…'] },
          { title: 'Ce rămâne după scădere', p: 'Scrierea **A \\ B** înseamnă „elementele lui A care nu sunt în B”.', rows: ['ℤ \\ ℕ : numerele întregi negative', 'ℚ \\ ℤ : fracțiile care nu dau numere întregi', 'ℝ \\ ℚ : numerele iraționale'] }
        ],
        pools: [['setSwipe', 'irrMaze', 'realBins', 'realIn', 'realNote'], ['setSwipe', 'irrMaze', 'setDiff9', 'realBins', 'realIncl', 'rootBins'], ['setSwipe', 'irrMaze', 'setDiff9', 'irrMulti', 'realSign', 'rootBins']] },
      { id: 'c2', title: 'Numere periodice', icon: 'repeat',
        learn: [
          { title: 'Perioada peste cifre de 9', p: 'Dacă perioada începe imediat după virgulă, o scriem la numărător. La numitor punem atâția de **9** câte cifre are perioada.', rows: ['0,(7) = {7/9}', '0,(27) = {27/99} = {3/11}', '2,(5) = 2 + {5/9} = {23/9}'] },
          { title: 'De unde vine regula', p: 'Notăm numărul cu **x** și îl înmulțim cu 10. Partea de după virgulă rămâne la fel, așa că dispare la scădere.', rows: ['x = 0,(4)', '10x = 4,(4)', '10x − x = 4', '9x = 4, deci x = {4/9}'] },
          { title: 'Când perioada începe mai târziu', p: 'Din numărul format de **toate cifrele** scădem cifrele dinaintea perioadei. La numitor punem un 9 pentru fiecare cifră din perioadă și un 0 pentru fiecare cifră dinaintea ei.', rows: ['0,1(6) = {16 − 1/90} = {15/90} = {1/6}', '0,2(43) = {243 − 2/990} = {241/990}'] },
          { title: 'Calculăm cu fracții', p: 'Nu aduna zecimale fără sfârșit. Scrie-le ca fracții și calculul devine scurt.', rows: ['0,(3) + 0,(6) = {3/9} + {6/9} = 1', '0,1(6) + 0,(3) = {1/6} + {1/3} = {1/2}'] }
        ],
        pools: [['perMem', 'perOrder', 'perSum9', 'binsDec', 'perSimpleInt'], ['perMem', 'perOrder', 'perSum9', 'perMixedFrac', 'perMixedFill', 'perSimpleBug'], ['perMem', 'perOrder', 'perSum9', 'perMixedFrac', 'perMixedBug']] },
      { id: 'c3', title: 'Numere reale pe axă', icon: 'axis',
        learn: [
          { title: 'Desenăm un număr irațional', p: 'Construim un triunghi dreptunghic pe caroiaj. Ipotenuza lui poate avea o lungime irațională, pe care compasul o duce exact pe axă. Trage colțul și urmărește.', game: { k: 'hyp', w: 6, h: 5, a: 2, b: 1 } },
          { title: 'Teorema lui Pitagora', p: 'Pătratul ipotenuzei este egal cu **suma pătratelor catetelor**. Ca să desenăm √13, căutăm două pătrate cu suma 13.', rows: ['2^2 + 1^2 = 5, deci ipotenuza este √5', '3^2 + 2^2 = 13, deci ipotenuza este √13', '1^2 + (√2)^2 = 3, deci ipotenuza este √3'] },
          { title: 'Între ce numere întregi', p: 'Pentru un radical căutăm **pătratele perfecte vecine**. Apasă „Mai departe” și vezi unde se află √13.', squeeze: { a: 13, k: 0, lo: 3, depth: 2 } }
        ],
        pools: [['hypRoot', 'hypMc', 'axWhich', 'squeezeInt', 'hypRad'], ['hypRoot', 'hypMc', 'hypRad', 'axBetween', 'squeezeDec', 'binsRootLoc'], ['hypRoot', 'hypMc', 'hypRad', 'axBetween', 'squeezeDec', 'zoomBetween']] },
      { id: 'c4', title: 'Intervale', icon: 'interval',
        learn: [
          { title: 'O bucată din axă', p: 'Un **interval** cuprinde toate numerele dintre două capete. Paranteza **pătrată** arată că un capăt este inclus, iar cea **rotundă** că nu este.', iv: { min: -5, max: 5, a: -2, b: 3, ca: true, cb: false, la: '−2', lb: '3' }, rows: ['Pe axă este [−2; 3)', '−2 ≤ x < 3'] },
          { title: 'Fără capăt', p: 'Semnul **∞** se citește „infinit” și arată că intervalul nu se oprește. Infinitul nu este un număr, deci lângă el punem mereu paranteză **rotundă**.', iv: { min: -5, max: 5, a: 1, b: null, ca: false, cb: false, la: '1' }, rows: ['x > 1 înseamnă (1; +∞)', 'x ≤ 4 înseamnă (−∞; 4]'] },
          { title: 'Reuniune și intersecție', p: '**A ∪ B** strânge toate numerele din A și din B. **A ∩ B** păstrează doar numerele care sunt în amândouă.', rows: ['A = [−1; 3) și B = [2; 5]', 'A ∪ B = [−1; 5]', 'A ∩ B = [2; 3)'] }
        ],
        pools: [['ivDraw9', 'ivMc9', 'ivMatch9', 'ivSwipe9', 'ivCount9'], ['ivDraw9', 'ivMc9', 'ivMatch9', 'ivSwipe9', 'ivOps9', 'ivCount9'], ['ivDraw9', 'ivMatch9', 'ivSwipe9', 'ivOps9', 'ivCount9']] }
    ]
  };

  /* ------------------------------ tema 2 ------------------------------ */
  var S2 = {
    id: 's2', title: 'Modulul numărului real', short: 'Modulul',
    circles: [
      { id: 'c1', title: 'Definiție și proprietăți', icon: 'bars',
        learn: [
          { title: 'Distanța până la 0', p: 'Modulul unui număr este distanța lui până la **0**. De aceea nu este niciodată negativ. Trage punctul pe axă.', mod: { min: -5, max: 5, sub: 2 } },
          { title: 'Regula cu două cazuri', p: 'Dacă numărul este pozitiv sau 0, îl păstrăm. Dacă este negativ, îi schimbăm semnul.', rows: ['|x| = x, dacă x ≥ 0', '|x| = −x, dacă x < 0', '|−9| = −(−9) = 9'] },
          { title: 'Cu ce se împacă modulul', p: 'Modulul trece prin înmulțire, prin împărțire și prin putere. La **adunare** regula nu merge.', rows: ['|(−2) · 5| = |−2| · |5| = 10', '|−3|^2 = 9', '√[(−6)^2] = |−6| = 6', '# Atenție la adunare', '|−2 + 5| = 3, dar |−2| + |5| = 7'] }
        ],
        pools: [['modSwipe', 'modMem', 'modNum', 'modAxis', 'modMatch'], ['modSwipe', 'modMem', 'modProp', 'modOps', 'modTrue'], ['modSwipe', 'modMem', 'modProp', 'modOps', 'modSteps']] },
      { id: 'c2', title: 'Explicităm modulul', icon: 'out',
        learn: [
          { title: 'Întâi aflăm semnul', p: 'Ca să scoatem barele, trebuie să știm dacă numărul dintre ele este pozitiv sau negativ. Comparăm **pătratele**.', rows: ['# |3 − √2|', '9 > 2, deci 3 > √2', '|3 − √2| = 3 − √2', '# |1 − √7|', '1 < 7, deci 1 < √7', '|1 − √7| = √7 − 1'] },
          { title: 'Când schimbăm semnul', p: 'Dacă diferența este negativă, **inversăm termenii**. Rezultatul devine pozitiv.', rows: ['2 − √5 < 0', '|2 − √5| = √5 − 2'] },
          { title: 'Un produs surpriză', p: 'Înmulțim o diferență cu suma acelorași numere. Radicalii dispar!', rows: ['|1 − √7| · (1 + √7)', '= |1^2 − (√7)^2|', '= |1 − 7| = 6'] }
        ],
        pools: [['negMaze', 'modMatch9', 'modConj', 'signDiff', 'modTwoRoots'], ['negMaze', 'modMatch9', 'modConj', 'modTwoRoots', 'modExp'], ['negMaze', 'modMatch9', 'modConj', 'modTwoRoots', 'modBug']] },
      { id: 'c3', title: 'Ecuații cu modul', icon: 'scale',
        learn: [
          { title: 'Două puncte la aceeași distanță', p: 'Ecuația **|x| = 3** întreabă: ce numere sunt la distanța 3 de 0? Sunt două, câte unul de fiecare parte.', iv: { min: -5, max: 5, pts: [[-3, '−3'], [3, '3']] }, rows: ['|x| = 3 are soluțiile −3 și 3', '|x| = 0 are doar soluția 0', '|x| = −2 nu are soluții'] },
          { title: 'O expresie între bare', p: 'Dacă **|3x − 7| = 8**, atunci între bare este 8 sau −8. Rezolvăm două ecuații.', rows: ['# Prima', '3x − 7 = 8, deci x = 5', '# A doua', '3x − 7 = −8, deci x = −{1/3}'] },
          { title: 'Module în ambele părți', p: 'Două numere au același modul dacă sunt **egale** sau **opuse**.', rows: ['|3x − 1| = |1 − x|', '# Egale', '3x − 1 = 1 − x, deci x = {1/2}', '# Opuse', '3x − 1 = −(1 − x), deci x = 0'] }
        ],
        pools: [['modLin', 'modLinSteps', 'modSolSwipe', 'modEq', 'modEqBins'], ['modLin', 'modLinSteps', 'modSolSwipe', 'modPairEq', 'modShift', 'modEqCount'], ['modLin', 'modPairEq', 'modSolSwipe', 'modProdEq', 'modLinSteps']] },
      { id: 'c4', title: 'Inecuații cu modul', icon: 'interval',
        learn: [
          { title: 'Mai aproape de 0', p: '**|x| ≤ 3** cere numerele aflate la cel mult 3 unități de 0. Ele formează un interval.', iv: { min: -5, max: 5, a: -3, b: 3, ca: true, cb: true, la: '−3', lb: '3' }, rows: ['−3 ≤ x ≤ 3', 'x ∈ [−3; 3]'] },
          { title: 'Mai departe de 0', p: '**|x| > 2** cere numerele aflate la mai mult de 2 unități de 0. Ele stau în două părți ale axei.', iv: { min: -5, max: 5, list: [{ a: null, b: -2, ca: false, cb: false }, { a: 2, b: null, ca: false, cb: false }] }, rows: ['x < −2 sau x > 2', 'x ∈ (−∞; −2) ∪ (2; +∞)'] },
          { title: 'Alt centru', p: '**|x − 1| ≤ 2** măsoară distanța până la **1**, nu până la 0. Pornim din 1 și mergem 2 unități în ambele părți.', iv: { min: -5, max: 5, a: -1, b: 3, ca: true, cb: true, la: '−1', lb: '3' }, rows: ['1 − 2 = −1 și 1 + 2 = 3', 'x ∈ [−1; 3]'] }
        ],
        pools: [['modIvMc', 'modIvMatch', 'modIvDraw', 'modIvInts', 'modIvSwipe'], ['modIvMc', 'modIvMatch', 'modIvDraw', 'modIvInts', 'modIvSwipe', 'modLess'], ['modIvMc', 'modIvMatch', 'modIvDraw', 'modIvInts', 'modIvSwipe']] }
    ]
  };

  /* ------------------------------ tema 3 ------------------------------ */
  var S3 = {
    id: 's3', title: 'Compararea numerelor reale. Probleme din viața reală', short: 'Compararea. Probleme reale',
    circles: [
      { id: 'c1', title: 'Proprietățile operațiilor', icon: 'plus',
        learn: [
          { title: 'Ordinea o alegi tu', p: 'La adunare și la înmulțire putem schimba ordinea și putem muta parantezele. Caută perechi care dau **10** sau **100**.', rows: ['25 · 37 · 4 = 25 · 4 · 37 = 3700', '√5 + 18 − √5 = 18', '√3 · 7 · √3 = 3 · 7 = 21'] },
          { title: 'Factorul comun', p: 'Dacă doi termeni au același factor, îl scriem o singură dată, în fața parantezei.', rows: ['a · b + a · c = a · (b + c)', '13 · 64 + 13 · 36 = 13 · 100 = 1300'] },
          { title: 'Ce facem întâi', p: 'Întâi calculăm în **paranteze**. Urmează puterile, apoi înmulțirile și împărțirile, de la stânga la dreapta. La sfârșit vin adunările și scăderile.', rows: ['20 : 5 · 2 + 6^2 = 8 + 36 = 44', '20 : (5 · 2) + 6^2 = 2 + 36 = 38', '(20 : 5 · 2 + 6)^2 = 14^2 = 196'] }
        ],
        pools: [['propMatch', 'smart9', 'opsFill', 'lawSwipe', 'numPyr'], ['smart9', 'opsFill', 'parMc', 'lawSwipe', 'numPyr', 'propMatch'], ['smart9', 'opsFill', 'parMc', 'numPyr', 'ordRad']] },
      { id: 'c2', title: 'Comparăm și ordonăm', icon: 'scale',
        learn: [
          { title: 'Aproximăm radicalii', p: 'Ca să comparăm numere cu radicali, le aproximăm cu o zecimală. Dacă sunt foarte aproape, luăm mai multe zecimale.', rows: ['√5 ≈ 2,2 și 4 − √5 ≈ 1,8', '1 + √3 ≈ 2,7 și 2 + √2 ≈ 3,4', '1 + √3 < 2 + √2'] },
          { title: 'Sau comparăm pătratele', p: 'Pentru numere **pozitive**, cel cu pătratul mai mare este mai mare.', rows: ['3√2 și 2√5', '(3√2)^2 = 18 și (2√5)^2 = 20', '3√2 < 2√5'] },
          { title: 'Ce se întâmplă cu semnul', p: 'Adunăm același număr: semnul rămâne. Înmulțim cu un număr pozitiv: semnul rămâne. Înmulțim cu un număr **negativ**: semnul **se întoarce**.', rows: ['2 < 5', '2 + 3 < 5 + 3', '2 · 4 < 5 · 4', '2 · (−1) > 5 · (−1)'] }
        ],
        pools: [['cmp9', 'rank9', 'ineqSwipe', 'cmpReal', 'gtMaze'], ['cmp9', 'rank9', 'ineqSwipe', 'gtMaze', 'cmpCoef', 'diffBins'], ['cmp9', 'rank9', 'ineqSwipe', 'gtMaze', 'cmpProof', 'rankReal']] },
      { id: 'c3', title: 'Rapoarte și proporții', icon: 'divide',
        learn: [
          { title: 'Două rapoarte egale', p: 'O **proporție** este egalitatea a două rapoarte. Înmulțind pe diagonală obținem același rezultat.', rows: ['{6/8} = {9/12}', '6 · 12 = 72', '8 · 9 = 72'] },
          { title: 'Cresc împreună', p: 'De două ori mai multe porții cer de două ori mai multă făină. Cel mai simplu este să aflăm cât revine la **o porție**.', rows: ['# Pentru 6 porții: 240 g', 'Pentru o porție: 240 : 6 = 40', 'Pentru 4 porții: 40 · 4 = 160'] },
          { title: 'Una crește, alta scade', p: 'Mai mulți muncitori termină **mai repede**. Aici rămâne la fel **produsul**.', rows: ['# 4 muncitori, 6 zile', '4 · 6 = 24 de zile pentru unul singur', '8 muncitori: 24 : 8 = 3 zile'] }
        ],
        pools: [['propX', 'ratioFill', 'ratioMaze', 'recipe9'], ['propX', 'ratioFill', 'ratioMaze', 'recipe9', 'inverse9'], ['propX', 'ratioMaze', 'recipe9', 'inverse9']] },
      { id: 'c4', title: 'Procente', icon: 'decimal',
        learn: [
          { title: 'Trage prețul', p: 'Prețul de pornire înseamnă **100%**. Trage și vezi ce procent reprezintă prețul nou.', game: { k: 'pct', base: 200, max: 400, step: 10, unit: 'lei' } },
          { title: 'Procentul este o fracție', p: '**p%** înseamnă {p/100}. Ca să aflăm procentul dintr-un număr, înmulțim.', rows: ['32% din 50 = 50 · {32/100} = 16', '25% = {1/4}', '120% = {6/5}'] },
          { title: 'Două scumpiri nu se adună', p: 'Un preț de 100 de lei crește cu 20%, apoi încă o dată cu 20%. A doua creștere se calculează din **120**, nu din 100.', rows: ['100 · 1,2 = 120', '120 · 1,2 = 144', 'Creșterea totală este de 44%, nu de 40%'] },
          { title: 'Înapoi la prețul vechi', p: 'După o reducere de 20%, prețul este 160 de lei. El reprezintă **80%** din prețul vechi.', rows: ['160 : {80/100} = 200', '# Verificare', '200 · {20/100} = 40 și 200 − 40 = 160'] }
        ],
        pools: [['pctPull', 'pctMem', 'pctPart', 'pctBack'], ['pctPull', 'pctMem', 'pctPart', 'pctBack', 'pctTwice'], ['pctPull', 'pctMem', 'pctBack', 'pctTwice', 'pctPart']] }
    ]
  };

  /* ------------------------------ tema 4 ------------------------------ */
  var S4 = {
    id: 's4', title: 'Operații cu radicali', short: 'Radicali',
    circles: [
      { id: 'c1', title: 'Proprietățile radicalilor', icon: 'root',
        learn: [
          { title: 'Radicalul unui pătrat', p: 'Radicalul nu dă niciodată un număr negativ. De aceea **√[a^2] = |a|**.', rows: ['√[7^2] = 7', '√[(−7)^2] = |−7| = 7', '(√7)^2 = 7'] },
          { title: 'Când apare o literă', p: 'La **√[x^2]** ne uităm la semnul lui x. Dacă x este negativ, rezultatul este **−x**, un număr pozitiv.', rows: ['√[25x^2] = 5 · |x|', '# Pentru x > 0', '√[25x^2] = 5x', '# Pentru x < 0', '√[25x^2] = −5x'] },
          { title: 'Produs și cât', p: 'Radicalul se desparte la înmulțire și la împărțire, pentru numere pozitive.', rows: ['√[4 · 25] = √4 · √25 = 10', '√[{49/9}] = {√49/√9} = {7/3}', '√3 · √12 = √36 = 6'] },
          { title: 'Capcana adunării', p: 'La adunare și la scădere radicalul **nu** se desparte. Întâi calculăm sub radical.', rows: ['√[9 + 16] = √25 = 5', '√9 + √16 = 3 + 4 = 7'] }
        ],
        pools: [['rootSwipe', 'rootMem9', 'rootMix9', 'rootMul', 'rootDiv'], ['rootSwipe', 'rootMem9', 'rootMix9', 'rootMixed9', 'rootSplit', 'radLet'], ['rootSwipe', 'rootMem9', 'rootMix9', 'rootMixed9', 'rootOne', 'radLet']] },
      { id: 'c2', title: 'Factori sub radical', icon: 'out',
        learn: [
          { title: 'Doi factori egali ies ca unul', p: 'Descompunem numărul de sub radical. Atinge doi factori egali și scoate-i afară.', pull: [2, 2, 2, 3, 3] },
          { title: 'Mai repede, cu un pătrat perfect', p: 'Căutăm cel mai mare **pătrat perfect** la care se împarte numărul.', rows: ['√72 = √[36 · 2] = 6√2', '√75 = √[25 · 3] = 5√3', '√48 = √[16 · 3] = 4√3'] },
          { title: 'Drumul înapoi', p: 'Un număr pozitiv intră sub radical **la pătrat**. Așa comparăm ușor doi radicali.', rows: ['5√2 = √[25 · 2] = √50', '4√3 = √[16 · 3] = √48', '4√3 < 5√2'] }
        ],
        pools: [['simMaze', 'outFill', 'pullOut', 'outMatch', 'inRad'], ['simMaze', 'outFill', 'outRad', 'inMatch', 'outBug', 'binsCoef'], ['simMaze', 'outFill', 'outRad', 'rankCoef', 'inNeg', 'inBug']] },
      { id: 'c3', title: 'Adunăm și înmulțim', icon: 'plus',
        learn: [
          { title: 'Radicali asemenea', p: 'Adunăm doar radicali cu **același număr** sub radical, așa cum adunăm mere cu mere.', rows: ['2√3 + 5√3 = 7√3', '√2 + √3 nu se poate scrie mai scurt'] },
          { title: 'Întâi scoatem factorii', p: 'De multe ori radicalii par diferiți, dar devin asemenea.', rows: ['√75 − √12 + √3', '= 5√3 − 2√3 + √3', '= 4√3'] },
          { title: 'Înmulțirea', p: 'Înmulțim numerele din față între ele și numerele de sub radical între ele.', rows: ['2√3 · 5√2 = 10√6', '√6 · √2 = √12 = 2√3', '√2 · (√8 + 3) = 4 + 3√2'] }
        ],
        pools: [['addFill', 'radSum9', 'simBins', 'mulRad', 'addSim'], ['addFill', 'radSum9', 'mulRad', 'addOutSteps', 'distRad', 'addOutBug'], ['radSum9', 'addFill', 'distRad', 'mulRad', 'commonRad', 'addOutSteps']] },
      { id: 'c4', title: 'Formule cu radicali', icon: 'square',
        learn: [
          { title: 'Suma înmulțită cu diferența', p: 'Folosim **(a − b) · (a + b) = a^2 − b^2**. Cu radicali, rezultatul nu mai are niciun radical.', rows: ['(√7 − √2) · (√7 + √2)', '= (√7)^2 − (√2)^2', '= 7 − 2 = 5'] },
          { title: 'Pătratul unei sume', p: 'Folosim **(a + b)^2 = a^2 + 2ab + b^2**. Nu uita dublul produsului!', rows: ['(√3 + √5)^2', '= 3 + 2 · √3 · √5 + 5', '= 8 + 2√15'] },
          { title: 'Pătratul unei diferențe', p: 'La diferență doar **termenul din mijloc** are minus.', rows: ['(3 − √2)^2', '= 9 − 6√2 + 2', '= 11 − 6√2'] },
          { title: 'Radical sub radical', p: 'Dacă recunoaștem un pătrat sub radical, radicalul mare dispare. Îl scriem ca modul.', rows: ['16 − 6√7 = (3 − √7)^2', '√[16 − 6√7] = |3 − √7|', '3 > √7, deci rezultatul este 3 − √7'] }
        ],
        pools: [['conjNum', 'sqForm', 'sqFill', 'compRad', 'areaRad9'], ['conjNum', 'sqForm', 'sqFill', 'sqBug9', 'areaRad9', 'compRad'], ['conjNum', 'sqForm', 'sqFill', 'sqBug9', 'compRad', 'areaRad9']] }
    ]
  };

  /* ------------------------------ tema 5 ------------------------------ */
  var S5 = {
    id: 's5', title: 'Raționalizarea numitorului', short: 'Raționalizarea',
    circles: [
      { id: 'c1', title: 'Un radical la numitor', icon: 'divide',
        learn: [
          { title: 'De ce raționalizăm', p: 'Este greu să împarți la 1,41421356… Mult mai ușor este să împarți la 2. **Raționalizăm**, adică scăpăm de radicalul de la numitor.', rows: ['{1/√2} = {√2/2}', '√2 : 2 ≈ 1,41 : 2 ≈ 0,71'] },
          { title: 'Amplificăm cu același radical', p: 'Înmulțim sus și jos cu radicalul de la numitor. Valoarea fracției nu se schimbă, iar **√a · √a = a**.', rows: ['{6/√3} = {6 · √3/√3 · √3}', '= {6√3/3}', '= 2√3'] },
          { title: 'Un număr în fața radicalului', p: 'La {14/3√7} amplificăm doar cu **√7**. Numărul 3 este deja rațional.', rows: ['{14/3√7} = {14√7/3 · 7}', '= {14√7/21}', '= {2√7/3}'] }
        ],
        pools: [['ampMc', 'ratOne', 'ratFill', 'ratMem'], ['ratOne', 'ratFill', 'ratMem', 'ratBug9', 'ratFrac'], ['ratOne', 'ratFill', 'ratMem', 'ratBug9', 'ratFrac']] },
      { id: 'c2', title: 'Expresii conjugate', icon: 'signs',
        learn: [
          { title: 'Se schimbă un singur semn', p: 'Expresiile **a + √b** și **a − √b** se numesc **conjugate**. Au aceiași termeni, doar semnul dintre ei diferă.', rows: ['4 − √10 și 4 + √10', '√7 + 2 și √7 − 2', '√5 − √3 și √5 + √3'] },
          { title: 'Produsul nu are radicali', p: 'Produsul a două expresii conjugate este **diferența pătratelor**.', rows: ['(4 − √10) · (4 + √10)', '= 16 − 10 = 6'] },
          { title: 'Cine este primul termen', p: 'Scădem pătratul termenului care **își schimbă semnul**.', rows: ['(√7 − 2) · (√7 + 2) = 7 − 4 = 3', '(2 − √7) · (2 + √7) = 4 − 7 = −3'] }
        ],
        pools: [['conjPick', 'conjMem', 'conjFill', 'conjSwipe', 'conjNum'], ['conjPick', 'conjMem', 'conjFill', 'conjSwipe', 'conjNum'], ['conjPick', 'conjMem', 'conjFill', 'conjSwipe', 'conjNum']] },
      { id: 'c3', title: 'Numitor cu doi termeni', icon: 'order',
        learn: [
          { title: 'Amplificăm cu conjugata', p: 'Dacă la numitor este o sumă sau o diferență, amplificăm cu **expresia conjugată**.', rows: ['{3/4 − √10}', '= {3 · (4 + √10)/(4 − √10) · (4 + √10)}', '= {3 · (4 + √10)/6}', '= {4 + √10/2}'] },
          { title: 'Nu amplifica doar cu radicalul', p: 'Încearcă la {1/2 − √3} să amplifici cu √3. La numitor rămâne tot un radical.', rows: ['(2 − √3) · √3 = 2√3 − 3', '# Cu expresia conjugată', '(2 − √3) · (2 + √3) = 4 − 3 = 1', '{1/2 − √3} = 2 + √3'] },
          { title: 'Simplificăm la sfârșit', p: 'Lasă numărătorul **nedesfăcut** până la capăt. Vezi mai ușor cu ce simplifici.', rows: ['{8/√7 − √3} = {8 · (√7 + √3)/7 − 3}', '= {8 · (√7 + √3)/4}', '= 2 · (√7 + √3)'] }
        ],
        pools: [['ratConj', 'ratConjFill', 'ratSteps', 'ratConjBug'], ['ratConj', 'ratConjFill', 'ratSteps', 'ratConjBug', 'ratConjMc'], ['ratConj', 'ratConjFill', 'ratSteps', 'ratConjBug', 'ratConjMc']] },
      { id: 'c4', title: 'Calcule ca la examen', icon: 'bolt',
        learn: [
          { title: 'Primul pas: fracția', p: 'La examen apare des un calcul cu o fracție și câțiva radicali. Întâi **raționalizăm** fracția.', rows: ['{2/√7 − 3} + √7 + 4', '{2/√7 − 3} = {2 · (√7 + 3)/7 − 9}', '= −(√7 + 3)', '# Punem totul la un loc', '−√7 − 3 + √7 + 4 = 1'] },
          { title: 'Împărțim termen cu termen', p: 'O sumă la numărător se poate împărți **pe bucăți**.', rows: ['{2√3 + 9/√3} − √27', '{2√3/√3} = 2 și {9/√3} = 3√3', '√27 = 3√3', '2 + 3√3 − 3√3 = 2'] },
          { title: 'Verifică la sfârșit', p: 'Aproximează radicalii și vezi dacă rezultatul este potrivit. O verificare durează câteva secunde.', rows: ['√75 − √12 − {9/√3}', '= 5√3 − 2√3 − 3√3 = 0', '√75 ≈ 8,66 și √12 ≈ 3,46', '{9/√3} ≈ 5,2', '8,66 − 3,46 − 5,2 = 0'] }
        ],
        pools: [['egSum', 'egSplit', 'egRad', 'egDiff'], ['egSum', 'egSplit', 'egRad', 'egDiff', 'egSteps'], ['egSum', 'egSplit', 'egRad', 'egDiff', 'egSteps']] }
    ]
  };

  /* ------------------------------ tema 6 ------------------------------ */
  var S6 = {
    id: 's6', title: 'Puteri cu exponent întreg', short: 'Puteri',
    circles: [
      { id: 'c1', title: 'Exponentul negativ', icon: 'power',
        learn: [
          { title: 'Scara puterilor', p: 'Un pas la dreapta înmulțește cu 2. Un pas la stânga **împarte la 2**. Coboară sub exponentul 0 și vezi ce obții.', game: { k: 'pw', base: 2, lo: -3, hi: 3 } },
          { title: 'Inversul puterii', p: 'Pentru orice a diferit de 0, **a^{−n} = {1/a^n}**. Exponentul negativ nu face rezultatul negativ!', rows: ['5^{−2} = {1/5^2} = {1/25}', '10^{−3} = {1/1000} = 0,001', '7^0 = 1', '0^0 nu are sens'] },
          { title: 'La fracții, răsturnăm', p: 'Inversul lui {2/3} este {3/2}. Răsturnăm fracția, iar exponentul devine pozitiv.', rows: ['({2/3})^{−2} = ({3/2})^2 = {9/4}', '({1/4})^{−1} = 4', '(0,1)^{−2} = 10^2 = 100'] }
        ],
        pools: [['powNeg', 'powMem', 'powBins9', 'powSwipe'], ['powNeg', 'powMem', 'powBins9', 'powSwipe'], ['powNeg', 'powMem', 'powBins9', 'powSwipe', 'powTrue']] },
      { id: 'c2', title: 'Regulile puterilor', icon: 'times',
        learn: [
          { title: 'Aceleași reguli', p: 'Regulile puterilor rămân la fel și cu exponenți negativi. Lucrăm doar cu **exponenții**.', rows: ['# Înmulțire: îi adunăm', '3^{−2} · 3^5 = 3^{−2 + 5} = 3^3', '# Împărțire: îi scădem', '3^2 : 3^5 = 3^{2 − 5} = 3^{−3}', '# Puterea unei puteri: îi înmulțim', '(3^{−2})^3 = 3^{−2 · 3} = 3^{−6}'] },
          { title: 'Atenție la minus minus', p: 'Când împărțim la o putere cu exponent negativ, **scădem un număr negativ**, deci adunăm.', rows: ['2^3 : 2^{−4} = 2^{3 − (−4)} = 2^7'] },
          { title: 'Același exponent', p: 'Dacă exponenții sunt egali, putem înmulți sau împărți **bazele**.', rows: ['2^4 · 5^4 = 10^4 = 10000', '6^3 : 2^3 = 3^3 = 27', '2^{−2} · 5^{−2} = 10^{−2} = 0,01'] }
        ],
        pools: [['expNeg', 'powPyr', 'powFill', 'powMaze'], ['expNeg', 'powPyr', 'powFill', 'powMaze', 'powBug9', 'powLet'], ['expNeg', 'powPyr', 'powFill', 'powMaze', 'powBug9', 'powLet']] },
      { id: 'c3', title: 'Numere uriașe și minuscule', icon: 'decimal',
        learn: [
          { title: 'Mută virgula', p: 'Trage virgula. Numărul din față se schimbă, iar puterea lui 10 **îl compensează**. Oprește-te când în față este un număr de la 1 până la 10.', game: { k: 'comma', digits: '00045', p0: 1 } },
          { title: 'Scrierea științifică', p: 'Scriem numărul ca **a · 10^n**, unde 1 ≤ a < 10. Așa scriem scurt numere foarte mari sau foarte mici.', rows: ['300000 = 3 · 10^5', '45000 = 4,5 · 10^4', '0,0007 = 7 · 10^{−4}', '0,025 = 2,5 · 10^{−2}'] },
          { title: 'Calculăm pe bucăți', p: 'Înmulțim separat numerele din față și separat puterile lui 10.', rows: ['(2,5 · 10^{−3}) · (8 · 10^4)', '= (2,5 · 8) · 10^{−3 + 4}', '= 20 · 10 = 200'] },
          { title: 'Cât de mare este Soarele', p: 'Masa Soarelui este de circa **2 · 10^{30}** kg, iar a Pământului de circa **6 · 10^{24}** kg. Împărțim și vedem de câte ori este mai greu.', rows: ['{2 · 10^{30}/6 · 10^{24}} = {2/6} · 10^6', '{1/3} · 10^6 ≈ 333333', 'De circa 330 de mii de ori'] }
        ],
        pools: [['commaSci', 'sciMatch', 'sciNorm', 'sciRank'], ['commaSci', 'sciMatch', 'sciNorm', 'sciRank', 'sciCalc', 'sciSpace'], ['commaSci', 'sciNorm', 'sciRank', 'sciCalc', 'sciSpace']] },
      { id: 'c4', title: 'Puteri, ca la examen', icon: 'bolt',
        learn: [
          { title: 'Căutăm o bază comună', p: '4, 8, 16 și 32 sunt puteri ale lui **2**. 9, 27 și 81 sunt puteri ale lui **3**. Scriem totul cu aceeași bază.', rows: ['4^3 = (2^2)^3 = 2^6', '8^5 = (2^3)^5 = 2^{15}', '9^{−3} = (3^2)^{−3} = 3^{−6}'] },
          { title: 'Un calcul întreg', p: 'După ce avem o singură bază, lucrăm doar cu **exponenții**.', rows: ['{2^{23}/4^3 · 8^5} = {2^{23}/2^6 · 2^{15}}', '= {2^{23}/2^{21}}', '= 2^2 = 4'] },
          { title: 'Când bazele au factori diferiți', p: 'Desfacem bazele în **factori primi** și grupăm puterile cu aceeași bază.', rows: ['{6^4 · 2^{−2}/2^2 · 3^3}', '6^4 = 2^4 · 3^4', '# Exponenții lui 2 și ai lui 3', '4 − 2 − 2 = 0 și 4 − 3 = 1', 'Rezultatul este 2^0 · 3^1 = 3'] }
        ],
        pools: [['baseFill', 'egPow', 'egPowSteps', 'egTen'], ['baseFill', 'egPow', 'egPowSteps', 'egTen', 'powRad9'], ['baseFill', 'egPow', 'egPowSteps', 'egTen', 'powRad9']] }
    ]
  };

  var API = { grade: 9, title: 'Clasa a 9-a', soon: ['Rapoarte algebrice', 'Funcții', 'Ecuații și sisteme', 'Inecuații', 'Probabilități și statistică'],
    chapters: [{ id: 'k1', n: 1, title: 'Mulțimea numerelor reale', sections: [S1, S2, S3, S4, S5, S6], upcoming: [] }] };
  root.PCONTENT9 = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
