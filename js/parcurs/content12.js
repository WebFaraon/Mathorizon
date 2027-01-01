/* ============================================================
   Parcurs, clasa a 12-a, capitolul 1: Primitive și integrale nedefinite (paginile „Învață” și exercițiile fiecărui cerculeț).
   Structura e explicată în content7.js, care adaugă clasa în listă. Generatoarele sunt în gens12a.js și gens12b.js, jocurile în games12.js.
   CONȚINUT DE VALIDAT: textele sunt scrise de AI, după ordinea și noțiunile din manual, și trebuie citite de un profesor.
   ============================================================ */
(function (root) {
  'use strict';

  /* ------------------------------ tema 1 ------------------------------ */
  var S1 = {
    id: 's1', title: 'Primitiva unei funcții', short: 'Primitiva unei funcții',
    circles: [
      { id: 'c1', title: 'Derivata, pe scurt', icon: 'repeat',
        learn: [
          { title: 'Derivata este o pantă', p: 'Derivata **F′(x)** arată panta tangentei la graficul lui F. Trage punctul și privește: valoarea lui f de jos este exact panta de sus.', game: { k: 'tangent', c: [-2, 0, 0.5], x: 1, y: [-3, 5], z: [-4, 4] } },
          { title: 'Derivate de ținut minte', p: 'Tot capitolul se sprijină pe ele. Merită să le recapitulezi acum.', rows: ['(x^n)′ = n · x^{n − 1}', '(sin x)′ = cos x', '(cos x)′ = −sin x', '(e^x)′ = e^x', '(ln x)′ = {1/x}'] },
          { title: 'Sume și coeficienți', p: 'Derivăm fiecare termen separat. Coeficienții rămân, iar constantele **dispar**.', rows: ['(4x^3)′ = 12x^2', '(4x^3 + 5x)′ = 12x^2 + 5', '(4x^3 + 5x + 7)′ = 12x^2 + 5'] }
        ],
        pools: [['wDer', 'wDerVal', 'wDerMem', 'wDerLadder', 'wDerSwipe', 'wDerDom'], ['wDer', 'wDerVal', 'wDerMem', 'wDerLadder', 'wDerSwipe', 'wDerDom'], ['wDer', 'wDerVal', 'wDerMem', 'wDerLadder', 'wDerSwipe', 'wDerDom']] },
      { id: 'c2', title: 'Ce este o primitivă', icon: 'target',
        learn: [
          { title: 'Drumul înapoi', p: 'Știm derivata și căutăm funcția. **F este o primitivă a lui f** dacă F′(x) = f(x) pentru orice x din interval.', rows: ['(x^2)′ = 2x', 'Deci x^2 este o primitivă a lui 2x', '(sin x)′ = cos x', 'Deci sin x este o primitivă a lui cos x'] },
          { title: 'Semnul lui f', p: 'Pentru că F′ = f, semnul lui f ne spune cum merge F.', rows: ['f pozitivă: F **crește**', 'f negativă: F **scade**', 'f trece prin 0: F își schimbă mersul'] },
          { title: 'Vezi legătura', p: 'Sus este F, jos este f. Unde f este sub axă, F coboară. Unde f este deasupra, F urcă.', game: { k: 'tangent', c: [1, -3, 0, 1 / 3], x: -2, y: [-4, 6], z: [-4, 6] } },
          { title: 'Cine are primitive', p: 'Orice funcție **continuă** pe un interval are primitive pe acel interval. Nu pe toate le putem scrie cu funcțiile cunoscute, dar ele există.', rows: ['cos x, e^x și x^5 au primitive pe ℝ', '{1/x} are primitive pe (0; +∞)', '{1/x} are primitive și pe (−∞; 0)'] }
        ],
        pools: [['wPrim', 'wOf', 'wPrimMatch', 'wUpDown', 'wGraph', 'wPrimMaze'], ['wPrim', 'wOf', 'wPrimMatch', 'wUpDown', 'wGraph', 'wPrimMaze'], ['wPrim', 'wOf', 'wPrimMatch', 'wUpDown', 'wGraph', 'wPrimMaze']] },
      { id: 'c3', title: 'Constanta C', icon: 'plus',
        learn: [
          { title: 'Nu este una singură', p: 'Derivata unei constante este 0. De aceea x^2, x^2 + 5 și x^2 − 3 au **aceeași derivată**, 2x.', rows: ['(x^2 + 5)′ = 2x', '(x^2 − 3)′ = 2x', 'Toate primitivele lui 2x: x^2 + C'] },
          { title: 'Graficul se mută', p: 'Constanta mută graficul în sus sau în jos. Trage-l: linia portocalie își păstrează panta.', game: { k: 'lift', c: [0, 0, 0.5], tx: '{x^2/2}', x: 1 } },
          { title: 'Diferența a două primitive', p: 'Două primitive ale aceleiași funcții pe un interval diferă mereu printr-o **constantă**.', rows: ['F(x) = x^2 + 5 și G(x) = x^2 − 3', 'F(x) − G(x) = 8, oricare ar fi x'] },
          { title: 'Un punct alege curba', p: 'Liniuțele arată panta cerută de f(x) = x în fiecare loc. Atinge un punct și vezi **singura** primitivă care trece prin el.', game: { k: 'field', c: [0, 1], y: -2 } }
        ],
        pools: [['wLift', 'wCnum', 'wDiff', 'wPrimMulti', 'wFam', 'wPrimPop'], ['wLift', 'wCnum', 'wDiff', 'wPrimMulti', 'wFam', 'wPrimPop'], ['wLift', 'wCnum', 'wDiff', 'wPrimMulti', 'wFam', 'wPrimPop']] },
      { id: 'c4', title: 'Verificăm o primitivă', icon: 'scale',
        learn: [
          { title: 'Derivezi și compari', p: 'Ca să verifici dacă F este o primitivă a lui f, **derivează F**. Trebuie să obții exact f.', rows: ['# F(x) = x^3 + 2x și f(x) = 3x^2 + 2', 'F′(x) = 3x^2 + 2', 'Da, F este o primitivă a lui f'] },
          { title: 'Funcții compuse', p: 'La o funcție compusă înmulțim și cu **derivata interiorului**.', rows: ['(sin 3x)′ = 3 cos 3x', '(e^{2x})′ = 2e^{2x}', 'Deci sin 3x nu este primitivă a lui cos 3x'] },
          { title: 'Produse', p: 'Derivata unui produs are doi termeni: **(u · v)′ = u′v + uv′**.', rows: ['(x e^x)′ = e^x + x e^x', '(x ln x)′ = ln x + 1'] }
        ],
        pools: [['wVerSwipe', 'wVerPick', 'wVerNum', 'wVerBug', 'wFacts'], ['wVerSwipe', 'wVerPick', 'wVerNum', 'wVerBug', 'wFacts'], ['wVerSwipe', 'wVerPick', 'wVerNum', 'wVerBug', 'wFacts']] }
    ]
  };

  /* ------------------------------ tema 2 ------------------------------ */
  var S2 = {
    id: 's2', title: 'Integrala nedefinită', short: 'Integrala nedefinită',
    circles: [
      { id: 'c1', title: 'Semnul ∫', icon: 'list',
        learn: [
          { title: 'Toate primitivele la un loc', p: 'Mulțimea tuturor primitivelor lui f se numește **integrala nedefinită** a lui f.', rows: ['∫ f(x) dx = F(x) + C', '∫ 2x dx = x^2 + C'] },
          { title: 'Cum citim', p: 'Fiecare semn are un rol. Citim: integrală din 2x dx.', rows: ['∫ este semnul integralei', '2x este funcția integrată', 'dx arată variabila', 'C este constanta de integrare'] },
          { title: 'Operații inverse', p: 'Derivarea și integrarea se anulează una pe alta. Când integrăm la sfârșit, apare constanta C.', rows: ['(∫ cos x dx)′ = cos x', '∫ (sin x)′ dx = sin x + C'] },
          { title: 'Nu uita C', p: 'Fără C ai scris **o singură** primitivă. Integrala nedefinită le cuprinde pe toate.', rows: ['∫ cos x dx = sin x + C', '∫ e^x dx = e^x + C', '∫ 1 dx = x + C'] }
        ],
        pools: [['wNames', 'wUndo', 'wInt', 'wIntSwipe', 'wIntMem'], ['wNames', 'wUndo', 'wInt', 'wIntSwipe', 'wIntMem'], ['wNames', 'wUndo', 'wInt', 'wIntSwipe', 'wIntMem']] },
      { id: 'c2', title: 'Puterile lui x', icon: 'power',
        learn: [
          { title: 'Exponentul crește cu 1', p: 'La derivare coborâm exponentul. La integrare **îl mărim cu 1** și împărțim la exponentul nou.', rows: ['∫ x^n dx = {x^{n + 1}/n + 1} + C', '∫ x^3 dx = {x^4/4} + C', '∫ x^6 dx = {x^7/7} + C'] },
          { title: 'Coeficientul așteaptă', p: 'Coeficientul rămâne în față. La final simplificăm.', rows: ['∫ 10x^4 dx = 10 · {x^5/5} + C', '∫ 10x^4 dx = 2x^5 + C'] },
          { title: 'Verificarea durează puțin', p: 'Derivează rezultatul. Dacă obții funcția de la început, ai calculat bine.', rows: ['(2x^5)′ = 10x^4'] },
          { title: 'O excepție', p: 'Formula nu merge pentru **n = −1**, pentru că am împărți la 0. Pentru {1/x} există altă formulă, cu logaritm.', rows: ['∫ x^{−3} dx = −{1/2x^2} + C', '∫ {1/x} dx = ln |x| + C'] }
        ],
        pools: [['wPow', 'wPowFill', 'wPowCoef', 'wPowSwipe', 'wPowWheels', 'wPowBug'], ['wPow', 'wPowFill', 'wPowCoef', 'wPowSwipe', 'wPowWheels', 'wPowBug'], ['wPow', 'wPowFill', 'wPowCoef', 'wPowSwipe', 'wPowWheels', 'wPowBug']] },
      { id: 'c3', title: 'Radicali și fracții ca puteri', icon: 'root',
        learn: [
          { title: 'Totul devine putere', p: 'Scriem radicalii și fracțiile ca puteri ale lui x. Aici x > 0.', rows: ['√x = x^{1/2}', '³√x = x^{1/3}', '{1/x^2} = x^{−2}', '{1/√x} = x^{−1/2}'] },
          { title: 'Aceeași formulă', p: 'Exponentul crește cu 1. Împărțirea la {3/2} înseamnă înmulțire cu {2/3}.', rows: ['∫ √x dx = ∫ x^{1/2} dx', '= {2/3}x^{3/2} + C', '= {2/3}x√x + C'] },
          { title: 'Exponenți negativi', p: 'Ai grijă la semne: −2 + 1 = −1.', rows: ['∫ {1/x^2} dx = ∫ x^{−2} dx', '= {x^{−1}/−1} + C', '= −{1/x} + C'] },
          { title: 'Bun de știut', p: 'Cu aceste două integrale te vei întâlni des.', rows: ['∫ {1/x^2} dx = −{1/x} + C', '∫ {1/√x} dx = 2√x + C'] }
        ],
        pools: [['wAsPow', 'wRootInt', 'wRootNum', 'wRootSteps', 'wRootSwipe', 'wRootBack'], ['wAsPow', 'wRootInt', 'wRootNum', 'wRootSteps', 'wRootSwipe', 'wRootBack'], ['wAsPow', 'wRootInt', 'wRootNum', 'wRootSteps', 'wRootSwipe', 'wRootBack']] }
    ]
  };

  /* ------------------------------ tema 3 ------------------------------ */
  var S3 = {
    id: 's3', title: 'Tabelul integralelor', short: 'Tabelul integralelor',
    circles: [
      { id: 'c1', title: 'e la x, a la x și 1 pe x', icon: 'bars',
        learn: [
          { title: 'Funcția care nu se schimbă', p: 'Derivata lui e^x este tot e^x, deci și integrala este aceeași.', rows: ['∫ e^x dx = e^x + C', '∫ 5e^x dx = 5e^x + C'] },
          { title: 'Alte baze', p: 'La derivarea lui a^x apare factorul ln a. La integrare **împărțim** la ln a.', rows: ['(3^x)′ = 3^x · ln 3', '∫ 3^x dx = {3^x/ln 3} + C'] },
          { title: 'Logaritmul cu modul', p: 'Funcția {1/x} are sens și pentru x negativ. De aceea scriem **ln |x|**.', rows: ['∫ {1/x} dx = ln |x| + C', '∫ {7/x} dx = 7 ln |x| + C'] }
        ],
        pools: [['wTabA', 'wTabAMem', 'wTabASwipe', 'wLnFill', 'wBingoA'], ['wTabA', 'wTabAMem', 'wTabASwipe', 'wLnFill', 'wBingoA'], ['wTabA', 'wTabAMem', 'wTabASwipe', 'wLnFill', 'wBingoA']] },
      { id: 'c2', title: 'Funcții trigonometrice', icon: 'repeat',
        learn: [
          { title: 'sin și cos', p: 'La sinus apare **minus**. Ca să nu greșești, derivează rezultatul.', rows: ['∫ cos x dx = sin x + C', '∫ sin x dx = −cos x + C', '(−cos x)′ = sin x'] },
          { title: 'tg și ctg', p: 'Derivatele tangentei și cotangentei sunt fracții cu cos^2 x și sin^2 x.', rows: ['∫ {1/cos^2 x} dx = tg x + C', '∫ {1/sin^2 x} dx = −ctg x + C'] },
          { title: 'Un cerc de patru', p: 'Dacă integrăm de patru ori, ne întoarcem la funcția de la început.', rows: ['sin x', '−cos x', '−sin x', 'cos x', 'sin x, din nou'] }
        ],
        pools: [['wTabB', 'wTabBMatch', 'wTabBSwipe', 'wBingoB', 'wTrigLadder'], ['wTabB', 'wTabBMatch', 'wTabBSwipe', 'wBingoB', 'wTrigLadder'], ['wTabB', 'wTabBMatch', 'wTabBSwipe', 'wBingoB', 'wTrigLadder']] },
      { id: 'c3', title: 'arctg, arcsin și a la pătrat', icon: 'grid',
        learn: [
          { title: 'Două formule scurte', p: 'Fără radical și cu plus apare **arctg**. Cu radical și cu minus apare **arcsin**.', rows: ['∫ {1/1 + x^2} dx = arctg x + C', '∫ {1/√[1 − x^2]} dx = arcsin x + C'] },
          { title: 'Cu a^2 în loc de 1', p: 'Scriem numărul ca pătrat. La arctg apare și factorul {1/a}.', rows: ['∫ {1/a^2 + x^2} dx = {1/a} arctg {x/a} + C', '∫ {1/9 + x^2} dx = {1/3} arctg {x/3} + C', '∫ {1/√[25 − x^2]} dx = arcsin {x/5} + C'] },
          { title: 'Când apare ln', p: 'La aceste trei forme rezultatul conține un logaritm.', rows: ['∫ {1/a^2 − x^2} dx', '= {1/2a} ln |{a + x/a − x}| + C', '∫ {1/√[x^2 + a^2]} dx', '= ln (x + √[x^2 + a^2]) + C', '∫ {1/√[x^2 − a^2]} dx', '= ln |x + √[x^2 − a^2]| + C'] },
          { title: 'Cum alegi formula', p: 'Pune-ți două întrebări: este radical? Ce semn are x^2?', rows: ['{1/49 + x^2} are plus: arctg', '{1/√[49 − x^2]} are radical și −x^2: arcsin', '{1/49 − x^2} nu are radical: ln'] }
        ],
        pools: [['wTabC', 'wTabCNum', 'wTabCBins', 'wTabCFill', 'wBingoC'], ['wTabC', 'wTabCNum', 'wTabCBins', 'wTabCFill', 'wBingoC'], ['wTabC', 'wTabCNum', 'wTabCBins', 'wTabCFill', 'wBingoC']] }
    ]
  };

  /* ------------------------------ tema 4 ------------------------------ */
  var S4 = {
    id: 's4', title: 'Proprietățile integralei', short: 'Proprietățile integralei',
    circles: [
      { id: 'c1', title: 'Sume și factori', icon: 'plus',
        learn: [
          { title: 'Termen cu termen', p: 'Integrala unei sume este **suma integralelor**. Factorii constanți ies în față.', rows: ['∫ (f(x) + g(x)) dx = ∫ f(x) dx + ∫ g(x) dx', '∫ 4f(x) dx = 4 ∫ f(x) dx'] },
          { title: 'Un exemplu', p: 'Scriem un singur C la final, pentru că suma unor constante este tot o constantă.', rows: ['∫ (6x^2 + 5 cos x) dx', '= 6 ∫ x^2 dx + 5 ∫ cos x dx', '= 6 · {x^3/3} + 5 sin x + C', '= 2x^3 + 5 sin x + C'] },
          { title: 'Atenție la produse', p: 'Integrala unui produs **nu este** produsul integralelor. Doar factorii constanți pot ieși.', rows: ['∫ x · x dx = ∫ x^2 dx = {x^3/3} + C', '{x^2/2} · {x^2/2} = {x^4/4}, altceva!'] }
        ],
        pools: [['wSum', 'wSumFill', 'wSumCoef', 'wSumSwipe', 'wSumBug', 'wSumSteps'], ['wSum', 'wSumFill', 'wSumCoef', 'wSumSwipe', 'wSumBug', 'wSumSteps'], ['wSum', 'wSumFill', 'wSumCoef', 'wSumSwipe', 'wSumBug', 'wSumSteps']] },
      { id: 'c2', title: 'Întâi prelucrăm', icon: 'paren',
        learn: [
          { title: 'Desfacem parantezele', p: 'Nu avem o formulă pentru produse, dar putem transforma produsul într-o **sumă**.', rows: ['x(x + 4) = x^2 + 4x', '∫ (x^2 + 4x) dx = {x^3/3} + 2x^2 + C'] },
          { title: 'Împărțim fiecare termen', p: 'Dacă la numitor este un singur termen, împărțim pe rând.', rows: ['{x^3 + 5x/x} = x^2 + 5', '{x^2 + 3/x} = x + {3/x}', '∫ (x + {3/x}) dx = {x^2/2} + 3 ln |x| + C'] },
          { title: 'Adunăm și scădem', p: 'Uneori adunăm și scădem același număr la numărător.', rows: ['{x^2/1 + x^2} = {1 + x^2 − 1/1 + x^2}', '= 1 − {1/1 + x^2}', '∫ (1 − {1/1 + x^2}) dx = x − arctg x + C'] }
        ],
        pools: [['wSplit', 'wSplitMatch', 'wSplitSteps', 'wSplitFirst', 'wSum'], ['wSplit', 'wSplitMatch', 'wSplitSteps', 'wSplitFirst', 'wSum'], ['wSplit', 'wSplitMatch', 'wSplitSteps', 'wSplitFirst', 'wSumBug']] },
      { id: 'c3', title: 'Formule trigonometrice', icon: 'signs',
        learn: [
          { title: 'Pătrate de sin și cos', p: 'Cu **cos 2x** scăpăm de pătrate.', rows: ['sin^2 x = {1 − cos 2x/2}', 'cos^2 x = {1 + cos 2x/2}', '∫ cos^2 x dx = {x/2} + {1/4} sin 2x + C'] },
          { title: 'Pătrate de tg și ctg', p: 'Folosim formula sin^2 x + cos^2 x = 1.', rows: ['tg^2 x = {1/cos^2 x} − 1', '∫ tg^2 x dx = tg x − x + C', 'ctg^2 x = {1/sin^2 x} − 1'] },
          { title: 'O fracție frumoasă', p: 'Scriem 1 ca sin^2 x + cos^2 x și împărțim.', rows: ['{1/sin^2 x cos^2 x}', '= {1/cos^2 x} + {1/sin^2 x}', '∫ ({1/cos^2 x} + {1/sin^2 x}) dx', '= tg x − ctg x + C'] }
        ],
        pools: [['wTrig', 'wTrigMatch', 'wTrigSwipe', 'wTrigSteps', 'wTabBSwipe'], ['wTrig', 'wTrigMatch', 'wTrigSwipe', 'wTrigSteps', 'wTabB'], ['wTrig', 'wTrigMatch', 'wTrigSwipe', 'wTrigSteps', 'wBingoB']] }
    ]
  };

  /* ------------------------------ tema 5 ------------------------------ */
  var S5 = {
    id: 's5', title: 'Funcții de kx + b', short: 'Funcții de kx + b',
    circles: [
      { id: 'c1', title: 'Împărțim la k', icon: 'divide',
        learn: [
          { title: 'Apare un factor', p: 'La derivarea lui sin 3x apare factorul **3**. Alege coeficientul potrivit ca să rămână exact cos 3x.', game: { k: 'dial', F: 'sin 3x', f: 'cos 3x', n: 3, opts: ['1', '3', '{1/3}', '{1/2}'] } },
          { title: 'Regula', p: 'Dacă F este o primitivă a lui f, atunci pentru **kx + b** împărțim la k.', rows: ['∫ cos 3x dx = {1/3} sin 3x + C', '∫ e^{5x} dx = {1/5}e^{5x} + C', '∫ sin (2x + 1) dx = −{1/2} cos (2x + 1) + C'] },
          { title: 'Când k este negativ', p: 'Împărțim la k cu tot cu semn.', rows: ['∫ e^{−x} dx = −e^{−x} + C', '∫ cos (4 − x) dx = −sin (4 − x) + C'] }
        ],
        pools: [['wLin', 'wLinNum', 'wLinSwipe', 'wLinMem', 'wLinFill', 'wBingoL'], ['wLin', 'wLinNum', 'wLinSwipe', 'wLinMem', 'wLinFill', 'wBingoL'], ['wLin', 'wLinNum', 'wLinSwipe', 'wLinMem', 'wLinFill', 'wBingoL']] },
      { id: 'c2', title: 'Puteri, fracții și radicali', icon: 'power',
        learn: [
          { title: 'Puteri', p: 'Nu desfacem paranteza. Mărim exponentul cu 1, apoi împărțim la exponentul nou **și la k**.', rows: ['∫ (2x + 3)^4 dx', '= {1/2} · {(2x + 3)^5/5} + C', '= {(2x + 3)^5/10} + C'] },
          { title: 'Fracții', p: 'La puterea întâi apare logaritmul. La puterea a doua apare o fracție.', rows: ['∫ {1/3x + 2} dx = {1/3} ln |3x + 2| + C', '∫ {1/(3x + 2)^2} dx = −{1/3(3x + 2)} + C'] },
          { title: 'Radicali', p: 'Pornim de la ∫ {1/√x} dx = 2√x + C, apoi împărțim la k.', rows: ['∫ {1/√[4x + 1]} dx = {2/4}√[4x + 1] + C', '∫ {1/√[4x + 1]} dx = {1/2}√[4x + 1] + C'] }
        ],
        pools: [['wLinPow', 'wLinPowNum', 'wLinPowSwipe', 'wLinBug', 'wLinMatch'], ['wLinPow', 'wLinPowNum', 'wLinPowSwipe', 'wLinBug', 'wLinMatch'], ['wLinPow', 'wLinPowNum', 'wLinPowSwipe', 'wLinBug', 'wLinMatch']] },
      { id: 'c3', title: 'Derivata la numărător', icon: 'link',
        learn: [
          { title: 'O fracție specială', p: 'Dacă la numărător este **derivata numitorului**, rezultatul este logaritmul numitorului.', rows: ['(x^2 + 7)′ = 2x', '∫ {2x/x^2 + 7} dx = ln (x^2 + 7) + C'] },
          { title: 'Lipsește un număr', p: 'Dacă numărătorul diferă doar printr-un factor, îl corectăm în față.', rows: ['∫ {x/x^2 + 7} dx = {1/2} ∫ {2x/x^2 + 7} dx', '= {1/2} ln (x^2 + 7) + C'] },
          { title: 'Tangenta', p: 'Scriem tg x ca fracție. Derivata lui cos x este −sin x, de aici semnul minus.', rows: ['tg x = {sin x/cos x}', '∫ tg x dx = −ln |cos x| + C', '∫ ctg x dx = ln |sin x| + C'] }
        ],
        pools: [['wLog', 'wLogNum', 'wLogBins', 'wLogSwipe', 'wLogFill'], ['wLog', 'wLogNum', 'wLogBins', 'wLogSwipe', 'wLogFill'], ['wLog', 'wLogNum', 'wLogBins', 'wLogSwipe', 'wLogFill']] }
    ]
  };

  /* ------------------------------ tema 6 ------------------------------ */
  var S6 = {
    id: 's6', title: 'Condiții inițiale și mișcare', short: 'Condiții inițiale și mișcare',
    circles: [
      { id: 'c1', title: 'Primitiva printr-un punct', icon: 'target',
        learn: [
          { title: 'Aflăm constanta', p: 'O condiție de forma **F(1) = 5** alege o singură primitivă din toate.', rows: ['# f(x) = 2x + 3 și F(1) = 5', 'F(x) = x^2 + 3x + C', '1 + 3 + C = 5', 'C = 1', 'F(x) = x^2 + 3x + 1'] },
          { title: 'Mută graficul', p: 'Condiția spune prin ce punct trece graficul. Mai încearcă o dată: fiecare C dă altă primitivă.', game: { k: 'lift', c: [0, 1, 0.25], tx: '{x^2/4} + x', x: 2 } },
          { title: 'Când punctul este x = 0', p: 'Nu uita că e^0 = 1 și cos 0 = 1. Partea fără C nu este mereu 0.', rows: ['# f(x) = e^x și F(0) = 4', 'F(x) = e^x + C', '1 + C = 4, deci C = 3'] }
        ],
        pools: [['wPoint', 'wPointVal', 'wPointFun', 'wPointSteps', 'wLift'], ['wPoint', 'wPointVal', 'wPointFun', 'wPointSteps', 'wLift'], ['wPoint', 'wPointVal', 'wPointFun', 'wPointSteps', 'wLift']] },
      { id: 'c2', title: 'Viteză și drum', icon: 'axis',
        learn: [
          { title: 'Din viteză aflăm drumul', p: 'Viteza este derivata poziției. Deci poziția este o **primitivă a vitezei**. Apasă plus și privește mașina.', game: { k: 'road', v: [[2, 1], [1, 0]], T: 5, max: 40 } },
          { title: 'Constanta este locul de pornire', p: 'La t = 0 corpul se află în punctul de pornire, iar acesta este chiar C.', rows: ['# v(t) = 2t + 1, pornire din 4', 'x(t) = t^2 + t + C', 'x(0) = 4, deci C = 4', 'x(3) = 9 + 3 + 4 = 16'] },
          { title: 'Accelerație constantă', p: 'Integrăm de două ori: accelerația dă viteza, viteza dă poziția.', rows: ['v(t) = at + v_0', 'x(t) = {at^2/2} + v_0 · t + x_0'] },
          { title: 'Și apa are viteză', p: 'Dacă știm câți litri curg pe minut, cantitatea de apă este o primitivă.', game: { k: 'tank', r: [[2, 1], [1, 0]], goal: 30, max: 5 } }
        ],
        pools: [['wRoad', 'wTank', 'wMove', 'wBrake', 'wMoveEq', 'wMoveBins'], ['wRoad', 'wTank', 'wMove', 'wBrake', 'wMoveEq', 'wMoveBins'], ['wRoad', 'wTank', 'wMove', 'wBrake', 'wMoveEq', 'wMoveBins']] },
      { id: 'c3', title: 'Probleme', icon: 'order',
        learn: [
          { title: 'Două integrări, două constante', p: 'Dacă știm derivata a doua, integrăm de două ori. Aflăm câte o constantă la fiecare pas.', rows: ['# f″(x) = 6x, f′(0) = 2, f(0) = 5', 'f′(x) = 3x^2 + 2', 'f(x) = x^3 + 2x + 5'] },
          { title: 'Panta tangentei', p: 'Panta tangentei este derivata. Din pantă aflăm funcția prin integrare.', rows: ['# Panta este 2x, graficul trece prin (1; 4)', 'f(x) = x^2 + C', '1 + C = 4, deci C = 3', 'f(x) = x^2 + 3'] },
          { title: 'Creșteri din viața de zi cu zi', p: 'Dacă știm cât de repede se schimbă ceva, integrala ne spune **cât s-a adunat**.', rows: ['# Un copac de 20 cm, h′(t) = 2t + 10', 'h(t) = t^2 + 10t + 20', 'h(3) = 9 + 30 + 20 = 59'] },
          { title: 'Creștere proporțională', p: 'Dacă viteza este proporțională cu valoarea, apare **exponențiala**. Așa se dezintegrează substanțele radioactive.', rows: ['f′(x) = k · f(x)', 'f(x) = f(0) · e^{kx}'] }
        ],
        pools: [['wF2', 'wSlope', 'wRate', 'wDecay', 'wF2Steps'], ['wF2', 'wSlope', 'wRate', 'wDecay', 'wF2Steps'], ['wF2', 'wSlope', 'wRate', 'wDecay', 'wF2Steps']] }
    ]
  };

  /* ------------------------------ tema 7 ------------------------------ */
  var S7 = {
    id: 's7', title: 'Schimbarea de variabilă', short: 'Schimbarea de variabilă',
    circles: [
      { id: 'c1', title: 'Notăm cu t', icon: 'repeat',
        learn: [
          { title: 'O notație care ajută', p: 'Notăm cu **t** o parte a funcției, dacă derivata ei apare și ea sub integrală.', rows: ['# ∫ 2x(x^2 + 1)^5 dx', 'x^2 + 1 are derivata 2x', 'Notăm t = x^2 + 1'] },
          { title: 'Cum aflăm dt', p: 'Derivăm notația și înmulțim cu dx.', rows: ['t = x^2 + 1, deci dt = 2x dx', 't = sin x, deci dt = cos x dx', 't = ln x, deci dt = {1/x} dx'] },
          { title: 'Cei patru pași', p: 'Notăm, aflăm dt, integrăm după t, apoi **punem înapoi x**.', rows: ['∫ 2x(x^2 + 1)^5 dx, t = x^2 + 1', '= ∫ t^5 dt', '= {t^6/6} + C', '= {(x^2 + 1)^6/6} + C'] }
        ],
        pools: [['wSubT', 'wSubDt', 'wAtelier', 'wSubNew'], ['wSubT', 'wSubDt', 'wAtelier', 'wSubNew', 'wSubSteps'], ['wSubT', 'wSubDt', 'wAtelier', 'wSubNew', 'wSubSteps']] },
      { id: 'c2', title: 'Puteri și radicali', icon: 'root',
        learn: [
          { title: 'Lipsește un număr', p: 'Dacă sub integrală avem doar x, nu 2x, punem **{1/2}** în față.', rows: ['t = x^2 + 4, deci dt = 2x dx', 'x dx = {1/2} dt', '∫ x(x^2 + 4)^3 dx = {1/2} ∫ t^3 dt'] },
          { title: 'Sub radical', p: 'Notăm cu t tot ce este sub radical.', rows: ['∫ {x/√[x^2 + 9]} dx, t = x^2 + 9', '= {1/2} ∫ {1/√t} dt', '= √t + C', '= √[x^2 + 9] + C'] },
          { title: 'Verificarea', p: 'Derivăm rezultatul ca funcție compusă.', rows: ['(√[x^2 + 9])′ = {2x/2√[x^2 + 9]}', '= {x/√[x^2 + 9]}'] }
        ],
        pools: [['wSubPow', 'wSubCoef', 'wSubPowSwipe', 'wSubSteps', 'wSubFill'], ['wSubPow', 'wSubCoef', 'wSubPowSwipe', 'wSubSteps', 'wSubFill'], ['wSubPow', 'wSubCoef', 'wSubPowSwipe', 'wSubSteps', 'wSubFill', 'wAtelier']] },
      { id: 'c3', title: 'Exponențiale, ln, sin și cos', icon: 'bars',
        learn: [
          { title: 'Exponentul devine t', p: 'Când derivata exponentului apare ca factor, notăm exponentul cu t.', rows: ['∫ e^{sin x} cos x dx, t = sin x', '= ∫ e^t dt', '= e^{sin x} + C'] },
          { title: 'Logaritmul devine t', p: 'Dacă vezi ln x și factorul {1/x}, notează t = ln x. Aici x > 0.', rows: ['∫ {ln x/x} dx, t = ln x', '= ∫ t dt', '= {(ln x)^2/2} + C'] },
          { title: 'Puteri de sin și cos', p: 'cos x dx este chiar dt, dacă t = sin x. La t = cos x apare un minus.', rows: ['∫ sin^4 x cos x dx = {sin^5 x/5} + C', '∫ cos^4 x sin x dx = −{cos^5 x/5} + C'] }
        ],
        pools: [['wSubFun', 'wSubFunMatch', 'wSubFunSwipe', 'wBingoS', 'wAtelier'], ['wSubFun', 'wSubFunMatch', 'wSubFunSwipe', 'wBingoS', 'wAtelier'], ['wSubFun', 'wSubFunMatch', 'wSubFunSwipe', 'wBingoS', 'wAtelier']] },
      { id: 'c4', title: 'Alegem notația', icon: 'scale',
        learn: [
          { title: 'Ce căutăm', p: 'Caută perechea **funcție și derivata ei**. Funcția devine t.', rows: ['cos x ca factor: încearcă t = sin x', '{1/x} ca factor: încearcă t = ln x', 'x ca factor: încearcă t = x^2', 'e^x ca factor: încearcă t = e^x'] },
          { title: 'Nu uita de dt', p: 'Cea mai frecventă greșeală este să scrii **dt = dx**. Calculează mereu derivata.', rows: ['t = x^2, deci dt = 2x dx', '∫ x e^{x^2} dx = {1/2} ∫ e^t dt', '= {1/2}e^{x^2} + C'] },
          { title: 'Notații diferite', p: 'Uneori merg mai multe notații. Rezultatele pot arăta altfel, dar diferă doar printr-o **constantă**.', rows: ['∫ sin x cos x dx = {sin^2 x/2} + C', '∫ sin x cos x dx = −{cos^2 x/2} + C', '{sin^2 x/2} + {cos^2 x/2} = {1/2}'] }
        ],
        pools: [['wSubBins', 'wSubMix', 'wSubBug', 'wSubNew', 'wBingoS'], ['wSubBins', 'wSubMix', 'wSubBug', 'wSubNew', 'wBingoS'], ['wSubBins', 'wSubMix', 'wSubBug', 'wSubNew', 'wBingoS']] }
    ]
  };

  /* ------------------------------ tema 8 ------------------------------ */
  var S8 = {
    id: 's8', title: 'Integrarea prin părți', short: 'Integrarea prin părți',
    circles: [
      { id: 'c1', title: 'Formula', icon: 'paren',
        learn: [
          { title: 'De unde vine', p: 'Pornim de la derivata produsului, (u · v)′ = u′v + uv′, și integrăm. Obținem formula pentru **integrarea prin părți**.', rows: ['∫ u dv = u · v − ∫ v du'] },
          { title: 'Tabelul cu patru locuri', p: 'Alegem u și dv. Derivăm u ca să aflăm du, integrăm dv ca să aflăm v.', rows: ['# ∫ x e^x dx', 'u = x și dv = e^x dx', 'du = dx și v = e^x'] },
          { title: 'Punem în formulă', p: 'Integrala rămasă trebuie să fie **mai simplă** decât cea de la început.', rows: ['∫ x e^x dx = x e^x − ∫ e^x dx', '= x e^x − e^x + C'] },
          { title: 'Cum alegem u', p: 'u este partea care se simplifică prin derivare.', rows: ['Apare ln x sau arctg x: acela este u', 'Altfel, u este polinomul'] }
        ],
        pools: [['wUV', 'wParts', 'wUVBins', 'wPartsNew'], ['wUV', 'wParts', 'wUVBins', 'wPartsNew', 'wBySteps'], ['wUV', 'wParts', 'wUVBins', 'wPartsNew', 'wBySteps']] },
      { id: 'c2', title: 'Polinom și e la x, sin, cos', icon: 'times',
        learn: [
          { title: 'x cos x', p: 'Alegem u = x. După derivare, x dispare.', rows: ['u = x și dv = cos x dx', 'du = dx și v = sin x', '∫ x cos x dx = x sin x − ∫ sin x dx', '= x sin x + cos x + C'] },
          { title: 'x sin x', p: 'Aici v = −cos x, deci atenție la semne.', rows: ['∫ x sin x dx = −x cos x + ∫ cos x dx', '= −x cos x + sin x + C'] },
          { title: 'Cu 2x la exponent', p: 'Împărțim la 2 de **două ori**: când aflăm v și când integrăm din nou.', rows: ['u = x și dv = e^{2x} dx', 'du = dx și v = {1/2}e^{2x}', '∫ x e^{2x} dx = {1/2}x e^{2x} − {1/4}e^{2x} + C'] }
        ],
        pools: [['wByA', 'wBySteps', 'wByASwipe', 'wByNum', 'wParts'], ['wByA', 'wBySteps', 'wByASwipe', 'wByNum', 'wParts'], ['wByA', 'wBySteps', 'wByASwipe', 'wByNum', 'wParts']] },
      { id: 'c3', title: 'ln x și arctg x', icon: 'list',
        learn: [
          { title: 'Integrala lui ln x', p: 'Pare că nu avem un produs, dar putem lua dv = dx. Aici x > 0.', rows: ['u = ln x și dv = dx', 'du = {1/x} dx și v = x', '∫ ln x dx = x ln x − ∫ 1 dx', '= x ln x − x + C'] },
          { title: 'Putere înmulțită cu ln x', p: 'Alegem tot **u = ln x**. Puterea se integrează.', rows: ['u = ln x și dv = x^2 dx', 'du = {1/x} dx și v = {x^3/3}', '∫ x^2 ln x dx = {x^3/3} ln x − {1/3} ∫ x^2 dx', '= {x^3/3} ln x − {x^3/9} + C'] },
          { title: 'Integrala lui arctg x', p: 'La fel, cu dv = dx. Integrala rămasă are la numărător aproape derivata numitorului.', rows: ['∫ arctg x dx = x arctg x − ∫ {x/1 + x^2} dx', '= x arctg x − {1/2} ln (1 + x^2) + C'] }
        ],
        pools: [['wByB', 'wByBSwipe', 'wByFill', 'wParts', 'wUVBins'], ['wByB', 'wByBSwipe', 'wByFill', 'wParts', 'wBySteps'], ['wByB', 'wByBSwipe', 'wByFill', 'wParts', 'wBySteps']] },
      { id: 'c4', title: 'De două ori și recapitulare', icon: 'square',
        learn: [
          { title: 'Gradul scade pe rând', p: 'La x^2 e^x integrăm prin părți de **două ori**. Fiecare dată gradul scade cu 1.', rows: ['∫ x^2 e^x dx = x^2 e^x − 2 ∫ x e^x dx', '= x^2 e^x − 2(x e^x − e^x) + C', '= x^2 e^x − 2x e^x + 2e^x + C'] },
          { title: 'Integrala se întoarce', p: 'La e^x cos x, după doi pași reapare integrala de la început. O notăm cu **J** și o aflăm ca dintr-o ecuație.', rows: ['J = e^x sin x + e^x cos x − J', '2J = e^x(sin x + cos x)', 'J = {1/2}e^x(sin x + cos x) + C'] },
          { title: 'Ce metodă aleg?', p: 'Pune-ți întrebările în ordine.', rows: ['# 1. Este în tabel sau devine sumă?', '∫ (x^3 + 2x) dx', '# 2. Văd o funcție și derivata ei?', '∫ x e^{x^2} dx, cu t = x^2', '# 3. Este un produs sau ln x?', '∫ x e^x dx, prin părți'] }
        ],
        pools: [['wByTwice', 'wTwiceSteps', 'wMethod', 'wByBug', 'wAll', 'wBingoX'], ['wByTwice', 'wTwiceSteps', 'wMethod', 'wByBug', 'wAll', 'wBingoX'], ['wByTwice', 'wTwiceSteps', 'wMethod', 'wByBug', 'wAll', 'wBingoX']] }
    ]
  };

  root.PCONTENT12 = {
    grade: 12, title: 'Clasa a 12-a',
    soon: ['Integrale definite', 'Aplicații ale integralelor definite', 'Combinatorică și binomul lui Newton', 'Teoria probabilităților', 'Statistică și calcul financiar', 'Poliedre', 'Corpuri de rotație', 'Recapitulare finală'],
    chapters: [{ id: 'k1', n: 1, title: 'Primitive și integrale nedefinite', sections: [S1, S2, S3, S4, S5, S6, S7, S8], upcoming: [] }]
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.PCONTENT12;
})(typeof window !== 'undefined' ? window : globalThis);
