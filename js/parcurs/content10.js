/* ============================================================
   Parcurs, clasa a 10-a, capitolul 1: Numere reale, puteri și logaritmi (paginile „Învață” și exercițiile fiecărui cerculeț).
   Structura e explicată în content7.js, care adaugă clasa în listă. Generatoarele sunt în gens10a.js și gens10b.js, jocurile în games10.js.
   Capitolul unește două module din manual: recapitularea despre numere reale și modulul despre radicali, puteri și logaritmi.
   CONȚINUT DE VALIDAT: textele sunt scrise de AI, după ordinea și noțiunile din manual, și trebuie citite de un profesor.
   ============================================================ */
(function (root) {
  'use strict';

  /* ------------------------------ tema 1 ------------------------------ */
  var S1 = {
    id: 's1', title: 'Numere raționale și iraționale', short: 'Raționale și iraționale',
    circles: [
      { id: 'c1', title: 'Rațional sau irațional', icon: 'link',
        learn: [
          { title: 'Fiecare număr la locul lui', p: 'Numerele reale sunt de două feluri: **raționale**, care se scriu ca fracție, și **iraționale**, care nu se pot scrie așa. Atinge un număr și vezi unde stă.', reals: [['5', 'n'], ['−2', 'z'], ['{3/4}', 'q'], ['√16', 'n'], ['√7', 'i'], ['1,(3)', 'q'], ['π', 'i']] },
          { title: 'Se vede după zecimale', p: 'La un număr rațional zecimalele se termină sau se repetă. La unul irațional nu se întâmplă nici una, nici alta.', rows: ['# Raționale', '{3/8} = 0,375', '{5/11} = 0,(45)', '# Iraționale', '√2 = 1,41421356…', '0,101001000100001…'] },
          { title: 'Atenție la radicali', p: 'Un radical nu este mereu irațional. Verifică întâi dacă numărul de sub el este un **pătrat perfect**.', rows: ['√49 = 7, rațional', '√{9/16} = {3/4}, rațional', '√50 = 5√2, irațional'] }
        ],
        pools: [['setSwipe', 'irrMaze', 'zPatt', 'realBins', 'setDiff9'], ['setSwipe', 'irrMaze', 'zPatt', 'setDiff9', 'rootBins', 'zIrrMaze'], ['setSwipe', 'zPatt', 'setDiff9', 'irrMulti', 'zIrrMaze']] },
      { id: 'c2', title: 'Numere periodice', icon: 'repeat',
        learn: [
          { title: 'De la perioadă la fracție', p: 'Perioada începe imediat după virgulă? Punem perioada la numărător și câte un **9** pentru fiecare cifră a ei.', rows: ['0,(5) = {5/9}', '0,(27) = {27/99} = {3/11}', '1,(4) = 1 + {4/9} = {13/9}'] },
          { title: 'Perioada care începe mai târziu', p: 'Scădem cifrele dinaintea perioadei. La numitor punem 9 pentru fiecare cifră din perioadă și 0 pentru fiecare cifră dinaintea ei.', rows: ['0,1(6) = {16 − 1/90} = {1/6}', '0,2(7) = {27 − 2/90} = {5/18}'] },
          { title: 'A suta zecimală', p: 'Zecimalele se repetă în grupe, deci nu trebuie să le scriem pe toate. Ne ajută **restul** împărțirii la lungimea perioadei.', rows: ['# {2/7} = 0,(285714), perioada are 6 cifre', '100 = 6 · 16 + 4', 'A 100-a zecimală este a 4-a din perioadă: 7'] }
        ],
        pools: [['perMem', 'perOrder', 'perSum9', 'zDigit', 'zPerDom'], ['perMem', 'perOrder', 'perSum9', 'zDigit', 'zPerDom', 'perMixedFrac'], ['perOrder', 'perSum9', 'zDigit', 'zPerDom', 'perMixedFrac', 'perMixedBug']] },
      { id: 'c3', title: 'Aproximări', icon: 'axis',
        learn: [
          { title: 'Prin lipsă și prin adaos', p: 'Aproximarea **prin lipsă** este puțin mai mică decât numărul. Cea **prin adaos** este puțin mai mare.', rows: ['√7 = 2,6457…', '# Cu o zecimală', 'Prin lipsă: 2,6', 'Prin adaos: 2,7', '2,6 < √7 < 2,7'] },
          { title: 'Strângem cleștele', p: 'Cu fiecare zecimală în plus, numărul este prins într-un loc de **10 ori** mai mic. Apasă „Mai departe” și urmărește √7.', squeeze: { a: 7, k: 0, lo: 2, depth: 2 } },
          { title: 'Calculăm cu aproximări', p: 'La un calcul practic punem în locul numărului irațional o aproximare cu două zecimale.', rows: ['√2 ≈ 1,41 și √3 ≈ 1,73', '√2 + √3 ≈ 3,14', '2√3 ≈ 2 · 1,73 = 3,46'] }
        ],
        pools: [['zLipsa', 'zAproxSwipe', 'zNear', 'squeezeInt', 'zAproxSum'], ['zLipsa', 'zAproxSwipe', 'zNear', 'squeezeDec', 'zAproxSum', 'axBetween'], ['zLipsa', 'zAproxSwipe', 'zNear', 'squeezeDec', 'zAproxSum', 'zoomBetween']] }
    ]
  };

  /* ------------------------------ tema 2 ------------------------------ */
  var S2 = {
    id: 's2', title: 'Comparare, operații și modul', short: 'Operații și modul',
    circles: [
      { id: 'c1', title: 'Comparăm numere reale', icon: 'scale',
        learn: [
          { title: 'Comparăm pătratele', p: 'Dintre două numere **pozitive**, cel cu pătratul mai mare este mai mare.', rows: ['3√5 și 5√3', '(3√5)^2 = 45', '(5√3)^2 = 75', '3√5 < 5√3'] },
          { title: 'La negative se întoarce', p: 'Dacă ambele numere sunt negative, ordinea se schimbă.', rows: ['3√5 < 5√3', '−3√5 > −5√3'] },
          { title: 'Sau aproximăm', p: 'Când comparăm sume, este mai simplu să aproximăm fiecare radical.', rows: ['√3 + 1 ≈ 2,73', '√2 + 2 ≈ 3,41', '√3 + 1 < √2 + 2'] }
        ],
        pools: [['zDuelRad', 'cmp9', 'rank9', 'gtMaze', 'ineqSwipe'], ['zDuelRad', 'cmp9', 'rank9', 'gtMaze', 'cmpCoef', 'ineqSwipe'], ['zDuelRad', 'cmp9', 'rank9', 'gtMaze', 'cmpProof', 'rankReal']] },
      { id: 'c2', title: 'Când dispar radicalii', icon: 'plus',
        learn: [
          { title: 'Rațional plus irațional', p: 'Suma dintre un număr rațional și unul irațional este **mereu irațională**.', rows: ['3 + √2 este irațional', '√5 − 1 este irațional'] },
          { title: 'Două iraționale pot surprinde', p: 'Suma sau produsul a două numere iraționale poate fi un număr **rațional**.', rows: ['(3 + √2) + (1 − √2) = 4', '√2 · √8 = √16 = 4', '(√5 − 2) · (√5 + 2) = 5 − 4 = 1'] },
          { title: 'Cum scăpăm de radical', p: 'Căutăm numărul potrivit: același radical la înmulțire, semnul opus la adunare.', rows: ['√12 = 2√3', '√12 · √3 = 2 · 3 = 6', '(4 + √7) + (5 − √7) = 9'] }
        ],
        pools: [['zIrrSwipe', 'zIrrPick', 'zMakeRat', 'zIrrMaze', 'irrCancel'], ['zIrrSwipe', 'zIrrPick', 'zMakeRat', 'zIrrMaze', 'irrFill'], ['zIrrSwipe', 'zIrrPick', 'zMakeRat', 'zIrrMaze', 'irrFill']] },
      { id: 'c3', title: 'Modulul', icon: 'bars',
        learn: [
          { title: 'Distanța până la 0', p: 'Modulul arată cât de departe este numărul de **0**. Trage punctul pe axă.', mod: { min: -5, max: 5, sub: 2 } },
          { title: 'Fără bare', p: 'Dacă între bare este un număr negativ, îi schimbăm semnul. Ca să știm semnul, comparăm.', rows: ['1 < √3, deci 1 − √3 < 0', '|1 − √3| = √3 − 1', '|3 − √2| = 3 − √2'] },
          { title: 'Reguli utile', p: 'Modulul merge cu înmulțirea și cu împărțirea, dar **nu** cu adunarea.', rows: ['|−4 · 3| = |−4| · |3| = 12', '√[(−5)^2] = |−5| = 5', '|−4 + 3| = 1, dar |−4| + |3| = 7'] },
          { title: 'Ecuații cu modul', p: 'Dacă modulul este 3, atunci între bare este 3 sau −3. Rezolvăm pe rând.', rows: ['|x − 1| = 3', 'x − 1 = 3, deci x = 4', 'x − 1 = −3, deci x = −2'] }
        ],
        pools: [['modSwipe', 'modMem', 'modMatch9', 'modLin', 'modConj'], ['modSwipe', 'modMatch9', 'modLin', 'modTwoRoots', 'modConj', 'modIvDraw'], ['modMatch9', 'modLin', 'modTwoRoots', 'modPairEq', 'modIvDraw', 'modBug']] }
    ]
  };

  /* ------------------------------ tema 3 ------------------------------ */
  var S3 = {
    id: 's3', title: 'Proporții, procente, dobândă', short: 'Proporții și procente',
    circles: [
      { id: 'c1', title: 'Proporții și amestecuri', icon: 'divide',
        learn: [
          { title: 'Împărțim în părți', p: 'Raportul **3 : 4** înseamnă 3 părți din primul și 4 părți la fel din al doilea. Mută linia până când raportul este bun.', game: { k: 'mix', a: 3, b: 4, total: 49, names: ['nuci', 'stafide'] } },
          { title: 'Cât are o parte', p: 'Adunăm părțile, apoi aflăm cât are **una**.', rows: ['3 + 4 = 7 părți', '49 : 7 = 7 kg are o parte', '3 · 7 = 21 și 4 · 7 = 28'] },
          { title: 'Lucrăm împreună', p: 'Un robinet umple bazinul în 2 ore, altul în 3 ore. Vedem ce parte umple fiecare **într-o oră**.', rows: ['Într-o oră: {1/2} + {1/3} = {5/6}', 'Tot bazinul: 1 : {5/6} = {6/5} ore', '{6/5} · 60 = 72 de minute'] },
          { title: 'Proporții derivate', p: 'Dacă știm {x/y}, știm și alte rapoarte făcute din x și y.', rows: ['{x/y} = {3/5}', '{x + y/y} = {3 + 5/5} = {8/5}', '{y/x} = {5/3}'] }
        ],
        pools: [['zMix', 'zMixNum', 'zTogether', 'zDerived', 'ratioMaze'], ['zMix', 'zMixNum', 'zTogether', 'zDerived', 'zShare3', 'propX'], ['zMix', 'zMixNum', 'zTogether', 'zDerived', 'zShare3', 'inverse9']] },
      { id: 'c2', title: 'Procente', icon: 'decimal',
        learn: [
          { title: 'Trei întrebări', p: 'La procente apar trei numere: **întregul**, **partea** și **procentul**. Dacă știm două, îl aflăm pe al treilea.', rows: ['# Partea', '15% din 80 = 80 · {15/100} = 12', '# Procentul', '{12/80} = {15/100}, adică 15%', '# Întregul', '12 : {15/100} = 80'] },
          { title: 'Două reduceri', p: 'Un preț scade cu 10%, apoi încă o dată cu 5%. A doua reducere se calculează din prețul **deja redus**.', rows: ['100 · 0,9 = 90', '90 · 0,95 = 85,5', 'Reducerea totală: 14,5%, nu 15%'] },
          { title: 'Soluții cu sare', p: 'Când turnăm apă, sarea rămâne la fel. Se schimbă doar **întregul**.', rows: ['200 g cu 10% sare: 20 g de sare', 'Turnăm 50 g de apă: 250 g', '{20/250} = {8/100}, adică 8%'] }
        ],
        pools: [['pctPull', 'pctMem', 'zWhatPct', 'zTwoCuts', 'zPctSwipe'], ['pctBack', 'zWhatPct', 'zTwoCuts', 'zSalt', 'zPctSwipe', 'pctTwice'], ['pctBack', 'zWhatPct', 'zTwoCuts', 'zSalt', 'zPctSwipe', 'pctTwice']] },
      { id: 'c3', title: 'Dobânda', icon: 'grid',
        learn: [
          { title: 'Banii care cresc', p: 'Depui 1000 de lei cu 10% pe an. În al doilea an primești dobândă și pentru **dobânda** din primul an. Apasă și urmărește.', game: { k: 'bank', base: 1000, p: 10 } },
          { title: 'Un singur calcul', p: 'O creștere cu 10% înseamnă înmulțire cu **1,1**. După 3 ani am înmulțit de 3 ori.', rows: ['1000 · 1,1 = 1100', '1100 · 1,1 = 1210', '1210 · 1,1 = 1331', '1000 · 1,1^3 = 1331'] },
          { title: 'Merge și în jos', p: 'O mașină care pierde 20% pe an păstrează **80%** din valoare.', rows: ['10000 · 0,8 = 8000', '10000 · 0,8^2 = 6400'] }
        ],
        pools: [['zBank', 'zIntNum', 'zIntForm', 'zIntSteps', 'zPctSwipe'], ['zBank', 'zIntNum', 'zIntForm', 'zIntSteps', 'zIntFill'], ['zBank', 'zIntNum', 'zIntForm', 'zIntFill', 'zTwoCuts']] }
    ]
  };

  /* ------------------------------ tema 4 ------------------------------ */
  var S4 = {
    id: 's4', title: 'Radicalul de ordin n', short: 'Radicali de ordin n',
    circles: [
      { id: 'c1', title: 'De la cub la radical', icon: 'root',
        learn: [
          { title: 'Latura cubului', p: 'Un cub cu latura 3 are 27 de cubulețe. Drumul înapoi, de la volum la latură, este **radicalul de ordin 3**. Schimbă latura și privește.', game: { k: 'cube', s: 3, max: 6 } },
          { title: 'Orice ordin', p: 'Radicalul de ordin n întreabă: **ce număr ridicat la puterea n dă numărul de sub radical?**', rows: ['³√8 = 2, pentru că 2^3 = 8', '⁴√81 = 3, pentru că 3^4 = 81', '⁵√32 = 2, pentru că 2^5 = 32'] },
          { title: 'Ordin impar', p: 'La ordin **impar** sub radical poate sta orice număr, chiar și unul negativ.', rows: ['³√[−8] = −2, pentru că (−2)^3 = −8', '³√[−0,125] = −0,5'] },
          { title: 'Ordin par', p: 'La ordin **par** numărul de sub radical trebuie să fie pozitiv sau 0. Rezultatul nu este niciodată negativ.', rows: ['⁴√16 = 2, nu −2', '⁴√[−16] nu există', '⁴√[(−3)^4] = |−3| = 3'] }
        ],
        pools: [['zCube', 'zRootNum', 'zRootMem', 'zRootPop', 'zRootBetween', 'zRootSwipe'], ['zCube', 'zRootNum', 'zRootMem', 'zRootPop', 'zRootBetween', 'zEqN', 'zWheelRoot'], ['zCube', 'zRootNum', 'zRootSwipe', 'zRootPop', 'zRootBetween', 'zEqN', 'zWheelRoot']] },
      { id: 'c2', title: 'Proprietățile radicalilor', icon: 'link',
        learn: [
          { title: 'Același ordin', p: 'Radicalii cu **același ordin** se înmulțesc și se împart sub un singur radical.', rows: ['³√2 · ³√4 = ³√8 = 2', '³√54 : ³√2 = ³√27 = 3'] },
          { title: 'Radical din radical', p: 'Dacă un radical stă sub alt radical, ordinele se **înmulțesc**.', rows: ['√[³√5] = ⁶√5', '√[√81] = ⁴√81 = 3'] },
          { title: 'Schimbăm ordinul', p: 'Putem înmulți ordinul și exponentul cu același număr. Valoarea nu se schimbă.', rows: ['³√2 = ⁶√[2^2] = ⁶√4', '√3 = ⁶√[3^3] = ⁶√27'] },
          { title: 'Puterea unui radical', p: 'Exponentul egal cu ordinul face radicalul să dispară.', rows: ['(³√5)^3 = 5', '(³√5)^6 = 5^2 = 25', '# Atenție la adunare', '³√8 + ³√8 = 4, dar ³√16 ≈ 2,5'] }
        ],
        pools: [['zRootProd', 'zRootPow', 'zRootRoot', 'zRootLaw', 'zRootDom'], ['zRootProd', 'zRootPow', 'zRootRoot', 'zRootIdx', 'zRootLaw', 'zRootDom', 'zRootSteps'], ['zRootProd', 'zRootRoot', 'zRootIdx', 'zRootLaw', 'zRootDom', 'zRootSteps']] },
      { id: 'c3', title: 'Scoatem și introducem factori', icon: 'out',
        learn: [
          { title: 'Căutăm un cub perfect', p: 'La ordinul 3 iese din radical un **cub perfect**: 8, 27, 64, 125.', rows: ['³√54 = ³√[27 · 2] = 3³√2', '³√40 = ³√[8 · 5] = 2³√5'] },
          { title: 'Drumul înapoi', p: 'Un număr intră sub radical ridicat la puterea **ordinului**.', rows: ['2³√5 = ³√[2^3 · 5] = ³√40', '−7√2 = −√[49 · 2] = −√98'] },
          { title: 'Comparăm', p: 'Introducem factorii sub radical sau aducem radicalii la același **ordin**.', rows: ['2³√3 = ³√24', '3 = ³√27, deci 2³√3 < 3', '# √2 și ³√3', '√2 = ⁶√8 și ³√3 = ⁶√9', '√2 < ³√3'] }
        ],
        pools: [['zOutRoot', 'zInRoot', 'zOutMem', 'zRankRoot', 'zDuelRoot'], ['zOutRoot', 'zInRoot', 'zOutMem', 'zRankRoot', 'zDuelRoot', 'zSimSum', 'zSameIdx'], ['zOutRoot', 'zInRoot', 'zRankRoot', 'zDuelRoot', 'zSimSum', 'zSameIdx']] }
    ]
  };

  /* ------------------------------ tema 5 ------------------------------ */
  var S5 = {
    id: 's5', title: 'Transformări cu radicali', short: 'Transformări',
    circles: [
      { id: 'c1', title: 'Raționalizăm numitorul', icon: 'divide',
        learn: [
          { title: 'Radicalul de la numitor', p: 'Amplificăm fracția astfel încât radicalul de jos să **dispară**.', rows: ['{6/√3} = {6√3/3} = 2√3', '{10/√5} = {10√5/5} = 2√5'] },
          { title: 'La ordinul 3', p: 'La {1/³√2} nu ajută să amplificăm cu ³√2. Ne trebuie un **cub perfect** sub radical.', rows: ['³√2 · ³√2 = ³√4, tot radical', '³√2 · ³√4 = ³√8 = 2', '{6/³√2} = {6³√4/2} = 3³√4'] },
          { title: 'Cum aleg', p: 'Mă întreb ce **lipsește** până la un pătrat perfect sau până la un cub perfect.', rows: ['# La ordinul 2', '5 · 5 = 25, amplific cu √5', '# La ordinul 3', '9 · 3 = 27, amplific cu ³√3'] }
        ],
        pools: [['ratOne', 'ratFill', 'ratMem', 'zRatCubeMc', 'zRatCube'], ['ratOne', 'ratMem', 'zRatCubeMc', 'zRatCube', 'zRatCubeBug', 'ratFrac'], ['ratFrac', 'zRatCubeMc', 'zRatCube', 'zRatCubeBug', 'ratBug9']] },
      { id: 'c2', title: 'Expresia conjugată', icon: 'signs',
        learn: [
          { title: 'Sumă înmulțită cu diferență', p: 'Expresiile **√a + √b** și **√a − √b** sunt conjugate. Produsul lor nu are radicali.', rows: ['(√7 + √3) · (√7 − √3)', '= 7 − 3 = 4'] },
          { title: 'O folosim la numitor', p: 'Amplificăm cu expresia conjugată a **numitorului**.', rows: ['{4/√7 − √3}', '= {4 · (√7 + √3)/7 − 3}', '= √7 + √3'] },
          { title: 'O sumă care se strânge', p: 'Raționalizăm fiecare fracție. Termenii din mijloc se **reduc**.', rows: ['{1/√2 + 1} = √2 − 1', '{1/√3 + √2} = √3 − √2', '{1/√4 + √3} = 2 − √3', 'Suma lor: 2 − 1 = 1'] },
          { title: 'Cu cuburi', p: 'La radicali de ordin 3 folosim formulele cu cuburi.', rows: ['(a − b) · (a^2 + ab + b^2) = a^3 − b^3', '(³√5 − ³√2) · (³√25 + ³√10 + ³√4) = 5 − 2 = 3'] }
        ],
        pools: [['conjPick', 'conjMem', 'ratConjFill', 'conjNum', 'zConjDuel', 'zTelescope'], ['conjMem', 'ratConj', 'ratConjFill', 'ratSteps', 'zConjDuel', 'zTelescope', 'zCubeForm'], ['ratConj', 'ratConjBug', 'ratSteps', 'zConjDuel', 'zTelescope', 'zCubeForm']] },
      { id: 'c3', title: 'Radical sub radical', icon: 'square',
        learn: [
          { title: 'Un pătrat ascuns', p: 'Uneori sub radicalul mare se ascunde pătratul unei sume.', rows: ['(√3 + √2)^2 = 3 + 2√6 + 2 = 5 + 2√6', '√[5 + 2√6] = √3 + √2'] },
          { title: 'Găsim cele două numere', p: 'La **√[s + 2√p]** căutăm două numere cu **suma s** și **produsul p**.', rows: ['# √[8 + 2√15]', '5 + 3 = 8', '5 · 3 = 15', '√[8 + 2√15] = √5 + √3'] },
          { title: 'Când lipsește 2', p: 'Dacă în fața radicalului mic nu este 2, îl facem noi.', rows: ['4√3 = 2√12', '√[7 + 4√3] = √[7 + 2√12]', '4 + 3 = 7 și 4 · 3 = 12', '√[7 + 4√3] = 2 + √3'] },
          { title: 'La minus', p: 'Rezultatul trebuie să fie pozitiv, deci scriem întâi numărul **mai mare**.', rows: ['√[7 − 2√10] = √5 − √2', '√5 > √2'] }
        ],
        pools: [['zDblMc', 'zDblFill', 'zDblSteps', 'sqForm', 'zDblSum'], ['zDblMc', 'zDblFill', 'zDblSteps', 'zDblSum', 'compRad', 'sqFill'], ['zDblMc', 'zDblFill', 'zDblSteps', 'zDblSum', 'compRad', 'sqBug9']] }
    ]
  };

  /* ------------------------------ tema 6 ------------------------------ */
  var S6 = {
    id: 's6', title: 'Puterea cu exponent real', short: 'Puteri',
    circles: [
      { id: 'c1', title: 'Exponentul întreg', icon: 'power',
        learn: [
          { title: 'Scara puterilor', p: 'Un pas la dreapta înmulțește cu 3. Un pas la stânga **împarte la 3**. Coboară sub 0 și vezi ce obții.', game: { k: 'pw', base: 3, lo: -3, hi: 3 } },
          { title: 'Exponentul negativ', p: '**a^{−n} = {1/a^n}**, pentru a diferit de 0. Minusul de la exponent înseamnă inversul.', rows: ['2^{−3} = {1/8}', '({2/5})^{−2} = ({5/2})^2 = {25/4}', '7^0 = 1'] },
          { title: 'Regulile', p: 'La înmulțire adunăm exponenții, la împărțire îi scădem, iar la putere îi înmulțim.', rows: ['3^{−2} · 3^5 = 3^3', '2^3 : 2^{−4} = 2^7', '(5^{−1})^{−2} = 5^2'] }
        ],
        pools: [['powNeg', 'powMem', 'powBins9', 'powSwipe', 'expNeg'], ['powNeg', 'powSwipe', 'expNeg', 'powFill', 'powMaze', 'powPyr'], ['powNeg', 'expNeg', 'powFill', 'powMaze', 'powPyr', 'powBug9']] },
      { id: 'c2', title: 'Exponentul fracție', icon: 'root',
        learn: [
          { title: 'Ce poate fi 9^{1/2}?', p: 'Vrem ca regulile puterilor să rămână adevărate și pentru fracții. Atunci **9^{1/2}** trebuie să fie radicalul lui 9.', rows: ['9^{1/2} · 9^{1/2} = 9^1 = 9', '3 · 3 = 9', '9^{1/2} = √9 = 3'] },
          { title: 'Regula', p: '**Numitorul** exponentului devine ordinul radicalului. **Numărătorul** rămâne putere.', rows: ['a^{m/n} = ⁿ√[a^m]', '5^{2/3} = ³√[5^2] = ³√25', '7^{−1/2} = {1/√7}'] },
          { title: 'Întâi radicalul', p: 'Este mai ușor să extragem întâi radicalul, apoi să ridicăm la putere.', rows: ['27^{2/3} = (³√27)^2 = 3^2 = 9', '16^{3/4} = (⁴√16)^3 = 2^3 = 8', '# Baza trebuie să fie pozitivă'] },
          { title: 'Pe grafic', p: 'Între 4^0 = 1 și 4^1 = 4 graficul trece prin toate valorile. Trage punctul și oprește-te la jumătate.', game: { k: 'curve', b: 4, d: 2, at: 0, lo: -2, hi: 4 } }
        ],
        pools: [['zPowR', 'zPowMatch', 'zPowMem', 'zPowExp', 'zCurve', 'zPowPop'], ['zPowR', 'zPowMatch', 'zPowMem', 'zPowExp', 'zCurve', 'zPowSteps', 'zPowSwipe', 'zWheelPow'], ['zPowR', 'zPowExp', 'zCurve', 'zPowPop', 'zPowSteps', 'zPowSwipe', 'zWheelPow']] },
      { id: 'c3', title: 'Proprietățile puterilor', icon: 'times',
        learn: [
          { title: 'Aceleași reguli', p: 'Nu avem reguli noi. Adunăm, scădem sau înmulțim **exponenții**, chiar dacă sunt fracții.', rows: ['2^{1/2} · 2^{3/2} = 2^2 = 4', '5^{5/3} : 5^{2/3} = 5^1 = 5', '(3^{2/3})^3 = 3^2 = 9'] },
          { title: 'Fracții cu numitori diferiți', p: 'Aducem exponenții la același numitor, ca la orice adunare de fracții.', rows: ['2^{1/2} · 2^{1/3}', '= 2^{3/6} · 2^{2/6}', '= 2^{5/6}'] },
          { title: 'O singură bază', p: 'Scriem numerele ca puteri ale **aceleiași** baze, apoi lucrăm cu exponenții.', rows: ['8^{1/2} · 2^{1/2}', '= (2^3)^{1/2} · 2^{1/2}', '= 2^{3/2} · 2^{1/2} = 2^2 = 4'] }
        ],
        pools: [['zPowLaw', 'zPowMaze', 'zPowDom', 'zPowCalc', 'zPowFill'], ['zPowLaw', 'zPowMaze', 'zPowDom', 'zPowCalc', 'zPowFill', 'zPowBug'], ['zPowLaw', 'zPowMaze', 'zPowDom', 'zPowCalc', 'zPowFill', 'zPowBug']] },
      { id: 'c4', title: 'Comparăm puteri', icon: 'scale',
        learn: [
          { title: 'Baza mai mare decât 1', p: 'Dacă a > 1, puterea **crește** odată cu exponentul. Trage punctul spre dreapta.', game: { k: 'curve', b: 2, d: 2, at: 0, lo: -4, hi: 6 } },
          { title: 'Baza între 0 și 1', p: 'Înmulțim mereu cu un număr mai mic decât 1, deci rezultatul **scade**.', game: { k: 'curve', b: 0.5, d: 2, at: 0, lo: -6, hi: 4 } },
          { title: 'Cum comparăm', p: 'Întâi ne uităm la **bază**, apoi la exponenți.', rows: ['2^{0,3} < 2^{0,5}, baza este 2', '0,5^{0,3} > 0,5^{0,5}, baza este 0,5'] },
          { title: 'Exponent irațional', p: 'Numărul 2^{√2} există și el. Îl prindem între puteri cu exponent rațional.', rows: ['1,4 < √2 < 1,5', '2^{1,4} < 2^{√2} < 2^{1,5}', '2^{√2} ≈ 2,67'] }
        ],
        pools: [['zPowCmp', 'zPowDuel', 'zPowWord', 'zPowRank', 'zPowBase'], ['zPowCmp', 'zPowDuel', 'zPowWord', 'zPowRank', 'zPowBase'], ['zPowCmp', 'zPowDuel', 'zPowWord', 'zPowRank', 'zPowBase']] }
    ]
  };

  /* ------------------------------ tema 7 ------------------------------ */
  var S7 = {
    id: 's7', title: 'Logaritmul unui număr', short: 'Logaritmul',
    circles: [
      { id: 'c1', title: 'Ce este logaritmul', icon: 'power',
        learn: [
          { title: 'De câte ori se dublează?', p: 'O bacterie se împarte în două în fiecare oră. După câte ore sunt 32? Răspunsul la întrebarea „**de câte ori**” este un logaritm. Apasă și numără orele.', game: { k: 'grow', b: 2, max: 7 } },
          { title: 'Definiția', p: '**log_a c** este exponentul la care ridicăm baza **a** ca să obținem **c**.', rows: ['log_2 32 = 5', '2^5 = 32', '# Se citește', '„logaritm în baza 2 din 32”'] },
          { title: 'Aceeași egalitate, două scrieri', p: 'Baza puterii este și baza logaritmului. Rezultatul logaritmului este **exponentul**.', rows: ['3^4 = 81 înseamnă log_3 81 = 4', '5^{−1} = {1/5} înseamnă log_5 {1/5} = −1', '4^{1/2} = 2 înseamnă log_4 2 = {1/2}'] },
          { title: 'Două valori de ținut minte', p: 'Pentru orice bază, puterea 0 dă 1, iar puterea 1 dă chiar baza.', rows: ['log_a 1 = 0', 'log_a a = 1', 'log_7 1 = 0 și log_7 7 = 1'] }
        ],
        pools: [['zGrow', 'zLogNum', 'zLogTri', 'zLogMatch', 'zLogMem', 'zLogPop'], ['zGrow', 'zLogNum', 'zLogTri', 'zLogMatch', 'zLogMem', 'zLogPop', 'zWheelLog', 'zLogX'], ['zLogNum', 'zLogTri', 'zLogMem', 'zLogPop', 'zWheelLog', 'zLogX', 'zGrow']] },
      { id: 'c2', title: 'Când există. lg și ln', icon: 'check',
        learn: [
          { title: 'Trei condiții', p: 'Un logaritm are sens doar dacă numărul este **pozitiv**, baza este **pozitivă** și baza este **diferită de 1**.', rows: ['log_2 (−8) nu există', 'log_3 0 nu există', 'log_1 5 nu există'] },
          { title: 'Unde există', p: 'Dacă în paranteză este x, punem condiția ca paranteza să fie mai mare decât 0.', iv: { min: -5, max: 5, a: 2, b: null, ca: false, cb: false, la: '2' }, rows: ['# log_3 (x − 2)', 'x − 2 > 0', 'x > 2'] },
          { title: 'lg, baza 10', p: 'Logaritmul în baza 10 se scrie **lg**. El numără zerourile.', rows: ['lg 1000 = 3', 'lg 0,01 = −2', 'lg 1 = 0'] },
          { title: 'ln, baza e', p: 'În știință apare des baza **e ≈ 2,718**, un număr irațional. Logaritmul în baza e se scrie **ln**.', rows: ['ln e = 1', 'ln e^3 = 3', 'ln 1 = 0'] },
          { title: 'Scara Richter', p: 'Cutremurele se măsoară cu logaritmi. **Un grad în plus** înseamnă unde de 10 ori mai mari.', rows: ['5 grade și 7 grade: diferența este 2', '10^2 = 100', 'Undele sunt de 100 de ori mai mari'] }
        ],
        pools: [['zLogSense', 'zLogDom', 'zLgNum', 'zLgMatch', 'zQuake'], ['zLogSense', 'zLogDom', 'zLgNum', 'zLgMatch', 'zQuake', 'zLgDigits'], ['zLogSense', 'zLogDom', 'zLgNum', 'zLgMatch', 'zQuake', 'zLgDigits']] },
      { id: 'c3', title: 'Identitatea fundamentală', icon: 'repeat',
        learn: [
          { title: 'Puterea și logaritmul se anulează', p: 'log_5 7 este exact exponentul care îl face pe 5 să devină 7. Dacă îl folosim ca exponent, obținem **7**.', rows: ['a^{log_a c} = c', '5^{log_5 7} = 7', '10^{lg 3} = 3'] },
          { title: 'Când bazele diferă', p: 'Scriem baza puterii ca putere a bazei logaritmului.', rows: ['25^{log_5 3}', '= (5^2)^{log_5 3}', '= (5^{log_5 3})^2', '= 3^2 = 9'] },
          { title: 'O sumă la exponent', p: 'Suma de la exponent devine un **produs** de puteri.', rows: ['2^{3 + log_2 5}', '= 2^3 · 2^{log_2 5}', '= 8 · 5 = 40'] }
        ],
        pools: [['zIdNum', 'zIdMem', 'zIdFill', 'zIdSwipe', 'zIdSteps'], ['zIdNum', 'zIdMem', 'zIdFill', 'zIdSwipe', 'zIdSteps'], ['zIdNum', 'zIdMem', 'zIdFill', 'zIdSwipe', 'zIdSteps']] }
    ]
  };

  /* ------------------------------ tema 8 ------------------------------ */
  var S8 = {
    id: 's8', title: 'Proprietățile logaritmilor', short: 'Proprietățile logaritmilor',
    circles: [
      { id: 'c1', title: 'Suma și diferența', icon: 'plus',
        learn: [
          { title: 'Suma devine produs', p: 'Logaritmul este un exponent, iar la înmulțire exponenții se **adună**. De aceea suma logaritmilor este logaritmul produsului.', rows: ['log_2 8 + log_2 4 = 3 + 2 = 5', 'log_2 (8 · 4) = log_2 32 = 5'] },
          { title: 'Folositor la calcule', p: 'Doi logaritmi urâți pot da împreună un număr frumos.', rows: ['lg 4 + lg 25 = lg 100 = 2', 'log_6 9 + log_6 4 = log_6 36 = 2'] },
          { title: 'Diferența devine cât', p: 'La diferență împărțim numerele.', rows: ['log_2 24 − log_2 3 = log_2 8 = 3', 'lg 50 − lg 5 = lg 10 = 1'] },
          { title: 'Capcana', p: 'Logaritmul unei **sume** nu se desparte.', rows: ['log_2 (4 + 4) = log_2 8 = 3', 'log_2 4 + log_2 4 = 2 + 2 = 4'] }
        ],
        pools: [['zSumLog', 'zSumOne', 'zSumSwipe', 'zSumFill', 'zSumDom'], ['zSumLog', 'zSumOne', 'zSumSwipe', 'zSumFill', 'zSumDom', 'zSumBug'], ['zSumLog', 'zSumOne', 'zSumSwipe', 'zSumFill', 'zSumDom', 'zSumBug']] },
      { id: 'c2', title: 'Exponentul coboară', icon: 'out',
        learn: [
          { title: 'Exponentul numărului', p: 'Exponentul trece **în față**, ca factor.', rows: ['log_a c^n = n · log_a c', 'log_2 8^5 = 5 · log_2 8 = 15', 'lg √10 = {1/2} · lg 10 = {1/2}'] },
          { title: 'Exponentul bazei', p: 'Exponentul bazei trece la **numitor**.', rows: ['log_4 8: 4 = 2^2 și 8 = 2^3', 'log_4 8 = {3/2}', 'log_9 3 = {1/2}'] },
          { title: 'Din puține, multe', p: 'Dacă știm lg 2 și lg 3, aflăm logaritmii multor numere. Notăm a = lg 2 și b = lg 3.', rows: ['lg 6 = lg 2 + lg 3 = a + b', 'lg 8 = 3 · lg 2 = 3a', 'lg 5 = lg 10 − lg 2 = 1 − a'] }
        ],
        pools: [['zExpLog', 'zExpMem', 'zLgAb', 'zExpFill', 'zExpSwipe'], ['zExpLog', 'zExpMem', 'zLgAb', 'zExpFill', 'zExpSwipe'], ['zExpLog', 'zExpMem', 'zLgAb', 'zExpFill', 'zExpSwipe']] },
      { id: 'c3', title: 'Schimbarea bazei', icon: 'repeat',
        learn: [
          { title: 'Ce bază vrei tu', p: 'Orice logaritm se poate scrie ca un cât de logaritmi în **altă bază**.', rows: ['log_a c = {log_b c/log_b a}', 'log_8 32 = {log_2 32/log_2 8} = {5/3}'] },
          { title: 'Pe calculator', p: 'Calculatorul are butoanele **lg** și **ln**. Cu ele aflăm orice logaritm.', rows: ['log_2 10 = {lg 10/lg 2}', 'lg 2 ≈ 0,301', '1 : 0,301 ≈ 3,32'] },
          { title: 'Un lanț de logaritmi', p: 'Dacă numărul unui logaritm este baza următorului, numărul din mijloc **dispare**.', rows: ['log_3 5 · log_5 9 = log_3 9 = 2', '{1/log_8 2} = log_2 8 = 3'] }
        ],
        pools: [['zChain', 'zChMc', 'zInv', 'zChOrder', 'zChFill'], ['zChain', 'zChMc', 'zInv', 'zChOrder', 'zChFill'], ['zChain', 'zChMc', 'zInv', 'zChOrder', 'zChFill']] },
      { id: 'c4', title: 'Comparăm logaritmi', icon: 'scale',
        learn: [
          { title: 'Întâi baza', p: 'Dacă baza este mai mare decât 1, ordinea rămâne. Dacă baza este între 0 și 1, ordinea **se întoarce**.', rows: ['log_2 5 < log_2 7', 'log_{0,5} 5 > log_{0,5} 7'] },
          { title: 'Cu un număr întreg', p: 'Scriem numărul întreg ca logaritm cu aceeași bază.', rows: ['3 = log_2 8', '8 < 10 < 16', '3 < log_2 10 < 4'] },
          { title: 'Semnul', p: 'Compară cu **1** baza și numărul. De aceeași parte: logaritm pozitiv. De părți diferite: logaritm negativ.', rows: ['log_2 5 > 0', 'log_{0,5} 0,3 > 0', 'log_2 0,3 < 0', 'log_{0,5} 5 < 0'] }
        ],
        pools: [['zLogCmp', 'zLogDuel', 'zLogBet', 'zLogSign', 'zLogRank'], ['zLogCmp', 'zLogDuel', 'zLogBet', 'zLogSign', 'zLogRank', 'zLogWord', 'zLogTrick'], ['zLogCmp', 'zLogDuel', 'zLogBet', 'zLogSign', 'zLogRank', 'zLogWord', 'zLogTrick']] }
    ]
  };

  var API = {
    grade: 10, title: 'Clasa a 10-a', soon: ['Logică și mulțimi', 'Triunghiuri și cercul', 'Polinoame și fracții algebrice', 'Funcții', 'Ecuații și inecuații', 'Trigonometrie', 'Patrulatere și poligoane'],
    chapters: [{ id: 'k1', n: 1, title: 'Numere reale, puteri și logaritmi', sections: [S1, S2, S3, S4, S5, S6, S7, S8], upcoming: [] }]
  };
  root.PCONTENT10 = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
