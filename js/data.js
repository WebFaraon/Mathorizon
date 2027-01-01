/* ============================================================
   BACMath — Date cu notație LaTeX (randat prin KaTeX)
   Reguli: $...$ = inline, $$...$$ = display (fără \n în interior)
   ============================================================ */

window.BM = window.BM || {};

BM.CATEGORIES = [
  {
    id: 'algebra', name: 'Algebră', symbol: 'α', emblem: 'assets/images/chapters/algebra.svg',
    gradient: 'linear-gradient(135deg,#7c3aed,#4f46e5)', color: '#7c3aed',
    description: 'Ecuații, inecuații, polinoame, numere complexe, exponențiale, logaritmi, trigonometrie',
    tagline: 'Bazele algebrice de care ai nevoie la orice alt capitol.',
    subcategories: [
      { id: 'calcul-algebric',  name: 'Calcul Algebric',           symbol: 'ax',   color: '#7c3aed', description: 'Radicali, puteri, expresii algebrice' },
      { id: 'polinoame',        name: 'Polinoame',                 symbol: 'P(X)', color: '#2563eb', description: 'Împărțire, rădăcini, descompunere' },
      { id: 'complexe',         name: 'Numere Complexe',           symbol: 'ℂ',    color: '#c026d3', description: 'Forma algebrică și trigonometrică' },
      { id: 'ec-irationale',    name: 'Ecuații Iraționale',        symbol: '√=',   color: '#0ea5e9', description: 'Ecuații cu radicali' },
      { id: 'ec-exp',           name: 'Ecuații Exponențiale',      symbol: 'aˣ',   color: '#0d9488', description: 'Ecuații cu baze și exponenți' },
      { id: 'ec-log',           name: 'Ecuații Logaritmice',       symbol: 'log',  color: '#4f46e5', description: 'Logaritmi în baze diverse' },
      { id: 'inec-rationale',   name: 'Inecuații Raționale',       symbol: '≤',    color: '#10b981', description: 'Inecuații cu fracții algebrice' },
      { id: 'inec-irationale',  name: 'Inecuații Iraționale',      symbol: '√<',   color: '#0284c7', description: 'Inecuații cu radicali' },
      { id: 'inec-exp',         name: 'Inecuații Exponențiale',    symbol: 'aˣ>',  color: '#f59e0b', description: 'Inecuații cu funcții exponențiale' },
      { id: 'inec-log',         name: 'Inecuații Logaritmice',     symbol: 'lg>',  color: '#d97706', description: 'Inecuații cu funcții logaritmice' },
      { id: 'trigonometrie',    name: 'Trigonometrie',             symbol: 'sin',  color: '#ec4899', description: 'Funcții trigonometrice, identități' },
      { id: 'matrici',          name: 'Matrici Inversabile',       symbol: 'A⁻¹',  color: '#e11d48', description: 'Matrici, determinanți, sisteme Cramer' }
    ]
  },
  {
    id: 'geometrie', name: 'Geometrie', symbol: '△', emblem: 'assets/images/chapters/geometrie.svg',
    gradient: 'linear-gradient(135deg,#be185d,#9d174d)', color: '#ec4899',
    description: 'Geometrie plană și în spațiu',
    tagline: 'Vizualizează și rezolvă orice problemă de geometrie.',
    subcategories: [
      { id: 'geo-plana',     name: 'Geometrie Plană',     symbol: '△',   color: '#f43f5e', description: 'Triunghiuri, cercuri, poligoane' },
      { id: 'geo-spatiu',    name: 'Geometrie în Spațiu', symbol: '⬡',   color: '#be185d', description: 'Poliedre, sfere, volume' }
    ]
  },
  {
    id: 'analiza', name: 'Analiză Matematică', symbol: '∫', emblem: 'assets/images/chapters/analiza.svg',
    gradient: 'linear-gradient(135deg,#d97706,#92400e)', color: '#f59e0b',
    description: 'Limite, derivate, integrale, șiruri și progresii',
    tagline: 'Studiul funcțiilor, pas cu pas, până la stăpânire.',
    subcategories: [
      { id: 'limite',    name: 'Limite',    symbol: 'lim', color: '#f59e0b', description: 'Limite de funcții și șiruri' },
      { id: 'derivate',  name: 'Derivate',  symbol: "f'",  color: '#d97706', description: 'Reguli de derivare, monotonie' },
      { id: 'integrale', name: 'Integrale', symbol: '∫',   color: '#ea580c', description: 'Integrale definite și nedefinite' },
      { id: 'siruri',    name: 'Șiruri',    symbol: 'aₙ',  color: '#dc2626', description: 'Convergență, limite de șiruri' },
      { id: 'progresii', name: 'Progresii', symbol: '∑',   color: '#b91c1c', description: 'Aritmetice și geometrice' }
    ]
  },
  {
    id: 'combinatorica', name: 'Combinatorică și Probabilitate', emblem: 'assets/images/chapters/combinatorica.svg', symbol: 'C<span class="sym-nb"><sup>k</sup><sub>n</sub></span>',
    gradient: 'linear-gradient(135deg,#059669,#065f46)', color: '#10b981',
    description: 'Permutări, aranjamente, combinări, probabilitate și statistică',
    tagline: 'Numărători, șanse și gândire logică pentru BAC.',
    subcategories: [
      { id: 'permutari',     name: 'Permutări',     symbol: 'Pₙ',  color: '#10b981', description: 'Aranjamente fără repetiție' },
      { id: 'aranjamente',   name: 'Aranjamente',   symbol: 'A<span class="sym-nb"><sup>k</sup><sub>n</sub></span>', color: '#059669', description: 'Selecții ordonate de k elemente' },
      { id: 'combinari',     name: 'Combinări',     symbol: 'C<span class="sym-nb"><sup>k</sup><sub>n</sub></span>', color: '#047857', description: 'Selecții neordonate, binomul lui Newton' },
      { id: 'probabilitate', name: 'Probabilitate', symbol: 'P',   color: '#0ea5e9', description: 'Evenimente, probabilități clasice' },
      { id: 'statistica',    name: 'Statistică',    symbol: 'σ',   color: '#0284c7', description: 'Medie, dispersie, frecvențe' }
    ]
  }
];

BM.EXERCISES = [

  /* ============================================================
     CALCUL ALGEBRIC — 5 exerciții din imagini
     ============================================================ */
  {
    id: 'ca-001', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-o putere',
    statement: 'Calculați valoarea expresiei:\n$$\\sqrt[3]{25^{1{,}5} - 61}$$',
    solution: '**Pasul 1.** Calculăm $25^{1{,}5}$:\n$$25^{1{,}5} = 25^{\\frac{3}{2}} = \\left(5^2\\right)^{\\frac{3}{2}} = 5^3 = 125$$\n\n**Pasul 2.** Scădem și extragem radicalul:\n$$\\sqrt[3]{125 - 61} = \\sqrt[3]{64} = \\sqrt[3]{4^3}$$\n\n$$\\boxed{4}$$',
    barem: [
      { descriere: "Obținerea $$25^{1{,}5} = 25^{\\frac{3}{2}} = \\left(5^2\\right)^{\\frac{3}{2}} = 5^3 = 125$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$\\sqrt[3]{125 - 61} = \\sqrt[3]{64} = \\sqrt[3]{4^3} = \\boxed{4}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-002', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Suma logaritmilor cu baze reciproce',
    statement: 'Calculați valoarea expresiei:\n$$\\log_3 75 + 2\\log_{\\frac{1}{3}} 5$$',
    solution: '**Pasul 1.** Transformarea celui de-al doilea termen folosind proprietatea de schimbare a bazei:\n$$\\log_{\\frac{1}{3}} 5 = \\log_{3^{-1}} 5 = -\\log_3 5$$\n\n**Pasul 2.** Substituirea în expresie și aplicarea proprietății logaritmului puterii:\n$$\\log_3 75 + 2(-\\log_3 5) = \\log_3 75 - 2\\log_3 5 = \\log_3 75 - \\log_3 5^2 = \\log_3 75 - \\log_3 25$$\n\n**Pasul 3.** Aplicarea proprietății logaritmului câtului și calcularea valorii finale:\n$$\\log_3 \\frac{75}{25} = \\log_3 3 = 1$$\n$$\\boxed{1}$$',
    barem: [
      { descriere: "Aplicarea proprietății de schimbare a bazei logaritmului: $$\\log_{\\frac{1}{3}} 5 = -\\log_3 5$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietății logaritmului puterii și scrierea expresiei sub formă de diferență: $$\\log_3 75 - \\log_3 25$$", puncte_maxime: 1 },
      { descriere: "Aplicarea proprietății logaritmului câtului și determinarea valorii finale a expresiei: $$\\log_3 \\frac{75}{25} = \\log_3 3 = \\boxed{1}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
  {
    id: 'ca-003', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza 16 și putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$\\log_{16}\\!\\left(64^2\\right) \\cdot \\left(\\frac{3}{2}\\right)^{-1}$$',
    solution: '**Pasul 1.** Reducem totul la puteri ale lui 2:\n$$\\log_{2^4}\\!\\left(2^{12}\\right) = \\frac{12}{4} = 3$$\n\n**Pasul 2.** Puterea negativă:\n$$\\left(\\frac{3}{2}\\right)^{-1} = \\frac{2}{3}$$\n\n**Pasul 3.** Produsul:\n$$3 \\cdot \\frac{2}{3} = \\boxed{2}$$',
    barem: [
      { descriere: "Obținerea valorii logaritmului: $$\\log_{16}\\left(64^2\\right) = \\log_{2^4}\\left(2^{12}\\right) = 3$$", puncte_maxime: 2 },
      { descriere: "Calcularea puterii cu exponent negativ: $$\\left(\\frac{3}{2}\\right)^{-1} = \\frac{2}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$3 \\cdot \\frac{2}{3} = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
  {
    id: 'ca-004', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm și radical de ordinul 3',
    statement: 'Calculați valoarea expresiei:\n$$2^{\\log_{0{,}5} 2} + 5\\sqrt[3]{0{,}008}$$',
    solution: '**Pasul 1.** Calculăm exponentul — $0{,}5 = 2^{-1}$:\n$$\\log_{2^{-1}} 2 = \\frac{1}{-1} = -1 \\Rightarrow 2^{-1} = \\frac{1}{2}$$\n\n**Pasul 2.** Radicalul:\n$$0{,}008 = \\frac{8}{1000} = \\frac{1}{125} = \\frac{1}{5^3} \\Rightarrow \\sqrt[3]{0{,}008} = \\frac{1}{5}$$\n\n**Pasul 3.** Suma:\n$$\\frac{1}{2} + 5 \\cdot \\frac{1}{5} = \\frac{1}{2} + 1 = \\boxed{\\frac{3}{2}}$$',
    barem: [
      { descriere: "Calcularea exponentului și a valorii primului termen: $$\\log_{0{,}5} 2 = -1 \\Rightarrow 2^{-1} = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea radicalului: $$\\sqrt[3]{0{,}008} = \\frac{1}{5}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$\\frac{1}{2} + 5 \\cdot \\frac{1}{5} = \\boxed{\\frac{3}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
  {
    id: 'ca-005', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere rațională și logaritm zecimal',
    statement: 'Determinați valoarea expresiei:\n$$64^{\\frac{1}{3}} + \\left(\\frac{1}{\\lg 100}\\right)^{-2}$$',
    solution: '**Pasul 1.** Puterea rațională:\n$$64^{\\frac{1}{3}} = \\left(4^3\\right)^{\\frac{1}{3}} = 4$$\n\n**Pasul 2.** Logaritmul zecimal:\n$$\\lg 100 = \\log_{10} 10^2 = 2 \\Rightarrow \\frac{1}{\\lg 100} = \\frac{1}{2}$$\n\n**Pasul 3.** Puterea negativă:\n$$\\left(\\frac{1}{2}\\right)^{-2} = 2^2 = 4$$\n\n**Pasul 4.** Suma:\n$$4 + 4 = \\boxed{8}$$',
    barem: [
      { descriere: "Calcularea valorii puterii cu exponent fracționar: $$64^{\\frac{1}{3}} = \\left(4^3\\right)^{\\frac{1}{3}} = 4$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii logaritmului zecimal: $$\\lg 100 = 2$$ și obținerea fracției $$\\frac{1}{\\lg 100} = \\frac{1}{2}$$", puncte_maxime: 1 },
      { descriere: "Calcularea puterii cu exponent negativ: $$\\left(\\frac{1}{2}\\right)^{-2} = 4$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$4 + 4 = \\boxed{8}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },

  {
    id: 'ca-006', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Număr pătrat perfect cu radical și logaritm',
    statement: 'Arătați că numărul\n$$a = \\sqrt[3]{81^{\\frac{3}{4}} + 4^{\\log_2 \\sqrt{37}}}$$\neste un pătrat perfect.',
    solution: '**Pasul 1.** Calculăm $81^{\\frac{3}{4}}$:\n$$81^{\\frac{3}{4}} = (3^4)^{\\frac{3}{4}} = 3^3 = 27$$\n\n**Pasul 2.** Calculăm $4^{\\log_2 \\sqrt{37}}$:\n$$4^{\\log_2 \\sqrt{37}} = (2^2)^{\\log_2 37^{1/2}} = 2^{\\log_2 37} = 37$$\n\n**Pasul 3.** Suma sub radical:\n$$\\sqrt[3]{27 + 37} = \\sqrt[3]{64} = \\sqrt[3]{4^3} = 4 = 2^2$$\n\nDeoarece $a = 2^2$, numărul $a$ este pătrat perfect. $\\blacksquare$',
    barem: [
      { descriere: "Calcularea valorii puterii cu exponent fracționar: $$81^{\\frac{3}{4}} = (3^4)^{\\frac{3}{4}} = 27$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii puterii cu logaritm la exponent: $$4^{\\log_2 \\sqrt{37}} = (2^2)^{\\log_2 37^{1/2}} = 37$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii numărului $a$ și argumentarea că acesta este pătrat perfect: $$a = \\sqrt[3]{27 + 37} = \\sqrt[3]{64} = 4 = \\boxed{2^2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-007', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza 0,25',
    statement: 'Calculați valoarea expresiei:\n$$\\log_{0{,}25} 16 + 2$$',
    solution: '**Pasul 1.** Transformarea bazei și argumentului logaritmului în puteri ale lui 2 și calcularea valorii logaritmului:\n$$\\log_{0{,}25} 16 = \\log_{2^{-2}} 2^4 = \\frac{4}{-2} = -2$$\n\n**Pasul 2.** Determinarea valorii expresiei:\n$$-2 + 2 = \\boxed{0}$$',
    barem: [
      { descriere: "Transformarea bazei și argumentului logaritmului în puteri ale lui 2 și calcularea valorii logaritmului: $$\\log_{0{,}25} 16 = \\log_{2^{-2}} 2^4 = -2$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$-2 + 2 = \\boxed{0}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-008', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent rațional negativ',
    statement: 'Calculați valoarea expresiei:\n$$-125^{-\\frac{1}{3}} - \\frac{9}{5}$$',
    solution: '**Pasul 1.** $125^{-\\frac{1}{3}} = \\frac{1}{5}$\n\n**Pasul 2.** Calcularea valorii expresiei: $-\\frac{1}{5} - \\frac{9}{5} = -\\frac{10}{5} = \\boxed{-2}$',
    barem: [
      { descriere: "Calcularea valorii puterii: $$125^{-\\frac{1}{3}} = \\frac{1}{5}$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$-\\frac{1}{5} - \\frac{9}{5} = \\boxed{-2}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-009', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Fracție cu puteri și radicali',
    statement: 'Calculați valoarea expresiei:\n$$\\frac{27^{-\\frac{2}{3}} \\cdot \\sqrt{9^3}}{\\sqrt[4]{81^{-1}}}$$',
    solution: '**Pasul 1.** Calcularea valorii primului factor din numărător:\n$$27^{-\\frac{2}{3}} = (3^3)^{-\\frac{2}{3}} = 3^{-2} = \\frac{1}{9}$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea factor din numărător:\n$$\\sqrt{9^3} = (3^2)^{\\frac{3}{2}} = 3^3 = 27$$\n\n**Pasul 3.** Calcularea valorii numărătorului:\n$$\\frac{1}{9} \\cdot 27 = 3$$\n\n**Pasul 4.** Calcularea valorii numitorului:\n$$\\sqrt[4]{81^{-1}} = (3^4)^{-\\frac{1}{4}} = 3^{-1} = \\frac{1}{3}$$\n\n**Pasul 5.** Determinarea valorii finale a expresiei:\n$$\\frac{3}{\\frac{1}{3}} = 3 \\cdot 3 = \\boxed{9}$$',
    barem: [
      { descriere: "Calcularea valorii primului factor din numărător: $$27^{-\\frac{2}{3}} = (3^3)^{-\\frac{2}{3}} = 3^{-2} = \\frac{1}{9}$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al doilea factor din numărător: $$\\sqrt{9^3} = (3^2)^{\\frac{3}{2}} = 3^3 = 27$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii numărătorului: $$\\frac{1}{9} \\cdot 27 = 3$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii numitorului: $$\\sqrt[4]{81^{-1}} = (3^4)^{-\\frac{1}{4}} = 3^{-1} = \\frac{1}{3}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\frac{3}{\\frac{1}{3}} = 3 \\cdot 3 = \\boxed{9}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-010', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent expresie cu logaritm',
    statement: 'Calculați valoarea expresiei:\n$$2^{3 - \\log_2 3} - \\frac{2}{3}$$',
    solution: '**Pasul 1.** Simplificarea primului termen al expresiei:\n$$2^{3 - \\log_2 3} = \\frac{2^3}{2^{\\log_2 3}} = \\frac{8}{3}$$\n\n**Pasul 2.** Calcularea valorii expresiei:\n$$\\frac{8}{3} - \\frac{2}{3} = \\frac{6}{3} = \\boxed{2}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen al expresiei: $$2^{3 - \\log_2 3} = \\frac{2^3}{2^{\\log_2 3}} = \\frac{8}{3}$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$\\frac{8}{3} - \\frac{2}{3} = \\frac{6}{3} = \\boxed{2}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-011', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Logaritm compus (logaritm dintr-un logaritm)',
    statement: 'Calculați valoarea expresiei:\n$$\\log_{\\frac{1}{9}}\\!\\left(\\log_3 \\sqrt{729}\\right)$$',
    solution: '**Pasul 1.** Calcularea valorii expresiei de sub logaritmul exterior:$$\\log_3 \\sqrt{729} = \\log_3 (3^6)^{1/2} = \\log_3 3^3 = 3$$\n\n**Pasul 2.** Calcularea valorii logaritmului exterior:$$\\log_{\\frac{1}{9}} 3 = \\log_{3^{-2}} 3 = -\\frac{1}{2}$$\n\n$$\\boxed{-\\frac{1}{2}}$$',
    barem: [
      { descriere: "Calcularea valorii expresiei de sub logaritmul exterior: $$\\log_3 \\sqrt{729} = \\log_3 (3^6)^{1/2} = \\log_3 3^3 = 3$$", puncte_maxime: 3 },
      { descriere: "Calcularea valorii logaritmului exterior și obținerea rezultatului final: $$\\log_{\\frac{1}{9}} 3 = \\log_{3^{-2}} 3 = \\boxed{-\\frac{1}{2}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-012', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Logaritm în baza 1/2 înmulțit cu 5',
    statement: 'Calculați valoarea expresiei:\n$$\\log_{\\frac{1}{2}}\\!\\left(\\sqrt{2 \\cdot \\sqrt[5]{2}}\\right) \\cdot 5$$',
    solution: '**Pasul 1.** Calcularea argumentului logaritmului: $$\\sqrt{2 \\cdot 2^{1/5}} = \\sqrt{2^{\\frac{6}{5}}} = 2^{\\frac{3}{5}}$$ \n\n**Pasul 2.** Calcularea valorii logaritmului: $$\\log_{\\frac{1}{2}}\\!\\left(2^{3/5}\\right) = \\log_{2^{-1}}\\!\\left(2^{3/5}\\right) = \\frac{3/5}{-1} = -\\frac{3}{5}$$ \n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$-\\frac{3}{5} \\cdot 5 = -3$$ $$\\boxed{-3}$$',
    barem: [
      { descriere: "Calcularea argumentului logaritmului: $$\\sqrt{2 \\cdot \\sqrt[5]{2}} = 2^{\\frac{3}{5}}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii logaritmului: $$\\log_{\\frac{1}{2}}\\!\\left(2^{3/5}\\right) = -\\frac{3}{5}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$-\\frac{3}{5} \\cdot 5 = \\boxed{-3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-013', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza radical și putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$\\log_{\\sqrt[4]{4}} 32 - \\left(\\frac{2}{15}\\right)^{-1}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\log_{\\sqrt[4]{4}} 32 = \\log_{2^{1/2}} 2^5 = \\frac{5}{1/2} = 10$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{2}{15}\\right)^{-1} = \\frac{15}{2}$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$10 - \\frac{15}{2} = \\frac{20 - 15}{2} = \\boxed{\\frac{5}{2}}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\log_{\\sqrt[4]{4}} 32 = \\log_{2^{1/2}} 2^5 = \\frac{5}{1/2} = 10$$", puncte_maxime: 3 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{2}{15}\\right)^{-1} = \\frac{15}{2}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$10 - \\frac{15}{2} = \\frac{20 - 15}{2} = \\boxed{\\frac{5}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
        {
    id: 'ca-014', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Pătrat perfect cu exponent expresie logaritmică',
    statement: 'Arătați că valoarea expresiei\n$$\\left(\\frac{1}{2}\\right)^{-2-\\log_2 9}$$\neste un pătrat perfect.',
    solution: '**Pasul 1.** Transformarea expresiei: $$\\left(\\frac{1}{2}\\right)^{-2-\\log_2 9} = 2^{-\\left(-2-\\log_2 9\\right)} = 2^{2+\\log_2 9}$$\n\n**Pasul 2.** Descompunerea puterii: $$2^{2+\\log_2 9} = 2^2 \\cdot 2^{\\log_2 9}$$\n\n**Pasul 3.** Calcularea valorii expresiei: $$2^2 \\cdot 2^{\\log_2 9} = 4 \\cdot 9 = 36$$\n\n**Pasul 4.** Verificarea dacă valoarea este un pătrat perfect: $$36 = 6^2$$\n$$\\boxed{\\text{Valoarea expresiei este un pătrat perfect}}$$',
    barem: [
      { descriere: "Aducerea puterii la baza 2: $$\\left(\\frac{1}{2}\\right)^{-2-\\log_2 9} = 2^{2+\\log_2 9}$$", puncte_maxime: 1 },
      { descriere: "Descompunerea puterii într-un produs: $$2^{2+\\log_2 9} = 2^2 \\cdot 2^{\\log_2 9}$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii expresiei utilizând identitatea logaritmică fundamentală: $$2^2 \\cdot 2^{\\log_2 9} = 4 \\cdot 9 = 36$$", puncte_maxime: 2 },
      { descriere: "Arătarea faptului că valoarea obținută este un pătrat perfect: $$\\boxed{36 = 6^2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-015', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent rațional și număr mixt',
    statement: 'Calculați valoarea expresiei:\n$$(0{,}0016)^{\\frac{1}{4}} + \\left(1\\dfrac{1}{4}\\right)^{-1}$$',
    solution: '**Pasul 1.** Transformarea primului termen: $$(0{,}0016)^{\\frac{1}{4}} = \\left(\\frac{16}{10000}\\right)^{\\frac{1}{4}} = \\left(\\left(\\frac{2}{10}\\right)^4\\right)^{\\frac{1}{4}} = \\frac{2}{10} = \\frac{1}{5}$$**Pasul 2.** Transformarea celui de-al doilea termen: $$\\left(1\\dfrac{1}{4}\\right)^{-1} = \\left(\\frac{5}{4}\\right)^{-1} = \\frac{4}{5}$$**Pasul 3.** Determinarea valorii expresiei: $$\\frac{1}{5} + \\frac{4}{5} = \\boxed{1}$$',
    barem: [
      { descriere: "Transformarea primului termen: $$(0{,}0016)^{\\frac{1}{4}} = \\left(\\frac{16}{10000}\\right)^{\\frac{1}{4}} = \\left(\\left(\\frac{2}{10}\\right)^4\\right)^{\\frac{1}{4}} = \\frac{1}{5}$$", puncte_maxime: 2 },
      { descriere: "Transformarea celui de-al doilea termen: $$\\left(1\\dfrac{1}{4}\\right)^{-1} = \\left(\\frac{5}{4}\\right)^{-1} = \\frac{4}{5}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$\\frac{1}{5} + \\frac{4}{5} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },

        {
    id: 'ca-016', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Fracție la putere rațională',
    statement: 'Calculați valoarea expresiei:\n$$-\\frac{11}{4} + \\left(\\frac{81}{256}\\right)^{0{,}25}$$',
    solution: '**Pasul 1.** Transformarea exponentului zecimal în fracție și calcularea puterii: $$\\left(\\frac{81}{256}\\right)^{0{,}25} = \\left(\\frac{81}{256}\\right)^{1/4} = \\left(\\frac{3^4}{4^4}\\right)^{1/4} = \\frac{3}{4}$$ \n\n**Pasul 2.** Efectuarea adunării și determinarea valorii finale a expresiei: $$-\\frac{11}{4} + \\frac{3}{4} = -\\frac{8}{4} = \\boxed{-2}$$',
    barem: [
      { descriere: "Scrierea exponentului zecimal sub formă de fracție ordinară $$0{,}25 = \\frac{1}{4}$$ și a bazei ca putere $$\\frac{81}{256} = \\left(\\frac{3}{4}\\right)^4$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietăților puterilor și calcularea valorii puterii: $$\\left(\\frac{81}{256}\\right)^{0{,}25} = \\frac{3}{4}$$", puncte_maxime: 2 },
      { descriere: "Efectuarea adunării și determinarea valorii finale a expresiei: $$-\\frac{11}{4} + \\frac{3}{4} = \\boxed{-2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-017', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm compus și radical dintr-un logaritm',
    statement: 'Calculați valoarea expresiei:\n$$\\log_2\\!\\left(\\log_3 81\\right) + \\sqrt{\\log_5 625}$$',
    solution: '**Pasul 1.** Calcularea valorii logaritmului interior: $$\\log_3 81 = \\log_3 3^4 = 4$$\n\n**Pasul 2.** Calcularea valorii primului termen al sumei: $$\\log_2 4 = \\log_2 2^2 = 2$$\n\n**Pasul 3.** Calcularea valorii logaritmului de sub radical: $$\\log_5 625 = \\log_5 5^4 = 4$$\n\n**Pasul 4.** Calcularea valorii celui de-al doilea termen al sumei: $$\\sqrt{4} = 2$$\n\n**Pasul 5.** Determinarea valorii finale a expresiei: $$2 + 2 = \\boxed{4}$$',
    barem: [
      { descriere: "Calcularea valorii logaritmului interior: $$\\log_3 81 = 4$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii primului termen al sumei: $$\\log_2 4 = 2$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii logaritmului de sub radical: $$\\log_5 625 = 4$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al doilea termen al sumei: $$\\sqrt{4} = 2$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$2 + 2 = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-018', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-un număr negativ și putere',
    statement: 'Calculați valoarea expresiei:\n$$\\sqrt[3]{-0{,}125} + 16^{-0{,}25}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\sqrt[3]{-0{,}125} = \\sqrt[3]{-\\frac{1}{8}} = -\\frac{1}{2}$$ \n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$16^{-0{,}25} = 16^{-\\frac{1}{4}} = (2^4)^{-\\frac{1}{4}} = 2^{-1} = \\frac{1}{2}$$ \n\n**Pasul 3.** Determinarea valorii expresiei: $$-\\frac{1}{2} + \\frac{1}{2} = 0$$\n$$\\boxed{0}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\sqrt[3]{-0{,}125} = -\\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$16^{-0{,}25} = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-019', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Proprietățile logaritmului zecimal',
    statement: 'Calculați valoarea expresiei:\n$$\\lg 400 - 2\\lg 2$$',
    solution: '**Pasul 1.** Aplicarea proprietății logaritmului: $$2\\lg 2 = \\lg 2^2 = \\lg 4$$\n\n**Pasul 2.** Aplicarea proprietății logaritmului pentru diferență: $$\\lg 400 - \\lg 4 = \\lg\\frac{400}{4} = \\lg 100$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$\\lg 100 = \\boxed{2}$$',
    barem: [
      { descriere: "Aplicarea proprietății logaritmului: $$2\\lg 2 = \\lg 2^2 = \\lg 4$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietății logaritmului pentru diferență: $$\\lg 400 - \\lg 4 = \\lg\\frac{400}{4} = \\lg 100$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$\\lg 100 = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-020', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-un număr mixt',
    statement: 'Calculați valoarea expresiei:\n$$\\sqrt[3]{-4\\dfrac{17}{27}} + 36^{-0{,}5}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$-4\\frac{17}{27} = -\\frac{125}{27} = -\\frac{5^3}{3^3} \\Rightarrow \\sqrt[3]{-4\\frac{17}{27}} = -\\frac{5}{3}$$ \n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$36^{-0{,}5} = \\frac{1}{\\sqrt{36}} = \\frac{1}{6}$$ \n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$-\\frac{5}{3} + \\frac{1}{6} = -\\frac{10}{6} + \\frac{1}{6} = -\\frac{9}{6} = \\boxed{-\\frac{3}{2}}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\sqrt[3]{-4\\frac{17}{27}} = -\\frac{5}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$36^{-0{,}5} = \\frac{1}{6}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$-\\frac{5}{3} + \\frac{1}{6} = \\boxed{-\\frac{3}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
        {
    id: 'ca-021', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Suma logaritmilor unor expresii conjugate',
    statement: 'Calculați valoarea expresiei:\n$$\\log_3\\!\\left(5+\\sqrt{7}\\right) + \\log_3\\!\\left(5-\\sqrt{7}\\right) + \\log_3\\frac{1}{2}$$',
    solution: '**Pasul 1.** Aplicăm proprietatea logaritmilor $\\log_a x + \\log_a y = \\log_a (xy)$ pentru primii doi termeni și formula $(a-b)(a+b) = a^2-b^2$: $$\\log_3\\!\\left(5+\\sqrt{7}\\right) + \\log_3\\!\\left(5-\\sqrt{7}\\right) = \\log_3\\!\\left[(5+\\sqrt{7})(5-\\sqrt{7})\\right] = \\log_3(25-7) = \\log_3 18$$\n\n**Pasul 2.** Continuăm calculul folosind aceeași proprietate a logaritmilor și simplificăm pentru a determina valoarea finală a expresiei: $$\\log_3 18 + \\log_3\\frac{1}{2} = \\log_3\\left(18 \\cdot \\frac{1}{2}\\right) = \\log_3 9 = \\log_3 3^2 = 2$$\n$$\\boxed{2}$$',
    barem: [
      { descriere: "Aplicarea proprietății logaritmului sumei și a formulei diferenței de pătrate pentru primii doi termeni: $$\\log_3\\!\\left(5+\\sqrt{7}\\right) + \\log_3\\!\\left(5-\\sqrt{7}\\right) = \\log_3(25-7) = \\log_3 18$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\log_3 18 + \\log_3\\frac{1}{2} = \\log_3 9 = \\boxed{2}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-022', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm zecimal și radical de ordinul 5',
    statement: 'Calculați valoarea expresiei:\n$$100^{\\lg 2} + \\sqrt[5]{-243}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$100^{\\lg 2} = (10^2)^{\\lg 2} = 10^{2\\lg 2} = 10^{\\lg 4} = 4$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\sqrt[5]{-243} = \\sqrt[5]{(-3)^5} = -3$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$4 + (-3) = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$100^{\\lg 2} = (10^2)^{\\lg 2} = 10^{2\\lg 2} = 10^{\\lg 4} = 4$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\sqrt[5]{-243} = \\sqrt[5]{(-3)^5} = -3$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$4 + (-3) = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-023', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Fracție cu radicali și puteri negative',
    statement: 'Calculați valoarea expresiei:\n$$\\frac{\\sqrt[3]{49}}{7^{-1/3}}$$',
    solution: '**Pasul 1.** Transformarea numărătorului: $$\\sqrt[3]{49} = (7^2)^{1/3} = 7^{2/3}$$\n\n**Pasul 2.** Aplicarea proprietăților puterilor: $$\\frac{7^{2/3}}{7^{-1/3}} = 7^{\\frac{2}{3} - (-\\frac{1}{3})} = 7^{\\frac{2}{3} + \\frac{1}{3}}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$7^{\\frac{3}{3}} = 7^1 = \\boxed{7}$$',
    barem: [
      { descriere: "Scrierea numărătorului sub formă de putere cu baza 7: $$\\sqrt[3]{49} = 7^{2/3}$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietăților împărțirii puterilor cu aceeași bază: $$\\frac{7^{2/3}}{7^{-1/3}} = 7^{\\frac{2}{3} - (-\\frac{1}{3})} = 7^{\\frac{2}{3} + \\frac{1}{3}}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$7^{\\frac{3}{3}} = 7^1 = \\boxed{7}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-024', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza 0,5 și număr zecimal',
    statement: 'Calculați valoarea expresiei:\n$$\\log_{0{,}5}\\sqrt[4]{8} + 0{,}75$$',
    solution: '**Pasul 1.** Transformarea radicalului în putere: $$\\sqrt[4]{8} = (2^3)^{1/4} = 2^{3/4}$$ \n\n**Pasul 2.** Calcularea logaritmului: $0{,}5 = 2^{-1}$, deci $$\\log_{2^{-1}}\\!\\left(2^{3/4}\\right) = \\frac{3/4}{-1} = -\\frac{3}{4}$$ \n\n**Pasul 3.** Determinarea valorii expresiei: $$-\\frac{3}{4} + 0{,}75 = -\\frac{3}{4} + \\frac{3}{4} = \\boxed{0}$$',
    barem: [
      { descriere: "Transformarea radicalului în putere cu baza 2: $$\\sqrt[4]{8} = (2^3)^{1/4} = 2^{3/4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii logaritmului prin aducerea la aceeași bază: $$0{,}5 = 2^{-1}$$, de unde $$\\log_{2^{-1}}\\left(2^{3/4}\\right) = -\\frac{3}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$-\\frac{3}{4} + 0{,}75 = -\\frac{3}{4} + \\frac{3}{4} = \\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-025', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Putere cu exponent diferență de logaritmi',
    statement: 'Calculați valoarea expresiei:\n$$49^{\\log_7 10 - \\log_{49} 25}$$',
    solution: '**Pasul 1.** Transformarea logaritmului în baza 7:\n$$\\log_{49} 25 = \\log_{7^2} 5^2 = \\frac{2\\log_7 5}{2} = \\log_7 5$$\n\n**Pasul 2.** Substituirea în expresie și simplificarea exponentului:\n$$49^{\\log_7 10 - \\log_{49} 25} = 49^{\\log_7 10 - \\log_7 5} = 49^{\\log_7 \\left(\\frac{10}{5}\\right)} = 49^{\\log_7 2}$$\n\n**Pasul 3.** Calcularea valorii finale a expresiei:\n$$49^{\\log_7 2} = (7^2)^{\\log_7 2} = 7^{2\\log_7 2} = 7^{\\log_7 2^2} = 7^{\\log_7 4} = \\boxed{4}$$',
    barem: [
      { descriere: "Obținerea egalității: $$\\log_{49} 25 = \\log_7 5$$", puncte_maxime: 2 },
      { descriere: "Simplificarea exponentului: $$\\log_7 10 - \\log_7 5 = \\log_7 2$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii finale a expresiei: $$49^{\\log_7 2} = (7^2)^{\\log_7 2} = 7^{\\log_7 4} = \\boxed{4}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-026', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Combinație de logaritmi zecimali și în baza 0,1',
    statement: 'Calculați valoarea expresiei:\n$$\\lg 250 - \\log_{0{,}1} 4 + \\lg 10^{-1}$$',
    solution: '**Pasul 1.** Transformarea termenului $\\log_{0{,}1} 4$:$$\\log_{0{,}1} 4 = \\log_{10^{-1}} 4 = -\\lg 4$$**Pasul 2.** Calcularea valorii termenului $\\lg 10^{-1}$:$$\\lg 10^{-1} = -1$$**Pasul 3.** Substituirea valorilor și determinarea valorii expresiei:$$\\lg 250 - (-\\lg 4) + (-1) = \\lg 250 + \\lg 4 - 1 = \\lg (250 \\cdot 4) - 1 = \\lg 1000 - 1 = 3 - 1 = \\boxed{2}$$',
    barem: [
      { descriere: "Obținerea egalității: $$\\log_{0{,}1} 4 = -\\lg 4$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii termenului: $$\\lg 10^{-1} = -1$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$\\lg 250 - (-\\lg 4) + (-1) = \\lg 1000 - 1 = 3 - 1 = \\boxed{2}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-027', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza 2 dintr-un radical de radical',
    statement: 'Calculați valoarea expresiei:\n$$0{,}25 + \\log_2\\!\\left(\\sqrt{2\\sqrt{2}}\\right)$$',
    solution: '**Pasul 1.** Simplificarea argumentului logaritmului: $$\\sqrt{2\\sqrt{2}} = \\sqrt{2 \\cdot 2^{1/2}} = \\sqrt{2^{3/2}} = (2^{3/2})^{1/2} = 2^{3/4}$$ \n\n**Pasul 2.** Calcularea valorii logaritmului: $$\\log_2 2^{3/4} = \\frac{3}{4}$$ \n\n**Pasul 3.** Determinarea valorii expresiei, egală cu $1$: $$0{,}25 + \\frac{3}{4} = \\frac{1}{4} + \\frac{3}{4} = \\boxed{1}$$',
    barem: [
      { descriere: "Simplificarea argumentului logaritmului: $$\\sqrt{2\\sqrt{2}} = \\sqrt{2 \\cdot 2^{1/2}} = \\sqrt{2^{3/2}} = (2^{3/2})^{1/2} = 2^{3/4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii logaritmului: $$\\log_2 2^{3/4} = \\frac{3}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$0{,}25 + \\frac{3}{4} = \\frac{1}{4} + \\frac{3}{4} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-028', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Produs cu putere rațională și putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$0{,}04^{\\frac{1}{2}} \\cdot \\left(\\frac{\\sqrt{5}}{10}\\right)^{-2}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei: $$0{,}04^{\\frac{1}{2}} = \\sqrt{0{,}04} = 0{,}2 = \\frac{1}{5}$$ \n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei: $$\\left(\\frac{\\sqrt{5}}{10}\\right)^{-2} = \\left(\\frac{10}{\\sqrt{5}}\\right)^2 = \\frac{100}{5} = 20$$ \n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$\\frac{1}{5} \\cdot 20 = \\boxed{4}$$',
    barem: [
      { descriere: "Calcularea primei părți a expresiei: $$0{,}04^{\\frac{1}{2}} = \\sqrt{0{,}04} = 0{,}2 = \\frac{1}{5}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celei de-a doua părți a expresiei: $$\\left(\\frac{\\sqrt{5}}{10}\\right)^{-2} = \\left(\\frac{10}{\\sqrt{5}}\\right)^2 = \\frac{100}{5} = 20$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\frac{1}{5} \\cdot 20 = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-029', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritmi zecimali și în baza 0,1',
    statement: 'Calculați valoarea expresiei:\n$$2\\lg\\sqrt{5} + \\log_{0{,}1} 50$$',
    solution: '**Pasul 1.** Calcularea primului termen:$$2\\lg\\sqrt{5} = 2 \\cdot \\frac{1}{2}\\lg 5 = \\lg 5$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:$$\\log_{0{,}1} 50 = \\log_{10^{-1}} 50 = -\\lg 50$$\n\n**Pasul 3.** Determinarea valorii expresiei:$$\\lg 5 - \\lg 50 = \\lg\\frac{5}{50} = \\lg\\frac{1}{10} = \\boxed{-1}$$',
    barem: [
      { descriere: "Calcularea primului termen: $$2\\lg\\sqrt{5} = 2 \\cdot \\frac{1}{2}\\lg 5 = \\lg 5$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen: $$\\log_{0{,}1} 50 = \\log_{10^{-1}} 50 = -\\lg 50$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$\\lg 5 - \\lg 50 = \\lg\\frac{5}{50} = \\lg\\frac{1}{10} = \\boxed{-1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-030', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm și putere rațională',
    statement: 'Calculați valoarea expresiei:\n$$49^{\\frac{1}{\\log_5 7}} - 81^{\\frac{1}{4}}$$',
    solution: '**Pasul 1.** Aplicarea proprietății de schimbare a bazei pentru logaritm: $$\\frac{1}{\\log_5 7} = \\log_7 5$$\n\n**Pasul 2.** Calcularea valorii primului termen al expresiei: $$49^{\\log_7 5} = (7^2)^{\\log_7 5} = 7^{2\\log_7 5} = \\left(7^{\\log_7 5}\\right)^2 = 5^2 = 25$$\n\n**Pasul 3.** Calcularea valorii celui de-al doilea termen al expresiei: $$81^{\\frac{1}{4}} = (3^4)^{\\frac{1}{4}} = 3$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei: $$25 - 3 = \\boxed{22}$$',
    barem: [
      { descriere: "Aplicarea proprietății de schimbare a bazei logaritmului: $$\\frac{1}{\\log_5 7} = \\log_7 5$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii primului termen al expresiei: $$49^{\\log_7 5} = (7^2)^{\\log_7 5} = 25$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen al expresiei: $$81^{\\frac{1}{4}} = 3$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$25 - 3 = \\boxed{22}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },

    {
    id: 'ca-031', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Sumă de logaritmi cu baze complementare (½ și 4)',
    statement: 'Calculați valoarea expresiei:\n$$\\log_{\\frac{1}{2}} 6 + \\log_4 144$$',
    solution: '**Pasul 1.** Transformarea primului termen: $\\log_{\\frac{1}{2}} 6 = -\\log_2 6 = -2\\log_4 6$\n\n**Pasul 2.** Transformarea celui de-al doilea termen: $\\log_4 144 = \\log_4(4 \\cdot 36) = 1 + \\log_4 6^2 = 1 + 2\\log_4 6$\n\n**Pasul 3.** Determinarea valorii expresiei, egală cu $\\boxed{1}$',
    barem: [
      { descriere: "Transformarea primului termen: $$\\log_{\\frac{1}{2}} 6 = -\\log_2 6 = -2\\log_4 6$$", puncte_maxime: 2 },
      { descriere: "Transformarea celui de-al doilea termen: $$\\log_4 144 = \\log_4(4 \\cdot 36) = 1 + \\log_4 6^2 = 1 + 2\\log_4 6$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-032', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Puteri cu exponenți zecimali și negativi',
    statement: 'Calculați valoarea expresiei:\n$$8^{\\frac{2}{3}} + \\left(\\frac{1}{32}\\right)^{-0{,}2} - 0{,}5^{-1}$$',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$8^{\\frac{2}{3}} = (2^3)^{\\frac{2}{3}} = 2^2 = 4$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$\\left(\\frac{1}{32}\\right)^{-0{,}2} = 32^{0{,}2} = (2^5)^{\\frac{1}{5}} = 2$$\n\n**Pasul 3.** Calcularea celui de-al treilea termen:\n$$0{,}5^{-1} = \\frac{1}{0{,}5} = 2$$\n\n**Pasul 4.** Determinarea valorii expresiei:\n$$4 + 2 - 2 = 4$$\n$$\\boxed{4}$$',
    barem: [
      { descriere: "Calcularea primului termen: $$8^{\\frac{2}{3}} = (2^3)^{\\frac{2}{3}} = 2^2 = 4$$", puncte_maxime: 1 },
      { descriere: "Calcularea celui de-al doilea termen: $$\\left(\\frac{1}{32}\\right)^{-0{,}2} = 32^{0{,}2} = (2^5)^{\\frac{1}{5}} = 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al treilea termen: $$0{,}5^{-1} = \\frac{1}{0{,}5} = 2$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$4 + 2 - 2 = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-033', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritmi cu baze sub formă de radical și rezultate negative',
    statement: 'Calculați valoarea expresiei:\n$$\\log_3 \\frac{1}{27} + \\log_{\\sqrt{2}} \\frac{1}{8}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\log_3 \\frac{1}{27} = \\log_3 3^{-3} = -3$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\log_{\\sqrt{2}} \\frac{1}{8} = \\log_{2^{1/2}} 2^{-3} = \\frac{-3}{\\frac{1}{2}} = -6$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$-3 + (-6) = \\boxed{-9}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\log_3 \\frac{1}{27} = -3$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\log_{\\sqrt{2}} \\frac{1}{8} = -6$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$-3 + (-6) = \\boxed{-9}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-034', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 din 0,008 și fracție la putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$0{,}008^{\\frac{1}{3}} + \\left(\\frac{25}{16}\\right)^{-0{,}5}$$',
    solution: '**Pasul 1.** Calcularea valorii primei puteri:\n$$0{,}008^{\\frac{1}{3}} = \\left(\\frac{8}{1000}\\right)^{\\frac{1}{3}} = \\left(\\left(\\frac{2}{10}\\right)^3\\right)^{\\frac{1}{3}} = \\frac{2}{10} = \\frac{1}{5}$$\n\n**Pasul 2.** Calcularea valorii celei de-a doua puteri:\n$$\\left(\\frac{25}{16}\\right)^{-0{,}5} = \\left(\\frac{25}{16}\\right)^{-\\frac{1}{2}} = \\left(\\frac{16}{25}\\right)^{\\frac{1}{2}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$$\n\n**Pasul 3.** Determinarea valorii expresiei, egală cu $1$:\n$$\\frac{1}{5} + \\frac{4}{5} = \\frac{5}{5} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii primei puteri: $$0{,}008^{\\frac{1}{3}} = \\frac{1}{5}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celei de-a doua puteri: $$\\left(\\frac{25}{16}\\right)^{-0{,}5} = \\frac{4}{5}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-035', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-o fracție negativă',
    statement: 'Calculați valoarea expresiei:\n$$\\sqrt[3]{-\\dfrac{0{,}008}{0{,}027}} - 3^{-1}$$',
    solution: '**Pasul 1.** Simplificarea primei părți a expresiei: $$\\sqrt[3]{-\\dfrac{0{,}008}{0{,}027}} = \\sqrt[3]{-\\dfrac{8}{27}} = -\\dfrac{2}{3}$$**Pasul 2.** Calcularea valorii celei de-a doua părți a expresiei: $$3^{-1} = \\dfrac{1}{3}$$**Pasul 3.** Determinarea valorii finale a expresiei: $$-\\dfrac{2}{3} - \\dfrac{1}{3} = \\boxed{-1}$$',
    barem: [
      { descriere: "Calcularea valorii radicalului: $$\\sqrt[3]{-\\dfrac{0{,}008}{0{,}027}} = -\\dfrac{2}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea puterii: $$3^{-1} = \\dfrac{1}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei, egală cu $$\\boxed{-1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-036', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Combinație de logaritmi cu trei baze diferite',
    statement: 'Calculați valoarea expresiei:\n$$\\log_{0{,}25} 16 + \\log_3 36 - \\log_{\\sqrt{3}} 2$$',
    solution: '**Pasul 1.** Calcularea primei expresii logaritmice: $$\\log_{0{,}25} 16 = \\log_{2^{-2}} 2^4 = \\frac{4}{-2} = -2$$\n\n**Pasul 2.** Calcularea celei de-a doua expresii logaritmice: $$\\log_3 36 = \\log_3(4 \\cdot 9) = 2\\log_3 2 + 2$$\n\n**Pasul 3.** Calcularea celei de-a treia expresii logaritmice: $$\\log_{\\sqrt{3}} 2 = \\log_{3^{1/2}} 2 = 2\\log_3 2$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei: $$-2 + 2\\log_3 2 + 2 - 2\\log_3 2 = \\boxed{0}$$',
    barem: [
      { descriere: "Calcularea primei expresii logaritmice: $$\\log_{0{,}25} 16 = \\log_{2^{-2}} 2^4 = -2$$", puncte_maxime: 2 },
      { descriere: "Simplificarea celei de-a doua expresii logaritmice: $$\\log_3 36 = \\log_3(4 \\cdot 9) = 2\\log_3 2 + 2$$", puncte_maxime: 1 },
      { descriere: "Simplificarea celei de-a treia expresii logaritmice: $$\\log_{\\sqrt{3}} 2 = \\log_{3^{1/2}} 2 = 2\\log_3 2$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$-2 + 2\\log_3 2 + 2 - 2\\log_3 2 = \\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-037', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere negativă și fracție cu simplificare',
    statement: 'Calculați valoarea expresiei:\n$$\\left(\\frac{1}{27}\\right)^{-\\frac{1}{3}} + 25\\left(\\frac{5}{2}\\right)^{-2} - 16^{0{,}25}$$',
    solution: '**Pasul 1.** Calcularea valorii primei componente a expresiei:$${\\left(\\frac{1}{27}\\right)}^{-\\frac{1}{3}} = 27^{\\frac{1}{3}} = 3$$**Pasul 2.** Calcularea valorii celei de-a doua componente a expresiei:$$25{\\left(\\frac{5}{2}\\right)}^{-2} = 25 \\cdot \\frac{4}{25} = 4$$**Pasul 3.** Calcularea valorii celei de-a treia componente a expresiei:$$16^{0{,}25} = (2^4)^{\\frac{1}{4}} = 2$$**Pasul 4.** Determinarea valorii finale a expresiei:$$3 + 4 - 2 = \\boxed{5}$$',
    barem: [
      { descriere: "Calcularea valorii primei componente a expresiei: $$\\left(\\frac{1}{27}\\right)^{-\\frac{1}{3}} = 3$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celei de-a doua componente a expresiei: $$25\\left(\\frac{5}{2}\\right)^{-2} = 4$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celei de-a treia componente a expresiei: $$16^{0{,}25} = 2$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$3 + 4 - 2 = \\boxed{5}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-038', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent 0,2 dintr-un număr mic',
    statement: 'Calculați valoarea expresiei:\n$$0{,}00032^{0{,}2} + \\left(\\frac{25}{16}\\right)^{-\\frac{1}{2}} + 17^0$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$0{,}00032^{0{,}2} = \\left(\\frac{32}{100000}\\right)^{0{,}2} = \\left(\\left(\\frac{2}{10}\\right)^5\\right)^{0{,}2} = \\frac{2}{10} = \\frac{1}{5}$$  **Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{25}{16}\\right)^{-\\frac{1}{2}} = \\left(\\frac{16}{25}\\right)^{\\frac{1}{2}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}$$  **Pasul 3.** Calcularea valorii celui de-al treilea termen: $$17^0 = 1$$  **Pasul 4.** Determinarea valorii finale a expresiei: $$\\frac{1}{5} + \\frac{4}{5} + 1 = 1 + 1 = \\boxed{2}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$0{,}00032^{0{,}2} = \\left(\\frac{32}{100000}\\right)^{0{,}2} = \\left(\\left(\\frac{2}{10}\\right)^5\\right)^{0{,}2} = \\frac{1}{5}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{25}{16}\\right)^{-\\frac{1}{2}} = \\left(\\frac{16}{25}\\right)^{\\frac{1}{2}} = \\frac{4}{5}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii $$17^0 = 1$$ și determinarea valorii finale a expresiei, egală cu $$\\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-039', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Sumă de logaritmi cu rezultat fracționar',
    statement: 'Calculați valoarea expresiei:\n$$\\log_{25} 125 + \\log_2(2\\sqrt{2})$$',
    solution: '**Pasul 1.** Calcularea primei componente a sumei: $$\\log_{25} 125 = \\log_{5^2} 5^3 = \\frac{3}{2}$$\n\n**Pasul 2.** Calcularea celei de-a doua componente a sumei: $$\\log_2(2\\sqrt{2}) = \\log_2(2^1 \\cdot 2^{1/2}) = \\log_2(2^{3/2}) = \\frac{3}{2}$$\n\n**Pasul 3.** Determinarea valorii expresiei, egală cu $3$: $$\\frac{3}{2} + \\frac{3}{2} = 3$$\n$$\\boxed{3}$$',
    barem: [
      { descriere: "Calcularea primei componente a sumei: $$\\log_{25} 125 = \\log_{5^2} 5^3 = \\frac{3}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celei de-a doua componente a sumei: $$\\log_2(2\\sqrt{2}) = \\log_2(2^1 \\cdot 2^{1/2}) = \\log_2(2^{3/2}) = \\frac{3}{2}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-040', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de radical și puteri simple',
    statement: 'Calculați valoarea expresiei:\n$$\\sqrt{\\sqrt{16}} + \\sqrt{0{,}25} + 2^{-1}$$',
    solution: '**Pasul 1.** Calcularea primului termen: $$\\sqrt{\\sqrt{16}} = \\sqrt{4} = 2$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen: $$\\sqrt{0{,}25} = \\sqrt{\\frac{1}{4}} = \\frac{1}{2}$$\n\n**Pasul 3.** Calcularea celui de-al treilea termen: $$2^{-1} = \\frac{1}{2}$$\n\n**Pasul 4.** Calcularea sumei și determinarea valorii finale a expresiei: $$2 + \\frac{1}{2} + \\frac{1}{2} = \\boxed{3}$$',
    barem: [
      { descriere: "Calcularea primului termen: $$\\sqrt{\\sqrt{16}} = \\sqrt{4} = 2$$", puncte_maxime: 1 },
      { descriere: "Calcularea celui de-al doilea termen: $$\\sqrt{0{,}25} = \\sqrt{\\frac{1}{4}} = \\frac{1}{2}$$", puncte_maxime: 1 },
      { descriere: "Calcularea celui de-al treilea termen: $$2^{-1} = \\frac{1}{2}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$2 + \\frac{1}{2} + \\frac{1}{2} = \\boxed{3}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },

    {
    id: 'ca-041', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 din fracție și putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$\\sqrt[3]{\\dfrac{8}{27}} + 0{,}5\\left(\\dfrac{3}{2}\\right)^{-1}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei:\n$$\\sqrt[3]{\\frac{8}{27}} = \\sqrt[3]{\\frac{2^3}{3^3}} = \\frac{2}{3}$$\n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei:\n$$0{,}5\\left(\\frac{3}{2}\\right)^{-1} = \\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei:\n$$\\frac{2}{3} + \\frac{1}{3} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii radicalului: $$\\sqrt[3]{\\frac{8}{27}} = \\frac{2}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen al expresiei: $$0{,}5\\left(\\frac{3}{2}\\right)^{-1} = \\frac{1}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\frac{2}{3} + \\frac{1}{3} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-042', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm reciproc și sumă de logaritmi cu baze diferite',
    statement: 'Calculați valoarea expresiei:\n$$\\frac{1}{\\log_3 6} + \\log_6 12 - \\log_3 1$$',
    solution: '**Pasul 1.** Calcularea valorii termenului $\\log_3 1$:$$\\log_3 1 = 0$$\n\n**Pasul 2.** Aplicarea proprietății de schimbare a bazei pentru primul termen:$$\\frac{1}{\\log_3 6} = \\log_6 3$$\n\n**Pasul 3.** Combinarea termenilor rămași folosind proprietatea sumei logaritmilor:$$\\log_6 3 + \\log_6 12 = \\log_6(3 \\cdot 12) = \\log_6 36$$\n\n**Pasul 4.** Simplificarea expresiei și determinarea valorii finale:$$\\log_6 36 = \\log_6 6^2 = \\boxed{2}$$',
    barem: [
      { descriere: "Obținerea valorii $$\\log_3 1 = 0$$", puncte_maxime: 1 },
      { descriere: "Aplicarea formulei de schimbare a bazei: $$\\frac{1}{\\log_3 6} = \\log_6 3$$", puncte_maxime: 1 },
      { descriere: "Calcularea sumei logaritmilor: $$\\log_6 3 + \\log_6 12 = \\log_6 36$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\log_6 36 = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-043', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Fracție la putere rațională, putere zero și radical la putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$\\left(\\frac{16}{81}\\right)^{0{,}25} - 4^0 + \\sqrt{3}^{-2}$$',
    solution: '**Pasul 1.** Calcularea valorii termenului $\\left(\\frac{16}{81}\\right)^{0{,}25}$: $$\\left(\\frac{16}{81}\\right)^{1/4} = \\frac{2}{3}$$\n\n**Pasul 2.** Calcularea valorii termenului $4^0$: $$4^0 = 1$$\n\n**Pasul 3.** Calcularea valorii termenului $\\sqrt{3}^{-2}$: $$\\sqrt{3}^{-2} = (3^{1/2})^{-2} = 3^{-1} = \\frac{1}{3}$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei: $$\\frac{2}{3} - 1 + \\frac{1}{3} = 1 - 1 = \\boxed{0}$$',
    barem: [
      { descriere: "Calcularea valorii termenului $\\left(\\frac{16}{81}\\right)^{0{,}25}$: $$\\left(\\frac{16}{81}\\right)^{1/4} = \\frac{2}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii termenului $4^0$: $$4^0 = 1$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii termenului $\\sqrt{3}^{-2}$: $$\\sqrt{3}^{-2} = (3^{1/2})^{-2} = 3^{-1} = \\frac{1}{3}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\frac{2}{3} - 1 + \\frac{1}{3} = 1 - 1 = \\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-044', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm negativ și logaritm cu bază radical',
    statement: 'Calculați valoarea expresiei:\n$$\\log_4 \\frac{1}{64} + 0{,}25\\log_{\\sqrt{9}} 81$$',
    solution: '**Pasul 1.** Calcularea primei logaritm: $$\\log_4 \\frac{1}{64} = \\log_4 4^{-3} = -3$$\n\n**Pasul 2.** Calcularea celei de-a doua logaritm și a produsului: $$\\log_{\\sqrt{9}} 81 = \\log_3 81 = \\log_3 3^4 = 4$$ $$0{,}25 \\cdot 4 = 1$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$-3 + 1 = \\boxed{-2}$$',
    barem: [
      { descriere: "Calcularea valorii primului logaritm: $$\\log_4 \\frac{1}{64} = -3$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea logaritm și a produsului: $$\\log_{\\sqrt{9}} 81 = 4$$ și $$0{,}25 \\cdot 4 = 1$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$-3 + 1 = \\boxed{-2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-045', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical de ordinul 5 dintr-un produs cu puteri',
    statement: 'Calculați valoarea expresiei:\n$$\\sqrt[5]{27^{\\frac{2}{3}}\\left(\\frac{9}{32}\\right)^{-1}}$$',
    solution: '**Pasul 1.** Calcularea valorii primei părți a expresiei: $$27^{2/3} = (3^3)^{2/3} = 3^2 = 9$$\n\n**Pasul 2.** Calcularea valorii celei de-a doua părți a expresiei: $$\\left(\\frac{9}{32}\\right)^{-1} = \\frac{32}{9}$$\n\n**Pasul 3.** Efectuarea înmulțirii sub radical și simplificarea: $$9 \\cdot \\frac{32}{9} = 32 = 2^5$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei: $$\\sqrt[5]{2^5} = \\boxed{2}$$',
    barem: [
      { descriere: "Calcularea valorii primei părți a expresiei: $$27^{2/3} = (3^3)^{2/3} = 3^2 = 9$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celei de-a doua părți a expresiei: $$\\left(\\frac{9}{32}\\right)^{-1} = \\frac{32}{9}$$", puncte_maxime: 1 },
      { descriere: "Efectuarea înmulțirii sub radical și simplificarea: $$9 \\cdot \\frac{32}{9} = 32 = 2^5$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\sqrt[5]{2^5} = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-046', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-un produs cu putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$\\sqrt[3]{-243\\left(\\frac{3}{\\sqrt{8}}\\right)^{-2}}$$',
    solution: '**Pasul 1.** Calcularea valorii termenului cu putere negativă: $$\\left(\\frac{3}{\\sqrt{8}}\\right)^{-2} = \\left(\\frac{\\sqrt{8}}{3}\\right)^2 = \\frac{8}{9}$$ \n\n**Pasul 2.** Efectuarea înmulțirii: $$-243 \\cdot \\frac{8}{9} = -27 \\cdot 8 = -216$$ \n\n**Pasul 3.** Determinarea valorii expresiei: $$\\sqrt[3]{-216} = \\sqrt[3]{(-6)^3} = \\boxed{-6}$$',
    barem: [
      { descriere: "Calcularea valorii puterii cu exponent negativ: $$\\left(\\frac{3}{\\sqrt{8}}\\right)^{-2} = \\frac{8}{9}$$", puncte_maxime: 2 },
      { descriere: "Efectuarea înmulțirii: $$-243 \\cdot \\frac{8}{9} = -216$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$\\sqrt[3]{-216} = \\boxed{-6}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-047', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produs cu putere negativă și putere rațională',
    statement: 'Calculați valoarea expresiei:\n$$\\left(\\frac{13}{2}\\right)^{-1} \\cdot 169^{0{,}5} + 9^{1{,}5}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen al sumei:\n$$\\left(\\frac{13}{2}\\right)^{-1} \\cdot 169^{0{,}5} = \\frac{2}{13} \\cdot \\sqrt{169} = \\frac{2}{13} \\cdot 13 = 2$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen al sumei:\n$$9^{1{,}5} = 9^{3/2} = (\\sqrt{9})^3 = 3^3 = 27$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei:\n$$2 + 27 = \\boxed{29}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen al sumei: $$\\left(\\frac{13}{2}\\right)^{-1} \\cdot 169^{0{,}5} = \\frac{2}{13} \\cdot 13 = 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen al sumei: $$9^{1{,}5} = 9^{3/2} = (\\sqrt{9})^3 = 27$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$2 + 27 = \\boxed{29}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-048', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere a lui 10 cu exponent logaritmic negativ',
    statement: 'Calculați valoarea expresiei:\n$$10^{-\\lg 3} + \\log_{27} 9 - \\lg 100$$',
    solution: '**Pasul 1.** Calcularea primului termen: $$10^{-\\lg 3} = 10^{\\lg 3^{-1}} = 3^{-1} = \\frac{1}{3}$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen: $$\\log_{27} 9 = \\log_{3^3} 3^2 = \\frac{2}{3}$$\n\n**Pasul 3.** Calcularea celui de-al treilea termen: $$\\lg 100 = 2$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei: $$\\frac{1}{3} + \\frac{2}{3} - 2 = 1 - 2 = \\boxed{-1}$$',
    barem: [
      { descriere: "Calcularea primului termen: $$10^{-\\lg 3} = 10^{\\lg 3^{-1}} = 3^{-1} = \\frac{1}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen: $$\\log_{27} 9 = \\log_{3^3} 3^2 = \\frac{2}{3}$$", puncte_maxime: 1 },
      { descriere: "Calcularea celui de-al treilea termen: $$\\lg 100 = 2$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\frac{1}{3} + \\frac{2}{3} - 2 = 1 - 2 = \\boxed{-1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-049', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Combinație de patru logaritmi cu baze diferite',
    statement: 'Calculați valoarea expresiei:\n$$\\log_4 32 - \\log_9 27 + \\log_3 6 - \\log_3 2$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\log_4 32 = \\log_{2^2} 2^5 = \\frac{5}{2}$$ \n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\log_9 27 = \\log_{3^2} 3^3 = \\frac{3}{2}$$ \n\n**Pasul 3.** Simplificarea și calcularea valorii diferenței de logaritmi: $$\\log_3 6 - \\log_3 2 = \\log_3 \\frac{6}{2} = \\log_3 3 = 1$$ \n\n**Pasul 4.** Determinarea valorii finale a expresiei: $$\\frac{5}{2} - \\frac{3}{2} + 1 = 1 + 1 = \\boxed{2}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\log_4 32 = \\log_{2^2} 2^5 = \\frac{5}{2}$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\log_9 27 = \\log_{3^2} 3^3 = \\frac{3}{2}$$", puncte_maxime: 1 },
      { descriere: "Simplificarea și calcularea valorii diferenței de logaritmi: $$\\log_3 6 - \\log_3 2 = \\log_3 \\frac{6}{2} = \\log_3 3 = 1$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\frac{5}{2} - \\frac{3}{2} + 1 = 1 + 1 = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-050', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Sumă de logaritmi în baza 6 cu coeficienți',
    statement: 'Calculați valoarea expresiei:\n$$2\\log_6 2 + 0{,}5\\log_6 81$$',
    solution: '**Pasul 1.** Aplicarea proprietății logaritmului pentru primul termen: $$2\\log_6 2 = \\log_6 2^2 = \\log_6 4$$\n\n**Pasul 2.** Aplicarea proprietății logaritmului pentru al doilea termen: $$0{,}5\\log_6 81 = \\log_6 81^{1/2} = \\log_6 \\sqrt{81} = \\log_6 9$$\n\n**Pasul 3.** Calcularea sumei logaritmilor și determinarea valorii finale a expresiei: $$\\log_6 4 + \\log_6 9 = \\log_6 (4 \\cdot 9) = \\log_6 36 = \\log_6 6^2 = \\boxed{2}$$',
    barem: [
      { descriere: "Aplicarea proprietății logaritmului pentru primul termen: $$2\\log_6 2 = \\log_6 4$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietății logaritmului pentru al doilea termen: $$0{,}5\\log_6 81 = \\log_6 9$$", puncte_maxime: 2 },
      { descriere: "Calcularea sumei logaritmilor și obținerea rezultatului final: $$\\log_6 4 + \\log_6 9 = \\log_6 36 = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-051', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical dintr-un logaritm negativ și putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{-\\log_{\\frac{1}{2}} 16 - 8^{-\\frac{2}{3}}}$$',
    solution: '**Pasul 1.** Calcularea valorii logaritmului: $$\\log_{\\frac{1}{2}} 16 = \\log_{2^{-1}} 2^4 = \\frac{4}{-1} = -4$$\n\n**Pasul 2.** Determinarea valorii termenului $-\\log_{\\frac{1}{2}} 16$: $$-\\log_{\\frac{1}{2}} 16 = 4$$\n\n**Pasul 3.** Calcularea valorii termenului exponențial: $$8^{-\\frac{2}{3}} = (2^3)^{-\\frac{2}{3}} = 2^{-2} = \\frac{1}{4}$$\n\n**Pasul 4.** Determinarea valorii expresiei $E$: $$E = \\sqrt{4 - \\frac{1}{4}} = \\sqrt{\\frac{15}{4}} = \\boxed{\\dfrac{\\sqrt{15}}{2}}$$',
    barem: [
      { descriere: "Calcularea valorii logaritmului: $$\\log_{\\frac{1}{2}} 16 = -4$$ (sau obținerea $$-\\log_{\\frac{1}{2}} 16 = 4$$)", puncte_maxime: 2 },
      { descriere: "Calcularea valorii termenului exponențial: $$8^{-\\frac{2}{3}} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt{4 - \\frac{1}{4}} = \\boxed{\\frac{\\sqrt{15}}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-052', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Fracție de logaritmi zecimali și putere cu exponent irațional',
    statement: 'Calculați valoarea expresiei:\n$$E = \\frac{2\\lg 2 + \\lg 3}{\\lg 48 - \\lg 4} + \\left(2^{\\sqrt{3}}\\right)^{\\sqrt{3}}$$',
    solution: '**Pasul 1.** Simplificarea numitorului fracției: $$\\lg 48 - \\lg 4 = \\lg \\frac{48}{4} = \\lg 12$$\n\n**Pasul 2.** Simplificarea numărătorului fracției: $$2\\lg 2 + \\lg 3 = \\lg 4 + \\lg 3 = \\lg 12$$\n\n**Pasul 3.** Calcularea valorii fracției: $$\\frac{\\lg 12}{\\lg 12} = 1$$\n\n**Pasul 4.** Calcularea valorii termenului exponențial: $$\\left(2^{\\sqrt{3}}\\right)^{\\sqrt{3}} = 2^{\\sqrt{3}\\cdot\\sqrt{3}} = 2^3 = 8$$\n\n**Pasul 5.** Determinarea valorii finale a expresiei: $$E = 1 + 8 = \\boxed{9}$$',
    barem: [
      { descriere: "Simplificarea numitorului fracției: $$\\lg 48 - \\lg 4 = \\lg 12$$", puncte_maxime: 1 },
      { descriere: "Simplificarea numărătorului fracției: $$2\\lg 2 + \\lg 3 = \\lg 12$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii fracției: $$\\frac{\\lg 12}{\\lg 12} = 1$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii termenului exponențial: $$\\left(2^{\\sqrt{3}}\\right)^{\\sqrt{3}} = 8$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 1 + 8 = \\boxed{9}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-053', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 cu identitate trigonometrică',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{\\sin^2 43^\\circ + \\cos^2 43^\\circ - (27)^{\\frac{2}{3}}}$$',
    solution: '**Pasul 1.** Calcularea valorii expresiei trigonometrice: $$\\sin^2 43^\\circ + \\cos^2 43^\\circ = 1$$\n\n**Pasul 2.** Calcularea valorii termenului exponențial: $$27^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 3^2 = 9$$\n\n**Pasul 3.** Substituirea valorilor și determinarea rezultatului final: $$E = \\sqrt[3]{1 - 9} = \\sqrt[3]{-8} = \\boxed{-2}$$',
    barem: [
      { descriere: "Obținerea relației: $$\\sin^2 43^\\circ + \\cos^2 43^\\circ = 1$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii termenului exponențial: $$27^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 3^2 = 9$$", puncte_maxime: 2 },
      { descriere: "Substituirea valorilor obținute și determinarea valorii expresiei: $$E = \\sqrt[3]{1 - 9} = \\sqrt[3]{-8} = \\boxed{-2}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-054', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Suma a doi logaritmi cu baze reciproce',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_2 36 + \\log_{\\frac{1}{2}} 9$$',
    solution: '**Pasul 1.** Transformarea logaritmului în baza 2: $$\\log_{\\frac{1}{2}} 9 = \\log_{2^{-1}} 9 = -\\log_2 9$$\n\n**Pasul 2.** Calcularea valorii expresiei: $$E = \\log_2 36 - \\log_2 9 = \\log_2 \\frac{36}{9} = \\log_2 4 = \\boxed{2}$$',
    barem: [
      { descriere: "Transformarea logaritmului în baza 2: $$\\log_{\\frac{1}{2}} 9 = \\log_{2^{-1}} 9 = -\\log_2 9$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii expresiei: $$E = \\log_2 36 - \\log_2 9 = \\log_2 \\frac{36}{9} = \\log_2 4 = \\boxed{2}$$", puncte_maxime: 3 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-055', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent negativ și logaritm dintr-un radical',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\frac{2}{7}\\right)^{-1} + \\log_3 \\sqrt{27}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\left(\\frac{2}{7}\\right)^{-1} = \\frac{7}{2}$$ \n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\log_3 \\sqrt{27} = \\log_3 27^{\\frac{1}{2}} = \\frac{1}{2}\\log_3 3^3 = \\frac{3}{2}$$ \n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\frac{7}{2} + \\frac{3}{2} = \\frac{10}{2} = \\boxed{5}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\left(\\frac{2}{7}\\right)^{-1} = \\frac{7}{2}$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\log_3 \\sqrt{27} = \\log_3 27^{\\frac{1}{2}} = \\frac{1}{2}\\log_3 3^3 = \\frac{3}{2}$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{7}{2} + \\frac{3}{2} = \\boxed{5}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-056', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical de ordinul 4 înmulțit cu putere fracționară',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[4]{27}\\cdot 9^{\\frac{1}{8}} - \\left(\\frac{3}{2}\\right)^{-2}$$',
    solution: '**Pasul 1.** Simplificarea primului termen al expresiei:\n$$\\sqrt[4]{27}\\cdot 9^{\\frac{1}{8}} = 3^{\\frac{3}{4}} \\cdot (3^2)^{\\frac{1}{8}} = 3^{\\frac{3}{4}} \\cdot 3^{\\frac{1}{4}} = 3^{\\frac{3}{4}+\\frac{1}{4}} = 3^1 = 3$$\n\n**Pasul 2.** Simplificarea celui de-al doilea termen al expresiei:\n$$\\left(\\frac{3}{2}\\right)^{-2} = \\left(\\frac{2}{3}\\right)^{2} = \\frac{4}{9}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei:\n$$E = 3 - \\frac{4}{9} = \\frac{27-4}{9} = \\boxed{\\dfrac{23}{9}}$$',
    barem: [
      { descriere: "Simplificarea primului termen al expresiei prin aducerea la aceeași bază: $$\\sqrt[4]{27}\\cdot 9^{\\frac{1}{8}} = 3^{\\frac{3}{4}} \\cdot 3^{\\frac{1}{4}} = 3$$", puncte_maxime: 2 },
      { descriere: "Calcularea puterii cu exponent întreg negativ: $$\\left(\\frac{3}{2}\\right)^{-2} = \\frac{4}{9}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 3 - \\frac{4}{9} = \\boxed{\\frac{23}{9}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-057', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent rațional negativ minus logaritm',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\sqrt{8}\\right)^{-\\frac{2}{3}} - \\log_{25} 5$$',
    solution: '**Pasul 1.** $(\\sqrt{8})^{-\\frac{2}{3}} = (8^{\\frac{1}{2}})^{-\\frac{2}{3}} = 8^{-\\frac{1}{3}} = (2^3)^{-\\frac{1}{3}} = 2^{-1} = \\frac{1}{2}\n\n**Pasul 2.** $\\log_{25} 5 = \\log_{5^2} 5 = \\frac{1}{2}\n\n**Pasul 3.** Determinarea valorii expresiei, egală cu $\\boxed{0}$',
    barem: [
      { descriere: "Calcularea valorii puterii: $$\\left(\\sqrt{8}\\right)^{-\\frac{2}{3}} = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii logaritmului: $$\\log_{25} 5 = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-058', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Putere negativă plus radical de ordinul 3 cu logaritm și putere',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\frac{1}{3}\\right)^{-2} + \\sqrt[3]{\\log_3 \\frac{1}{9} - \\left(\\frac{1}{\\sqrt{6}}\\right)^{-2}}$$',
    solution: '**Pasul 1.** Calcularea primei puteri:\n$$\\left(\\frac{1}{3}\\right)^{-2} = 3^2 = 9$$\n\n**Pasul 2.** Calcularea logaritmului:\n$$\\log_3 \\frac{1}{9} = \\log_3 3^{-2} = -2$$\n\n**Pasul 3.** Calcularea celei de-a doua puteri:\n$$\\left(\\frac{1}{\\sqrt{6}}\\right)^{-2} = (\\sqrt{6})^2 = 6$$\n\n**Pasul 4.** Calcularea rădăcinii cubice:\n$$\\sqrt[3]{\\log_3 \\frac{1}{9} - \\left(\\frac{1}{\\sqrt{6}}\\right)^{-2}} = \\sqrt[3]{-2 - 6} = \\sqrt[3]{-8} = -2$$\n\n**Pasul 5.** Determinarea valorii expresiei:\n$$E = 9 + (-2) = \\boxed{7}$$',
    barem: [
      { descriere: "Calcularea primei puteri: $$\\left(\\frac{1}{3}\\right)^{-2} = 9$$", puncte_maxime: 1 },
      { descriere: "Calcularea logaritmului și a celei de-a doua puteri: $$\\log_3 \\frac{1}{9} = -2$$ și $$\\left(\\frac{1}{\\sqrt{6}}\\right)^{-2} = 6$$", puncte_maxime: 2 },
      { descriere: "Calcularea radicalului de ordinul 3: $$\\sqrt[3]{-2 - 6} = -2$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = 9 + (-2) = \\boxed{7}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-059', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza 27 plus putere cu exponent negativ',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{27} 9 + \\left(\\frac{4}{3}\\right)^{-1}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\log_{27} 9 = \\log_{3^3} 3^2 = \\frac{2}{3}$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{4}{3}\\right)^{-1} = \\frac{3}{4}$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\frac{2}{3} + \\frac{3}{4} = \\frac{8}{12} + \\frac{9}{12} = \\boxed{\\dfrac{17}{12}}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\log_{27} 9 = \\log_{3^3} 3^2 = \\frac{2}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{4}{3}\\right)^{-1} = \\frac{3}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{2}{3} + \\frac{3}{4} = \\boxed{\\frac{17}{12}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-060', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm minus radical de ordinul 5',
    statement: 'Calculați valoarea expresiei:\n$$E = 25^{\\log_5 3} - 32^{\\frac{1}{5}}$$',
    solution: '**Pasul 1.** Calcularea valorii primei părți a expresiei: $$25^{\\log_5 3} = (5^2)^{\\log_5 3} = 5^{2\\log_5 3} = \\left(5^{\\log_5 3}\\right)^2 = 3^2 = 9$$\n\n**Pasul 2.** Calcularea valorii celei de-a doua părți a expresiei: $$32^{\\frac{1}{5}} = (2^5)^{\\frac{1}{5}} = 2$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$E = 9 - 2 = \\boxed{7}$$',
    barem: [
      { descriere: "Calcularea valorii primei părți a expresiei: $$25^{\\log_5 3} = (5^2)^{\\log_5 3} = 5^{2\\log_5 3} = \\left(5^{\\log_5 3}\\right)^2 = 3^2 = 9$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celei de-a doua părți a expresiei: $$32^{\\frac{1}{5}} = (2^5)^{\\frac{1}{5}} = 2$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 9 - 2 = \\boxed{7}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-061', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Doi logaritmi cu baze reciproce plus putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_6 96 + \\log_{\\frac{1}{6}} 16 + \\left(\\frac{1}{\\sqrt{3}}\\right)^{-2}$$',
    solution: '**Pasul 1.** Transformarea logaritmului cu baza $\\frac{1}{6}$:$$\\log_{\\frac{1}{6}} 16 = -\\log_6 16$$\n\n**Pasul 2.** Calcularea valorii primilor doi termeni:$$\\log_6 96 - \\log_6 16 = \\log_6 \\frac{96}{16} = \\log_6 6 = 1$$\n\n**Pasul 3.** Calcularea valorii termenului cu putere:$$\\left(\\frac{1}{\\sqrt{3}}\\right)^{-2} = (\\sqrt{3})^2 = 3$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei:$$E = 1 + 3 = \\boxed{4}$$',
    barem: [
      { descriere: "Aplicarea proprietății de schimbare a bazei logaritmului: $$\\log_{\\frac{1}{6}} 16 = -\\log_6 16$$", puncte_maxime: 2 },
      { descriere: "Calcularea diferenței logaritmilor: $$\\log_6 96 - \\log_6 16 = \\log_6 \\frac{96}{16} = \\log_6 6 = 1$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii puterii: $$\\left(\\frac{1}{\\sqrt{3}}\\right)^{-2} = 3$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 1 + 3 = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-062', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Trei puteri cu exponenți fracționari și negativi',
    statement: 'Calculați valoarea expresiei:\n$$E = 27^{-\\frac{2}{3}} + 81^{\\frac{3}{4}} + (0{,}25)^{-2}$$',
    solution: '**Pasul 1.** Calcularea primei componente a expresiei: $$27^{-\\frac{2}{3}} = (3^3)^{-\\frac{2}{3}} = 3^{-2} = \\frac{1}{9}$$\n\n**Pasul 2.** Calcularea celei de-a doua componente a expresiei: $$81^{\\frac{3}{4}} = (3^4)^{\\frac{3}{4}} = 3^3 = 27$$\n\n**Pasul 3.** Calcularea celei de-a treia componente a expresiei: $$(0{,}25)^{-2} = \\left(\\frac{1}{4}\\right)^{-2} = 4^2 = 16$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei: $$E = \\frac{1}{9} + 27 + 16 = \\frac{1}{9} + 43 = \\boxed{\\dfrac{388}{9}}$$',
    barem: [
      { descriere: "Calcularea primei componente a expresiei: $$27^{-\\frac{2}{3}} = (3^3)^{-\\frac{2}{3}} = 3^{-2} = \\frac{1}{9}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celei de-a doua componente a expresiei: $$81^{\\frac{3}{4}} = (3^4)^{\\frac{3}{4}} = 3^3 = 27$$", puncte_maxime: 1 },
      { descriere: "Calcularea celei de-a treia componente a expresiei: $$(0{,}25)^{-2} = \\left(\\frac{1}{4}\\right)^{-2} = 4^2 = 16$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = \\frac{1}{9} + 27 + 16 = \\boxed{\\frac{388}{9}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-063', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferență de logaritmi în baza 36 plus radical de ordinul 3',
    statement: 'Să se afle valoarea expresiei:\n$$E = \\log_{36} 84 - \\log_{36} 14 + \\sqrt[3]{-27}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei: $$\\log_{36} 84 - \\log_{36} 14 = \\log_{36} \\frac{84}{14} = \\log_{36} 6 = \\frac{1}{2}$$ \n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei: $$\\sqrt[3]{-27} = -3$$ \n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$E = \\frac{1}{2} - 3 = \\boxed{-\\frac{5}{2}}$$ ',
    barem: [
      { descriere: "Calcularea diferenței de logaritmi: $$\\log_{36} 84 - \\log_{36} 14 = \\log_{36} 6 = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea radicalului de ordinul 3: $$\\sqrt[3]{-27} = -3$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = \\frac{1}{2} - 3 = \\boxed{-\\frac{5}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-064', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produs de radicali conjugați cu radical în interior',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{\\sqrt{65}-7}\\cdot\\sqrt{\\sqrt{65}+7}$$',
    solution: '**Pasul 1.** Aplicarea proprietății radicalilor și a formulei diferenței de pătrate:$$E = \\sqrt{(\\sqrt{65}-7)(\\sqrt{65}+7)} = \\sqrt{(\\sqrt{65})^2 - 7^2}$$\n\n**Pasul 2.** Efectuarea calculelor sub radical:$$\\sqrt{65 - 49} = \\sqrt{16}$$\n\n**Pasul 3.** Determinarea valorii expresiei:$$E = \\boxed{4}$$',
    barem: [
      { descriere: "Aplicarea proprietății de înmulțire a radicalilor și a formulei diferenței de pătrate: $$E = \\sqrt{(\\sqrt{65}-7)(\\sqrt{65}+7)} = \\sqrt{(\\sqrt{65})^2 - 7^2}$$", puncte_maxime: 2 },
      { descriere: "Efectuarea calculelor sub radical: $$\\sqrt{65 - 49} = \\sqrt{16}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-065', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Combinație de logaritmi zecimali și pătrat al unui radical',
    statement: 'Calculați valoarea expresiei:\n$$E = 3\\lg 5 + \\frac{1}{2}\\lg 64 - \\left(\\sqrt[3]{-8}\\right)^2$$',
    solution: '**Pasul 1.** Simplificarea termenilor logaritmici: $$3\\lg 5 = \\lg 125 \\text{ \\text{ și } } \\frac{1}{2}\\lg 64 = \\lg 8$$\n\n**Pasul 2.** Calcularea sumei logaritmilor: $$\\lg 125 + \\lg 8 = \\lg (125 \\cdot 8) = \\lg 1000 = 3$$\n\n**Pasul 3.** Calcularea valorii termenului cu radical și putere: $$\\left(\\sqrt[3]{-8}\\right)^2 = (-2)^2 = 4$$\n\n**Pasul 4.** Determinarea valorii expresiei: $$E = 3 - 4 = \\boxed{-1}$$',
    barem: [
      { descriere: "Simplificarea termenilor logaritmici: $$3\\lg 5 = \\lg 125$$ și $$\\frac{1}{2}\\lg 64 = \\lg 8$$", puncte_maxime: 1 },
      { descriere: "Calcularea sumei logaritmilor: $$\\lg 125 + \\lg 8 = \\lg (125 \\cdot 8) = \\lg 1000 = 3$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii termenului cu radical și putere: $$\\left(\\sqrt[3]{-8}\\right)^2 = (-2)^2 = 4$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 3 - 4 = \\boxed{-1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-066', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produs de radicali de ordinul 3 conjugați',
    statement: 'Aflați valoarea expresiei:\n$$E = \\sqrt[3]{7-\\sqrt{22}}\\cdot\\sqrt[3]{7+\\sqrt{22}}$$',
    solution: '**Pasul 1.** Aplicarea proprietății radicalilor:$$E = \\sqrt[3]{(7-\\sqrt{22})(7+\\sqrt{22})}$$**Pasul 2.** Aplicarea formulei diferenței de pătrate: $$(7-\\sqrt{22})(7+\\sqrt{22}) = 7^2 - (\\sqrt{22})^2 = 49 - 22 = 27$$**Pasul 3.** Calcularea radicalului: $$\\sqrt[3]{27} = 3$$**Pasul 4.** Determinarea valorii finale a expresiei: $$E = \\boxed{3}$$',
    barem: [
      { descriere: "Aplicarea proprietății radicalilor pentru scrierea produsului sub un singur radical: $$E = \\sqrt[3]{(7-\\sqrt{22})(7+\\sqrt{22})}$$", puncte_maxime: 2 },
      { descriere: "Aplicarea formulei diferenței de pătrate și calcularea valorii de sub radical: $$(7-\\sqrt{22})(7+\\sqrt{22}) = 7^2 - (\\sqrt{22})^2 = 49 - 22 = 27$$", puncte_maxime: 2 },
      { descriere: "Calcularea radicalului de ordinul 3 și determinarea valorii finale a expresiei: $$E = \\boxed{3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-067', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Număr zecimal plus logaritm dintr-un radical',
    statement: 'Calculați valoarea expresiei:\n$$E = 3{,}5 + \\log_3 \\sqrt{27}$$',
    solution: '**Pasul 1.** Calcularea valorii termenului logaritmic: $$\\log_3 \\sqrt{27} = \\log_3 3^{\\frac{3}{2}} = \\frac{3}{2} = 1{,}5$$\n\n**Pasul 2.** Determinarea valorii expresiei: $$E = 3{,}5 + 1{,}5 = \\boxed{5}$$',
    barem: [
      { descriere: "Calcularea valorii termenului logaritmic: $$\\log_3 \\sqrt{27} = \\log_3 3^{\\frac{3}{2}} = 1{,}5$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$E = 3{,}5 + 1{,}5 = \\boxed{5}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-068', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Fracție de puteri cu radicali și exponenți fracționari',
    statement: 'Calculați valoarea expresiei:\n$$E = \\frac{\\sqrt[3]{16}\\cdot 4^{\\frac{1}{3}}}{\\sqrt{8}}$$',
    solution: '**Pasul 1.** Exprimarea termenilor sub formă de puteri ale lui $2$:\n$$\\sqrt[3]{16} = 2^{\\frac{4}{3}}, \\quad 4^{\\frac{1}{3}} = 2^{\\frac{2}{3}}, \\quad \\sqrt{8} = 2^{\\frac{3}{2}}$$\n\n**Pasul 2.** Substituirea în expresie și simplificarea numărătorului:\n$$E = \\frac{2^{\\frac{4}{3}}\\cdot 2^{\\frac{2}{3}}}{2^{\\frac{3}{2}}} = \\frac{2^{\\frac{4}{3}+\\frac{2}{3}}}{2^{\\frac{3}{2}}} = \\frac{2^{\\frac{6}{3}}}{2^{\\frac{3}{2}}} = \\frac{2^2}{2^{\\frac{3}{2}}}$$\n\n**Pasul 3.** Efectuarea împărțirii și determinarea valorii finale a expresiei:\n$$E = 2^{2-\\frac{3}{2}} = 2^{\\frac{4}{2}-\\frac{3}{2}} = 2^{\\frac{1}{2}} = \\boxed{\\sqrt{2}}$$',
    barem: [
      { descriere: "Scrierea termenilor expresiei sub formă de puteri cu baza $2$: $$\\sqrt[3]{16} = 2^{\\frac{4}{3}}, \\quad 4^{\\frac{1}{3}} = 2^{\\frac{2}{3}}, \\quad \\sqrt{8} = 2^{\\frac{3}{2}}$$", puncte_maxime: 2 },
      { descriere: "Efectuarea înmulțirii la numărător prin adunarea exponenților: $$2^{\\frac{4}{3}} \\cdot 2^{\\frac{2}{3}} = 2^{\\frac{4}{3}+\\frac{2}{3}} = 2^2$$", puncte_maxime: 2 },
      { descriere: "Efectuarea împărțirii și determinarea valorii finale a expresiei: $$E = \\frac{2^2}{2^{\\frac{3}{2}}} = 2^{2-\\frac{3}{2}} = 2^{\\frac{1}{2}} = \\boxed{\\sqrt{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-069', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Suma a doi logaritmi cu baze reciproce în baza 3',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_3 24 + \\log_{\\frac{1}{3}} 8$$',
    solution: '**Pasul 1.** Transformarea logaritmului în baza 3: $$\\log_{\\frac{1}{3}} 8 = -\\log_3 8$$\n\n**Pasul 2.** Aplicarea proprietăților logaritmilor și determinarea valorii expresiei: $$E = \\log_3 24 - \\log_3 8 = \\log_3 \\frac{24}{8} = \\log_3 3 = \\boxed{1}$$',
    barem: [
      { descriere: "Transformarea logaritmului în baza 3: $$\\log_{\\frac{1}{3}} 8 = -\\log_3 8$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietăților logaritmilor și determinarea valorii expresiei: $$E = \\log_3 24 - \\log_3 8 = \\log_3 \\frac{24}{8} = \\log_3 3 = \\boxed{1}$$", puncte_maxime: 3 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-070', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza 16 minus putere cu exponent negativ',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{16} 32 - 2^{-2}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\log_{16} 32 = \\log_{2^4} 2^5 = \\frac{5}{4}$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$2^{-2} = \\frac{1}{4}$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\frac{5}{4} - \\frac{1}{4} = \\frac{4}{4} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\log_{16} 32 = \\log_{2^4} 2^5 = \\frac{5}{4}$$", puncte_maxime: 3 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$2^{-2} = \\frac{1}{4}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{5}{4} - \\frac{1}{4} = \\frac{4}{4} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-071', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-o fracție minus putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{1+\\frac{61}{64}} - 2^{-2}$$',
    solution: '**Pasul 1.** Calcularea sumei din interiorul radicalului: $$1 + \\frac{61}{64} = \\frac{64+61}{64} = \\frac{125}{64}$$\n\n**Pasul 2.** Calcularea valorii radicalului: $$\\sqrt[3]{\\frac{125}{64}} = \\frac{\\sqrt[3]{125}}{\\sqrt[3]{64}} = \\frac{5}{4}$$\n\n**Pasul 3.** Calcularea valorii puterii: $$2^{-2} = \\frac{1}{4}$$\n\n**Pasul 4.** Determinarea valorii expresiei: $$E = \\frac{5}{4} - \\frac{1}{4} = \\frac{4}{4} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea sumei din interiorul radicalului: $$1 + \\frac{61}{64} = \\frac{125}{64}$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii radicalului: $$\\sqrt[3]{\\frac{125}{64}} = \\frac{5}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii puterii: $$2^{-2} = \\frac{1}{4}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{5}{4} - \\frac{1}{4} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-072', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent rațional negativ minus logaritm dintr-un radical',
    statement: 'Calculați valoarea expresiei:\n$$E = 8^{-\\frac{2}{3}} - \\log_2 \\sqrt{2}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$8^{-\\frac{2}{3}} = (2^3)^{-\\frac{2}{3}} = 2^{-2} = \\frac{1}{4}$$ \n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\log_2 \\sqrt{2} = \\log_2 2^{\\frac{1}{2}} = \\frac{1}{2}$$ \n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\frac{1}{4} - \\frac{1}{2} = \\frac{1-2}{4} = \\boxed{-\\dfrac{1}{4}}$$ ',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$8^{-\\frac{2}{3}} = (2^3)^{-\\frac{2}{3}} = 2^{-2} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\log_2 \\sqrt{2} = \\log_2 2^{\\frac{1}{2}} = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{1}{4} - \\frac{1}{2} = \\boxed{-\\dfrac{1}{4}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-073', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Produs de două puteri cu exponenți fracționari mari',
    statement: 'Calculați valoarea expresiei:\n$$E = 8^{\\frac{5}{3}}\\cdot\\left(\\sqrt[3]{9}\\right)^{\\frac{9}{2}}$$',
    solution: '**Pasul 1.** Calcularea valorii primului factor:\n$$8^{\\frac{5}{3}} = (2^3)^{\\frac{5}{3}} = 2^5 = 32$$\n\n**Pasul 2.** Simplificarea bazei celui de-al doilea factor:\n$$\\sqrt[3]{9} = (3^2)^{\\frac{1}{3}} = 3^{\\frac{2}{3}}$$\n\n**Pasul 3.** Calcularea valorii celui de-al doilea factor:\n$$\\left(3^{\\frac{2}{3}}\\right)^{\\frac{9}{2}} = 3^{\\frac{2}{3}\\cdot\\frac{9}{2}} = 3^3 = 27$$\n\n**Pasul 4.** Determinarea valorii expresiei:\n$$E = 32 \\cdot 27 = \\boxed{864}$$',
    barem: [
      { descriere: "Calcularea valorii primului factor: $$8^{\\frac{5}{3}} = (2^3)^{\\frac{5}{3}} = 2^5 = 32$$", puncte_maxime: 2 },
      { descriere: "Simplificarea bazei celui de-al doilea factor: $$\\sqrt[3]{9} = (3^2)^{\\frac{1}{3}} = 3^{\\frac{2}{3}}$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al doilea factor: $$\\left(3^{\\frac{2}{3}}\\right)^{\\frac{9}{2}} = 3^{\\frac{2}{3}\\cdot\\frac{9}{2}} = 3^3 = 27$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = 32 \\cdot 27 = \\boxed{864}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-074', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferență de logaritmi în baza 36 minus radical dintr-o putere',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{36} 84 - \\log_{36} 14 - \\sqrt{2^{-2}}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei: $$\\log_{36} 84 - \\log_{36} 14 = \\log_{36} \\frac{84}{14} = \\log_{36} 6 = \\frac{1}{2}$$\n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei: $$\\sqrt{2^{-2}} = \\sqrt{\\frac{1}{4}} = \\frac{1}{2}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$E = \\frac{1}{2} - \\frac{1}{2} = \\boxed{0}$$',
    barem: [
      { descriere: "Aplicarea proprietății diferenței logaritmilor și obținerea: $$\\log_{36} 84 - \\log_{36} 14 = \\log_{36} 6 = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii radicalului: $$\\sqrt{2^{-2}} = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = \\frac{1}{2} - \\frac{1}{2} = \\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-075', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Sumă de logaritmi zecimali cu coeficienți',
    statement: 'Calculați valoarea expresiei:\n$$E = 2\\lg 5 + \\frac{1}{2}\\lg 16$$',
    solution: '**Pasul 1.** Transformarea primului termen: $$2\\lg 5 = \\lg 5^2 = \\lg 25$$\n\n**Pasul 2.** Transformarea celui de-al doilea termen: $$\\frac{1}{2}\\lg 16 = \\lg 16^{\\frac{1}{2}} = \\lg \\sqrt{16} = \\lg 4$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$\\lg 25 + \\lg 4 = \\lg (25 \\cdot 4) = \\lg 100 = \\boxed{2}$$',
    barem: [
      { descriere: "Obținerea egalității $$2\\lg 5 = \\lg 25$$", puncte_maxime: 2 },
      { descriere: "Obținerea egalității $$\\frac{1}{2}\\lg 16 = \\lg 4$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$\\lg 25 + \\lg 4 = \\lg 100 = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-076', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferență de logaritmi plus inversul unui număr zecimal',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_2 18 - \\log_2 9 + (1{,}5)^{-1}$$',
    solution: '**Pasul 1.** Calcularea diferenței de logaritmi: $$\\log_2 18 - \\log_2 9 = \\log_2 \\frac{18}{9} = \\log_2 2 = 1$$\n\n**Pasul 2.** Calcularea valorii expresiei $(1{,}5)^{-1}$: $$ (1{,}5)^{-1} = \\left(\\frac{3}{2}\\right)^{-1} = \\frac{2}{3} $$\n\n**Pasul 3.** Determinarea valorii finale a expresiei $E$: $$E = 1 + \\frac{2}{3} = \\boxed{\\dfrac{5}{3}}$$',
    barem: [
      { descriere: "Calcularea diferenței de logaritmi: $$\\log_2 18 - \\log_2 9 = \\log_2 \\frac{18}{9} = \\log_2 2 = 1$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii expresiei $$(1{,}5)^{-1}$$: $$(1{,}5)^{-1} = \\left(\\frac{3}{2}\\right)^{-1} = \\frac{2}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei $$E$$: $$E = 1 + \\frac{2}{3} = \\boxed{\\dfrac{5}{3}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-077', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-o expresie cu radical pătratic',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{-3-(2\\sqrt{6})^2}$$',
    solution: '**Pasul 1.** Calcularea pătratului: $$(2\\sqrt{6})^2 = 4\\cdot 6 = 24$$\n\n**Pasul 2.** Determinarea valorii expresiei, egală cu $-3$: $$E = \\sqrt[3]{-3 - 24} = \\sqrt[3]{-27} = \\boxed{-3}$$',
    barem: [
      { descriere: "Calcularea pătratului: $$(2\\sqrt{6})^2 = 4\\cdot 6 = 24$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$-3$$: $$E = \\sqrt[3]{-3 - 24} = \\sqrt[3]{-27} = \\boxed{-3}$$", puncte_maxime: 3 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-078', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferență de logaritmi în baza 5 minus radical dintr-o putere',
    statement: 'Să se afle valoarea expresiei:\n$$E = \\log_5 80 - \\log_5 16 - \\sqrt{3^{-2}}$$',
    solution: '**Pasul 1.** Calcularea diferenței logaritmilor: $$\\log_5 80 - \\log_5 16 = \\log_5 \\frac{80}{16} = \\log_5 5 = 1$$\n\n**Pasul 2.** Calcularea valorii radicalului: $$\\sqrt{3^{-2}} = \\sqrt{\\frac{1}{9}} = \\frac{1}{3}$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = 1 - \\frac{1}{3} = \\boxed{\\dfrac{2}{3}}$$',
    barem: [
      { descriere: "Calcularea diferenței logaritmilor: $$\\log_5 80 - \\log_5 16 = \\log_5 \\frac{80}{16} = \\log_5 5 = 1$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii radicalului: $$\\sqrt{3^{-2}} = \n\\sqrt{\\frac{1}{9}} = \\frac{1}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 1 - \\frac{1}{3} = \\boxed{\\frac{2}{3}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-079', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Fracție de puteri ale lui 3 cu exponenți negativi și fracționari',
    statement: 'Calculați valoarea expresiei:\n$$E = \\frac{3^{-1{,}5}\\cdot 9^2}{\\sqrt{27}}$$',
    solution: '**Pasul 1.** Transformarea fiecărui termen într-o putere a lui 3:$$3^{-1{,}5} = 3^{-\\frac{3}{2}}$$$$9^2 = (3^2)^2 = 3^4$$$$\\sqrt{27} = 3^{\\frac{3}{2}}$$**Pasul 2.** Substituirea termenilor în expresie și efectuarea operațiilor cu puteri:$$E = \\frac{3^{-\\frac{3}{2}}\\cdot 3^4}{3^{\\frac{3}{2}}} = \\frac{3^{-\\frac{3}{2}+4}}{3^{\\frac{3}{2}}} = \\frac{3^{\\frac{5}{2}}}{3^{\\frac{3}{2}}}$$**Pasul 3.** Determinarea valorii finale a expresiei:$$E = 3^{\\frac{5}{2}-\\frac{3}{2}} = 3^{\\frac{2}{2}} = 3^1 = \\boxed{3}$$',
    barem: [
      { descriere: "Scrierea termenilor ca puteri cu baza 3: $$3^{-1{,}5} = 3^{-\\frac{3}{2}}$$, $$9^2 = 3^4$$ și $$\\sqrt{27} = 3^{\\frac{3}{2}}$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietăților de înmulțire și împărțire a puterilor cu aceeași bază: $$E = \\frac{3^{-\\frac{3}{2}}\\cdot 3^4}{3^{\\frac{3}{2}}} = \\frac{3^{\\frac{5}{2}}}{3^{\\frac{3}{2}}}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 3^{\\frac{5}{2}-\\frac{3}{2}} = 3^1 = \\boxed{3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-080', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere negativă a diferenței de logaritmi în baza 25',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\log_{25} 75 - \\log_{25} 3\\right)^{-15}$$',
    solution: '**Pasul 1.** Aplicarea proprietății logaritmilor și simplificarea argumentului:$$\\log_{25} 75 - \\log_{25} 3 = \\log_{25} \\frac{75}{3} = \\log_{25} 25 = 1$$\n\n**Pasul 2.** Determinarea valorii expresiei:$$E = 1^{-15} = 1$$$$\\boxed{1}$$',
    barem: [
      { descriere: "Aplicarea proprietății logaritmilor și simplificarea argumentului: $$\\log_{25} 75 - \\log_{25} 3 = \\log_{25} \\frac{75}{3} = \\log_{25} 25 = 1$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$E = 1^{-15} = 1$$$$\\boxed{1}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-081', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent negativ plus logaritm dintr-un sinus',
    statement: 'Calculați valoarea expresiei:\n$$E = 8^{-\\frac{2}{3}} + \\log_2\\!\\left(\\sin\\frac{\\pi}{6}\\right)$$',
    solution: '**Pasul 1.** Calculăm valoarea primului termen: $8^{-\\frac{2}{3}} = (2^3)^{-\\frac{2}{3}} = 2^{-2} = \\frac{1}{4}$\n\n**Pasul 2.** Calculăm valoarea celui de-al doilea termen: $\\sin\\frac{\\pi}{6} = \\frac{1}{2} \\Rightarrow \\log_2\\frac{1}{2} = -1$\n\n**Pasul 3.** Determinăm valoarea expresiei: $E = \\frac{1}{4} + (-1) = \\boxed{-\\dfrac{3}{4}}$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$8^{-\\frac{2}{3}} = (2^3)^{-\\frac{2}{3}} = 2^{-2} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\sin\\frac{\\pi}{6} = \\frac{1}{2} \\Rightarrow \\log_2\\frac{1}{2} = -1$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{1}{4} + (-1) = \\boxed{-\\frac{3}{4}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-082', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent rațional plus inversul unui logaritm',
    statement: 'Calculați valoarea expresiei:\n$$E = 4^{-\\frac{3}{2}} + \\left(\\log_2\\frac{1}{16}\\right)^{-1}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen:$$4^{-\\frac{3}{2}} = (2^2)^{-\\frac{3}{2}} = 2^{-3} = \\frac{1}{8}$$**Pasul 2.** Calcularea valorii logaritmului:$$\\log_2\\frac{1}{16} = \\log_2 2^{-4} = -4$$**Pasul 3.** Calcularea valorii inversului logaritmului:$$(\\log_2\\frac{1}{16})^{-1} = (-4)^{-1} = -\\frac{1}{4}$$**Pasul 4.** Determinarea valorii expresiei:$$E = \\frac{1}{8} - \\frac{1}{4} = \\frac{1-2}{8} = \\boxed{-\\dfrac{1}{8}}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$4^{-\\frac{3}{2}} = (2^2)^{-\\frac{3}{2}} = 2^{-3} = \\frac{1}{8}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii inversului logaritmului: $$\\left(\\log_2\\frac{1}{16}\\right)^{-1} = (-4)^{-1} = -\\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{1}{8} - \\frac{1}{4} = \\boxed{-\\frac{1}{8}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-083', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produs de radicali de ordinul 3 conjugați cu radicali interiori',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{12-\\sqrt{80}}\\cdot\\sqrt[3]{12+\\sqrt{80}}$$',
    solution: '**Pasul 1.** Aplicarea proprietății radicalilor și a formulei $(a-b)(a+b)=a^2-b^2$:\n$$E = \\sqrt[3]{(12-\\sqrt{80})(12+\\sqrt{80})} = \\sqrt[3]{12^2 - (\\sqrt{80})^2} = \\sqrt[3]{144-80}$$\n\n**Pasul 2.** Calcularea diferenței și extragerea rădăcinii cubice:\n$$E = \\sqrt[3]{64} = 4$$\n$$\\boxed{4}$$',
    barem: [
      { descriere: "Aplicarea proprietății radicalilor și a formulei $(a-b)(a+b)=a^2-b^2$: $$\\sqrt[3]{(12-\\sqrt{80})(12+\\sqrt{80})} = \\sqrt[3]{12^2 - (\\sqrt{80})^2} = \\sqrt[3]{144-80}$$", puncte_maxime: 3 },
      { descriere: "Calcularea diferenței și extragerea rădăcinii cubice: $$\\sqrt[3]{64} = \\boxed{4}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-084', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-o fracție mixtă plus logaritm',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{2\\tfrac{3}{8} - \\tfrac{9}{4}} + \\log_3\\sqrt{3}$$',
    solution: '**Pasul 1.** Calcularea valorii expresiei de sub radical: $$2\\frac{3}{8} - \\frac{9}{4} = \\frac{19}{8} - \\frac{18}{8} = \\frac{1}{8}$$\n\n**Pasul 2.** Calcularea valorii radicalului: $$\\sqrt[3]{\\frac{1}{8}} = \\frac{1}{2}$$\n\n**Pasul 3.** Calcularea valorii logaritmului: $$\\log_3\\sqrt{3} = \\frac{1}{2}$$\n\n**Pasul 4.** Determinarea valorii expresiei $E$: $$E = \\frac{1}{2} + \\frac{1}{2} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii expresiei de sub radical: $$2\\frac{3}{8} - \\frac{9}{4} = \\frac{19}{8} - \\frac{18}{8} = \\frac{1}{8}$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii radicalului: $$\\sqrt[3]{\\frac{1}{8}} = \\frac{1}{2}$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii logaritmului: $$\\log_3\\sqrt{3} = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei $E$: $$E = \\frac{1}{2} + \\frac{1}{2} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-085', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferență a doi logaritmi cu coeficient în baza 3',
    statement: 'Calculați valoarea expresiei:\n$$E = 2\\log_3 6 - \\log_3 4$$',
    solution: '**Pasul 1.** Aplicarea proprietății $a\\log_b x = \\log_b x^a$: $$2\\log_3 6 = \\log_3 6^2 = \\log_3 36$$\n\n**Pasul 2.** Aplicarea proprietății $\\log_b x - \\log_b y = \\log_b (x/y)$ și simplificarea: $$E = \\log_3 36 - \\log_3 4 = \\log_3 \\frac{36}{4} = \\log_3 9$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$E = \\boxed{2}$$',
    barem: [
      { descriere: "Aplicarea proprietății logaritmului puterii: $$2\\log_3 6 = \\log_3 6^2 = \\log_3 36$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietății diferenței logaritmilor și simplificarea: $$\\log_3 36 - \\log_3 4 = \\log_3 \\frac{36}{4} = \\log_3 9$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-086', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produs de radicali conjugați cu radicali și multipli',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{\\sqrt{70}-3\\sqrt{5}}\\cdot\\sqrt{\\sqrt{70}+3\\sqrt{5}}$$',
    solution: '**Pasul 1.** Aplicarea proprietății radicalilor și a formulei $(a-b)(a+b) = a^2 - b^2$:$$E = \\sqrt{(\\sqrt{70}-3\\sqrt{5})(\\sqrt{70}+3\\sqrt{5})} = \\sqrt{(\\sqrt{70})^2 - (3\\sqrt{5})^2}$$**Pasul 2.** Efectuarea calculelor sub radical:$$E = \\sqrt{70 - 9\\cdot5} = \\sqrt{70 - 45} = \\sqrt{25}$$**Pasul 3.** Determinarea valorii expresiei, egală cu $5$:$$\\boxed{5}$$',
    barem: [
      { descriere: "Aplicarea proprietății radicalilor și a formulei $(a-b)(a+b) = a^2 - b^2$: $$E = \\sqrt{(\\sqrt{70})^2 - (3\\sqrt{5})^2}$$", puncte_maxime: 2 },
      { descriere: "Efectuarea calculelor sub radical: $$E = \\sqrt{70 - 45} = \\sqrt{25}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{5}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-087', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Număr periodic plus logaritm în baza 27',
    statement: 'Calculați valoarea expresiei:\n$$E = 1{,}(6) + \\log_{27} 9$$',
    solution: '**Pasul 1.** Transformarea fracției zecimale periodice în fracție ordinară: $$1{,}(6) = 1\\tfrac{2}{3} = \\frac{5}{3}$$ \n\n**Pasul 2.** Calcularea valorii logaritmului: $$\\log_{27} 9 = \\log_{3^3} 3^2 = \\frac{2}{3}$$ \n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\frac{5}{3} + \\frac{2}{3} = \\boxed{\\dfrac{7}{3}}$$ ',
    barem: [
      { descriere: "Transformarea fracției zecimale periodice în fracție ordinară: $$1{,}(6) = 1\\tfrac{2}{3} = \\frac{5}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii logaritmului: $$\\log_{27} 9 = \\log_{3^3} 3^2 = \\frac{2}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{5}{3} + \\frac{2}{3} = \\boxed{\\dfrac{7}{3}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-088', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent fracționar plus putere negativă a unui zecimal',
    statement: 'Calculați valoarea expresiei:\n$$E = 81^{\\frac{3}{4}} + (0{,}25)^{-2}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen:$$81^{\\frac{3}{4}} = (3^4)^{\\frac{3}{4}} = 3^3 = 27$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$(0{,}25)^{-2} = \\left(\\frac{1}{4}\\right)^{-2} = 4^2 = 16$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = 27 + 16 = \\boxed{43}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$81^{\\frac{3}{4}} = (3^4)^{\\frac{3}{4}} = 27$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$(0{,}25)^{-2} = \\left(\\frac{1}{4}\\right)^{-2} = 16$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 27 + 16 = \\boxed{43}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-089', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Sumă de logaritmi zecimali fără termen suplimentar',
    statement: 'Calculați valoarea expresiei:\n$$E = 3\\lg 5 + \\frac{1}{2}\\lg 64$$',
    solution: '**Pasul 1.** Transformarea primului termen:\n$$3\\lg 5 = \\lg 5^3 = \\lg 125$$\n\n**Pasul 2.** Transformarea celui de-al doilea termen:\n$$\\frac{1}{2}\\lg 64 = \\lg 64^{\\frac{1}{2}} = \\lg \\sqrt{64} = \\lg 8$$\n\n**Pasul 3.** Aplicarea proprietății de adunare a logaritmilor:\n$$\\lg 125 + \\lg 8 = \\lg (125 \\cdot 8) = \\lg 1000$$\n\n**Pasul 4.** Determinarea valorii expresiei:\n$$\\lg 1000 = \\boxed{3}$$',
    barem: [
      { descriere: "Transformarea primului termen: $$3\\lg 5 = \\lg 125$$", puncte_maxime: 1 },
      { descriere: "Transformarea celui de-al doilea termen: $$\\frac{1}{2}\\lg 64 = \\lg 8$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietății de adunare a logaritmilor: $$\\lg 125 + \\lg 8 = \\lg 1000$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$\\lg 1000 = \\boxed{3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-090', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza radical minus logaritm în baza 2',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\sqrt{2}} 12 - \\log_2 9$$',
    solution: '**Pasul 1.** Transformarea primului termen al expresiei: $$\\log_{\\sqrt{2}} 12 = \\log_{2^{\\frac{1}{2}}} 12 = 2\\log_2 12$$\n\n**Pasul 2.** Calcularea valorii expresiei: $$E = 2\\log_2 12 - \\log_2 9 = \\log_2 12^2 - \\log_2 9 = \\log_2 144 - \\log_2 9 = \\log_2 \\frac{144}{9} = \\log_2 16 = \\boxed{4}$$',
    barem: [
      { descriere: "Obținerea egalității $$\\log_{\\sqrt{2}} 12 = 2\\log_2 12$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietăților logaritmilor pentru a obține $$2\\log_2 12 - \\log_2 9 = \\log_2 144 - \\log_2 9 = \\log_2 \\frac{144}{9} = \\log_2 16$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-091', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere negativă a sumei de trei puteri cu exponenți fracționari',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(27^{\\frac{2}{3}} + 125^{\\frac{1}{3}} + 8^{\\frac{1}{3}}\\right)^{-\\frac{1}{4}}$$',
    solution: '**Pasul 1.** Calcularea valorilor puterilor: $27^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 3^2 = 9$, $125^{\\frac{1}{3}} = (5^3)^{\\frac{1}{3}} = 5^1 = 5$ și $8^{\\frac{1}{3}} = (2^3)^{\\frac{1}{3}} = 2^1 = 2$.\n\n**Pasul 2.** Sumarea valorilor obținute: $9 + 5 + 2 = 16$.\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $E = 16^{-\\frac{1}{4}} = \\frac{1}{16^{\\frac{1}{4}}} = \\frac{1}{(2^4)^{\\frac{1}{4}}} = \\frac{1}{2^1} = \\frac{1}{2}$.\n$$\\boxed{\\frac{1}{2}}$$',
    barem: [
      { descriere: "Calcularea valorilor puterilor: $27^{\\frac{2}{3}} = 9$, $125^{\\frac{1}{3}} = 5$ și $8^{\\frac{1}{3}} = 2$", puncte_maxime: 2 },
      { descriere: "Calcularea sumei din paranteză: $9 + 5 + 2 = 16$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $E = 16^{-\\frac{1}{4}} = \\frac{1}{2}$ $$\\boxed{\\frac{1}{2}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-092', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza 4 dintr-un radical minus radical de ordinul 3',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_4\\sqrt{2} - \\sqrt[3]{\\frac{1}{64}}$$',
    solution: '**Pasul 1.** Calcularea primei componente a expresiei:\n$$\\log_4\\sqrt{2} = \\log_{2^2} 2^{\\frac{1}{2}} = \\frac{1}{4}$$\n\n**Pasul 2.** Calcularea celei de-a doua componente a expresiei:\n$$\\sqrt[3]{\\frac{1}{64}} = \\frac{1}{4}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei:\n$$E = \\frac{1}{4} - \\frac{1}{4} = \\boxed{0}$$',
    barem: [
      { descriere: "Calcularea valorii logaritmului: $$\\log_4\\sqrt{2} = \\log_{2^2} 2^{\\frac{1}{2}} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii radicalului: $$\\sqrt[3]{\\frac{1}{64}} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = \\frac{1}{4} - \\frac{1}{4} = \\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-093', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Sumă de număr periodic și putere cu exponent negativ',
    statement: 'Calculați valoarea expresiei:\n$$E = 0{,}(5) + (1{,}5)^{-2}$$',
    solution: '**Pasul 1.** Conversia fracției zecimale periodice simple: $$0{,}(5) = \\frac{5}{9}$$**Pasul 2.** Calcularea termenului cu putere negativă: $$(1{,}5)^{-2} = \\left(\\frac{3}{2}\\right)^{-2} = \\frac{4}{9}$$**Pasul 3.** Determinarea valorii expresiei: $$E = \\frac{5}{9} + \\frac{4}{9} = \\frac{9}{9} = \\boxed{1}$$',
    barem: [
      { descriere: "Conversia fracției zecimale periodice simple: $$0{,}(5) = \\frac{5}{9}$$", puncte_maxime: 2 },
      { descriere: "Calcularea termenului cu putere negativă: $$(1{,}5)^{-2} = \\left(\\frac{3}{2}\\right)^{-2} = \\frac{4}{9}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{5}{9} + \\frac{4}{9} = \\frac{9}{9} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-094', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical din logaritmul unei diferențe de puteri',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{\\log_2\\!\\left[\\left(\\frac{1}{4}\\right)^{-2} - (2\\sqrt{3})^2\\right]}$$',
    solution: '**Pasul 1.** Calcularea primei expresii din paranteză: $$\\left(\\frac{1}{4}\\right)^{-2} = 4^2 = 16$$ \n\n**Pasul 2.** Calcularea celei de-a doua expresii din paranteză: $$(2\\sqrt{3})^2 = 4\\cdot3 = 12$$ \n\n**Pasul 3.** Calcularea valorii logaritmului: $$\\log_2(16-12) = \\log_2 4 = 2$$ \n\n**Pasul 4.** Determinarea valorii finale a expresiei: $$E = \\sqrt{2} = \\boxed{\\sqrt{2}}$$ ',
    barem: [
      { descriere: "Calcularea primei expresii din paranteză: $$\\left(\\frac{1}{4}\\right)^{-2} = 4^2 = 16$$", puncte_maxime: 1 },
      { descriere: "Calcularea celei de-a doua expresii din paranteză: $$(2\\sqrt{3})^2 = 4\\cdot3 = 12$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii logaritmului: $$\\log_2(16-12) = \\log_2 4 = 2$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = \\sqrt{2} = \\boxed{\\sqrt{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-095', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere negativă a sumei de trei puteri cu radicali',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left[8^{\\frac{2}{3}} + \\left(\\frac{1}{9}\\right)^{-\\frac{3}{2}} + \\sqrt{125^{\\frac{2}{3}}}\\right]^{-\\frac{1}{2}}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$8^{\\frac{2}{3}} = (2^3)^{\\frac{2}{3}} = 2^2 = 4$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{1}{9}\\right)^{-\\frac{3}{2}} = 9^{\\frac{3}{2}} = (3^2)^{\\frac{3}{2}} = 3^3 = 27$$\n\n**Pasul 3.** Calcularea valorii celui de-al treilea termen: $$\\sqrt{125^{\\frac{2}{3}}} = \\sqrt{(5^3)^{\\frac{2}{3}}} = \\sqrt{5^2} = \\sqrt{25} = 5$$\n\n**Pasul 4.** Sumarea termenilor din paranteză: $$4 + 27 + 5 = 36$$\n\n**Pasul 5.** Determinarea valorii finale a expresiei: $$E = 36^{-\\frac{1}{2}} = \\frac{1}{\\sqrt{36}} = \\frac{1}{6} = \\boxed{\\dfrac{1}{6}}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$8^{\\frac{2}{3}} = (2^3)^{\\frac{2}{3}} = 4$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{1}{9}\\right)^{-\\frac{3}{2}} = 9^{\\frac{3}{2}} = 27$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al treilea termen: $$\\sqrt{125^{\\frac{2}{3}}} = \\sqrt{5^2} = 5$$", puncte_maxime: 1 },
      { descriere: "Calcularea sumei termenilor din paranteză: $$4 + 27 + 5 = 36$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 36^{-\\frac{1}{2}} = \\boxed{\\frac{1}{6}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-096', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza radical 2 minus putere cu bază fracție irațională',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\sqrt{2}} 8 - \\left(\\frac{1}{3\\sqrt{2}}\\right)^{-2}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\log_{\\sqrt{2}} 8 = \\log_{2^{\\frac{1}{2}}} 2^3 = \\frac{3}{\\frac{1}{2}} = 6$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{1}{3\\sqrt{2}}\\right)^{-2} = (3\\sqrt{2})^2 = 9\\cdot2 = 18$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = 6 - 18 = \\boxed{-12}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\log_{\\sqrt{2}} 8 = \\log_{2^{\\frac{1}{2}}} 2^3 = 6$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\left(\\frac{1}{3\\sqrt{2}}\\right)^{-2} = (3\\sqrt{2})^2 = 18$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 6 - 18 = \\boxed{-12}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-097', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Fracție de puteri împărțită la puterea unui logaritm',
    statement: 'Calculați valoarea expresiei:\n$$E = \\frac{9^{-3}\\cdot 27^2}{\\left(\\log_{\\sqrt{2}} 2\\right)^{-2}}$$',
    solution: '**Pasul 1.** Calcularea valorii numărătorului: $$9^{-3}\\cdot 27^2 = (3^2)^{-3}\\cdot (3^3)^2 = 3^{-6}\\cdot 3^6 = 3^0 = 1$$\n\n**Pasul 2.** Calcularea valorii logaritmului: $$\\log_{\\sqrt{2}} 2 = \\log_{2^{\\frac{1}{2}}} 2 = 2$$\n\n**Pasul 3.** Calcularea valorii numitorului: $$(\\log_{\\sqrt{2}} 2)^{-2} = 2^{-2} = \\frac{1}{4}$$\n\n**Pasul 4.** Determinarea valorii expresiei, egală cu $4$: $$E = \\frac{1}{\\frac{1}{4}} = \\boxed{4}$$',
    barem: [
      { descriere: "Calcularea valorii numărătorului: $$9^{-3}\\cdot 27^2 = (3^2)^{-3}\\cdot (3^3)^2 = 3^{-6}\\cdot 3^6 = 3^0 = 1$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii logaritmului: $$\\log_{\\sqrt{2}} 2 = \\log_{2^{\\frac{1}{2}}} 2 = 2$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii numitorului: $$(\\log_{\\sqrt{2}} 2)^{-2} = 2^{-2} = \\frac{1}{4}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{1}{\\frac{1}{4}} = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-098', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produs de radicali de ordinul 3 cu radicali conjugați pătratici',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{9-\\sqrt{17}}\\cdot\\sqrt[3]{9+\\sqrt{17}}$$',
    solution: '**Pasul 1.** Aplicarea proprietății radicalilor și a formulei $(a-b)(a+b)=a^2-b^2$:$$E = \\sqrt[3]{(9-\\sqrt{17})(9+\\sqrt{17})} = \\sqrt[3]{9^2 - (\\sqrt{17})^2} = \\sqrt[3]{81-17}$$**Pasul 2.** Calcularea valorii expresiei:$$\\sqrt[3]{64} = 4$$$$\\boxed{4}$$',
    barem: [
      { descriere: "Aplicarea proprietății radicalilor și a formulei $(a-b)(a+b)=a^2-b^2$: $$E = \\sqrt[3]{(9-\\sqrt{17})(9+\\sqrt{17})} = \\sqrt[3]{9^2 - (\\sqrt{17})^2} = \\sqrt[3]{81-17}$$", puncte_maxime: 3 },
      { descriere: "Calcularea valorii expresiei: $$\\sqrt[3]{64} = \\boxed{4}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-099', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza radical 3 minus logaritm în baza 3',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\sqrt{3}} 18 - \\log_3 4$$',
    solution: '**Pasul 1.** Transformarea primului termen al expresiei: $\\log_{\\sqrt{3}} 18 = \\log_{3^{\\frac{1}{2}}} 18 = 2\\log_3 18\n\n**Pasul 2.** Simplificarea expresiei folosind proprietățile logaritmilor: $E = 2\\log_3 18 - \\log_3 4 = \\log_3 18^2 - \\log_3 4 = \\log_3 324 - \\log_3 4 = \\log_3 \\frac{324}{4} = \\log_3 81\n\n**Pasul 3.** Determinarea valorii expresiei, egală cu $4$: $\\log_3 81 = \\boxed{4}$',
    barem: [
      { descriere: "Obținerea egalității $$\\log_{\\sqrt{3}} 18 = 2\\log_3 18$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietăților logaritmilor pentru simplificarea expresiei: $$2\\log_3 18 - \\log_3 4 = \\log_3 18^2 - \\log_3 4 = \\log_3 324 - \\log_3 4 = \\log_3 81$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$\\log_3 81 = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
        {
    id: 'ca-100', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu bază fracție irațională minus inversul unui logaritm',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\frac{\\sqrt{3}}{2}\\right)^{-2} - \\left(\\log_3 27\\right)^{-1}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen al expresiei: $$\\left(\\frac{\\sqrt{3}}{2}\\right)^{-2} = \\left(\\frac{2}{\\sqrt{3}}\\right)^2 = \\frac{4}{3}$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen al expresiei: $$\\log_3 27 = 3 \\Rightarrow \\left(\\log_3 27\\right)^{-1} = 3^{-1} = \\frac{1}{3}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$E = \\frac{4}{3} - \\frac{1}{3} = \\frac{3}{3} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen al expresiei: $$\\left(\\frac{\\sqrt{3}}{2}\\right)^{-2} = \\frac{4}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen al expresiei: $$\\left(\\log_3 27\\right)^{-1} = \\frac{1}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = \\frac{4}{3} - \\frac{1}{3} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-113', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent fracționar minus număr întreg',
    statement: 'Calculați valoarea expresiei:\n$$E = 32^{\\frac{3}{5}} - 8$$',
    solution: '**Pasul 1.** Calcularea valorii termenului $32^{3/5}$.\n$32^{\\frac{3}{5}} = (2^5)^{\\frac{3}{5}} = 2^3 = 8$\n\n**Pasul 2.** Determinarea valorii expresiei.\n$E = 8 - 8 = 0$\n\n$$\\boxed{0}$$',
    barem: [
      { descriere: '$32^{3/5} = (2^5)^{3/5} = 2^3 = 8$', puncte_maxime: 3 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{0}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-114', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Sumă de puteri cu exponenți logaritmici în baze diferite',
    statement: 'Calculați valoarea expresiei:\n$$E = 2^{3+\\log_2 5} + 3^{\\log_9 16}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei: $$2^{3+\\log_2 5} = 2^3\\cdot 2^{\\log_2 5} = 8\\cdot5 = 40$$\n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei: $$3^{\\log_9 16} = 3^{2\\log_3 2} = (3^{\\log_3 2})^2 = 2^2 = 4$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$E = 40 + 4 = \\boxed{44}$$',
    barem: [
      { descriere: "Calcularea primei părți a expresiei: $$2^{3+\\log_2 5} = 2^3\\cdot 2^{\\log_2 5} = 8\\cdot5 = 40$$", puncte_maxime: 2 },
      { descriere: "Calcularea celei de-a doua părți a expresiei: $$3^{\\log_9 16} = 3^{2\\log_3 2} = (3^{\\log_3 2})^2 = 2^2 = 4$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 40 + 4 = \\boxed{44}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-115', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Diferență de puteri cu exponenți logaritmici compuși',
    statement: 'Calculați valoarea expresiei:\n$$E = 2^{2+\\log_4 25} - 2^{\\frac{3}{\\log_5 2}}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei: $$2^{2+\\log_4 25} = 2^{2+\\log_{2^2} 5^2} = 2^{2+\\log_2 5} = 2^2 \\cdot 2^{\\log_2 5} = 4 \\cdot 5 = 20$$\n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei: $$2^{\\frac{3}{\\log_5 2}} = 2^{3\\log_2 5} = (2^{\\log_2 5})^3 = 5^3 = 125$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$E = 20 - 125 = \\boxed{-105}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen al expresiei: $$2^{2+\\log_4 25} = 2^{2+\\log_{2^2} 5^2} = 2^{2+\\log_2 5} = 4 \\cdot 5 = 20$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen al expresiei: $$2^{\\frac{3}{\\log_5 2}} = 2^{3\\log_2 5} = 5^3 = 125$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 20 - 125 = \\boxed{-105}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
        {
    id: 'ca-116', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Produs de două fracții la puteri reciproce',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\frac{14}{3}\\right)^{\\frac{3}{2}}\\cdot\\left(\\frac{7}{6}\\right)^{-1{,}5}$$',
    solution: '**Pasul 1.** Transformarea termenului cu exponent negativ: $$\\left(\\frac{7}{6}\\right)^{-1{,}5} = \\left(\\frac{6}{7}\\right)^{\\frac{3}{2}}$$ \n\n**Pasul 2.** Calcularea valorii expresiei: $$E = \\left(\\frac{14}{3}\\cdot\\frac{6}{7}\\right)^{\\frac{3}{2}} = \\left(\\frac{2\\cdot 7}{3}\\cdot\\frac{2\\cdot 3}{7}\\right)^{\\frac{3}{2}} = (2\\cdot 2)^{\\frac{3}{2}} = 4^{\\frac{3}{2}} = (2^2)^{\\frac{3}{2}} = 2^3 = \\boxed{8}$$',
    barem: [
      { descriere: "Obținerea egalității $$\\left(\\frac{7}{6}\\right)^{-1{,}5} = \\left(\\frac{6}{7}\\right)^{\\frac{3}{2}}$$", puncte_maxime: 1 },
      { descriere: "Aplicarea proprietății înmulțirii puterilor cu același exponent și obținerea expresiei $$\\left(\\frac{14}{3} \\cdot \\frac{6}{7}\\right)^{\\frac{3}{2}} = 4^{\\frac{3}{2}}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$4^{\\frac{3}{2}} = \\boxed{8}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-117', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza 16 plus putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{16} 8 + 2^{-2}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\log_{16} 8 = \\log_{2^4} 2^3 = \\frac{3}{4}$$ \n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$2^{-2} = \\frac{1}{4}$$ \n\n**Pasul 3.** Determinarea valorii expresiei, egală cu $1$: $$E = \\frac{3}{4} + \\frac{1}{4} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\log_{16} 8 = \\log_{2^4} 2^3 = \\frac{3}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$2^{-2} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{3}{4} + \\frac{1}{4} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-118', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere negativă plus radical de ordinul 3 minus număr întreg',
    statement: 'Calculați valoarea expresiei:\n$$E = 2^{-2} + \\sqrt[3]{\\frac{27}{64}} - 2$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen:\n$$2^{-2} = \\frac{1}{4}$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen:\n$$\\sqrt[3]{\\frac{27}{64}} = \\frac{3}{4}$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = \\frac{1}{4} + \\frac{3}{4} - 2 = 1 - 2 = \\boxed{-1}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$2^{-2} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\sqrt[3]{\\frac{27}{64}} = \\frac{3}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{1}{4} + \\frac{3}{4} - 2 = 1 - 2 = \\boxed{-1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-119', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Fracție de radicali și puteri ale lui 3',
    statement: 'Calculați valoarea expresiei:\n$$E = \\frac{\\sqrt[3]{81}}{9^{\\frac{1}{6}}}$$',
    solution: '**Pasul 1.** Calcularea formei exponențiale a numărului $\\sqrt[3]{81}$ în baza $9$.\n$$\\sqrt[3]{81} = \\sqrt[3]{9^2} = (9^2)^{1/3} = 9^{2/3}$$\n\n**Pasul 2.** Simplificarea expresiei prin împărțirea puterilor cu aceeași bază.\n$$E = \\frac{9^{2/3}}{9^{1/6}} = 9^{\\frac{2}{3} - \\frac{1}{6}} = 9^{\\frac{4}{6} - \\frac{1}{6}} = 9^{\\frac{3}{6}} = 9^{\\frac{1}{2}}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei.\n$$9^{1/2} = \\sqrt{9} = 3$$\n$$\\boxed{3}$$',
    barem: [
      { descriere: '$\\sqrt[3]{81} = 9^{2/3}$', puncte_maxime: 2 },
      { descriere: '$9^{2/3} : 9^{1/6} = 9^{1/2}$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{3}$', puncte_maxime: 1 }
    ]
  },
    {
    id: 'ca-120', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Radical de ordinul 4 dintr-un produs cu exponent irațional',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[4]{3^{(\\sqrt{3}-1)^2}\\cdot 9^{\\sqrt{3}}}$$',
    solution: '**Pasul 1.** Calcularea exponentului: $$(\\sqrt{3}-1)^2 = 3 - 2\\sqrt{3} + 1 = 4-2\\sqrt{3}$$\n\n**Pasul 2.** Simplificarea expresiei de sub radical: $$3^{4-2\\sqrt{3}}\\cdot 9^{\\sqrt{3}} = 3^{4-2\\sqrt{3}}\\cdot 3^{2\\sqrt{3}} = 3^{4-2\\sqrt{3}+2\\sqrt{3}} = 3^4 = 81$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\sqrt[4]{81} = \\boxed{3}$$',
    barem: [
      { descriere: "Calcularea exponentului: $$(\\sqrt{3}-1)^2 = 4-2\\sqrt{3}$$", puncte_maxime: 2 },
      { descriere: "Simplificarea expresiei de sub radical: $$3^{4-2\\sqrt{3}}\\cdot 9^{\\sqrt{3}} = 3^4 = 81$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt[4]{81} = \\boxed{3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-121', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical din sumă complexă de puteri cu exponenți fracționari',
    statement: 'Determinați valoarea expresiei:\n$$E = \\sqrt{\\left(\\frac{1}{10}\\right)^{-2} + \\left(16^{\\frac{3}{4}}\\right)^2\\cdot 81^{\\frac{1}{2}}}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $(\\frac{1}{10})^{-2} = 100\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $16^{\\frac{3}{4}} = 8$, deci $(16^{\\frac{3}{4}})^2 = 8^2 = 64$\n\n**Pasul 3.** Calcularea valorii celui de-al treilea termen: $81^{\\frac{1}{2}} = 9$\n\n**Pasul 4.** Substituirea valorilor calculate în expresie și efectuarea înmulțirii: $E = \\sqrt{100 + 64 \\cdot 9} = \\sqrt{100 + 576}$\n\n**Pasul 5.** Efectuarea adunării și extragerea rădăcinii pătrate: $E = \\sqrt{676} = \\boxed{26}$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\left(\\frac{1}{10}\\right)^{-2} = 100$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$16^{\\frac{3}{4}} = 8$$, de unde $$\\left(16^{\\frac{3}{4}}\\right)^2 = 64$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al treilea termen: $$81^{\\frac{1}{2}} = 9$$", puncte_maxime: 1 },
      { descriere: "Substituirea valorilor în expresie, efectuarea calculelor sub radical și determinarea valorii finale a expresiei: $$E = \\sqrt{100 + 64 \\cdot 9} = \\sqrt{676} = \\boxed{26}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-122', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical din diferența a două expresii cu puteri negative',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{\\left(\\frac{27}{64}\\right)^{-\\frac{2}{3}} - \\left(\\frac{3}{\\sqrt{7}}\\right)^{-2}}$$',
    solution: '**Pasul 1.** Calcularea valorii primei expresii: $$\\left(\\frac{27}{64}\\right)^{-\\frac{2}{3}} = \\left(\\left(\\frac{3}{4}\\right)^3\\right)^{-\\frac{2}{3}} = \\left(\\frac{3}{4}\\right)^{-2} = \\left(\\frac{4}{3}\\right)^2 = \\frac{16}{9}$$**Pasul 2.** Calcularea valorii celei de-a doua expresii: $$\\left(\\frac{3}{\\sqrt{7}}\\right)^{-2} = \\left(\\frac{\\sqrt{7}}{3}\\right)^2 = \\frac{7}{9}$$**Pasul 3.** Determinarea valorii finale a expresiei: $$E = \\sqrt{\\frac{16}{9} - \\frac{7}{9}} = \\sqrt{\\frac{9}{9}} = \\sqrt{1} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii primei expresii: $$\\left(\\frac{27}{64}\\right)^{-\\frac{2}{3}} = \\frac{16}{9}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celei de-a doua expresii: $$\\left(\\frac{3}{\\sqrt{7}}\\right)^{-2} = \\frac{7}{9}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = \\sqrt{\\frac{16}{9} - \\frac{7}{9}} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-123', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm minus radical dintr-un zecimal',
    statement: 'Calculați valoarea expresiei:\n$$E = 3^{\\log_{27} 8} - \\sqrt[3]{0{,}027}$$',
    solution: '**Pasul 1.** Calcularea primului termen al expresiei:$$3^{\\log_{27} 8} = 3^{\\log_{3^3} 2^3} = 3^{\\log_3 2} = 2$$**Pasul 2.** Calcularea celui de-al doilea termen al expresiei:$$\\sqrt[3]{0{,}027} = \\sqrt[3]{\\frac{27}{1000}} = \\frac{3}{10}$$**Pasul 3.** Determinarea valorii finale a expresiei:$$E = 2 - \\frac{3}{10} = 2 - 0{,}3 = \\boxed{1{,}7}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen al expresiei: $$3^{\\log_{27} 8} = 3^{\\log_{3^3} 2^3} = 3^{\\log_3 2} = 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen al expresiei: $$\\sqrt[3]{0{,}027} = \\sqrt[3]{\\frac{27}{1000}} = \\frac{3}{10}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 2 - \\frac{3}{10} = 2 - 0{,}3 = \\boxed{1{,}7}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-124', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Media aritmetică a două expresii combinate',
    statement: 'Calculați media aritmetică a numerelor $a$ și $b$:\n$$a = \\sqrt{81}+\\sqrt[3]{-64}+16^{\\frac{3}{4}}, \\quad b = \\log_3 27 - \\sqrt{6\\tfrac{1}{4}} + 3^{\\log_3\\frac{1}{2}}$$\n$$E = \\dfrac{a+b}{2}$$',
    solution: '**Pasul 1.** Calcularea valorii numărului $a$:\n$$a = \\sqrt{81}+\\sqrt[3]{-64}+16^{\\frac{3}{4}} = 9 + (-4) + (2^4)^{\\frac{3}{4}} = 9 - 4 + 2^3 = 9 - 4 + 8 = 13$$\n\n**Pasul 2.** Calcularea valorii numărului $b$:\n$$b = \\log_3 27 - \\sqrt{6\\tfrac{1}{4}} + 3^{\\log_3\\frac{1}{2}} = 3 - \\sqrt{\\frac{25}{4}} + \\frac{1}{2} = 3 - \\frac{5}{2} + \\frac{1}{2} = 3 - \\frac{4}{2} = 3 - 2 = 1$$\n\n**Pasul 3.** Calcularea mediei aritmetice a numerelor $a$ și $b$:\n$$E = \\frac{a+b}{2} = \\frac{13+1}{2} = \\frac{14}{2} = \\boxed{7}$$',
    barem: [
      { descriere: "Calcularea valorii numărului $a$:\n$$a = \\sqrt{81}+\\sqrt[3]{-64}+16^{\\frac{3}{4}} = 9 - 4 + 8 = 13$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii numărului $b$:\n$$b = \\log_3 27 - \\sqrt{6\\tfrac{1}{4}} + 3^{\\log_3\\frac{1}{2}} = 3 - \\frac{5}{2} + \\frac{1}{2} = 1$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii mediei aritmetice $E$:\n$$E = \\frac{a+b}{2} = \\frac{13+1}{2} = \\boxed{7}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-125', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm zecimal cu coeficient plus logaritm în baza 0,1',
    statement: 'Calculați valoarea expresiei:\n$$E = \\frac{1}{2}\\lg 36 + \\log_{0{,}1} 60$$',
    solution: '**Pasul 1.** Simplificarea primului termen: $$\\frac{1}{2}\\lg 36 = \\lg 36^{1/2} = \\lg \\sqrt{36} = \\lg 6$$\n\n**Pasul 2.** Transformarea celui de-al doilea termen: $$\\log_{0{,}1} 60 = \\log_{10^{-1}} 60 = -\\lg 60$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\lg 6 - \\lg 60 = \\lg \\frac{6}{60} = \\lg \\frac{1}{10} = -1$$$$\\boxed{-1}$$',
    barem: [
      { descriere: "Simplificarea primului termen: $$\\frac{1}{2}\\lg 36 = \\lg 6$$", puncte_maxime: 2 },
      { descriere: "Transformarea celui de-al doilea termen: $$\\log_{0{,}1} 60 = -\\lg 60$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\lg 6 - \\lg 60 = \\lg \\frac{1}{10} = \\boxed{-1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-126', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm plus logaritmi — verificare pătrat perfect',
    statement: 'Arătați că numărul $a$ este un pătrat perfect:\n$$a = 4^{\\log_2\\sqrt{7}} + \\log_5 75 - \\log_5 3$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei:\n$$4^{\\log_2\\sqrt{7}} = (2^2)^{\\log_2\\sqrt{7}} = 2^{2\\log_2\\sqrt{7}} = 2^{\\log_2(\\sqrt{7})^2} = 2^{\\log_2 7} = 7$$\n\n**Pasul 2.** Calcularea diferenței de logaritmi:\n$$\\log_5 75 - \\log_5 3 = \\log_5 \\frac{75}{3} = \\log_5 25 = 2$$\n\n**Pasul 3.** Determinarea valorii lui $a$ și demonstrarea că este un pătrat perfect:\n$$a = 7 + 2 = 9 = 3^2 \\Rightarrow \\boxed{a = 9 \\text{ este pătrat perfect}}$$',
    barem: [
      { descriere: "Calcularea primei părți a expresiei: $$4^{\\log_2\\sqrt{7}} = (2^2)^{\\log_2\\sqrt{7}} = 2^{\\log_2 7} = 7$$", puncte_maxime: 2 },
      { descriere: "Calcularea diferenței de logaritmi: $$\\log_5 75 - \\log_5 3 = \\log_5 \\frac{75}{3} = \\log_5 25 = 2$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii lui $a$ și demonstrarea că este un pătrat perfect: $$a = 7 + 2 = 9 = 3^2 \\Rightarrow \\boxed{a = 9 \\text{ este pătrat perfect}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-127', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Sumă de puteri cu exponenți ce conțin logaritmi',
    statement: 'Calculați valoarea expresiei:\n$$a = 49^{1-\\log_7 2} + 5^{-\\log_5 4}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen al expresiei:\n$$49^{1-\\log_7 2} = 7^2\\cdot(7^{\\log_7 2})^{-2} = 49\\cdot2^{-2} = \\frac{49}{4}$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen al expresiei:\n$$5^{-\\log_5 4} = 4^{-1} = \\frac{1}{4}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei:\n$$a = \\frac{49}{4} + \\frac{1}{4} = \\frac{50}{4} = \\boxed{\\frac{25}{2}}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen al expresiei: $$49^{1-\\log_7 2} = 7^2\\cdot(7^{\\log_7 2})^{-2} = 49\\cdot2^{-2} = \\frac{49}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen al expresiei: $$5^{-\\log_5 4} = 4^{-1} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$a = \\frac{49}{4} + \\frac{1}{4} = \\frac{50}{4} = \\boxed{\\frac{25}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-128', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza radical minus număr întreg',
    statement: 'Determinați valoarea expresiei:\n$$E = \\log_{\\sqrt{3}} 9 - 9$$',
    solution: '**Pasul 1.** Calcularea valorii logaritmului: $$\\log_{\\sqrt{3}} 9 = \\log_{3^{\\frac{1}{2}}} 3^2 = \\frac{2}{\\frac{1}{2}} = 4$$\n\n**Pasul 2.** Determinarea valorii expresiei: $$E = 4 - 9 = \\boxed{-5}$$',
    barem: [
      { descriere: "Calcularea valorii logaritmului: $$\\log_{\\sqrt{3}} 9 = \\log_{3^{\\frac{1}{2}}} 3^2 = \\frac{2}{\\frac{1}{2}} = 4$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$E = 4 - 9 = \\boxed{-5}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-129', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Fracție minus putere cu exponent rațional negativ',
    statement: 'Determinați valoarea expresiei:\n$$E = \\frac{7}{8} - 16^{-\\frac{3}{4}}$$',
    solution: '**Pasul 1.** Calcularea valorii termenului $16^{-\\frac{3}{4}}$:\n$$16^{-\\frac{3}{4}} = (2^4)^{-\\frac{3}{4}} = 2^{-3} = \\frac{1}{8}$$\n\n**Pasul 2.** Determinarea valorii expresiei $E$:\n$$E = \\frac{7}{8} - \\frac{1}{8} = \\frac{6}{8} = \\boxed{\\frac{3}{4}}$$',
    barem: [
      { descriere: "Calcularea valorii termenului $$16^{-\\frac{3}{4}} = (2^4)^{-\\frac{3}{4}} = 2^{-3} = \\frac{1}{8}$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei $$E = \\frac{7}{8} - \\frac{1}{8} = \\frac{6}{8} = \\boxed{\\frac{3}{4}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-130', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Fracție de radical de ordinul 5 și putere negativă',
    statement: 'Determinați valoarea expresiei:\n$$E = \\frac{\\sqrt[5]{625}}{25^{-\\frac{1}{10}}}$$',
    solution: '**Pasul 1.** Transformarea radicalului și a puterii în puteri ale bazei 5:$$\\sqrt[5]{625} = 5^{\\frac{4}{5}}$$ $$25^{-\\frac{1}{10}} = 5^{-\\frac{1}{5}}$$ \n\n**Pasul 2.** Calcularea valorii expresiei:$$E = \\frac{5^{\\frac{4}{5}}}{5^{-\\frac{1}{5}}} = 5^{\\frac{4}{5}+\\frac{1}{5}} = 5^1 = \\boxed{5}$$',
    barem: [
      { descriere: "Scrierea radicalului ca putere cu baza 5: $$\\sqrt[5]{625} = 5^{\\frac{4}{5}}$$", puncte_maxime: 2 },
      { descriere: "Scrierea puterii ca putere cu baza 5: $$25^{-\\frac{1}{10}} = 5^{-\\frac{1}{5}}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii expresiei: $$E = \\frac{5^{\\frac{4}{5}}}{5^{-\\frac{1}{5}}} = 5^{\\frac{4}{5}+\\frac{1}{5}} = 5^1 = \\boxed{5}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-131', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere minus putere negativă a inversului unui logaritm',
    statement: 'Determinați valoarea expresiei:\n$$E = 81^{\\frac{3}{4}} - \\left(\\frac{1}{\\log_3 27}\\right)^{-3}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$81^{\\frac{3}{4}} = (3^4)^{\\frac{3}{4}} = 3^3 = 27$$ \n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\log_3 27 = 3 \\Rightarrow \\frac{1}{\\log_3 27} = \\frac{1}{3} \\Rightarrow \\left(\\frac{1}{\\log_3 27}\\right)^{-3} = \\left(\\frac{1}{3}\\right)^{-3} = 3^3 = 27$$ \n\n**Pasul 3.** Determinarea valorii expresiei, egală cu $0$: $$E = 27 - 27 = \\boxed{0}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$81^{\\frac{3}{4}} = (3^4)^{\\frac{3}{4}} = 27$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\log_3 27 = 3 \\Rightarrow \\left(\\frac{1}{\\log_3 27}\\right)^{-3} = 27$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-132', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza 9 dintr-un radical minus număr zecimal',
    statement: 'Determinați valoarea expresiei:\n$$E = \\log_9\\sqrt{27} - 0{,}75$$',
    solution: '**Pasul 1.** Calcularea valorii termenului logaritmic: $$\\log_9\\sqrt{27} = \\log_{3^2} 3^{\\frac{3}{2}} = \\frac{3}{4}$$\n\n**Pasul 2.** Determinarea valorii expresiei, egală cu $0$: $$E = \\frac{3}{4} - 0{,}75 = \\frac{3}{4} - \\frac{3}{4} = \\boxed{0}$$',
    barem: [
      { descriere: "Calcularea valorii termenului logaritmic: $$\\log_9\\sqrt{27} = \\log_{3^2} 3^{\\frac{3}{2}} = \\frac{3}{4}$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{0}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-133', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical din diferența a două puteri',
    statement: 'Determinați valoarea expresiei:\n$$E = \\sqrt{\\left(\\frac{1}{13}\\right)^{-2} - 125^{\\frac{2}{3}}}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei: $$\\left(\\frac{1}{13}\\right)^{-2} = 13^2 = 169$$\n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei: $$125^{\\frac{2}{3}} = (5^3)^{\\frac{2}{3}} = 5^2 = 25$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\sqrt{169-25} = \\sqrt{144} = \\boxed{12}$$',
    barem: [
      { descriere: "Calcularea primei părți a expresiei: $$\\left(\\frac{1}{13}\\right)^{-2} = 169$$", puncte_maxime: 2 },
      { descriere: "Calcularea celei de-a doua părți a expresiei: $$125^{\\frac{2}{3}} = 25$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt{169-25} = \\sqrt{144} = \\boxed{12}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-134', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza 36 dintr-o putere minus putere negativă',
    statement: 'Determinați valoarea expresiei:\n$$E = \\log_{36} 216^{\\frac{1}{2}} - 2^{-2}$$',
    solution: '**Pasul 1.** Simplificarea primului termen al expresiei:$$\\log_{36} 216^{\\frac{1}{2}} = \\log_{6^2} (6^3)^{\\frac{1}{2}} = \\log_{6^2} 6^{\\frac{3}{2}} = \\frac{3}{4}$$**Pasul 2.** Calcularea celui de-al doilea termen al expresiei:$$2^{-2} = \\frac{1}{4}$$**Pasul 3.** Determinarea valorii finale a expresiei:$$E = \\frac{3}{4} - \\frac{1}{4} = \\boxed{\\dfrac{1}{2}}$$',
    barem: [
      { descriere: "Simplificarea primului termen și obținerea: $$\\log_{36} 216^{\\frac{1}{2}} = \\log_{6^2} 6^{\\frac{3}{2}} = \\frac{3}{4}$$", puncte_maxime: 3 },
      { descriere: "Calcularea celui de-al doilea termen al expresiei: $$2^{-2} = \\frac{1}{4}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = \\frac{3}{4} - \\frac{1}{4} = \\boxed{\\frac{1}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-135', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm plus logaritm în baza 1/5',
    statement: 'Determinați valoarea expresiei:\n$$E = 9^{\\log_3 7} + \\log_{\\frac{1}{5}} 125$$',
    solution: '**Pasul 1.** Calcularea primului termen al expresiei: $$9^{\\log_3 7} = (3^2)^{\\log_3 7} = (3^{\\log_3 7})^2 = 7^2 = 49$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen al expresiei: $$\\log_{\\frac{1}{5}} 125 = \\log_{5^{-1}} 5^3 = \\frac{3}{-1} = -3$$\n\n**Pasul 3.** Determinarea valorii expresiei, egală cu $46$: $$E = 49 + (-3) = \\boxed{46}$$',
    barem: [
      { descriere: "Calcularea primului termen al expresiei: $$9^{\\log_3 7} = (3^2)^{\\log_3 7} = 49$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen al expresiei: $$\\log_{\\frac{1}{5}} 125 = \\log_{5^{-1}} 5^3 = -3$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei, egală cu $$\\boxed{46}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-136', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical din sumă de putere fracționară și logaritm negativ',
    statement: 'Determinați valoarea expresiei:\n$$E = \\sqrt{64^{\\frac{1}{3}} + \\log_2 \\frac{1}{16}}$$',
    solution: '**Pasul 1.** Calcularea valorii primei componente: $$64^{\\frac{1}{3}} = 4$$\n\n**Pasul 2.** Calcularea valorii celei de-a doua componente: $$\\log_2 \\frac{1}{16} = \\log_2 2^{-4} = -4$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\sqrt{4+(-4)} = \\sqrt{0} = \\boxed{0}$$',
    barem: [
      { descriere: "Calcularea valorii primei componente: $$64^{\\frac{1}{3}} = 4$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celei de-a doua componente: $$\\log_2 \\frac{1}{16} = -4$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt{4 + (-4)} = \\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-137', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm plus putere negativă — verificare număr întreg',
    statement: 'Arătați că numărul $a$ este întreg:\n$$a = \\log_{16} 64 + 8^{-\\frac{1}{3}}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$\\log_{16} 64 = \\log_{2^4} 2^6 = \\frac{6}{4} = \\frac{3}{2}$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$8^{-\\frac{1}{3}} = (2^3)^{-\\frac{1}{3}} = 2^{-1} = \\frac{1}{2}$$\n\n**Pasul 3.** Determinarea valorii expresiei $a$ și verificarea că este un număr întreg: $$a = \\frac{3}{2} + \\frac{1}{2} = \\boxed{2 \\in \\mathbb{Z}}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\log_{16} 64 = \\log_{2^4} 2^6 = \\frac{3}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$8^{-\\frac{1}{3}} = (2^3)^{-\\frac{1}{3}} = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei $a$ și verificarea că este un număr întreg: $$a = \\frac{3}{2} + \\frac{1}{2} = \\boxed{2 \\in \\mathbb{Z}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-138', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical dintr-un pătrat cu radical minus radical și număr întreg',
    statement: 'Determinați valoarea expresiei:\n$$E = \\sqrt{(\\sqrt{3}-1)^2} - \\sqrt{27} + 1$$',
    solution: '**Pasul 1.** Simplificarea primului termen: $$\\sqrt{(\\sqrt{3}-1)^2} = |\\sqrt{3}-1| = \\sqrt{3}-1 \\quad (\\text{deoarece }\\sqrt{3}>1)$$\n\n**Pasul 2.** Simplificarea celui de-al doilea termen: $$\\sqrt{27} = 3\\sqrt{3}$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\sqrt{3}-1 - 3\\sqrt{3} + 1 = \\boxed{-2\\sqrt{3}}$$',
    barem: [
      { descriere: "Simplificarea primului termen: $$\\sqrt{(\\sqrt{3}-1)^2} = |\\sqrt{3}-1| = \\sqrt{3}-1$$", puncte_maxime: 2 },
      { descriere: "Simplificarea celui de-al doilea termen: $$\\sqrt{27} = 3\\sqrt{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt{3}-1 - 3\\sqrt{3} + 1 = \\boxed{-2\\sqrt{3}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-139', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-un produs cu exponent irațional de baza 2',
    statement: 'Determinați valoarea expresiei:\n$$E = \\sqrt[3]{2^{(\\sqrt{2}-1)^2}\\cdot 4^{\\sqrt{2}}}$$',
    solution: '**Pasul 1.** Calcularea pătratului binomului:$$(\\sqrt{2}-1)^2 = 2 - 2\\sqrt{2} + 1 = 3 - 2\\sqrt{2}$$\n\n**Pasul 2.** Transformarea factorului $4^{\\sqrt{2}}$ într-o putere cu baza 2:$$4^{\\sqrt{2}} = (2^2)^{\\sqrt{2}} = 2^{2\\sqrt{2}}$$\n\n**Pasul 3.** Efectuarea produsului puterilor cu aceeași bază:$$2^{3-2\\sqrt{2}}\\cdot 2^{2\\sqrt{2}} = 2^{(3-2\\sqrt{2}) + 2\\sqrt{2}} = 2^3 = 8$$\n\n**Pasul 4.** Determinarea valorii expresiei:$$E = \\sqrt[3]{8} = \\boxed{2}$$',
    barem: [
      { descriere: "Calcularea pătratului binomului: $$(\\sqrt{2}-1)^2 = 3 - 2\\sqrt{2}$$", puncte_maxime: 1 },
      { descriere: "Scrierea factorului $$4^{\\sqrt{2}}$$ ca putere cu baza 2: $$4^{\\sqrt{2}} = 2^{2\\sqrt{2}}$$", puncte_maxime: 1 },
      { descriere: "Efectuarea produsului puterilor cu aceeași bază: $$2^{3-2\\sqrt{2}}\\cdot 2^{2\\sqrt{2}} = 2^3 = 8$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt[3]{8} = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-140', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm dintr-o funcție trigonometrică',
    statement: 'Determinați valoarea expresiei:\n$$E = 3^{\\log_{\\sqrt{3}} \\text{tg}\\,60^\\circ}$$',
    solution: '**Pasul 1.** Calcularea valorii tangentei: $$\\text{tg}\\,60^\\circ = \\sqrt{3}$$\n\n**Pasul 2.** Calcularea valorii logaritmului: $$\\log_{\\sqrt{3}} \\sqrt{3} = 1$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = 3^1 = \\boxed{3}$$',
    barem: [
      { descriere: "Calcularea valorii tangentei: $$\\text{tg}\\,60^\\circ = \\sqrt{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii logaritmului: $$\\log_{\\sqrt{3}} \\sqrt{3} = 1$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 3^1 = \\boxed{3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-141', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Putere cu exponent sumă de inversul unui logaritm și 1',
    statement: 'Determinați valoarea expresiei:\n$$E = 8^{\\frac{1}{\\log_5 4}+1}$$',
    solution: '**Pasul 1.** Aplicarea formulei de schimbare a bazei logaritmului:$$\\frac{1}{\\log_5 4} = \\log_4 5$$\n\n**Pasul 2.** Simplificarea exponentului:$$\\log_4 5 + 1 = \\log_4 5 + \\log_4 4 = \\log_4 (5 \\cdot 4) = \\log_4 20$$\n\n**Pasul 3.** Calcularea valorii expresiei:$$E = 8^{\\log_4 20} = (4^{3/2})^{\\log_4 20} = (4^{\\log_4 20})^{3/2} = 20^{3/2} = 20\\sqrt{20} = \\boxed{40\\sqrt{5}}$$',
    barem: [
      { descriere: "Aplicarea formulei de schimbare a bazei logaritmului: $$\\frac{1}{\\log_5 4} = \\log_4 5$$", puncte_maxime: 1 },
      { descriere: "Simplificarea exponentului: $$\\log_4 5 + 1 = \\log_4 20$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii expresiei: $$E = 8^{\\log_4 20} = \\boxed{40\\sqrt{5}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
        {
    id: 'ca-142', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Sumă de radicali de ordinul 3 la puteri fracționare',
    statement: 'Determinați valoarea expresiei:\n$$E = \\left(\\sqrt[3]{81}\\right)^{\\frac{3}{2}} + \\left(\\sqrt[3]{4}\\right)^{\\frac{9}{2}}$$',
    solution: '**Pasul 1.** Calcularea primului termen: $$\\left(\\sqrt[3]{81}\\right)^{\\frac{3}{2}} = (3^{\\frac{4}{3}})^{\\frac{3}{2}} = 3^2 = 9$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen: $$\\left(\\sqrt[3]{4}\\right)^{\\frac{9}{2}} = (2^{\\frac{2}{3}})^{\\frac{9}{2}} = 2^3 = 8$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = 9 + 8 = \\boxed{17}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\left(\\sqrt[3]{81}\\right)^{\\frac{3}{2}} = (3^{\\frac{4}{3}})^{\\frac{3}{2}} = 3^2 = 9$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\left(\\sqrt[3]{4}\\right)^{\\frac{9}{2}} = (2^{\\frac{2}{3}})^{\\frac{9}{2}} = 2^3 = 8$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 9 + 8 = \\boxed{17}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-143', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere negativă a fracției minus putere cu exponent fracționar',
    statement: 'Determinați valoarea expresiei:\n$$E = \\left(-\\frac{1}{5}\\right)^{-2} - 125^{\\frac{2}{3}}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei:$$\\left(-\\frac{1}{5}\\right)^{-2} = (-5)^2 = 25$$\n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei:$$125^{\\frac{2}{3}} = (5^3)^{\\frac{2}{3}} = 5^2 = 25$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei:$$E = 25 - 25 = \\boxed{0}$$',
    barem: [
      { descriere: "Calcularea primei părți a expresiei: $$\\left(-\\frac{1}{5}\\right)^{-2} = (-5)^2 = 25$$", puncte_maxime: 2 },
      { descriere: "Calcularea celei de-a doua părți a expresiei: $$125^{\\frac{2}{3}} = (5^3)^{\\frac{2}{3}} = 5^2 = 25$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 25 - 25 = \\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
        {
    id: 'ca-144', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical din sumă de putere fracționară și putere negativă a fracției',
    statement: 'Determinați valoarea expresiei:\n$$E = \\sqrt{81^{\\frac{3}{4}} + \\left(\\frac{1}{3}\\right)^{-2}}$$',
    solution: '**Pasul 1.** Calcularea valorilor termenilor din expresie: $$81^{\\frac{3}{4}} = 27, \\quad \\left(\\frac{1}{3}\\right)^{-2} = 9$$\n\n**Pasul 2.** Determinarea valorii expresiei: $$E = \\sqrt{27+9} = \\sqrt{36} = \\boxed{6}$$',
    barem: [
      { descriere: "Calcularea valorilor termenilor din expresie: $$81^{\\frac{3}{4}} = 27$$ și $$\\left(\\frac{1}{3}\\right)^{-2} = 9$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt{27+9} = \\sqrt{36} = \\boxed{6}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-145', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent ce conține logaritm — verificare pătrat perfect',
    statement: 'Arătați că valoarea expresiei $25^{1+\\log_5 2}$ este un pătrat perfect.',
    solution: '**Pasul 1.** Aplicarea proprietății $a^{x+y} = a^x \\cdot a^y$:\n$$25^{1+\\log_5 2} = 25 \\cdot 25^{\\log_5 2}$$\n\n**Pasul 2.** Transformarea bazei și aplicarea proprietății $(a^x)^y = a^{xy}$:\n$$25 \\cdot 25^{\\log_5 2} = 25 \\cdot (5^2)^{\\log_5 2} = 25 \\cdot (5^{\\log_5 2})^2$$\n\n**Pasul 3.** Aplicarea proprietății $a^{\\log_a b} = b$ și calculul valorii:\n$$25 \\cdot (5^{\\log_5 2})^2 = 25 \\cdot 2^2 = 25 \\cdot 4 = 100$$\n\n**Pasul 4.** Concluzia că valoarea obținută este un pătrat perfect:\n$$\\boxed{100 = 10^2 \\text{ este pătrat perfect}}$$',
    barem: [
      { descriere: "Aplicarea proprietății puterii $a^{x+y} = a^x \\cdot a^y$ pentru a scrie expresia sub forma $$25 \\cdot 25^{\\log_5 2}$$", puncte_maxime: 1 },
      { descriere: "Scrierea bazei $25 = 5^2$ și aplicarea proprietăților puterilor pentru a obține $$25 \\cdot (5^{\\log_5 2})^2$$", puncte_maxime: 2 },
      { descriere: "Aplicarea identității logaritmice $a^{\\log_a b} = b$ și calcularea valorii expresiei, obținând $100$", puncte_maxime: 1 },
      { descriere: "Formularea concluziei că valoarea obținută este un pătrat perfect: $$\\boxed{100 = 10^2 \\text{ este pătrat perfect}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-146', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Media aritmetică a doi logaritmi cu argumente conjugate',
    statement: 'Calculați media aritmetică a numerelor $a$ și $b$:\n$$E = \\dfrac{a+b}{2}, \\quad a = \\log_2(6-2\\sqrt{5}), \\quad b = \\log_2(6+2\\sqrt{5})$$',
    solution: '**Pasul 1.** Calcularea sumei $a+b$:$$a+b = \\log_2(6-2\\sqrt{5}) + \\log_2(6+2\\sqrt{5}) = \\log_2[(6-2\\sqrt{5})(6+2\\sqrt{5})] = \\log_2[36-20] = \\log_2 16 = 4$$\n\n**Pasul 2.** Determinarea mediei aritmetice $E$:$$E = \\frac{a+b}{2} = \\frac{4}{2} = 2$$\n\n$$\\boxed{2}$$',
    barem: [
      { descriere: "Aplicarea proprietății sumei logaritmilor cu aceeași bază: $$a+b = \\log_2[(6-2\\sqrt{5})(6+2\\sqrt{5})]$$", puncte_maxime: 2 },
      { descriere: "Efectuarea calculelor sub logaritm și determinarea valorii sumei: $$\\log_2(36-20) = \\log_2 16 = 4$$", puncte_maxime: 2 },
      { descriere: "Determinarea mediei aritmetice $E$: $$E = \\frac{4}{2} = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-147', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm în baza 36 plus logaritm în baza 3',
    statement: 'Calculați valoarea expresiei:\n$$E = 6^{\\log_{36} 49} + \\log_3 27$$',
    solution: '**Pasul 1.** Transformarea bazei logaritmului: $$\\log_{36} 49 = \\log_{6^2} 7^2 = \\log_6 7$$\n\n**Pasul 2.** Calcularea valorii primului termen al expresiei: $$6^{\\log_6 7} = 7$$\n\n**Pasul 3.** Calcularea valorii celui de-al doilea termen al expresiei: $$\\log_3 27 = 3$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei: $$E = 7 + 3 = \\boxed{10}$$',
    barem: [
      { descriere: "Transformarea bazei logaritmului: $$\\log_{36} 49 = \\log_{6^2} 7^2 = \\log_6 7$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii primului termen al expresiei: $$6^{\\log_6 7} = 7$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al doilea termen al expresiei: $$\\log_3 27 = 3$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 7 + 3 = \\boxed{10}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-101', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Fracție de puteri ale lui 3 cu exponenți negativi și fracționari',
    statement: 'Calculați valoarea expresiei:\n$$E = \\frac{9^{-2}\\cdot 81^{\\frac{3}{4}}}{\\left(\\dfrac{1}{3}\\right)^{-1}}$$',
    solution: '**Pasul 1.** Simplificarea termenilor din numărător: $9^{-2} = 3^{-4}$ și $81^{\\frac{3}{4}} = (3^4)^{\\frac{3}{4}} = 3^3\n\n**Pasul 2.** Simplificarea termenului din numitor: $\\left(\\frac{1}{3}\\right)^{-1} = 3\n\n**Pasul 3.** Substituirea valorilor și calcularea expresiei: $E = \\frac{3^{-4}\\cdot 3^3}{3} = \\frac{3^{-1}}{3} = 3^{-2} = \\boxed{\\dfrac{1}{9}}$',
    barem: [
      { descriere: "Simplificarea termenilor din numărător: $$9^{-2} = 3^{-4}$$ și $$81^{\\frac{3}{4}} = 3^3$$", puncte_maxime: 2 },
      { descriere: "Simplificarea termenului din numitor: $$\\left(\\frac{1}{3}\\right)^{-1} = 3$$", puncte_maxime: 1 },
      { descriere: "Substituirea valorilor și determinarea valorii expresiei: $$E = \\frac{3^{-4}\\cdot 3^3}{3} = \\boxed{\\frac{1}{9}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-102', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza radical 3 minus logaritm în baza 9 al unei puteri',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\sqrt{3}} 24 - \\log_9 4^6$$',
    solution: '**Pasul 1.** Transformarea primului termen al expresiei: $$\\log_{\\sqrt{3}} 24 = 2\\log_3 24$$\n\n**Pasul 2.** Transformarea celui de-al doilea termen al expresiei: $$\\log_9 4^6 = \\frac{6\\log_3 4}{2} = 3\\log_3 4$$\n\n**Pasul 3.** Calcularea valorii expresiei: $$E = 2\\log_3 24 - 3\\log_3 4 = \\log_3 24^2 - \\log_3 4^3 = \\log_3 \\frac{576}{64} = \\log_3 9 = \\boxed{2}$$',
    barem: [
      { descriere: "Transformarea primului termen al expresiei: $$\\log_{\\sqrt{3}} 24 = 2\\log_3 24$$", puncte_maxime: 2 },
      { descriere: "Transformarea celui de-al doilea termen al expresiei: $$\\log_9 4^6 = \\frac{6\\log_3 4}{2} = 3\\log_3 4$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii expresiei: $$E = 2\\log_3 24 - 3\\log_3 4 = \\log_3 24^2 - \\log_3 4^3 = \\log_3 \\frac{576}{64} = \\log_3 9 = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-103', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produs de radicali conjugați cu radicali în interior',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{7+2\\sqrt{10}}\\cdot\\sqrt{7-2\\sqrt{10}}$$',
    solution: '**Pasul 1.** Aplicarea proprietății radicalilor și a formulei diferenței de pătrate pentru a simplifica expresia sub radical:$$E = \\sqrt{(7+2\\sqrt{10})(7-2\\sqrt{10})} = \\sqrt{7^2 - (2\\sqrt{10})^2} = \\sqrt{49 - 4 \\cdot 10} = \\sqrt{49 - 40} = \\sqrt{9}$$ \n\n**Pasul 2.** Calcularea valorii finale a expresiei:$$E = 3$$\\boxed{3}',
    barem: [
      { descriere: "Aplicarea proprietății radicalilor și a formulei diferenței de pătrate pentru a simplifica expresia sub radical: $$E = \\sqrt{(7+2\\sqrt{10})(7-2\\sqrt{10})} = \\sqrt{7^2 - (2\\sqrt{10})^2} = \\sqrt{49 - 40} = \\sqrt{9}$$", puncte_maxime: 3 },
      { descriere: "Calcularea valorii finale a expresiei: $$E = \\boxed{3}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-104', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm iterativ plus logaritm dintr-un radical',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_4\\!\\left(\\log_9 81\\right) + \\log_3\\sqrt{3}$$',
    solution: '**Pasul 1.** Calcularea valorii logaritmului interior: $$\\log_9 81 = \\log_{3^2} 3^4 = 2$$\n\n**Pasul 2.** Calcularea valorii primului termen: $$\\log_4 2 = \\log_{2^2} 2 = \\frac{1}{2}$$\n\n**Pasul 3.** Calcularea valorii celui de-al doilea termen: $$\\log_3\\sqrt{3} = \\frac{1}{2}$$\n\n**Pasul 4.** Determinarea valorii expresiei: $$E = \\frac{1}{2} + \\frac{1}{2} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii logaritmului interior: $$\\log_9 81 = \\log_{3^2} 3^4 = 2$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii primului termen: $$\\log_4 2 = \\log_{2^2} 2 = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\log_3\\sqrt{3} = \\frac{1}{2}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{1}{2} + \\frac{1}{2} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-105', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferență de logaritmi în baza 3 plus putere cu bază fracție irațională',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_3 54 - \\log_3 6 + \\left(\\frac{1}{\\sqrt{2}}\\right)^{-2}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei: $$\\log_3 54 - \\log_3 6 = \\log_3 \\frac{54}{6} = \\log_3 9 = 2$$\n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei: $$\\left(\\frac{1}{\\sqrt{2}}\\right)^{-2} = (\\sqrt{2})^2 = 2$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$E = 2 + 2 = \\boxed{4}$$',
    barem: [
      { descriere: "Calcularea diferenței de logaritmi: $$\\log_3 54 - \\log_3 6 = \\log_3 9 = 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea puterii: $$\\left(\\frac{1}{\\sqrt{2}}\\right)^{-2} = (\\sqrt{2})^2 = 2$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 2 + 2 = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-106', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Radical din sumă de puteri cu exponenți logaritmici',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{25^{\\frac{1}{2}\\log_5 12} + 7^{2\\log_7 2}}$$',
    solution: '**Pasul 1.** Calcularea primei componente a sumei de sub radical:$$25^{\\frac{1}{2}\\log_5 12} = (5^2)^{\\frac{1}{2}\\log_5 12} = 5^{\\log_5 12} = 12$$**Pasul 2.** Calcularea celei de-a doua componente a sumei de sub radical:$$7^{2\\log_7 2} = \\left(7^{\\log_7 2}\\right)^2 = 2^2 = 4$$**Pasul 3.** Determinarea valorii expresiei $E$:$$E = \\sqrt{12+4} = \\sqrt{16} = \\boxed{4}$$',
    barem: [
      { descriere: "Calcularea primei componente a sumei de sub radical: $$25^{\\frac{1}{2}\\log_5 12} = (5^2)^{\\frac{1}{2}\\log_5 12} = 5^{\\log_5 12} = 12$$", puncte_maxime: 2 },
      { descriere: "Calcularea celei de-a doua componente a sumei de sub radical: $$7^{2\\log_7 2} = \\left(7^{\\log_7 2}\\right)^2 = 2^2 = 4$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt{12+4} = \\sqrt{16} = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-107', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produs de radicali de ordinul 4 cu radicali conjugați',
    statement: 'Aflați valoarea expresiei:\n$$E = \\sqrt[4]{7-\\sqrt{33}}\\cdot\\sqrt[4]{7+\\sqrt{33}}$$',
    solution: '**Pasul 1.** Combinarea termenilor sub un singur radical:$$E = \\sqrt[4]{(7-\\sqrt{33})(7+\\sqrt{33})}$$**Pasul 2.** Aplicarea formulei diferenței de pătrate: $$(7-\\sqrt{33})(7+\\sqrt{33}) = 7^2 - (\\sqrt{33})^2 = 49 - 33 = 16$$**Pasul 3.** Determinarea valorii expresiei: $$\\sqrt[4]{16} = \\boxed{2}$$',
    barem: [
      { descriere: "Combinarea termenilor sub un singur radical: $$E = \\sqrt[4]{(7-\\sqrt{33})(7+\\sqrt{33})}$$", puncte_maxime: 2 },
      { descriere: "Aplicarea formulei diferenței de pătrate: $$(7-\\sqrt{33})(7+\\sqrt{33}) = 7^2 - (\\sqrt{33})^2 = 16$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$\\sqrt[4]{16} = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-108', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Combinație de trei logaritmi în aceeași bază',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_6 60 - \\log_6 5 + \\log_6 3$$',
    solution: '**Pasul 1.** Aplicarea proprietății logaritmului pentru diferență:$$\\log_6 60 - \\log_6 5 = \\log_6 \\frac{60}{5} = \\log_6 12$$\n\n**Pasul 2.** Aplicarea proprietății logaritmului pentru sumă:$$\\log_6 12 + \\log_6 3 = \\log_6 (12 \\cdot 3) = \\log_6 36$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei:$$\\log_6 36 = \\log_6 6^2 = \\boxed{2}$$',
    barem: [
      { descriere: "Aplicarea proprietății logaritmului pentru diferență: $$\\log_6 60 - \\log_6 5 = \\log_6 \\frac{60}{5} = \\log_6 12$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietății logaritmului pentru sumă: $$\\log_6 12 + \\log_6 3 = \\log_6 (12 \\cdot 3) = \\log_6 36$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$\\log_6 36 = \\log_6 6^2 = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-109', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferență de logaritmi cu argumente sub formă de puteri',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_2\\!\\left(16^{\\frac{1}{2}}\\right) - \\log_3\\!\\left(\\frac{1}{9}\\right)^{\\frac{1}{2}}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei: $$\\log_2 16^{\\frac{1}{2}} = \\log_2 4 = 2$$\n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei: $$\\left(\\frac{1}{9}\\right)^{\\frac{1}{2}} = \\frac{1}{3} \\Rightarrow \\log_3\\frac{1}{3} = -1$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei: $$E = 2 - (-1) = \\boxed{3}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen al expresiei: $$\\log_2 16^{\\frac{1}{2}} = \\log_2 4 = 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen al expresiei: $$\\left(\\frac{1}{9}\\right)^{\\frac{1}{2}} = \\frac{1}{3} \\Rightarrow \\log_3 \\frac{1}{3} = -1$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei: $$E = 2 - (-1) = \\boxed{3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
        {
    id: 'ca-110', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Logaritm, radical dintr-o fracție mixtă și putere cu exponent logaritm',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_3 27 - \\sqrt{6\\tfrac{1}{4}} + 3^{\\log_{\\sqrt{3}}\\frac{\\sqrt{2}}{2}}$$',
    solution: '**Pasul 1.** Calcularea primei componente: $$\\log_3 27 = 3$$\n\n**Pasul 2.** Calcularea celei de-a doua componente: $$\\sqrt{6\\frac{1}{4}} = \\sqrt{\\frac{25}{4}} = \\frac{5}{2}$$\n\n**Pasul 3.** Calcularea celei de-a treia componente: $$\\log_{\\sqrt{3}} x = 2\\log_3 x \\Rightarrow 3^{\\log_{\\sqrt{3}}\\frac{\\sqrt{2}}{2}} = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{1}{2}$$\n\n**Pasul 4.** Determinarea valorii expresiei: $$E = 3 - \\frac{5}{2} + \\frac{1}{2} = 3 - 2 = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\log_3 27 = 3$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\sqrt{6\\frac{1}{4}} = \\frac{5}{2}$$", puncte_maxime: 1 },
      { descriere: "Aplicarea proprietăților logaritmilor și puterilor pentru calcularea celui de-al treilea termen: $$3^{\\log_{\\sqrt{3}}\\frac{\\sqrt{2}}{2}} = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Efectuarea calculelor finale și determinarea valorii expresiei: $$E = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-111', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferența dintre doi logaritmi cu baze și argumente diferite',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\sqrt{27}} 3 - \\frac{1}{3}\\log_3 \\frac{1}{81}$$',
    solution: '**Pasul 1.** Calcularea primei expresii logaritmice: $$\\log_{\\sqrt{27}} 3 = \\log_{3^{\\frac{3}{2}}} 3 = \\frac{2}{3}$$\n\n**Pasul 2.** Calcularea celei de-a doua expresii logaritmice: $$\\frac{1}{3}\\log_3 \\frac{1}{81} = \\frac{1}{3}\\log_3 3^{-4} = \\frac{1}{3}\\cdot(-4) = -\\frac{4}{3}$$\n\n**Pasul 3.** Determinarea valorii expresiei $E$: $$E = \\frac{2}{3} - \\left(-\\frac{4}{3}\\right) = \\frac{2}{3} + \\frac{4}{3} = \\boxed{2}$$',
    barem: [
      { descriere: "Calcularea primei expresii logaritmice: $$\\log_{\\sqrt{27}} 3 = \\log_{3^{\\frac{3}{2}}} 3 = \\frac{2}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celei de-a doua expresii logaritmice: $$\\frac{1}{3}\\log_3 \\frac{1}{81} = \\frac{1}{3}\\cdot(-4) = -\\frac{4}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei $E$: $$E = \\frac{2}{3} - \\left(-\\frac{4}{3}\\right) = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-112', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Media aritmetică a doi logaritmi cu baze sub formă de radical',
    statement: 'Calculați media aritmetică a expresiilor:\n$$E = \\dfrac{\\log_{\\sqrt[3]{16}} 2 + \\dfrac{2}{\\log_8 4}}{2}$$',
    solution: '**Pasul 1.** Calcularea valorii termenului $\\log_{\\sqrt[3]{16}} 2$: $$\\log_{\\sqrt[3]{16}} 2 = \\log_{2^{\\frac{4}{3}}} 2 = \\frac{3}{4}$$ \n\n**Pasul 2.** Calcularea valorii termenului $\\frac{2}{\\log_8 4}$: $$\\log_8 4 = \\log_{2^3} 2^2 = \\frac{2}{3} \\Rightarrow \\frac{2}{\\log_8 4} = \\frac{2}{\\frac{2}{3}} = 3$$ \n\n**Pasul 3.** Determinarea valorii finale a expresiei E: $$E = \\frac{\\frac{3}{4} + 3}{2} = \\frac{\\frac{15}{4}}{2} = \\boxed{\\dfrac{15}{8}}$$',
    barem: [
      { descriere: "Calcularea valorii termenului $\\log_{\\sqrt[3]{16}} 2$: $$\\log_{\\sqrt[3]{16}} 2 = \\log_{2^{\\frac{4}{3}}} 2 = \\frac{3}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii termenului $\\frac{2}{\\log_8 4}$: $$\\log_8 4 = \\log_{2^3} 2^2 = \\frac{2}{3} \\Rightarrow \\frac{2}{\\log_8 4} = 3$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii finale a expresiei $E$: $$E = \\frac{\\frac{3}{4} + 3}{2} = \\boxed{\\frac{15}{8}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },

    {
    id: 'ca-148', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza radical din 2 minus 4',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\sqrt{2}} 4 - 4$$',
    solution: '**Pasul 1.** Calcularea valorii logaritmului.\n$\\log_{\\sqrt{2}} 4 = 2\\log_2 4 = 4$\n\n**Pasul 2.** Calcularea valorii diferenței.\n$$E = 4 - 4 = 0$$\n\n$$\\boxed{0}$$',
    barem: [
      { descriere: '$\\log_{\\sqrt{2}} 4 = 2\\log_2 4 = 4$', puncte_maxime: 3 },
      { descriere: 'Calcularea valorii diferenței: $$\\boxed{0}$$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-149', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere negativă a lui 27 minus fracție',
    statement: 'Calculați valoarea expresiei:\n$$E = 27^{-\\frac{2}{3}} - \\frac{10}{9}$$',
    solution: '**Pasul 1.** Calcularea valorii termenului $27^{-\\frac{2}{3}}$.\n$$27^{-\\frac{2}{3}} = (3^3)^{-\\frac{2}{3}} = 3^{-2} = \\frac{1}{9}$$\n\n**Pasul 2.** Determinarea valorii finale a expresiei $E$.\n$$E = \\frac{1}{9} - \\frac{10}{9} = -\\frac{9}{9} = -1$$\n$$\\boxed{-1}$$',
    barem: [
      { descriere: '$27^{-\\frac{2}{3}} = 3^{-2} = \\frac{1}{9}$', puncte_maxime: 3 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{-1}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-150', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 din 81 împărțit la putere a lui 9',
    statement: 'Calculați valoarea expresiei:\n$$E = \\frac{\\sqrt[3]{81}}{9^{1/6}}$$',
    solution: '**Pasul 1.** Exprimarea numărătorului în baza 9.\n$$\\sqrt[3]{81} = \\sqrt[3]{9^2} = 9^{2/3}$$\n\n**Pasul 2.** Calcularea raportului folosind proprietățile puterilor.\n$$\\frac{9^{2/3}}{9^{1/6}} = 9^{2/3 - 1/6} = 9^{4/6 - 1/6} = 9^{3/6} = 9^{1/2}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei.\n$$9^{1/2} = \\sqrt{9} = 3$$\n$$\\boxed{3}$$',
    barem: [
      { descriere: '$\\sqrt[3]{81} = 9^{2/3}$', puncte_maxime: 2 },
      { descriere: '$9^{2/3} : 9^{1/6} = 9^{1/2}$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{3}$', puncte_maxime: 1 }
    ]
  },
    {
    id: 'ca-151', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Număr zecimal plus logaritm în baza 2 din radical',
    statement: 'Calculați valoarea expresiei:\n$$E = 1{,}5 + \\log_2 \\sqrt{8}$$',
    solution: '**Pasul 1.** $\\log_2 \\sqrt{8} = \\frac{1}{2}\\log_2 8 = \\frac{3}{2}$\n\n**Pasul 2.** Determinarea valorii expresiei, egală cu $3$.\n$$\\boxed{3}$$',
    barem: [
      { descriere: '$\\log_2 \\sqrt{8} = \\frac{1}{2}\\log_2 8 = \\frac{3}{2}$', puncte_maxime: 4 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{3}$', puncte_maxime: 1 }
    ]
  },
    {
    id: 'ca-152', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere negativă a lui 2 plus radical de ordinul 3 minus număr',
    statement: 'Calculați valoarea expresiei:\n$$E = 2^{-2} + \\sqrt[3]{\\dfrac{27}{64}} - 2$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen: $$2^{-2} = \\frac{1}{4}$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen: $$\\sqrt[3]{\\frac{27}{64}} = \\frac{3}{4}$$\n\n**Pasul 3.** Determinarea valorii expresiei: $$E = \\frac{1}{4} + \\frac{3}{4} - 2 = 1 - 2 = \\boxed{-1}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$2^{-2} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$\\sqrt[3]{\\frac{27}{64}} = \\frac{3}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{1}{4} + \\frac{3}{4} - 2 = \\boxed{-1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-153', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza 81 din 27 plus putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{81} 27 + 4^{-1}$$',
    solution: '**Pasul 1.** Calcularea valorii termenului logaritmic.\n$$\\log_{81} 27 = \\log_{3^4} 3^3 = \\frac{3}{4}$$\n\n**Pasul 2.** Calcularea valorii termenului $4^{-1}$ și determinarea valorii finale a expresiei.\n$$4^{-1} = \\frac{1}{4}$$\n$$E = \\frac{3}{4} + \\frac{1}{4} = 1$$\n\n$$\\boxed{1}$$',
    barem: [
      { descriere: '$\\log_{81} 27 = \\frac{3}{4}$', puncte_maxime: 3 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{1}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-154', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Suma logaritmilor în baze reciproce 5 și 1/5',
    statement: 'Calculați suma numerelor:\n$$\\log_5 50 \\text{ și } \\log_{\\frac{1}{5}} 2$$',
    solution: '**Pasul 1.** Transformarea logaritmului cu baza $\\frac{1}{5}$ în logaritm cu baza $5$.\n$$\\log_{\\frac{1}{5}} 2 = -\\log_5 2$$\n\n**Pasul 2.** Calcularea sumei logaritmilor, aplicând proprietatea diferenței logaritmilor.\n$$\\log_5 50 + \\log_{\\frac{1}{5}} 2 = \\log_5 50 - \\log_5 2 = \\log_5 \\frac{50}{2} = \\log_5 25$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei.\n$$\\log_5 25 = 2$$\n\n$$\\boxed{2}$$',
    barem: [
      { descriere: '$\\log_{\\frac{1}{5}} 2 = -\\log_5 2$', puncte_maxime: 2 },
      { descriere: '$\\log_5 50 - \\log_5 2 = \\log_5 25$', puncte_maxime: 1 },
      { descriere: '$\\log_5 25 = 2$: $$\\boxed{2}$$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-155', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical din putere zecimală minus număr',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{9^{1{,}5} - 2}$$',
    solution: '**Pasul 1.** Calculul valorii $9^{1{,}5}$.\n$$9^{1{,}5} = (3^2)^{3/2} = 3^3 = 27$$\n\n**Pasul 2.** Determinarea valorii expresiei $E$.\n$$E = \\sqrt{27 - 2} = \\sqrt{25} = 5$$\n\n$$\\boxed{5}$$',
    barem: [
      { descriere: '$9^{1{,}5} = 27$', puncte_maxime: 3 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{5}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-156', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza 3 din 36 minus logaritm dublu',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_3 36 - 2\\log_3 2$$',
    solution: '**Pasul 1.** Aplicarea proprietății logaritmilor pentru a simplifica termenul $2\\log_3 2$.\n$$2\\log_3 2 = \\log_3 2^2 = \\log_3 4$$\n\n**Pasul 2.** Calcularea diferenței logaritmilor și determinarea valorii finale a expresiei.\n$$E = \\log_3 36 - \\log_3 4 = \\log_3 \\frac{36}{4} = \\log_3 9 = 2$$\n$$\\boxed{2}$$',
    barem: [
      { descriere: '$2\\log_3 2 = \\log_3 4$', puncte_maxime: 2 },
      { descriere: '$\\log_3 36 - \\log_3 4 = \\log_3 9 = 2$: $$\\boxed{2}$$', puncte_maxime: 3 }
    ]
  },
    {
    id: 'ca-157', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza 1/2 minus logaritm în baza 2',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\frac{1}{2}} \\frac{4}{5} - \\log_2 5$$',
    solution: '**Pasul 1.** Transformăm primul termen al expresiei folosind proprietatea $\\log_{1/a} b = -\\log_a b$ și $\\log_a (b^{-1}) = -\\log_a b$.\n$$E = \\log_{\\frac{1}{2}} \\frac{4}{5} - \\log_2 5$$\n$$\\log_{\\frac{1}{2}} \\frac{4}{5} = -\\log_2 \\frac{4}{5} = \\log_2 \\left(\\frac{4}{5}\\right)^{-1} = \\log_2 \\frac{5}{4}$$\nDeci, $$E = \\log_2 \\frac{5}{4} - \\log_2 5$$\n\n**Pasul 2.** Aplicăm proprietatea logaritmilor $\\log_a x - \\log_a y = \\log_a \\frac{x}{y}$.\n$$E = \\log_2 \\frac{5}{4} - \\log_2 5 = \\log_2 \\left(\\frac{5/4}{5}\\right) = \\log_2 \\left(\\frac{5}{4} \\cdot \\frac{1}{5}\\right) = \\log_2 \\frac{1}{4}$$\n\n**Pasul 3.** Calculăm valoarea logaritmului.\n$$E = \\log_2 \\frac{1}{4} = \\log_2 (2^{-2}) = -2$$\n\n$$\\boxed{-2}$$',
    barem: [
      { descriere: '$\\log_{\\frac{1}{2}} \\frac{4}{5} - \\log_2 5 = \\log_2 \\frac{5}{4} - \\log_2 5$', puncte_maxime: 2 },
      { descriere: '$= \\log_2 \\frac{1}{4}$', puncte_maxime: 1 },
      { descriere: '$\\boxed{= -2}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-158', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-un produs cu putere fracționară',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{-128 \\cdot 0{,}125^{\\frac{1}{3}}}$$',
    solution: '**Pasul 1.** Calcularea valorii $0{,}125^{\\frac{1}{3}}$.\n$$0{,}125^{\\frac{1}{3}} = \\left(\\frac{1}{8}\\right)^{\\frac{1}{3}} = \\left(\\frac{1}{2^3}\\right)^{\\frac{1}{3}} = \\left(2^{-3}\\right)^{\\frac{1}{3}} = 2^{-1} = \\frac{1}{2} = 0{,}5$$\n\n**Pasul 2.** Determinarea valorii expresiei $E$.\n$$E = \\sqrt[3]{-128 \\cdot 0{,}5} = \\sqrt[3]{-64} = -4$$\n$$\\boxed{-4}$$',
    barem: [
      { descriere: '$0{,}125^{\\frac{1}{3}} = 0{,}5$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{-4}$', puncte_maxime: 3 }
    ]
  },
    {
    id: 'ca-159', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Diferență de logaritmi în baze reciproce 3 și 1/3',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_3 54 - \\log_{\\frac{1}{3}} 0{,}5$$',
    solution: '**Pasul 1.** Transformarea logaritmului în baza 1/3 în logaritm în baza 3.\n$$\\log_{\\frac{1}{3}} 0{,}5 = \\log_{3^{-1}} 0{,}5 = -1 \\cdot \\log_3 0{,}5 = -\\log_3 0{,}5$$\n\n**Pasul 2.** Aplicarea proprietății logaritmilor pentru a simplifica expresia.\n$$E = \\log_3 54 - (-\\log_3 0{,}5) = \\log_3 54 + \\log_3 0{,}5 = \\log_3 (54 \\cdot 0{,}5) = \\log_3 27$$\n\n**Pasul 3.** Calcularea valorii finale a logaritmului.\n$$\\log_3 27 = 3$$\n\n$$\\boxed{3}$$',
    barem: [
      { descriere: '$\\log_{\\frac{1}{3}} 0{,}5 = -\\log_3 0{,}5$', puncte_maxime: 2 },
      { descriere: '$\\log_3 54 + \\log_3 0{,}5 = \\log_3 27$', puncte_maxime: 1 },
      { descriere: '$\\log_3 27 = 3$: $$\\boxed{3}$$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-160', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent 0,25 a fracției 16/81 minus fracție',
    statement: 'Calculați valoarea expresiei:\n$$E = -\\frac{5}{3} + \\left(\\frac{16}{81}\\right)^{0{,}25}$$',
    solution: '**Pasul 1.** Scrierea numitorului și numărătorului ca puteri.\n$16 = 2^4$ și $81 = 3^4$. Astfel, expresia devine:\n$$\\left(\\frac{16}{81}\\right)^{0{,}25} = \\left(\\frac{2^4}{3^4}\\right)^{1/4}$$\n\n**Pasul 2.** Aplicarea proprietății puterilor $(a^m)^n = a^{mn}$.\n$$\\left(\\frac{2^4}{3^4}\\right)^{1/4} = \\frac{(2^4)^{1/4}}{(3^4)^{1/4}} = \\frac{2^{4 \\cdot 1/4}}{3^{4 \\cdot 1/4}} = \\frac{2}{3}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei.\n$$E = -\\frac{5}{3} + \\frac{2}{3} = -\\frac{3}{3} = -1$$\n$$\\boxed{-1}$$',
    barem: [
      { descriere: 'Scrierea numitorului și numărătorului ca puteri a lui 2 și 3, respectiv: $16=2^4$, $81=3^4$', puncte_maxime: 2 },
      { descriere: 'Aplicarea proprietății puterilor: $(a^m)^n = a^{mn}$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{-1}$', puncte_maxime: 1 }
    ]
  },
    {
    id: 'ca-161', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 din putere zecimală minus număr',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{32^{0{,}4} - 12}$$',
    solution: '**Pasul 1.** Calculul valorii $32^{0{,}4}$.\n$$32^{0{,}4} = (2^5)^{0{,}4} = 2^2 = 4$$\n\n**Pasul 2.** Calculul valorii finale a expresiei $E$.\n$$E = \\sqrt[3]{4 - 12} = \\sqrt[3]{-8} = -2$$\n$$\\boxed{-2}$$',
    barem: [
      { descriere: '$32^{0{,}4} = (2^5)^{0{,}4} = 2^2 = 4$', puncte_maxime: 3 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{-2}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-162', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere negativă a fracției 27/125 minus fracție',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\frac{27}{125}\\right)^{-1/3} - \\frac{2}{3}$$',
    solution: '**Pasul 1.** Scrierea fracției ca putere.\n$$\\frac{27}{125} = \\left(\\frac{3}{5}\\right)^3$$\n\n**Pasul 2.** Calcularea primei părți a expresiei.\n$$\\left(\\frac{27}{125}\\right)^{-1/3} = \\left(\\frac{125}{27}\\right)^{1/3} = \\frac{5}{3}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei.\n$$E = \\frac{5}{3} - \\frac{2}{3} = \\frac{3}{3} = 1$$\n$$\\boxed{1}$$',
    barem: [
      { descriere: '$\\frac{27}{125} = \\left(\\frac{3}{5}\\right)^3$', puncte_maxime: 2 },
      { descriere: '$\\left(\\frac{27}{125}\\right)^{-1/3} = \\frac{5}{3}$', puncte_maxime: 2 },
      { descriere: 'Obținerea răspunsului corect, egal cu $\\boxed{1}$', puncte_maxime: 1 }
    ]
  },
    {
    id: 'ca-163', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm în baza radical cubic din 5 minus inversul unei fracții',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\sqrt[3]{5}} 25 - \\left(\\frac{1}{6}\\right)^{-1}$$',
    solution: '**Pasul 1.** Calcularea valorii primului termen al expresiei.\n$$\\log_{\\sqrt[3]{5}} 25 = \\log_{5^{1/3}} 5^2 = \\frac{2}{1/3} = 6$$\n\n**Pasul 2.** Calcularea valorii celui de-al doilea termen și determinarea valorii finale a expresiei.\n$$\\left(\\frac{1}{6}\\right)^{-1} = 6$$\n$$E = 6 - 6 = 0$$\n$$\\boxed{0}$$',
    barem: [
      { descriere: '$\\log_{\\sqrt[3]{5}} 25 = 6$', puncte_maxime: 3 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{0}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-164', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent 1/4 a lui 0,0081 plus inversul unui număr mixt',
    statement: 'Calculați valoarea expresiei:\n$$E = (0{,}0081)^{1/4} + \\left(1\\frac{3}{7}\\right)^{-1}$$',
    solution: '**Pasul 1.** Calcularea primei părți a expresiei.\n$(0{,}0081)^{1/4} = (0{,}3^4)^{1/4} = 0{,}3$\n\n**Pasul 2.** Calcularea celei de-a doua părți a expresiei și determinarea valorii finale.\n$\\\\left(1\\\\frac{3}{7}\\\\right)^{-1} = \\\\left(\\\\frac{10}{7}\\\\right)^{-1} = \\\\frac{7}{10}$\n$E = 0{,}3 + \\\\frac{7}{10} = \\\\frac{3}{10} + \\\\frac{7}{10} = \\\\frac{10}{10} = 1$\n$$\\\\boxed{1}$$',
    barem: [
      { descriere: '$(0{,}0081)^{1/4} = (0{,}3^4)^{1/4} = 0{,}3$', puncte_maxime: 3 },
      { descriere: '$\\left(1\\frac{3}{7}\\right)^{-1} = \\frac{7}{10}$ și calcularea valorii expresiei, egală cu $\\boxed{1}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-165', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent 1,5 a fracției înmulțită cu puterea lui -5',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\frac{4}{25}\\right)^{1{,}5} \\cdot (-5)^3$$',
    solution: '**Pasul 1.** Exprimarea bazei ca o putere.\n$$\\frac{4}{25} = \\left(\\frac{2}{5}\\right)^2$$\n\n**Pasul 2.** Calcularea primei părți a expresiei.\n$$\\left(\\left(\\frac{2}{5}\\right)^2\\right)^{1{,}5} = \\left(\\frac{2}{5}\\right)^3 = \\frac{8}{125}$$\n\n**Pasul 3.** Calcularea celei de-a doua părți a expresiei.\n$$(-5)^3 = -125$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei.\n$$E = \\frac{8}{125} \\cdot (-125) = -8$$\n\n$$\\boxed{-8}$$',
    barem: [
      { descriere: '$\\frac{4}{25} = \\left(\\frac{2}{5}\\right)^2$', puncte_maxime: 1 },
      { descriere: '$\\left(\\left(\\frac{2}{5}\\right)^2\\right)^{1{,}5} = \\left(\\frac{2}{5}\\right)^3 = \\frac{8}{125}$', puncte_maxime: 2 },
      { descriere: '$(-5)^3 = -125$', puncte_maxime: 1 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{-8}$', puncte_maxime: 1 }
    ]
  },
    {
    id: 'ca-166', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 din număr mixt negativ plus putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{-2\\dfrac{10}{27}} + 9^{-0{,}5}$$',
    solution: '**Pasul 1.** Calcularea primului termen al expresiei.\n$$\\sqrt[3]{-2\\frac{10}{27}} = \\sqrt[3]{-\\frac{2 \\cdot 27 + 10}{27}} = \\sqrt[3]{-\\frac{54 + 10}{27}} = \\sqrt[3]{-\\frac{64}{27}} = -\\frac{4}{3}$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen al expresiei.\n$$9^{-0{,}5} = 9^{-\\frac{1}{2}} = \\frac{1}{\\sqrt{9}} = \\frac{1}{3}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei.\n$$E = -\\frac{4}{3} + \\frac{1}{3} = -\\frac{3}{3} = -1$$\n$$\\boxed{-1}$$',
    barem: [
      { descriere: '$\\sqrt[3]{-2\\frac{10}{27}} = -\\frac{4}{3}$', puncte_maxime: 2 },
      { descriere: '$9^{-0{,}5} = \\frac{1}{3}$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{-1}$', puncte_maxime: 1 }
    ]
  },
    {
    id: 'ca-167', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Produs de puteri cu exponenți fracționari din fracții neparfecte',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\frac{189}{4}\\right)^{\\frac{1}{4}} \\cdot \\left(\\frac{7}{12}\\right)^{-0{,}25}$$',
    solution: '**Pasul 1.** Transformarea exponentului negativ și zecimal într-o fracție pozitivă.\n$$\\left(\\frac{7}{12}\\right)^{-0{,}25} = \\left(\\frac{7}{12}\\right)^{-\\frac{1}{4}} = \\left(\\frac{12}{7}\\right)^{\\frac{1}{4}}$$\n\n**Pasul 2.** Combinarea termenilor sub un singur exponent și simplificarea produsului.\n$$\\left(\\frac{189}{4}\\right)^{1/4} \\cdot \\left(\\frac{12}{7}\\right)^{1/4} = \\left(\\frac{189}{4} \\cdot \\frac{12}{7}\\right)^{1/4} = \\left(\\frac{2268}{28}\\right)^{1/4} = 81^{1/4}$$\n\n**Pasul 3.** Determinarea valorii finale a expresiei.\n$$81^{1/4} = 3$$\n$$\\boxed{3}$$',
    barem: [
      { descriere: '$\\left(\\frac{7}{12}\\right)^{-0{,}25} = \\left(\\frac{12}{7}\\right)^{1/4}$', puncte_maxime: 1 },
      { descriere: '$\\left(\\frac{189}{4}\\right)^{1/4} \\cdot \\left(\\frac{12}{7}\\right)^{1/4} = \\left(\\frac{189}{4} \\cdot \\frac{12}{7}\\right)^{1/4} = 81^{1/4}$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{3}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-168', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritm negativ în baza 4',
    statement: 'Calculați valoarea expresiei:\n$$E = 2^{-\\log_4 9}$$',
    solution: '**Pasul 1.** Transformarea logaritmului în baza 2.\n$$\\log_4 9 = \\log_{2^2} 3^2 = \\log_2 3$$\n\n**Pasul 2.** Calcularea valorii expresiei folosind proprietățile logaritmilor.\n$$2^{-\\log_2 3} = 2^{\\log_2 \\frac{1}{3}} = \\frac{1}{3}$$\n\n$$\\boxed{\\frac{1}{3}}$$',
    barem: [
      { descriere: '$\\log_4 9 = \\log_{2^2} 3^2 = \\log_2 3$', puncte_maxime: 3 },
      { descriere: '$2^{-\\log_2 3} = 2^{\\log_2 \\frac{1}{3}} = \\frac{1}{3}$: $$\\boxed{\\frac{1}{3}}$$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-169', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Suma logaritmilor în baze reciproce 7 și 1/7',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_7 2 + \\log_{\\frac{1}{7}} 98$$',
    solution: '**Pasul 1.** Transformarea logaritmului cu bază inversă:\n$$\\log_{\\frac{1}{7}} 98 = -\\log_7 98$$\n\n**Pasul 2.** Aplicarea proprietății logaritmilor pentru diferență:\n$$E = \\log_7 2 - \\log_7 98 = \\log_7 \\frac{2}{98} = \\log_7 \\frac{1}{49}$$\n\n**Pasul 3.** Calcularea valorii finale a logaritmului:\n$$\\log_7 \\frac{1}{49} = \\log_7 7^{-2} = -2$$\n\n$$\\boxed{-2}$$',
    barem: [
      { descriere: '$\\log_{\\frac{1}{7}} 98 = -\\log_7 98$', puncte_maxime: 2 },
      { descriere: '$\\log_7 2 - \\log_7 98 = \\log_7 \\frac{1}{49}$', puncte_maxime: 1 },
      { descriere: '$\\log_7 \\frac{1}{49} = -2$: $$\\boxed{-2}$$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-170', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere negativă a lui 2 plus radical de ordinul 3 dintr-o diferență',
    statement: 'Calculați valoarea expresiei:\n$$E = 2^{-2} + \\sqrt[3]{\\frac{3}{64} - 2}$$',
    solution: '**Pasul 1.** Calcularea diferenței din interiorul rădăcinii cubice.\n$$\\frac{3}{64} - 2 = -\\frac{125}{64}$$ \n\n**Pasul 2.** Calcularea rădăcinii cubice.\n$$\\sqrt[3]{-\\frac{125}{64}} = -\\frac{5}{4}$$ \n\n**Pasul 3.** Calcularea valorii lui $2^{-2}$ și a sumei finale.\n$$2^{-2} = \\frac{1}{4}$$ \n$$E = \\frac{1}{4} + \\left(-\\frac{5}{4}\\right) = \\frac{1}{4} - \\frac{5}{4} = -\\frac{4}{4} = -1$$ \n$$\\boxed{-1}$$',
    barem: [
      { descriere: '$\\frac{3}{64} - 2 = -\\frac{125}{64}$', puncte_maxime: 1 },
      { descriere: '$\\sqrt[3]{-\\frac{125}{64}} = -\\frac{5}{4}$', puncte_maxime: 2 },
      { descriere: '$2^{-2} = \\frac{1}{4}$ și calcularea valorii sumei, egală cu $\\boxed{-1}$', puncte_maxime: 2 }
    ]
  },
    {
    id: 'ca-171', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Număr zecimal plus radical de ordinul 3 dintr-o diferență de fracții',
    statement: 'Calculați valoarea expresiei:\n$$E = 0{,}2 + \\sqrt[3]{\\frac{34}{125} - 2}$$',
    solution: '**Pasul 1.** Calcularea diferenței din interiorul radicalului.\n$$\\frac{34}{125} - 2 = -\\frac{216}{125}$$\n\n**Pasul 2.** Calcularea rădăcinii cubice a rezultatului.\n$$\\sqrt[3]{-\\frac{216}{125}} = -\\frac{6}{5}$$\n\n**Pasul 3.** Convertirea numărului zecimal în fracție.\n$$0{,}2 = \\frac{1}{5}$$\n\n**Pasul 4.** Determinarea valorii finale a expresiei.\n$$E = \\frac{1}{5} - \\frac{6}{5} = -1$$\n$$\\boxed{-1}$$',
    barem: [
      { descriere: '$\\frac{34}{125} - 2 = -\\frac{216}{125}$', puncte_maxime: 1 },
      { descriere: '$\\sqrt[3]{-\\frac{216}{125}} = -\\frac{6}{5}$', puncte_maxime: 2 },
      { descriere: '$0{,}2 = \\frac{1}{5}$', puncte_maxime: 1 },
      { descriere: 'Determinarea valorii expresiei, egală cu $\\boxed{-1}$', puncte_maxime: 1 }
    ]
  },
    {
    id: 'ca-172', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent negativ plus număr zecimal',
    statement: 'Calculați valoarea expresiei:\n$$E = 8^{-\\frac{2}{3}} + 0{,}75$$',
    solution: '**Pasul 1.** Scrierea bazei ca putere a lui 2:\n$$8 = 2^3 \\Rightarrow 8^{-\\frac{2}{3}} = \\left(2^3\\right)^{-\\frac{2}{3}} = 2^{-2}$$\n\n**Pasul 2.** Calcularea valorii puterii:\n$$2^{-2} = \\frac{1}{4} = 0{,}25$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = 0{,}25 + 0{,}75 = \\boxed{1}$$',
    barem: [
      { descriere: "Scrierea bazei ca putere a lui 2 și aplicarea proprietăților puterilor: $$8 = 2^3 \\Rightarrow 8^{-\\frac{2}{3}} = \\left(2^3\\right)^{-\\frac{2}{3}} = 2^{-2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii puterii cu exponent negativ: $$2^{-2} = \\frac{1}{4} = 0{,}25$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 0{,}25 + 0{,}75 = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-173', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Sumă de puteri împărțită la o putere negativă',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(25^{\\frac{3}{2}} + (0{,}5)^{-2}\\right) : \\left(\\frac{1}{3}\\right)^{-1}$$',
    solution: '**Pasul 1.** Calcularea primului termen din paranteză:\n$$25^{\\frac{3}{2}} = \\left(5^2\\right)^{\\frac{3}{2}} = 5^3 = 125$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen din paranteză:\n$$(0{,}5)^{-2} = \\left(\\frac{1}{2}\\right)^{-2} = 2^2 = 4$$\n\n**Pasul 3.** Calcularea valorii împărțitorului:\n$$\\left(\\frac{1}{3}\\right)^{-1} = 3$$\n\n**Pasul 4.** Determinarea valorii expresiei:\n$$E = (125 + 4) : 3 = 129 : 3 = \\boxed{43}$$',
    barem: [
      { descriere: "Calcularea primului termen din paranteză: $$25^{\\frac{3}{2}} = \\left(5^2\\right)^{\\frac{3}{2}} = 5^3 = 125$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen din paranteză: $$(0{,}5)^{-2} = \\left(\\frac{1}{2}\\right)^{-2} = 2^2 = 4$$", puncte_maxime: 1 },
      { descriere: "Calcularea valorii împărțitorului: $$\\left(\\frac{1}{3}\\right)^{-1} = 3$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = (125 + 4) : 3 = 129 : 3 = \\boxed{43}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-174', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical dintr-o sumă de puteri cu exponenți fracționari și negativi',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{27^{\\frac{2}{3}} + \\left(\\frac{1}{4}\\right)^{-2}}$$',
    solution: '**Pasul 1.** Calcularea primului termen de sub radical:\n$$27^{\\frac{2}{3}} = \\left(3^3\\right)^{\\frac{2}{3}} = 3^2 = 9$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen de sub radical:\n$$\\left(\\frac{1}{4}\\right)^{-2} = 4^2 = 16$$\n\n**Pasul 3.** Determinarea valorii expresiei, prin sumarea termenilor și extragerea radicalului:\n$$E = \\sqrt{9 + 16} = \\sqrt{25} = \\boxed{5}$$',
    barem: [
      { descriere: "Calcularea primului termen de sub radical: $$27^{\\frac{2}{3}} = 9$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen de sub radical: $$\\left(\\frac{1}{4}\\right)^{-2} = 16$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt{9 + 16} = \\sqrt{25} = \\boxed{5}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-175', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent fracționar minus produs cu putere negativă — verificare număr natural',
    statement: 'Arătați că valoarea expresiei:\n$$a = \\left(\\frac{9}{4}\\right)^{\\frac{3}{2}} - 3\\cdot 2^{-3}$$\neste un număr natural.',
    solution: '**Pasul 1.** Rescrierea bazei ca pătrat și calcularea puterii:\n$$\\left(\\frac{9}{4}\\right)^{\\frac{3}{2}} = \\left[\\left(\\frac{3}{2}\\right)^2\\right]^{\\frac{3}{2}} = \\left(\\frac{3}{2}\\right)^3 = \\frac{27}{8}$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$3\\cdot 2^{-3} = 3\\cdot\\frac{1}{8} = \\frac{3}{8}$$\n\n**Pasul 3.** Determinarea valorii expresiei și verificarea că este natural:\n$$a = \\frac{27}{8} - \\frac{3}{8} = \\frac{24}{8} = \\boxed{3 \\in \\mathbb{N}}$$',
    barem: [
      { descriere: "Scrierea bazei ca pătrat și calcularea puterii cu exponent fracționar: $$\\left(\\frac{9}{4}\\right)^{\\frac{3}{2}} = \\left[\\left(\\frac{3}{2}\\right)^2\\right]^{\\frac{3}{2}} = \\frac{27}{8}$$", puncte_maxime: 2 },
      { descriere: "Calcularea puterii cu exponent negativ și a produsului: $$3\\cdot 2^{-3} = 3\\cdot\\frac{1}{8} = \\frac{3}{8}$$", puncte_maxime: 2 },
      { descriere: "Efectuarea scăderii și verificarea că valoarea expresiei este un număr natural: $$a = \\frac{27}{8} - \\frac{3}{8} = \\boxed{3 \\in \\mathbb{N}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-176', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Produs de puteri negative ale unui număr zecimal și unei fracții',
    statement: 'Calculați valoarea expresiei:\n$$E = (0{,}4)^{-2} \\cdot \\left(\\frac{125}{8}\\right)^{-\\frac{2}{3}}$$',
    solution: '**Pasul 1.** Calcularea primului factor:\n$$(0{,}4)^{-2} = \\left(\\frac{2}{5}\\right)^{-2} = \\left(\\frac{5}{2}\\right)^2 = \\frac{25}{4}$$\n\n**Pasul 2.** Calcularea celui de-al doilea factor, prin rescrierea bazei ca o putere a treia:\n$$\\left(\\frac{125}{8}\\right)^{-\\frac{2}{3}} = \\left[\\left(\\frac{5}{2}\\right)^3\\right]^{-\\frac{2}{3}} = \\left(\\frac{5}{2}\\right)^{-2} = \\left(\\frac{2}{5}\\right)^2 = \\frac{4}{25}$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = \\frac{25}{4}\\cdot\\frac{4}{25} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea primului factor: $$(0{,}4)^{-2} = \\left(\\frac{2}{5}\\right)^{-2} = \\frac{25}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea factor: $$\\left(\\frac{125}{8}\\right)^{-\\frac{2}{3}} = \\left(\\frac{5}{2}\\right)^{-2} = \\frac{4}{25}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{25}{4} \\cdot \\frac{4}{25} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-177', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Produs de putere cu exponent fracționar și putere negativă a unui radical',
    statement: 'Calculați valoarea expresiei:\n$$E = (0{,}027)^{\\frac{1}{3}} \\cdot \\left(\\frac{\\sqrt{3}}{10}\\right)^{-2}$$',
    solution: '**Pasul 1.** Calcularea primului factor:\n$$0{,}027 = \\left(\\frac{3}{10}\\right)^3 \\Rightarrow (0{,}027)^{\\frac{1}{3}} = \\frac{3}{10}$$\n\n**Pasul 2.** Calcularea celui de-al doilea factor:\n$$\\left(\\frac{\\sqrt{3}}{10}\\right)^{-2} = \\left(\\frac{10}{\\sqrt{3}}\\right)^2 = \\frac{100}{3}$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = \\frac{3}{10}\\cdot\\frac{100}{3} = \\boxed{10}$$',
    barem: [
      { descriere: "Calcularea primului factor: $$(0{,}027)^{\\frac{1}{3}} = \\frac{3}{10}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea factor: $$\\left(\\frac{\\sqrt{3}}{10}\\right)^{-2} = \\frac{100}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{3}{10} \\cdot \\frac{100}{3} = \\boxed{10}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-178', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-un raport de puteri cu exponent irațional',
    statement: 'Calculați valoarea expresiei $\\sqrt[3]{a}$, unde\n$$a = 2^{(\\sqrt{2}+1)^2} : 2^{2\\sqrt{2}}$$',
    solution: '**Pasul 1.** Dezvoltarea pătratului din exponent:\n$$(\\sqrt{2}+1)^2 = 2 + 2\\sqrt{2} + 1 = 3 + 2\\sqrt{2}$$\n\n**Pasul 2.** Aplicarea regulii de împărțire a puterilor cu aceeași bază:\n$$a = 2^{3+2\\sqrt{2}} : 2^{2\\sqrt{2}} = 2^{3+2\\sqrt{2}-2\\sqrt{2}} = 2^3 = 8$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$\\sqrt[3]{a} = \\sqrt[3]{8} = \\boxed{2}$$',
    barem: [
      { descriere: "Dezvoltarea pătratului de la exponent: $$(\\sqrt{2}+1)^2 = 3 + 2\\sqrt{2}$$", puncte_maxime: 2 },
      { descriere: "Aplicarea regulii de împărțire a puterilor cu aceeași bază și obținerea $$a = 2^3 = 8$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$\\sqrt[3]{a} = \\sqrt[3]{8} = \\boxed{2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-179', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferență de radicali de ordinul 3 cu semn schimbat',
    statement: 'Calculați valoarea expresiei:\n$$E = -\\left[\\sqrt[3]{\\frac{8}{27}} - \\sqrt[3]{\\frac{125}{27}}\\right]$$',
    solution: '**Pasul 1.** Calcularea primului radical:\n$$\\sqrt[3]{\\frac{8}{27}} = \\frac{2}{3}$$\n\n**Pasul 2.** Calcularea celui de-al doilea radical:\n$$\\sqrt[3]{\\frac{125}{27}} = \\frac{5}{3}$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = -\\left(\\frac{2}{3} - \\frac{5}{3}\\right) = -\\left(-1\\right) = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea primului radical: $$\\sqrt[3]{\\frac{8}{27}} = \\frac{2}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea radical: $$\\sqrt[3]{\\frac{125}{27}} = \\frac{5}{3}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = -\\left(\\frac{2}{3} - \\frac{5}{3}\\right) = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-180', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-o diferență cu putere de exponent zecimal negativ',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt[3]{4 - 5\\cdot 32^{-0{,}6}}$$',
    solution: '**Pasul 1.** Calcularea valorii puterii cu exponent zecimal negativ:\n$$32^{-0{,}6} = 32^{-\\frac{3}{5}} = \\left(2^5\\right)^{-\\frac{3}{5}} = 2^{-3} = \\frac{1}{8}$$\n\n**Pasul 2.** Calcularea expresiei de sub radical:\n$$4 - 5\\cdot\\frac{1}{8} = 4 - \\frac{5}{8} = \\frac{27}{8}$$\n\n**Pasul 3.** Determinarea valorii expresiei, prin extragerea radicalului de ordinul 3:\n$$E = \\sqrt[3]{\\frac{27}{8}} = \\boxed{\\frac{3}{2}}$$',
    barem: [
      { descriere: "Calcularea valorii puterii cu exponent zecimal negativ: $$32^{-0{,}6} = 32^{-\\frac{3}{5}} = \\left(2^5\\right)^{-\\frac{3}{5}} = 2^{-3} = \\frac{1}{8}$$", puncte_maxime: 3 },
      { descriere: "Calcularea valorii expresiei de sub radical: $$4 - 5 \\cdot \\frac{1}{8} = 4 - \\frac{5}{8} = \\frac{27}{8}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei, prin extragerea radicalului de ordinul 3: $$E = \\sqrt[3]{\\frac{27}{8}} = \\boxed{\\frac{3}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-181', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm în baza radical 2 minus număr întreg',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\sqrt{2}} 4 - 4$$',
    solution: '**Pasul 1.** Calcularea logaritmului în baza $\\sqrt{2}$:\n$$\\log_{\\sqrt{2}} 4 = \\log_{2^{\\frac{1}{2}}} 2^2 = \\frac{2}{\\frac{1}{2}} = 4$$\n\n**Pasul 2.** Determinarea valorii expresiei:\n$$E = 4 - 4 = \\boxed{0}$$',
    barem: [
      { descriere: "Calcularea logaritmului în baza $\\sqrt{2}$: $$\\log_{\\sqrt{2}} 4 = \\log_{2^{\\frac{1}{2}}} 2^2 = \\frac{2}{\\frac{1}{2}} = 4$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$E = 4 - 4 = \\boxed{0}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-182', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere de putere cu exponent logaritmic minus logaritm',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(4^{\\log_2 3}\\right)^{\\frac{3}{2}} - \\log_4 64$$',
    solution: '**Pasul 1.** Calcularea bazei ridicate la puterea logaritmică:\n$$4^{\\log_2 3} = \\left(2^2\\right)^{\\log_2 3} = 2^{2\\log_2 3} = \\left(2^{\\log_2 3}\\right)^2 = 3^2 = 9$$\n\n**Pasul 2.** Calcularea puterii:\n$$9^{\\frac{3}{2}} = \\left(3^2\\right)^{\\frac{3}{2}} = 3^3 = 27$$\n\n**Pasul 3.** Calcularea logaritmului:\n$$\\log_4 64 = 3$$\n\n**Pasul 4.** Determinarea valorii expresiei:\n$$E = 27 - 3 = \\boxed{24}$$',
    barem: [
      { descriere: "Calcularea bazei ridicate la puterea logaritmică: $$4^{\\log_2 3} = \\left(2^2\\right)^{\\log_2 3} = 2^{2\\log_2 3} = \\left(2^{\\log_2 3}\\right)^2 = 3^2 = 9$$", puncte_maxime: 2 },
      { descriere: "Calcularea puterii: $$9^{\\frac{3}{2}} = \\left(3^2\\right)^{\\frac{3}{2}} = 3^3 = 27$$", puncte_maxime: 1 },
      { descriere: "Calcularea logaritmului: $$\\log_4 64 = 3$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = 27 - 3 = \\boxed{24}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-183', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Sumă de logaritmi cu coeficient și bază subunitară',
    statement: 'Calculați valoarea expresiei:\n$$E = 2\\log_9 4 + \\log_{\\frac{1}{9}} 48$$',
    solution: '**Pasul 1.** Transformarea primului termen:\n$$2\\log_9 4 = \\log_9 16$$\n\n**Pasul 2.** Transformarea celui de-al doilea termen:\n$$\\log_{\\frac{1}{9}} 48 = -\\log_9 48$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = \\log_9 16 - \\log_9 48 = \\log_9 \\frac{16}{48} = \\log_9 \\frac{1}{3} = \\log_{3^2} 3^{-1} = \\boxed{-\\frac{1}{2}}$$',
    barem: [
      { descriere: "Transformarea primului termen: $$2\\log_9 4 = \\log_9 16$$", puncte_maxime: 1 },
      { descriere: "Transformarea celui de-al doilea termen: $$\\log_{\\frac{1}{9}} 48 = -\\log_9 48$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\log_9 16 - \\log_9 48 = \\log_9 \\frac{16}{48} = \\log_9 \\frac{1}{3} = \\log_{3^2} 3^{-1} = \\boxed{-\\frac{1}{2}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-184', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical dintr-o sumă de logaritmi cu expresii conjugate — verificare număr natural',
    statement: 'Arătați că valoarea expresiei:\n$$E = \\sqrt{\\log_2\\left(\\sqrt{23}-\\sqrt{7}\\right) + \\log_2\\left(\\sqrt{23}+\\sqrt{7}\\right)}$$\neste un număr natural.',
    solution: '**Pasul 1.** Aplicarea proprietății sumei logaritmilor și a formulei $(a-b)(a+b)=a^2-b^2$:\n$$\\log_2\\left(\\sqrt{23}-\\sqrt{7}\\right) + \\log_2\\left(\\sqrt{23}+\\sqrt{7}\\right) = \\log_2\\left[(\\sqrt{23}-\\sqrt{7})(\\sqrt{23}+\\sqrt{7})\\right] = \\log_2(23-7) = \\log_2 16 = 4$$\n\n**Pasul 2.** Determinarea valorii expresiei și verificarea că este natural:\n$$E = \\sqrt{4} = \\boxed{2 \\in \\mathbb{N}}$$',
    barem: [
      { descriere: "Aplicarea proprietății sumei logaritmilor și a formulei diferenței de pătrate pentru calcularea sumei logaritmilor: $$\\log_2\\left(\\sqrt{23}-\\sqrt{7}\\right) + \\log_2\\left(\\sqrt{23}+\\sqrt{7}\\right) = \\log_2\\left[(\\sqrt{23}-\\sqrt{7})(\\sqrt{23}+\\sqrt{7})\\right] = \\log_2(23-7) = \\log_2 16 = 4$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei $E$ și verificarea faptului că valoarea obținută este un număr natural: $$E = \\sqrt{4} = \\boxed{2 \\in \\mathbb{N}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-185', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical de ordinul 3 dintr-o putere plus putere cu exponent logaritmic irațional — verificare număr natural',
    statement: 'Arătați că numărul:\n$$a = \\sqrt[3]{16^{\\frac{3}{4}}} + 9^{\\log_3 \\sqrt{19}}$$\neste natural.',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$\\sqrt[3]{16^{\\frac{3}{4}}} = \\sqrt[3]{\\left(2^4\\right)^{\\frac{3}{4}}} = \\sqrt[3]{2^3} = 2$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$9^{\\log_3 \\sqrt{19}} = \\left(3^2\\right)^{\\log_3 \\sqrt{19}} = 3^{2\\log_3 \\sqrt{19}} = \\left(\\sqrt{19}\\right)^2 = 19$$\n\n**Pasul 3.** Determinarea valorii expresiei și verificarea că este natural:\n$$a = 2 + 19 = \\boxed{21 \\in \\mathbb{N}}$$',
    barem: [
      { descriere: "Calcularea primului termen al sumei: $$\\sqrt[3]{16^{\\frac{3}{4}}} = \\sqrt[3]{\\left(2^4\\right)^{\\frac{3}{4}}} = 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen al sumei: $$9^{\\log_3 \\sqrt{19}} = 3^{2\\log_3 \\sqrt{19}} = 19$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii numărului $a$ și justificarea că acesta este natural: $$a = 2 + 19 = \\boxed{21 \\in \\mathbb{N}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-186', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Sumă cu putere de exponent logaritmic ridicată la o putere fracționară — verificare pătrat perfect',
    statement: 'Arătați că valoarea expresiei:\n$$E = \\left[7^{\\log_{49} 25} + \\left(\\frac{1}{81}\\right)^{-\\frac{1}{4}}\\right]^{\\frac{2}{3}}$$\neste un număr natural pătrat perfect.',
    solution: '**Pasul 1.** Calcularea primului termen din paranteză:\n$$7^{\\log_{49} 25} = 7^{\\log_{7^2} 5^2} = 7^{\\log_7 5} = 5$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen din paranteză:\n$$\\left(\\frac{1}{81}\\right)^{-\\frac{1}{4}} = 81^{\\frac{1}{4}} = \\left(3^4\\right)^{\\frac{1}{4}} = 3$$\n\n**Pasul 3.** Determinarea valorii expresiei și verificarea că este pătrat perfect:\n$$E = (5+3)^{\\frac{2}{3}} = 8^{\\frac{2}{3}} = \\left(2^3\\right)^{\\frac{2}{3}} = 2^2 = \\boxed{4}$$',
    barem: [
      { descriere: "Calcularea primului termen din paranteză: $$7^{\\log_{49} 25} = 7^{\\log_{7^2} 5^2} = 7^{\\log_7 5} = 5$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen din paranteză: $$\\left(\\frac{1}{81}\\right)^{-\\frac{1}{4}} = 81^{\\frac{1}{4}} = \\left(3^4\\right)^{\\frac{1}{4}} = 3$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei $$E = (5+3)^{\\frac{2}{3}} = 8^{\\frac{2}{3}} = \\left(2^3\\right)^{\\frac{2}{3}} = 2^2 = \\boxed{4}$$ și menționarea că este pătrat perfect", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-187', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent sumă de logaritmi',
    statement: 'Calculați valoarea expresiei:\n$$E = 2^{\\log_2 7 + \\log_3 \\frac{1}{9}}$$',
    solution: '**Pasul 1.** Calcularea valorii celui de-al doilea logaritm din exponent:\n$$\\log_3 \\frac{1}{9} = \\log_3 3^{-2} = -2$$\n\n**Pasul 2.** Aplicarea proprietății puterilor pentru a separa termenii:\n$$E = 2^{\\log_2 7 - 2} = 2^{\\log_2 7} \\cdot 2^{-2}$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = 7 \\cdot \\frac{1}{4} = \\boxed{\\frac{7}{4}}$$',
    barem: [
      { descriere: "Calcularea valorii logaritmului din exponent: $$\\log_3 \\frac{1}{9} = -2$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietăților puterilor pentru a separa termenii: $$2^{\\log_2 7 - 2} = 2^{\\log_2 7} \\cdot 2^{-2}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = 7 \\cdot \\frac{1}{4} = \\boxed{\\frac{7}{4}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-188', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent inversul unui logaritm minus putere fracționară',
    statement: 'Calculați valoarea expresiei:\n$$E = 36^{\\frac{1}{\\log_5 6}} - 32^{\\frac{2}{5}}$$',
    solution: '**Pasul 1.** Transformarea exponentului primului termen și calcularea valorii sale:\n$$\\frac{1}{\\log_5 6} = \\log_6 5 \\Rightarrow 36^{\\log_6 5} = \\left(6^2\\right)^{\\log_6 5} = 6^{2\\log_6 5} = 5^2 = 25$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$32^{\\frac{2}{5}} = \\left(2^5\\right)^{\\frac{2}{5}} = 2^2 = 4$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = 25 - 4 = \\boxed{21}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$\\frac{1}{\\log_5 6} = \\log_6 5 \\Rightarrow 36^{\\log_6 5} = 25$$", puncte_maxime: 3 },
      { descriere: "Calcularea valorii celui de-al doilea termen: $$32^{\\frac{2}{5}} = 4$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = 25 - 4 = \\boxed{21}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-189', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritmic minus logaritm',
    statement: 'Calculați valoarea expresiei:\n$$E = 9^{\\log_3 7} - \\log_4 64$$',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$9^{\\log_3 7} = \\left(3^2\\right)^{\\log_3 7} = 3^{2\\log_3 7} = 7^2 = 49$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$\\log_4 64 = 3$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = 49 - 3 = \\boxed{46}$$',
    barem: [
      { descriere: "Calcularea primului termen: $$9^{\\log_3 7} = \\left(3^2\\right)^{\\log_3 7} = 3^{2\\log_3 7} = 7^2 = 49$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen: $$\\log_4 64 = 3$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 49 - 3 = \\boxed{46}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-190', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm cu coeficient plus logaritm cu bază subunitară',
    statement: 'Calculați valoarea expresiei:\n$$E = 2\\log_3 5 + \\log_{\\frac{1}{3}} 75$$',
    solution: '**Pasul 1.** Transformarea primului termen:\n$$2\\log_3 5 = \\log_3 25$$\n\n**Pasul 2.** Transformarea celui de-al doilea termen:\n$$\\log_{\\frac{1}{3}} 75 = -\\log_3 75$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = \\log_3 25 - \\log_3 75 = \\log_3 \\frac{25}{75} = \\log_3 \\frac{1}{3} = \\boxed{-1}$$',
    barem: [
      { descriere: "Obținerea egalității $$2\\log_3 5 = \\log_3 25$$", puncte_maxime: 2 },
      { descriere: "Obținerea egalității $$\\log_{\\frac{1}{3}} 75 = -\\log_3 75$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\log_3 25 - \\log_3 75 = \\log_3 \\frac{25}{75} = \\log_3 \\frac{1}{3} = \\boxed{-1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-191', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferență de logaritmi din radicali cu baze diferite',
    statement: 'Calculați valoarea expresiei:\n$$a = \\log_2\\left(16^{\\frac{1}{2}}\\right) - \\log_3\\left(\\left(\\frac{1}{9}\\right)^{\\frac{1}{2}}\\right)$$',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$\\log_2\\left(16^{\\frac{1}{2}}\\right) = \\log_2 4 = 2$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$\\log_3\\left(\\left(\\frac{1}{9}\\right)^{\\frac{1}{2}}\\right) = \\log_3 \\frac{1}{3} = -1$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$a = 2 - (-1) = \\boxed{3}$$',
    barem: [
      { descriere: "Calcularea primului termen: $$\\log_2\\left(16^{\\frac{1}{2}}\\right) = \\log_2 4 = 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen: $$\\log_3\\left(\\left(\\frac{1}{9}\\right)^{\\frac{1}{2}}\\right) = \\log_3 \\frac{1}{3} = -1$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$a = 2 - (-1) = \\boxed{3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-192', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Logaritm cu coeficient minus logaritm',
    statement: 'Calculați valoarea expresiei:\n$$E = 2\\log_3 6 - \\log_3 4$$',
    solution: '**Pasul 1.** Transformarea primului termen:\n$$2\\log_3 6 = \\log_3 36$$\n\n**Pasul 2.** Determinarea valorii expresiei:\n$$E = \\log_3 36 - \\log_3 4 = \\log_3 9 = \\boxed{2}$$',
    barem: [
      { descriere: "Aplicarea proprietății logaritmului pentru transformarea primului termen: $$2\\log_3 6 = \\log_3 36$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\log_3 36 - \\log_3 4 = \\log_3 9 = \\boxed{2}$$", puncte_maxime: 3 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-193', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Sumă și diferență de trei logaritmi în aceeași bază',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_3 54 - \\log_3 2 + \\log_3 81$$',
    solution: '**Pasul 1.** Calcularea diferenței primilor doi termeni:\n$$\\log_3 54 - \\log_3 2 = \\log_3 \\frac{54}{2} = \\log_3 27 = 3$$\n\n**Pasul 2.** Calcularea celui de-al treilea termen:\n$$\\log_3 81 = \\log_3 3^4 = 4$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = 3 + 4 = \\boxed{7}$$',
    barem: [
      { descriere: "Calcularea diferenței primilor doi termeni: $$\\log_3 54 - \\log_3 2 = \\log_3 \\frac{54}{2} = \\log_3 27 = 3$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al treilea termen: $$\\log_3 81 = \\log_3 3^4 = 4$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 3 + 4 = \\boxed{7}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-194', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Sumă de logaritmi și putere cu exponent logaritmic dublu-imbricat plus logaritm cu bază subunitară',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{12} 3 + \\log_{12} 4 + 12^{\\log_{144} 4} + \\log_{\\frac{1}{2}} 8$$',
    solution: '**Pasul 1.** Calcularea sumei primilor doi termeni:\n$$\\log_{12} 3 + \\log_{12} 4 = \\log_{12} 12 = 1$$\n\n**Pasul 2.** Calcularea termenului exponențial:\n$$12^{\\log_{144} 4} = 12^{\\frac{1}{2}\\log_{12} 4} = \\left(12^{\\log_{12} 4}\\right)^{\\frac{1}{2}} = 4^{\\frac{1}{2}} = 2$$\n\n**Pasul 3.** Calcularea ultimului termen:\n$$\\log_{\\frac{1}{2}} 8 = \\log_{2^{-1}} 2^3 = -3$$\n\n**Pasul 4.** Determinarea valorii expresiei:\n$$E = 1 + 2 - 3 = \\boxed{0}$$',
    barem: [
      { descriere: "Calcularea sumei primilor doi termeni ai expresiei: $$\\log_{12} 3 + \\log_{12} 4 = 1$$", puncte_maxime: 1 },
      { descriere: "Calcularea termenului exponențial: $$12^{\\log_{144} 4} = 12^{\\frac{1}{2}\\log_{12} 4} = 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea termenului logaritmic: $$\\log_{\\frac{1}{2}} 8 = -3$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = 1 + 2 - 3 = \\boxed{0}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-195', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritmic plus logaritm minus radical de ordinul 3 — verificare număr întreg',
    statement: 'Arătați că numărul:\n$$a = 2^{\\log_8 27} + \\log_{\\frac{1}{5}} 25 - \\sqrt[3]{125}$$\neste întreg.',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$2^{\\log_8 27} = 2^{\\log_{2^3} 3^3} = 2^{\\log_2 3} = 3$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$\\log_{\\frac{1}{5}} 25 = \\log_{5^{-1}} 5^2 = -2$$\n\n**Pasul 3.** Calcularea radicalului:\n$$\\sqrt[3]{125} = 5$$\n\n**Pasul 4.** Determinarea valorii expresiei și verificarea că este întreg:\n$$a = 3 - 2 - 5 = \\boxed{-4 \\in \\mathbb{Z}}$$',
    barem: [
      { descriere: "Calcularea primului termen: $$2^{\\log_8 27} = 2^{\\log_2 3} = 3$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen: $$\\log_{\\frac{1}{5}} 25 = -2$$", puncte_maxime: 1 },
      { descriere: "Calcularea radicalului: $$\\sqrt[3]{125} = 5$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei și verificarea că este număr întreg: $$a = 3 - 2 - 5 = \\boxed{-4 \\in \\mathbb{Z}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-196', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Sumă de puteri cu exponenți inversul unei diferențe și opusul unui logaritm',
    statement: 'Calculați valoarea expresiei:\n$$a = 49^{1-\\log_7 2} + 5^{-\\log_5 4}$$',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$49^{1-\\log_7 2} = \\frac{49}{49^{\\log_7 2}} = \\frac{49}{\\left(7^2\\right)^{\\log_7 2}} = \\frac{49}{2^2} = \\frac{49}{4}$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$5^{-\\log_5 4} = \\left(5^{\\log_5 4}\\right)^{-1} = 4^{-1} = \\frac{1}{4}$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$a = \\frac{49}{4} + \\frac{1}{4} = \\boxed{\\frac{25}{2}}$$',
    barem: [
      { descriere: "Calcularea primului termen: $$49^{1-\\log_7 2} = \\frac{49}{49^{\\log_7 2}} = \\frac{49}{\\left(7^2\\right)^{\\log_7 2}} = \\frac{49}{4}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen: $$5^{-\\log_5 4} = \\left(5^{\\log_5 4}\\right)^{-1} = \\frac{1}{4}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$a = \\frac{49}{4} + \\frac{1}{4} = \\boxed{\\frac{25}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-197', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Trei puteri cu exponenți logaritmici distincți',
    statement: 'Calculați valoarea expresiei:\n$$E = 36^{\\log_6 5} + 10^{1-\\lg 2} - 3^{\\log_9 36}$$',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$36^{\\log_6 5} = \\left(6^2\\right)^{\\log_6 5} = 5^2 = 25$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$10^{1-\\lg 2} = \\frac{10}{10^{\\lg 2}} = \\frac{10}{2} = 5$$\n\n**Pasul 3.** Calcularea celui de-al treilea termen:\n$$3^{\\log_9 36} = 3^{\\frac{1}{2}\\log_3 36} = 36^{\\frac{1}{2}} = 6$$\n\n**Pasul 4.** Determinarea valorii expresiei:\n$$E = 25 + 5 - 6 = \\boxed{24}$$',
    barem: [
      { descriere: "Calcularea primului termen: $$36^{\\log_6 5} = \\left(6^2\\right)^{\\log_6 5} = 5^2 = 25$$", puncte_maxime: 1 },
      { descriere: "Calcularea celui de-al doilea termen: $$10^{1-\\lg 2} = \\frac{10}{10^{\\lg 2}} = \\frac{10}{2} = 5$$", puncte_maxime: 1 },
      { descriere: "Calcularea celui de-al treilea termen: $$3^{\\log_9 36} = 3^{\\frac{1}{2}\\log_3 36} = 36^{\\frac{1}{2}} = 6$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 25 + 5 - 6 = \\boxed{24}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-198', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Logaritm cu bază subunitară dintr-un produs de logaritmi',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_{\\frac{1}{4}} \\left(\\log_2 3 \\cdot \\log_3 4\\right)$$',
    solution: '**Pasul 1.** Simplificarea produsului din interiorul logaritmului, folosind proprietatea $\\log_a b \\cdot \\log_b c = \\log_a c$:\n$$\\log_2 3 \\cdot \\log_3 4 = \\log_2 4 = 2$$\n\n**Pasul 2.** Determinarea valorii expresiei:\n$$E = \\log_{\\frac{1}{4}} 2 = \\log_{2^{-2}} 2^1 = \\boxed{-\\frac{1}{2}}$$',
    barem: [
      { descriere: "Simplificarea produsului din interiorul logaritmului: $$\\log_2 3 \\cdot \\log_3 4 = \\log_2 4 = 2$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii expresiei: $$E = \\log_{\\frac{1}{4}} 2 = \\boxed{-\\frac{1}{2}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-199', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Putere cu exponent diferență de logaritmi din radicali',
    statement: 'Calculați valoarea expresiei:\n$$E = 25^{\\log_5 \\left(3\\sqrt{5}\\right) - \\log_5 \\sqrt{3}}$$',
    solution: '**Pasul 1.** Simplificarea exponentului:\n$$\\log_5 \\left(3\\sqrt{5}\\right) - \\log_5 \\sqrt{3} = \\log_5 \\frac{3\\sqrt{5}}{\\sqrt{3}}$$\n\n**Pasul 2.** Determinarea valorii expresiei:\n$$E = 25^{\\log_5 \\frac{3\\sqrt{5}}{\\sqrt{3}}} = 5^{2\\log_5 \\frac{3\\sqrt{5}}{\\sqrt{3}}} = \\left(\\frac{3\\sqrt{5}}{\\sqrt{3}}\\right)^2 = \\frac{9 \\cdot 5}{3} = \\boxed{15}$$',
    barem: [
      { descriere: "Aplicarea proprietății diferenței logaritmilor cu aceeași bază: $$\\log_5 \\left(3\\sqrt{5}\\right) - \\log_5 \\sqrt{3} = \\log_5 \\frac{3\\sqrt{5}}{\\sqrt{3}}$$", puncte_maxime: 2 },
      { descriere: "Scrierea bazei $25 = 5^2$ și aplicarea identității logaritmice fundamentale: $$25^{\\log_5 \\frac{3\\sqrt{5}}{\\sqrt{3}}} = 5^{2\\log_5 \\frac{3\\sqrt{5}}{\\sqrt{3}}} = \\left(\\frac{3\\sqrt{5}}{\\sqrt{3}}\\right)^2$$", puncte_maxime: 2 },
      { descriere: "Efectuarea calculelor și obținerea valorii finale a expresiei: $$\\frac{9 \\cdot 5}{3} = \\boxed{15}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-200', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Sumă de patru logaritmi cu baze diferite',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_3 27 + \\log_8 2 + \\log_{\\sqrt{5}} \\frac{1}{5} + \\log_{\\frac{1}{7}} \\sqrt[3]{7}$$',
    solution: '**Pasul 1.** Calcularea primului termen: $$\\log_3 27 = 3$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen: $$\\log_8 2 = \\frac{1}{3}$$\n\n**Pasul 3.** Calcularea celui de-al treilea termen: $$\\log_{\\sqrt{5}} \\frac{1}{5} = \\log_{5^{\\frac{1}{2}}} 5^{-1} = -2$$\n\n**Pasul 4.** Calcularea celui de-al patrulea termen: $$\\log_{\\frac{1}{7}} \\sqrt[3]{7} = \\log_{7^{-1}} 7^{\\frac{1}{3}} = -\\frac{1}{3}$$\n\n**Pasul 5.** Determinarea valorii expresiei:\n$$E = 3 + \\frac{1}{3} - 2 - \\frac{1}{3} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea primilor doi termeni ai expresiei: $$\\log_3 27 = 3$$ și $$\\log_8 2 = \\frac{1}{3}$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al treilea termen: $$\\log_{\\sqrt{5}} \\frac{1}{5} = \\log_{5^{\\frac{1}{2}}} 5^{-1} = -2$$", puncte_maxime: 1 },
      { descriere: "Calcularea celui de-al patrulea termen: $$\\log_{\\frac{1}{7}} \\sqrt[3]{7} = \\log_{7^{-1}} 7^{\\frac{1}{3}} = -\\frac{1}{3}$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = 3 + \\frac{1}{3} - 2 - \\frac{1}{3} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-201', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere negativă a unei fracții plus diferență de logaritmi',
    statement: 'Calculați valoarea expresiei:\n$$E = \\left(\\frac{8}{27}\\right)^{-\\frac{1}{3}} + \\log_3 36 - \\log_3 4$$',
    solution: '**Pasul 1.** Calcularea puterii:\n$$\\left(\\frac{8}{27}\\right)^{-\\frac{1}{3}} = \\left(\\frac{27}{8}\\right)^{\\frac{1}{3}} = \\frac{3}{2}$$\n\n**Pasul 2.** Calcularea diferenței de logaritmi:\n$$\\log_3 36 - \\log_3 4 = \\log_3 9 = 2$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = \\frac{3}{2} + 2 = \\boxed{\\frac{7}{2}}$$',
    barem: [
      { descriere: "Calcularea puterii cu exponent fracționar negativ: $$\\left(\\frac{8}{27}\\right)^{-\\frac{1}{3}} = \\left(\\frac{27}{8}\\right)^{\\frac{1}{3}} = \\frac{3}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea diferenței de logaritmi: $$\\log_3 36 - \\log_3 4 = \\log_3 9 = 2$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{3}{2} + 2 = \\boxed{\\frac{7}{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-202', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Produs cu paranteză la putere cu exponent logaritmic',
    statement: 'Calculați valoarea expresiei:\n$$E = \\frac{4}{5} \\cdot \\left[1 + \\left(\\frac{1}{4}\\right)^{-3}\\right]^{\\log_{65} 5}$$',
    solution: '**Pasul 1.** Calcularea valorii din paranteză:\n$$\\left(\\frac{1}{4}\\right)^{-3} = 64 \\Rightarrow 1 + 64 = 65$$\n\n**Pasul 2.** Aplicarea proprietății $a^{\\log_a b} = b$:\n$$65^{\\log_{65} 5} = 5$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = \\frac{4}{5} \\cdot 5 = \\boxed{4}$$',
    barem: [
      { descriere: "Calcularea valorii din paranteză: $$\\left(\\frac{1}{4}\\right)^{-3} = 64$$ și obținerea $$1 + 64 = 65$$", puncte_maxime: 2 },
      { descriere: "Aplicarea identității logaritmice fundamentale: $$65^{\\log_{65} 5} = 5$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\frac{4}{5} \\cdot 5 = \\boxed{4}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-203', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritmic minus logaritm simplu',
    statement: 'Calculați valoarea expresiei:\n$$E = 9^{\\log_3 5} - \\log_5 25$$',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$9^{\\log_3 5} = \\left(3^2\\right)^{\\log_3 5} = 3^{2\\log_3 5} = 5^2 = 25$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$\\log_5 25 = 2$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = 25 - 2 = \\boxed{23}$$',
    barem: [
      { descriere: "Calcularea primului termen al expresiei: $$9^{\\log_3 5} = \\left(3^2\\right)^{\\log_3 5} = 3^{2\\log_3 5} = 5^2 = 25$$", puncte_maxime: 3 },
      { descriere: "Calcularea celui de-al doilea termen al expresiei: $$\\log_5 25 = 2$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = 25 - 2 = \\boxed{23}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-204', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Logaritm minus radical plus putere cu exponent logaritmic în bază irațională',
    statement: 'Calculați valoarea expresiei:\n$$E = \\log_3 27 - \\sqrt{6\\tfrac{1}{4}} + 3^{\\log_{\\sqrt{3}} \\frac{\\sqrt{2}}{2}}$$',
    solution: '**Pasul 1.** Calcularea primilor doi termeni:\n$$\\log_3 27 = 3, \\qquad \\sqrt{6\\tfrac{1}{4}} = \\sqrt{\\frac{25}{4}} = \\frac{5}{2}$$\n\n**Pasul 2.** Calcularea celui de-al treilea termen:\n$$3^{\\log_{\\sqrt{3}} \\frac{\\sqrt{2}}{2}} = 3^{2\\log_3 \\frac{\\sqrt{2}}{2}} = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{1}{2}$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = 3 - \\frac{5}{2} + \\frac{1}{2} = \\boxed{1}$$',
    barem: [
      { descriere: "Calcularea primilor doi termeni ai expresiei: $$\\log_3 27 = 3$$ și $$\\sqrt{6\\tfrac{1}{4}} = \\sqrt{\\frac{25}{4}} = \\frac{5}{2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii celui de-al treilea termen: $$3^{\\log_{\\sqrt{3}} \\frac{\\sqrt{2}}{2}} = 3^{2\\log_3 \\frac{\\sqrt{2}}{2}} = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{1}{2}$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = 3 - \\frac{5}{2} + \\frac{1}{2} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-205', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent sumă de 1 și logaritm — verificare pătrat perfect',
    statement: 'Arătați că valoarea expresiei:\n$$E = 9^{1+\\log_3 2}$$\neste un pătrat perfect.',
    solution: '**Pasul 1.** Calcularea valorii expresiei:\n$$E = 9^{1+\\log_3 2} = 9 \\cdot 9^{\\log_3 2} = 9 \\cdot 3^{2\\log_3 2} = 9 \\cdot 2^2 = 9 \\cdot 4 = 36$$\n\n**Pasul 2.** Verificarea că este pătrat perfect:\n$$E = 36 = \\boxed{6^2}$$',
    barem: [
      { descriere: "Aplicarea proprietăților puterilor pentru a scrie $$9^{1+\\log_3 2} = 9 \\cdot 9^{\\log_3 2} = 9 \\cdot 3^{2\\log_3 2}$$", puncte_maxime: 2 },
      { descriere: "Calcularea valorii expresiei $$E = 9 \\cdot 2^2 = 36$$", puncte_maxime: 2 },
      { descriere: "Verificarea faptului că valoarea expresiei este un pătrat perfect: $$E = 36 = \\boxed{6^2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-206', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent diferență de 1 și logaritm',
    statement: 'Calculați valoarea expresiei:\n$$a = 27^{1-\\log_3 2}$$',
    solution: '**Pasul 1.** Aplicarea proprietăților puterilor:\n$$27^{1-\\log_3 2} = \\frac{27}{27^{\\log_3 2}} = \\frac{27}{\\left(3^3\\right)^{\\log_3 2}} = \\frac{27}{3^{3\\log_3 2}} = \\frac{27}{\\left(3^{\\log_3 2}\\right)^3} = \\frac{27}{2^3}$$\n\n**Pasul 2.** Determinarea valorii finale a expresiei:\n$$a = \\boxed{\\frac{27}{8}}$$',
    barem: [
      { descriere: "Aplicarea proprietăților puterilor și a identității fundamentale a logaritmilor pentru simplificarea expresiei: $$27^{1-\\log_3 2} = \\frac{27}{27^{\\log_3 2}} = \\frac{27}{\\left(3^3\\right)^{\\log_3 2}} = \\frac{27}{2^3}$$", puncte_maxime: 3 },
      { descriere: "Determinarea valorii finale a expresiei: $$a = \\boxed{\\frac{27}{8}}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-207', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent logaritmic dintr-un radical plus diferență de logaritmi — verificare pătrat perfect',
    statement: 'Să se arate că numărul:\n$$a = 4^{\\log_2 \\sqrt{7}} + \\log_5 75 - \\log_5 3$$\neste un pătrat perfect.',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$4^{\\log_2 \\sqrt{7}} = \\left(2^2\\right)^{\\log_2 \\sqrt{7}} = 2^{2\\log_2 \\sqrt{7}} = \\left(\\sqrt{7}\\right)^2 = 7$$\n\n**Pasul 2.** Calcularea diferenței de logaritmi:\n$$\\log_5 75 - \\log_5 3 = \\log_5 \\frac{75}{3} = \\log_5 25 = 2$$\n\n**Pasul 3.** Determinarea valorii expresiei și verificarea că este pătrat perfect:\n$$a = 7 + 2 = \\boxed{9 = 3^2}$$',
    barem: [
      { descriere: "Calcularea valorii primului termen: $$4^{\\log_2 \\sqrt{7}} = 7$$", puncte_maxime: 2 },
      { descriere: "Calcularea diferenței de logaritmi: $$\\log_5 75 - \\log_5 3 = 2$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii numărului $a$ și arătarea că acesta este pătrat perfect: $$\\boxed{a = 9 = 3^2}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-208', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Putere cu exponent inversul unui logaritm minus radical de ordinul 6',
    statement: 'Calculați valoarea expresiei:\n$$E = 25^{\\frac{1}{\\log_2 5}} - 64^{\\frac{1}{6}}$$',
    solution: '**Pasul 1.** Transformarea exponentului primului termen și calcularea valorii sale:\n$$\\frac{1}{\\log_2 5} = \\log_5 2 \\Rightarrow 25^{\\log_5 2} = \\left(5^2\\right)^{\\log_5 2} = 2^2 = 4$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$64^{\\frac{1}{6}} = \\left(2^6\\right)^{\\frac{1}{6}} = 2$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = 4 - 2 = \\boxed{2}$$',
    barem: [
      { descriere: "Transformarea exponentului și calcularea valorii primului termen: $$\\frac{1}{\\log_2 5} = \\log_5 2 \\Rightarrow 25^{\\log_5 2} = \\left(5^2\\right)^{\\log_5 2} = 4$$", puncte_maxime: 3 },
      { descriere: "Calcularea celui de-al doilea termen $$64^{\\frac{1}{6}} = \\left(2^6\\right)^{\\frac{1}{6}} = 2$$ și determinarea valorii expresiei: $$E = 4 - 2 = \\boxed{2}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-209', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Sumă de logaritmi dublu-imbricați',
    statement: 'Calculați valoarea expresiei:\n$$a = \\log_3\\left(3\\cdot\\log_3 27\\right) + \\log_{\\frac{1}{2}}\\left(\\log_2 \\sqrt{2}\\right)$$',
    solution: '**Pasul 1.** Calcularea primului termen:\n$$\\log_3\\left(3\\cdot\\log_3 27\\right) = \\log_3(3\\cdot 3) = \\log_3 9 = 2$$\n\n**Pasul 2.** Calcularea celui de-al doilea termen:\n$$\\log_{\\frac{1}{2}}\\left(\\log_2 \\sqrt{2}\\right) = \\log_{\\frac{1}{2}} \\frac{1}{2} = 1$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$a = 2 + 1 = \\boxed{3}$$',
    barem: [
      { descriere: "Calcularea primului termen al expresiei: $$\\log_3\\left(3\\cdot\\log_3 27\\right) = \\log_3 9 = 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea celui de-al doilea termen al expresiei: $$\\log_{\\frac{1}{2}}\\left(\\log_2 \\sqrt{2}\\right) = \\log_{\\frac{1}{2}} \\frac{1}{2} = 1$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$a = 2 + 1 = \\boxed{3}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-210', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Media aritmetică a doi logaritmi cu termen irațional care se reduce',
    statement: 'Calculați media aritmetică a numerelor:\n$$a = \\log_3 18 \\quad \\text{și} \\quad b = \\log_9 \\frac{1}{4}$$',
    solution: '**Pasul 1.** Calcularea valorii numărului $a$:\n$$a = \\log_3 18 = \\log_3(9\\cdot 2) = 2 + \\log_3 2$$\n\n**Pasul 2.** Calcularea valorii numărului $b$:\n$$b = \\log_9 \\frac{1}{4} = \\log_{3^2} 2^{-2} = -\\log_3 2$$\n\n**Pasul 3.** Determinarea mediei aritmetice, observând că termenii $\\log_3 2$ se reduc:\n$$\\frac{a+b}{2} = \\frac{2+\\log_3 2-\\log_3 2}{2} = \\frac{2}{2} = \\boxed{1}$$',
    barem: [
      { descriere: "Aducerea la o formă mai simplă a numărului $a$: $$a = \\log_3 18 = 2 + \\log_3 2$$", puncte_maxime: 2 },
      { descriere: "Aducerea la o formă mai simplă a numărului $b$: $$b = \\log_9 \\frac{1}{4} = -\\log_3 2$$", puncte_maxime: 2 },
      { descriere: "Calcularea mediei aritmetice a numerelor $a$ și $b$: $$\\frac{a+b}{2} = \\frac{2+\\log_3 2 - \\log_3 2}{2} = \\boxed{1}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-211', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical dintr-o putere a lui 10 cu exponent sumă și logaritm zecimal',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{10^{2+\\frac{1}{2}\\lg 16}}$$',
    solution: '**Pasul 1.** Simplificarea celui de-al doilea termen din exponent:\n$$\\frac{1}{2}\\lg 16 = \\lg 16^{\\frac{1}{2}} = \\lg 4$$\n\n**Pasul 2.** Simplificarea exponentului:\n$$2 + \\lg 4 = \\lg 100 + \\lg 4 = \\lg 400$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = \\sqrt{10^{\\lg 400}} = \\sqrt{400} = \\boxed{20}$$',
    barem: [
      { descriere: "Obținerea egalității $$\\frac{1}{2}\\lg 16 = \\lg 4$$", puncte_maxime: 2 },
      { descriere: "Simplificarea exponentului: $$2 + \\lg 4 = \\lg 100 + \\lg 4 = \\lg 400$$", puncte_maxime: 1 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt{10^{\\lg 400}} = \\sqrt{400} = \\boxed{20}$$", puncte_maxime: 2 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-212', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Radical dintr-o sumă de puteri cu exponenți inversul unor logaritmi',
    statement: 'Calculați valoarea expresiei:\n$$E = \\sqrt{25^{\\frac{1}{\\log_6 5}} + 49^{\\frac{1}{\\log_6 7}}}$$',
    solution: '**Pasul 1.** Transformarea exponentului și calcularea primului termen de sub radical:\n$$\\frac{1}{\\log_6 5} = \\log_5 6 \\Rightarrow 25^{\\log_5 6} = \\left(5^2\\right)^{\\log_5 6} = 6^2 = 36$$\n\n**Pasul 2.** Transformarea exponentului și calcularea celui de-al doilea termen de sub radical:\n$$\\frac{1}{\\log_6 7} = \\log_7 6 \\Rightarrow 49^{\\log_7 6} = \\left(7^2\\right)^{\\log_7 6} = 6^2 = 36$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$E = \\sqrt{36+36} = \\sqrt{72} = \\boxed{6\\sqrt{2}}$$',
    barem: [
      { descriere: "Aplicarea identității $\\frac{1}{\\log_6 5} = \\log_5 6$ și calcularea primului termen de sub radical: $$25^{\\frac{1}{\\log_6 5}} = 36$$", puncte_maxime: 2 },
      { descriere: "Aplicarea identității $\\frac{1}{\\log_6 7} = \\log_7 6$ și calcularea celui de-al doilea termen de sub radical: $$49^{\\frac{1}{\\log_6 7}} = 36$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$E = \\sqrt{36+36} = \\sqrt{72} = \\boxed{6\\sqrt{2}}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },
    {
    id: 'ca-213', categoryId: 'algebra', subcategoryId: 'calcul-algebric',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Putere cu exponent sumă de logaritmi în baza radical 5',
    statement: 'Calculați valoarea expresiei:\n$$a = 5^{\\log_{\\sqrt{5}} 4 + 2\\log_5 3}$$',
    solution: '**Pasul 1.** Transformarea primului termen din exponent:\n$$\\log_{\\sqrt{5}} 4 = 2\\log_5 4$$\n\n**Pasul 2.** Combinarea termenilor din exponent:\n$$2\\log_5 4 + 2\\log_5 3 = 2\\log_5 12 = \\log_5 144$$\n\n**Pasul 3.** Determinarea valorii expresiei:\n$$a = 5^{\\log_5 144} = \\boxed{144}$$',
    barem: [
      { descriere: "Aducerea logaritmilor la aceeași bază: $$\\log_{\\sqrt{5}} 4 = 2\\log_5 4$$", puncte_maxime: 2 },
      { descriere: "Aplicarea proprietăților logaritmilor pentru adunarea termenilor din exponent: $$2\\log_5 4 + 2\\log_5 3 = 2\\log_5 12 = \\log_5 144$$", puncte_maxime: 2 },
      { descriere: "Determinarea valorii expresiei: $$a = 5^{\\log_5 144} = \\boxed{144}$$", puncte_maxime: 1 }
    ],
    baremEstimat: true
  },

  /* ============================================================
     ALGEBRĂ — Inecuații
     ============================================================ */
  {
    id: 'rat-in-001', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu fracții și numitor comun 1−x²',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{1}{x+1} < \\frac{2x+3}{x-1}+\\frac{x}{1-x^2}$$',
    solution: '**Domeniu:** $x \\neq \\pm 1$. Notăm că $1-x^2 = -(x+1)(x-1)$.\n\nAducem totul în stânga; numitor comun $(x+1)(x-1)$:\n\n$$\\frac{(x-1)-(2x+3)(x+1)+x}{(x+1)(x-1)} < 0$$\n\nNumărător: $(x-1)-(2x^2+5x+3)+x = -2x^2-3x-4$.\n\n$\\Delta = 9 - 32 = -23 < 0$ și coef. lui $x^2$ este $-2 < 0$, deci $-2x^2-3x-4 < 0$ $\\forall x \\in \\mathbb{R}$.\n\nInecuația devine $\\dfrac{\\text{negativ}}{(x+1)(x-1)} < 0$, adică $(x+1)(x-1) > 0 \\iff x^2 > 1$.\n\n$$\\boxed{x \\in (-\\infty,\\,-1) \\cup (1,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-002', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu fracție și termen întreg',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{4}{x-3} \\geq x$$',
    solution: '**Domeniu:** $x \\neq 3$.\n\n$$\\frac{4}{x-3}-x \\geq 0 \\iff \\frac{4-x(x-3)}{x-3} \\geq 0 \\iff \\frac{-x^2+3x+4}{x-3} \\geq 0 \\iff \\frac{(x-4)(x+1)}{x-3} \\leq 0$$\n\nTabel de semne:\n\n| $x$ | $(-\\infty,-1)$ | $-1$ | $(-1,3)$ | $3$ | $(3,4)$ | $4$ | $(4,+\\infty)$ |\n|---|---|---|---|---|---|---|---|\n| $x+1$ | $-$ | $0$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| $x-4$ | $-$ | $-$ | $-$ | $-$ | $-$ | $0$ | $+$ |\n| $x-3$ | $-$ | $-$ | $-$ | ND | $+$ | $+$ | $+$ |\n| raport | $-$ | $0$ | $+$ | ND | $-$ | $0$ | $+$ |\n\n$$\\boxed{x \\in (-\\infty,\\,-1] \\cup (3,\\,4]}$$'
  },
  {
    id: 'rat-in-003', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu fracție și termen pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{x}{x+4} < 3x$$',
    solution: '**Domeniu:** $x \\neq -4$.\n\n$$\\frac{x}{x+4}-3x < 0 \\iff \\frac{x-3x(x+4)}{x+4} < 0 \\iff \\frac{-3x^2-11x}{x+4} < 0 \\iff \\frac{x(3x+11)}{x+4} > 0$$\n\nTabel de semne (zeros: $x=-4$ exclus, $x=-\\tfrac{11}{3}$, $x=0$):\n\n| $x$ | $(-\\infty,-4)$ | $(-4,-\\tfrac{11}{3})$ | $(-\\tfrac{11}{3},0)$ | $0$ | $(0,+\\infty)$ |\n|---|---|---|---|---|---|\n| $x$ | $-$ | $-$ | $-$ | $0$ | $+$ |\n| $3x+11$ | $-$ | $-$ | $+$ | $+$ | $+$ |\n| $x+4$ | $-$ | $+$ | $+$ | $+$ | $+$ |\n| raport | $-$ | $+$ | $-$ | $0$ | $+$ |\n\n$$\\boxed{x \\in \\left(-4,\\,-\\dfrac{11}{3}\\right) \\cup (0,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-004', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu numitor logaritmic și numărător cubic',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{x^3-4x}{\\ln(x+5)-\\ln 3} \\leq 0$$',
    solution: '**Domeniu:** $x > -5$, $x \\neq -2$ (anulează numitorul).\n\nNumărător: $x^3-4x = x(x-2)(x+2)$, zeros: $-2, 0, 2$.\n\nNumitor: $\\ln\\dfrac{x+5}{3}$; negativ pe $(-5,-2)$, pozitiv pe $(-2,+\\infty)$.\n\n| $x$ | $(-5,-2)$ | $(-2,0)$ | $0$ | $(0,2)$ | $2$ | $(2,+\\infty)$ |\n|---|---|---|---|---|---|---|\n| $x(x-2)(x+2)$ | $-$ | $+$ | $0$ | $-$ | $0$ | $+$ |\n| $\\ln\\frac{x+5}{3}$ | $-$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| raport | $+$ | $+$ | $0$ | $-$ | $0$ | $+$ |\n\n$$\\boxed{x \\in [0,\\,2]}$$'
  },
  {
    id: 'rat-in-005', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu modul la numărător și logaritm la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{|x^2-9|}{\\log_{0{,}5} x} \\geq 0$$',
    solution: '**Domeniu:** $x > 0$, $x \\neq 1$ (numitorul ar fi $0$).\n\n$|x^2-9| \\geq 0$ mereu; este $= 0$ când $x = 3$.\n\nDeoarece baza $0{,}5 < 1$, $\\log_{0{,}5}$ este descrescător:\n$\\log_{0{,}5} x > 0 \\iff x < 1$;\\ $\\log_{0{,}5} x < 0 \\iff x > 1$.\n\n**Cazul 1:** $x \\in (0,1)$: numărător $\\geq 0$, numitor $> 0$ $\\Rightarrow$ raport $\\geq 0$ ✓\n\n**Cazul 2:** $x = 3$: numărător $= 0$ $\\Rightarrow$ raport $= 0 \\geq 0$ ✓\n\n**Cazul 3:** $x \\in (1,+\\infty)$, $x \\neq 3$: numărător $> 0$, numitor $< 0$ $\\Rightarrow$ raport $< 0$ ✗\n\n$$\\boxed{x \\in (0,\\,1) \\cup \\{3\\}}$$'
  },
  {
    id: 'rat-in-006', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radical la numărător și expresie exponențială la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\sqrt{x+3}}{4^x-6\\cdot 2^x+8} \\leq 0$$',
    solution: '**Domeniu:** $x \\geq -3$; numitorul $\\neq 0$.\n\nFie $t = 2^x > 0$: $t^2-6t+8=(t-2)(t-4)=0 \\Rightarrow x=1$ sau $x=2$ (excluse).\n\nSemnul numitorului $(2^x-2)(2^x-4)$:\n$x < 1$: $(-)(-) = +$;\\ $1 < x < 2$: $(+)(-) = -$;\\ $x > 2$: $(+)(+) = +$.\n\nNumărător $\\sqrt{x+3} \\geq 0$; zero la $x = -3$.\n\n| $x$ | $-3$ | $(-3,1)$ | $(1,2)$ | $(2,+\\infty)$ |\n|---|---|---|---|---|\n| $\\sqrt{x+3}$ | $0$ | $+$ | $+$ | $+$ |\n| $(2^x-2)(2^x-4)$ | $+$ | $+$ | $-$ | $+$ |\n| raport | $0$ | $+$ | $-$ | $+$ |\n\n$$\\boxed{x \\in \\{-3\\} \\cup (1,\\,2)}$$'
  },
  {
    id: 'rat-in-007', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu fracții cu același factor la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{x+3}{(x-1)(x+5)} \\geq \\frac{1}{x-1}$$',
    solution: '**Domeniu:** $x \\neq 1$, $x \\neq -5$.\n\n$$\\frac{x+3}{(x-1)(x+5)}-\\frac{1}{x-1} \\geq 0 \\iff \\frac{x+3-(x+5)}{(x-1)(x+5)} \\geq 0 \\iff \\frac{-2}{(x-1)(x+5)} \\geq 0$$\n\nDeoarece $-2 < 0$, inecuația se inversează:\n\n$$(x-1)(x+5) \\leq 0$$\n\nDar numitorul $\\neq 0$ (domeniu), deci $(x-1)(x+5) < 0 \\iff -5 < x < 1$.\n\n$$\\boxed{x \\in (-5,\\,1)}$$'
  },
  {
    id: 'rat-in-008', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radical și numitor pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{(7-2x)\\sqrt{x-2}}{x^2-16} > 0$$',
    solution: '**Domeniu:** $x \\geq 2$, $x \\neq 4$.\n\nPentru inegalitate strictă trebuie $\\sqrt{x-2} > 0 \\Rightarrow x > 2$.\n\n$x^2-16 = (x-4)(x+4)$; pentru $x > 2$: $x+4 > 0$, deci semnul numitorului = semnul lui $x-4$.\n\n| $x$ | $(2,\\,\\frac{7}{2})$ | $\\frac{7}{2}$ | $(\\frac{7}{2},4)$ | $4$ | $(4,+\\infty)$ |\n|---|---|---|---|---|---|\n| $7-2x$ | $+$ | $0$ | $-$ | $-$ | $-$ |\n| $\\sqrt{x-2}$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| $x^2-16$ | $-$ | $-$ | $-$ | ND | $+$ |\n| raport | $-$ | $0$ | $+$ | ND | $-$ |\n\n$$\\boxed{x \\in \\left(\\dfrac{7}{2},\\,4\\right)}$$'
  },
  {
    id: 'rat-in-009', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu modul la numărător și logaritm la numitor (baza subunitară)',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{|x-2|}{\\log_{0{,}4}(3x+1)} < 0$$',
    solution: '**Domeniu:** $3x+1 > 0 \\Rightarrow x > -\\dfrac{1}{3}$; $x \\neq 0$ (numitorul ar fi $0$).\n\n$|x-2| \\geq 0$; pentru fracție $< 0$ trebuie numărător $> 0$ (deci $x \\neq 2$) și numitor $< 0$.\n\nDeoarece baza $0{,}4 < 1$:\n$\\log_{0{,}4}(3x+1) < 0 \\iff 3x+1 > 0{,}4^0 = 1 \\iff x > 0$.\n\nDeci condiția devine: $x > 0$ și $x \\neq 2$.\n\n**La $x = 2$:** $|2-2| = 0 \\Rightarrow$ fracție $= 0$, nu $< 0$. Exclus.\n\n$$\\boxed{x \\in (0,\\,2) \\cup (2,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-010', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu termen întreg și fracție cu x la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$x+3 \\geq \\frac{4+3x}{x}$$',
    solution: '**Domeniu:** $x \\neq 0$.\n\n$$x+3-\\frac{4+3x}{x} \\geq 0 \\iff \\frac{x(x+3)-(4+3x)}{x} \\geq 0 \\iff \\frac{x^2-4}{x} \\geq 0 \\iff \\frac{(x-2)(x+2)}{x} \\geq 0$$\n\nTabel de semne:\n\n| $x$ | $(-\\infty,-2)$ | $-2$ | $(-2,0)$ | $0$ | $(0,2)$ | $2$ | $(2,+\\infty)$ |\n|---|---|---|---|---|---|---|---|\n| $x+2$ | $-$ | $0$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| $x-2$ | $-$ | $-$ | $-$ | $-$ | $-$ | $0$ | $+$ |\n| $x$ | $-$ | $-$ | $-$ | ND | $+$ | $+$ | $+$ |\n| raport | $-$ | $0$ | $+$ | ND | $-$ | $0$ | $+$ |\n\n$$\\boxed{x \\in [-2,\\,0) \\cup [2,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-011', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu logaritmi de baze reciproce la numărător',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\log_2(x+1)-\\log_{0{,}5}(x-1)}{x^2-4} > 0$$',
    solution: '**Domeniu:** $x > 1$, $x \\neq 2$.\n\nDeoarece $\\log_{0{,}5}(x-1) = -\\log_2(x-1)$, numărătorul devine:\n$$\\log_2(x+1)+\\log_2(x-1) = \\log_2(x^2-1)$$\n\nSemnul numărătorului: $\\log_2(x^2-1) \\gtrless 0 \\iff x^2-1 \\gtrless 1 \\iff x \\gtrless \\sqrt{2}$.\n\n$x^2-4 = (x-2)(x+2)$; pentru $x > 1$: $x+2 > 0$, deci semnul numitorului = semnul lui $x-2$.\n\n| $x$ | $(1,\\sqrt{2})$ | $\\sqrt{2}$ | $(\\sqrt{2},2)$ | $2$ | $(2,+\\infty)$ |\n|---|---|---|---|---|---|\n| $\\log_2(x^2-1)$ | $-$ | $0$ | $+$ | $+$ | $+$ |\n| $x-2$ | $-$ | $-$ | $-$ | ND | $+$ |\n| raport | $+$ | $0$ | $-$ | ND | $+$ |\n\n$$\\boxed{x \\in (1,\\,\\sqrt{2}) \\cup (2,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-012', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radical la numărător și pătratic la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\sqrt{2x^2-7x+5}}{x^2-16} < 0$$',
    solution: '$2x^2-7x+5 = (2x-5)(x-1)$, zerouri la $x=1$ și $x=\\tfrac{5}{2}$.\n\n**Domeniu:** $x \\leq 1$ sau $x \\geq \\tfrac{5}{2}$; $x \\neq \\pm 4$.\n\nPentru fracție $< 0$: $\\sqrt{2x^2-7x+5} > 0$ (adică $x < 1$ sau $x > \\tfrac{5}{2}$) și $x^2-16 < 0$ (adică $-4 < x < 4$).\n\nIntersecție:\n$x < 1$ și $-4 < x < 4$: $-4 < x < 1$.\n$x > \\tfrac{5}{2}$ și $-4 < x < 4$: $\\tfrac{5}{2} < x < 4$.\n\n$$\\boxed{x \\in \\left(-4,\\,1\\right) \\cup \\left(\\dfrac{5}{2},\\,4\\right)}$$'
  },
  {
    id: 'rat-in-013', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu fracție rațională — numărător și numitor pătratici',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{-x^2-x+2}{x^2-8x+12} \\geq 0$$',
    solution: 'Numărător: $-x^2-x+2 = -(x^2+x-2) = -(x+2)(x-1)$.\n\nNumitor: $x^2-8x+12 = (x-2)(x-6)$. **Domeniu:** $x \\neq 2, x \\neq 6$.\n\n$$\\frac{-(x+2)(x-1)}{(x-2)(x-6)} \\geq 0 \\iff \\frac{(x+2)(x-1)}{(x-2)(x-6)} \\leq 0$$\n\nTabel de semne:\n\n| $x$ | $(-\\infty,-2)$ | $-2$ | $(-2,1)$ | $1$ | $(1,2)$ | $2$ | $(2,6)$ | $6$ | $(6,+\\infty)$ |\n|---|---|---|---|---|---|---|---|---|---|\n| $x+2$ | $-$ | $0$ | $+$ | $+$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| $x-1$ | $-$ | $-$ | $-$ | $0$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| $x-2$ | $-$ | $-$ | $-$ | $-$ | $-$ | ND | $+$ | $+$ | $+$ |\n| $x-6$ | $-$ | $-$ | $-$ | $-$ | $-$ | $-$ | $-$ | ND | $+$ |\n| raport | $+$ | $0$ | $-$ | $0$ | $+$ | ND | $-$ | ND | $+$ |\n\n$$\\boxed{x \\in [-2,\\,1] \\cup (2,\\,6)}$$'
  },
  {
    id: 'rat-in-014', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu logaritm compus și pătrat de logaritm',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\log_{0{,}2}\\!\\left(\\dfrac{25}{x}\\right)+\\log_5^2(x)}{x-26} > 0$$',
    solution: '**Domeniu:** $x > 0$, $x \\neq 26$.\n\nDeoarece $0{,}2 = \\tfrac{1}{5}$:\n$$\\log_{1/5}\\!\\frac{25}{x} = -\\log_5\\frac{25}{x} = -(2-\\log_5 x) = \\log_5 x - 2$$\n\nFie $t = \\log_5 x$; numărătorul devine:\n$$(t-2)+t^2 = t^2+t-2 = (t+2)(t-1)$$\n\n$(t+2)(t-1) = 0 \\Rightarrow t = -2 \\Rightarrow x = \\tfrac{1}{25}$ sau $t = 1 \\Rightarrow x = 5$.\n\nNumeratorul $< 0$ când $-2 < t < 1$, adică $\\tfrac{1}{25} < x < 5$.\nNumeratorul $> 0$ când $t < -2$ sau $t > 1$, adică $x < \\tfrac{1}{25}$ sau $x > 5$.\n\nFracție $> 0$: semne egale la numărător și numitor.\n\n$\\bullet$ Num $< 0$, denom $< 0$ ($x < 26$): $\\tfrac{1}{25} < x < 5$ ✓\n\n$\\bullet$ Num $> 0$, denom $> 0$ ($x > 26$): $x > 26$ ✓\n\n$$\\boxed{x \\in \\left(\\dfrac{1}{25},\\,5\\right) \\cup (26,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-015', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu numărător pătratic și numitor exponențial',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{x^2-3x+2}{4^{x+1}+2^x-5} \\leq 0$$',
    solution: 'Numărător: $x^2-3x+2 = (x-1)(x-2)$.\n\nNumitor: $4\\cdot4^x+2^x-5$. Fie $t = 2^x > 0$: $4t^2+t-5 = (4t+5)(t-1)$.\nDeoarece $4t+5 > 0$, semnul numitorului = semnul lui $t-1 = 2^x-1$:\n$> 0$ când $x > 0$;\\ $< 0$ când $x < 0$;\\ $= 0$ când $x = 0$ (exclus din domeniu).\n\n| $x$ | $(-\\infty,0)$ | $(0,1)$ | $1$ | $(1,2)$ | $2$ | $(2,+\\infty)$ |\n|---|---|---|---|---|---|---|\n| $(x-1)(x-2)$ | $+$ | $+$ | $0$ | $-$ | $0$ | $+$ |\n| $4^{x+1}+2^x-5$ | $-$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| raport | $-$ | $+$ | $0$ | $-$ | $0$ | $+$ |\n\n$$\\boxed{x \\in (-\\infty,\\,0) \\cup [1,\\,2]}$$'
  },
  {
    id: 'rat-in-016', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu logaritm din modul la numărător',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{-1+\\log_2|2x+6|}{x^2+6x} < 0$$',
    solution: '**Domeniu:** $2x+6 \\neq 0 \\Rightarrow x \\neq -3$;\\ $x^2+6x = x(x+6) \\neq 0 \\Rightarrow x \\neq 0,\\,-6$.\n\nSemnul numărătorului $-1+\\log_2|2x+6|$:\n$= 0 \\iff |2x+6| = 2 \\iff x = -2$ sau $x = -4$.\n$< 0 \\iff |2x+6| < 2 \\iff -4 < x < -2$.\n$> 0 \\iff x < -4$ sau $x > -2$.\n\nSemnul numitorului $x(x+6)$:\n$< 0$ pentru $-6 < x < 0$;\\ $> 0$ pentru $x < -6$ sau $x > 0$.\n\nFracție $< 0$: semne opuse la numărător și numitor.\n\n$\\bullet$ Num $> 0$ și denom $< 0$: ($x < -4$ sau $x > -2$) și $(-6 < x < 0)$:\n$(-6,-4) \\cup (-2,0)$ ✓\n\n$\\bullet$ Num $< 0$ și denom $> 0$: $(-4,-2)$ și ($x<-6$ sau $x>0$): vid ✗\n\n$$\\boxed{x \\in (-6,\\,-4) \\cup (-2,\\,0)}$$'
  },
  {
    id: 'rat-in-017', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radical la numărător și expresie exponențială la numitor (II)',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\sqrt{-3x^2+10x-7}}{4^x-2^{2+x}} > 0$$',
    solution: '$-3x^2+10x-7 \\geq 0 \\iff 3x^2-10x+7 \\leq 0 \\iff (3x-7)(x-1) \\leq 0 \\iff 1 \\leq x \\leq \\dfrac{7}{3}$.\n\nNumitor: $4^x-4\\cdot2^x = 2^x(2^x-4) = 0 \\iff x = 2$ (exclus).\n\n**Domeniu:** $1 \\leq x \\leq \\dfrac{7}{3}$, $x \\neq 2$.\n\nSemnul numitorului $2^x(2^x-4)$: $2^x > 0$ mereu; $2^x-4 < 0$ când $x < 2$, $> 0$ când $x > 2$.\n\nPentru fracție $> 0$: numărător $> 0$ (adică $1 < x < \\tfrac{7}{3}$) și numitor $> 0$ (adică $x > 2$).\n\nIntersecție: $2 < x < \\dfrac{7}{3}$ (posibil, deoarece $\\dfrac{7}{3} \\approx 2{,}33 > 2$).\n\n$$\\boxed{x \\in \\left(2,\\,\\dfrac{7}{3}\\right)}$$'
  },
  {
    id: 'rat-in-018', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu numărător exponențial combinat și numitor x',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{5\\cdot 4^x-7\\cdot 10^x+2\\cdot 25^x}{x} \\geq 0$$',
    solution: '**Domeniu:** $x \\neq 0$.\n\nÎmpărțim numărătorul prin $4^x > 0$; fie $t = \\left(\\dfrac{5}{2}\\right)^x > 0$:\n$$5-7\\cdot\\left(\\tfrac{5}{2}\\right)^x+2\\cdot\\left(\\tfrac{5}{2}\\right)^{2x} = 2t^2-7t+5 = (2t-5)(t-1)$$\n\n$(2t-5)(t-1) = 0 \\Rightarrow t=1 \\Rightarrow x=0$ (exclus) sau $t=\\dfrac{5}{2} \\Rightarrow x=1$.\n\nNumeratorul $\\geq 0 \\iff t \\leq 1$ sau $t \\geq \\dfrac{5}{2} \\iff x \\leq 0$ sau $x \\geq 1$.\n\nFracție $\\geq 0$:\n\n$\\bullet$ Num $> 0$, denom $> 0$ ($x > 0$): $x > 0$ și ($x < 0$ sau $x > 1$) $\\Rightarrow x > 1$.\n\n$\\bullet$ Num $= 0$: $x = 1$ ✓;\\ $x = 0$ exclus.\n\n$\\bullet$ Num $> 0$, denom $< 0$ ($x < 0$): și num $> 0$ (care pentru $x<0$ necesită $x < 0$) $\\Rightarrow$ fracție $< 0$ ✗.\n\n$$\\boxed{x \\in [1,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-019', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu parametru dat de un determinant 3×3',
    statement: 'Fie $d = \\begin{vmatrix} 3 & 1 & 2 \\\\ -1 & 0 & 5 \\\\ 1 & 0 & 4 \\end{vmatrix}$. Rezolvați în $\\mathbb{R}$ inecuația $\\dfrac{x^2-d}{x-4} \\geq 0$.',
    solution: '**Pasul 1 — calculăm $d$** (dezvoltare după coloana 2):\n$$d = -1\\cdot(-1)^{1+2}\\begin{vmatrix}-1&5\\\\1&4\\end{vmatrix} = (-4-5)\\cdot(-1)\\cdot(-1) = -9\\cdot(-1)\\cdot(-1)$$\n\nHmm, să recalculăm direct pe rând 1:\n$$d = 3(0\\cdot4-5\\cdot0)-1((-1)\\cdot4-5\\cdot1)+2((-1)\\cdot0-0\\cdot1) = 0-1(-9)+0 = 9$$\n\nDeci $d = 9$; inecuația devine:\n$$\\frac{x^2-9}{x-4} \\geq 0 \\iff \\frac{(x-3)(x+3)}{x-4} \\geq 0$$\n\nTabel de semne ($x \\neq 4$):\n\n| $x$ | $(-\\infty,-3)$ | $-3$ | $(-3,3)$ | $3$ | $(3,4)$ | $4$ | $(4,+\\infty)$ |\n|---|---|---|---|---|---|---|---|\n| $x+3$ | $-$ | $0$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| $x-3$ | $-$ | $-$ | $-$ | $0$ | $+$ | $+$ | $+$ |\n| $x-4$ | $-$ | $-$ | $-$ | $-$ | $-$ | ND | $+$ |\n| raport | $-$ | $0$ | $+$ | $0$ | $-$ | ND | $+$ |\n\n$$\\boxed{x \\in [-3,\\,3] \\cup (4,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-020', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radicali la numărător și la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\sqrt{x^2-4x-5}}{\\sqrt{x^2-1}-\\sqrt{3}} \\leq 0$$',
    solution: '$x^2-4x-5 = (x-5)(x+1) \\geq 0 \\Rightarrow x \\leq -1$ sau $x \\geq 5$.\n\n$x^2-1 \\geq 0$: satisfăcut în domeniu. Numitor $\\neq 0$: $x^2 \\neq 4 \\Rightarrow x \\neq \\pm 2$; în domeniu, excludem $x = -2$.\n\n**Domeniu:** $(x \\leq -1,\\, x \\neq -2)$ sau $x \\geq 5$.\n\nNumărătorul $\\geq 0$ mereu; zero la $x = -1$ și $x = 5$.\n\nSemnul numitorului $\\sqrt{x^2-1}-\\sqrt{3}$:\n$< 0 \\iff x^2-1 < 3 \\iff x^2 < 4 \\iff -2 < x < 2$;\\ în domeniu: $-2 < x \\leq -1$.\n$> 0 \\iff x^2 > 4$:\\ în domeniu: $x < -2$ sau $x \\geq 5$ ($x \\neq 5$ unde num $= 0$).\n\nFracție $\\leq 0$:\n$\\bullet$ Num $> 0$ și denom $< 0$: $x \\in (-1) $și $-2<x\\leq-1$: $-2 < x < -1$ ✓\n$\\bullet$ Num $= 0$: $x=-1$ (denom $= -\\sqrt{3} < 0$, raport $= 0$ ✓); $x=5$ (denom $> 0$, raport $= 0$ ✓)\n\n$$\\boxed{x \\in (-2,\\,-1] \\cup \\{5\\}}$$'
  },
  {
    id: 'rat-in-021', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radical dintr-un logaritm și numitor pătrat perfect exponențial',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\sqrt{\\log_3(x-1)-3}}{4^x-8\\cdot 2^x+16} > 0$$',
    solution: '**Domeniu:** $\\log_3(x-1) \\geq 3 \\Rightarrow x-1 \\geq 27 \\Rightarrow x \\geq 28$.\n\nNumitor: $4^x-8\\cdot2^x+16 = (2^x)^2-8\\cdot2^x+16 = (2^x-4)^2$.\n\n$(2^x-4)^2 = 0 \\iff 2^x = 4 \\iff x = 2$. Dar $x \\geq 28 > 2$, deci numitorul $> 0$ $\\forall x$ în domeniu.\n\nNumărătorul $= 0$ când $\\log_3(x-1) = 3 \\iff x = 28$.\n\nFracție $> 0$: numărător $> 0$ (și numitor $> 0$):\n$$\\log_3(x-1) > 3 \\iff x-1 > 27 \\iff x > 28$$\n\n$$\\boxed{x \\in (28,\\,+\\infty)}$$'
  },

  {
    id: 'rat-in-022', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație rațională cu parametru din determinantul unui produs de matrice complexe',
    statement: 'Fie matricele $A = \\begin{pmatrix}1+i & 1-i \\\\ i & 1\\end{pmatrix}$ și $B = \\begin{pmatrix}1-i & 1+i \\\\ -i & 2\\end{pmatrix}$, iar $d = \\det(A \\cdot B)$. Determinați toate soluțiile întregi ale inecuației\n$$\\frac{x^2+d}{x^2-4} < d$$',
    solution: '**Calculul lui $d$:**\n\n$\\det(A) = (1+i)\\cdot 1 - (1-i)\\cdot i = 1+i-i+i^2 = 0$\n\n$d = \\det(A\\cdot B) = \\det(A)\\cdot\\det(B) = 0$\n\n**Inecuația devine:**\n$$\\frac{x^2}{x^2-4} < 0$$\n\nNumărătorul $x^2 \\geq 0$; fracția $< 0$ iff $x^2 > 0$ și $x^2-4 < 0$, adică $x \\neq 0$ și $-2 < x < 2$.\n\nSoluție reală: $x \\in (-2,\\,0)\\cup(0,\\,2)$.\n\nSoluțiile întregi: $x = -1$ și $x = 1$.\n\n$$\\boxed{x \\in \\{-1,\\;1\\}}$$'
  },
  {
    id: 'rat-in-023', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radical la numărător și logaritm minus 1 la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\sqrt{x-5}}{\\log_{\\sqrt{2}}(x-4)-1} \\geq 0$$',
    solution: '**Domeniu:** $x-5 \\geq 0 \\Rightarrow x \\geq 5$; $x-4 > 0$ satisfăcut; numitor $\\neq 0$: $\\log_{\\sqrt{2}}(x-4) \\neq 1 \\Rightarrow x-4 \\neq \\sqrt{2} \\Rightarrow x \\neq 4+\\sqrt{2}$.\n\nDeoarece $4+\\sqrt{2} \\approx 5{,}41 > 5$, domeniu: $[5,\\,+\\infty)\\setminus\\{4+\\sqrt{2}\\}$.\n\n**Numărătorul** $\\sqrt{x-5} \\geq 0$ mereu; $= 0$ la $x = 5$.\n\n**Semnul numitorului** $\\log_{\\sqrt{2}}(x-4)-1$ (baza $\\sqrt{2} > 1$):\n- $< 0$ când $x-4 < \\sqrt{2}$, adică $x < 4+\\sqrt{2}$; în domeniu: $x \\in [5,\\,4+\\sqrt{2})$\n- $> 0$ când $x > 4+\\sqrt{2}$\n\n**Fracție $\\geq 0$:**\n- $x = 5$: $\\frac{0}{-1} = 0$ ✓\n- $x \\in (5,\\,4+\\sqrt{2})$: $+/- < 0$ ✗\n- $x \\in (4+\\sqrt{2},\\,+\\infty)$: $+/+ > 0$ ✓\n\n$$\\boxed{x \\in \\{5\\}\\cup(4+\\sqrt{2},\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-024', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radical și logaritm de expresie pătratică la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\sqrt{2x-3}}{\\log_{\\sqrt{2}}(x^2-3x+3)} \\geq 0$$',
    solution: '**Domeniu:** $2x-3 \\geq 0 \\Rightarrow x \\geq \\tfrac{3}{2}$.\n\n$x^2-3x+3 > 0$: $\\Delta = 9-12 = -3 < 0$, deci mereu pozitiv.\n\nNumitor $\\neq 0$: $x^2-3x+3 \\neq 1 \\Rightarrow (x-1)(x-2) \\neq 0 \\Rightarrow x \\neq 2$ (în domeniu).\n\nDomeniu: $[\\tfrac{3}{2},\\,+\\infty)\\setminus\\{2\\}$.\n\n**Semnul numitorului** (baza $\\sqrt{2} > 1$): $\\log_{\\sqrt{2}}(x^2-3x+3) > 0 \\iff x^2-3x+3 > 1 \\iff (x-1)(x-2) > 0$.\n\nÎn domeniu ($x \\geq \\tfrac{3}{2}$): numitor $< 0$ pe $[\\tfrac{3}{2},\\,2)$; numitor $> 0$ pe $(2,\\,+\\infty)$.\n\n**Fracție $\\geq 0$:**\n- $x = \\tfrac{3}{2}$: $\\frac{0}{\\text{neg}} = 0$ ✓\n- $x \\in (\\tfrac{3}{2},\\,2)$: $+/- < 0$ ✗\n- $x \\in (2,\\,+\\infty)$: $+/+ > 0$ ✓\n\n$$\\boxed{x \\in \\left\\{\\tfrac{3}{2}\\right\\}\\cup(2,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-025', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radical dintr-un logaritm la numărător',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\sqrt{\\log_2(x-1)}}{x^2-3x-4} \\geq 0$$',
    solution: '**Domeniu:** $\\log_2(x-1) \\geq 0 \\Rightarrow x-1 \\geq 1 \\Rightarrow x \\geq 2$.\n\nNumitor $\\neq 0$: $(x-4)(x+1) \\neq 0 \\Rightarrow x \\neq 4$ (în domeniu).\n\nDomeniu: $[2,\\,+\\infty)\\setminus\\{4\\}$.\n\n**Numărătorul** $= 0$ la $x = 2$; $> 0$ pentru $x > 2$.\n\n**Semnul numitorului** $(x-4)(x+1)$: în domeniu, $(x+1) > 0$ mereu.\n- $x \\in [2,\\,4)$: $(x-4) < 0$ ⟹ numitor $< 0$\n- $x > 4$: $(x-4) > 0$ ⟹ numitor $> 0$\n\n**Fracție $\\geq 0$:**\n- $x = 2$: $\\frac{0}{-3} = 0$ ✓\n- $x \\in (2,\\,4)$: $+/- < 0$ ✗\n- $x > 4$: $+/+ > 0$ ✓\n\n$$\\boxed{x \\in \\{2\\}\\cup(4,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-026', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu logaritm la numărător și radical de trinom pătratic la numitor',
    statement: 'Să se rezolve în $\\mathbb{R}$ inecuația\n$$\\frac{2-4\\cdot\\log_9 x}{\\sqrt{2x^2-x-6}} \\geq 0$$',
    solution: '**Domeniu:** $x > 0$ și $2x^2-x-6 > 0$.\n\n$2x^2-x-6 = 0$: $\\Delta = 1+48 = 49$, rădăcini $x = \\frac{1\\pm7}{4}$, deci $x_1 = -\\frac{3}{2}$, $x_2 = 2$.\n\n$2x^2-x-6 > 0 \\iff x < -\\tfrac{3}{2}$ sau $x > 2$. Cu $x > 0$: **domeniu** $= (2,\\,+\\infty)$.\n\n**Numitorul** $> 0$ mereu în domeniu.\n\n**Numărătorul** $2-4\\log_9 x \\geq 0 \\iff \\log_9 x \\leq \\tfrac{1}{2} \\iff x \\leq 9^{1/2} = 3$.\n\nFracție $\\geq 0$ iff numărător $\\geq 0$ (numitor pozitiv): $x \\in (2,\\,+\\infty)$ și $x \\leq 3$.\n\n$$\\boxed{x \\in (2,\\,3]}$$'
  },
  {
    id: 'rat-in-027', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu pătratul unui logaritm cu bază variabilă la numărător',
    statement: 'Să se rezolve în mulțimea $\\mathbb{R}$ inecuația\n$$\\frac{\\log^2_{x-1}(5-x)}{x^2-3x} \\leq 0$$',
    solution: '**Domeniu:** Baza: $x-1 > 0$ și $x-1 \\neq 1 \\Rightarrow x > 1$, $x \\neq 2$. Argument: $5-x > 0 \\Rightarrow x < 5$. Numitor: $x(x-3) \\neq 0 \\Rightarrow x \\neq 3$.\n\nDomeniu: $(1,2)\\cup(2,3)\\cup(3,5)$.\n\n**Numărătorul** $[\\log_{x-1}(5-x)]^2 \\geq 0$ mereu; $= 0$ iff $\\log_{x-1}(5-x) = 0 \\iff 5-x = 1 \\iff x = 4$.\n\n**Semnul numitorului** $x(x-3)$:\n- $x \\in (1,2)$: $x > 0$, $x-3 < 0$ ⟹ numitor $< 0$\n- $x \\in (2,3)$: $x > 0$, $x-3 < 0$ ⟹ numitor $< 0$\n- $x \\in (3,5)$: $x > 0$, $x-3 > 0$ ⟹ numitor $> 0$\n\n**Fracție $\\leq 0$:**\n- Num $> 0$ și denom $< 0$: $x \\in (1,2)\\cup(2,3)$ ✓\n- Num $= 0$ ($x = 4$) și denom $> 0$: fracție $= 0$ ✓\n\n$$\\boxed{x \\in (1,\\,2)\\cup(2,\\,3)\\cup\\{4\\}}$$'
  },

  {
    id: 'rat-in-028', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu modul la numărător și logaritm subunitar la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{|x|}{\\log_{0{,}2}(2x+3)} \\geq 0$$',
    solution: '**Domeniu:** $2x+3 > 0 \\Rightarrow x > -\\tfrac{3}{2}$; numitor $\\neq 0$: $2x+3 \\neq 1 \\Rightarrow x \\neq -1$.\n\nDomeniu: $\\left(-\\tfrac{3}{2},\\,+\\infty\\right)\\setminus\\{-1\\}$.\n\n$|x| \\geq 0$ mereu; $= 0$ când $x = 0$.\n\nBaza $0{,}2 < 1$, deci $\\log_{0{,}2}$ este descrescător:\n$\\log_{0{,}2}(2x+3) > 0 \\iff 2x+3 < 1 \\iff x < -1$.\n$\\log_{0{,}2}(2x+3) < 0 \\iff x > -1$.\n\nÎn domeniu:\n- $x \\in (-\\tfrac{3}{2},\\,-1)$: num $\\geq 0$, denom $> 0$ ⟹ fracție $\\geq 0$ ✓\n- $x = 0$: num $= 0$ ⟹ fracție $= 0$ ✓\n- $x \\in (-1,\\,0)$ sau $x > 0$: num $> 0$, denom $< 0$ ⟹ fracție $< 0$ ✗\n\n$$\\boxed{x \\in \\left(-\\dfrac{3}{2},\\,-1\\right) \\cup \\{0\\}}$$'
  },
  {
    id: 'rat-in-029', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu x la numărător și numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$x \\geq \\frac{4}{x}$$',
    solution: '**Domeniu:** $x \\neq 0$.\n\n$$x - \\frac{4}{x} \\geq 0 \\iff \\frac{x^2-4}{x} \\geq 0 \\iff \\frac{(x-2)(x+2)}{x} \\geq 0$$\n\nTabel de semne:\n\n| $x$ | $(-\\infty,-2)$ | $-2$ | $(-2,0)$ | $0$ | $(0,2)$ | $2$ | $(2,+\\infty)$ |\n|---|---|---|---|---|---|---|---|\n| $x+2$ | $-$ | $0$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| $x-2$ | $-$ | $-$ | $-$ | $-$ | $-$ | $0$ | $+$ |\n| $x$ | $-$ | $-$ | $-$ | ND | $+$ | $+$ | $+$ |\n| raport | $-$ | $0$ | $+$ | ND | $-$ | $0$ | $+$ |\n\n$$\\boxed{x \\in [-2,\\,0) \\cup [2,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-030', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu modul pătratic la numărător și expresie exponențială la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{|4-x^2|}{4^x-2^{x+1}-8} \\geq 0$$',
    solution: '**Numitorul:** $4^x - 2\\cdot 2^x - 8$. Fie $t = 2^x > 0$: $t^2-2t-8 = (t-4)(t+2)$.\nDeoarece $t > 0$, $t+2 > 0$ mereu, deci semnul numitorului $=$ semnul lui $t-4 = 2^x-4$.\n\n- $x < 2$: $2^x < 4$ ⟹ numitor $< 0$; $x = 2$: numitor $= 0$ (exclus).\n- $x > 2$: numitor $> 0$.\n\n**Numărătorul** $|4-x^2| \\geq 0$ mereu; $= 0$ când $x = \\pm 2$.\n\nFracție $\\geq 0$:\n- $x = -2$: num $= 0$, denom $< 0$ ⟹ fracție $= 0$ ✓\n- $x = 2$: exclus din domeniu ✗\n- $x > 2$: num $> 0$, denom $> 0$ ⟹ fracție $> 0$ ✓\n- $x < 2$, $x \\neq -2$: num $> 0$, denom $< 0$ ⟹ fracție $< 0$ ✗\n\n$$\\boxed{x \\in \\{-2\\} \\cup (2,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-031', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu fracție și termen pătratic (II)',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{2}{x-1} \\leq x$$',
    solution: '**Domeniu:** $x \\neq 1$.\n\n$$\\frac{2}{x-1} - x \\leq 0 \\iff \\frac{2-x(x-1)}{x-1} \\leq 0 \\iff \\frac{-x^2+x+2}{x-1} \\leq 0 \\iff \\frac{(x-2)(x+1)}{x-1} \\geq 0$$\n\nTabel de semne:\n\n| $x$ | $(-\\infty,-1)$ | $-1$ | $(-1,1)$ | $1$ | $(1,2)$ | $2$ | $(2,+\\infty)$ |\n|---|---|---|---|---|---|---|---|\n| $x+1$ | $-$ | $0$ | $+$ | $+$ | $+$ | $+$ | $+$ |\n| $x-2$ | $-$ | $-$ | $-$ | $-$ | $-$ | $0$ | $+$ |\n| $x-1$ | $-$ | $-$ | $-$ | ND | $+$ | $+$ | $+$ |\n| raport | $-$ | $0$ | $+$ | ND | $-$ | $0$ | $+$ |\n\n$$\\boxed{x \\in [-1,\\,1) \\cup [2,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-032', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu modul la numărător și trinomul exponențial la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{|x-1|}{9\\cdot 4^x-13\\cdot 6^x+4\\cdot 9^x} < 0$$',
    solution: '$|x-1| \\geq 0$ mereu; pentru fracție $< 0$ trebuie num $> 0$ (deci $x \\neq 1$) și denom $< 0$.\n\n**Semnul numitorului:** Împărțim prin $4^x > 0$, fie $t = \\left(\\dfrac{3}{2}\\right)^x > 0$:\n$$4t^2-13t+9 = (4t-9)(t-1) = 0 \\Rightarrow t = 1 \\Rightarrow x = 0 \\quad \\text{sau}\\quad t = \\tfrac{9}{4} \\Rightarrow x = 2$$\n\nSemnul $(4t-9)(t-1)$:\n- $x < 0$: $t < 1$, ambii factori negativi ⟹ $> 0$\n- $0 < x < 2$: $1 < t < \\tfrac{9}{4}$, $(4t-9) < 0$, $(t-1) > 0$ ⟹ $< 0$\n- $x > 2$: $t > \\tfrac{9}{4}$, ambii factori pozitivi ⟹ $> 0$\n\nDenominator $< 0$ pentru $x \\in (0,\\,2)$.\n\nFracție $< 0$: $x \\in (0,\\,2)$ și $x \\neq 1$.\n\n$$\\boxed{x \\in (0,\\,1) \\cup (1,\\,2)}$$'
  },
  {
    id: 'rat-in-033', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu modul la numărător și pătrat de logaritm la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{|x-1|}{\\log_3^2 x - 2\\log_3 x - 3} < 0$$',
    solution: '**Domeniu:** $x > 0$; numitor $\\neq 0$.\n\nFie $t = \\log_3 x$: $t^2-2t-3 = (t-3)(t+1) = 0 \\Rightarrow x = 27$ sau $x = \\tfrac{1}{3}$ (excluse).\n\nSemnul numitorului $(t-3)(t+1)$:\n- $x \\in (0,\\,\\tfrac{1}{3})$: $t < -1$, ambii negativi ⟹ $> 0$\n- $x \\in (\\tfrac{1}{3},\\,27)$: $-1 < t < 3$, $(t-3)<0$, $(t+1)>0$ ⟹ $< 0$\n- $x > 27$: $t > 3$, ambii pozitivi ⟹ $> 0$\n\nPentru fracție $< 0$: num $> 0$ (deci $x \\neq 1$) și denom $< 0$: $x \\in \\left(\\tfrac{1}{3},\\,27\\right)$, $x \\neq 1$.\n\n$$\\boxed{x \\in \\left(\\dfrac{1}{3},\\,1\\right) \\cup (1,\\,27)}$$'
  },
  {
    id: 'rat-in-034', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație simplă cu fracție și termen întreg',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{4}{x} \\leq 1$$',
    solution: '**Domeniu:** $x \\neq 0$.\n\n$$\\frac{4}{x} - 1 \\leq 0 \\iff \\frac{4-x}{x} \\leq 0$$\n\nTabel de semne:\n\n| $x$ | $(-\\infty,0)$ | $0$ | $(0,4)$ | $4$ | $(4,+\\infty)$ |\n|---|---|---|---|---|---|\n| $4-x$ | $+$ | $+$ | $+$ | $0$ | $-$ |\n| $x$ | $-$ | ND | $+$ | $+$ | $+$ |\n| raport | $-$ | ND | $+$ | $0$ | $-$ |\n\n$$\\boxed{x \\in (-\\infty,\\,0) \\cup [4,\\,+\\infty)}$$'
  },
  {
    id: 'rat-in-035', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu pătrat de logaritm la numărător și radical la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\log_2^2(2x)-3\\log_2 x-3}{\\sqrt{x^2-2x+1}} \\leq 0$$',
    solution: '**Domeniu:** $x^2-2x+1 = (x-1)^2 > 0 \\Rightarrow x \\neq 1$; $x > 0$ (pentru logaritm).\n\nNumitorul $\\sqrt{(x-1)^2} = |x-1| > 0$ în domeniu, deci fracție $\\leq 0 \\iff$ numărătorul $\\leq 0$.\n\n$\\log_2(2x) = 1 + \\log_2 x$. Fie $t = \\log_2 x$:\n$$(1+t)^2 - 3t - 3 = t^2 - t - 2 = (t-2)(t+1)$$\n\n$(t-2)(t+1) \\leq 0 \\iff -1 \\leq t \\leq 2 \\iff \\tfrac{1}{2} \\leq x \\leq 4$.\n\nIntersecție cu domeniu ($x > 0$, $x \\neq 1$):\n\n$$\\boxed{x \\in \\left[\\dfrac{1}{2},\\,1\\right) \\cup (1,\\,4]}$$'
  },
  {
    id: 'rat-in-036', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu radical dintr-un logaritm la numărător și pătratic la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\sqrt{\\log_{\\frac{1}{2}}(x^2-x+2)+2}}{x^2-3} \\geq 0$$',
    solution: '**Domeniu:** $x^2-x+2 > 0$ (mereu, $\\Delta < 0$); radicand $\\geq 0$: $\\log_{1/2}(x^2-x+2) \\geq -2$.\n\nDeoarece baza $\\tfrac{1}{2} < 1$: $\\log_{1/2}(\\cdot) \\geq -2 \\iff x^2-x+2 \\leq \\left(\\tfrac{1}{2}\\right)^{-2} = 4 \\iff x^2-x-2 \\leq 0 \\iff (x-2)(x+1) \\leq 0$.\n\nDeci $-1 \\leq x \\leq 2$; numitor $\\neq 0$: $x \\neq \\pm\\sqrt{3}$; în $[-1,2]$, excludem $x = \\sqrt{3} \\approx 1{,}73$.\n\nDomeniu: $[-1,\\,2]\\setminus\\{\\sqrt{3}\\}$.\n\nNumărătorul $= 0$ la $x = -1$ și $x = 2$ (unde $x^2-x+2 = 4$); $> 0$ în interior.\n\nSemnul numitorului $x^2-3$:\n- $x \\in [-1,\\,\\sqrt{3})$: $x^2 < 3$ ⟹ $< 0$\n- $x \\in (\\sqrt{3},\\,2]$: $x^2 > 3$ ⟹ $> 0$\n\nFracție $\\geq 0$:\n- $x = -1$: $\\frac{0}{-2} = 0$ ✓\n- $x \\in (-1,\\sqrt{3})$: $+/-\\ < 0$ ✗\n- $x \\in (\\sqrt{3},\\,2)$: $+/+\\ > 0$ ✓\n- $x = 2$: $\\frac{0}{1} = 0$ ✓\n\n$$\\boxed{x \\in \\{-1\\} \\cup (\\sqrt{3},\\,2]}$$'
  },
  {
    id: 'rat-in-037', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu fracție și termen întreg (III)',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{x}{x+1} \\geq 2$$',
    solution: '**Domeniu:** $x \\neq -1$.\n\n$$\\frac{x}{x+1} - 2 \\geq 0 \\iff \\frac{x-2(x+1)}{x+1} \\geq 0 \\iff \\frac{-x-2}{x+1} \\geq 0 \\iff \\frac{x+2}{x+1} \\leq 0$$\n\nTabel de semne:\n\n| $x$ | $(-\\infty,-2)$ | $-2$ | $(-2,-1)$ | $-1$ | $(-1,+\\infty)$ |\n|---|---|---|---|---|---|\n| $x+2$ | $-$ | $0$ | $+$ | $+$ | $+$ |\n| $x+1$ | $-$ | $-$ | $-$ | ND | $+$ |\n| raport | $+$ | $0$ | $-$ | ND | $+$ |\n\n$$\\boxed{x \\in [-2,\\,-1)}$$'
  },
  {
    id: 'rat-in-038', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu pătrat de logaritm și modul la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{\\log_2^2 x + \\log_2 x^2}{|x-3|} \\leq 0$$',
    solution: '**Domeniu:** $x > 0$, $x \\neq 3$.\n\nNumitorul $|x-3| > 0$ în domeniu, deci fracție $\\leq 0 \\iff$ numărătorul $\\leq 0$.\n\n$\\log_2 x^2 = 2\\log_2 x$ (pentru $x > 0$). Fie $t = \\log_2 x$:\n$$t^2 + 2t = t(t+2) \\leq 0 \\iff -2 \\leq t \\leq 0 \\iff \\frac{1}{4} \\leq x \\leq 1$$\n\nIntersecție cu domeniu ($x > 0$, $x \\neq 3$): intervalul $[\\tfrac{1}{4},1]$ nu conține $3$.\n\n$$\\boxed{x \\in \\left[\\dfrac{1}{4},\\,1\\right]}$$'
  },
  {
    id: 'rat-in-039', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu expresie exponențială la numărător și pătrat la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{x \\cdot 2^{1-x}-16x}{(x+3)^2} \\geq 0$$',
    solution: '**Domeniu:** $(x+3)^2 \\neq 0 \\Rightarrow x \\neq -3$.\n\nNumărătorul: $x\\cdot 2^{1-x}-16x = x\\bigl(2^{1-x}-16\\bigr)$.\n\n$2^{1-x} = 16 = 2^4 \\iff 1-x = 4 \\iff x = -3$ (exclus din domeniu).\n\nSemnul $2^{1-x}-16$: $2^{1-x} > 16 \\iff 1-x > 4 \\iff x < -3$, deci:\n- $x < -3$: $> 0$;\\ $x > -3$: $< 0$.\n\nNumitorul $(x+3)^2 > 0$ mereu (în domeniu), deci fracție $\\geq 0 \\iff$ numărătorul $\\geq 0$:\n\n$x\\bigl(2^{1-x}-16\\bigr) \\geq 0$:\n- $x < -3$: $x < 0$ și $2^{1-x}-16 > 0$ ⟹ $(-)(+) < 0$ ✗\n- $x \\in (-3,\\,0)$: $x < 0$ și $2^{1-x}-16 < 0$ ⟹ $(-)(-)= + \\geq 0$ ✓\n- $x = 0$: $0 \\cdot (\\ldots) = 0$ ✓\n- $x > 0$: $x > 0$ și $2^{1-x}-16 < 0$ ⟹ $(+)(-) < 0$ ✗\n\n$$\\boxed{x \\in (-3,\\,0]}$$'
  },
  {
    id: 'rat-in-040', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu modul pătratic la numărător și logaritm subunitar la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{|x^2-9|}{\\log_{0{,}5}(3x+6)} \\geq 0$$',
    solution: '**Domeniu:** $3x+6 > 0 \\Rightarrow x > -2$; numitor $\\neq 0$: $3x+6 \\neq 1 \\Rightarrow x \\neq -\\tfrac{5}{3}$.\n\nDomeniu: $(-2,\\,+\\infty)\\setminus\\left\\{-\\tfrac{5}{3}\\right\\}$.\n\n$|x^2-9| \\geq 0$ mereu; $= 0$ când $x = \\pm 3$; în domeniu, zero la $x = 3$.\n\nBaza $0{,}5 < 1$: $\\log_{0{,}5}(3x+6) > 0 \\iff 3x+6 < 1 \\iff x < -\\tfrac{5}{3}$.\n\nÎn domeniu ($x > -2$):\n- $x \\in (-2,\\,-\\tfrac{5}{3})$: denom $> 0$, num $\\geq 0$ ⟹ fracție $\\geq 0$ ✓\n- $x = 3$: num $= 0$ ⟹ fracție $= 0$ ✓\n- $x \\in (-\\tfrac{5}{3},\\,+\\infty)$, $x \\neq 3$: num $> 0$, denom $< 0$ ⟹ fracție $< 0$ ✗\n\n$$\\boxed{x \\in \\left(-2,\\,-\\dfrac{5}{3}\\right) \\cup \\{3\\}}$$'
  },
  {
    id: 'rat-in-041', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu pătrat perfect la numărător și trinomul exponențial la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{x^2-6x+9}{25^x-6\\cdot 5^x+5} \\leq 0$$',
    solution: 'Numărătorul $(x-3)^2 \\geq 0$ mereu.\n\nNumitorul: $25^x-6\\cdot5^x+5$. Fie $t = 5^x > 0$: $t^2-6t+5 = (t-5)(t-1) = 0 \\Rightarrow x = 0$ sau $x = 1$.\n\nSemnul $(t-5)(t-1)$:\n- $x < 0$: $t < 1$, ambii negativi ⟹ $> 0$\n- $0 < x < 1$: $1 < t < 5$, $(t-1)>0$, $(t-5)<0$ ⟹ $< 0$\n- $x > 1$: $t > 5$, ambii pozitivi ⟹ $> 0$\n\nFracție $\\leq 0$:\n- $(x-3)^2 > 0$ și denom $< 0$: $x \\in (0,\\,1)$, $x \\neq 3$ (3 nu e în $(0,1)$) ✓\n- $(x-3)^2 = 0$ ($x = 3$) și denom $> 0$: fracție $= 0$ ✓\n\n$$\\boxed{x \\in (0,\\,1) \\cup \\{3\\}}$$'
  },
  {
    id: 'rat-in-042', categoryId: 'algebra', subcategoryId: 'inec-rationale',
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Inecuație cu fracție și termen dublu',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{x}{x+2} \\leq 2x$$',
    solution: '**Domeniu:** $x \\neq -2$.\n\n$$\\frac{x}{x+2}-2x \\leq 0 \\iff \\frac{x-2x(x+2)}{x+2} \\leq 0 \\iff \\frac{-2x^2-3x}{x+2} \\leq 0 \\iff \\frac{x(2x+3)}{x+2} \\geq 0$$\n\nTabel de semne (zerouri: $x = -\\tfrac{3}{2}$, $x = 0$; pol: $x = -2$):\n\n| $x$ | $(-\\infty,-2)$ | $-2$ | $(-2,-\\tfrac{3}{2})$ | $-\\tfrac{3}{2}$ | $(-\\tfrac{3}{2},0)$ | $0$ | $(0,+\\infty)$ |\n|---|---|---|---|---|---|---|---|\n| $x$ | $-$ | $-$ | $-$ | $-$ | $-$ | $0$ | $+$ |\n| $2x+3$ | $-$ | $-$ | $-$ | $0$ | $+$ | $+$ | $+$ |\n| $x+2$ | $-$ | ND | $+$ | $+$ | $+$ | $+$ | $+$ |\n| raport | $-$ | ND | $+$ | $0$ | $-$ | $0$ | $+$ |\n\n$$\\boxed{x \\in \\left(-2,\\,-\\dfrac{3}{2}\\right] \\cup [0,\\,+\\infty)}$$'
  },

  /* ============================================================
     ALGEBRĂ — Polinoame
     ============================================================ */
  {
    id: 'alg-pol-001', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui m din condiția de divizibilitate',
    statement: 'Fie polinomul $P(X) = X^3 - 2X^2 + (m+1)X - 4$. Determinați valoarea reală a lui $m$ pentru care $P(X)$ este divizibil prin $Q(X) = X - 2$.',
    solution: '**Pasul 1.** Calcularea valorii $P(2)$:\nDeoarece $P(X)$ este divizibil prin $X-2$, rezultă că $P(2) = 0$. Calculăm expresia pentru $P(2)$:\n$$P(2) = 8 - 8 + 2(m+1) - 4 = 2m + 2 - 4 = 2m - 2$$\n\n**Pasul 2.** Egalarea valorii $P(2)$ cu zero conform condiției de divizibilitate:\n$$2m - 2 = 0$$\n\n**Pasul 3.** Rezolvarea ecuației pentru a determina valoarea reală a lui $m$:\n$$2m = 2 \\Rightarrow \\boxed{m = 1}$$',
    barem: [
      { descriere: 'P(2) = 2m - 2', puncte_maxime: 2 },
      { descriere: '2m - 2 = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea m = 1: $$\\boxed{m = 1}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-002', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea coeficientului și a celorlalte rădăcini',
    statement: 'Fie polinomul $P(X) = X^3 + X^2 + aX - 12$. Se știe că $X = -2$ este rădăcină a polinomului. Determinați celelalte rădăcini.',
    solution: '**Pasul 1.** Determinarea valorii parametrului $a$:\n$P(-2) = 0$:\n$$-8 + 4 - 2a - 12 = 0 \\Rightarrow -2a = 16 \\Rightarrow a = -8$$\n\n**Pasul 2.** Determinarea câtului împărțirii prin $(X+2)$:\nDeci $P(X) = X^3 + X^2 - 8X - 12$. Împărțim prin $(X+2)$ (schema Horner):\n$$\\begin{array}{c|cccc} -2 & 1 & 1 & -8 & -12 \\\\ & & -2 & 2 & 12 \\\\ \\hline & 1 & -1 & -6 & 0 \\end{array}$$\n\n**Pasul 3.** Determinarea rădăcinilor câtului și a soluțiilor finale:\n$$P(X) = (X+2)(X^2 - X - 6) = (X+2)(X-3)(X+2) = (X+2)^2(X-3)$$\n\n$$\\boxed{X = -2 \\text{ (dublă)},\\ X = 3}$$',
    barem: [
      { descriere: 'Obținerea $P(-2) = 0$ și $a = -8$', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului împărțirii polinomului $P(X)$ la $(X + 2)$', puncte_maxime: 4 },
      { descriere: 'Determinarea rădăcinilor câtului și scrierea răspunsului corect: $$\\boxed{X = -2 \\text{ (dublă)},\\ X = 3}$$', puncte_maxime: 2 }
    ]
  },

  {
    id: 'alg-pol-003', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Rădăcinile reale ale unui polinom definit printr-un determinant',
    statement: 'Fie polinomul\n$$P(X) = \\begin{vmatrix} -1 & X & 2 \\\\ X & 2 & -1 \\\\ 2 & -1 & X \\end{vmatrix}$$\nDeterminați rădăcinile reale ale polinomului.',
    solution: '**Pasul 1.** Calcularea determinantului:\n$$P(X) = -1(2X-1) - X(X^2+2) + 2(-X-4) = -2X+1-X^3-2X-2X-8$$\n$$P(X) = -X^3-6X-7$$\n\n**Pasul 2.** Verificarea rădăcinii $X=-1$:\n$$P(-1) = 1+6-7 = 0 \\checkmark$$\n\n**Pasul 3.** Determinarea câtului prin împărțire la $(X+1)$:\n$$P(X) = -(X+1)(X^2-X+7)$$\n\n**Pasul 4.** Analiza câtului și scrierea răspunsului:\n$\\Delta = 1 - 28 = -27 < 0$, deci $X^2-X+7$ nu are rădăcini reale.\n$$\\boxed{X = -1}$$',
    barem: [
      { descriere: 'Calcularea determinantului $P(X) = -X^3 - 6X - 7$', puncte_maxime: 2 },
      { descriere: 'Obținerea $P(-1) = 0$', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului $X^2 - X + 7$', puncte_maxime: 3 },
      { descriere: '$Δ < 0$ și scrierea răspunsului corect $\\boxed{X = -1}$', puncte_maxime: 1 }
    ]
  },

  {
    id: 'alg-pol-004', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Câtul și restul împărțirii unui polinom de grad 4 la grad 2',
    statement: 'Determinați câtul și restul împărțirii polinomului $P(X) = X^4 - 5X^2 + 3X - 2$ la polinomul $Q(X) = X^2 + 1$.',
    solution: '**Pasul 1.** Prima iterație a împărțirii — determinăm primul termen al câtului și scădem:\n$$X^4 \\div X^2 = X^2; \\quad X^2(X^2+1) = X^4+X^2$$\n$$(X^4-5X^2+3X-2) - (X^4+X^2) = -6X^2+3X-2$$\n\n**Pasul 2.** A doua iterație — împărțim restul obținut și scădem din nou:\n$$-6X^2 \\div X^2 = -6; \\quad -6(X^2+1) = -6X^2-6$$\n$$(-6X^2+3X-2) - (-6X^2-6) = 3X+4$$\nGradul restului ($1$) e mai mic decât gradul lui $Q(X)$ ($2$), deci ne oprim aici.\n\n$$\\boxed{C(X) = X^2-6, \\quad R(X) = 3X+4}$$',
    barem: [
      { descriere: 'Obținerea câtului $C(X) = X^2 - 6$', puncte_maxime: 2 },
      { descriere: 'Obținerea restului $R(X) = 3X + 4$: $$\\boxed{C(X) = X^2-6, \\quad R(X) = 3X+4}$$', puncte_maxime: 3 }
    ]
  },
  {
    id: 'alg-pol-005', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Rădăcină dublă — determinarea coeficienților și a celorlalte rădăcini',
    statement: 'Fie polinomul $P(X) = X^4 - 5X^3 + aX^2 + bX - 18$. Știind că $X = 3$ este rădăcină dublă a polinomului $P(X)$, să se determine celelalte rădăcini.',
    solution: '**Pasul 1.** Scrierea condițiilor pentru rădăcina dublă:\nDeoarece $X=3$ este rădăcină dublă a polinomului $P(X)$, avem:\n$$P(3)=0 \\text{ și } P\'(3)=0$$\n\n**Pasul 2.** Determinarea valorilor parametrilor $a$ și $b$:\n$$P(3)=0:\\quad 81-135+9a+3b-18=0 \\Rightarrow 3a+b=24 \\quad(1)$$\n$$P\'(X)=4X^3-15X^2+2aX+b \\Rightarrow P\'(3)=108-135+6a+b=0 \\Rightarrow 6a+b=27 \\quad(2)$$\n$$(2)-(1):\\; 3a=3 \\Rightarrow a=1,\\; b=21$$\n\n**Pasul 3.** Determinarea câtului împărțirii lui $P(X)$ la $(X-3)^2$:\n$$P(X)=(X-3)^2(X^2+X-2)$$\n\n**Pasul 4.** Determinarea celorlalte rădăcini ale polinomului:\n$$P(X)=(X-3)^2(X-1)(X+2)$$\n$$\\boxed{X=1,\\quad X=-2}$$',
    barem: [
      { descriere: 'Scrierea condițiilor $P(3) = 0$ și $P\'(3) = 0$', puncte_maxime: 2 },
      { descriere: 'Obținerea valorilor $a = 1, b = 21$', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului $X^2 + X - 2$', puncte_maxime: 2 },
      { descriere: 'Obținerea rădăcinilor $X = 1, X = -2$: $$\\boxed{X=1,\\quad X=-2}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-006', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea coeficientului din condiția restului la împărțire',
    statement: 'Fie polinomul $P(X) = 4X^3 + (a-2)X^2 + (1-a)X + 6$. Determinați valorile reale ale lui $a$, astfel încât restul împărțirii polinomului la $Q(X) = X + 1$ să fie egal cu $5$.',
    solution: '**Pasul 1.** Stabilirea condiției pentru rest conform teoremei lui Bézout:\nPrin teorema lui Bézout, restul împărțirii lui $P(X)$ la $(X+1)$ este $P(-1)$, deci:\n$$P(-1) = 5$$\n\n**Pasul 2.** Calcularea valorii $P(-1)$ în funcție de parametrul $a$:\n$$P(-1) = -4 + (a-2) - (1-a) + 6 = 2a - 1$$\n\n**Pasul 3.** Rezolvarea ecuației pentru determinarea valorii lui $a$:\n$$2a - 1 = 5 \\Rightarrow 2a = 6$$\n\n$$\\boxed{a = 3}$$',
    barem: [
      { descriere: 'P(-1) = 5', puncte_maxime: 2 },
      { descriere: 'P(-1) = 2a - 1', puncte_maxime: 2 },
      { descriere: 'Obținerea valorii a = 3: $$\\boxed{a = 3}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-007', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Câtul împărțirii folosind suma coeficienților',
    statement: 'Determinați câtul împărțirii polinomului $P(X) = X^3 - aX^2 + (2a-1)X - 5$ la binomul $Q(X) = X + 2$, dacă se cunoaște că suma coeficienților lui $P(X)$ este $0$.',
    solution: '**Pasul 1.** Condiția pentru suma coeficienților:\n$$P(1) = 0$$\n\n**Pasul 2.** Determinarea parametrului $a$:\n$$1 - a + (2a-1) - 5 = a - 5 = 0 \\Rightarrow a = 5$$\n\n**Pasul 3.** Împărțirea polinomului $P(X) = X^3 - 5X^2 + 9X - 5$ la $X + 2$:\nSchema Horner pentru $X = -2$:\n$$\\begin{array}{c|cccc} -2 & 1 & -5 & 9 & -5 \\\\ & & -2 & 14 & -46 \\\\ \\hline & 1 & -7 & 23 & -51 \\end{array}$$\n\n**Pasul 4.** Obținerea câtului $C(X)$:\n$$\\boxed{C(X) = X^2 - 7X + 23}, \\quad R = -51$$',
    barem: [
      { descriere: 'P(1) = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 5', puncte_maxime: 2 },
      { descriere: 'Împărțirea polinomului P(X) la X + 2', puncte_maxime: 2 },
      { descriere: 'Obținerea câtului C(X) = X^2 - 7X + 23: $$\\boxed{C(X) = X^2 - 7X + 23}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-008', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Restul împărțirii unui polinom de grad 4 la un binom',
    statement: 'Determinați restul împărțirii polinomului $P(X) = X^4 + 3X^3 + 2X^2 - X - 3$ la binomul $X + 3$.',
    solution: '**Pasul 1.** Identificarea restului conform teoremei lui Bézout:\n$$R = P(-3)$$\n\n**Pasul 2.** Calcularea valorii numerice a polinomului în $-3$:\n$$P(-3) = 81 - 81 + 18 + 3 - 3$$\n\n**Pasul 3.** Scrierea rezultatului final:\n$$\\boxed{18}$$',
    barem: [
      { descriere: 'R = P(-3)', puncte_maxime: 2 },
      { descriere: 'Calcularea P(-3) = 18', puncte_maxime: 2 },
      { descriere: 'Scrierea răspunsului corect: $$\\boxed{18}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-009', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Descompunere în factori cu rădăcină dublă dată',
    statement: 'Descompuneți în factori ireductibili polinomul $P(X) = X^4 - 5X^3 + X^2 + 21X - 18$, știind că $X = 3$ este o rădăcină dublă a polinomului.',
    solution: '**Pasul 1.** Identificarea divizorului corespunzător rădăcinii duble $X=3$:\n$$(X-3)^2 = X^2 - 6X + 9$$\n\n**Pasul 2.** Obținerea câtului împărțirii polinomului $P(X)$ la $(X-3)^2$:\n$$X^2 + X - 2$$\n\n**Pasul 3.** Scrierea descompunerii în factori ireductibili:\n$$P(X) = (X-3)^2(X^2+X-2) = (X-3)^2(X-1)(X+2)$$\n\n$$\\boxed{P(X) = (X-3)^2(X-1)(X+2)}$$',
    barem: [
      { descriere: 'Obținerea $(X-3)^2 = X^2 - 6X + 9$', puncte_maxime: 2 },
      { descriere: 'Obținerea câtului $X^2 + X - 2$', puncte_maxime: 3 },
      { descriere: 'Scrierea descompunerii $\\boxed{P(X) = (X-3)^2(X-1)(X+2)}$', puncte_maxime: 3 }
    ]
  },
  {
    id: 'alg-pol-010', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Descompunere în factori ireductibili cu rădăcină dublă necunoscută',
    statement: 'Descompuneți în factori ireductibili polinomul $P(X) = X^4 - X^3 - aX^2 - (a+8)X - 10$, știind că $X = -1$ este o rădăcină dublă a polinomului $P(X)$.',
    solution: '**Pasul 1.** Utilizarea condiției de rădăcină dublă:\nVerificăm $P(-1) = 1+1-a+(a+8)-10 = 0$ (adevărat $\\forall a$). Deoarece $X = -1$ este o rădăcină dublă a polinomului $P(X)$, rezultă că $P\'(-1) = 0$. Calculăm derivata:\n$$P\'(X) = 4X^3-3X^2-2aX-(a+8)$$\n$$P\'(-1) = -4-3+2a-a-8 = a-15$$\n\n**Pasul 2.** Determinarea valorii parametrului $a$:\nDin condiția $P\'(-1) = 0$, obținem:\n$$a - 15 = 0 \\Rightarrow a = 15$$\n\n**Pasul 3.** Determinarea câtului împărțirii prin $(X+1)^2$:\nPentru $a = 15$, polinomul este $P(X) = X^4-X^3-15X^2-23X-10$. Împărțim $P(X)$ prin $(X+1)^2 = X^2+2X+1$:\n$$P(X) = (X+1)^2(X^2-3X-10)$$\n\n**Pasul 4.** Scrierea descompunerii în factori ireductibili:\nDescompunem factorul de gradul al doilea $X^2-3X-10 = (X-5)(X+2)$ și obținem:\n$$\\boxed{P(X) = (X+1)^2(X-5)(X+2)}$$',
    barem: [
      { descriere: 'P\'(-1) = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 15', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului X^2 - 3X - 10', puncte_maxime: 2 },
      { descriere: 'Scrierea descompunerii P(X) = (X+1)^2(X-5)(X+2): $$\\boxed{P(X) = (X+1)^2(X-5)(X+2)}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-011', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Verificarea unei rădăcini și determinarea celorlalte rădăcini',
    statement: 'Fie polinomul $P(X) = 2X^3 - 9X^2 + 7X + 6$. Arătați că $X = 3$ este rădăcină a polinomului $P(X)$ și determinați celelalte rădăcini ale polinomului.',
    solution: '**Pasul 1.** Verificăm dacă $X = 3$ este rădăcină a polinomului $P(X)$:\n$$P(3) = 54 - 81 + 21 + 6 = 0$$\n\n**Pasul 2.** Determinăm câtul $2X^2 - 3X - 2$ folosind schema lui Horner pentru $X = 3$:\n$$\\begin{array}{c|cccc} 3 & 2 & -9 & 7 & 6 \\\\ & & 6 & -9 & -6 \\\\ \\hline & 2 & -3 & -2 & 0 \\end{array}$$\n\n**Pasul 3.** Determinăm celelalte rădăcini ale polinomului:\n$$P(X) = (X-3)(2X^2-3X-2) = (X-3)(2X+1)(X-2)$$\n\n$$\\boxed{X = 2, \\quad X = -\\tfrac{1}{2}}$$',
    barem: [
      { descriere: 'Obținerea $P(3) = 0$', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului $2X^2 - 3X - 2$', puncte_maxime: 4 },
      { descriere: 'Obținerea rădăcinilor $X = 2$ și $X = -\\frac{1}{2}$: $$\\boxed{X = 2, \\quad X = -\\tfrac{1}{2}}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-012', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Restul împărțirii la un polinom de grad 2 cu rădăcini cunoscute',
    statement: 'Determinați restul împărțirii polinomului $P(X) = 3X^3 - 4X^2 - 3X + 7$ la $Q(X) = X^2 - 1$.',
    solution: '**Pasul 1.** Prima etapă a împărțirii în coloniță:\n$$3X^3 : X^2 = 3X; \\quad 3X(X^2-1) = 3X^3-3X$$\n$$(3X^3-4X^2-3X+7) - (3X^3-3X) = -4X^2+7$$\n\n**Pasul 2.** A doua etapă a împărțirii:\n$$-4X^2 : X^2 = -4; \\quad -4(X^2-1) = -4X^2+4$$\n$$(-4X^2+7) - (-4X^2+4) = 3$$\n\n**Pasul 3.** Scrierea răspunsului corect:\n$$\\boxed{R(X) = 3}$$',
    barem: [
      { descriere: 'Prima etapă a împărțirii: obținerea câtului parțial 3X și a restului -4X²+7', puncte_maxime: 2 },
      { descriere: 'A doua etapă: obținerea restului final 3', puncte_maxime: 2 },
      { descriere: '$$\\boxed{R(X) = 3}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-013', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Determinarea lui m și restul la un polinom de grad 2',
    statement: 'Fie $P(X) = X^4 + 2X^3 + mX^2 + 5X + 4$. Determinați $m$, astfel încât $X = -1$ să fie rădăcină, apoi aflați restul împărțirii lui $P(X)$ la $X^2 - 2$.',
    solution: '**Pasul 1.** Utilizarea condiției ca $X = -1$ să fie rădăcină a polinomului:\n$$P(-1) = 1 - 2 + m - 5 + 4 = m - 2 = 0$$\n\n**Pasul 2.** Determinarea valorii parametrului $m$:\n$$m = 2$$\n\n**Pasul 3.** Împărțirea în coloniță a lui $P(X) = X^4 + 2X^3 + 2X^2 + 5X + 4$ la $X^2 - 2$:\n$$X^4 : X^2 = X^2; \\quad X^2(X^2-2) = X^4-2X^2$$\n$$(X^4+2X^3+2X^2+5X+4) - (X^4-2X^2) = 2X^3+4X^2+5X+4$$\n$$2X^3 : X^2 = 2X; \\quad 2X(X^2-2) = 2X^3-4X$$\n$$(2X^3+4X^2+5X+4) - (2X^3-4X) = 4X^2+9X+4$$\n$$4X^2 : X^2 = 4; \\quad 4(X^2-2) = 4X^2-8$$\n$$(4X^2+9X+4) - (4X^2-8) = 9X+12$$\n\n**Pasul 4.** Scrierea câtului și a restului:\n$$C(X) = X^2+2X+4$$\n$$\\boxed{R(X) = 9X+12}$$',
    barem: [
      { descriere: 'P(-1) = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea m = 2', puncte_maxime: 2 },
      { descriere: 'Efectuarea împărțirii în coloniță a lui P(X) la X²-2', puncte_maxime: 2 },
      { descriere: 'Obținerea câtului X²+2X+4 și a restului R(X) = 9X + 12: $$\\boxed{R(X) = 9X+12}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-014', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția că o rădăcină dată este rădăcină a polinomului',
    statement: 'Determinați $a \\in \\mathbb{R}$, pentru care $X = \\dfrac{1}{2}$ este rădăcină a polinomului:\n$$P(X) = 8X^3 + (a+2)X - 5X + a$$',
    solution: '**Pasul 1.** Utilizarea condiției ca $X = \\frac{1}{2}$ să fie rădăcină a polinomului:\n$$P(X) = 8X^3 + (a-3)X + a \\Rightarrow P\\!\\left(\\tfrac{1}{2}\\right) = 0$$\n\n**Pasul 2.** Substituirea valorii în polinom și obținerea ecuației în $a$:\n$$8 \\cdot \\tfrac{1}{8} + (a-3)\\cdot\\tfrac{1}{2} + a = 1 + \\frac{a-3}{2} + a = 0$$\n\n**Pasul 3.** Rezolvarea ecuației pentru determinarea valorii lui $a$:\n$$2 + (a-3) + 2a = 0 \\Rightarrow 3a = 1$$\n\n$$\\boxed{a = \\dfrac{1}{3}}$$',
    barem: [
      { descriere: 'P(1/2) = 0', puncte_maxime: 2 },
      { descriere: '1 + (a-3)/2 + a = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 1/3: $$\\boxed{a = \\dfrac{1}{3}}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-015', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Descompunerea completă a unui polinom de grad 4',
    statement: 'Fie polinomul $P(X) = X^4 - 6X^3 - 3X^2 + 52X - 60$. Descompuneți în factori polinomul.',
    solution: '**Pasul 1.** Identificarea unei rădăcini a polinomului:\nTestăm $X=2$:\n$P(2) = 16-48-12+104-60 = 0$\n\n**Pasul 2.** Determinarea câtului de gradul al treilea prin schema Horner:\n$$\\begin{array}{c|ccccc} 2 & 1 & -6 & -3 & 52 & -60 \\\\ & & 2 & -8 & -22 & 60 \\\\ \\hline & 1 & -4 & -11 & 30 & 0 \\end{array}$$\nCâtul obținut este $X^3-4X^2-11X+30$.\n\n**Pasul 3.** Determinarea câtului de gradul al doilea:\nTestăm $X=2$ în $X^3-4X^2-11X+30$: $8-16-22+30=0$\n$$X^3-4X^2-11X+30 = (X-2)(X^2-2X-15)$$\n\n**Pasul 4.** Scrierea descompunerii finale a polinomului:\n$$(X-2)(X^2-2X-15) = (X-2)(X-5)(X+3)$$\n$$\\boxed{P(X) = (X-2)^2(X-5)(X+3)}$$',
    barem: [
      { descriere: 'Obținerea $P(2) = 0$', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului $X^3 - 4X^2 - 11X + 30$', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului $X^2 - 2X - 15$', puncte_maxime: 2 },
      { descriere: 'Scrierea descompunerii finale $\\boxed{P(X) = (X-2)^2(X-5)(X+3)}$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-016', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția restului la un binom',
    statement: 'Fie polinomul $P(X) = X^3 + (a+1)X^2 - a^2X - 2$. Determinați $a \\in \\mathbb{R}$, știind că restul împărțirii la $X - 2$ este $10$.',
    solution: '**Pasul 1.** Aplicarea teoremei restului:\nPrin teorema lui Bézout, restul împărțirii polinomului $P(X)$ la $X - 2$ este egal cu valoarea polinomului în $2$:\n$$P(2) = 10$$\n\n**Pasul 2.** Obținerea ecuației în parametrul $a$:\nÎnlocuim $X = 2$ în expresia polinomului și egalăm cu restul dat:\n$$8 + 4(a+1) - 2a^2 - 2 = 10$$\n$$10 + 4a - 2a^2 = 10$$\n$$4a - 2a^2 = 0$$\n\n**Pasul 3.** Determinarea valorilor lui $a$:\nRezolvăm ecuația prin factorizare:\n$$2a(2-a) = 0$$\n\n$$\\boxed{a = 0 \\quad \\text{sau} \\quad a = 2}$$',
    barem: [
      { descriere: 'P(2) = 10', puncte_maxime: 2 },
      { descriere: 'Obținerea ecuației 4a - 2a^2 = 0 (sau echivalent)', puncte_maxime: 2 },
      { descriere: 'Determinarea valorilor a = 0 și a = 2: $$\\boxed{a = 0 \\quad \\text{sau} \\quad a = 2}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-017', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Restul împărțirii la un polinom de grad 2 cu rădăcini 0 și 1',
    statement: 'Determinați restul împărțirii polinomului $P(X) = 2X^4 + 3X^3 - X + 1$ la $Q(X) = X^2 - X$.',
    solution: '**Pasul 1.** Prima etapă a împărțirii în coloniță:\n$$2X^4 : X^2 = 2X^2; \\quad 2X^2(X^2-X) = 2X^4-2X^3$$\n$$(2X^4+3X^3-X+1) - (2X^4-2X^3) = 5X^3-X+1$$\n\n**Pasul 2.** Etapele următoare ale împărțirii:\n$$5X^3 : X^2 = 5X; \\quad 5X(X^2-X) = 5X^3-5X^2$$\n$$(5X^3-X+1) - (5X^3-5X^2) = 5X^2-X+1$$\n$$5X^2 : X^2 = 5; \\quad 5(X^2-X) = 5X^2-5X$$\n$$(5X^2-X+1) - (5X^2-5X) = 4X+1$$\n\n**Pasul 3.** Scrierea răspunsului corect:\n$$\\boxed{R(X) = 4X+1}$$',
    barem: [
      { descriere: 'Prima etapă a împărțirii: obținerea câtului parțial 2X² și a restului 5X³-X+1', puncte_maxime: 2 },
      { descriere: 'Etapele următoare: obținerea restului final 4X+1', puncte_maxime: 2 },
      { descriere: 'Obținerea răspunsului corect R(X) = 4X + 1: $$\\boxed{R(X) = 4X+1}$$', puncte_maxime: 1 }
    ]
  },

  {
    id: 'alg-pol-018', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Descompunere în factori ireductibili cu rădăcină dublă X=1',
    statement: 'Descompuneți în factori ireductibili polinomul\n$$P(X) = X^4 + 5X^3 - X^2 - 17X + 12$$\ndacă $X = 1$ este rădăcină dublă.',
    solution: '**Pasul 1.** Verificarea condițiilor pentru rădăcină dublă:\n$$P(1) = 1+5-1-17+12 = 0$$\n$$P\'(1) = 4+15-2-17 = 0$$\n\n**Pasul 2.** Determinarea câtului împărțirii lui $P(X)$ la $(X-1)^2 = X^2-2X+1$:\n$$P(X) = (X-1)^2(X^2+7X+12)$$\n\n**Pasul 3.** Factorizarea trinomului de gradul al doilea:\n$$X^2+7X+12 = (X+3)(X+4)$$\n\n**Pasul 4.** Scrierea polinomului ca produs de factori ireductibili:\n$$\\boxed{P(X) = (X-1)^2(X+3)(X+4)}$$',
    barem: [
      { descriere: '$P(1)=0$ și $P\'(1)=0$ (sau utilizarea schemei Horner)', puncte_maxime: 2 },
      { descriere: 'Obținerea câtului $X^2 + 7X + 12$', puncte_maxime: 2 },
      { descriere: 'Factorizarea trinomului $X^2 + 7X + 12 = (X+3)(X+4)$', puncte_maxime: 2 },
      { descriere: 'Scrierea răspunsului corect $\\boxed{P(X) = (X-1)^2(X+3)(X+4)}$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-019', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția restului egal cu −10',
    statement: 'Determinați valorile reale ale lui $a$, pentru care restul împărțirii polinomului\n$$P(X) = aX^4 - 7X^3 + 3X^2 + (a-3)X + 4$$\nla binomul $Q(X) = X - 2$, este egal cu $-10$.',
    solution: '**Pasul 1.** Aplicăm teorema restului pentru a stabili egalitatea $P(2) = -10$:\n$$P(2) = -10$$\n\n**Pasul 2.** Înlocuim $X=2$ în expresia polinomului și simplificăm ecuația:\n$$16a - 56 + 12 + 2(a-3) + 4 = -10$$\n$$18a - 46 = -10$$\n\n**Pasul 3.** Rezolvăm ecuația obținută pentru a determina valoarea lui $a$:\n$$18a = 36$$\n$$\\boxed{a = 2}$$',
    barem: [
      { descriere: 'P(2) = -10', puncte_maxime: 2 },
      { descriere: '18a - 46 = -10', puncte_maxime: 2 },
      { descriere: '$$\\boxed{a = 2}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-020', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Restul împărțirii unui polinom de grad 4 la X+2',
    statement: 'Determinați restul împărțirii polinomului\n$$P(X) = 3X^4 - 6X^3 + X^2 - 3X + 4$$\nla polinomul $Q(X) = X + 2$.',
    solution: '**Pasul 1.** Identificarea restului conform teoremei lui Bézout:\nPrin teorema lui Bézout, restul împărțirii polinomului $P(X)$ la $X + 2$ este:\n$$R = P(-2)$$\n\n**Pasul 2.** Calcularea valorii numerice a polinomului:\n$$P(-2) = 3(16) - 6(-8) + 4 - 3(-2) + 4 = 48 + 48 + 4 + 6 + 4$$\n\n**Pasul 3.** Scrierea răspunsului corect:\n$$\\boxed{110}$$',
    barem: [
      { descriere: 'R = P(-2)', puncte_maxime: 2 },
      { descriere: 'Calcularea P(-2) = 110', puncte_maxime: 2 },
      { descriere: 'Scrierea răspunsului corect: $$\\boxed{110}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-021', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Determinarea coeficienților a și b din condiția rădăcinii duble',
    statement: 'Fie polinomul $P(X) = X^4 + 6X^3 + 9X^2 + 2aX - b$. Determinați numerele reale $a$ și $b$, pentru care $X = 2$ este rădăcină dublă.',
    solution: '$X=2$ rădăcină dublă $\\Rightarrow P(2)=0$ și $P\'(2)=0$.\n\n**Pasul 1.** Calcularea derivatei $P\'(X)$:\n$$P\'(X) = 4X^3+18X^2+18X+2a$$\n\n**Pasul 2.** Obținerea valorii lui $a$ din $P\'(2)=0$:\n$$P\'(2) = 140+2a = 0 \\Rightarrow a = -70$$\n\n**Pasul 3.** Scrierea condiției $P(2) = 0$:\n$$P(2) = 100 + 4(-70) - b = 0$$\n\n**Pasul 4.** Obținerea valorii lui $b$:\n$$b = -180$$\n\n$$P(X) = (X-2)^2(X^2+10X+45)$$\n\n$$\\boxed{a = -70, \\quad b = -180}$$',
    barem: [
      { descriere: 'P\'(X) = 4X^3 + 18X^2 + 18X + 2a', puncte_maxime: 2 },
      { descriere: 'P\'(2) = 140 + 2a = 0 \\Rightarrow a = -70', puncte_maxime: 2 },
      { descriere: 'P(2) = 100 + 4a - b = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea b = -180: $$\\boxed{a = -70, \\quad b = -180}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-022', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea parametrului a din condiția restului egal cu 6',
    statement: 'Determinați valorile parametrului real $a$, pentru care restul împărțirii polinomului\n$$P(X) = aX^4 - 6X^3 - 2X^2 - 2aX - 2$$\nla $Q(X) = X - 2$, este egal cu $6$.',
    solution: '**Pasul 1.** Aplicăm teorema restului pentru a stabili relația dintre polinom și rest:\n$$P(2) = 6$$\n\n**Pasul 2.** Înlocuim $X = 2$ în expresia polinomului și obținem ecuația în $a$:\n$$16a - 48 - 8 - 4a - 2 = 6$$\n$$12a - 58 = 6$$\n\n**Pasul 3.** Rezolvăm ecuația pentru a determina valoarea parametrului $a$:\n$$12a = 64$$\n$$\\boxed{a = \\dfrac{16}{3}}$$',
    barem: [
      { descriere: 'P(2) = 6', puncte_maxime: 2 },
      { descriere: '12a - 58 = 6', puncte_maxime: 2 },
      { descriere: 'a = 16/3: $$\\boxed{a = \\dfrac{16}{3}}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-023', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția restului egal cu 27',
    statement: 'Determinați valorile reale ale lui $a$, pentru care restul împărțirii polinomului\n$$P(X) = 3X^4 - 2aX^3 - 12X^2 + 8X - a - 2$$\nla $Q(X) = X + 2$, este egal cu $27$.',
    solution: '**Pasul 1.** Utilizarea teoremei restului pentru a stabili relația dintre $P(-2)$ și restul dat:\n$$P(-2) = 27$$\n\n**Pasul 2.** Calcularea valorii $P(-2)$ și obținerea ecuației în $a$:\n$$48 + 16a - 48 - 16 - a - 2 = 27$$\n$$15a - 18 = 27$$\n\n**Pasul 3.** Rezolvarea ecuației și determinarea valorii lui $a$:\n$$15a = 45$$\n\n$$\\boxed{a = 3}$$',
    barem: [
      { descriere: 'P(-2) = 27', puncte_maxime: 2 },
      { descriere: '15a - 18 = 27', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 3: $$\\boxed{a = 3}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-024', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui m din condiția de divizibilitate cu X+1',
    statement: 'Fie polinomul $P(X) = 2X^5 + 3X^3 - (m+1)X^2 + (m-1)X + 6 + m$. Determinați valorile reale ale lui $m$, pentru care polinomul $P(X)$ se divide cu $Q(X) = X + 1$.',
    solution: '**Pasul 1.** Utilizarea condiției de divizibilitate:\nDacă polinomul $P(X)$ este divizibil cu $(X+1)$, atunci restul împărțirii este zero, deci:\n$$P(-1) = 0$$\n\n**Pasul 2.** Calcularea valorii $P(-1)$:\nÎnlocuim $X = -1$ în expresia polinomului și reducem termenii asemenea:\n$$P(-1) = -2 - 3 - (m+1) - (m-1) + 6 + m = 1 - m$$\n\n**Pasul 3.** Determinarea valorii lui $m$:\nDin condiția $P(-1) = 0$, obținem ecuația:\n$$1 - m = 0$$\n\n$$\\boxed{m = 1}$$',
    barem: [
      { descriere: 'P(-1) = 0', puncte_maxime: 2 },
      { descriere: 'P(-1) = 1 - m', puncte_maxime: 2 },
      { descriere: '$$\\boxed{m = 1}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-025', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Determinarea lui a și restul la X²−2 din condiție la X=2',
    statement: 'Determinați restul împărțirii polinomului $P(X) = X^4 + 2X - 2 - a$, la polinomul $Q(X) = X^2 - 2$, dacă restul împărțirii la $X = 2$ este egal cu $8$.',
    solution: '**Pasul 1.** Utilizăm teorema restului pentru condiția dată:\n$$P(2) = 8$$\n\n**Pasul 2.** Determinăm valoarea parametrului $a$:\n$$16 + 4 - 2 - a = 8 \\Rightarrow a = 10$$\n\n**Pasul 3.** Împărțirea în coloniță a lui $P(X) = X^4 + 2X - 12$ la $X^2 - 2$:\n$$X^4 : X^2 = X^2; \\quad X^2(X^2-2) = X^4-2X^2$$\n$$(X^4+2X-12) - (X^4-2X^2) = 2X^2+2X-12$$\n$$2X^2 : X^2 = 2; \\quad 2(X^2-2) = 2X^2-4$$\n$$(2X^2+2X-12) - (2X^2-4) = 2X-8$$\n\n**Pasul 4.** Scrierea câtului și a restului:\n$$C(X) = X^2+2$$\n$$\\boxed{R(X) = 2X-8}$$',
    barem: [
      { descriere: 'P(2) = 8', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 10', puncte_maxime: 1 },
      { descriere: 'Efectuarea împărțirii în coloniță a lui P(X) la X²-2', puncte_maxime: 3 },
      { descriere: 'Obținerea câtului X²+2 și a restului R(X) = 2X-8: $$\\boxed{R(X) = 2X-8}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-026', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția restului egal cu −13',
    statement: 'Determinați valorile reale ale lui $a$, pentru care restul împărțirii polinomului\n$$P(X) = (a+3)X^5 - 2X^3 + (9+a)X^2 + 2X + 7 - a$$\nla $Q(X) = X - 2$, este egal cu $-13$.',
    solution: '**Pasul 1.** Utilizarea teoremei restului:\n$$P(2) = -13$$\n\n**Pasul 2.** Înlocuirea în polinom și simplificarea ecuației:\n$$(a+3)(32) - 16 + (9+a)(4) + 4 + 7 - a = -13$$\n$$32a + 96 - 16 + 36 + 4a + 4 + 7 - a = -13$$\n$$35a + 127 = -13$$\n\n**Pasul 3.** Rezolvarea ecuației obținute:\n$$35a = -140$$\n\n$$\\boxed{a = -4}$$',
    barem: [
      { descriere: 'P(2) = -13', puncte_maxime: 2 },
      { descriere: '35a + 127 = -13', puncte_maxime: 2 },
      { descriere: '$$\\boxed{a = -4}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-027', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția restului egal cu 3 la X−1',
    statement: 'Determinați valorile reale ale lui $a$, pentru care restul împărțirii polinomului\n$$P(X) = 2aX^4 - 7X^3 + 2X^2 - 10X + a$$\nla $Q(X) = X - 1$, este egal cu $3$.',
    solution: '**Pasul 1.** Aplicarea teoremei restului pentru a stabili relația dintre polinom și rest:\n$$P(1) = 3$$\n\n**Pasul 2.** Substituirea în expresia polinomului și obținerea ecuației simplificate:\n$$2a - 7 + 2 - 10 + a = 3$$\n$$3a - 15 = 3$$\n\n**Pasul 3.** Rezolvarea ecuației pentru a determina valoarea parametrului $a$:\n$$3a = 18$$\n$$\\boxed{a = 6}$$',
    barem: [
      { descriere: 'P(1) = 3', puncte_maxime: 2 },
      { descriere: '3a - 15 = 3', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 6: $$\\boxed{a = 6}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-028', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Descompunere în factori ireductibili cu rădăcină dublă X=−2',
    statement: 'Descompuneți în factori ireductibili polinomul\n$$P(X) = X^4 + 7X^3 + 12X^2 - 4X - 16$$\ndacă $X = -2$ este rădăcină dublă.',
    solution: '**Pasul 1.** Identificarea factorului asociat rădăcinii duble:\n$P(-2) = 16-56+48+8-16 = 0$ și $P\'(-2) = -32+84-48-4 = 0$. Deoarece $X = -2$ este rădăcină dublă, polinomul se divide prin:\n$$(X+2)^2 = X^2+4X+4$$\n\n**Pasul 2.** Determinarea câtului împărțirii:\nÎmpărțim polinomul $P(X)$ prin $X^2+4X+4$ pentru a obține câtul:\n$$P(X) = (X+2)^2(X^2+3X-4)$$\n\n**Pasul 3.** Descompunerea câtului în factori:\nDescompunem trinomul de gradul al doilea obținut anterior:\n$$X^2+3X-4 = (X+4)(X-1)$$\n\n**Pasul 4.** Scrierea formei finale a polinomului:\nCombinăm toți factorii pentru a obține descompunerea în factori ireductibili:\n$$\\boxed{P(X) = (X+2)^2(X+4)(X-1)}$$',
    barem: [
      { descriere: '$(X+2)^2 = X^2+4X+4$', puncte_maxime: 2 },
      { descriere: 'C(X) = X^2+3X-4', puncte_maxime: 3 },
      { descriere: 'X^2+3X-4 = (X+4)(X-1)', puncte_maxime: 2 },
      { descriere: '$$\\boxed{P(X) = (X+2)^2(X+4)(X-1)}$$', puncte_maxime: 1 }
    ]
  },

  {
    id: 'alg-pol-029', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea coeficienților din condiții de divizibilitate și rest, apoi restul la X+2',
    statement: 'Fie polinomul $P(X) = X^3 + aX^2 + bX - 6$, $a, b \\in \\mathbb{R}$. Se știe că $P(X)$ se divide cu binomul $X - 3$, iar prin împărțirea la binomul $X - 2$ dă restul $-16$. Determinați restul împărțirii polinomului $P(X)$ la binomul $X + 2$.',
    solution: '**Pasul 1.** Scrierea condițiilor pentru valorile polinomului:\nDin condiția de divizibilitate cu $(X-3)$ avem $P(3) = 0$, iar din restul la $(X-2)$ avem $P(2) = -16$.\n\n**Pasul 2.** Obținerea sistemului de ecuații:\n$$27 + 9a + 3b - 6 = 0 \\Rightarrow 3a + b = -7 \\quad (1)$$\n$$8 + 4a + 2b - 6 = -16 \\Rightarrow 2a + b = -9 \\quad (2)$$\n\n**Pasul 3.** Rezolvarea sistemului și determinarea valorilor $a$ și $b$:\n$$(1)-(2):\\; a = 2,\\; b = -13$$\n\n**Pasul 4.** Calcularea restului împărțirii la binomul $X+2$:\n$P(X) = X^3 + 2X^2 - 13X - 6$\n$$P(-2) = -8 + 8 + 26 - 6$$\n$$\\boxed{20}$$',
    barem: [
      { descriere: 'Scrierea condițiilor $P(3) = 0$ și $P(2) = -16$', puncte_maxime: 2 },
      { descriere: 'Obținerea sistemului $\\begin{cases} 3a + b = -7 \\\\ 2a + b = -9 \\end{cases}$ (câte 1p pentru fiecare ecuație)', puncte_maxime: 2 },
      { descriere: 'Rezolvarea sistemului și obținerea valorilor $a = 2, b = -13$', puncte_maxime: 2 },
      { descriere: 'Calcularea restului $P(-2) = 20$: $$\\boxed{20}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-030', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a și restul la X+3',
    statement: 'Se consideră polinomul $P(X) = X^3 + aX^2 + 5X - 3$, unde $a \\in \\mathbb{R}$. Știind că $P(2) = 7$, să se afle restul împărțirii polinomului $P(X)$ la binomul $Q(X) = X + 3$.',
    solution: '**Pasul 1.** Calculăm valoarea $P(2)$ în funcție de parametrul $a$:\n$$P(2) = 2^3 + a \\cdot 2^2 + 5 \\cdot 2 - 3 = 8 + 4a + 10 - 3 = 4a + 15$$\n\n**Pasul 2.** Determinăm valoarea lui $a$ folosind condiția $P(2) = 7$:\n$$4a + 15 = 7 \\Rightarrow 4a = -8 \\Rightarrow a = -2$$\n\n**Pasul 3.** Utilizăm teorema restului pentru a exprima restul împărțirii la $Q(X) = X + 3$:\n$$P(X) = X^3 - 2X^2 + 5X - 3 \\Rightarrow R = P(-3)$$\n\n**Pasul 4.** Calculăm valoarea numerică a restului:\n$$P(-3) = -27 - 18 - 15 - 3$$\n\n$$\\boxed{-63}$$',
    barem: [
      { descriere: 'P(2) = 4a + 15', puncte_maxime: 1 },
      { descriere: 'Obținerea a = -2', puncte_maxime: 1 },
      { descriere: 'R = P(-3)', puncte_maxime: 1 },
      { descriere: 'Calcularea valorii P(-3) = -63: $$\\boxed{-63}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-031', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția de rădăcină și restul la X−4',
    statement: 'Se consideră polinomul $P(X) = X^3 + aX^2 - 5X + 6$, unde $a \\in \\mathbb{R}$. Știind că $X = -2$ este rădăcină a polinomului $P(X)$, să se afle restul împărțirii polinomului $P(X)$ la binomul $X - 4$.',
    solution: '**Pasul 1.** Utilizarea condiției că $X = -2$ este rădăcină a polinomului:\n$$P(-2) = 0 \\Rightarrow -8 + 4a + 10 + 6 = 0$$\n\n**Pasul 2.** Determinarea valorii parametrului $a$:\n$$4a = -8 \\Rightarrow a = -2$$\nAstfel, $P(X) = X^3 - 2X^2 - 5X + 6$.\n\n**Pasul 3.** Calcularea restului împărțirii la binomul $X - 4$:\n$$P(4) = 64 - 32 - 20 + 6$$\n\n$$\\boxed{18}$$',
    barem: [
      { descriere: 'P(-2) = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea a = -2', puncte_maxime: 1 },
      { descriere: 'Calcularea P(4) = 18: $$\\boxed{18}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-032', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Determinarea polinomului P(X) din câtul și restul împărțirii la X²−1',
    statement: 'Polinomul $P(X)$ se împarte la polinomul $Q(X) = X^2 - 1$, obținându-se câtul\n$$C(X) = X^3 - X + 1$$\nDeterminați polinomul $P(X)$, știind că $P(2) = 6$ și $P(-2) = 2$.',
    solution: '**Pasul 1.** Scrierea identității împărțirii cu rest:\nConform teoremei împărțirii cu rest, avem $P(X) = Q(X) \\cdot C(X) + R(X)$, unde gradul restului $R(X)$ este mai mic decât gradul împărțitorului $Q(X) = X^2 - 1$. Astfel, $R(X) = bX + c$:\n$$P(X) = (X^2-1)(X^3-X+1) + bX+c$$\n\n**Pasul 2.** Obținerea sistemului de ecuații pentru coeficienții restului:\nUtilizăm condițiile $P(2) = 6$ și $P(-2) = 2$:\nDin $P(2) = 6 \\Rightarrow 21 + (2b+c) = 6 \\Rightarrow 2b+c = -15$\nDin $P(-2) = 2 \\Rightarrow 3(-5) + (-2b+c) = 2 \\Rightarrow -2b+c = 17$\nObținem sistemul:\n$$\\begin{cases} 2b+c = -15 \\\\ -2b+c = 17 \\end{cases}$$\n\n**Pasul 3.** Determinarea valorilor $b$ și $c$:\nRezolvăm sistemul prin adunarea ecuațiilor:\n$$(2b+c) + (-2b+c) = -15 + 17 \\Rightarrow 2c = 2 \\Rightarrow c = 1$$\nÎnlocuind $c=1$ în prima ecuație, obținem $2b + 1 = -15 \\Rightarrow 2b = -16 \\Rightarrow b = -8$.\n\n**Pasul 4.** Obținerea formei finale a polinomului $P(X)$:\nCalculăm produsul $(X^2-1)(X^3-X+1) = X^5-2X^3+X^2+X-1$ și adunăm restul $R(X) = -8X+1$:\n$P(X) = (X^5-2X^3+X^2+X-1) + (-8X+1)$\n$$\\boxed{P(X) = X^5 - 2X^3 + X^2 - 7X}$$',
    barem: [
      { descriere: 'Scrierea identității $P(X) = (X^2-1)(X^3-X+1) + bX+c$', puncte_maxime: 2 },
      { descriere: 'Obținerea sistemului $\\begin{cases} 2b+c = -15 \\\\ -2b+c = 17 \\end{cases}$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorilor $b = -8$ și $c = 1$', puncte_maxime: 2 },
      { descriere: 'Obținerea răspunsului corect $\\boxed{P(X) = X^5 - 2X^3 + X^2 - 7X}$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-033', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Determinarea coeficienților din condiția de rest egal și rădăcinile polinomului',
    statement: 'Fie polinomul $P(X) = 2X^3 + aX^2 + bX + 12$. Știind că restul împărțirii polinomului $P(X)$ la binomul $X - 3$ este egal cu restul împărțirii polinomului $P(X)$ la binomul $X + 1$ și este egal cu $15$, să se afle rădăcinile polinomului $P(X)$.',
    solution: '**Pasul 1.** Scrierea condițiilor $P(3) = 15$ și $P(-1) = 15$:\n$$54 + 9a + 3b + 12 = 15 \\quad \\text{și} \\quad -2 + a - b + 12 = 15$$\n\n**Pasul 2.** Obținerea sistemului:\n$$\\begin{cases} 3a + b = -17 \\\\ a - b = 5 \\end{cases}$$\n\n**Pasul 3.** Rezolvarea sistemului:\n$$\\text{Din } (1)+(2): \\; 4a = -12 \\Rightarrow a = -3,\\; b = -8$$\n\n**Pasul 4.** Determinarea rădăcinilor polinomului și scrierea răspunsului:\n$P(X) = 2X^3 - 3X^2 - 8X + 12$. Testăm $X = 2$: $16 - 12 - 16 + 12 = 0$ ✓\n$$\\begin{array}{c|cccc} 2 & 2 & -3 & -8 & 12 \\\\ & & 4 & 2 & -12 \\\\ \\hline & 2 & 1 & -6 & 0 \\end{array}$$\n$$P(X) = (X-2)(2X^2+X-6) = (X-2)(2X-3)(X+2)$$\n$$\\boxed{X = 2,\\quad X = \\tfrac{3}{2},\\quad X = -2}$$',
    barem: [
      { descriere: 'Scrierea condițiilor $P(3) = 15$ și $P(-1) = 15$', puncte_maxime: 2 },
      { descriere: 'Obținerea sistemului $\\begin{cases} 3a+b=-17 \\\\ a-b=5 \\end{cases}$', puncte_maxime: 2 },
      { descriere: 'Rezolvarea sistemului și obținerea $a = -3, b = -8$', puncte_maxime: 2 },
      { descriere: 'Determinarea rădăcinilor $2, \\frac{3}{2}, -2$ și scrierea răspunsului: $$\\boxed{X = 2,\\quad X = \\tfrac{3}{2},\\quad X = -2}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-034', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Restul la un polinom de grad 2 din resturile cunoscute la factorii săi',
    statement: 'Să se afle restul împărțirii polinomului $P(X)$, de grad cel puțin $2$, la polinomul\n$$Q(X) = X^2 - X - 6$$\nștiind că resturile împărțirii lui $P(X)$ la $X - 3$ și $X + 2$ sunt $7$ și respectiv $-8$.',
    solution: '**Pasul 1.** Identificarea formei restului și scrierea sistemului de ecuații:\nDeoarece $Q(X) = X^2 - X - 6 = (X - 3)(X + 2)$, restul este de forma $R(X) = bX + c$. Din $P(3) = R(3)$ și $P(-2) = R(-2)$, obținem sistemul:\n$$\\begin{cases} 3b + c = 7 \\\\ -2b + c = -8 \\end{cases}$$\n\n**Pasul 2.** Rezolvarea sistemului pentru a afla valorile $b$ și $c$:\nPrin scăderea ecuațiilor obținem:\n$$5b = 15 \\Rightarrow b = 3, \\; c = -2$$\n\n**Pasul 3.** Scrierea restului $R(X)$:\n$$\\boxed{R(X) = 3X - 2}$$',
    barem: [
      { descriere: 'Identificarea formei restului $R(X) = bX + c$ și scrierea sistemului \\\\begin{cases} 3b + c = 7 \\\\\\\\ -2b + c = -8 \\\\end{cases}', puncte_maxime: 2 },
      { descriere: 'Rezolvarea sistemului și obținerea valorilor $b = 3$ și $c = -2$', puncte_maxime: 2 },
      { descriere: 'Scrierea răspunsului corect $\\boxed{R(X) = 3X - 2}$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-035', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția că X=3 este rădăcină',
    statement: 'Fie polinomul $P(X) = X^3 + aX^2 + 9X - 9$. Să se determine $a \\in \\mathbb{R}$ pentru care $X = 3$ este rădăcină a polinomului $P(X)$.',
    solution: '**Pasul 1.** Utilizarea condiției ca $X = 3$ să fie rădăcină a polinomului $P(X)$:\n$$P(3) = 0$$\n\n**Pasul 2.** Înlocuirea valorii în expresia polinomului și obținerea ecuației în $a$:\n$$27 + 9a + 27 - 9 = 0 \\Rightarrow 9a + 45 = 0$$\n\n**Pasul 3.** Rezolvarea ecuației pentru determinarea valorii lui $a$:\n$$9a = -45$$\n\n$$\\boxed{a = -5}$$',
    barem: [
      { descriere: 'P(3) = 0', puncte_maxime: 2 },
      { descriere: '9a + 45 = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea a = -5: $$\\boxed{a = -5}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-036', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Aflarea restului la X+3 din condiția restului la X−2',
    statement: 'Aflați restul împărțirii polinomului $P(X) = 2X^3 - 3X^2 + mX + 1$ la binomul $X + 3$, știind că împărțit la binomul $X - 2$ dă restul $15$.',
    solution: '**Pasul 1.** Utilizăm condiția $P(2) = 15$ conform teoremei restului:\n$$16 - 12 + 2m + 1 = 15$$\n\n**Pasul 2.** Determinăm valoarea parametrului $m$:\n$$2m = 10 \\Rightarrow m = 5$$\n\n**Pasul 3.** Calculăm restul împărțirii polinomului $P(X) = 2X^3 - 3X^2 + 5X + 1$ la $X + 3$:\n$$P(-3) = -54 - 27 - 15 + 1$$\n\n$$\\boxed{-95}$$',
    barem: [
      { descriere: '$P(2) = 15$', puncte_maxime: 2 },
      { descriere: 'Obținerea $m = 5$', puncte_maxime: 1 },
      { descriere: 'Calcularea restului $P(-3) = -95$: $$\\boxed{-95}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-037', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Rădăcinile unui polinom de grad 3 care se divide cu X+2',
    statement: 'Să se afle rădăcinile polinomului $P(X) = 2X^3 - X^2 + aX - 6$, $a \\in \\mathbb{R}$, știind că el se divide cu polinomul $Q(X) = X + 2$.',
    solution: '**Pasul 1.** Determinarea parametrului $a$:\nDin $P(-2) = 0$:\n$$-16 - 4 - 2a - 6 = 0 \\Rightarrow -2a = 26 \\Rightarrow a = -13$$\n\n**Pasul 2.** Determinarea câtului împărțirii:\n$P(X) = 2X^3 - X^2 - 13X - 6$. Schema Horner pentru $X = -2$:\n$$\\begin{array}{c|cccc} -2 & 2 & -1 & -13 & -6 \\\\ & & -4 & 10 & 6 \\\\ \\hline & 2 & -5 & -3 & 0 \\end{array}$$\nCâtul obținut este $2X^2 - 5X - 3$.\n\n**Pasul 3.** Determinarea rădăcinilor:\n$$P(X) = (X+2)(2X^2-5X-3) = (X+2)(2X+1)(X-3)$$\n$$\\boxed{X = -2,\\quad X = -\\tfrac{1}{2},\\quad X = 3}$$',
    barem: [
      { descriere: 'P(-2) = 0 și obținerea a = -13', puncte_maxime: 2 },
      { descriere: 'Obținerea câtului 2X^2 - 5X - 3', puncte_maxime: 4 },
      { descriere: 'Determinarea rădăcinilor X = 3, X = -1/2 și scrierea răspunsului: $$\\boxed{X = -2,\\quad X = -\\tfrac{1}{2},\\quad X = 3}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-038', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a și calculul P(2)',
    statement: 'Fie polinomul $P(X) = X^2 + aX - 7$. Știind că $P(1) = -2$, aflați $P(2)$.',
    solution: '**Pasul 1.** Utilizarea condiției $P(1) = -2$ pentru a scrie ecuația:\n$$1 + a - 7 = -2$$\n\n**Pasul 2.** Determinarea valorii parametrului $a$:\n$$a = 4$$\n\n**Pasul 3.** Calcularea valorii $P(2)$:\n$P(X) = X^2 + 4X - 7$\n$$P(2) = 4 + 8 - 7$$\n\n$$\\boxed{5}$$',
    barem: [
      { descriere: '1 + a - 7 = -2', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 4', puncte_maxime: 1 },
      { descriere: 'Calcularea P(2) = 5: $$\\boxed{5}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-039', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Descompunerea în factori cu rădăcina X=3 dată',
    statement: 'Se consideră polinomul $P(X) = 2X^3 - aX^2 + 3X - 9$. Dacă $X = 3$ este rădăcină a polinomului $P(X)$, să se descompună $P(X)$ în factori.',
    solution: '**Pasul 1.** Utilizarea condiției ca $X = 3$ să fie rădăcină a polinomului:\n$$P(3) = 0$$\n\n**Pasul 2.** Determinarea valorii parametrului $a$:\n$$54 - 9a + 9 - 9 = 0 \\Rightarrow 9a = 54 \\Rightarrow a = 6$$\n\n**Pasul 3.** Determinarea câtului împărțirii lui $P(X)$ la $(X-3)$ prin gruparea termenilor:\n$$P(X) = 2X^3 - 6X^2 + 3X - 9 = 2X^2(X-3) + 3(X-3)$$\n\n**Pasul 4.** Scrierea formei descompuse a polinomului $P(X)$:\n$2X^2+3 > 0$ pentru orice $X \\in \\mathbb{R}$, deci nu are rădăcini reale.\n$$\\boxed{P(X) = (X-3)(2X^2+3)}$$',
    barem: [
      { descriere: 'P(3) = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 6', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului împărțirii lui P(X) la (X - 3)', puncte_maxime: 2 },
      { descriere: 'Scrierea formei descompuse P(X) = (X - 3)(2X^2 + 3): $$\\boxed{P(X) = (X-3)(2X^2+3)}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-040', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea coeficienților și descompunerea în factori în mulțimea R',
    statement: 'Fie polinomul $P(X) = X^3 + aX^2 + 2X + b$. Știind că $P(2) = -6$ și că $X = 3$ este rădăcină a polinomului, să descompună $P(X)$ în factori în mulțimea $\\mathbb{R}$.',
    solution: '**Pasul 1.** Scrierea condițiilor $P(3) = 0$ și $P(2) = -6$:\nDin faptul că $X = 3$ este rădăcină, avem $P(3) = 0$:\n$$27 + 9a + 6 + b = 0$$\nDin condiția $P(2) = -6$, avem:\n$$8 + 4a + 4 + b = -6$$\n\n**Pasul 2.** Obținerea sistemului de ecuații:\nDin relațiile de mai sus, obținem sistemul:\n$$\\begin{cases} 9a + b = -33 \\ 4a + b = -18 \\end{cases}$$\n\n**Pasul 3.** Determinarea valorilor $a$ și $b$:\nScăzând cele două ecuații, obținem:\n$$5a = -15 \\Rightarrow a = -3, \\; b = -6$$\n\n**Pasul 4.** Obținerea descompunerii în factori:\nPolinomul devine $P(X) = X^3 - 3X^2 + 2X - 6$. Aplicăm schema lui Horner pentru $X = 3$:\n$$\\begin{array}{c|cccc} 3 & 1 & -3 & 2 & -6 \\\\ & & 3 & 0 & 6 \\\\ \\hline & 1 & 0 & 2 & 0 \\end{array}$$\nDeoarece $X^2+2$ nu are rădăcini reale ($\\Delta = -8 < 0$):\n$$\\boxed{P(X) = (X-3)(X^2+2)}$$',
    barem: [
      { descriere: 'Scrierea condițiilor $P(3) = 0$ și $P(2) = -6$', puncte_maxime: 2 },
      { descriere: 'Obținerea sistemului $\\begin{cases} 9a+b=-33 \\\\ 4a+b=-18 \\end{cases}$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorilor $a = -3$ și $b = -6$', puncte_maxime: 2 },
      { descriere: 'Obținerea descompunerii $\\boxed{P(X) = (X-3)(X^2+2)}$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-041', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui a din egalitatea resturilor și rădăcinile polinomului',
    statement: 'Determinați rădăcinile polinomului $P(X) = X^3 + 2aX^2 - 5X - a - 9$, $a \\in \\mathbb{R}$, știind că restul împărțirii polinomului $P(X)$ la binomul $X - 2$ este egal cu restul împărțirii lui $P(X)$ la binomul $X + 1$.',
    solution: '**Pasul 1.** Scrierea egalității resturilor $P(2) = P(-1)$:\n$$8 + 8a - 10 - a - 9 = -1 + 2a + 5 - a - 9$$\n\n**Pasul 2.** Determinarea valorii parametrului $a$:\n$$7a - 11 = a - 5 \\Rightarrow 6a = 6 \\Rightarrow a = 1$$\n\n**Pasul 3.** Descompunerea în factori a polinomului $P(X) = X^3 + 2X^2 - 5X - 10$:\n$$X^2(X+2) - 5(X+2) = (X+2)(X^2-5)$$\n\n**Pasul 4.** Determinarea rădăcinilor polinomului:\n$$\\boxed{X = -2,\\quad X = \\sqrt{5},\\quad X = -\\sqrt{5}}$$',
    barem: [
      { descriere: 'P(2) = P(-1)', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 1', puncte_maxime: 2 },
      { descriere: 'Descompunerea în factori a polinomului P(X)', puncte_maxime: 2 },
      { descriere: 'Determinarea rădăcinilor și scrierea răspunsului corect: $$\\boxed{X = -2,\\quad X = \\sqrt{5},\\quad X = -\\sqrt{5}}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-042', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Determinarea lui a, b ∈ Z astfel încât X=1 să fie rădăcină',
    statement: 'Fie polinomul $P(X) = a^2X^4 - 2abX^3 + b^2X^2 + a^2X - 2a + 1$. Să se determine $a, b \\in \\mathbb{Z}$, astfel încât $P(X)$ să admită ca rădăcină $X = 1$.',
    solution: '**Pasul 1.** Utilizarea condiției ca $X=1$ să fie rădăcină:\n$$P(1) = 0$$\n\n**Pasul 2.** Substituirea valorii în expresia polinomului:\n$$a^2 - 2ab + b^2 + a^2 - 2a + 1 = 0$$\n\n**Pasul 3.** Gruparea termenilor sub formă de pătrate perfecte:\n$$(a-b)^2 + (a-1)^2 = 0$$\n\n**Pasul 4.** Determinarea valorilor $a$ și $b$:\nO sumă de două pătrate este zero dacă și numai dacă ambii termeni sunt zero:\n$$a - b = 0 \\Rightarrow b = a \\qquad \\text{și} \\qquad a - 1 = 0 \\Rightarrow a = 1$$\n\n$$\\boxed{a = 1,\\quad b = 1}$$',
    barem: [
      { descriere: 'P(1) = 0', puncte_maxime: 2 },
      { descriere: 'a^2 - 2ab + b^2 + a^2 - 2a + 1 = 0', puncte_maxime: 2 },
      { descriere: '(a - b)^2 + (a - 1)^2 = 0', puncte_maxime: 2 },
      { descriere: 'a = 1, b = 1: $$\\boxed{a = 1,\\quad b = 1}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-043', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția restului egal cu −3 la X−1',
    statement: 'Să se afle $a \\in \\mathbb{R}$, știind că restul împărțirii polinomului\n$$P(X) = X^3 - 2X^2 + aX - 7$$\nla binomul $X - 1$ este egal cu $-3$.',
    solution: '**Pasul 1.** Utilizarea teoremei restului pentru a stabili relația dintre $P(1)$ și rest:\n$$P(1) = -3$$\n\n**Pasul 2.** Înlocuirea în expresia polinomului și obținerea ecuației în $a$:\n$$1 - 2 + a - 7 = -3 \\Rightarrow a - 8 = -3$$\n\n**Pasul 3.** Determinarea valorii parametrului $a$:\n$$\\boxed{a = 5}$$',
    barem: [
      { descriere: 'P(1) = -3', puncte_maxime: 2 },
      { descriere: 'Obținerea a - 8 = -3', puncte_maxime: 1 },
      { descriere: 'Obținerea a = 5: $$\\boxed{a = 5}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-044', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui m din condiția restului la X−√2',
    statement: 'Determinați $m \\in \\mathbb{R}$, astfel încât restul împărțirii polinomului\n$$P(X) = 2X^3 + mX^2 + mX + 2$$\nla binomul $Q(X) = X - \\sqrt{2}$ să fie egal cu $4\\sqrt{2}$.',
    solution: '**Pasul 1.** Aplicăm teorema lui Bézout pentru a stabili relația dintre rest și valoarea polinomului:\n$$P(\\sqrt{2}) = 4\\sqrt{2}$$\n\n**Pasul 2.** Înlocuim $X = \\sqrt{2}$ în expresia polinomului și simplificăm ecuația obținută:\n$$2(\\sqrt{2})^3 + m(\\sqrt{2})^2 + m\\sqrt{2} + 2 = 4\\sqrt{2}$$\n$$4\\sqrt{2} + 2m + m\\sqrt{2} + 2 = 4\\sqrt{2}$$\n$$2m + m\\sqrt{2} + 2 = 0$$\n\n**Pasul 3.** Rezolvăm ecuația în raport cu $m$:\n$$m(2 + \\sqrt{2}) = -2$$\n$$m = \\frac{-2}{2+\\sqrt{2}} = \\frac{-2(2-\\sqrt{2})}{(2+\\sqrt{2})(2-\\sqrt{2})} = \\frac{-2(2-\\sqrt{2})}{2}$$\n\n$$\\boxed{m = \\sqrt{2} - 2}$$',
    barem: [
      { descriere: 'P(√2) = 4√2', puncte_maxime: 2 },
      { descriere: '2m + m√2 + 2 = 0', puncte_maxime: 2 },
      { descriere: 'm = √2 - 2: $$\\boxed{m = \\sqrt{2} - 2}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-045', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui a și restul la X−3 din condiția restului la X+2',
    statement: 'Restul împărțirii polinomului $P(X) = X^3 + 3X^2 + aX + 5$ la binomul $X + 2$ este egal cu $13$. Să se afle restul împărțirii lui $P(X)$ la binomul $X - 3$.',
    solution: '**Pasul 1.** Aplicăm teorema restului pentru împărțirea la binomul $X + 2$:\n$$P(-2) = 13$$\n\n**Pasul 2.** Determinăm valoarea parametrului $a$:\n$$-8 + 12 - 2a + 5 = 13 \\Rightarrow -2a = 4 \\Rightarrow a = -2$$\n$$P(X) = X^3 + 3X^2 - 2X + 5$$\n\n**Pasul 3.** Identificăm restul împărțirii la binomul $X - 3$:\n$$R = P(3)$$\n\n**Pasul 4.** Calculăm valoarea restului $P(3)$:\n$$P(3) = 27 + 27 - 6 + 5$$\n\n$$\\boxed{53}$$',
    barem: [
      { descriere: 'P(-2) = 13', puncte_maxime: 2 },
      { descriere: 'Obținerea a = -2', puncte_maxime: 1 },
      { descriere: 'R = P(3)', puncte_maxime: 1 },
      { descriere: 'Calcularea P(3) = 53: $$\\boxed{53}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-046', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea coeficienților și descompunerea în factori cu rădăcina X=2',
    statement: 'Fie polinomul $P(X) = X^3 + aX^2 + 3X + b$. Știind că $X = 2$ este rădăcină a polinomului și că $P(3) = 12$, descompuneți $P(X)$ în factori pe mulțimea $\\mathbb{R}$.',
    solution: '**Pasul 1.** Utilizarea condițiilor $P(2) = 0$ și $P(3) = 12$:\nDin $P(2) = 0$:\n$$8 + 4a + 6 + b = 0 \\Rightarrow 4a + b = -14$$\nDin $P(3) = 12$:\n$$27 + 9a + 9 + b = 12 \\Rightarrow 9a + b = -24$$\n\n**Pasul 2.** Obținerea sistemului de ecuații:\nDin relațiile de mai sus, obținem sistemul:\n$$\\begin{cases} 4a + b = -14 \\\\ 9a + b = -24 \\end{cases}$$\n\n**Pasul 3.** Determinarea valorilor parametrilor $a$ și $b$:\nScăzând prima ecuație din a doua, obținem:\n$$5a = -10 \\Rightarrow a = -2, \\; b = -6$$\n\n**Pasul 4.** Descompunerea polinomului în factori:\n$P(X) = X^3 - 2X^2 + 3X - 6$. Schema Horner pentru $X = 2$:\n$$\\begin{array}{c|cccc} 2 & 1 & -2 & 3 & -6 \\\\ & & 2 & 0 & 6 \\\\ \\hline & 1 & 0 & 3 & 0 \\end{array}$$\n$X^2+3$ nu are rădăcini reale ($\\Delta = -12 < 0$).\n\n$$\\boxed{P(X) = (X-2)(X^2+3)}$$',
    barem: [
      { descriere: '$P(2) = 0$ și $P(3) = 12$', puncte_maxime: 2 },
      { descriere: 'Obținerea sistemului $\\begin{cases} 4a+b=-14 \\\\ 9a+b=-24 \\end{cases}$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorilor $a = -2$ și $b = -6$', puncte_maxime: 2 },
      { descriere: 'Obținerea descompunerii $\\boxed{P(X) = (X-2)(X^2+3)}$', puncte_maxime: 2 }
    ]
  },

  {
    id: 'alg-pol-047', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția de divizibilitate și restul la X−5',
    statement: 'Polinomul $P(X) = -X^3 - 3X^2 + (a+3)X + (2a+1)$ este divizibil prin binomul $X + 1$. Determinați restul împărțirii polinomului $P(X)$ la binomul $Q(X) = X - 5$.',
    solution: '**Pasul 1.** Scrierea condiției $P(-1) = 0$:\n$$-(-1)^3 - 3(-1)^2 + (a+3)(-1) + (2a+1) = 0$$\n\n**Pasul 2.** Obținerea valorii lui $a$:\n$$1 - 3 - a - 3 + 2a + 1 = 0 \\Rightarrow a = 4$$\n\n**Pasul 3.** Calcularea restului $P(5)$:\n$P(X) = -X^3 - 3X^2 + 7X + 9$\n$$P(5) = -125 - 75 + 35 + 9 = \\boxed{-156}$$',
    barem: [
      { descriere: 'P(-1) = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 4', puncte_maxime: 1 },
      { descriere: 'Calcularea P(5) = -156: $$\\boxed{-156}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-048', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Descompunere în factori cu rădăcina dublă X=1 și coeficient necunoscut a',
    statement: 'Descompuneți în factori ireductibili polinomul\n$$P(X) = X^4 - 3X^3 - aX^2 + (3a+2)X - 6$$\nștiind că $X = 1$ este o rădăcină dublă a polinomului $P(X)$.',
    solution: '**Pasul 1.** Determinarea valorii parametrului $a$:\nDin $P(1) = 0$: $\\quad 1 - 3 - a + 3a + 2 - 6 = 2a - 6 = 0 \\Rightarrow a = 3$\nVerificăm $P\'(1) = 0$: $P\'(X) = 4X^3-9X^2-6X+11 \\Rightarrow P\'(1) = 4-9-6+11 = 0$ ✓\n\n**Pasul 2.** Determinarea primului cât al împărțirii prin $(X-1)$:\nPentru $a=3$, avem $P(X) = X^4-3X^3-3X^2+11X-6$. Împărțim prin $(X-1)$:\n$$\\begin{array}{c|ccccc} 1 & 1 & -3 & -3 & 11 & -6 \\\\ & & 1 & -2 & -5 & 6 \\\\ \\hline & 1 & -2 & -5 & 6 & 0 \\end{array}$$\n\n**Pasul 3.** Determinarea celui de-al doilea cât al împărțirii prin $(X-1)$:\nÎmpărțim rezultatul obținut anterior din nou prin $(X-1)$:\n$$\\begin{array}{c|cccc} 1 & 1 & -2 & -5 & 6 \\\\ & & 1 & -1 & -6 \\\\ \\hline & 1 & -1 & -6 & 0 \\end{array}$$\n\n**Pasul 4.** Descompunerea finală a polinomului în factori ireductibili:\n$$X^2-X-6 = (X-3)(X+2)$$\n\n$$\\boxed{P(X) = (X-1)^2(X-3)(X+2)}$$',
    barem: [
      { descriere: 'P(1) = 0 \\Rightarrow a = 3', puncte_maxime: 2 },
      { descriere: 'C_1(X) = X^3 - 2X^2 - 5X + 6', puncte_maxime: 2 },
      { descriere: 'C_2(X) = X^2 - X - 6', puncte_maxime: 2 },
      { descriere: '$$\\boxed{P(X) = (X-1)^2(X-3)(X+2)}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-049', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Descompunere în factori cu rădăcina dublă X=2',
    statement: 'Descompuneți în factori ireductibili polinomul\n$$P(X) = X^4 - 8X^3 + 15X^2 + 4X - 20$$\nștiind că $X = 2$ este o rădăcină dublă a polinomului $P(X)$.',
    solution: '$P(2) = 16-64+60+8-20 = 0$ ✓ și $P\'(2) = 32-96+60+4 = 0$ ✓ (deci $X=2$ e rădăcină dublă)\n\n**Pasul 1.** Prima împărțire prin $(X-2)$:\n$$\\begin{array}{c|ccccc} 2 & 1 & -8 & 15 & 4 & -20 \\\\ & & 2 & -12 & 6 & 20 \\\\ \\hline & 1 & -6 & 3 & 10 & 0 \\end{array}$$\nObținem câtul $X^3 - 6X^2 + 3X + 10$.\n\n**Pasul 2.** A doua împărțire prin $(X-2)$:\n$$\\begin{array}{c|cccc} 2 & 1 & -6 & 3 & 10 \\\\ & & 2 & -8 & -10 \\\\ \\hline & 1 & -4 & -5 & 0 \\end{array}$$\nObținem câtul $X^2 - 4X - 5$.\n\n**Pasul 3.** Determinarea rădăcinilor lui $X^2-4X-5$:\n$$X^2-4X-5 = (X-5)(X+1) \\Rightarrow x_1 = -1,\\; x_2 = 5$$\n\n**Pasul 4.** Scrierea descompunerii finale:\n$$\\boxed{P(X) = (X-2)^2(X-5)(X+1)}$$',
    barem: [
      { descriere: 'Obținerea câtului $X^3 - 6X^2 + 3X + 10$ (prin prima împărțire la $X-2$)', puncte_maxime: 2 },
      { descriere: 'Obținerea câtului $X^2 - 4X - 5$ (prin a doua împărțire la $X-2$)', puncte_maxime: 2 },
      { descriere: 'Determinarea rădăcinilor $x_1 = -1$ și $x_2 = 5$ ale polinomului $X^2 - 4X - 5$', puncte_maxime: 2 },
      { descriere: 'Scrierea descompunerii finale $P(X) = (X-2)^2(X+1)(X-5)$: $$\\boxed{P(X) = (X-2)^2(X-5)(X+1)}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-050', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Restul împărțirii unui polinom de grad 3 la X²−2',
    statement: 'Determinați restul împărțirii polinomului\n$$P(X) = X^3 - 6X^2 - 2$$\nla polinomul $Q(X) = X^2 - 2$.',
    solution: '**Pasul 1.** Prima etapă a împărțirii în coloniță:\n$$X^3 : X^2 = X; \\quad X(X^2-2) = X^3-2X$$\n$$(X^3-6X^2-2) - (X^3-2X) = -6X^2+2X-2$$\n\n**Pasul 2.** A doua etapă a împărțirii:\n$$-6X^2 : X^2 = -6; \\quad -6(X^2-2) = -6X^2+12$$\n$$(-6X^2+2X-2) - (-6X^2+12) = 2X-14$$\n\n**Pasul 3.** Scrierea răspunsului corect:\n$$\\boxed{R(X) = 2X - 14}$$',
    barem: [
      { descriere: 'Prima etapă a împărțirii: obținerea câtului parțial X și a restului -6X²+2X-2', puncte_maxime: 2 },
      { descriere: 'A doua etapă: obținerea restului final 2X-14', puncte_maxime: 2 },
      { descriere: '$$\\boxed{R(X) = 2X - 14}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-051', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția de divizibilitate cu X+1',
    statement: 'Fie polinomul $P(X) = 2X^3 + 3X^2 - (a+1)X + 2$. Determinați valorile reale ale lui $a$, pentru care polinomul $P(X)$ este divizibil prin $Q(X) = X + 1$.',
    solution: '**Pasul 1.** Utilizarea condiției de divizibilitate $P(-1) = 0$:\nDacă $P(X)$ este divizibil cu $(X+1)$, atunci $P(-1) = 0$:\n$$2(-1)^3 + 3(-1)^2 - (a+1)(-1) + 2 = 0$$\n\n**Pasul 2.** Simplificarea expresiei și obținerea ecuației:\n$$-2 + 3 + (a+1) + 2 = 0$$\n$$a + 4 = 0$$\n\n**Pasul 3.** Determinarea valorii lui $a$:\n$$\\boxed{a = -4}$$',
    barem: [
      { descriere: 'P(-1) = 0', puncte_maxime: 2 },
      { descriere: 'a + 4 = 0', puncte_maxime: 2 },
      { descriere: '$$\\boxed{a = -4}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-052', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția că X=−3 este rădăcină',
    statement: 'Determinați valorile reale ale lui $a$ pentru care $X = -3$ este rădăcină a polinomului\n$$P(X) = X^3 + (a-1)X^2 - 5X + 3$$',
    solution: '**Pasul 1.** Scrierea condiției $P(-3) = 0$:\n$$-27 + 9(a-1) + 15 + 3 = 0$$\n\n**Pasul 2.** Simplificarea expresiei:\n$$9a - 18 = 0$$\n\n**Pasul 3.** Obținerea răspunsului corect:\n$$\\boxed{a = 2}$$',
    barem: [
      { descriere: '$P(-3) = 0$', puncte_maxime: 2 },
      { descriere: '$P(-3) = 9a - 18$', puncte_maxime: 2 },
      { descriere: 'Obținerea $\\boxed{a = 2}$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-053', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Restul împărțirii unui polinom de grad 3 la X²+2',
    statement: 'Determinați restul împărțirii polinomului\n$$P(X) = 2X^3 + X^2 - 2$$\nla polinomul $Q(X) = X^2 + 2$.',
    solution: '**Pasul 1.** Determinarea câtului împărțirii:\n$X^2+2$ nu are rădăcini reale, deci împărțim direct:\n$$2X^3 \\div X^2 = 2X; \\quad 2X(X^2+2) = 2X^3+4X; \\text{ rest: } X^2-4X-2$$\n$$X^2 \\div X^2 = 1; \\quad 1(X^2+2) = X^2+2; \\text{ rest: } -4X-4$$\nCâtul este $2X + 1$.\n\n**Pasul 2.** Obținerea restului $R(X)$:\nFolosind rezultatele împărțirii, scriem forma finală a polinomului:\n$$P(X) = (X^2+2)(2X+1) + (-4X-4)$$\n\n$$\\boxed{R(X) = -4X - 4}$$',
    barem: [
      { descriere: 'Identificarea câtului $2X + 1$', puncte_maxime: 2 },
      { descriere: 'Obținerea restului $-4X - 4$: $$\\boxed{R(X) = -4X - 4}$$', puncte_maxime: 3 }
    ]
  },
  {
    id: 'alg-pol-054', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția restului — ecuație de grad 2',
    statement: 'Fie polinomul $P(X) = 3X^3 + (a+3)X^2 - a^2X - 5$. Știind că restul împărțirii polinomului $P(X)$ la binomul $Q(X) = X + 2$ este egal cu $13$, determinați valorile lui $a$.',
    solution: '**Pasul 1.** Aplicarea teoremei restului:\n$$P(-2) = 13$$\n\n**Pasul 2.** Obținerea ecuației în raport cu $a$:\n$$3(-8) + (a+3)(4) - a^2(-2) - 5 = 13$$\n$$-24 + 4a + 12 + 2a^2 - 5 = 13$$\n$$2a^2 + 4a - 30 = 0$$\n\n**Pasul 3.** Determinarea valorilor lui $a$:\n$$a^2 + 2a - 15 = 0$$\n$$(a+5)(a-3) = 0$$\n$$\\boxed{a = -5 \\quad \\text{sau} \\quad a = 3}$$',
    barem: [
      { descriere: 'P(-2) = 13', puncte_maxime: 2 },
      { descriere: 'Obținerea ecuației 2a^2 + 4a - 30 = 0 (sau echivalent)', puncte_maxime: 2 },
      { descriere: 'Determinarea valorilor a = -5 și a = 3: $$\\boxed{a = -5 \\quad \\text{sau} \\quad a = 3}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-055', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Restul împărțirii lui 5X³−2X²+X−4 la X+2',
    statement: 'Determinați restul împărțirii polinomului $P(X) = 5X^3 - 2X^2 + X - 4$ la binomul $X + 2$.',
    solution: '**Pasul 1.** Identificarea restului prin teorema lui Bézout:\nPrin teorema lui Bézout, restul împărțirii polinomului $P(X)$ la binomul $X + 2$ este:\n$$R = P(-2)$$\n\n**Pasul 2.** Calcularea valorii $P(-2)$:\n$$P(-2) = 5(-8) - 2(4) + (-2) - 4 = -40 - 8 - 2 - 4$$\n\n**Pasul 3.** Scrierea valorii restului:\n$$\\boxed{-54}$$',
    barem: [
      { descriere: 'R = P(-2)', puncte_maxime: 2 },
      { descriere: 'Calcularea P(-2) = -54', puncte_maxime: 2 },
      { descriere: 'Scrierea răspunsului corect: $$\\boxed{-54}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-056', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Aflarea lui a știind că X=2 este rădăcină a polinomului',
    statement: 'Fie polinomul $P(X) = X^3 - aX^2 + X + a$. Aflați numărul real $a$, dacă $X = 2$ este rădăcină a polinomului $P(X)$.',
    solution: '**Pasul 1.** Utilizarea condiției $P(2) = 0$:\n$$P(2) = 0 \\Rightarrow 8 - 4a + 2 + a = 0$$\n\n**Pasul 2.** Reducerea termenilor asemenea și obținerea ecuației în $a$:\n$$10 - 3a = 0$$\n\n**Pasul 3.** Determinarea valorii parametrului $a$:\n$$\\boxed{a = \\dfrac{10}{3}}$$',
    barem: [
      { descriere: 'P(2) = 0', puncte_maxime: 2 },
      { descriere: '10 - 3a = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 10/3: $$\\boxed{a = \\dfrac{10}{3}}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-057', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui b din condiția restului egal cu 3 la X+1',
    statement: 'Fie polinomul $P(X) = 7X^3 - 6X^2 + bX + 1$. Știind că restul împărțirii polinomului $P(X)$ la binomul $X + 1$ este egal cu $3$, aflați numărul real $b$.',
    solution: '**Pasul 1.** Utilizarea teoremei restului pentru a stabili relația dintre polinom și rest:\n$$P(-1) = 3$$\n\n**Pasul 2.** Substituirea lui $X = -1$ în expresia polinomului și obținerea ecuației în $b$:\n$$-7 - 6 - b + 1 = 3$$\n$$-12 - b = 3$$\n\n**Pasul 3.** Rezolvarea ecuației pentru a determina valoarea lui $b$:\n$$\\boxed{b = -15}$$',
    barem: [
      { descriere: 'P(-1) = 3', puncte_maxime: 2 },
      { descriere: 'Obținerea -12 - b = 3', puncte_maxime: 2 },
      { descriere: 'Obținerea răspunsului corect b = -15: $$\\boxed{b = -15}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-058', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția restului egal cu 4 la X−2',
    statement: 'Fie polinomul $P(X) = 2X^3 + (a-2)X^2 - 3aX + 10$. Determinați valorile reale ale lui $a$, știind că restul împărțirii polinomului la binomul $Q(X) = X - 2$ este egal cu $4$.',
    solution: '**Pasul 1.** Utilizarea teoremei restului:\n$$P(2) = 4$$\n\n**Pasul 2.** Calcularea valorii $P(2)$ și obținerea expresiei în $a$:\n$$P(2) = 16 + (a-2)(4) - 6a + 10 = 16 + 4a - 8 - 6a + 10 = -2a + 18$$\n\n**Pasul 3.** Rezolvarea ecuației pentru determinarea lui $a$:\n$$-2a + 18 = 4 \\Rightarrow \\boxed{a = 7}$$',
    barem: [
      { descriere: 'P(2) = 4', puncte_maxime: 2 },
      { descriere: 'P(2) = -2a + 18', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 7: $$\\boxed{a = 7}$$', puncte_maxime: 1 }
    ]
  },

  {
    id: 'alg-pol-059', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția că X=−1 este rădăcină',
    statement: 'Determinați valorile reale ale lui $a$, pentru care $X = -1$ este rădăcină a polinomului\n$$P(X) = X^3 - X^2 + (a-2)X + 1$$',
    solution: '**Pasul 1.** Utilizarea condiției ca $-1$ să fie rădăcină a polinomului:\n$$P(-1) = 0$$\n\n**Pasul 2.** Calcularea valorii $P(-1)$ prin înlocuirea lui $X$ cu $-1$:\n$$P(-1) = -1 - 1 + (a-2)(-1) + 1 = -1 - 1 - a + 2 + 1 = 1 - a$$\n\n**Pasul 3.** Rezolvarea ecuației obținute pentru a determina valoarea lui $a$:\n$$1 - a = 0$$\n\n$$\\boxed{a = 1}$$',
    barem: [
      { descriere: '$P(-1) = 0$', puncte_maxime: 2 },
      { descriere: '$P(-1) = -a + 1$', puncte_maxime: 2 },
      { descriere: 'Obținerea $\\boxed{a = 1}$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-060', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Restul împărțirii lui 2X³+X²−5X+1 la X−2',
    statement: 'Determinați restul împărțirii polinomului $P(X) = 2X^3 + X^2 - 5X + 1$ la binomul $X - 2$.',
    solution: '**Pasul 1.** Identificarea restului conform teoremei lui Bézout:\n$$R = P(2)$$\n\n**Pasul 2.** Calcularea valorii $P(2)$:\n$$P(2) = 16 + 4 - 10 + 1$$\n\n**Pasul 3.** Scrierea răspunsului corect:\n$$\\boxed{11}$$',
    barem: [
      { descriere: '$R = P(2)$', puncte_maxime: 2 },
      { descriere: 'Calcularea $P(2) = 11$', puncte_maxime: 2 },
      { descriere: 'Scrierea răspunsului corect: $$\\boxed{11}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-061', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Restul împărțirii lui X³−2X²+16 la X²−1',
    statement: 'Determinați restul împărțirii polinomului $P(X) = X^3 - 2X^2 + 16$ la polinomul $Q(X) = X^2 - 1$.',
    solution: 'Împărțim în coloniță $P(X) = X^3 - 2X^2 + 0X + 16$ la $Q(X) = X^2 + 0X - 1$ (restul va avea gradul $< 2$, deci forma $bX+c$).\n\n**Pasul 1.** $X^3 : X^2 = X$. Înmulțim $X \\cdot (X^2-1) = X^3 - X$ și scădem:\n$$(X^3 - 2X^2 + 0X + 16) - (X^3 - X) = -2X^2 + X + 16$$\n\n**Pasul 2.** $-2X^2 : X^2 = -2$. Înmulțim $-2 \\cdot (X^2-1) = -2X^2 + 2$ și scădem:\n$$(-2X^2 + X + 16) - (-2X^2 + 2) = X + 14$$\nGradul restului ($1$) este mai mic decât gradul lui $Q(X)$ ($2$), deci ne oprim aici.\n\n$$\\boxed{C(X) = X - 2, \\quad R(X) = X + 14}$$',
    barem: [
      { descriere: 'Identificarea câtului $X - 2$', puncte_maxime: 2 },
      { descriere: 'Obținerea și scrierea restului $X + 14$: $$\\boxed{C(X) = X - 2, \\quad R(X) = X + 14}$$', puncte_maxime: 3 }
    ]
  },
  {
    id: 'alg-pol-062', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a din condiția de divizibilitate cu X−2',
    statement: 'Fie polinomul $P(X) = X^3 - 4X^2 - aX - 4$. Determinați valorile reale ale lui $a$, pentru care polinomul $P(X)$ este divizibil prin $Q(X) = X - 2$.',
    solution: '**Pasul 1.** Calcularea valorii $P(2)$:\n$$P(2) = 8 - 16 - 2a - 4 = -12 - 2a$$\n\n**Pasul 2.** Aplicarea condiției de divizibilitate $P(2) = 0$:\n$$-12 - 2a = 0$$\n\n**Pasul 3.** Determinarea valorii parametrului $a$:\n$$\\boxed{a = -6}$$',
    barem: [
      { descriere: '$P(2) = -2a - 12$', puncte_maxime: 2 },
      { descriere: '$-2a - 12 = 0$', puncte_maxime: 2 },
      { descriere: 'Obținerea răspunsului corect $\\boxed{a = -6}$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-063', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Demonstrarea divizibilității unui polinom dat printr-un determinant',
    statement: 'Fie polinomul\n$$P(X) = \\begin{vmatrix} X & 3 & 0 \\\\ -1 & X & 3 \\\\ 2X & 6 & X-2 \\end{vmatrix}$$\nArătați că $P(X)$ este divizibil cu $X - 2$.',
    solution: '**Pasul 1.** Dezvoltarea determinantului după primul rând:\n$$P(X) = X(X(X-2)-18) - 3(-(X-2)-6X)$$\n\n**Pasul 2.** Obținerea formei dezvoltate a polinomului:\n$$P(X) = X(X^2-2X-18) - 3(-7X+2) = X^3-2X^2-18X+21X-6$$\n$$P(X) = X^3-2X^2+3X-6$$\n\n**Pasul 3.** Factorizarea prin grupare:\n$$P(X) = X^2(X-2)+3(X-2) = (X-2)(X^2+3)$$\n\n**Pasul 4.** Finalizarea demonstrației:\nDeoarece $P(X) = (X-2)(X^2+3)$, rezultă că $P(X)$ este divizibil cu $X-2$. $\\blacksquare$',
    barem: [
      { descriere: 'Calculul determinantului (dezvoltarea după o linie/coloană)', puncte_maxime: 3 },
      { descriere: 'Obținerea formei $P(X) = X^3 - 2X^2 + 3X - 6$', puncte_maxime: 2 },
      { descriere: 'Factorizarea $P(X) = (X-2)(X^2+3)$', puncte_maxime: 2 },
      { descriere: 'Finalizarea demonstrației', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-064', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Determinarea lui m din condiția de divizibilitate și restul la X²+3',
    statement: 'Fie polinomul $P(X) = X^4 + (m+1)X^3 + 2X^2 + 7X + 3$, care este divizibil la binomul $(X + 3)$. Determinați valoarea reală a lui $m$ și restul împărțirii lui $P(X)$ la polinomul $Q(X) = X^2 + 3$.',
    solution: '**Pasul 1.** Utilizarea condiției de divizibilitate $P(-3) = 0$:\n$$81 - 27(m+1) + 18 - 21 + 3 = 0$$\n\n**Pasul 2.** Determinarea valorii parametrului $m$:\n$$54 - 27m = 0 \\Rightarrow m = 2$$\n\n**Pasul 3.** Împărțirea polinomului $P(X)$ la $Q(X) = X^2 + 3$:\n$P(X) = X^4 + 3X^3 + 2X^2 + 7X + 3$. Împărțim la $X^2+3$:\n\n$X^4 \\div X^2 = X^2$; rest: $3X^3-X^2+7X+3$\n\n$3X^3 \\div X^2 = 3X$; rest: $-X^2-2X+3$\n\n$-X^2 \\div X^2 = -1$; rest: $-2X+6$\n\n$$\\boxed{m = 2, \\quad R(X) = -2X + 6}$$',
    barem: [
      { descriere: '$P(-3) = 0$', puncte_maxime: 2 },
      { descriere: 'Obținerea $m = 2$', puncte_maxime: 2 },
      { descriere: 'Împărțirea polinomului $P(X)$ la $Q(X)$ și scrierea răspunsului corect: $$\\boxed{m = 2, \\quad R(X) = -2X + 6}$$', puncte_maxime: 4 }
    ]
  },
  {
    id: 'alg-pol-065', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Demonstrarea că X=2 este rădăcină și determinarea celorlalte rădăcini',
    statement: 'Fie polinomul $P(X) = 4X^3 - 16X^2 + 19X - 6$. Arătați că $X = 2$ este rădăcină a polinomului $P(X)$ și determinați celelalte rădăcini ale polinomului.',
    solution: '**Pasul 1.** Verificăm dacă $X = 2$ este rădăcină a polinomului $P(X)$:\n$$P(2) = 32 - 64 + 38 - 6 = 0$$\n\n**Pasul 2.** Determinăm câtul împărțirii polinomului $P(X)$ la $(X-2)$ folosind schema lui Horner:\n$$\\begin{array}{c|cccc} 2 & 4 & -16 & 19 & -6 \\\\ & & 8 & -16 & 6 \\\\ \\hline & 4 & -8 & 3 & 0 \\end{array}$$\n\n**Pasul 3.** Determinăm celelalte rădăcini ale polinomului:\n$$P(X) = (X-2)(4X^2-8X+3) = (X-2)(2X-1)(2X-3)$$\n\n$$\\boxed{X = \\tfrac{1}{2}, \\quad X = \\tfrac{3}{2}}$$',
    barem: [
      { descriere: 'Obținerea $P(2) = 0$', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului împărțirii polinomului $P(X)$ la $(X-2)$', puncte_maxime: 4 },
      { descriere: 'Determinarea rădăcinilor polinomului obținut și scrierea răspunsului corect: $$\\boxed{X = \\tfrac{1}{2}, \\quad X = \\tfrac{3}{2}}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-066', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Determinarea câtului împărțirii la X−2 din două condiții simultane',
    statement: 'Fie polinomul $P(X) = 2X^3 + aX^2 + bX + 2$, $a, b \\in \\mathbb{R}$. Determinați câtul împărțirii lui $P(X)$ la binomul $X - 2$, dacă se știe că $X = 2$ este rădăcină a polinomului $P(X)$, iar restul împărțirii lui $P(X)$ la $(X + 1)$ este egal cu $3$.',
    solution: '**Pasul 1.** Stabilirea condițiilor pentru rădăcină și rest:\nUtilizăm faptul că $X = 2$ este rădăcină a polinomului $P(X)$ și teorema restului pentru împărțirea la $(X + 1)$:\n$$P(2) = 0 \\quad \\text{și} \\quad P(-1) = 3$$\n\n**Pasul 2.** Obținerea sistemului de ecuații în $a$ și $b$:\nÎnlocuim valorile în expresia polinomului $P(X) = 2X^3 + aX^2 + bX + 2$:\n$$16 + 4a + 2b + 2 = 0 \\quad \\text{și} \\quad -2 + a - b + 2 = 3$$\n$$\\begin{cases} 4a + 2b + 18 = 0 \\\\ a - b = 3 \\end{cases}$$\n\n**Pasul 3.** Rezolvarea sistemului pentru determinarea coeficienților:\nDin a doua ecuație, $a = b + 3$. Înlocuim în prima ecuație:\n$$4(b + 3) + 2b + 18 = 0 \\Rightarrow 6b + 30 = 0 \\Rightarrow b = -5, \\; a = -2$$\nPolinomul este $P(X) = 2X^3 - 2X^2 - 5X + 2$.\n\n**Pasul 4.** Determinarea câtului împărțirii lui $P(X)$ la binomul $X - 2$:\nUtilizăm schema lui Horner pentru $X = 2$:\n$$\\begin{array}{c|cccc} 2 & 2 & -2 & -5 & 2 \\\\ & & 4 & 4 & -2 \\\\ \\hline & 2 & 2 & -1 & 0 \\end{array}$$\n\n$$\\boxed{C(X) = 2X^2 + 2X - 1}$$',
    barem: [
      { descriere: 'Scrierea condițiilor $P(2) = 0$ și $P(-1) = 3$', puncte_maxime: 2 },
      { descriere: 'Obținerea sistemului $\\begin{cases} 4a+2b+18=0 \\\\ a-b=3 \\end{cases}$ (câte 1p pentru fiecare condiție)', puncte_maxime: 2 },
      { descriere: 'Rezolvarea sistemului $\\begin{cases} 4a+2b+18=0 \\\\ a-b=3 \\end{cases}$', puncte_maxime: 2 },
      { descriere: 'Determinarea câtului împărțirii lui $P(X)$ la $X-2$: $$\\boxed{C(X) = 2X^2 + 2X - 1}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-067', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui m din condiția restului egal cu 4 la X+2',
    statement: 'Fie polinomul $P(X) = X^3 - 6X^2 + mX - 6$. Determinați valorile reale a lui $m$ pentru care restul împărțirii polinomului $P(X)$ la $(X + 2)$ este egal cu $4$.',
    solution: '**Pasul 1.** Utilizarea teoremei restului:\n$$P(-2) = 4$$\n\n**Pasul 2.** Înlocuirea în expresia polinomului și obținerea ecuației:\n$$-8 - 24 - 2m - 6 = 4$$\n$$-38 - 2m = 4$$\n\n**Pasul 3.** Rezolvarea ecuației și determinarea valorii lui $m$:\n$$-2m = 42$$\n$$\\boxed{m = -21}$$',
    barem: [
      { descriere: '$P(-2) = 4$', puncte_maxime: 2 },
      { descriere: 'Obținerea $-38 - 2m = 4$', puncte_maxime: 1 },
      { descriere: 'Determinarea valorii lui $m$: $$\\boxed{m = -21}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-068', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a știind că X=−2 este rădăcină',
    statement: 'Determinați valorile reale ale lui $a$, știind că $X = -2$ este rădăcină a polinomului $P(X) = 2X^3 + 4X + a$.',
    solution: '**Pasul 1.** Utilizarea condiției ca $-2$ să fie rădăcină a polinomului:\n$$P(-2) = 0$$\n\n**Pasul 2.** Calcularea valorii $P(-2)$ și obținerea expresiei în $a$:\n$$P(-2) = 2(-8) + 4(-2) + a = -16 - 8 + a = a - 24$$\n\n**Pasul 3.** Determinarea valorii parametrului $a$:\n$$-16 - 8 + a = 0 \\Rightarrow \\boxed{a = 24}$$',
    barem: [
      { descriere: 'P(-2) = 0', puncte_maxime: 2 },
      { descriere: 'P(-2) = a - 24', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 24: $$\\boxed{a = 24}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-069', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui a știind că X=1/2 este rădăcină',
    statement: 'Să se afle valoarea parametrului real $a$ pentru care $X = \\dfrac{1}{2}$ este rădăcină a polinomului $P(X) = 4X^3 - 22X^2 + aX - 14$.',
    solution: '**Pasul 1.** Utilizarea condiției ca $X = \\frac{1}{2}$ să fie rădăcină a polinomului $P(X)$:\n$$P\\left(\\frac{1}{2}\\right) = 0$$\n\n**Pasul 2.** Substituirea valorii în expresia polinomului și simplificarea:\n$$4 \\cdot \\frac{1}{8} - 22 \\cdot \\frac{1}{4} + \\frac{a}{2} - 14 = 0$$\n$$\\frac{1}{2} - \\frac{11}{2} + \\frac{a}{2} - 14 = 0$$\n\n**Pasul 3.** Rezolvarea ecuației pentru determinarea valorii parametrului $a$:\n$$\\frac{a - 10}{2} = 14 \\Rightarrow a - 10 = 28 \\Rightarrow \\boxed{a = 38}$$',
    barem: [
      { descriere: 'P(1/2) = 0', puncte_maxime: 2 },
      { descriere: 'P(1/2) = a/2 - 19 (sau echivalent)', puncte_maxime: 2 },
      { descriere: 'Obținerea a = 38: $$\\boxed{a = 38}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-070', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui m ∈ ℝ știind că X=1 este rădăcină a unui polinom de grad 4',
    statement: 'Fie polinomul $P(X) = 4X^4 + 4mX^3 + (m^2+7)X^2 + 4mX + 4$, unde $m \\in \\mathbb{R}$. Determinați $m \\in \\mathbb{R}$, știind că $X = 1$ este o rădăcină a polinomului $P(X)$.',
    solution: '**Pasul 1.** Utilizarea condiției $P(1) = 0$:\n$$4 + 4m + (m^2+7) + 4m + 4 = 0$$\n\n**Pasul 2.** Obținerea ecuației de gradul al doilea în $m$:\n$$m^2 + 8m + 15 = 0$$\n\n**Pasul 3.** Rezolvarea ecuației și determinarea valorilor lui $m$:\n$$(m+3)(m+5) = 0$$\n\n$$\\boxed{m = -3 \\quad \\text{sau} \\quad m = -5}$$',
    barem: [
      { descriere: '$P(1) = 0$', puncte_maxime: 2 },
      { descriere: '$m^2 + 8m + 15 = 0$', puncte_maxime: 2 },
      { descriere: '$m = -3, m = -5$: $$\\boxed{m = -3 \\quad \\text{sau} \\quad m = -5}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-071', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Restul împărțirii unui polinom de grad 3 la X²−2',
    statement: 'Aflați restul împărțirii $P(X) = 3X^3 - 4X^2 + 5X - 1$ la $Q(X) = X^2 - 2$.',
    solution: '**Pasul 1.** Prima etapă a împărțirii în coloniță:\n$$3X^3 : X^2 = 3X; \\quad 3X(X^2-2) = 3X^3-6X$$\n$$(3X^3-4X^2+5X-1) - (3X^3-6X) = -4X^2+11X-1$$\n\n**Pasul 2.** A doua etapă a împărțirii:\n$$-4X^2 : X^2 = -4; \\quad -4(X^2-2) = -4X^2+8$$\n$$(-4X^2+11X-1) - (-4X^2+8) = 11X-9$$\n\n**Pasul 3.** Scrierea răspunsului corect:\n$$\\boxed{R(X) = 11X - 9}$$',
    barem: [
      { descriere: 'Prima etapă a împărțirii: obținerea câtului parțial 3X și a restului -4X²+11X-1', puncte_maxime: 2 },
      { descriere: 'A doua etapă: obținerea restului final 11X-9', puncte_maxime: 2 },
      { descriere: '$$\\boxed{R(X) = 11X - 9}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-072', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea coeficienților din resturile la X−1 și X+2, apoi restul la X−2',
    statement: 'Împărțind polinomul $P(X) = X^3 + aX^2 + bX + 3$ la binomul $X - 1$ și la binomul $X + 2$, se obțin resturile $5$, respectiv $17$. Aflați restul împărțirii polinomului $P(X)$ la $X - 2$.',
    solution: '**Pasul 1.** Scrierea condițiilor $P(1) = 5$ și $P(-2) = 17$:\n$$1 + a + b + 3 = 5 \\quad \\text{și} \\quad -8 + 4a - 2b + 3 = 17$$\n\n**Pasul 2.** Obținerea sistemului:\n$$\\begin{cases} a+b=1 \\\\ 2a-b=11 \\end{cases}$$\n\n**Pasul 3.** Rezolvarea sistemului:\n$$\\text{Din } (1)+(2): \\; 3a = 12 \\Rightarrow a = 4,\\; b = -3$$\n\n**Pasul 4.** Calcularea restului și scrierea răspunsului corect:\n$P(X) = X^3 + 4X^2 - 3X + 3$\n$$P(2) = 8 + 16 - 6 + 3 = \\boxed{21}$$',
    barem: [
      { descriere: 'Scrierea condițiilor $P(1) = 5$ și $P(-2) = 17$', puncte_maxime: 2 },
      { descriere: 'Obținerea sistemului $\\begin{cases} a+b=1 \\\\ 2a-b=11 \\end{cases}$', puncte_maxime: 2 },
      { descriere: 'Determinarea valorilor $a = 4$ și $b = -3$', puncte_maxime: 2 },
      { descriere: 'Calcularea $P(2) = 21$ și scrierea răspunsului corect: $$\\boxed{21}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-073', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Restul la X−2 cunoscând că X=−1 este rădăcină',
    statement: 'Aflați restul împărțirii polinomului $P(X) = 3X^3 + aX^2 - 2aX + 7$ la binomul $X - 2$, știind că $X = -1$ este rădăcină a acestui polinom.',
    solution: '**Pasul 1.** Utilizarea condiției că $X = -1$ este rădăcină a polinomului:\nDeoarece $X = -1$ este rădăcină, avem $P(-1) = 0$:\n$$-3 + a + 2a + 7 = 0$$\n\n**Pasul 2.** Determinarea valorii parametrului $a$:\n$$3a + 4 = 0 \\Rightarrow a = -\\dfrac{4}{3}$$\n\n**Pasul 3.** Calcularea restului împărțirii la binomul $X - 2$:\nRestul este egal cu $P(2)$:\n$$P(2) = 3(8) + a(4) - 2a(2) + 7 = 24 + 4a - 4a + 7 = 31$$\n(Termenii cu $a$ se anulează!)\n\n$$\\boxed{\\text{Restul} = 31}$$',
    barem: [
      { descriere: 'P(-1) = 0', puncte_maxime: 2 },
      { descriere: 'Obținerea a = -4/3', puncte_maxime: 1 },
      { descriere: 'Calcularea restului P(2) = 31: $$\\boxed{\\text{Restul} = 31}$$', puncte_maxime: 2 }
    ]
  },
  {
    id: 'alg-pol-074', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    puncteEstimat: true,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui a și b din resturile la X+2 și X+3',
    statement: 'Împărțind polinomul $P(X) = X^3 + aX^2 + bX + 3$ la binomul $X + 2$, se obține restul $1$, iar la binomul $X + 3$, se obține restul $-3$. Determinați $a, b \\in \\mathbb{R}$.',
    solution: '**Pasul 1.** Identificarea valorilor polinomului conform teoremei restului:\n$$P(-2) = 1 \\text{ și } P(-3) = -3$$\n\n**Pasul 2.** Obținerea sistemului de ecuații în $a$ și $b$:\n$$-8 + 4a - 2b + 3 = 1 \\Rightarrow 2a - b = 3 \\quad (1)$$\n$$-27 + 9a - 3b + 3 = -3 \\Rightarrow 3a - b = 7 \\quad (2)$$\n$$\\begin{cases} 2a - b = 3 \\\\ 3a - b = 7 \\end{cases}$$\n\n**Pasul 3.** Determinarea valorilor $a$ și $b$:\nDin $(2)-(1)$: $a = 4$, înlocuim în $(1)$: $b = 5$.\nVerificare: $P(-2) = -8+16-10+3 = 1$ ✓, $P(-3) = -27+36-15+3 = -3$ ✓\n\n$$\\boxed{a = 4, \\quad b = 5}$$',
    barem: [
      { descriere: '$P(-2) = 1$ și $P(-3) = -3$', puncte_maxime: 2 },
      { descriere: 'Obținerea sistemului $\\begin{cases} 2a - b = 3 \\\\ 3a - b = 7 \\end{cases}$', puncte_maxime: 2 },
      { descriere: 'Obținerea valorilor $a = 4$ și $b = 5$: $$\\boxed{a = 4, \\quad b = 5}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-075', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 5,
    baremEstimat: true,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui m din condiția de divizibilitate cu X+2',
    statement: 'Să se afle valorile parametrului real $m$ pentru care polinomul $P(X) = 2X^5 + 5X^2 - m$ se divide cu binomul $X + 2$.',
    solution: '**Pasul 1.** Utilizarea condiției de divizibilitate:\nDacă $P(X)$ este divizibil cu $(X+2)$, atunci restul împărțirii este zero:\n$$P(-2) = 0$$\n\n**Pasul 2.** Calcularea valorii $P(-2)$ și obținerea ecuației:\n$$2(-32) + 5(4) - m = 0$$\n$$-64 + 20 - m = 0$$\n\n**Pasul 3.** Determinarea valorii parametrului $m$:\n$$-44 = m$$\n$$\\boxed{m = -44}$$',
    barem: [
      { descriere: 'P(-2) = 0', puncte_maxime: 2 },
      { descriere: '-44 - m = 0', puncte_maxime: 2 },
      { descriere: '$$\\boxed{m = -44}$$', puncte_maxime: 1 }
    ]
  },
  {
    id: 'alg-pol-076', categoryId: 'algebra', subcategoryId: 'polinoame',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinarea lui a și b din condiția de rădăcină dublă X=2',
    statement: 'Determinați valorile reale ale lui $a$ și $b$, pentru care $X = 2$ este rădăcină dublă a polinomului\n$$P(X) = X^4 - 2X^3 + aX + b$$',
    solution: '**Pasul 1.** Utilizarea condiției $P(2) = 0$:\n$X=2$ este rădăcină a lui $P(X) \\Rightarrow P(2) = 0$:\n$$16 - 16 + 2a + b = 0 \\Rightarrow 2a + b = 0 \\Rightarrow b = -2a$$\n\n**Pasul 2.** Determinarea câtului împărțirii lui $P(X)$ la $(X-2)$:\nÎmpărțim $P(X)$ la $(X-2)$ (schema Horner, cu $b=-2a$):\n$$\\begin{array}{c|ccccc} 2 & 1 & -2 & 0 & a & -2a \\\\ & & 2 & 0 & 0 & 2a \\\\ \\hline & 1 & 0 & 0 & a & 0 \\end{array}$$\n$$P(X) = (X-2)(X^3+a)$$\n\n**Pasul 3.** Condiția ca $X=2$ să fie rădăcină a câtului $Q(X)$:\nPentru ca $X=2$ să fie rădăcină dublă a lui $P(X)$, $X=2$ trebuie să fie rădăcină și a câtului $Q(X) = X^3+a$:\n$$Q(2) = 0 \\Rightarrow 8 + a = 0$$\n\n**Pasul 4.** Calcularea valorilor finale $a$ și $b$:\n$$8 + a = 0 \\Rightarrow a = -8$$\nDin $b = -2a$: $b = 16$.\n$$\\boxed{a = -8, \\quad b = 16}$$\n\n**Metodă alternativă (prin derivată):**\n$X=2$ rădăcină dublă $\\Rightarrow P(2)=0$ și $P\'(2)=0$.\n$$P\'(X) = 4X^3 - 6X^2 + a \\Rightarrow P\'(2) = 32 - 24 + a = 0 \\Rightarrow a = -8$$\nDin $P(2)=0$: $b = -2a = 16$ (același rezultat).',
    barem: [
      { descriere: '$P(2) = 0 \\Rightarrow b = -2a$', puncte_maxime: 2 },
      { descriere: '$P(X) = (X-2)(X^3+a)$', puncte_maxime: 2 },
      { descriere: 'Condiția că $X = 2$ este rădăcină simplă a polinomului $Q(X) = X^3+a$', puncte_maxime: 2 },
      { descriere: 'Obținerea $a = -8,\\ b = 16$: $$\\boxed{a = -8, \\quad b = 16}$$', puncte_maxime: 2 }
    ]
  },

  /* ============================================================
     ALGEBRĂ — Numere complexe
     ============================================================ */
  {
    id: 'alg-cx-001', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$z^2 - (3+2i)z + 6i = 0$$',
    solution: '$\\Delta = (3+2i)^2-4\\cdot 6i = (9+12i-4)-24i = 5-12i$\nCalculăm $\\sqrt{5-12i}$: fie $\\sqrt{5-12i} = p+qi$, $p,q \\in \\mathbb{R}$.\n$p^2-q^2 = 5$ și $2pq = -12 \\Rightarrow q = -6/p$\n$p^2-36/p^2 = 5 \\Rightarrow p^4-5p^2-36 = 0 \\Rightarrow (p^2-9)(p^2+4) = 0$\n$p^2 = 9 \\Rightarrow p = \\pm 3$, $q = \\mp 2$\nDeci $\\sqrt{\\Delta} = 3-2i$.\n$$z_{1,2} = \\frac{(3+2i)\\pm(3-2i)}{2}$$\n$$z_1 = \\frac{6}{2} = 3,\\qquad z_2 = \\frac{4i}{2} = 2i$$\n$$\\boxed{z_1 = 3,\\quad z_2 = 2i}$$'
  },
  {
    id: 'alg-cx-002', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produsul părților reală și imaginară',
    statement: 'Determinați produsul dintre partea reală și partea imaginară a numărului complex\n$$z = 3 + \\frac{2+3i}{3-2i}$$\nunde $i^2 = -1$.',
    solution: 'Amplificăm fracția cu conjugatul numitorului:\n$$\\frac{2+3i}{3-2i} = \\frac{(2+3i)(3+2i)}{9+4} = \\frac{6+4i+9i+6i^2}{13} = \\frac{13i}{13} = i$$\nDeci $z = 3+i$, adică $\\text{Re}(z) = 3$, $\\text{Im}(z) = 1$.\n$$\\boxed{\\text{Re}(z) \\cdot \\text{Im}(z) = 3 \\cdot 1 = 3}$$'
  },
  {
    id: 'alg-cx-003', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul unui număr complex dat printr-un determinant',
    statement: 'Determinați conjugatul numărului complex\n$$z = \\begin{vmatrix} -3-2i & 5 \\\\ -2i & 3+i \\end{vmatrix}$$\nunde $i^2 = -1$.',
    solution: 'Calculăm determinantul:\n$$z = (-3-2i)(3+i) - 5 \\cdot (-2i)$$\n$$= -9-3i-6i-2i^2+10i = -9-9i+2+10i = -7+i$$\nConjugatul lui $z = -7+i$ este:\n$$\\boxed{\\bar{z} = -7-i}$$'
  },
  {
    id: 'alg-cx-004', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Condiție ca expresia să fie număr real nenul',
    statement: 'Fie expresia $E(z) = mz^2 + (m-1)z + 4$, unde $m \\in \\mathbb{R}$. Determinați valoarea reală a lui $m$, pentru care $E(-1+2i)$ este un număr real nenul.',
    solution: 'Calculăm $(-1+2i)^2 = 1-4i+4i^2 = -3-4i$.\n$$E(-1+2i) = m(-3-4i)+(m-1)(-1+2i)+4 = (-4m+5)+(-2m-2)i$$\nPentru $E(-1+2i)$ real: $-2m-2 = 0 \\Rightarrow m = -1$.\nVerificăm că e nenul: $E(-1+2i) = 9 \\neq 0$ ✓\n$$\\boxed{m = -1}$$'
  },
  {
    id: 'alg-cx-005', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară în ℂ',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$(4+3i)z = 2-i$$',
    solution: '$$z = \\frac{2-i}{4+3i} = \\frac{(2-i)(4-3i)}{16+9} = \\frac{8-6i-4i+3i^2}{25} = \\frac{5-10i}{25}$$\n$$\\boxed{z = \\frac{1}{5} - \\frac{2}{5}i}$$'
  },
  {
    id: 'alg-cx-006', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex dat ca produs',
    statement: 'Determinați modulul numărului complex\n$$z = -\\frac{(1-5i)(3+2i)}{13}$$',
    solution: '$(1-5i)(3+2i) = 3+2i-15i-10i^2 = 13-13i$\n$$z = -\\frac{13-13i}{13} = -1+i$$\n$$\\boxed{|z| = \\sqrt{(-1)^2+1^2} = \\sqrt{2}}$$'
  },
  {
    id: 'alg-cx-007', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din condiție cu determinant',
    statement: 'Determinați numerele complexe $z = a+bi$, $a, b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$\\begin{vmatrix} 2-i & 1 \\\\ \\bar{z} & z+i \\end{vmatrix} = 1$$',
    solution: 'Condiția este $(2-i)(z+i) - \\bar{z} = 1$.\nCu $z = a+bi$, $\\bar{z} = a-bi$:\n$(2-i)(a+(b+1)i) - (a-bi) = 1$\n$(a+b+1)+(3b+2-a)i = 1$\n\nRe: $a+b = 0 \\Rightarrow a = -b$\nIm: $3b+2+b = 0 \\Rightarrow b = -\\dfrac{1}{2}$, $a = \\dfrac{1}{2}$\n$$\\boxed{z = \\frac{1}{2} - \\frac{i}{2}}$$'
  },
  {
    id: 'alg-cx-008', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din ecuație cu conjugat și fracție',
    statement: 'Determinați numărul complex $z = a+bi$, $a, b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$\\frac{3\\bar{z}-2i}{2z+3} = i$$\nunde $\\bar{z}$ este conjugatul lui $z$.',
    solution: '$3\\bar{z}-2i = i(2z+3)$\n$3(a-bi)-2i = -2b+(2a+3)i$\n$3a-(3b+2)i = -2b+(2a+3)i$\n\nRe: $3a = -2b$, Im: $-(3b+2) = 2a+3$\nDin prima: $b = -\\dfrac{3a}{2}$. Înlocuind: $-\\dfrac{5a}{2} = -5 \\Rightarrow a = 2$, $b = -3$\n$$\\boxed{z = 2-3i}$$'
  },
  {
    id: 'alg-cx-009', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex cu puteri ale lui i',
    statement: 'Determinați modulul numărului complex\n$$z = \\frac{10}{1+3i} + 3i^{10}$$',
    solution: '$i^{10} = (i^4)^2 \\cdot i^2 = -1$, deci $3i^{10} = -3$.\n$$\\frac{10}{1+3i} = \\frac{10(1-3i)}{10} = 1-3i$$\n$z = (1-3i)+(-3) = -2-3i$\n$$\\boxed{|z| = \\sqrt{4+9} = \\sqrt{13}}$$'
  },
  {
    id: 'alg-cx-010', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Numere complexe cu condiție de modul și ecuație liniară',
    statement: 'Determinați numerele complexe $z$ care verifică condițiile:\n$$|z| = \\sqrt{10} \\quad \\text{și} \\quad (3-i)z+(3+i)\\bar{z} = 20$$',
    solution: 'Fie $z = a+bi$. $(3-i)(a+bi)+(3+i)(a-bi) = (6a+2b)+0 \\cdot i = 20$\n$\\Rightarrow 3a+b = 10 \\Rightarrow b = 10-3a$\nDin $|z|^2 = 10$: $a^2+(10-3a)^2 = 10$\n$10a^2-60a+90 = 0 \\Rightarrow (a-3)^2 = 0 \\Rightarrow a = 3$, $b = 1$\n$$\\boxed{z = 3+i}$$'
  },
  {
    id: 'alg-cx-011', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din ecuație cu conjugat',
    statement: 'Determinați numărul complex $z = a+bi$, $a, b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$\\frac{\\bar{z}-i}{z+1-i} = 1+2i$$\nunde $\\bar{z}$ este conjugatul lui $z$.',
    solution: '$\\bar{z}-i = (1+2i)(z+1-i)$\nCu $z = a+bi$, $\\bar{z} = a-bi$:\n$a-(b+1)i = (a-2b+3)+(2a+b+1)i$\n\nRe: $a = a-2b+3 \\Rightarrow b = \\dfrac{3}{2}$\nIm: $-(b+1) = 2a+b+1 \\Rightarrow a = -b-1 = -\\dfrac{5}{2}$\n$$\\boxed{z = -\\frac{5}{2}+\\frac{3}{2}i}$$'
  },
  {
    id: 'alg-cx-012', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul unui determinant cu puteri ale lui i',
    statement: 'Determinați conjugatul numărului complex\n$$z = \\begin{vmatrix} i^{101} & 1+i \\\\ 2-i & i^{50} \\end{vmatrix}$$',
    solution: '$i^{101} = i^{4 \\cdot 25+1} = i$, $i^{50} = i^{4 \\cdot 12+2} = i^2 = -1$\n$$z = i \\cdot (-1)-(1+i)(2-i) = -i-(2-i+2i-i^2) = -i-(3+i) = -3-2i$$\n$$\\boxed{\\bar{z} = -3+2i}$$'
  },
  {
    id: 'alg-cx-013', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$z^2-(5-i)z+8-i = 0$$',
    solution: '$\\Delta = (5-i)^2-4(8-i) = (24-10i-1)-(32-4i) = -8-6i$\nCalculăm $\\sqrt{-8-6i}$: fie $\\sqrt{-8-6i} = p+qi$, $p,q \\in \\mathbb{R}$.\n$p^2-q^2 = -8$ și $2pq = -6 \\Rightarrow q = -3/p$\n$p^2 - 9/p^2 = -8 \\Rightarrow p^4+8p^2-9 = 0 \\Rightarrow (p^2+9)(p^2-1) = 0$\n$p^2 = 1 \\Rightarrow p = \\pm 1$, $q = \\mp 3$, deci $\\sqrt{\\Delta} = 1-3i$.\n$$z_{1,2} = \\frac{(5-i)\\pm(1-3i)}{2}$$\n$$z_1 = \\frac{6-4i}{2} = 3-2i, \\qquad z_2 = \\frac{4+2i}{2} = 2+i$$\n$$\\boxed{z_1 = 3-2i, \\quad z_2 = 2+i}$$'
  },
  {
    id: 'alg-cx-014', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produsul părților reală și imaginară',
    statement: 'Determinați produsul dintre partea reală și partea imaginară a numărului complex\n$$z = \\frac{50}{1-7i}+3$$',
    solution: '$$\\frac{50}{1-7i} = \\frac{50(1+7i)}{1+49} = 1+7i$$\n$z = 1+7i+3 = 4+7i$, deci $\\text{Re}(z) = 4$, $\\text{Im}(z) = 7$.\n$$\\boxed{\\text{Re}(z) \\cdot \\text{Im}(z) = 28}$$'
  },
  {
    id: 'alg-cx-015', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară în ℂ',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$(2+i)z = 5+5i$$',
    solution: '$$z = \\frac{5+5i}{2+i} = \\frac{(5+5i)(2-i)}{5} = \\frac{10-5i+10i-5i^2}{5} = \\frac{15+5i}{5}$$\n$$\\boxed{z = 3+i}$$'
  },
  {
    id: 'alg-cx-016', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație în ℂ cu determinant de ordinul 3',
    statement: 'Fie\n$$D(z) = \\begin{vmatrix} z-1 & 2 & 0 \\\\ -2 & z-1 & 0 \\\\ 5 & 7 & z-i \\end{vmatrix}$$\nunde $i^2 = -1$. Rezolvați în $\\mathbb{C}$ ecuația $D(z) = 0$.',
    solution: 'Dezvoltăm după coloana a 3-a:\n$$D(z) = (z-i)\\begin{vmatrix} z-1 & 2 \\\\ -2 & z-1 \\end{vmatrix} = (z-i)\\left[(z-1)^2+4\\right] = (z-i)(z^2-2z+5)$$\nRădăcinile: $z_1 = i$\n$z^2-2z+5 = 0 \\Rightarrow z = \\dfrac{2 \\pm \\sqrt{-16}}{2} = 1\\pm 2i$\n$$\\boxed{z_1 = i, \\quad z_2 = 1+2i, \\quad z_3 = 1-2i}$$'
  },
  {
    id: 'alg-cx-017', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex dat printr-un determinant',
    statement: 'Determinați modulul numărului complex\n$$z = \\begin{vmatrix} \\dfrac{1}{i} & 2 \\\\ 1 & \\dfrac{2}{1+i} \\end{vmatrix}$$',
    solution: '$\\dfrac{1}{i} = \\dfrac{i}{i^2} = -i$, $\\dfrac{2}{1+i} = \\dfrac{2(1-i)}{2} = 1-i$\n$$z = (-i)(1-i) - 2 = -i+i^2-2 = -1-i-2 = -3-i$$\n$$\\boxed{|z| = \\sqrt{9+1} = \\sqrt{10}}$$'
  },
  {
    id: 'alg-cx-018', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Forma trigonometrică a unui produs de numere complexe',
    statement: 'Scrieți sub formă trigonometrică numărul complex\n$$z = (-1+i\\sqrt{3})(\\sqrt{3}+i)$$',
    solution: '$z = -\\sqrt{3}-i+3i+i^2\\sqrt{3} = -2\\sqrt{3}+2i$\n$|z| = \\sqrt{12+4} = 4$\nCadranul II: $\\cos\\theta = -\\dfrac{\\sqrt{3}}{2}$, $\\sin\\theta = \\dfrac{1}{2} \\Rightarrow \\theta = \\dfrac{5\\pi}{6}$\n$$\\boxed{z = 4\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)}$$'
  },
  {
    id: 'alg-cx-019', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Condiție ca un număr complex să fie real',
    statement: 'Fie $a \\in \\mathbb{R}$ și\n$$z = \\frac{a+2i}{2+ai}$$\nDeterminați $a$, pentru care $z \\in \\mathbb{R}$.',
    solution: '$$z = \\frac{(a+2i)(2-ai)}{4+a^2} = \\frac{4a+(4-a^2)i}{4+a^2}$$\nPentru $z \\in \\mathbb{R}$: $\\text{Im}(z) = 0 \\Rightarrow 4-a^2 = 0 \\Rightarrow a^2 = 4$\n$$\\boxed{a = \\pm 2}$$'
  },
  {
    id: 'alg-cx-020', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din ecuație cu conjugat',
    statement: 'Determinați numărul complex $z = a+bi$, $a, b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$(1+i)z+(2-i)\\bar{z} = 8+3i$$\nunde $\\bar{z}$ este conjugatul lui $z$.',
    solution: '$(1+i)(a+bi)+(2-i)(a-bi) = 8+3i$\n$(3a-2b)+(-b)i = 8+3i$\n\nRe: $3a-2b = 8$, Im: $-b = 3 \\Rightarrow b = -3$\n$3a+6 = 8 \\Rightarrow a = \\dfrac{2}{3}$\n$$\\boxed{z = \\frac{2}{3}-3i}$$'
  },
  {
    id: 'alg-cx-021', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Rezolvare ecuație cu conjugat în ℂ',
    statement: 'Să se rezolve în $\\mathbb{C}$ ecuația\n$$2z+3\\bar{z} = 15-2i$$',
    solution: 'Fie $z = a+bi$, $\\bar{z} = a-bi$.\n$2(a+bi)+3(a-bi) = 15-2i$\n$5a+(-b)i = 15-2i$\n\nRe: $a = 3$, Im: $b = 2$\n$$\\boxed{z = 3+2i}$$'
  },
  {
    id: 'alg-cx-022', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$(1-i)z^2-4z+2+2i = 0$$',
    solution: '$\\Delta = 16-4(1-i)(2+2i)$\n$(1-i)(2+2i) = 2+2i-2i-2i^2 = 4$\n$\\Delta = 16-16 = 0$, rădăcină dublă:\n$$z = \\frac{4}{2(1-i)} = \\frac{2(1+i)}{2} = 1+i$$\n$$\\boxed{z = 1+i \\text{ (rădăcină dublă)}}$$'
  },
  {
    id: 'alg-cx-023', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul lui z din ecuație liniară',
    statement: 'Determinați conjugatul lui $z$, pentru care\n$$(1-3i)z = 10i$$',
    solution: '$$z = \\frac{10i}{1-3i} = \\frac{10i(1+3i)}{10} = i+3i^2 = -3+i$$\n$$\\boxed{\\bar{z} = -3-i}$$'
  },
  {
    id: 'alg-cx-024', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din condiție cu determinant',
    statement: 'Determinați numerele complexe $z = a+bi$, $a, b \\in \\mathbb{R}$, pentru care\n$$\\begin{vmatrix} 3z & \\bar{z}-2 \\\\ i+1 & i-1 \\end{vmatrix} = -4i$$',
    solution: '$(3z)(i-1)-(\\bar{z}-2)(i+1) = -4i$\n$(-3a-3b+(3a-3b)i) - (a-2+b+((a-2)-b)i) = -4i$\n\nRe: $-4a-4b+2 = 0 \\Rightarrow a+b = \\dfrac{1}{2}$\nIm: $2a-2b+2 = -4 \\Rightarrow a-b = -3$\n$a = -\\dfrac{5}{4}$, $b = \\dfrac{7}{4}$\n$$\\boxed{z = -\\frac{5}{4}+\\frac{7}{4}i}$$'
  },
  {
    id: 'alg-cx-025', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu determinant 2×2 în ℂ',
    statement: 'Fie\n$$D(z) = \\begin{vmatrix} (1+i)z & i \\\\ z+1 & z-i \\end{vmatrix}$$\nRezolvați în $\\mathbb{C}$ ecuația $D(z) = -i$.',
    solution: '$(1+i)z(z-i)-i(z+1) = -i$\n$(1+i)z^2-i(1+i)z-iz = 0$\n$(1+i)z^2+(1-2i)z = 0$\n$z[(1+i)z+(1-2i)] = 0$\n$z_1 = 0$, sau $z_2 = \\dfrac{(-1+2i)(1-i)}{2} = \\dfrac{1+3i}{2}$\n$$\\boxed{z_1 = 0, \\quad z_2 = \\frac{1+3i}{2}}$$'
  },
  {
    id: 'alg-cx-026', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinantul unei matrice cu puteri ale lui i',
    statement: 'Calculați determinantul matricei\n$$A = \\begin{pmatrix} i^5 & 2 & 1 \\\\ 0 & i^{10} & -i \\\\ 1+i & 1-i & 0 \\end{pmatrix}$$\nunde $i^2 = -1$.',
    solution: '$i^5 = i$, $i^{10} = -1$. Matricea devine $\\begin{pmatrix} i & 2 & 1 \\\\ 0 & -1 & -i \\\\ 1+i & 1-i & 0 \\end{pmatrix}$.\nDezvoltăm după prima coloană:\n$\\det A = i\\begin{vmatrix}-1&-i\\\\1-i&0\\end{vmatrix}+(1+i)\\begin{vmatrix}2&1\\\\-1&-i\\end{vmatrix}$\n$= i(0+i(1-i))+(1+i)(-2i+1)$\n$= i(i+1)+(1+i)(1-2i)$\n$= (i^2+i)+(1-2i+i-2i^2)$\n$= (-1+i)+(3-i) = 2$\n$$\\boxed{\\det A = 2}$$'
  },
  {
    id: 'alg-cx-027', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Condiție ca expresia să fie număr real',
    statement: 'Fie expresia\n$$E(z) = az^2-(a+1)z+8i$$\nDeterminați $a \\in \\mathbb{R}$, astfel încât $E(1-i)$ să fie număr real.',
    solution: '$(1-i)^2 = -2i$\n$E(1-i) = a(-2i)-(a+1)(1-i)+8i$\n$= -(a+1)+(-2a+(a+1)+8)i$\n$= -(a+1)+(-a+9)i$\nPentru $E(1-i)$ real: $-a+9 = 0 \\Rightarrow a = 9$\n$$\\boxed{a = 9}$$'
  },
  {
    id: 'alg-cx-028', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex dat printr-un determinant',
    statement: 'Calculați modulul numărului complex\n$$z = \\begin{vmatrix} 3+2i & 2i^3 \\\\ 1 & 1+i \\end{vmatrix}$$\nunde $i^2 = -1$.',
    solution: '$i^3 = -i$, deci $2i^3 = -2i$.\n$$z = (3+2i)(1+i)-(-2i)\\cdot 1 = 3+3i+2i+2i^2+2i = 3+7i-2 = 1+7i$$\n$$\\boxed{|z| = \\sqrt{1^2+7^2} = \\sqrt{50} = 5\\sqrt{2}}$$'
  },
  {
    id: 'alg-cx-029', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui cât de numere complexe',
    statement: 'Determinați modulul numărului complex\n$$z = \\frac{3+2i}{2-3i}$$\nunde $i^2 = -1$.',
    solution: 'Proprietate: $|z| = \\dfrac{|3+2i|}{|2-3i|}$\n$$|3+2i| = \\sqrt{9+4} = \\sqrt{13}, \\qquad |2-3i| = \\sqrt{4+9} = \\sqrt{13}$$\n$$\\boxed{|z| = \\frac{\\sqrt{13}}{\\sqrt{13}} = 1}$$'
  },
  {
    id: 'alg-cx-030', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din ecuație cu conjugat și fracție',
    statement: 'Determinați numărul complex $z = a+bi$, $i^2 = -1$, pentru care\n$$\\frac{-6+6z}{1-i+\\bar{z}} = 4-i$$\nunde $\\bar{z}$ este conjugatul numărului complex.',
    solution: '$-6+6z = (4-i)(1-i+\\bar{z})$\n$-6+6(a+bi) = (4-i)((1+a)-(b+1)i)$\nDezvoltăm RHS: $(3+4a-b)+(-5-a-4b)i$\n\nRe: $-6+6a = 3+4a-b \\Rightarrow 2a+b = 9$\nIm: $6b = -5-a-4b \\Rightarrow a+10b = -5$\n\nDin sistem: $a = 5$, $b = -1$\n$$\\boxed{z = 5-i}$$'
  },
  {
    id: 'alg-cx-031', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 în ℂ',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$2z^2+2z+1 = 0$$',
    solution: '$\\Delta = 4-8 = -4$\n$$z_{1,2} = \\frac{-2 \\pm \\sqrt{-4}}{4} = \\frac{-2 \\pm 2i}{4}$$\n$$\\boxed{z_1 = -\\frac{1}{2}+\\frac{i}{2}, \\quad z_2 = -\\frac{1}{2}-\\frac{i}{2}}$$'
  },
  {
    id: 'alg-cx-032', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Raportul Im/Re al unui număr complex',
    statement: 'Fie numărul complex\n$$z = (1-3i)(3-4i)+6+2i^3$$\nunde $i^2 = -1$. Calculați $\\dfrac{\\text{Im}\\,z}{\\text{Re}\\,z}$.',
    solution: '$i^3 = -i$, deci $2i^3 = -2i$.\n$(1-3i)(3-4i) = 3-4i-9i+12i^2 = -9-13i$\n$z = -9-13i+6-2i = -3-15i$\n$$\\boxed{\\frac{\\text{Im}\\,z}{\\text{Re}\\,z} = \\frac{-15}{-3} = 5}$$'
  },
  {
    id: 'alg-cx-033', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din ecuație cu conjugat',
    statement: 'Determinați numărul complex $z = a+bi$, $i^2 = -1$, pentru care\n$$\\frac{2\\bar{z}}{3+z} = -i$$\nunde $\\bar{z}$ este conjugatul numărului complex.',
    solution: '$2\\bar{z} = -i(3+z)$\n$2(a-bi) = -3i-(ai+bi^2) = b+(-3-a)i$\n\nRe: $2a = b$, Im: $-2b = -3-a$\nDin prima: $b=2a$. Înlocuind: $-4a = -3-a \\Rightarrow a = 1$, $b = 2$\n$$\\boxed{z = 1+2i}$$'
  },
  {
    id: 'alg-cx-034', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinantul unei matrice cu puteri ale lui i',
    statement: 'Calculați determinantul matricei\n$$A = \\begin{pmatrix} i^3 & 2-4i \\\\ 1-3i & 4-i \\end{pmatrix}$$\nunde $i^2 = -1$.',
    solution: '$i^3 = -i$\n$\\det A = (-i)(4-i)-(2-4i)(1-3i)$\n$= -4i+i^2-(2-6i-4i+12i^2)$\n$= (-1-4i)-(-10-10i)$\n$= 9+6i$\n$$\\boxed{\\det A = 9+6i}$$'
  },
  {
    id: 'alg-cx-035', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Demonstrarea că un determinant este număr pur imaginar',
    statement: 'Arătați că determinantul matricei\n$$A = \\begin{pmatrix} 1-2i & i^4 \\\\ 5+6i^3 & 1+2i \\end{pmatrix}$$\nunde $i^2 = -1$, este un număr pur imaginar.',
    solution: '$i^4 = 1$, $i^3 = -i$, deci $6i^3 = -6i$ și $5+6i^3 = 5-6i$.\n$\\det A = (1-2i)(1+2i) - 1 \\cdot (5-6i)$\n$= (1+4) - (5-6i)$\n$= 5-5+6i$\n$$\\boxed{\\det A = 6i}$$\nDeoarece $6i$ are partea reală egală cu $0$, este număr pur imaginar.'
  },
  {
    id: 'alg-cx-036', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul unui număr complex dat ca fracție',
    statement: 'Determinați conjugatul numărului complex\n$$z = \\frac{2-9i}{4-i}$$\nunde $i^2 = -1$.',
    solution: '$$z = \\frac{(2-9i)(4+i)}{(4-i)(4+i)} = \\frac{8+2i-36i-9i^2}{17} = \\frac{17-34i}{17} = 1-2i$$\n$$\\boxed{\\bar{z} = 1+2i}$$'
  },
  {
    id: 'alg-cx-037', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$(1+i)z^2-(2-i)z+1-2i = 0$$',
    solution: '$\\Delta = (2-i)^2-4(1+i)(1-2i)$\n$(1+i)(1-2i) = 1-2i+i-2i^2 = 3-i$\n$\\Delta = (3-4i)-4(3-i) = 3-4i-12+4i = -9$\n$\\sqrt{\\Delta} = 3i$\n$z_1 = \\dfrac{(2-i)+3i}{2(1+i)} = \\dfrac{2+2i}{2+2i} = 1$\n$z_2 = \\dfrac{(2-i)-3i}{2(1+i)} = \\dfrac{(2-4i)(1-i)}{4} = \\dfrac{-2-6i}{4} = -\\dfrac{1}{2}-\\dfrac{3}{2}i$\n$$\\boxed{z_1 = 1, \\quad z_2 = -\\frac{1}{2}-\\frac{3}{2}i}$$'
  },
  {
    id: 'alg-cx-038', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din ecuație cu conjugat și fracție',
    statement: 'Determinați numărul complex $z = a+bi$, $i^2 = -1$, pentru care\n$$\\frac{5\\bar{z}}{-2+z} = 5+i$$\nunde $\\bar{z}$ este conjugatul numărului complex.',
    solution: '$5\\bar{z} = (5+i)(z-2)$\nCu $z=a+bi$, $\\bar{z}=a-bi$:\n$b+(-10b-a)i = -10-2i$\n\nRe: $b = -10$, Im: $-10(-10)-a = -2 \\Rightarrow a = 102$\n$$\\boxed{z = 102-10i}$$'
  },
  {
    id: 'alg-cx-039', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex dat printr-un determinant',
    statement: 'Fie numărul complex\n$$z = \\begin{vmatrix} 2+2i & 6 \\\\ 1 & 5-i \\end{vmatrix}$$\nunde $i^2 = -1$. Calculați modulul lui $z$.',
    solution: '$z = (2+2i)(5-i)-6 = 10-2i+10i-2i^2-6 = 10+8i+2-6 = 6+8i$\n$$\\boxed{|z| = \\sqrt{36+64} = \\sqrt{100} = 10}$$'
  },
  {
    id: 'alg-cx-040', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Diferența Re−Im pentru un număr complex',
    statement: 'Fie numărul complex\n$$z = (3-5i)(1+42i)-6+7i^{13}$$\nunde $i^2 = -1$. Calculați diferența dintre partea reală și partea imaginară.',
    solution: '$i^{13} = i^{4 \\cdot 3+1} = i$, deci $7i^{13} = 7i$.\n$(3-5i)(1+42i) = 3+126i-5i-210i^2 = 213+121i$\n$z = 213+121i-6+7i = 207+128i$\n$$\\boxed{\\text{Re}(z)-\\text{Im}(z) = 207-128 = 79}$$'
  },
  {
    id: 'alg-cx-041', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Raportul Re/Im pentru un determinant de ordinul 3',
    statement: 'Fie numărul complex\n$$z = \\begin{vmatrix} 1 & 2-i & 0 \\\\ 1+i & 1 & 2 \\\\ 3 & 1-i & -1 \\end{vmatrix}$$\nunde $i^2 = -1$. Aflați $\\dfrac{\\text{Re}\\,z}{\\text{Im}\\,z}$.',
    solution: 'Dezvoltăm după coloana a 3-a:\n$C_{23} = -|1, 2-i; 3, 1-i| = -(1-i-3(2-i)) = -(-5+2i) = 5-2i$\n$C_{33} = |1, 2-i; 1+i, 1| = 1-(2-i)(1+i) = 1-(3+i) = -2-i$\n$z = 2(5-2i)+(-1)(-2-i) = 10-4i+2+i = 12-3i$\n$$\\boxed{\\frac{\\text{Re}\\,z}{\\text{Im}\\,z} = \\frac{12}{-3} = -4}$$'
  },
  {
    id: 'alg-cx-042', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din ecuație cu conjugat',
    statement: 'Determinați numărul complex $z = a+bi$, $i^2 = -1$, pentru care\n$$\\frac{\\bar{z}}{2+z} = 1+2i$$\nunde $\\bar{z}$ este conjugatul numărului complex.',
    solution: '$\\bar{z} = (1+2i)(2+z)$\n$a-bi = (1+2i)(2+a+bi)$\n$= (2+a-2b)+(b+4+2a)i$\n\nRe: $a = 2+a-2b \\Rightarrow b = 1$\nIm: $-b = b+4+2a \\Rightarrow 2a = -6 \\Rightarrow a = -3$\n$$\\boxed{z = -3+i}$$'
  },
  {
    id: 'alg-cx-043', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Raportul Im/Re al unui număr complex',
    statement: 'Fie numărul complex\n$$z = (3+2i)(6-i)-6+2i^7$$\nunde $i^2 = -1$. Calculați $\\dfrac{\\text{Im}\\,z}{\\text{Re}\\,z}$.',
    solution: '$i^7 = i^{4+3} = i^3 = -i$, deci $2i^7 = -2i$.\n$(3+2i)(6-i) = 18-3i+12i-2i^2 = 20+9i$\n$z = 20+9i-6-2i = 14+7i$\n$$\\boxed{\\frac{\\text{Im}\\,z}{\\text{Re}\\,z} = \\frac{7}{14} = \\frac{1}{2}}$$'
  },
  {
    id: 'alg-cx-044', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$4iz^2-(4+2i)z+1-i = 0$$',
    solution: '$\\Delta = (4+2i)^2-4\\cdot 4i\\cdot(1-i) = (12+16i)-(16i-16i^2) = 12+16i-16i-16 = -4$\n$\\sqrt{\\Delta} = 2i$\n$z_1 = \\dfrac{(4+2i)+2i}{8i} = \\dfrac{4+4i}{8i} = \\dfrac{(4+4i)(-i)}{8} = \\dfrac{4-4i}{8} = \\dfrac{1}{2}-\\dfrac{i}{2}$\n$z_2 = \\dfrac{4}{8i} = \\dfrac{1}{2i} = -\\dfrac{i}{2}$\n$$\\boxed{z_1 = \\frac{1}{2}-\\frac{i}{2}, \\quad z_2 = -\\frac{i}{2}}$$'
  },
  {
    id: 'alg-cx-045', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex',
    statement: 'Fie numărul complex\n$$z = (2i-5)(1+4i)+1-13i^7$$\nunde $i^2 = -1$. Calculați modulul numărului complex $z$.',
    solution: '$i^7 = -i$, deci $-13i^7 = 13i$.\n$(2i-5)(1+4i) = 2i+8i^2-5-20i = -13-18i$\n$z = -13-18i+1+13i = -12-5i$\n$$\\boxed{|z| = \\sqrt{144+25} = \\sqrt{169} = 13}$$'
  },
  {
    id: 'alg-cx-046', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Inversul unui număr complex',
    statement: 'Fie numărul complex\n$$z = 1+2i$$\nunde $i^2 = -1$. Calculați inversul numărului complex $z$.',
    solution: '$z^{-1} = \\dfrac{\\bar{z}}{|z|^2} = \\dfrac{1-2i}{1^2+2^2} = \\dfrac{1-2i}{5}$\n$$\\boxed{z^{-1} = \\frac{1}{5}-\\frac{2}{5}i}$$'
  },
  {
    id: 'alg-cx-047', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinantul unei matrice cu puteri ale lui i',
    statement: 'Calculați determinantul matricei\n$$A = \\begin{pmatrix} 1+i & i^5 \\\\ 2 & 1-2i \\end{pmatrix}$$\nunde $i^2 = -1$.',
    solution: '$i^5 = i^4 \\cdot i = i$\n$\\det A = (1+i)(1-2i) - i \\cdot 2 = 1-2i+i-2i^2-2i = 1-3i+2 = 3-3i$\n$$\\boxed{\\det A = 3-3i}$$'
  },
  {
    id: 'alg-cx-048', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex dat ca produs minus putere de i',
    statement: 'Determinați modulul numărului complex\n$$z = (2-i)(2+i)-12i^3$$\nunde $i^2 = -1$.',
    solution: '$(2-i)(2+i) = 4-i^2 = 4+1 = 5$\n$i^3 = -i$, deci $12i^3 = -12i$\n$z = 5-(-12i) = 5+12i$\n$$\\boxed{|z| = \\sqrt{25+144} = \\sqrt{169} = 13}$$'
  },
  {
    id: 'alg-cx-049', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui cât cu produs la numitor',
    statement: 'Aflați modulul numărului complex\n$$z = \\frac{5+i}{(1+i)(2-3i)}$$',
    solution: 'Folosim proprietatea $|z| = \\dfrac{|5+i|}{|1+i| \\cdot |2-3i|}$:\n$$|5+i| = \\sqrt{26}, \\quad |1+i| = \\sqrt{2}, \\quad |2-3i| = \\sqrt{13}$$\n$$|z| = \\frac{\\sqrt{26}}{\\sqrt{2} \\cdot \\sqrt{13}} = \\frac{\\sqrt{26}}{\\sqrt{26}}$$\n$$\\boxed{|z| = 1}$$'
  },
  {
    id: 'alg-cx-050', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară în mulțimea numerelor complexe',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$(4-3i) \\cdot z = 2+i$$',
    solution: '$$z = \\frac{2+i}{4-3i} = \\frac{(2+i)(4+3i)}{16+9} = \\frac{8+6i+4i+3i^2}{25} = \\frac{5+10i}{25}$$\n$$\\boxed{z = \\frac{1}{5}+\\frac{2}{5}i}$$'
  },
  {
    id: 'alg-cx-051', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație cu conjugat în mulțimea numerelor complexe',
    statement: 'Să se rezolve în mulțimea $\\mathbb{C}$ ecuația\n$$z + 2 \\cdot \\bar{z} = 3-2i$$\nunde $\\bar{z}$ reprezintă conjugatul numărului complex $z$.',
    solution: 'Fie $z = a+bi$, $\\bar{z} = a-bi$.\n$(a+bi)+2(a-bi) = 3-2i$\n$3a+(-b)i = 3-2i$\nRe: $a = 1$, Im: $b = 2$\n$$\\boxed{z = 1+2i}$$'
  },
  {
    id: 'alg-cx-052', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 în mulțimea numerelor complexe',
    statement: 'Să se rezolve în $\\mathbb{C}$ ecuația\n$$z^2 - 2(1-i)z + 1-2i = 0$$',
    solution: '$\\Delta = 4(1-i)^2 - 4(1-2i) = 4(1-2i-1) - 4+8i = -8i-4+8i = -4$\n$\\sqrt{\\Delta} = 2i$\n$$z_{1,2} = \\frac{2(1-i) \\pm 2i}{2} = (1-i) \\pm i$$\n$$z_1 = 1-i+i = 1, \\qquad z_2 = 1-i-i = 1-2i$$\n$$\\boxed{z_1 = 1, \\quad z_2 = 1-2i}$$'
  },
  {
    id: 'alg-cx-053', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Produsul Re·Im al unui număr complex dat ca fracție',
    statement: 'Să se afle produsul dintre partea reală și partea imaginară a numărului complex\n$$z = \\frac{2-3i}{4+2i} \\cdot (4-i)$$',
    solution: '$(2-3i)(4-i) = 8-2i-12i+3i^2 = 5-14i$\n$$z = \\frac{5-14i}{4+2i} = \\frac{(5-14i)(4-2i)}{20} = \\frac{20-66i-28}{20} = -\\frac{2}{5}-\\frac{33}{10}i$$\n$\\text{Re}(z) = -\\dfrac{2}{5}$, $\\text{Im}(z) = -\\dfrac{33}{10}$\n$$\\boxed{\\text{Re}(z) \\cdot \\text{Im}(z) = \\frac{33}{25}}$$'
  },
  {
    id: 'alg-cx-054', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din condiția |z| − z = 1+4i',
    statement: 'Să se afle numărul complex $z = x+yi$, dacă\n$$|z|-z = 1+4i$$\nunde $x, y \\in \\mathbb{R}$.',
    solution: '$|z| - (x+yi) = 1+4i$\n$(\\sqrt{x^2+y^2}-x)-yi = 1+4i$\n\nIm: $-y = 4 \\Rightarrow y = -4$\nRe: $\\sqrt{x^2+16} = x+1 \\Rightarrow x^2+16 = x^2+2x+1 \\Rightarrow x = \\dfrac{15}{2}$\n$$\\boxed{z = \\frac{15}{2}-4i}$$'
  },
  {
    id: 'alg-cx-055', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Formă algebrică a unui număr complex cu funcții trigonometrice',
    statement: 'Să se scrie în formă algebrică numărul complex\n$$z = \\frac{\\sin x + i\\cos x}{\\sin x - i\\cos x} + \\frac{-\\sin x + i\\cos x}{\\sin x + i\\cos x}$$\n$x \\in \\mathbb{R}$.',
    solution: 'Prima fracție — amplificăm cu $\\sin x+i\\cos x$ (conjugatul numitorului):\n$$\\frac{(\\sin x+i\\cos x)^2}{\\sin^2x+\\cos^2x} = \\sin^2x-\\cos^2x+2i\\sin x\\cos x = -\\cos 2x+i\\sin 2x$$\nA doua fracție — amplificăm cu $\\sin x-i\\cos x$:\n$$\\frac{(-\\sin x+i\\cos x)(\\sin x-i\\cos x)}{1} = \\cos^2x-\\sin^2x+2i\\sin x\\cos x = \\cos 2x+i\\sin 2x$$\n$z = (-\\cos 2x+\\cos 2x)+i(\\sin 2x+\\sin 2x)$\n$$\\boxed{z = 2i\\sin 2x}$$'
  },
  {
    id: 'alg-cx-056', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex cu radicali imbricați',
    statement: 'Să se determine modulul numărului complex\n$$z = \\sqrt{2+\\sqrt{2+\\sqrt{3}}} - \\sqrt{2-\\sqrt{2+\\sqrt{3}}} \\cdot i$$',
    solution: '$$|z|^2 = \\left(\\sqrt{2+\\sqrt{2+\\sqrt{3}}}\\right)^2 + \\left(\\sqrt{2-\\sqrt{2+\\sqrt{3}}}\\right)^2$$\n$$= (2+\\sqrt{2+\\sqrt{3}})+(2-\\sqrt{2+\\sqrt{3}}) = 4$$\n$$\\boxed{|z| = \\sqrt{4} = 2}$$'
  },
  {
    id: 'alg-cx-057', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din condiția 2z = |z| + 2i',
    statement: 'Să se determine numărul complex $z = x+yi$, dacă\n$$2z = |z|+2i$$',
    solution: '$2(x+yi) = \\sqrt{x^2+y^2}+2i$\nIm: $2y = 2 \\Rightarrow y = 1$\nRe: $2x = \\sqrt{x^2+1} \\Rightarrow 4x^2 = x^2+1 \\Rightarrow 3x^2 = 1 \\Rightarrow x = \\dfrac{\\sqrt{3}}{3}$ (luând $x > 0$)\n$$\\boxed{z = \\frac{\\sqrt{3}}{3}+i}$$'
  },
  {
    id: 'alg-cx-058', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui cât de numere complexe',
    statement: 'Aflați modulul numărului complex\n$$z = \\frac{5+8i}{8-5i}$$',
    solution: '$|5+8i| = \\sqrt{25+64} = \\sqrt{89}$\n$|8-5i| = \\sqrt{64+25} = \\sqrt{89}$\n$$\\boxed{|z| = \\frac{\\sqrt{89}}{\\sqrt{89}} = 1}$$'
  },

  {
    id: 'alg-cx-059', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Suma dintre partea reală și imaginară',
    statement: 'Fie numărul complex\n$$z = (3-i)^2 + 2i^5 - 4$$\nDeterminați suma dintre partea reală și partea imaginară a numărului $z$.',
    solution: '$(3-i)^2 = 9-6i+i^2 = 9-6i-1 = 8-6i$\n$i^5 = i^{4+1} = i$, deci $2i^5 = 2i$\n$$z = (8-6i)+2i-4 = 4-4i$$\n$\\text{Re}(z) = 4$, $\\text{Im}(z) = -4$\n$$\\boxed{\\text{Re}(z)+\\text{Im}(z) = 4+(-4) = 0}$$'
  },

  {
    id: 'alg-cx-060', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Formă algebrică pentru expresie cu conjugat',
    statement: 'Fie numărul complex\n$$z = \\frac{2-i}{4+3i}$$\nSă se scrie în formă algebrică numărul $w = 5z + 10\\bar{z}$.',
    solution: '$$z = \\frac{(2-i)(4-3i)}{16+9} = \\frac{8-6i-4i+3i^2}{25} = \\frac{5-10i}{25} = \\frac{1}{5}-\\frac{2}{5}i$$\n$\\bar{z} = \\dfrac{1}{5}+\\dfrac{2}{5}i$\n$$w = 5\\!\\left(\\frac{1}{5}-\\frac{2}{5}i\\right)+10\\!\\left(\\frac{1}{5}+\\frac{2}{5}i\\right) = (1-2i)+(2+4i)$$\n$$\\boxed{w = 3+2i}$$'
  },

  {
    id: 'alg-cx-061', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară cu coeficient complex',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$(3+2i)z = 5+i$$',
    solution: '$$z = \\frac{5+i}{3+2i} = \\frac{(5+i)(3-2i)}{9+4} = \\frac{15-10i+3i-2i^2}{13} = \\frac{17-7i}{13}$$\n$$\\boxed{z = \\frac{17}{13}-\\frac{7}{13}i}$$'
  },

  {
    id: 'alg-cx-062', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex definit ca determinant',
    statement: 'Să se afle modulul numărului complex\n$$z = \\begin{vmatrix} 3+i & 1-i \\\\ 2+i & 3-i \\end{vmatrix}$$',
    solution: '$$z = (3+i)(3-i)-(1-i)(2+i)$$\n$(3+i)(3-i) = 9-i^2 = 9+1 = 10$\n$(1-i)(2+i) = 2+i-2i-i^2 = 2-i+1 = 3-i$\n$$z = 10-(3-i) = 7+i$$\n$$\\boxed{|z| = \\sqrt{49+1} = \\sqrt{50} = 5\\sqrt{2}}$$'
  },

  {
    id: 'alg-cx-063', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație bicuadrată în ℂ prin substituție',
    statement: 'Să se rezolve în mulțimea $\\mathbb{C}$ ecuația\n$$(z^2-3z)^2 + 3(z^2-3z) - 28 = 0$$',
    solution: 'Notăm $t = z^2-3z$:\n$$t^2+3t-28 = 0 \\Rightarrow (t+7)(t-4) = 0$$\n$t_1 = -7$ sau $t_2 = 4$\n\n**Cazul $t = -7$:** $z^2-3z+7 = 0$\n$\\Delta = 9-28 = -19$\n$$z = \\frac{3 \\pm i\\sqrt{19}}{2}$$\n\n**Cazul $t = 4$:** $z^2-3z-4 = 0$\n$\\Delta = 9+16 = 25$\n$$z = \\frac{3 \\pm 5}{2} \\Rightarrow z = 4 \\text{ sau } z = -1$$\n$$\\boxed{z_1 = -1,\\ z_2 = 4,\\ z_{3,4} = \\frac{3 \\pm i\\sqrt{19}}{2}}$$'
  },

  {
    id: 'alg-cx-064', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul unei combinații de numere complexe',
    statement: 'Fie numerele complexe $z_1 = 2+i$ și $z_2 = 1+2i$. Să se afle conjugatul numărului complex\n$$z = z_1 + z_2 + z_1 \\cdot z_2$$',
    solution: '$z_1+z_2 = (2+i)+(1+2i) = 3+3i$\n$z_1 \\cdot z_2 = (2+i)(1+2i) = 2+4i+i+2i^2 = 2+5i-2 = 5i$\n$$z = 3+3i+5i = 3+8i$$\n$$\\boxed{\\bar{z} = 3-8i}$$'
  },

  {
    id: 'alg-cx-065', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Numere reale din egalitate de numere complexe',
    statement: 'Aflați numerele reale $x$ și $y$ din egalitatea\n$$2+5ix-3iy = 14i+3x-5y$$',
    solution: 'Identificăm partea reală și imaginară:\nRe: $2 = 3x-5y$\nIm: $5x-3y = 14$\n\nSistem:\n$3x-5y = 2$ — $(1)$\n$5x-3y = 14$ — $(2)$\n\n$(1)\\times 3$: $9x-15y = 6$\n$(2)\\times 5$: $25x-15y = 70$\nScădem: $16x = 64 \\Rightarrow x = 4$\nDin $(1)$: $12-5y = 2 \\Rightarrow y = 2$\n$$\\boxed{x = 4,\\ y = 2}$$'
  },

  {
    id: 'alg-cx-066', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație liniară în z și conjugatul său',
    statement: 'Să se rezolve în mulțimea $\\mathbb{C}$ ecuația\n$$(2+i)z-(3+6i)\\bar{z} = 5+2i$$',
    solution: 'Fie $z = a+bi$, $\\bar{z} = a-bi$:\n$(2+i)(a+bi)-(3+6i)(a-bi) = 5+2i$\n$(2a-b)+(a+2b)i - [(3a+6b)+(6a-3b)i] = 5+2i$\n$(-a-7b)+(-5a+5b)i = 5+2i$\n\nSistem:\n$-a-7b = 5$ — $(1)$\n$-5a+5b = 2$ — $(2)$\n\nDin $(2)$: $a = b-\\dfrac{2}{5}$\nÎn $(1)$: $-8b = 5-\\dfrac{2}{5} = \\dfrac{23}{5} \\Rightarrow b = -\\dfrac{23}{40}$\n$a = -\\dfrac{23}{40}-\\dfrac{16}{40} = -\\dfrac{39}{40}$\n$$\\boxed{z = -\\frac{39}{40}-\\frac{23}{40}i}$$'
  },

  {
    id: 'alg-cx-067', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară cu coeficient complex',
    statement: 'Să se rezolve în mulțimea $\\mathbb{C}$ ecuația\n$$(3-2i)z = 3+i$$',
    solution: '$$z = \\frac{3+i}{3-2i} = \\frac{(3+i)(3+2i)}{9+4} = \\frac{9+6i+3i+2i^2}{13} = \\frac{7+9i}{13}$$\n$$\\boxed{z = \\frac{7}{13}+\\frac{9}{13}i}$$'
  },

  {
    id: 'alg-cx-068', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Demonstrație că un număr complex este real',
    statement: 'Arătați că numărul\n$$z = \\frac{1}{1+2i}+\\frac{1}{1-2i}$$\neste real.',
    solution: '$$\\frac{1}{1+2i} = \\frac{1-2i}{1+4} = \\frac{1-2i}{5}$$\n$$\\frac{1}{1-2i} = \\frac{1+2i}{1+4} = \\frac{1+2i}{5}$$\n$$z = \\frac{1-2i}{5}+\\frac{1+2i}{5} = \\frac{2}{5}$$\n$\\text{Im}(z) = 0$, deci $z = \\dfrac{2}{5} \\in \\mathbb{R}$ $\\square$'
  },

  {
    id: 'alg-cx-069', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul unui număr complex dat printr-o expresie',
    statement: 'Aflați conjugatul numărului complex\n$$z = (2+3i)(1-i)+i+3i^2$$',
    solution: '$(2+3i)(1-i) = 2-2i+3i-3i^2 = 2+i+3 = 5+i$\n$3i^2 = -3$\n$$z = (5+i)+i+(-3) = 2+2i$$\n$$\\boxed{\\bar{z} = 2-2i}$$'
  },

  {
    id: 'alg-cx-070', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Formă algebrică a unui raport de puteri ale lui i',
    statement: 'Determinați numerele reale $a$ și $b$, astfel încât\n$$\\frac{2i-i^2}{3i+i^2} = a+bi$$',
    solution: '$i^2 = -1$:\n$$\\frac{2i-(-1)}{3i+(-1)} = \\frac{1+2i}{-1+3i}$$\nAmplificăm cu conjugatul numitorului $(-1-3i)$:\n$$= \\frac{(1+2i)(-1-3i)}{(-1)^2+3^2} = \\frac{-1-3i-2i-6i^2}{10} = \\frac{5-5i}{10} = \\frac{1}{2}-\\frac{1}{2}i$$\n$$\\boxed{a = \\frac{1}{2},\\ b = -\\frac{1}{2}}$$'
  },

  {
    id: 'alg-cx-071', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Numere reale din egalitate de numere complexe',
    statement: 'Să se afle numerele reale $x$ și $y$ din egalitatea\n$$3xi-(10x+2yi) = -5y+3i$$',
    solution: 'Scriem membrul stâng:\n$3xi-10x-2yi = -10x+(3x-2y)i$\n\nEgalitate: $-10x+(3x-2y)i = -5y+3i$\n\nRe: $-10x = -5y \\Rightarrow y = 2x$\nIm: $3x-2y = 3$\n\nSubstituim $y = 2x$: $3x-4x = 3 \\Rightarrow x = -3$\n$y = 2(-3) = -6$\n$$\\boxed{x = -3,\\ y = -6}$$'
  },

  {
    id: 'alg-cx-072', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară cu coeficient complex',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$(2-3i) \\cdot z = -1-5i$$',
    solution: '$$z = \\frac{-1-5i}{2-3i} = \\frac{(-1-5i)(2+3i)}{4+9} = \\frac{-2-3i-10i-15i^2}{13} = \\frac{13-13i}{13}$$\n$$\\boxed{z = 1-i}$$'
  },

  {
    id: 'alg-cx-073', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu modulul numărului complex',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$z^2 + |z| = 0$$',
    solution: 'Fie $z = a+bi$. $z^2 = a^2-b^2+2abi$, $|z| = \\sqrt{a^2+b^2} \\geq 0$.\n$z^2+|z| = 0$ impune $\\text{Im}(z^2) = 0$, deci $2ab = 0$.\n\n**Cazul $b = 0$:** $z = a \\in \\mathbb{R}$, $z^2+|a| = 0 \\Rightarrow a^2+|a| = 0$\nDeoarece $a^2 \\geq 0$ și $|a| \\geq 0$: $a = 0 \\Rightarrow z = 0$\n\n**Cazul $a = 0$:** $z = bi$, $z^2 = -b^2$, $|z| = |b|$\n$-b^2+|b| = 0 \\Rightarrow |b|(|b|-1) = 0$\n$|b| = 0 \\Rightarrow z = 0$, sau $|b| = 1 \\Rightarrow z = \\pm i$\n\nVerificare: $i^2+|i| = -1+1 = 0$ ✓\n$$\\boxed{z_1 = 0,\\ z_2 = i,\\ z_3 = -i}$$'
  },

  {
    id: 'alg-cx-074', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul unui produs de numere complexe',
    statement: 'Să se afle conjugatul numărului complex\n$$z = (1+i)(2+3i)$$',
    solution: '$(1+i)(2+3i) = 2+3i+2i+3i^2 = 2+5i-3 = -1+5i$\n$$\\boxed{\\bar{z} = -1-5i}$$'
  },

  {
    id: 'alg-cx-075', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex în formă trigonometrică',
    statement: 'Aflați modulul numărului complex\n$$z = \\cos\\frac{\\pi}{4} - i\\sin\\frac{\\pi}{4}$$',
    solution: '$|z|^2 = \\cos^2\\dfrac{\\pi}{4}+\\sin^2\\dfrac{\\pi}{4} = 1$\n(Identitate trigonometrică fundamentală)\n$$\\boxed{|z| = 1}$$'
  },

  {
    id: 'alg-cx-076', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Egalitatea a două numere complexe',
    statement: 'Determinați pentru care valori reale ale lui $m$ numerele complexe\n$$z_1 = (m^2-7)+2i \\quad \\text{și} \\quad z_2 = 2+(m-1)i$$\nsunt egale.',
    solution: '$z_1 = z_2$ dacă și numai dacă $\\text{Re}(z_1) = \\text{Re}(z_2)$ și $\\text{Im}(z_1) = \\text{Im}(z_2)$:\n$$m^2-7 = 2 \\Rightarrow m^2 = 9 \\Rightarrow m = \\pm 3$$\n$$2 = m-1 \\Rightarrow m = 3$$\nAmbele condiții sunt satisfăcute pentru $m = 3$: $9-7 = 2$ ✓\n$$\\boxed{m = 3}$$'
  },

  {
    id: 'alg-cx-077', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$z^2-(2-i)z+3-i = 0$$',
    solution: '$\\Delta = (2-i)^2-4(3-i) = (4-4i-1)-12+4i = -9$\n$\\sqrt{\\Delta} = 3i$\n$$z_{1,2} = \\frac{(2-i)\\pm 3i}{2}$$\n$$z_1 = \\frac{2-i+3i}{2} = \\frac{2+2i}{2} = 1+i$$\n$$z_2 = \\frac{2-i-3i}{2} = \\frac{2-4i}{2} = 1-2i$$\n$$\\boxed{z_1 = 1+i,\\quad z_2 = 1-2i}$$'
  },

  {
    id: 'alg-cx-078', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Suma modulelor soluțiilor unei ecuații de gradul 2',
    statement: 'Fie $z_1$ și $z_2$ soluțiile complexe ale ecuației\n$$z^2+2\\sqrt{3}\\,z+4 = 0$$\nCalculați $|z_1|+|z_2|$.',
    solution: '$\\Delta = 12-16 = -4 < 0$, deci $z_1, z_2 \\in \\mathbb{C} \\setminus \\mathbb{R}$.\nPrin Viète: $z_1 z_2 = 4$, deci $|z_1||z_2| = 4$.\nDeoarece coeficienții sunt reali, $z_2 = \\bar{z_1}$, deci $|z_1| = |z_2|$.\n$|z_1|^2 = 4 \\Rightarrow |z_1| = 2$\n$$\\boxed{|z_1|+|z_2| = 4}$$'
  },

  {
    id: 'alg-cx-079', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unei combinații liniare de numere complexe',
    statement: 'Fie numerele complexe $z_1 = 2+i$ și $z_2 = 1+2i$. Calculați modulul numărului complex\n$$z = 3z_1-2z_2$$',
    solution: '$z = 3(2+i)-2(1+2i) = 6+3i-2-4i = 4-i$\n$$\\boxed{|z| = \\sqrt{16+1} = \\sqrt{17}}$$'
  },

  {
    id: 'alg-cx-080', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară cu coeficient complex',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$(1+i)z = 1-i$$',
    solution: '$$z = \\frac{1-i}{1+i} = \\frac{(1-i)^2}{(1+i)(1-i)} = \\frac{1-2i+i^2}{2} = \\frac{-2i}{2}$$\n$$\\boxed{z = -i}$$'
  },

  {
    id: 'alg-cx-081', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Numere reale din egalitate de numere complexe',
    statement: 'Determinați numerele reale $x$ și $y$, știind că\n$$(2x+yi)-(y+3xi) = 3-5i$$',
    solution: '$(2x-y)+(y-3x)i = 3-5i$\n\nRe: $2x-y = 3$\nIm: $y-3x = -5 \\Rightarrow 3x-y = 5$\n\nScădem: $(3x-y)-(2x-y) = 5-3 \\Rightarrow x = 2$\n$y = 2(2)-3 = 1$\n$$\\boxed{x = 2,\\ y = 1}$$'
  },

  {
    id: 'alg-cx-082', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu modulul numărului complex',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$|z|-2iz = 1-2i$$',
    solution: 'Fie $z = a+bi$. Separăm Re și Im:\n$|z|-2i(a+bi) = 1-2i$\n$(|z|+2b)+(-2a)i = 1-2i$\n\nIm: $-2a = -2 \\Rightarrow a = 1$\nRe: $\\sqrt{1+b^2}+2b = 1 \\Rightarrow \\sqrt{1+b^2} = 1-2b$ (necesită $b \\leq \\frac{1}{2}$)\n\nRidicăm la pătrat: $1+b^2 = 1-4b+4b^2 \\Rightarrow 3b^2-4b = 0 \\Rightarrow b(3b-4) = 0$\n$b = 0$ (valid) sau $b = \\frac{4}{3} > \\frac{1}{2}$ (invalid)\n$$\\boxed{z = 1}$$'
  },

  {
    id: 'alg-cx-083', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu conjugatul numărului complex',
    statement: 'Să se rezolve în mulțimea $\\mathbb{C}$ ecuația\n$$\\bar{z}-2z = i(2i+9)$$',
    solution: '$i(2i+9) = 2i^2+9i = -2+9i$\nFie $z = a+bi$:\n$(a-bi)-2(a+bi) = -2+9i$\n$-a-3bi = -2+9i$\n\nRe: $-a = -2 \\Rightarrow a = 2$\nIm: $-3b = 9 \\Rightarrow b = -3$\n$$\\boxed{z = 2-3i}$$'
  },

  {
    id: 'alg-cx-084', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex dat printr-o expresie',
    statement: 'Fie numărul complex\n$$z = (-2+3i)(1-4i)-5+i$$\nSă se determine $|z|$.',
    solution: '$(-2+3i)(1-4i) = -2+8i+3i-12i^2 = -2+11i+12 = 10+11i$\n$$z = (10+11i)-5+i = 5+12i$$\n$$\\boxed{|z| = \\sqrt{25+144} = \\sqrt{169} = 13}$$'
  },

  {
    id: 'alg-cx-085', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Numere complexe cu pătrat dat',
    statement: 'Determinați numerele complexe $z$ care verifică egalitatea\n$$z^2 = -5+12i$$',
    solution: 'Fie $z = a+bi$: $a^2-b^2 = -5$ și $2ab = 12 \\Rightarrow b = 6/a$\n$$a^2-\\frac{36}{a^2} = -5 \\Rightarrow a^4+5a^2-36 = 0 \\Rightarrow (a^2-4)(a^2+9) = 0$$\n$a^2 = 4 \\Rightarrow a = \\pm 2$\nDacă $a = 2$: $b = 3$; dacă $a = -2$: $b = -3$\n$$\\boxed{z_1 = 2+3i,\\quad z_2 = -2-3i}$$'
  },

  {
    id: 'alg-cx-086', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui cât de produse de numere complexe',
    statement: 'Să se afle modulul numărului complex\n$$z = \\frac{(1+2i)(2+i)}{1+i}$$',
    solution: 'Folosim $|z| = \\dfrac{|1+2i| \\cdot |2+i|}{|1+i|}$:\n$$|1+2i| = \\sqrt{5},\\quad |2+i| = \\sqrt{5},\\quad |1+i| = \\sqrt{2}$$\n$$|z| = \\frac{\\sqrt{5}\\cdot\\sqrt{5}}{\\sqrt{2}} = \\frac{5}{\\sqrt{2}}$$\n$$\\boxed{|z| = \\frac{5\\sqrt{2}}{2}}$$'
  },

  {
    id: 'alg-cx-087', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Numere reale din egalitate de numere complexe',
    statement: 'Determinați numerele reale $x$ și $y$ din relația\n$$(4-i)x+(2+5i)y = 8+5i$$',
    solution: '$(4x+2y)+(-x+5y)i = 8+5i$\n\nSistem:\n$4x+2y = 8$ — $(1)$\n$-x+5y = 5$ — $(2)$\n\n$5\\times(1)$: $20x+10y = 40$\n$2\\times(2)$: $-2x+10y = 10$\nScădem: $22x = 30 \\Rightarrow x = \\dfrac{15}{11}$\n$y = 4-2\\cdot\\dfrac{15}{11} = \\dfrac{14}{11}$\n$$\\boxed{x = \\frac{15}{11},\\ y = \\frac{14}{11}}$$'
  },

  {
    id: 'alg-cx-088', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul unui număr complex definit printr-o relație',
    statement: 'Determinați conjugatul numărului complex $z$, pentru care\n$$\\frac{z}{1+i} = 2-i^3$$',
    solution: '$i^3 = -i$, deci $2-i^3 = 2+i$\n$$z = (1+i)(2+i) = 2+i+2i+i^2 = 2+3i-1 = 1+3i$$\n$$\\boxed{\\bar{z} = 1-3i}$$'
  },

  {
    id: 'alg-cx-089', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex cu pătrat dat și condiție pe partea reală',
    statement: 'Determinați numerele complexe $z$ pentru care se verifică condițiile\n$$z^2 = -5+12i \\quad \\text{și} \\quad \\text{Re}\\,z < 0$$',
    solution: 'Din $z^2 = -5+12i$ (calculat similar cu alg-cx-085):\n$z_1 = 2+3i$ (Re $= 2 > 0$) sau $z_2 = -2-3i$ (Re $= -2 < 0$)\n\nCondiția Re $z < 0$ selectează:\n$$\\boxed{z = -2-3i}$$'
  },

  {
    id: 'alg-cx-090', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Suma dintre partea reală și imaginară',
    statement: 'Fie\n$$z = 4i^3+(3+i)^2-5$$\nDeterminați suma dintre partea reală și partea imaginară a numărului complex $z$.',
    solution: '$4i^3 = 4 \\cdot(-i) = -4i$\n$(3+i)^2 = 9+6i+i^2 = 8+6i$\n$$z = -4i+(8+6i)-5 = 3+2i$$\n$$\\boxed{\\text{Re}(z)+\\text{Im}(z) = 3+2 = 5}$$'
  },

  {
    id: 'alg-cx-091', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 3 în ℂ',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$z^3-z^2+z-1 = 0$$',
    solution: 'Grupăm: $z^2(z-1)+(z-1) = (z-1)(z^2+1) = 0$\n$z = 1$ sau $z^2 = -1 \\Rightarrow z = \\pm i$\n$$\\boxed{z_1 = 1,\\quad z_2 = i,\\quad z_3 = -i}$$'
  },

  {
    id: 'alg-cx-092', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Parametru real din condiția de modul',
    statement: 'Determinați valorile reale ale lui $a$ pentru care numărul complex\n$$z = a+3i$$\nare modulul egal cu $5$.',
    solution: '$|z|^2 = a^2+9 = 25 \\Rightarrow a^2 = 16$\n$$\\boxed{a = \\pm 4}$$'
  },

  {
    id: 'alg-cx-093', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară cu coeficient complex',
    statement: 'Să se rezolve în mulțimea $\\mathbb{C}$ ecuația\n$$(3-i)z = 2+3i$$',
    solution: '$$z = \\frac{2+3i}{3-i} = \\frac{(2+3i)(3+i)}{9+1} = \\frac{6+2i+9i+3i^2}{10} = \\frac{3+11i}{10}$$\n$$\\boxed{z = \\frac{3}{10}+\\frac{11}{10}i}$$'
  },

  {
    id: 'alg-cx-094', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Să se rezolve în mulțimea $\\mathbb{C}$ ecuația\n$$z^2-2(1-i)z+1-2i = 0$$',
    solution: '$\\Delta = [2(1-i)]^2-4(1-2i) = 4(1-2i-1)-4+8i = -8i-4+8i = -4$\n$\\sqrt{\\Delta} = 2i$\n$$z_{1,2} = \\frac{2(1-i)\\pm 2i}{2} = (1-i)\\pm i$$\n$$z_1 = 1-i+i = 1,\\qquad z_2 = 1-i-i = 1-2i$$\n$$\\boxed{z_1 = 1,\\quad z_2 = 1-2i}$$'
  },

  {
    id: 'alg-cx-095', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Expresie cu soluțiile unei ecuații de gradul 2',
    statement: 'Fie $z_1$ și $z_2$ soluțiile complexe ale ecuației $z^2-4z+5 = 0$. Să se afle valoarea expresiei\n$$z_1^2+z_2^2$$',
    solution: 'Prin Viète: $z_1+z_2 = 4$, $z_1 z_2 = 5$\n$$z_1^2+z_2^2 = (z_1+z_2)^2-2z_1 z_2 = 16-10$$\n$$\\boxed{z_1^2+z_2^2 = 6}$$'
  },

  {
    id: 'alg-cx-096', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Expresie cu un număr complex de modul 1',
    statement: 'Se consideră numărul complex\n$$z = \\frac{-1+i\\sqrt{3}}{2}$$\nCalculați $z+\\dfrac{1}{z}$.',
    solution: '$|z|^2 = \\dfrac{1+3}{4} = 1$, deci $|z| = 1$.\nAșadar $\\dfrac{1}{z} = \\bar{z} = \\dfrac{-1-i\\sqrt{3}}{2}$\n$$z+\\frac{1}{z} = \\frac{-1+i\\sqrt{3}}{2}+\\frac{-1-i\\sqrt{3}}{2} = \\frac{-2}{2}$$\n$$\\boxed{z+\\frac{1}{z} = -1}$$'
  },

  {
    id: 'alg-cx-097', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu conjugatul numărului complex',
    statement: 'Determinați $z \\in \\mathbb{C}$, dacă\n$$2\\bar{z}+z = 3+4i$$',
    solution: 'Fie $z = a+bi$:\n$2(a-bi)+(a+bi) = 3+4i$\n$3a-bi = 3+4i$\n\nRe: $3a = 3 \\Rightarrow a = 1$\nIm: $-b = 4 \\Rightarrow b = -4$\n$$\\boxed{z = 1-4i}$$'
  },

  {
    id: 'alg-cx-098', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Coeficienți reali ai ecuației cu soluție complexă dată',
    statement: 'Determinați $a, b \\in \\mathbb{R}$, știind că $z = 3+4i$ este soluție a ecuației\n$$z^2+az+b = 0$$',
    solution: '$(3+4i)^2+a(3+4i)+b = 0$\n$(9+24i-16)+(3a+b)+(4a)i = 0$\n$(-7+3a+b)+(24+4a)i = 0$\n\nIm: $24+4a = 0 \\Rightarrow a = -6$\nRe: $-7+3(-6)+b = 0 \\Rightarrow b = 25$\n$$\\boxed{a = -6,\\quad b = 25}$$'
  },

  {
    id: 'alg-cx-099', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Condiție de realitate pentru o expresie complexă',
    statement: 'Se consideră numărul complex $z = 2+(2a-3)i$, unde $a \\in \\mathbb{R}$. Determinați $a$, astfel încât numărul $z+iz$ să fie real.',
    solution: '$iz = i[2+(2a-3)i] = 2i+(2a-3)i^2 = -(2a-3)+2i = (3-2a)+2i$\n$$z+iz = [2+(3-2a)]+[(2a-3)+2]i = (5-2a)+(2a-1)i$$\nPentru ca $z+iz \\in \\mathbb{R}$: $\\text{Im} = 0$\n$2a-1 = 0 \\Rightarrow a = \\dfrac{1}{2}$\n$$\\boxed{a = \\frac{1}{2}}$$'
  },

  {
    id: 'alg-cx-100', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Parametru pozitiv din condiția de modul',
    statement: 'Determinați numărul real pozitiv $m$, știind că modulul numărului complex\n$$z = 3+mi$$\neste egal cu $5$.',
    solution: '$|z|^2 = 9+m^2 = 25 \\Rightarrow m^2 = 16 \\Rightarrow m = \\pm 4$\nDeoarece $m > 0$:\n$$\\boxed{m = 4}$$'
  },

  {
    id: 'alg-cx-101', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Numere complexe reciproc conjugate cu expresii logaritmice',
    statement: 'Determinați valorile reale ale lui $x$ pentru care numerele complexe\n$$z_1 = \\lg(2x^2+x+1)+i\\cdot 4^x \\quad \\text{și} \\quad z_2 = \\lg(x^2+1)+i\\cdot(2^{x+1}-3)$$\nsunt reciproc conjugate.',
    solution: '$z_1$ și $z_2$ reciproc conjugate $\\Leftrightarrow z_2 = \\bar{z_1}$:\n\n**Re:** $\\lg(2x^2+x+1) = \\lg(x^2+1) \\Rightarrow 2x^2+x+1 = x^2+1$\n$x^2+x = 0 \\Rightarrow x(x+1) = 0 \\Rightarrow x = 0$ sau $x = -1$\n\n**Im:** $2^{x+1}-3 = -4^x$, fie $t = 2^x > 0$:\n$2t-3 = -t^2 \\Rightarrow t^2+2t-3 = 0 \\Rightarrow (t-1)(t+3) = 0$\n$t = 1$ (unica soluție pozitivă) $\\Rightarrow x = 0$\n\nVerificare $x = -1$: $\\text{Im}: 2^0-3 = -2 \\neq -4^{-1} = -\\dfrac{1}{4}$ ✗\n$$\\boxed{x = 0}$$'
  },

  {
    id: 'alg-cx-102', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară cu coeficient complex',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$(3+2i)z = 20-4i$$',
    solution: '$$z = \\frac{20-4i}{3+2i} = \\frac{(20-4i)(3-2i)}{9+4} = \\frac{60-40i-12i+8i^2}{13} = \\frac{52-52i}{13}$$\n$$\\boxed{z = 4-4i}$$'
  },

  {
    id: 'alg-cx-103', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinantul unei matrice cu elemente complexe',
    statement: 'Calculați determinantul matricei\n$$A = \\begin{pmatrix} 2+5i & -3 \\\\ i^5 & 2-5i \\end{pmatrix}, \\quad i^2 = -1$$',
    solution: '$i^5 = i^{4+1} = i$\n$$\\det A = (2+5i)(2-5i)-(-3)\\cdot i = (4+25)+3i$$\n$$\\boxed{\\det A = 29+3i}$$'
  },

  {
    id: 'alg-cx-104', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex dat printr-o expresie',
    statement: 'Determinați modulul numărului complex\n$$z = (7+3i)^2+33i^7, \\quad i^2 = -1$$',
    solution: '$(7+3i)^2 = 49+42i+9i^2 = 40+42i$\n$i^7 = i^{4+3} = i^3 = -i$, deci $33i^7 = -33i$\n$$z = 40+42i-33i = 40+9i$$\n$$\\boxed{|z| = \\sqrt{1600+81} = \\sqrt{1681} = 41}$$'
  },

  {
    id: 'alg-cx-105', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Demonstrație că o expresie complexă este număr natural',
    statement: 'Fie numerele complexe $z_1 = 1+2i$ și $z_2 = 1-i$. Arătați că numărul\n$$w = z_1^2+4z_2$$\neste un număr natural.',
    solution: '$z_1^2 = (1+2i)^2 = 1+4i+4i^2 = 1+4i-4 = -3+4i$\n$4z_2 = 4(1-i) = 4-4i$\n$$w = (-3+4i)+(4-4i) = 1$$\n$w = 1 \\in \\mathbb{N}$ $\\square$'
  },

  {
    id: 'alg-cx-106', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Număr complex din expresia conjugatului',
    statement: 'Fie $\\bar{z} = (3+5i)(3-5i)+2-7i^3$, unde $\\bar{z}$ este conjugatul numărului complex $z$. Determinați numărul complex $z$.',
    solution: '$(3+5i)(3-5i) = 9+25 = 34$\n$7i^3 = 7(-i) = -7i$, deci $-7i^3 = 7i$\n$$\\bar{z} = 34+2+7i = 36+7i$$\n$$\\boxed{z = 36-7i}$$'
  },

  {
    id: 'alg-cx-107', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$z^2-(4+3i)z+4+6i = 0$$',
    solution: '$\\Delta = (4+3i)^2-4(4+6i) = (16+24i-9)-16-24i = -9$\n$\\sqrt{\\Delta} = 3i$\n$$z_{1,2} = \\frac{(4+3i)\\pm 3i}{2}$$\n$$z_1 = \\frac{4+6i}{2} = 2+3i,\\qquad z_2 = \\frac{4+3i-3i}{2} = 2$$\n$$\\boxed{z_1 = 2+3i,\\quad z_2 = 2}$$'
  },

  {
    id: 'alg-cx-108', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$(3-i)z^2-(4-i)z+2 = 0$$',
    solution: '$\\Delta = (4-i)^2-4(3-i)\\cdot 2 = (15-8i)-(24-8i) = -9$\n$\\sqrt{\\Delta} = 3i$\n$$z_{1,2} = \\frac{(4-i)\\pm 3i}{2(3-i)}$$\n$z_1 = \\dfrac{4+2i}{2(3-i)} = \\dfrac{2+i}{3-i} = \\dfrac{(2+i)(3+i)}{10} = \\dfrac{5+5i}{10}$\n$z_2 = \\dfrac{4-4i}{2(3-i)} = \\dfrac{2(1-i)}{3-i} = \\dfrac{2(1-i)(3+i)}{10} = \\dfrac{4-2i}{5}$\n$$\\boxed{z_1 = \\frac{1+i}{2},\\quad z_2 = \\frac{4-2i}{5}}$$'
  },

  {
    id: 'alg-cx-109', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară cu coeficient complex',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$(5-i)z = 13$$',
    solution: '$$z = \\frac{13}{5-i} = \\frac{13(5+i)}{25+1} = \\frac{13(5+i)}{26} = \\frac{5+i}{2}$$\n$$\\boxed{z = \\frac{5}{2}+\\frac{1}{2}i}$$'
  },

  {
    id: 'alg-cx-110', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex dat printr-o expresie',
    statement: 'Determinați modulul numărului complex\n$$z = (5-3i)^2-42i^3, \\quad i^2 = -1$$',
    solution: '$(5-3i)^2 = 25-30i+9i^2 = 16-30i$\n$42i^3 = 42(-i) = -42i$\n$$z = (16-30i)-(-42i) = 16+12i$$\n$$\\boxed{|z| = \\sqrt{256+144} = \\sqrt{400} = 20}$$'
  },

  {
    id: 'alg-cx-111', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul unui număr complex definit ca determinant',
    statement: 'Determinați conjugatul numărului complex\n$$z = \\begin{vmatrix} 3-2i & i \\\\ 5 & 3+2i \\end{vmatrix}, \\quad i^2 = -1$$',
    solution: '$z = (3-2i)(3+2i)-5i = (9+4)-5i = 13-5i$\n$$\\boxed{\\bar{z} = 13+5i}$$'
  },

  {
    id: 'alg-cx-112', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Parametru real pentru ca o expresie complexă să fie reală nenulă',
    statement: 'Fie numerele complexe $z_1 = 1-2i$ și $z_2 = 3-i$. Determinați valorile reale ale lui $a$ pentru care numărul\n$$w = a^2z_1^2+4a\\bar{z_2}$$\neste un număr real nenul, unde $\\bar{z_2}$ este conjugatul lui $z_2$.',
    solution: '$z_1^2 = (1-2i)^2 = 1-4i-4 = -3-4i$\n$\\bar{z_2} = 3+i$\n$$w = a^2(-3-4i)+4a(3+i) = (-3a^2+12a)+(-4a^2+4a)i$$\nPentru $w \\in \\mathbb{R}$: $-4a^2+4a = 0 \\Rightarrow 4a(1-a) = 0$\n$a = 0$ sau $a = 1$\n\nPentru $a = 0$: $w = 0$ (exclus)\nPentru $a = 1$: $w = -3+12 = 9 \\neq 0$ ✓\n$$\\boxed{a = 1}$$'
  },

  {
    id: 'alg-cx-113', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din ecuație cu determinant',
    statement: 'Determinați numerele complexe $z = a+bi$, $a, b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$\\begin{vmatrix} z+i & 1-2i \\\\ \\bar{z} & 5 \\end{vmatrix} = 10+20i$$',
    solution: '$5(z+i)-(1-2i)\\bar{z} = 10+20i$\nFie $z = a+bi$, $\\bar{z} = a-bi$:\n$(1-2i)(a-bi) = (a-2b)+(-b-2a)i$\n\n$(4a+2b)+(2a+6b+5)i = 10+20i$\n\nSistem: $4a+2b = 10$, $2a+6b = 15$\n$5b = 10 \\Rightarrow b = 2$, $a = \\dfrac{10-4}{2\\cdot 2} = \\dfrac{3}{2}$\n$$\\boxed{z = \\frac{3}{2}+2i}$$'
  },

  {
    id: 'alg-cx-114', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu modulul numărului complex',
    statement: 'Rezolvați în mulțimea $\\mathbb{C}$ ecuația\n$$2z+|z| = 1+2i$$',
    solution: 'Fie $z = a+bi$. Separăm Re și Im:\n$2(a+bi)+\\sqrt{a^2+b^2} = 1+2i$\n$(2a+|z|)+2bi = 1+2i$\n\nIm: $2b = 2 \\Rightarrow b = 1$\nRe: $2a+\\sqrt{a^2+1} = 1 \\Rightarrow \\sqrt{a^2+1} = 1-2a$ (necesită $a \\leq \\frac{1}{2}$)\n\n$a^2+1 = 1-4a+4a^2 \\Rightarrow 3a^2-4a = 0 \\Rightarrow a(3a-4) = 0$\n$a = 0$ (valid) sau $a = \\frac{4}{3}$ (invalid)\n$$\\boxed{z = i}$$'
  },

  {
    id: 'alg-cx-115', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Raportul dintre partea imaginară și cea reală',
    statement: 'Fie numărul complex\n$$z = \\frac{15+20i}{2+i}$$\nDeterminați numărul $w = \\dfrac{\\text{Im}\\,z}{\\text{Re}\\,z}$.',
    solution: '$$z = \\frac{(15+20i)(2-i)}{4+1} = \\frac{30-15i+40i-20i^2}{5} = \\frac{50+25i}{5} = 10+5i$$\n$\\text{Re}\\,z = 10$, $\\text{Im}\\,z = 5$\n$$\\boxed{w = \\frac{5}{10} = \\frac{1}{2}}$$'
  },

  {
    id: 'alg-cx-116', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex din ecuație cu determinant',
    statement: 'Determinați numerele complexe $z = a+bi$, $a, b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$\\begin{vmatrix} z+2i & 3-i \\\\ \\bar{z} & 2 \\end{vmatrix} = -6-20i$$',
    solution: '$2(z+2i)-(3-i)\\bar{z} = -6-20i$\nFie $z = a+bi$, $\\bar{z} = a-bi$:\n$(3-i)(a-bi) = (3a-b)+(-3b-a)i$\n\n$(-a+b)+(a+5b+4)i = -6-20i$\n\nSistem: $-a+b = -6$, $a+5b = -24$\n$6b = -30 \\Rightarrow b = -5$, $a = -5+(-6) \\cdot(-1)...$\n$b = -5 \\Rightarrow a = b+6 = 1$\n$$\\boxed{z = 1-5i}$$'
  },

  {
    id: 'alg-cx-117', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$z^2-z(2+5i)-5+5i = 0$$',
    solution: '$\\Delta = (2+5i)^2-4(-5+5i) = (4+20i-25)+20-20i = -1$\n$\\sqrt{\\Delta} = i$\n$$z_{1,2} = \\frac{(2+5i)\\pm i}{2}$$\n$$z_1 = \\frac{2+6i}{2} = 1+3i,\\qquad z_2 = \\frac{2+4i}{2} = 1+2i$$\n$$\\boxed{z_1 = 1+3i,\\quad z_2 = 1+2i}$$'
  },

  {
    id: 'alg-cx-118', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui cât de numere complexe',
    statement: 'Determinați modulul numărului complex\n$$z = \\frac{3+4i}{2+i}, \\quad i^2 = -1$$',
    solution: 'Folosim $|z| = \\dfrac{|3+4i|}{|2+i|}$:\n$$|3+4i| = \\sqrt{9+16} = 5,\\quad |2+i| = \\sqrt{5}$$\n$$\\boxed{|z| = \\frac{5}{\\sqrt{5}} = \\sqrt{5}}$$'
  },

  {
    id: 'alg-cx-119', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Numere reale din determinant egal cu număr complex dat',
    statement: 'Fie\n$$z = \\begin{vmatrix} 2x+yi & 3x-yi \\\\ -i^3 & 1 \\end{vmatrix}$$\nAflați numerele reale $x$ și $y$, astfel încât $z = 3-5i$, unde $i^2 = -1$.',
    solution: '$-i^3 = -(-i) = i$\n$z = (2x+yi)\\cdot 1-(3x-yi)\\cdot i = (2x+yi)-(3xi+y)$\n$= (2x-y)+(y-3x)i$\n\nRe: $2x-y = 3$\nIm: $y-3x = -5 \\Rightarrow 3x-y = 5$\n\nScădem: $x = 2$, $y = 4-3 = 1$\n$$\\boxed{x = 2,\\ y = 1}$$'
  },

  {
    id: 'alg-cx-120', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficient imaginar',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$2iz^2+(4-i)z-1-3i = 0$$',
    solution: '$\\Delta = (4-i)^2-4\\cdot 2i\\cdot(-1-3i) = (15-8i)+8i(-1)...$\n$(4-i)^2 = 15-8i$\n$4\\cdot 2i\\cdot(-1-3i) = 8i(-1-3i) = -8i-24i^2 = 24-8i$\n$\\Delta = (15-8i)-(24-8i) = -9$\n$\\sqrt{\\Delta} = 3i$\n$$z_{1,2} = \\frac{-(4-i)\\pm 3i}{4i} = \\frac{(-4+i)\\pm 3i}{4i}$$\n$z_1 = \\dfrac{-4+4i}{4i} = \\dfrac{-1+i}{i} = \\dfrac{(-1+i)(-i)}{1} = i+1 = 1+i$\n$z_2 = \\dfrac{-4-2i}{4i} = \\dfrac{(-4-2i)(-i)}{4} = \\dfrac{4i-2}{4} = -\\dfrac{1}{2}+i$\n$$\\boxed{z_1 = 1+i,\\quad z_2 = -\\frac{1}{2}+i}$$'
  },

  {
    id: 'alg-cx-121', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu conjugatul într-o fracție',
    statement: 'Determinați numărul complex $z = a+bi$, $a, b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$\\frac{2\\bar{z}}{z+5} = 3i$$\nunde $\\bar{z}$ este conjugatul lui $z$.',
    solution: '$2\\bar{z} = 3i(z+5)$\nFie $z = a+bi$:\n$2(a-bi) = 3i(a+5+bi)$\n$2a-2bi = 3i(a+5)+3bi^2 = -3b+3(a+5)i$\n\nRe: $2a = -3b \\Rightarrow b = -\\dfrac{2a}{3}$\nIm: $-2b = 3(a+5)$\n\nSubstituim: $-2\\left(-\\dfrac{2a}{3}\\right) = 3a+15 \\Rightarrow \\dfrac{4a}{3} = 3a+15$\n$4a = 9a+45 \\Rightarrow -5a = 45 \\Rightarrow a = -9$\n$b = -\\dfrac{2(-9)}{3} = 6$\n$$\\boxed{z = -9+6i}$$'
  },

  {
    id: 'alg-cx-122', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Partea reală a unui număr complex definit ca determinant',
    statement: 'Determinați partea reală a numărului complex\n$$z = \\begin{vmatrix} 2i & 2i-3 \\\\ 2i+3 & 5 \\end{vmatrix}, \\quad i^2 = -1$$',
    solution: '$z = 2i\\cdot 5-(2i-3)(2i+3) = 10i-(4i^2-9) = 10i+4+9 = 13+10i$\n$$\\boxed{\\text{Re}\\,z = 13}$$'
  },
  {
    id: 'alg-cx-123', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu conjugatul numărului complex',
    statement: 'Determinați numărul complex $z = a+bi$, $a,b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$\\frac{2\\bar{z}+4i}{z+1} = i,$$\nunde $\\bar{z}$ este conjugatul lui $z$.',
    solution: 'Fie $z = a+bi$, $\\bar{z} = a-bi$.\n$2\\bar{z}+4i = 2(a-bi)+4i = 2a+(-2b+4)i$\n$z+1 = (a+1)+bi$\nEcuația devine $2\\bar{z}+4i = i(z+1) = i[(a+1)+bi] = -b+(a+1)i$.\nEgalăm real și imaginar:\nReal: $2a = -b \\Rightarrow b = -2a$\nImag: $-2b+4 = a+1 \\Rightarrow 4a+4 = a+1 \\Rightarrow 3a = -3 \\Rightarrow a = -1$, $b = 2$\n$$\\boxed{z = -1+2i}$$'
  },
  {
    id: 'alg-cx-124', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex — expresie cu puteri de i',
    statement: 'Determinați modulul numărului complex\n$$z = (2+2i)(2-2i)+6i^3,$$\nunde $i^2 = -1$.',
    solution: '$(2+2i)(2-2i) = 4-(2i)^2 = 4-4i^2 = 4+4 = 8$\n$i^3 = -i$, deci $6i^3 = -6i$\n$z = 8-6i$\n$$|z| = \\sqrt{64+36} = \\sqrt{100} = \\boxed{10}$$'
  },
  {
    id: 'alg-cx-125', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Conjugatul unui număr complex definit printr-un determinant',
    statement: 'Determinați conjugatul numărului complex\n$$z = \\begin{vmatrix} 2-i & 2 \\\\ i & 2+i \\end{vmatrix},$$\nunde $i^2 = -1$.',
    solution: '$z = (2-i)(2+i)-2\\cdot i = (4-i^2)-2i = 5-2i$\n$$\\boxed{\\bar{z} = 5+2i}$$'
  },
  {
    id: 'alg-cx-126', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Număr complex definit printr-un determinant nul',
    statement: 'Determinați numerele complexe $z = a+bi$, $a,b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$\\begin{vmatrix} 2z+6i & \\bar{z} \\\\ 3+i & 1 \\end{vmatrix} = 0.$$',
    solution: '$(2z+6i)\\cdot 1 - \\bar{z}(3+i) = 0$\nFie $z = a+bi$, $\\bar{z} = a-bi$:\n$(2(a+bi)+6i) - (a-bi)(3+i) = 0$\n$(a-bi)(3+i) = 3a+ai-3bi-bi^2 = (3a+b)+(a-3b)i$\n$(2a+(2b+6)i)-((3a+b)+(a-3b)i) = 0$\nEgalăm: Real: $-a-b = 0 \\Rightarrow b = -a$\nImag: $5b+6-a = 0 \\Rightarrow -6a+6 = 0 \\Rightarrow a = 1$, $b = -1$\n$$\\boxed{z = 1-i}$$'
  },
  {
    id: 'alg-cx-127', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație liniară în ℂ',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$(2+i)z = 5.$$',
    solution: '$$z = \\frac{5}{2+i} = \\frac{5(2-i)}{(2+i)(2-i)} = \\frac{5(2-i)}{5} = 2-i$$\n$$\\boxed{z = 2-i}$$'
  },
  {
    id: 'alg-cx-128', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produsul Re·Im pentru un număr complex fracționar',
    statement: 'Determinați produsul dintre partea reală și partea imaginară a numărului complex\n$$z = \\frac{2-4i}{1+i},$$\nunde $i^2 = -1$.',
    solution: '$$z = \\frac{(2-4i)(1-i)}{(1+i)(1-i)} = \\frac{2-2i-4i+4i^2}{2} = \\frac{-2-6i}{2} = -1-3i$$\n$\\text{Re}(z) = -1$, $\\text{Im}(z) = -3$\n$$\\boxed{\\text{Re}(z)\\cdot\\text{Im}(z) = (-1)(-3) = 3}$$'
  },
  {
    id: 'alg-cx-129', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu coeficienți complecși',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$(1+i)z^2-(4+2i)z+4 = 0.$$',
    solution: '$\\Delta = (4+2i)^2-4\\cdot(1+i)\\cdot 4 = (12+16i)-(16+16i) = -4$\n$\\sqrt{\\Delta} = 2i$\n$$z_{1,2} = \\frac{(4+2i)\\pm 2i}{2(1+i)}$$\n$z_1 = \\dfrac{4+4i}{2(1+i)} = \\dfrac{4(1+i)}{2(1+i)} = 2$\n$z_2 = \\dfrac{4}{2(1+i)} = \\dfrac{2}{1+i} = \\dfrac{2(1-i)}{2} = 1-i$\n$$\\boxed{z_1 = 2, \\quad z_2 = 1-i}$$'
  },
  {
    id: 'alg-cx-130', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație de gradul 2 cu discriminant negativ real',
    statement: 'Rezolvați în $\\mathbb{C}$ ecuația\n$$z^2-(2-i)z+3-i = 0,$$\nunde $i^2 = -1$.',
    solution: '$\\Delta = (2-i)^2-4(3-i) = (3-4i)-(12-4i) = -9$\n$\\sqrt{\\Delta} = 3i$\n$$z_{1,2} = \\frac{(2-i)\\pm 3i}{2}$$\n$$z_1 = \\frac{2+2i}{2} = 1+i, \\qquad z_2 = \\frac{2-4i}{2} = 1-2i$$\n$$\\boxed{z_1 = 1+i, \\quad z_2 = 1-2i}$$'
  },
  {
    id: 'alg-cx-131', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinantul unei matrice cu intrări complexe',
    statement: 'Calculați determinantul matricei\n$$A = \\begin{pmatrix} 1+3i & -6 \\\\ i^3 & 1+3i \\end{pmatrix},$$\nunde $i^2 = -1$.',
    solution: '$i^3 = -i$\n$\\det(A) = (1+3i)^2-(-6)(-i) = (1+3i)^2-6i$\n$(1+3i)^2 = 1+6i+9i^2 = 1+6i-9 = -8+6i$\n$\\det(A) = -8+6i-6i = -8$\n$$\\boxed{\\det(A) = -8}$$'
  },
  {
    id: 'alg-cx-132', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Parametru real pentru care o expresie complexă este reală nenulă',
    statement: 'Fie expresia $E(z) = pz^2+p^2z+2-6i$. Determinați valorile reale ale lui $p$, pentru care $E(1+2i)$ este un număr real nenul.',
    solution: 'Calculăm $(1+2i)^2 = 1+4i+4i^2 = -3+4i$.\n$E(1+2i) = p(-3+4i)+p^2(1+2i)+2-6i$\n$= (-3p+p^2+2)+(4p+2p^2-6)i$\nPentru $E(1+2i)$ real: $4p+2p^2-6 = 0 \\Rightarrow p^2+2p-3 = 0 \\Rightarrow (p+3)(p-1) = 0$\n$p = 1$: parte reală $= -3+1+2 = 0$ (exclus, trebuie nenul)\n$p = -3$: parte reală $= 9+9+2 = 20 \\neq 0$ ✓\n$$\\boxed{p = -3}$$'
  },
  {
    id: 'alg-cx-133', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Numere complexe definite prin modul și relație cu conjugatul',
    statement: 'Determinați numerele complexe $z = x+iy$, $x,y \\in \\mathbb{R}$, $i^2 = -1$, care verifică condițiile:\n$$|z| = 3\\sqrt{2} \\quad \\text{și} \\quad (1+i)z+(1-i)\\bar{z} = 0,$$\nunde $\\bar{z}$ este conjugatul lui $z$.',
    solution: 'Fie $z = x+iy$, $\\bar{z} = x-iy$.\n$(1+i)(x+iy) = (x-y)+(x+y)i$\n$(1-i)(x-iy) = (x-y)-(x+y)i$\nSuma $= 2(x-y) = 0 \\Rightarrow x = y$\nDin $|z| = 3\\sqrt{2}$: $x^2+y^2 = 18 \\Rightarrow 2x^2 = 18 \\Rightarrow x = \\pm 3$\n$$\\boxed{z = 3+3i \\text{ sau } z = -3-3i}$$'
  },
  {
    id: 'alg-cx-134', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Determinarea lui z din conjugatul său',
    statement: 'Determinați numerele complexe $z$, dacă\n$$\\bar{z} = (1+i)(2-i)+3i^5,$$\nunde $i^2 = -1$, iar $\\bar{z}$ este conjugatul numărului $z$.',
    solution: '$(1+i)(2-i) = 2-i+2i-i^2 = 2+i+1 = 3+i$\n$i^5 = i^{4+1} = i$, deci $3i^5 = 3i$\n$\\bar{z} = 3+i+3i = 3+4i$\n$$\\boxed{z = 3-4i}$$'
  },
  {
    id: 'alg-cx-135', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produsul Re·Im pentru o expresie cu fracție complexă',
    statement: 'Determinați produsul dintre partea reală și partea imaginară a numărului complex\n$$z = \\frac{26}{3-2i}-6,$$\nunde $i^2 = -1$.',
    solution: '$$\\frac{26}{3-2i} = \\frac{26(3+2i)}{(3-2i)(3+2i)} = \\frac{26(3+2i)}{13} = 2(3+2i) = 6+4i$$\n$z = 6+4i-6 = 4i$\n$\\text{Re}(z) = 0$, $\\text{Im}(z) = 4$\n$$\\boxed{\\text{Re}(z)\\cdot\\text{Im}(z) = 0}$$'
  },
  {
    id: 'alg-cx-136', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Valoarea parametrului m din condiția că z = a+ai este soluție',
    statement: 'Determinați valorile reale ale lui $m$, pentru care numărul complex nenul\n$$z = a+ai, \\quad a \\in \\mathbb{R}, \\quad i^2 = -1,$$\neste soluție a ecuației $z^2-6z+m = 0$.',
    solution: '$z^2 = (a+ai)^2 = a^2+2a^2i+a^2i^2 = a^2+2a^2i-a^2 = 2a^2i$\nSubstituim: $2a^2i-6(a+ai)+m = 0$\n$(m-6a)+(2a^2-6a)i = 0$\nReal: $m = 6a$\nImag: $2a^2-6a = 0 \\Rightarrow 2a(a-3) = 0 \\Rightarrow a = 0$ sau $a = 3$\nDeoarece $z$ este nenul: $a \\neq 0$, deci $a = 3$\n$$\\boxed{m = 18}$$'
  },
  {
    id: 'alg-cx-137', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Modulul unui număr complex',
    statement: 'Fie numărul complex $z = (1-3i)^2+12i$, unde $i^2 = -1$. Determinați modulul numărului $z$.',
    solution: '$(1-3i)^2 = 1-6i+9i^2 = 1-6i-9 = -8-6i$\n$z = -8-6i+12i = -8+6i$\n$$|z| = \\sqrt{(-8)^2+6^2} = \\sqrt{64+36} = \\sqrt{100} = \\boxed{10}$$'
  },
  {
    id: 'alg-cx-138', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Valoarea lui a pentru care un număr complex este pur imaginar',
    statement: 'Determinați valoarea reală a lui $a$, pentru care numărul complex\n$$z = (a+i)(1-2i)-i^6, \\quad i^2 = -1,$$\neste pur imaginar.',
    solution: '$i^6 = (i^2)^3 = (-1)^3 = -1$, deci $-i^6 = 1$\n$(a+i)(1-2i) = a-2ai+i-2i^2 = (a+2)+(1-2a)i$\n$z = (a+2)+(1-2a)i+1 = (a+3)+(1-2a)i$\nPentru $z$ pur imaginar: $\\text{Re}(z) = 0$ și $\\text{Im}(z) \\neq 0$\n$a+3 = 0 \\Rightarrow a = -3$\nVerificăm: $\\text{Im}(z) = 1-2(-3) = 7 \\neq 0$ ✓\n$$\\boxed{a = -3}$$'
  },
  {
    id: 'alg-cx-139', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație complexă provenită dintr-un determinant',
    statement: 'Fie\n$$D(z) = \\begin{vmatrix} z & 3-i \\\\ -1 & iz+2+3i \\end{vmatrix},$$\nunde $i^2 = -1$. Rezolvați în $\\mathbb{C}$ ecuația $D(z) = 0$.',
    solution: '$D(z) = z(iz+2+3i)-(3-i)(-1) = iz^2+(2+3i)z+(3-i) = 0$\n$\\Delta = (2+3i)^2-4\\cdot i\\cdot(3-i)$\n$(2+3i)^2 = 4+12i+9i^2 = -5+12i$\n$4i(3-i) = 12i-4i^2 = 4+12i$\n$\\Delta = (-5+12i)-(4+12i) = -9$\n$\\sqrt{\\Delta} = 3i$\n$$z_{1,2} = \\frac{-(2+3i)\\pm 3i}{2i}$$\n$z_1 = \\dfrac{-2-3i+3i}{2i} = \\dfrac{-2}{2i} = \\dfrac{-1}{i} = \\dfrac{-i}{i^2} = i$\n$z_2 = \\dfrac{-2-6i}{2i} = \\dfrac{(-2-6i)(-i)}{2} = \\dfrac{2i+6i^2}{2} = \\dfrac{-6+2i}{2} = -3+i$\n$$\\boxed{z_1 = i, \\quad z_2 = -3+i}$$'
  },
  {
    id: 'alg-cx-140', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Partea reală a inversului unui număr complex',
    statement: 'Determinați partea reală a inversului numărului complex $z = 2+i$, unde $i^2 = -1$.',
    solution: '$$\\frac{1}{z} = \\frac{1}{2+i} = \\frac{2-i}{(2+i)(2-i)} = \\frac{2-i}{5} = \\frac{2}{5}-\\frac{1}{5}i$$\n$$\\boxed{\\text{Re}\\!\\left(\\frac{1}{z}\\right) = \\frac{2}{5}}$$'
  },
  {
    id: 'alg-cx-141', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Demonstrarea că un număr complex este pur imaginar',
    statement: 'Fie $z = \\dfrac{3-i}{1+3i}$, unde $i^2 = -1$. Arătați că $z$ este un număr complex pur imaginar.',
    solution: '$$z = \\frac{(3-i)(1-3i)}{(1+3i)(1-3i)} = \\frac{3-9i-i+3i^2}{1+9} = \\frac{-10i}{10} = -i$$\n$\\text{Re}(z) = 0$ și $\\text{Im}(z) = -1 \\neq 0$, deci $z$ este pur imaginar. $\\square$'
  },
  {
    id: 'alg-cx-142', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Număr complex definit printr-un determinant nul',
    statement: 'Determinați numerele complexe $z$, pentru care\n$$\\begin{vmatrix} 1 & i^3 \\\\ z & z-4 \\end{vmatrix} = 0,$$\nunde $i^2 = -1$.',
    solution: '$i^3 = -i$\n$(z-4)\\cdot 1 - (-i)\\cdot z = 0 \\Rightarrow z-4+iz = 0 \\Rightarrow (1+i)z = 4$\n$$z = \\frac{4}{1+i} = \\frac{4(1-i)}{(1+i)(1-i)} = \\frac{4(1-i)}{2} = 2(1-i)$$\n$$\\boxed{z = 2-2i}$$'
  },
  {
    id: 'alg-cx-143', categoryId: 'algebra', subcategoryId: 'complexe',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Forma trigonometrică și putere mare a unui număr complex',
    statement: 'Fie numărul complex $z = \\dfrac{1}{2}-\\dfrac{\\sqrt{3}}{2}\\,i$, $i^2 = -1$. Scrieți numărul $z$ sub formă trigonometrică și calculați $z^{2026}$.',
    solution: '$|z| = \\sqrt{\\dfrac{1}{4}+\\dfrac{3}{4}} = 1$\n$\\cos\\theta = \\dfrac{1}{2}$, $\\sin\\theta = -\\dfrac{\\sqrt{3}}{2} \\Rightarrow \\theta = -\\dfrac{\\pi}{3}$\n$$z = \\cos\\!\\left(-\\frac{\\pi}{3}\\right)+i\\sin\\!\\left(-\\frac{\\pi}{3}\\right)$$\nPrin formula lui De Moivre: $z^{2026} = \\cos\\!\\left(-\\dfrac{2026\\pi}{3}\\right)+i\\sin\\!\\left(-\\dfrac{2026\\pi}{3}\\right)$\n$2026 = 6\\cdot 337+4$, deci $z^{2026} = z^4$.\n$z^2 = \\cos\\!\\left(-\\dfrac{2\\pi}{3}\\right)+i\\sin\\!\\left(-\\dfrac{2\\pi}{3}\\right) = -\\dfrac{1}{2}-\\dfrac{\\sqrt{3}}{2}\\,i$\n$z^4 = (z^2)^2 = \\left(-\\dfrac{1}{2}-\\dfrac{\\sqrt{3}}{2}\\,i\\right)^2 = \\dfrac{1}{4}+\\dfrac{\\sqrt{3}}{2}\\,i-\\dfrac{3}{4} = -\\dfrac{1}{2}+\\dfrac{\\sqrt{3}}{2}\\,i$\n$$\\boxed{z^{2026} = -\\frac{1}{2}+\\frac{\\sqrt{3}}{2}\\,i}$$'
  },
  {
    id: 'alg-cx-144', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Numere complexe cu modul dat și relație liniară cu conjugatul',
    statement: 'Determinați numerele complexe $z = a+bi$, unde $i^2 = -1$, pentru care\n$$|z| = 3\\sqrt{5} \\quad \\text{și} \\quad (1-2i)z+(1+2i)\\bar{z} = 0.$$',
    solution: 'Fie $z = a+bi$, $\\bar{z} = a-bi$.\n$(1-2i)(a+bi) = (a+2b)+(b-2a)i$\n$(1+2i)(a-bi) = (a+2b)+(2a-b)i$\nSuma $= 2(a+2b) = 0 \\Rightarrow a = -2b$\nDin $|z| = 3\\sqrt{5}$: $a^2+b^2 = 45 \\Rightarrow 4b^2+b^2 = 45 \\Rightarrow b^2 = 9 \\Rightarrow b = \\pm 3$\n$b=3$: $a=-6 \\Rightarrow z = -6+3i$\n$b=-3$: $a=6 \\Rightarrow z = 6-3i$\n$$\\boxed{z \\in \\{-6+3i,\\; 6-3i\\}}$$'
  },
  {
    id: 'alg-cx-145', categoryId: 'algebra', subcategoryId: 'complexe',
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu conjugatul numărului complex — formă fracționară',
    statement: 'Determinați numerele complexe $z = a+bi$, $a,b \\in \\mathbb{R}$, $i^2 = -1$, pentru care\n$$\\frac{z+6-3i}{z+\\bar{z}+i} = -2-i,$$\nunde $\\bar{z}$ este conjugatul numărului complex $z$.',
    solution: 'Fie $z = a+bi$, $\\bar{z} = a-bi$, deci $z+\\bar{z} = 2a$.\n$z+6-3i = (-2-i)(2a+i) = -4a-2i-2ai-i^2 = (1-4a)+(-2-2a)i$\n$(a+bi)+6-3i = (1-4a)+(-2-2a)i$\nEgalăm:\nReal: $a+6 = 1-4a \\Rightarrow 5a = -5 \\Rightarrow a = -1$\nImag: $b-3 = -2-2(-1) = 0 \\Rightarrow b = 3$\n$$\\boxed{z = -1+3i}$$'
  },

  /* ============================================================
     ALGEBRĂ — Ecuații Iraționale
     ============================================================ */
  {
    id: 'ira-001', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu radical și condiție de semn pe membrul drept',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{3x+18} = -x$.',
    solution: 'D.V.A.: $3x+18 \\geq 0 \\Rightarrow x \\geq -6$ și $-x \\geq 0 \\Rightarrow x \\leq 0$. Domeniu: $x \\in [-6,\\, 0]$.\n\nRidicăm la pătrat ambii membri:\n$$3x+18 = x^2 \\Rightarrow x^2-3x-18 = 0 \\Rightarrow (x-6)(x+3) = 0$$\n$x = 6$ (respins, $\\notin [-6, 0]$) sau $x = -3 \\in [-6, 0]$.\n\nVerificare $x = -3$: $\\sqrt{-9+18} = \\sqrt{9} = 3 = -(-3)$ ✓\n$$\\boxed{x = -3}$$'
  },
  {
    id: 'ira-002', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație cu radicali egali și polinom de grad 5',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{2x^5+3x-2} = \\sqrt{5x^3-2}$.',
    solution: 'Ridicăm la pătrat (ambii membri sunt $\\geq 0$, condiția de domeniu se verifică la final):\n$$2x^5+3x-2 = 5x^3-2 \\Rightarrow 2x^5-5x^3+3x = 0$$\n$$x(2x^4-5x^2+3) = 0 \\Rightarrow x(2x^2-3)(x^2-1) = 0$$\nSoluții candidate: $x=0,\\; x=\\pm 1,\\; x=\\pm\\dfrac{\\sqrt{6}}{2}$.\n\nVerificăm că radicantul $\\geq 0$ pentru fiecare:\n- $x=0$: $2(0)+3(0)-2=-2<0$ — respins\n- $x=1$: $2+3-2=3\\geq 0$ ✓\n- $x=-1$: $-2-3-2=-7<0$ — respins\n- $x=\\dfrac{\\sqrt{6}}{2}$: $5x^3-2 = \\dfrac{15\\sqrt{6}}{4}-2 > 0$ și $2x^5+3x-2 = 5x^3-2 > 0$ ✓\n- $x=-\\dfrac{\\sqrt{6}}{2}$: $2x^5+3x-2 = -\\dfrac{15\\sqrt{6}}{4}-2 < 0$ — respins\n$$\\boxed{x \\in \\left\\{1,\\;\\dfrac{\\sqrt{6}}{2}\\right\\}}$$'
  },
  {
    id: 'ira-003', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical imbricat — două ridicări succesive la pătrat',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{2+\\sqrt{3-x}} = \\sqrt{x+1}$.',
    solution: 'D.V.A.: $x \\leq 3$ și $x \\geq -1$. Domeniu inițial: $[-1, 3]$.\n\nRidicăm la pătrat:\n$$2+\\sqrt{3-x} = x+1 \\Rightarrow \\sqrt{3-x} = x-1$$\nD.V.A. suplimentar: $x-1 \\geq 0 \\Rightarrow x \\geq 1$. Domeniu restrâns: $[1, 3]$.\n\nRidicăm din nou la pătrat:\n$$3-x = (x-1)^2 = x^2-2x+1 \\Rightarrow x^2-x-2 = 0 \\Rightarrow (x-2)(x+1) = 0$$\n$x=-1$ (respins, $\\notin [1, 3]$) sau $x=2 \\in [1, 3]$.\n\nVerificare $x=2$: $\\sqrt{2+\\sqrt{1}} = \\sqrt{3} = \\sqrt{3}$ ✓\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'ira-004', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Diferența a doi radicali egală cu 1',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{2x+3} - \\sqrt{x+1} = 1$.',
    solution: 'D.V.A.: $2x+3\\geq 0$ și $x+1\\geq 0$, deci $x \\geq -1$.\n\nIzolăm un radical: $\\sqrt{2x+3} = 1+\\sqrt{x+1}$. Ridicăm la pătrat:\n$$2x+3 = 1+2\\sqrt{x+1}+(x+1) \\Rightarrow x+1 = 2\\sqrt{x+1}$$\nNotăm $t = \\sqrt{x+1} \\geq 0$: $t^2 = 2t \\Rightarrow t(t-2) = 0$\n$$t=0 \\Rightarrow x=-1 \\qquad t=2 \\Rightarrow x=3$$\nVerificări:\n- $x=-1$: $\\sqrt{1}-\\sqrt{0}=1$ ✓\n- $x=3$: $\\sqrt{9}-\\sqrt{4}=3-2=1$ ✓\n$$\\boxed{x \\in \\{-1,\\; 3\\}}$$'
  },
  {
    id: 'ira-005', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație cu radical de ordinul 3 — ridicare la cub',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt[3]{7x+1} - x = 1$.',
    solution: 'Radicalul de ordin impar este definit pe $\\mathbb{R}$, fără restricții de domeniu.\n\nIzolăm radicalul: $\\sqrt[3]{7x+1} = x+1$. Ridicăm la cub:\n$$7x+1 = (x+1)^3 = x^3+3x^2+3x+1$$\n$$x^3+3x^2-4x = 0 \\Rightarrow x(x^2+3x-4) = 0 \\Rightarrow x(x+4)(x-1) = 0$$\nVerificări:\n- $x=0$: $\\sqrt[3]{1}-0=1$ ✓\n- $x=-4$: $\\sqrt[3]{-27}+4=-3+4=1$ ✓\n- $x=1$: $\\sqrt[3]{8}-1=2-1=1$ ✓\n$$\\boxed{x \\in \\{-4,\\; 0,\\; 1\\}}$$'
  },
  {
    id: 'ira-006', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical egal cu expresie liniară — condiție suplimentară',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația: $3 + \\sqrt{x-1} = 2x$.',
    solution: 'D.V.A.: $x \\geq 1$. Izolăm radicalul: $\\sqrt{x-1} = 2x-3$.\n\nD.V.A. suplimentar: $2x-3 \\geq 0 \\Rightarrow x \\geq \\dfrac{3}{2}$.\n\nRidicăm la pătrat:\n$$x-1 = (2x-3)^2 = 4x^2-12x+9 \\Rightarrow 4x^2-13x+10 = 0$$\n$$\\Delta = 169-160 = 9 \\Rightarrow x = \\frac{13\\pm 3}{8}$$\n$x=2$ sau $x=\\dfrac{5}{4}<\\dfrac{3}{2}$ (respins).\n\nVerificare $x=2$: $3+\\sqrt{1}=4=2\\cdot 2$ ✓\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'ira-007', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație irațională cu soluție unică — pătrat perfect',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația: $2\\sqrt{x-5} = x-4$.',
    solution: 'D.V.A.: $x \\geq 5$. Automat $x-4 \\geq 1 > 0$, deci membrul drept este pozitiv.\n\nRidicăm la pătrat:\n$$4(x-5) = (x-4)^2 \\Rightarrow 4x-20 = x^2-8x+16$$\n$$x^2-12x+36 = 0 \\Rightarrow (x-6)^2 = 0 \\Rightarrow x = 6$$\n\nVerificare $x=6$: $2\\sqrt{1}=2=6-4$ ✓\n$$\\boxed{x = 6}$$'
  },
  {
    id: 'ira-008', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical egal cu expresie liniară — o soluție străină',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația: $\\sqrt{x-1} = x-3$.',
    solution: 'D.V.A.: $x-1 \\geq 0 \\Rightarrow x \\geq 1$ și $x-3 \\geq 0 \\Rightarrow x \\geq 3$. Domeniu: $x \\geq 3$.\n\nRidicăm la pătrat:\n$$x-1 = (x-3)^2 = x^2-6x+9 \\Rightarrow x^2-7x+10 = 0 \\Rightarrow (x-2)(x-5) = 0$$\n$x=2$ (respins, $<3$) sau $x=5 \\geq 3$.\n\nVerificare $x=5$: $\\sqrt{4}=2=5-3$ ✓\n$$\\boxed{x = 5}$$'
  },
  {
    id: 'ira-009', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical cu coeficient 2 egal cu expresie liniară',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația: $2\\sqrt{x+1} = x-2$.',
    solution: 'D.V.A.: $x+1 \\geq 0 \\Rightarrow x \\geq -1$ și $x-2 \\geq 0 \\Rightarrow x \\geq 2$. Domeniu: $x \\geq 2$.\n\nRidicăm la pătrat:\n$$4(x+1) = (x-2)^2 = x^2-4x+4 \\Rightarrow x^2-8x = 0 \\Rightarrow x(x-8) = 0$$\n$x=0$ (respins, $<2$) sau $x=8 \\geq 2$.\n\nVerificare $x=8$: $2\\sqrt{9}=6=8-2$ ✓\n$$\\boxed{x = 8}$$'
  },
  {
    id: 'ira-010', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație produs cu radical — principiul zero al produsului',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $(16-x^2)\\sqrt{3-x} = 0$.',
    solution: 'D.V.A.: $3-x \\geq 0 \\Rightarrow x \\leq 3$.\n\nProdusul este nul când cel puțin un factor este 0:\n\n$16-x^2 = 0 \\Rightarrow x = \\pm 4$. Condiție: $x \\leq 3$, deci $x=-4$ ✓, $x=4$ respins.\n\n$\\sqrt{3-x} = 0 \\Rightarrow 3-x=0 \\Rightarrow x=3 \\leq 3$ ✓\n$$\\boxed{x \\in \\{-4,\\; 3\\}}$$'
  },
  {
    id: 'ira-011', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinant de ordinul 2 egal cu un radical',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\det A = \\sqrt{4-x}$, unde $\\det A$ reprezintă determinantul matricei\n$$A = \\begin{pmatrix} 1 & x+1 \\\\ 2 & 3x \\end{pmatrix}.$$',
    solution: 'Calculăm determinantul:\n$$\\det A = 1 \\cdot 3x - (x+1) \\cdot 2 = 3x-2x-2 = x-2$$\n\nEcuația devine: $x-2 = \\sqrt{4-x}$\n\nD.V.A.: $4-x \\geq 0 \\Rightarrow x \\leq 4$ și $x-2 \\geq 0 \\Rightarrow x \\geq 2$. Domeniu: $[2, 4]$.\n\nRidicăm la pătrat:\n$$(x-2)^2 = 4-x \\Rightarrow x^2-4x+4=4-x \\Rightarrow x^2-3x=0 \\Rightarrow x(x-3)=0$$\n$x=0$ (respins, $\\notin [2,4]$) sau $x=3 \\in [2,4]$.\n\nVerificare $x=3$: $3-2=1=\\sqrt{4-3}=1$ ✓\n$$\\boxed{x = 3}$$'
  },
  {
    id: 'ira-012', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Sumă de radicali imbricați — soluție interval',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\sqrt{x+2\\sqrt{x-1}} + \\sqrt{x-2\\sqrt{x-1}} = 2$.',
    solution: 'D.V.A.: $x-1 \\geq 0 \\Rightarrow x \\geq 1$. Substituim $t = \\sqrt{x-1} \\geq 0$, deci $x = t^2+1$:\n$$x+2\\sqrt{x-1} = t^2+1+2t = (t+1)^2$$\n$$x-2\\sqrt{x-1} = t^2+1-2t = (t-1)^2 \\geq 0 \\text{ (D.V.A. automat satisfăcută)}$$\nEcuația devine $|t+1|+|t-1|=2$. Deoarece $t \\geq 0$: $|t+1|=t+1$.\n\n- $0 \\leq t \\leq 1$: $(t+1)+(1-t)=2$ ✓ — adevărat $\\forall t \\in [0,1]$\n- $t > 1$: $(t+1)+(t-1)=2t=2 \\Rightarrow t=1$\n\nDeci $t \\in [0, 1] \\Rightarrow \\sqrt{x-1} \\in [0,1] \\Rightarrow x-1 \\in [0,1]$.\n$$\\boxed{x \\in [1,\\; 2]}$$'
  },
  {
    id: 'ira-013', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinant 2×2 egal cu radical — domeniu negativ',
    statement: 'Fie determinantul\n$$d = \\begin{vmatrix} x & 2 \\\\ x+1 & 1 \\end{vmatrix}.$$\nRezolvați în $\\mathbb{R}$ ecuația $d = \\sqrt{4+x}$.',
    solution: 'Calculăm determinantul:\n$$d = x \\cdot 1 - 2(x+1) = x-2x-2 = -x-2$$\n\nEcuația devine: $-x-2 = \\sqrt{4+x}$\n\nD.V.A.: $4+x \\geq 0 \\Rightarrow x \\geq -4$ și $-x-2 \\geq 0 \\Rightarrow x \\leq -2$. Domeniu: $[-4, -2]$.\n\nRidicăm la pătrat:\n$$(-x-2)^2 = 4+x \\Rightarrow x^2+4x+4=4+x \\Rightarrow x^2+3x=0 \\Rightarrow x(x+3)=0$$\n$x=0$ (respins) sau $x=-3 \\in [-4,-2]$.\n\nVerificare $x=-3$: $-(-3)-2=1=\\sqrt{4-3}=1$ ✓\n$$\\boxed{x = -3}$$'
  },
  {
    id: 'ira-014', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinant 2×2 egal cu radical — condiție dublă de domeniu',
    statement: 'Fie determinantul\n$$d = \\begin{vmatrix} 1 & x+1 \\\\ 2 & 3x \\end{vmatrix}.$$\nRezolvați în $\\mathbb{R}$ ecuația $d = \\sqrt{4-x}$.',
    solution: 'Calculăm determinantul:\n$$d = 1 \\cdot 3x - (x+1) \\cdot 2 = 3x-2x-2 = x-2$$\n\nEcuația devine: $x-2 = \\sqrt{4-x}$\n\nD.V.A.: $4-x \\geq 0 \\Rightarrow x \\leq 4$ și $x-2 \\geq 0 \\Rightarrow x \\geq 2$. Domeniu: $[2, 4]$.\n\nRidicăm la pătrat:\n$$(x-2)^2 = 4-x \\Rightarrow x^2-3x=0 \\Rightarrow x(x-3)=0$$\n$x=0$ (respins, $\\notin [2,4]$) sau $x=3 \\in [2,4]$.\n\nVerificare $x=3$: $3-2=1=\\sqrt{4-3}=1$ ✓\n$$\\boxed{x = 3}$$'
  },
  {
    id: 'ira-015', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical cu radical în interior — două ridicări la pătrat',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\sqrt{5+\\sqrt{x-1}} = 3$.',
    solution: 'D.V.A.: $x \\geq 1$.\n\nRidicăm la pătrat:\n$$5+\\sqrt{x-1} = 9 \\Rightarrow \\sqrt{x-1} = 4$$\nRidicăm din nou la pătrat:\n$$x-1 = 16 \\Rightarrow x = 17$$\n\nVerificare: $\\sqrt{5+\\sqrt{16}} = \\sqrt{5+4} = \\sqrt{9} = 3$ ✓\n$$\\boxed{x = 17}$$'
  },
  {
    id: 'ira-016', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație irațională cu soluție negativă',
    statement: 'Să se rezolve în mulțimea $\\mathbb{R}$ ecuația $\\sqrt{7-3x} = x+7$.',
    solution: 'D.V.A.: $7-3x \\geq 0 \\Rightarrow x \\leq \\dfrac{7}{3}$ și $x+7 \\geq 0 \\Rightarrow x \\geq -7$. Domeniu: $\\left[-7,\\, \\dfrac{7}{3}\\right]$.\n\nRidicăm la pătrat:\n$$7-3x = (x+7)^2 = x^2+14x+49 \\Rightarrow x^2+17x+42=0$$\n$$\\Delta = 289-168 = 121 \\Rightarrow x = \\frac{-17\\pm 11}{2}$$\n$x=-3$ sau $x=-14<-7$ (respins).\n\nVerificare $x=-3$: $\\sqrt{7+9}=\\sqrt{16}=4=-3+7$ ✓\n$$\\boxed{x = -3}$$'
  },
  {
    id: 'ira-017', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Determinant cu element sub radical — condiție de domeniu',
    statement: 'Se consideră determinantul\n$$D(x) = \\begin{vmatrix} \\sqrt{5-x^2} & x \\\\ 1 & 1 \\end{vmatrix}.$$\nRezolvați în mulțimea $\\mathbb{R}$ ecuația $D(x) = 1$.',
    solution: 'D.V.A.: $5-x^2 \\geq 0 \\Rightarrow x \\in [-\\sqrt{5},\\, \\sqrt{5}]$.\n\nCalculăm determinantul:\n$$D(x) = \\sqrt{5-x^2} \\cdot 1 - x \\cdot 1 = \\sqrt{5-x^2}-x$$\n\nEcuația: $\\sqrt{5-x^2}-x=1 \\Rightarrow \\sqrt{5-x^2}=x+1$\n\nD.V.A. suplimentar: $x+1 \\geq 0 \\Rightarrow x \\geq -1$. Domeniu: $[-1,\\, \\sqrt{5}]$.\n\nRidicăm la pătrat:\n$$5-x^2=(x+1)^2=x^2+2x+1 \\Rightarrow 2x^2+2x-4=0 \\Rightarrow x^2+x-2=0$$\n$$(x+2)(x-1)=0 \\Rightarrow x=-2 \\text{ (respins, }\\notin [-1,\\sqrt{5}]\\text{) sau } x=1$$\n\nVerificare $x=1$: $\\sqrt{4}-1=2-1=1$ ✓\n$$\\boxed{x = 1}$$'
  },
  {
    id: 'ira-018', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație cu valoare absolută sub radical',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\sqrt{|x-3|+2} = 3$.',
    solution: 'Radicantul $|x-3|+2 \\geq 2 > 0$ pentru orice $x \\in \\mathbb{R}$, deci nu există restricții de domeniu.\n\nRidicăm la pătrat:\n$$|x-3|+2 = 9 \\Rightarrow |x-3| = 7$$\n$$x-3 = 7 \\Rightarrow x=10 \\qquad \\text{sau} \\qquad x-3=-7 \\Rightarrow x=-4$$\nVerificări:\n- $x=10$: $\\sqrt{7+2}=\\sqrt{9}=3$ ✓\n- $x=-4$: $\\sqrt{7+2}=\\sqrt{9}=3$ ✓\n$$\\boxed{x \\in \\{-4,\\; 10\\}}$$'
  },
  {
    id: 'ira-019', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical imbricat simplu — soluție unică',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\sqrt{7-\\sqrt{x+1}} = 2$.',
    solution: 'D.V.A.: $x+1 \\geq 0 \\Rightarrow x \\geq -1$ și $7-\\sqrt{x+1} \\geq 0 \\Rightarrow \\sqrt{x+1} \\leq 7 \\Rightarrow x \\leq 48$.\n\nRidicăm la pătrat:\n$$7-\\sqrt{x+1} = 4 \\Rightarrow \\sqrt{x+1} = 3$$\nRidicăm din nou la pătrat:\n$$x+1 = 9 \\Rightarrow x = 8$$\n\nVerificare: $\\sqrt{7-\\sqrt{9}} = \\sqrt{7-3} = \\sqrt{4} = 2$ ✓\n$$\\boxed{x = 8}$$'
  },
  {
    id: 'ira-020', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical egal cu expresie liniară — domeniu de semn',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{4-x} = x-2$.',
    solution: 'D.V.A.: $4-x \\geq 0 \\Rightarrow x \\leq 4$ și $x-2 \\geq 0 \\Rightarrow x \\geq 2$. Domeniu: $x \\in [2,\\, 4]$.\n\nRidicăm la pătrat ambii membri:\n$$4-x = (x-2)^2 = x^2-4x+4$$\n$$x^2-3x = 0 \\Rightarrow x(x-3) = 0$$\n$x = 0$ (respins, $\\notin [2,4]$) sau $x = 3 \\in [2,4]$ ✓\n\nVerificare $x=3$: $\\sqrt{4-3} = 1 = 3-2$ ✓\n$$\\boxed{x = 3}$$'
  },
  {
    id: 'ira-021', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Doi radicali egali — reducere prin ridicare la pătrat',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{x^3-3x-1} = \\sqrt{x-1}$.',
    solution: 'D.V.A.: $x-1 \\geq 0 \\Rightarrow x \\geq 1$ și $x^3-3x-1 \\geq 0$ (verificat pentru soluțiile candidate).\n\nRidicăm la pătrat (ambii membri sunt $\\geq 0$):\n$$x^3-3x-1 = x-1 \\Rightarrow x^3-4x = 0 \\Rightarrow x(x-2)(x+2) = 0$$\nCandidați: $x=0$ (respins, $<1$), $x=-2$ (respins, $<1$), $x=2$ ✓.\n\nVerificare $x=2$: $\\sqrt{8-6-1} = \\sqrt{1} = 1 = \\sqrt{2-1}$ ✓\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'ira-022', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical egal cu x — condiție de semn obligatorie',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{4x+12} = x$.',
    solution: 'D.V.A.: $4x+12 \\geq 0 \\Rightarrow x \\geq -3$ și $x \\geq 0$ (membrul drept trebuie $\\geq 0$). Domeniu: $x \\geq 0$.\n\nRidicăm la pătrat:\n$$4x+12 = x^2 \\Rightarrow x^2-4x-12 = 0 \\Rightarrow (x-6)(x+2) = 0$$\n$x=6$ ✓ sau $x=-2$ (respins, $<0$).\n\nVerificare $x=6$: $\\sqrt{24+12} = \\sqrt{36} = 6$ ✓\n$$\\boxed{x = 6}$$'
  },
  {
    id: 'ira-023', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Produs de radicali egal cu constantă',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{-x} \\cdot \\sqrt{-5x+12} = 3$.',
    solution: 'D.V.A.: $-x \\geq 0 \\Rightarrow x \\leq 0$ și $-5x+12 \\geq 0 \\Rightarrow x \\leq \\dfrac{12}{5}$. Domeniu: $x \\leq 0$.\n\n$\\sqrt{(-x)(-5x+12)} = 3$. Ridicăm la pătrat:\n$$(-x)(-5x+12) = 9 \\Rightarrow 5x^2-12x-9 = 0$$\n$$\\Delta = 144+180 = 324,\\quad \\sqrt{\\Delta} = 18$$\n$$x = \\frac{12 \\pm 18}{10}: \\quad x_1 = 3 \\text{ (respins, }> 0\\text{)},\\quad x_2 = -\\frac{3}{5} \\text{ ✓}$$\n\nVerificare $x=-\\dfrac{3}{5}$: $\\sqrt{\\tfrac{3}{5}} \\cdot \\sqrt{3+12} = \\sqrt{\\tfrac{3}{5} \\cdot 15} = \\sqrt{9} = 3$ ✓\n$$\\boxed{x = -\\dfrac{3}{5}}$$'
  },
  {
    id: 'ira-024', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical egal cu expresie liniară în 2x',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{2x+1} = 2x-1$.',
    solution: 'D.V.A.: $2x+1 \\geq 0 \\Rightarrow x \\geq -\\dfrac{1}{2}$ și $2x-1 \\geq 0 \\Rightarrow x \\geq \\dfrac{1}{2}$. Domeniu: $x \\geq \\dfrac{1}{2}$.\n\nRidicăm la pătrat:\n$$2x+1 = (2x-1)^2 = 4x^2-4x+1 \\Rightarrow 4x^2-6x = 0 \\Rightarrow 2x(2x-3) = 0$$\n$x=0$ (respins, $< \\dfrac{1}{2}$) sau $x = \\dfrac{3}{2}$ ✓\n\nVerificare $x=\\dfrac{3}{2}$: $\\sqrt{4} = 2 = 2 \\cdot \\dfrac{3}{2}-1$ ✓\n$$\\boxed{x = \\dfrac{3}{2}}$$'
  },
  {
    id: 'ira-025', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical cu expresie pătratică — membrul drept negativ',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $2\\sqrt{1-2x^2} = -x$.',
    solution: 'D.V.A.: $1-2x^2 \\geq 0 \\Rightarrow x^2 \\leq \\dfrac{1}{2} \\Rightarrow x \\in \\left[-\\dfrac{\\sqrt{2}}{2},\\, \\dfrac{\\sqrt{2}}{2}\\right]$ și $-x \\geq 0 \\Rightarrow x \\leq 0$. Domeniu: $x \\in \\left[-\\dfrac{\\sqrt{2}}{2},\\, 0\\right]$.\n\nRidicăm la pătrat:\n$$4(1-2x^2) = x^2 \\Rightarrow 4-8x^2 = x^2 \\Rightarrow 9x^2 = 4 \\Rightarrow x = \\pm\\dfrac{2}{3}$$\n$x=\\dfrac{2}{3}$ (respins, $> 0$) sau $x=-\\dfrac{2}{3}$ — verificăm dacă $-\\dfrac{2}{3} \\geq -\\dfrac{\\sqrt{2}}{2} \\approx -0.707$: da ✓\n\nVerificare $x=-\\dfrac{2}{3}$: $2\\sqrt{1-\\tfrac{8}{9}} = 2\\sqrt{\\tfrac{1}{9}} = \\dfrac{2}{3} = -\\left(-\\dfrac{2}{3}\\right)$ ✓\n$$\\boxed{x = -\\dfrac{2}{3}}$$'
  },
  {
    id: 'ira-026', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Diferență de radicali — ridicare la pătrat de două ori',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{2x} = \\sqrt{x-1}+1$.',
    solution: 'D.V.A.: $2x \\geq 0 \\Rightarrow x \\geq 0$ și $x-1 \\geq 0 \\Rightarrow x \\geq 1$. Domeniu: $x \\geq 1$.\n\nRidicăm la pătrat:\n$$2x = (\\sqrt{x-1}+1)^2 = (x-1)+2\\sqrt{x-1}+1 = x+2\\sqrt{x-1}$$\n$$x = 2\\sqrt{x-1}$$\nRidicăm din nou la pătrat:\n$$x^2 = 4(x-1) \\Rightarrow x^2-4x+4 = 0 \\Rightarrow (x-2)^2 = 0 \\Rightarrow x = 2 \\text{ ✓}$$\n\nVerificare $x=2$: $\\sqrt{4} = 2$ și $\\sqrt{1}+1 = 2$ ✓\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'ira-027', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Produs nul cu radical și polinom de gradul 2',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{1-x}\\,(x^2+7x-18) = 0$.',
    solution: 'D.V.A.: $1-x \\geq 0 \\Rightarrow x \\leq 1$.\n\nProdul este nul dacă cel puțin un factor este zero:\n\n**Cazul 1:** $\\sqrt{1-x} = 0 \\Rightarrow x = 1 \\leq 1$ ✓\n\n**Cazul 2:** $x^2+7x-18 = 0$\n$$\\Delta = 49+72 = 121,\\quad x = \\frac{-7 \\pm 11}{2}$$\n$x_1 = 2$ (respins, $> 1$) sau $x_2 = -9 \\leq 1$ ✓\n\nVerificare $x=-9$: $\\sqrt{1-(-9)} = \\sqrt{10} \\neq 0$ și $81-63-18=0$ ✓\n$$\\boxed{x \\in \\{-9,\\; 1\\}}$$'
  },
  {
    id: 'ira-028', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical cu polinom pătratic egal cu expresie liniară',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{3x^2-x} = 3+x$.',
    solution: 'D.V.A.: $x(3x-1) \\geq 0 \\Rightarrow x \\leq 0$ sau $x \\geq \\dfrac{1}{3}$. Și $3+x \\geq 0 \\Rightarrow x \\geq -3$. Domeniu: $x \\in [-3,\\, 0] \\cup \\left[\\dfrac{1}{3},\\, +\\infty\\right)$.\n\nRidicăm la pătrat:\n$$3x^2-x = (3+x)^2 = 9+6x+x^2 \\Rightarrow 2x^2-7x-9 = 0$$\n$$(2x-9)(x+1) = 0 \\Rightarrow x = \\dfrac{9}{2} \\text{ sau } x = -1$$\n\nVerificare $x=\\dfrac{9}{2}$: $\\sqrt{3 \\cdot \\tfrac{81}{4}-\\tfrac{9}{2}} = \\sqrt{\\tfrac{225}{4}} = \\dfrac{15}{2} = 3+\\dfrac{9}{2}$ ✓\nVerificare $x=-1$: $\\sqrt{3+1} = 2 = 3-1$ ✓\n$$\\boxed{x \\in \\left\\{-1,\\; \\dfrac{9}{2}\\right\\}}$$'
  },
  {
    id: 'ira-029', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Radical cu coeficient egal cu expresie în paranteze',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $2\\sqrt{5-x}-3(x+2) = 0$.',
    solution: 'D.V.A.: $5-x \\geq 0 \\Rightarrow x \\leq 5$. Din ecuație: $2\\sqrt{5-x} = 3(x+2) \\geq 0 \\Rightarrow x \\geq -2$. Domeniu: $x \\in [-2,\\, 5]$.\n\nRidicăm la pătrat:\n$$4(5-x) = 9(x+2)^2 \\Rightarrow 20-4x = 9x^2+36x+36$$\n$$9x^2+40x+16 = 0$$\n$$\\Delta = 1600-576 = 1024,\\quad \\sqrt{\\Delta} = 32$$\n$$x = \\frac{-40 \\pm 32}{18}: \\quad x_1 = -\\frac{4}{9} \\text{ ✓},\\quad x_2 = -4 \\text{ (respins, }< -2\\text{)}$$\n\nVerificare $x=-\\dfrac{4}{9}$: $2\\sqrt{5+\\tfrac{4}{9}} = 2\\sqrt{\\tfrac{49}{9}} = \\dfrac{14}{3}$ și $3\\!\\left(-\\tfrac{4}{9}+2\\right) = \\dfrac{14}{3}$ ✓\n$$\\boxed{x = -\\dfrac{4}{9}}$$'
  },
  {
    id: 'ira-030', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical plus x egal cu constantă',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{15+3x}+x = 1$.',
    solution: 'Scriem ecuația ca $\\sqrt{15+3x} = 1-x$.\n\nD.V.A.: $15+3x \\geq 0 \\Rightarrow x \\geq -5$ și $1-x \\geq 0 \\Rightarrow x \\leq 1$. Domeniu: $x \\in [-5,\\, 1]$.\n\nRidicăm la pătrat:\n$$15+3x = (1-x)^2 = 1-2x+x^2 \\Rightarrow x^2-5x-14 = 0$$\n$$(x-7)(x+2) = 0 \\Rightarrow x=7 \\text{ (respins, }>1\\text{) sau } x=-2 \\text{ ✓}$$\n\nVerificare $x=-2$: $\\sqrt{15-6}+(-2) = 3-2 = 1$ ✓\n$$\\boxed{x = -2}$$'
  },
  {
    id: 'ira-031', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical din x plus constantă egal cu x',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{x}+2 = x$.',
    solution: 'Scriem ecuația ca $\\sqrt{x} = x-2$.\n\nD.V.A.: $x \\geq 0$ și $x-2 \\geq 0 \\Rightarrow x \\geq 2$. Domeniu: $x \\geq 2$.\n\nRidicăm la pătrat:\n$$x = (x-2)^2 = x^2-4x+4 \\Rightarrow x^2-5x+4 = 0$$\n$$(x-1)(x-4) = 0 \\Rightarrow x=1 \\text{ (respins, }<2\\text{) sau } x=4 \\text{ ✓}$$\n\nVerificare $x=4$: $\\sqrt{4}+2 = 2+2 = 4$ ✓\n$$\\boxed{x = 4}$$'
  },
  {
    id: 'ira-032', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație irațională rezolvată prin substituție',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $6\\sqrt{x}-x = -16$.',
    solution: 'Scriem ecuația ca $6\\sqrt{x} = x-16$.\n\nD.V.A.: $x \\geq 0$ și $x-16 \\geq 0 \\Rightarrow x \\geq 16$. Domeniu: $x \\geq 16$.\n\nSubstituție $t = \\sqrt{x}$, $t \\geq 4$:\n$$6t = t^2-16 \\Rightarrow t^2-6t-16 = 0 \\Rightarrow (t-8)(t+2) = 0$$\n$t=8$ ✓ (deoarece $8 \\geq 4$) sau $t=-2$ (respins, $<0$).\n\n$\\sqrt{x} = 8 \\Rightarrow x = 64$\n\nVerificare: $6\\cdot 8-64 = 48-64 = -16$ ✓\n$$\\boxed{x = 64}$$'
  },
  {
    id: 'ira-033', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical egal cu expresie liniară pozitivă',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{3-x} = 2x$.',
    solution: 'D.V.A.: $3-x \\geq 0 \\Rightarrow x \\leq 3$ și $2x \\geq 0 \\Rightarrow x \\geq 0$. Domeniu: $x \\in [0,\\, 3]$.\n\nRidicăm la pătrat:\n$$3-x = 4x^2 \\Rightarrow 4x^2+x-3 = 0$$\n$$\\Delta = 1+48 = 49 \\Rightarrow x = \\frac{-1 \\pm 7}{8}$$\n$x_1 = \\dfrac{3}{4}$ ✓ sau $x_2 = -1$ (respins, $<0$).\n\nVerificare $x=\\dfrac{3}{4}$: $\\sqrt{3-\\tfrac{3}{4}} = \\sqrt{\\tfrac{9}{4}} = \\dfrac{3}{2} = 2 \\cdot \\dfrac{3}{4}$ ✓\n$$\\boxed{x = \\dfrac{3}{4}}$$'
  },
  {
    id: 'ira-034', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical minus 2x egal cu 1',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{x+1}-2x = 1$.',
    solution: 'Scriem ecuația ca $\\sqrt{x+1} = 1+2x$.\n\nD.V.A.: $x+1 \\geq 0 \\Rightarrow x \\geq -1$ și $1+2x \\geq 0 \\Rightarrow x \\geq -\\dfrac{1}{2}$. Domeniu: $x \\geq -\\dfrac{1}{2}$.\n\nRidicăm la pătrat:\n$$x+1 = (1+2x)^2 = 1+4x+4x^2 \\Rightarrow 4x^2+3x = 0 \\Rightarrow x(4x+3) = 0$$\n$x=0$ ✓ sau $x=-\\dfrac{3}{4}$ (respins, $<-\\dfrac{1}{2}$).\n\nVerificare $x=0$: $\\sqrt{1}-0 = 1$ ✓\n$$\\boxed{x = 0}$$'
  },
  {
    id: 'ira-035', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical egal cu x — formă cu diferență nulă',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{x+2}-x = 0$.',
    solution: 'Scriem ecuația ca $\\sqrt{x+2} = x$.\n\nD.V.A.: $x+2 \\geq 0 \\Rightarrow x \\geq -2$ și $x \\geq 0$. Domeniu: $x \\geq 0$.\n\nRidicăm la pătrat:\n$$x+2 = x^2 \\Rightarrow x^2-x-2 = 0 \\Rightarrow (x-2)(x+1) = 0$$\n$x=2$ ✓ sau $x=-1$ (respins, $<0$).\n\nVerificare $x=2$: $\\sqrt{4}-2 = 0$ ✓\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'ira-036', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical minus x egal cu constantă negativă',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{x-1}-x = -7$.',
    solution: 'Scriem ecuația ca $\\sqrt{x-1} = x-7$.\n\nD.V.A.: $x-1 \\geq 0 \\Rightarrow x \\geq 1$ și $x-7 \\geq 0 \\Rightarrow x \\geq 7$. Domeniu: $x \\geq 7$.\n\nRidicăm la pătrat:\n$$x-1 = (x-7)^2 = x^2-14x+49 \\Rightarrow x^2-15x+50 = 0$$\n$$(x-5)(x-10) = 0 \\Rightarrow x=5 \\text{ (respins, }<7\\text{) sau } x=10 \\text{ ✓}$$\n\nVerificare $x=10$: $\\sqrt{9}-10 = 3-10 = -7$ ✓\n$$\\boxed{x = 10}$$'
  },
  {
    id: 'ira-037', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical din expresie pătratică egal cu constantă',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{x^2-1} = 2$.',
    solution: 'D.V.A.: $x^2-1 \\geq 0 \\Rightarrow |x| \\geq 1$, adică $x \\leq -1$ sau $x \\geq 1$.\n\nRidicăm la pătrat:\n$$x^2-1 = 4 \\Rightarrow x^2 = 5 \\Rightarrow x = \\pm\\sqrt{5}$$\n\nVerificare: $\\sqrt{(\\pm\\sqrt{5})^2-1} = \\sqrt{5-1} = \\sqrt{4} = 2$ ✓ (ambele valori)\n$$\\boxed{x \\in \\{-\\sqrt{5},\\; \\sqrt{5}\\}}$$'
  },
  {
    id: 'ira-038', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical din polinom pătratic egal cu 1',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{3-2x^2} = 1$.',
    solution: 'D.V.A.: $3-2x^2 \\geq 0 \\Rightarrow x^2 \\leq \\dfrac{3}{2} \\Rightarrow x \\in \\left[-\\dfrac{\\sqrt{6}}{2},\\, \\dfrac{\\sqrt{6}}{2}\\right]$.\n\nRidicăm la pătrat:\n$$3-2x^2 = 1 \\Rightarrow 2x^2 = 2 \\Rightarrow x^2 = 1 \\Rightarrow x = \\pm 1$$\n\nVerificăm că $|{\\pm 1}| = 1 \\leq \\dfrac{\\sqrt{6}}{2} \\approx 1.22$ ✓\n\nVerificare: $\\sqrt{3-2} = \\sqrt{1} = 1$ ✓\n$$\\boxed{x \\in \\{-1,\\; 1\\}}$$'
  },
  {
    id: 'ira-039', categoryId: 'algebra', subcategoryId: 'ec-irationale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Radical egal cu zero — soluție directă',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\sqrt{6x-4} = 0$.',
    solution: 'D.V.A.: $6x-4 \\geq 0 \\Rightarrow x \\geq \\dfrac{2}{3}$.\n\n$\\sqrt{6x-4} = 0 \\Leftrightarrow 6x-4 = 0 \\Rightarrow x = \\dfrac{2}{3}$ ✓\n\nVerificare: $\\sqrt{6 \\cdot \\tfrac{2}{3}-4} = \\sqrt{4-4} = \\sqrt{0} = 0$ ✓\n$$\\boxed{x = \\dfrac{2}{3}}$$'
  },

  /* ============================================================
     ALGEBRĂ — Ecuații exponențiale
     ============================================================ */
  {
    id: 'log-ee-005', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită printr-un determinant',
    statement: 'Fie $D(x) = \\begin{vmatrix} 9^x & 3 \\\\ 27 & 3^{3x} \\end{vmatrix}$. Rezolvați în $\\mathbb{R}$ ecuația $D(x) = 0$.',
    solution: 'Calculăm determinantul:\n$$D(x) = 9^x \\cdot 3^{3x} - 3 \\cdot 27 = 3^{2x} \\cdot 3^{3x} - 81 = 3^{5x} - 3^4$$\n\n$D(x) = 0 \\Rightarrow 3^{5x} = 3^4 \\Rightarrow 5x = 4$\n\n$$\\boxed{x = \\dfrac{4}{5}}$$'
  },
  {
    id: 'log-ee-006', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu substituție — coeficienți de 3',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $3^{x+1} + 6 \\cdot 3^{-x+1} = 29$.',
    solution: 'Scriem $3 \\cdot 3^x + 18 \\cdot 3^{-x} = 29$. Substituție $t = 3^x > 0$:\n$$3t + \\frac{18}{t} = 29 \\Rightarrow 3t^2 - 29t + 18 = 0$$\n$$\\Delta = 841 - 216 = 625 \\Rightarrow t = \\frac{29 \\pm 25}{6}$$\n\n$t_1 = 9 = 3^2 \\Rightarrow x_1 = 2$\n\n$t_2 = \\dfrac{2}{3} \\Rightarrow 3^x = \\dfrac{2}{3} \\Rightarrow x_2 = \\log_3 \\dfrac{2}{3} = \\log_3 2 - 1$\n\n$$\\boxed{x \\in \\left\\{2,\\; \\log_3 2 - 1\\right\\}}$$'
  },
  {
    id: 'log-ee-007', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Reducere la baza 4 — ecuație cu 16 și 0,25',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $16^{1-x} = 0{,}25^{-2x}$.',
    solution: '$16 = 4^2$ și $0{,}25 = \\dfrac{1}{4} = 4^{-1}$:\n$$(4^2)^{1-x} = (4^{-1})^{-2x} \\Rightarrow 4^{2(1-x)} = 4^{2x}$$\n$$2 - 2x = 2x \\Rightarrow 4x = 2$$\n\n$$\\boxed{x = \\dfrac{1}{2}}$$'
  },
  {
    id: 'log-ee-008', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație exponențială omogenă — împărțire la 36ˣ',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $3 \\cdot 16^x + 2 \\cdot 81^x = 5 \\cdot 36^x$.',
    solution: 'Împărțim prin $36^x > 0$:\n$$3\\left(\\frac{16}{36}\\right)^x + 2\\left(\\frac{81}{36}\\right)^x = 5 \\Rightarrow 3\\left(\\frac{4}{9}\\right)^x + 2\\left(\\frac{9}{4}\\right)^x = 5$$\n\nSubstituție $t = \\left(\\dfrac{4}{9}\\right)^x > 0$, deci $\\left(\\dfrac{9}{4}\\right)^x = \\dfrac{1}{t}$:\n$$3t + \\frac{2}{t} = 5 \\Rightarrow 3t^2 - 5t + 2 = 0 \\Rightarrow (3t-2)(t-1) = 0$$\n\n$t = 1 \\Rightarrow \\left(\\dfrac{4}{9}\\right)^x = 1 \\Rightarrow x = 0$\n\n$t = \\dfrac{2}{3} \\Rightarrow \\left(\\dfrac{2}{3}\\right)^{2x} = \\left(\\dfrac{2}{3}\\right)^1 \\Rightarrow 2x = 1 \\Rightarrow x = \\dfrac{1}{2}$\n\n$$\\boxed{x \\in \\left\\{0,\\; \\dfrac{1}{2}\\right\\}}$$'
  },
  {
    id: 'log-ee-009', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Reducere la aceeași bază — 1,25 și 0,8',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $(1{,}25)^{x-1} \\cdot (0{,}8)^{2x-7} = \\dfrac{5}{4}$.',
    solution: '$1{,}25 = \\dfrac{5}{4}$ și $0{,}8 = \\dfrac{4}{5} = \\left(\\dfrac{5}{4}\\right)^{-1}$:\n$$\\left(\\frac{5}{4}\\right)^{x-1} \\cdot \\left(\\frac{5}{4}\\right)^{-(2x-7)} = \\left(\\frac{5}{4}\\right)^1$$\n$$(x-1) - (2x-7) = 1$$\n$$-x + 6 = 1 \\Rightarrow x = 5$$\n\n$$\\boxed{x = 5}$$'
  },
  {
    id: 'log-ee-010', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu baze conjugate',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\left(5+\\sqrt{24}\\right)^x + \\left(5-\\sqrt{24}\\right)^x = 98$.',
    solution: 'Observăm că $(5+\\sqrt{24})(5-\\sqrt{24}) = 25-24 = 1$, deci $5-\\sqrt{24} = (5+\\sqrt{24})^{-1}$.\n\nSubstituție $t = (5+\\sqrt{24})^x > 0$:\n$$t + \\frac{1}{t} = 98 \\Rightarrow t^2 - 98t + 1 = 0 \\Rightarrow t = 49 \\pm 20\\sqrt{6}$$\n\n$\\sqrt{24} = 2\\sqrt{6}$, iar $(5+2\\sqrt{6})^2 = 49+20\\sqrt{6}$ și $(5+2\\sqrt{6})^{-2} = 49-20\\sqrt{6}$.\n\n$t_1 = 49+20\\sqrt{6} = (5+\\sqrt{24})^2 \\Rightarrow x = 2$\n$t_2 = 49-20\\sqrt{6} = (5+\\sqrt{24})^{-2} \\Rightarrow x = -2$\n\n$$\\boxed{x \\in \\{-2,\\; 2\\}}$$'
  },
  {
    id: 'log-ee-011', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație cu exponenți logaritmici — simetrie',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $x^{\\lg(x-3)} + (x-3)^{\\lg x} = 2x^2$.',
    solution: 'D.V.A.: $x > 0$ și $x-3 > 0 \\Rightarrow x > 3$.\n\nObservăm că $x^{\\lg(x-3)} = 10^{\\lg x \\cdot \\lg(x-3)} = (x-3)^{\\lg x}$,\ndeci cei doi termeni din stânga sunt egali:\n$$2 \\cdot x^{\\lg(x-3)} = 2x^2 \\Rightarrow x^{\\lg(x-3)} = x^2$$\n\nLuăm $\\lg$ din ambii membri:\n$$\\lg(x-3) \\cdot \\lg x = 2 \\lg x$$\n\nDeoarece $x > 3 > 1$, avem $\\lg x > 0$, deci împărțim:\n$$\\lg(x-3) = 2 \\Rightarrow x-3 = 100 \\Rightarrow x = 103$$\n\nVerificare: $103^{\\lg 100} + 100^{\\lg 103} = 103^2 + 103^2 = 2 \\cdot 103^2$ ✓\n$$\\boxed{x = 103}$$'
  },
  {
    id: 'log-ee-012', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație cu exponent logaritmic în baza 2',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $x^{\\log_2 x + 4} = 32$.',
    solution: 'D.V.A.: $x > 0$, $x \\neq 1$.\n\nLuăm $\\log_2$ din ambii membri:\n$$(\\log_2 x + 4) \\cdot \\log_2 x = \\log_2 32 = 5$$\n\nSubstituție $t = \\log_2 x$:\n$$t^2 + 4t - 5 = 0 \\Rightarrow (t+5)(t-1) = 0$$\n\n$t = 1 \\Rightarrow x = 2$: $\\;2^{1+4} = 2^5 = 32$ ✓\n$t = -5 \\Rightarrow x = 2^{-5} = \\dfrac{1}{32}$: $\\;\\left(\\dfrac{1}{32}\\right)^{-5+4} = \\left(\\dfrac{1}{32}\\right)^{-1} = 32$ ✓\n\n$$\\boxed{x \\in \\left\\{\\dfrac{1}{32},\\; 2\\right\\}}$$'
  },
  {
    id: 'log-ee-013', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită printr-un determinant de ordinul 2',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\begin{vmatrix} 2^x & 2^{x+1}-2 \\\\ 2^x-1 & 2^x+8 \\end{vmatrix} = 30$.',
    solution: 'Calculăm determinantul. Observăm că $2^{x+1}-2 = 2(2^x-1)$:\n$$D = 2^x(2^x+8) - 2(2^x-1)^2$$\n$$= 2^{2x} + 8 \\cdot 2^x - 2(2^{2x}-2\\cdot 2^x+1)$$\n$$= -2^{2x} + 12 \\cdot 2^x - 2 = 30$$\n$$2^{2x} - 12 \\cdot 2^x + 32 = 0$$\n\nSubstituție $t = 2^x > 0$:\n$$t^2 - 12t + 32 = 0 \\Rightarrow (t-4)(t-8) = 0$$\n$t = 4 = 2^2 \\Rightarrow x = 2$ și $t = 8 = 2^3 \\Rightarrow x = 3$\n\n$$\\boxed{x \\in \\{2,\\; 3\\}}$$'
  },
  {
    id: 'log-ee-014', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Reducere la baza 5 — ecuație cu 0,2 și 25',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $0{,}2^{x+1} = 25^{x-4}$.',
    solution: '$0{,}2 = \\dfrac{1}{5} = 5^{-1}$ și $25 = 5^2$:\n$$(5^{-1})^{x+1} = (5^2)^{x-4} \\Rightarrow 5^{-(x+1)} = 5^{2(x-4)}$$\n$$-(x+1) = 2(x-4)$$\n$$-x-1 = 2x-8 \\Rightarrow 3x = 7$$\n\n$$\\boxed{x = \\dfrac{7}{3}}$$'
  },
  {
    id: 'log-ee-015', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Reducere la aceeași bază — ecuație pătratică în exponent',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\left(\\dfrac{2}{3}\\right)^{2x-4} \\cdot \\left(\\dfrac{9}{4}\\right)^2 = \\left(\\dfrac{8}{27}\\right)^{-x^2}$.',
    solution: '$\\dfrac{9}{4} = \\left(\\dfrac{2}{3}\\right)^{-2}$ și $\\dfrac{8}{27} = \\left(\\dfrac{2}{3}\\right)^3$:\n$$\\left(\\frac{2}{3}\\right)^{2x-4} \\cdot \\left(\\frac{2}{3}\\right)^{-4} = \\left(\\frac{2}{3}\\right)^{-3x^2}$$\n$$\\left(\\frac{2}{3}\\right)^{2x-8} = \\left(\\frac{2}{3}\\right)^{-3x^2}$$\n$$2x - 8 = -3x^2 \\Rightarrow 3x^2 + 2x - 8 = 0$$\n$$\\Delta = 4 + 96 = 100 \\Rightarrow x = \\frac{-2 \\pm 10}{6}$$\n$x_1 = \\dfrac{4}{3}$ și $x_2 = -2$\n\n$$\\boxed{x \\in \\left\\{-2,\\; \\dfrac{4}{3}\\right\\}}$$'
  },
  {
    id: 'log-ee-016', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită prin determinant 2×2 cu baze mixte',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\begin{vmatrix} 4^{x+1} & 3^x \\\\ 13 \\cdot 2^x - 3^{x+2} & 1 \\end{vmatrix} = 0$.',
    solution: 'Calculăm determinantul:\n$$4^{x+1} \\cdot 1 - 3^x(13 \\cdot 2^x - 3^{x+2}) = 0$$\n$$4 \\cdot (2^x)^2 - 13 \\cdot 2^x \\cdot 3^x + 9 \\cdot (3^x)^2 = 0$$\n\nÎmpărțim prin $(3^x)^2 > 0$, cu substituția $t = \\left(\\dfrac{2}{3}\\right)^x > 0$:\n$$4t^2 - 13t + 9 = 0 \\Rightarrow (4t-9)(t-1) = 0$$\n\n$t = 1 \\Rightarrow \\left(\\dfrac{2}{3}\\right)^x = 1 \\Rightarrow x = 0$\n\n$t = \\dfrac{9}{4} = \\left(\\dfrac{3}{2}\\right)^2 = \\left(\\dfrac{2}{3}\\right)^{-2} \\Rightarrow x = -2$\n\n$$\\boxed{x \\in \\{-2,\\; 0\\}}$$'
  },
  {
    id: 'log-ee-017', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $2^{x^2-2x} = 8$.',
    solution: '$8 = 2^3$, deci:\n$$2^{x^2-2x} = 2^3 \\Rightarrow x^2 - 2x = 3$$\n$$x^2 - 2x - 3 = 0 \\Rightarrow (x-3)(x+1) = 0$$\n\n$$\\boxed{x \\in \\{-1,\\; 3\\}}$$'
  },
  {
    id: 'log-ee-018', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită printr-un determinant cu baza 2',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\begin{vmatrix} 3 \\cdot 2^x & 2^x \\\\ 2 & 2 \\end{vmatrix} = 32$.',
    solution: 'Calculăm determinantul:\n$$3 \\cdot 2^x \\cdot 2 - 2^x \\cdot 2 = 6 \\cdot 2^x - 2 \\cdot 2^x = 4 \\cdot 2^x = 32$$\n$$2^x = 8 = 2^3$$\n\n$$\\boxed{x = 3}$$'
  },
  {
    id: 'log-ee-019', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu valoare absolută — baza 5',
    statement: 'Să se rezolve în mulțimea $\\mathbb{R}$ ecuația $5^{|4x-6|} = 25^{3x-4}$.',
    solution: '$25 = 5^2$, deci $5^{|4x-6|} = 5^{2(3x-4)} = 5^{6x-8}$.\n\nNecesar $6x - 8 \\geq 0 \\Rightarrow x \\geq \\dfrac{4}{3}$. Ecuația devine $|4x-6| = 6x-8$.\n\n**Cazul 1:** $x \\geq \\dfrac{3}{2}$: $\\;4x-6 = 6x-8 \\Rightarrow x = 1 < \\dfrac{3}{2}$ — imposibil.\n\n**Cazul 2:** $x < \\dfrac{3}{2}$: $\\;-(4x-6) = 6x-8 \\Rightarrow 10x = 14$\n\n$x = \\dfrac{7}{5}$. Verificare: $\\dfrac{4}{3} \\leq \\dfrac{7}{5} < \\dfrac{3}{2}$ ✓\n\n$$\\boxed{x = \\dfrac{7}{5}}$$'
  },
  {
    id: 'log-ee-020', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație definită prin determinant D(x) — baze 3 și 9',
    statement: 'Fie $D(x) = \\begin{vmatrix} 3^{x-1} & 27 \\\\ 9 & 9^x \\end{vmatrix}$. Rezolvați în $\\mathbb{R}$ ecuația $D(x) = 0$.',
    solution: 'Calculăm determinantul:\n$$D(x) = 3^{x-1} \\cdot 9^x - 27 \\cdot 9 = 3^{x-1} \\cdot 3^{2x} - 3^3 \\cdot 3^2 = 3^{3x-1} - 3^5$$\n\n$D(x) = 0 \\Rightarrow 3^{3x-1} = 3^5 \\Rightarrow 3x - 1 = 5 \\Rightarrow 3x = 6$\n\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'log-ee-021', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită prin determinant — baze 9 și 3',
    statement: 'Să se rezolve în mulțimea $\\mathbb{R}$ ecuația $\\begin{vmatrix} 9^x & -1 \\\\ 2 & 3^x \\end{vmatrix} = 11$.',
    solution: 'Calculăm determinantul:\n$$9^x \\cdot 3^x - (-1) \\cdot 2 = (3^x)^2 \\cdot 3^x + 2 = 3^{3x} + 2 = 11$$\n$$3^{3x} = 9 = 3^2 \\Rightarrow 3x = 2$$\n\n$$\\boxed{x = \\dfrac{2}{3}}$$'
  },
  {
    id: 'log-ee-022', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu valoare absolută — baza 3 și 9',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $3^{|3x-4|} = 9^{2x-2}$.',
    solution: '$9 = 3^2$, deci $3^{|3x-4|} = 3^{2(2x-2)} = 3^{4x-4}$.\n\nNecesar $4x - 4 \\geq 0 \\Rightarrow x \\geq 1$. Ecuația devine $|3x-4| = 4x-4$.\n\n**Cazul 1:** $x \\geq \\dfrac{4}{3}$: $\\;3x-4 = 4x-4 \\Rightarrow x = 0 < \\dfrac{4}{3}$ — imposibil.\n\n**Cazul 2:** $x < \\dfrac{4}{3}$: $\\;-(3x-4) = 4x-4 \\Rightarrow 7x = 8$\n\n$x = \\dfrac{8}{7}$. Verificare: $1 \\leq \\dfrac{8}{7} < \\dfrac{4}{3}$ ✓\n\n$$\\boxed{x = \\dfrac{8}{7}}$$'
  },
  {
    id: 'log-ee-023', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent trigonometric în valoare absolută',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $3^{|\\sin x - 1|} = 9$.',
    solution: '$9 = 3^2$, deci:\n$$3^{|\\sin x - 1|} = 3^2 \\Rightarrow |\\sin x - 1| = 2$$\n\n$\\sin x - 1 = 2 \\Rightarrow \\sin x = 3$ — imposibil ($|\\sin x| \\leq 1$)\n\n$\\sin x - 1 = -2 \\Rightarrow \\sin x = -1 \\Rightarrow x = -\\dfrac{\\pi}{2} + 2k\\pi,\\; k \\in \\mathbb{Z}$\n\n$$\\boxed{x = -\\dfrac{\\pi}{2} + 2k\\pi,\\; k \\in \\mathbb{Z}}$$'
  },
  {
    id: 'log-ee-024', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită prin determinant — coloane identice cu 3^x',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\begin{vmatrix} 3^x & -2 \\\\ 3^x & 4 \\end{vmatrix} = 54$.',
    solution: 'Calculăm determinantul:\n$$3^x \\cdot 4 - (-2) \\cdot 3^x = 4 \\cdot 3^x + 2 \\cdot 3^x = 6 \\cdot 3^x = 54$$\n$$3^x = 9 = 3^2$$\n\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'log-ee-025', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent logaritmic — substituție',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $4^{\\log_9 x} - 6 \\cdot 2^{\\log_9 x} + 2^{\\log_3 27} = 0$.',
    solution: 'Calculăm $2^{\\log_3 27} = 2^{\\log_3 3^3} = 2^3 = 8$.\n\nNotăm $4^{\\log_9 x} = (2^2)^{\\log_9 x} = (2^{\\log_9 x})^2$.\n\nSubstituție $t = 2^{\\log_9 x} > 0$:\n$$t^2 - 6t + 8 = 0 \\Rightarrow (t-2)(t-4) = 0$$\n\n$t = 2 = 2^1 \\Rightarrow \\log_9 x = 1 \\Rightarrow x = 9$\n\n$t = 4 = 2^2 \\Rightarrow \\log_9 x = 2 \\Rightarrow x = 81$\n\n$$\\boxed{x \\in \\{9,\\; 81\\}}$$'
  },
  {
    id: 'log-ee-026', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Reducere la baza 2 — produs cu 8 și rezultat 16',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $8 \\cdot 2^{x-4} = 16$.',
    solution: '$8 = 2^3$ și $16 = 2^4$:\n$$2^3 \\cdot 2^{x-4} = 2^4 \\Rightarrow 2^{x-1} = 2^4 \\Rightarrow x - 1 = 4$$\n\n$$\\boxed{x = 5}$$'
  },
  {
    id: 'log-ee-027', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită prin determinant — baze 2 și 4',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\begin{vmatrix} 2^x & 12 \\\\ 4 & 4^x \\end{vmatrix} = 16$.',
    solution: 'Calculăm determinantul:\n$$2^x \\cdot 4^x - 12 \\cdot 4 = 16$$\n$$2^x \\cdot (2^2)^x - 48 = 16$$\n$$2^{3x} = 64 = 2^6 \\Rightarrow 3x = 6$$\n\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'log-ee-028', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponenți trigonometrici și substituție',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $9^{\\sin^2 x} - 3 \\cdot \\left(\\dfrac{1}{3}\\right)^{\\cos^2 x} = 6$.',
    solution: '$9^{\\sin^2 x} = 3^{2\\sin^2 x}$ și $\\left(\\dfrac{1}{3}\\right)^{\\cos^2 x} = 3^{-\\cos^2 x}$, deci:\n$$3^{2\\sin^2 x} - 3^{1-\\cos^2 x} = 6$$\n\nDeoarece $1 - \\cos^2 x = \\sin^2 x$:\n$$3^{2\\sin^2 x} - 3^{\\sin^2 x} = 6$$\n\nSubstituție $t = 3^{\\sin^2 x} > 0$:\n$$t^2 - t - 6 = 0 \\Rightarrow (t-3)(t+2) = 0$$\n\n$t = 3 \\Rightarrow 3^{\\sin^2 x} = 3^1 \\Rightarrow \\sin^2 x = 1 \\Rightarrow \\sin x = \\pm 1$\n\n$$\\boxed{x = \\dfrac{\\pi}{2} + k\\pi,\\; k \\in \\mathbb{Z}}$$'
  },
  {
    id: 'log-ee-029', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită prin determinant — baza 3, rezultat 29',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\begin{vmatrix} 3^x & -2 \\\\ 1 & 9 \\end{vmatrix} = 29$.',
    solution: 'Calculăm determinantul:\n$$3^x \\cdot 9 - (-2) \\cdot 1 = 9 \\cdot 3^x + 2 = 29$$\n$$9 \\cdot 3^x = 27 \\Rightarrow 3^x = 3 = 3^1$$\n\n$$\\boxed{x = 1}$$'
  },
  {
    id: 'log-ee-030', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită prin determinant — baze 4 și 2',
    statement: 'Să se rezolve în mulțimea $\\mathbb{R}$ ecuația $\\begin{vmatrix} 4^x & 2 \\\\ 3 & 2^x \\end{vmatrix} = 10$.',
    solution: 'Calculăm determinantul:\n$$4^x \\cdot 2^x - 2 \\cdot 3 = 10$$\n$$(2^2)^x \\cdot 2^x - 6 = 10$$\n$$2^{2x} \\cdot 2^x = 2^{3x} = 16 = 2^4 \\Rightarrow 3x = 4$$\n\n$$\\boxed{x = \\dfrac{4}{3}}$$'
  },
  {
    id: 'log-ee-031', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Reducere la aceeași bază — 2/3 și 1,5',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\left(\\dfrac{2}{3}\\right)^{-x} = (1{,}5)^3$.',
    solution: '$1{,}5 = \\dfrac{3}{2} = \\left(\\dfrac{2}{3}\\right)^{-1}$, deci:\n$$\\left(\\frac{2}{3}\\right)^{-x} = \\left(\\frac{2}{3}\\right)^{-3} \\Rightarrow -x = -3$$\n\n$$\\boxed{x = 3}$$'
  },
  {
    id: 'log-ee-032', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Reducere la baza 2 — 1/8 înmulțit cu 4^x',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\dfrac{1}{8} \\cdot 4^x = \\dfrac{1}{16}$.',
    solution: '$\\dfrac{1}{8} = 2^{-3}$, $4^x = 2^{2x}$ și $\\dfrac{1}{16} = 2^{-4}$:\n$$2^{-3} \\cdot 2^{2x} = 2^{-4} \\Rightarrow 2^{2x-3} = 2^{-4} \\Rightarrow 2x - 3 = -4 \\Rightarrow 2x = -1$$\n\n$$\\boxed{x = -\\dfrac{1}{2}}$$'
  },
  {
    id: 'log-ee-033', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponenți zecimali — grupare și raport',
    statement: 'Să se rezolve în mulțimea $\\mathbb{R}$ ecuația $5^{\\lg x} - 3^{\\lg x - 1} = 3^{\\lg x + 1} - 5^{\\lg x - 1}$.',
    solution: 'Notăm $a = 5^{\\lg x}$, $b = 3^{\\lg x}$. Ecuația devine:\n$$a - \\frac{b}{3} = 3b - \\frac{a}{5}$$\n\nAducem $a$ la stânga, $b$ la dreapta:\n$$a + \\frac{a}{5} = 3b + \\frac{b}{3} \\Rightarrow \\frac{6a}{5} = \\frac{10b}{3} \\Rightarrow \\frac{a}{b} = \\frac{10}{3} \\cdot \\frac{5}{6} = \\frac{25}{9}$$\n\n$$\\left(\\frac{5}{3}\\right)^{\\lg x} = \\left(\\frac{5}{3}\\right)^2 \\Rightarrow \\lg x = 2 \\Rightarrow x = 100$$\n\nD.V.A.: $x > 0$ ✓\n\n$$\\boxed{x = 100}$$'
  },
  {
    id: 'log-ee-034', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent fracționar în logaritm',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $2^{\\dfrac{3}{\\log_2 x}} = \\dfrac{1}{64}$.',
    solution: 'D.V.A.: $x > 0$, $x \\neq 1$.\n\n$\\dfrac{1}{64} = 2^{-6}$, deci:\n$$2^{\\frac{3}{\\log_2 x}} = 2^{-6} \\Rightarrow \\frac{3}{\\log_2 x} = -6 \\Rightarrow \\log_2 x = -\\frac{1}{2}$$\n$$x = 2^{-1/2} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$$\n\n$$\\boxed{x = \\dfrac{\\sqrt{2}}{2}}$$'
  },
  {
    id: 'log-ee-035', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent cubic',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $2^{x^3-1} = \\left(\\dfrac{1}{2}\\right)^{1-x}$.',
    solution: '$\\left(\\dfrac{1}{2}\\right)^{1-x} = 2^{-(1-x)} = 2^{x-1}$, deci:\n$$2^{x^3-1} = 2^{x-1} \\Rightarrow x^3 - 1 = x - 1$$\n$$x^3 - x = 0 \\Rightarrow x(x-1)(x+1) = 0$$\n\n$$\\boxed{x \\in \\{-1,\\; 0,\\; 1\\}}$$'
  },
  {
    id: 'log-ee-036', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Calcul de expresie exponențială din condiție dată',
    statement: 'Calculați $E = 2^x + 2^{-x}$, știind că $4^x + 4^{-x} = 23$.',
    solution: 'Observăm că:\n$$(2^x + 2^{-x})^2 = 4^x + 2 \\cdot 2^x \\cdot 2^{-x} + 4^{-x} = (4^x + 4^{-x}) + 2 = 23 + 2 = 25$$\n\nDeoarece $2^x + 2^{-x} > 0$ (suma de termeni pozitivi):\n\n$$\\boxed{E = 2^x + 2^{-x} = 5}$$'
  },
  {
    id: 'log-ee-037', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu bază cosinus',
    statement: 'Rezolvați în mulțimea $\\mathbb{R}$ ecuația $\\left(\\cos\\dfrac{\\pi}{6}\\right)^{2x-2} = 1\\dfrac{7}{9}$.',
    solution: '$\\cos\\dfrac{\\pi}{6} = \\dfrac{\\sqrt{3}}{2}$ și $1\\dfrac{7}{9} = \\dfrac{16}{9}$.\n\n$$\\left(\\frac{\\sqrt{3}}{2}\\right)^{2(x-1)} = \\frac{16}{9}$$\n$$\\left(\\frac{3}{4}\\right)^{x-1} = \\frac{16}{9} = \\left(\\frac{4}{3}\\right)^2 = \\left(\\frac{3}{4}\\right)^{-2}$$\n$$x - 1 = -2$$\n\n$$\\boxed{x = -1}$$'
  },
  {
    id: 'log-ee-038', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu bază sinus',
    statement: 'Să se rezolve în mulțimea $\\mathbb{R}$ ecuația $\\left(\\sin\\dfrac{5\\pi}{6}\\right)^{3x-4} = \\sqrt{8}$.',
    solution: '$\\sin\\dfrac{5\\pi}{6} = \\sin\\left(\\pi - \\dfrac{\\pi}{6}\\right) = \\sin\\dfrac{\\pi}{6} = \\dfrac{1}{2}$.\n\n$\\sqrt{8} = 2\\sqrt{2} = 2^{3/2}$, deci:\n$$\\left(\\frac{1}{2}\\right)^{3x-4} = 2^{3/2} \\Rightarrow 2^{-(3x-4)} = 2^{3/2}$$\n$$-(3x-4) = \\frac{3}{2} \\Rightarrow -3x + 4 = \\frac{3}{2} \\Rightarrow -3x = -\\frac{5}{2}$$\n\n$$\\boxed{x = \\dfrac{5}{6}}$$'
  },
  {
    id: 'log-ee-039', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Reducere la baza 5 — produs 5·25^{2x}',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $5 \\cdot 25^{2x} = 0{,}04$.',
    solution: '$25 = 5^2$ și $0{,}04 = \\dfrac{1}{25} = 5^{-2}$:\n$$5^1 \\cdot (5^2)^{2x} = 5^{-2} \\Rightarrow 5^{4x+1} = 5^{-2}$$\n$$4x + 1 = -2 \\Rightarrow 4x = -3$$\n\n$$\\boxed{x = -\\dfrac{3}{4}}$$'
  },
  {
    id: 'log-ee-040', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație definită prin determinant D(x) — baze 2 și 4',
    statement: 'Fie $D(x) = \\begin{vmatrix} 2^{x-1} & 4 \\\\ 8 & 4^x \\end{vmatrix}$. Rezolvați în $\\mathbb{R}$ ecuația $D(x) = 0$.',
    solution: 'Calculăm determinantul:\n$$D(x) = 2^{x-1} \\cdot 4^x - 4 \\cdot 8 = 2^{x-1} \\cdot 2^{2x} - 32 = 2^{3x-1} - 2^5$$\n\n$D(x) = 0 \\Rightarrow 2^{3x-1} = 2^5 \\Rightarrow 3x - 1 = 5 \\Rightarrow 3x = 6$\n\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'log-ee-041', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent pătratic — soluții întregi',
    statement: 'Determinați soluțiile întregi ale ecuației $125^{x^2} = 25^{x+4}$.',
    solution: '$125 = 5^3$ și $25 = 5^2$:\n$$(5^3)^{x^2} = (5^2)^{x+4} \\Rightarrow 5^{3x^2} = 5^{2x+8}$$\n$$3x^2 = 2x + 8 \\Rightarrow 3x^2 - 2x - 8 = 0$$\n$$\\Delta = 4 + 96 = 100 \\Rightarrow x = \\frac{2 \\pm 10}{6}$$\n\n$x_1 = 2 \\in \\mathbb{Z}$ ✓ și $x_2 = -\\dfrac{4}{3} \\notin \\mathbb{Z}$\n\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'log-ee-042', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Reducere la aceeași bază — 2,5 și 0,4',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $(2{,}5)^{-3x+4} \\cdot (0{,}4)^{5x-2} = \\dfrac{4}{25}$.',
    solution: '$2{,}5 = \\dfrac{5}{2}$ și $0{,}4 = \\dfrac{2}{5} = \\left(\\dfrac{5}{2}\\right)^{-1}$:\n$$\\left(\\frac{5}{2}\\right)^{-3x+4} \\cdot \\left(\\frac{5}{2}\\right)^{-(5x-2)} = \\frac{4}{25}$$\n$$\\left(\\frac{5}{2}\\right)^{-8x+6} = \\left(\\frac{2}{5}\\right)^{-2} \\cdot \\left(\\frac{2}{5}\\right)^0$$\n\n$\\dfrac{4}{25} = \\left(\\dfrac{2}{5}\\right)^2 = \\left(\\dfrac{5}{2}\\right)^{-2}$, deci:\n$$-8x + 6 = -2 \\Rightarrow 8x = 8$$\n\n$$\\boxed{x = 1}$$'
  },
  {
    id: 'log-ee-043', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Reducere la baza 5 — 25 și 1/5',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $25^{x-3} = \\left(\\dfrac{1}{5}\\right)^{-x}$.',
    solution: '$25 = 5^2$ și $\\left(\\dfrac{1}{5}\\right)^{-x} = (5^{-1})^{-x} = 5^x$:\n$$(5^2)^{x-3} = 5^x \\Rightarrow 5^{2x-6} = 5^x$$\n$$2x - 6 = x$$\n\n$$\\boxed{x = 6}$$'
  },
  {
    id: 'log-ee-044', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent radical — substituție',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\left(\\dfrac{4}{25}\\right)^{-x+2} = 2{,}5^{-\\sqrt{x}} \\cdot 0{,}4$.',
    solution: 'D.V.A.: $x \\geq 0$.\n\n$\\dfrac{4}{25} = \\left(\\dfrac{2}{5}\\right)^2$, $2{,}5^{-\\sqrt{x}} = \\left(\\dfrac{5}{2}\\right)^{-\\sqrt{x}} = \\left(\\dfrac{2}{5}\\right)^{\\sqrt{x}}$ și $0{,}4 = \\dfrac{2}{5}$:\n$$\\left(\\frac{2}{5}\\right)^{2(-x+2)} = \\left(\\frac{2}{5}\\right)^{\\sqrt{x}} \\cdot \\left(\\frac{2}{5}\\right)^1$$\n$$-2x + 4 = \\sqrt{x} + 1 \\Rightarrow 2x + \\sqrt{x} - 3 = 0$$\n\nSubstituție $t = \\sqrt{x} \\geq 0$ ($x = t^2$):\n$$2t^2 + t - 3 = 0 \\Rightarrow (2t+3)(t-1) = 0$$\n\n$t = 1$ (acceptat), $t = -\\dfrac{3}{2}$ (respins)\n$$\\sqrt{x} = 1 \\Rightarrow x = 1$$\n\n$$\\boxed{x = 1}$$'
  },
  {
    id: 'log-ee-045', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent pătratic — baza 1/5',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\left(\\dfrac{1}{5}\\right)^{x+3-x^2} - 125 = 0$.',
    solution: '$125 = 5^3 = \\left(\\dfrac{1}{5}\\right)^{-3}$, deci:\n$$\\left(\\frac{1}{5}\\right)^{x+3-x^2} = \\left(\\frac{1}{5}\\right)^{-3} \\Rightarrow x + 3 - x^2 = -3$$\n$$x^2 - x - 6 = 0 \\Rightarrow (x-3)(x+2) = 0$$\n\n$$\\boxed{x \\in \\{-2,\\; 3\\}}$$'
  },
  {
    id: 'log-ee-046', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent pătratic — baza 2',
    statement: 'Determinați soluțiile reale ale ecuației $2^{x^2+3x} = 16$.',
    solution: '$16 = 2^4$, deci:\n$$2^{x^2+3x} = 2^4 \\Rightarrow x^2 + 3x = 4$$\n$$x^2 + 3x - 4 = 0 \\Rightarrow (x+4)(x-1) = 0$$\n\n$$\\boxed{x \\in \\{-4,\\; 1\\}}$$'
  },
  {
    id: 'log-ee-047', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent pătratic — baza 0,5',
    statement: 'Determinați soluțiile reale ale ecuației $(0{,}5)^{-x^2+3} = 0{,}25$.',
    solution: '$0{,}5 = \\dfrac{1}{2}$ și $0{,}25 = \\dfrac{1}{4} = \\left(\\dfrac{1}{2}\\right)^2$:\n$$\\left(\\frac{1}{2}\\right)^{-x^2+3} = \\left(\\frac{1}{2}\\right)^2 \\Rightarrow -x^2 + 3 = 2$$\n$$x^2 = 1$$\n\n$$\\boxed{x \\in \\{-1,\\; 1\\}}$$'
  },
  {
    id: 'log-ee-048', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Reducere la baza 2 — produs cu 8',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $4^{-3x-6} = 2^{-x} \\cdot 8$.',
    solution: '$4 = 2^2$ și $8 = 2^3$:\n$$(2^2)^{-3x-6} = 2^{-x} \\cdot 2^3 \\Rightarrow 2^{-6x-12} = 2^{-x+3}$$\n$$-6x - 12 = -x + 3 \\Rightarrow -5x = 15$$\n\n$$\\boxed{x = -3}$$'
  },
  {
    id: 'log-ee-049', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Reducere la baza 10 — produs 2·5 cu exponent pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $2^{x^2-1} \\cdot 5^{x^2-1} = 0{,}001 \\cdot (10^{x+2})^3$.',
    solution: 'Stânga: $2^{x^2-1} \\cdot 5^{x^2-1} = (2 \\cdot 5)^{x^2-1} = 10^{x^2-1}$.\n\nDreapta: $0{,}001 = 10^{-3}$, deci $10^{-3} \\cdot 10^{3(x+2)} = 10^{3x+3}$.\n\nEcuația devine:\n$$10^{x^2-1} = 10^{3x+3} \\Rightarrow x^2 - 1 = 3x + 3$$\n$$x^2 - 3x - 4 = 0 \\Rightarrow (x-4)(x+1) = 0$$\n\n$$\\boxed{x \\in \\{-1,\\; 4\\}}$$'
  },
  {
    id: 'log-ee-050', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Reducere la baza 2 — fracție cu putere în numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $(0{,}25)^x = \\dfrac{128}{2^{x-1}}$.',
    solution: '$0{,}25 = \\dfrac{1}{4} = 2^{-2}$ și $128 = 2^7$:\n$$2^{-2x} = \\frac{2^7}{2^{x-1}} = 2^{7-(x-1)} = 2^{8-x}$$\n$$-2x = 8 - x \\Rightarrow -x = 8$$\n\n$$\\boxed{x = -8}$$'
  },
  {
    id: 'log-ee-051', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent pătratic — soluții iraționale',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $(0{,}5)^{x^2} \\cdot 2^{2x+3} = 64^{-1}$.',
    solution: '$0{,}5 = \\dfrac{1}{2} = 2^{-1}$ și $64^{-1} = 2^{-6}$:\n$$2^{-x^2} \\cdot 2^{2x+3} = 2^{-6} \\Rightarrow 2^{-x^2+2x+3} = 2^{-6}$$\n$$-x^2 + 2x + 3 = -6 \\Rightarrow x^2 - 2x - 9 = 0$$\n$$\\Delta = 4 + 36 = 40 \\Rightarrow x = \\frac{2 \\pm 2\\sqrt{10}}{2} = 1 \\pm \\sqrt{10}$$\n\n$$\\boxed{x \\in \\{1 - \\sqrt{10},\\; 1 + \\sqrt{10}\\}}$$'
  },
  {
    id: 'log-ee-052', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Reducere la aceeași bază cu raport de logaritmi',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\left(\\dfrac{4}{9}\\right)^x \\cdot \\left(\\dfrac{27}{8}\\right)^{x-1} = \\dfrac{\\lg 4}{\\lg 8}$.',
    solution: '$\\dfrac{\\lg 4}{\\lg 8} = \\dfrac{2\\lg 2}{3\\lg 2} = \\dfrac{2}{3}$.\n\n$\\dfrac{4}{9} = \\left(\\dfrac{2}{3}\\right)^2$ și $\\dfrac{27}{8} = \\left(\\dfrac{3}{2}\\right)^3 = \\left(\\dfrac{2}{3}\\right)^{-3}$:\n$$\\left(\\frac{2}{3}\\right)^{2x} \\cdot \\left(\\frac{2}{3}\\right)^{-3(x-1)} = \\left(\\frac{2}{3}\\right)^1$$\n$$2x - 3(x-1) = 1 \\Rightarrow 2x - 3x + 3 = 1 \\Rightarrow -x = -2$$\n\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'log-ee-053', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație exponențială cu exponent fracționar pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\left(\\dfrac{1}{8}\\right)^{\\frac{2x^2}{3}} = 4^{-x} \\cdot 8^{-4}$.',
    solution: '$\\dfrac{1}{8} = 2^{-3}$, $4 = 2^2$ și $8 = 2^3$:\n$$\\left(2^{-3}\\right)^{\\frac{2x^2}{3}} = 2^{-2x} \\cdot 2^{-12} \\Rightarrow 2^{-2x^2} = 2^{-2x-12}$$\n$$-2x^2 = -2x - 12 \\Rightarrow x^2 - x - 6 = 0$$\n$$(x-3)(x+2) = 0$$\n\n$$\\boxed{x \\in \\{-2,\\; 3\\}}$$'
  },
  {
    id: 'log-ee-054', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Reducere la baza 3/5 cu exponent pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $0{,}6 \\cdot \\left(\\dfrac{25}{9}\\right)^{x^2-12} = \\left(\\dfrac{27}{125}\\right)^3$.',
    solution: '$0{,}6 = \\dfrac{3}{5}$, $\\dfrac{25}{9} = \\left(\\dfrac{5}{3}\\right)^2 = \\left(\\dfrac{3}{5}\\right)^{-2}$ și $\\dfrac{27}{125} = \\left(\\dfrac{3}{5}\\right)^3$:\n$$\\left(\\frac{3}{5}\\right)^1 \\cdot \\left(\\frac{3}{5}\\right)^{-2(x^2-12)} = \\left(\\frac{3}{5}\\right)^9$$\n$$1 - 2(x^2-12) = 9 \\Rightarrow 1 - 2x^2 + 24 = 9$$\n$$2x^2 = 16 \\Rightarrow x^2 = 8$$\n\n$$\\boxed{x \\in \\{-2\\sqrt{2},\\; 2\\sqrt{2}\\}}$$'
  },
  {
    id: 'log-ee-055', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC — Algebră',
    title: 'Suma soluțiilor ecuației exponențiale — baza 5/3',
    statement: 'Să se afle suma soluțiilor reale ale ecuației $\\left(\\dfrac{5}{3}\\right)^{x+1} \\cdot \\left(\\dfrac{9}{25}\\right)^{x^2+2x-11} = \\left(\\dfrac{3}{5}\\right)^{-9}$.',
    solution: '$\\dfrac{9}{25} = \\left(\\dfrac{3}{5}\\right)^2 = \\left(\\dfrac{5}{3}\\right)^{-2}$ și $\\left(\\dfrac{3}{5}\\right)^{-9} = \\left(\\dfrac{5}{3}\\right)^9$:\n$$\\left(\\frac{5}{3}\\right)^{x+1} \\cdot \\left(\\frac{5}{3}\\right)^{-2(x^2+2x-11)} = \\left(\\frac{5}{3}\\right)^9$$\n$$x+1 - 2(x^2+2x-11) = 9$$\n$$-2x^2 - 3x + 23 = 9 \\Rightarrow 2x^2 + 3x - 14 = 0$$\n$$\\Delta = 9 + 112 = 121 \\Rightarrow x = \\frac{-3 \\pm 11}{4}$$\n\n$x_1 = 2$ și $x_2 = -\\dfrac{7}{2}$\n\nSuma soluțiilor: $2 + \\left(-\\dfrac{7}{2}\\right) = \\boxed{-\\dfrac{3}{2}}$'
  },
  {
    id: 'log-ee-056', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Reducere la baza 3 — 9 la putere cu 1/27',
    statement: 'Să se rezolve în $\\mathbb{R}$ ecuația $9^{-4x-5} = 3^{-x} \\cdot \\dfrac{1}{27}$.',
    solution: '$9 = 3^2$ și $\\dfrac{1}{27} = 3^{-3}$:\n$$(3^2)^{-4x-5} = 3^{-x} \\cdot 3^{-3} \\Rightarrow 3^{-8x-10} = 3^{-x-3}$$\n$$-8x - 10 = -x - 3 \\Rightarrow -7x = 7$$\n\n$$\\boxed{x = -1}$$'
  },
  {
    id: 'log-ee-057', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație definită prin determinant D(x) — baze 3 și 9 (exponent mare)',
    statement: 'Fie $D(x) = \\begin{vmatrix} 3^{2x+8} & 27 \\\\ 3 & 9^{x+6} \\end{vmatrix}$. Rezolvați în $\\mathbb{R}$ ecuația $D(x) = 0$.',
    solution: 'Calculăm determinantul:\n$$D(x) = 3^{2x+8} \\cdot 9^{x+6} - 27 \\cdot 3 = 3^{2x+8} \\cdot 3^{2(x+6)} - 3^4$$\n$$= 3^{2x+8+2x+12} - 3^4 = 3^{4x+20} - 3^4$$\n\n$D(x) = 0 \\Rightarrow 3^{4x+20} = 3^4 \\Rightarrow 4x + 20 = 4 \\Rightarrow 4x = -16$\n\n$$\\boxed{x = -4}$$'
  },
  {
    id: 'log-ee-058', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Inecuație exponențială cu exponent pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația $\\left(\\dfrac{9}{2}\\right)^{x^2+x} \\geq \\left(\\dfrac{4}{81}\\right)^{2x-7}$.',
    solution: '$\\dfrac{4}{81} = \\left(\\dfrac{2}{9}\\right)^2 = \\left(\\dfrac{9}{2}\\right)^{-2}$:\n$$\\left(\\frac{9}{2}\\right)^{x^2+x} \\geq \\left(\\frac{9}{2}\\right)^{-2(2x-7)}$$\n\nDeoarece $\\dfrac{9}{2} > 1$, funcția este crescătoare:\n$$x^2 + x \\geq -4x + 14 \\Rightarrow x^2 + 5x - 14 \\geq 0$$\n$$(x+7)(x-2) \\geq 0$$\n\n$$\\boxed{x \\in (-\\infty,\\; -7] \\cup [2,\\; +\\infty)}$$'
  },
  {
    id: 'log-ee-059', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC — Algebră',
    title: 'Ecuație exponențială definită prin determinant — baza 2, termen constant',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația $\\begin{vmatrix} 2^x+16 & 2^x \\\\ 2 & 1 \\end{vmatrix} = 0$.',
    solution: 'Calculăm determinantul:\n$$(2^x+16) \\cdot 1 - 2^x \\cdot 2 = 2^x + 16 - 2 \\cdot 2^x = -2^x + 16 = 0$$\n$$2^x = 16 = 2^4$$\n\n$$\\boxed{x = 4}$$'
  },
  {
    id: 'log-ee-060', categoryId: 'algebra', subcategoryId: 'ec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC — Algebră',
    title: 'Ecuație definită prin determinant D(x) — baze 3 și 9 (versiune 2)',
    statement: 'Fie $D(x) = \\begin{vmatrix} 3^{3x-1} & 3 \\\\ 27 & 9^x \\end{vmatrix}$. Rezolvați în $\\mathbb{R}$ ecuația $D(x) = 0$.',
    solution: 'Calculăm determinantul:\n$$D(x) = 3^{3x-1} \\cdot 9^x - 3 \\cdot 27 = 3^{3x-1} \\cdot 3^{2x} - 3^4 = 3^{5x-1} - 3^4$$\n\n$D(x) = 0 \\Rightarrow 3^{5x-1} = 3^4 \\Rightarrow 5x - 1 = 4 \\Rightarrow 5x = 5$\n\n$$\\boxed{x = 1}$$'
  },

  /* ============================================================
     ALGEBRĂ — Ecuații logaritmice
     ============================================================ */
  {
    id: 'log-el-001', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu substituție exponențială',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_2(6 \\cdot 2^x - 4) = 2x + 1$$',
    solution: '**Domeniu:** $6 \\cdot 2^x - 4 > 0 \\Leftrightarrow 2^x > \\tfrac{2}{3}$, adevărat $\\forall x \\in \\mathbb{R}$.\n\n**Scriem membrul drept ca logaritm:**\n$$2x+1 = \\log_2 2^{2x+1} = \\log_2(2 \\cdot 4^x)$$\n\nEcuația devine $6 \\cdot 2^x - 4 = 2 \\cdot 4^x$. **Notăm** $t = 2^x > 0$:\n$$2t^2 - 6t + 4 = 0 \\Rightarrow t^2 - 3t + 2 = 0 \\Rightarrow (t-1)(t-2) = 0$$\n\n$$t = 1 \\Rightarrow 2^x = 1 \\Rightarrow x = 0 \\qquad t = 2 \\Rightarrow 2^x = 2 \\Rightarrow x = 1$$\n\n$$\\boxed{x \\in \\{0,\\; 1\\}}$$'
  },
  {
    id: 'log-el-002', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație cu logaritmi în baze reciproce',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_5(25x) + \\log_x 5 = 4$$',
    solution: '**Domeniu:** $x > 0$, $x \\neq 1$.\n\n$$\\log_5(25x) = \\log_5 25 + \\log_5 x = 2 + \\log_5 x$$\n\n**Notăm** $t = \\log_5 x$; prin schimbare de bază: $\\log_x 5 = \\dfrac{1}{t}$.\n$$2 + t + \\frac{1}{t} = 4 \\Rightarrow t + \\frac{1}{t} = 2 \\Rightarrow t^2 - 2t + 1 = 0 \\Rightarrow (t-1)^2 = 0$$\n$$t = 1 \\Rightarrow \\log_5 x = 1 \\Rightarrow x = 5 \\quad (5 \\neq 1 \\text{ ✓})$$\n\n$$\\boxed{x = 5}$$'
  },
  {
    id: 'log-el-003', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu fracție și radical',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\lg \\dfrac{\\sqrt{3-x}}{3x+5} = 0$$',
    solution: '**Domeniu:** $3-x > 0$ și $3x+5 > 0$ $\\Rightarrow x \\in \\bigl(-\\tfrac{5}{3},\\, 3\\bigr)$.\n\n$$\\frac{\\sqrt{3-x}}{3x+5} = 10^0 = 1 \\Rightarrow \\sqrt{3-x} = 3x+5$$\n\nCondiție: $3x+5 \\geq 0$ (satisfăcută în domeniu). Ridicăm la pătrat:\n$$3 - x = (3x+5)^2 = 9x^2 + 30x + 25 \\Rightarrow 9x^2 + 31x + 22 = 0$$\n$$\\Delta = 961 - 792 = 169 \\Rightarrow x = \\frac{-31 \\pm 13}{18}$$\n\n$x_1 = -1$ ✓ (în domeniu);\\ $x_2 = -\\dfrac{22}{9} \\approx -2{,}44$ (respins, $3x_2 + 5 < 0$)\n\n$$\\boxed{x = -1}$$'
  },
  {
    id: 'log-el-004', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație cu radical dintr-un logaritm',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\sqrt{\\log_2 x} + \\log_2 \\sqrt{x} = 4$$',
    solution: '**Domeniu:** $\\log_2 x \\geq 0 \\Rightarrow x \\geq 1$.\n\n$$\\log_2 \\sqrt{x} = \\tfrac{1}{2}\\log_2 x$$\n\n**Notăm** $t = \\sqrt{\\log_2 x} \\geq 0$, deci $\\log_2 x = t^2$:\n$$t + \\frac{t^2}{2} = 4 \\Rightarrow t^2 + 2t - 8 = 0 \\Rightarrow (t-2)(t+4) = 0$$\n\n$t = -4$ (respins); $t = 2$:\n$$\\sqrt{\\log_2 x} = 2 \\Rightarrow \\log_2 x = 4 \\Rightarrow \\boxed{x = 16}$$'
  },
  {
    id: 'log-el-005', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație pătratică în logaritm zecimal',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\lg^2(-x) - \\lg\\dfrac{x^2}{10} - 4 = 0$$',
    solution: '**Domeniu:** $-x > 0 \\Rightarrow x < 0$.\n\n$$\\lg\\frac{x^2}{10} = \\lg x^2 - \\lg 10 = 2\\lg(-x) - 1$$\n\n**Notăm** $t = \\lg(-x)$:\n$$t^2 - (2t - 1) - 4 = 0 \\Rightarrow t^2 - 2t - 3 = 0 \\Rightarrow (t-3)(t+1) = 0$$\n\n$t = 3 \\Rightarrow \\lg(-x) = 3 \\Rightarrow x = -1000$\n\n$t = -1 \\Rightarrow \\lg(-x) = -1 \\Rightarrow x = -\\dfrac{1}{10}$\n\n$$\\boxed{x \\in \\left\\{-1000,\\;-\\dfrac{1}{10}\\right\\}}$$'
  },
  {
    id: 'log-el-006', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu diferență de logaritmi',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$1 + \\lg x = \\lg(x+1)$$',
    solution: '**Domeniu:** $x > 0$.\n\n$$1 = \\lg(x+1) - \\lg x = \\lg\\frac{x+1}{x}$$\n$$\\frac{x+1}{x} = 10 \\Rightarrow x + 1 = 10x \\Rightarrow 9x = 1$$\n$$\\boxed{x = \\dfrac{1}{9}}$$'
  },
  {
    id: 'log-el-007', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Sumă de logaritmi în baza 9',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_9(x-6) + \\log_9(2x-3) = 2$$',
    solution: '**Domeniu:** $x - 6 > 0$ și $2x - 3 > 0$ $\\Rightarrow x > 6$.\n\n$$\\log_9[(x-6)(2x-3)] = 2 \\Rightarrow (x-6)(2x-3) = 81$$\n$$2x^2 - 15x + 18 = 81 \\Rightarrow 2x^2 - 15x - 63 = 0$$\n$$\\Delta = 225 + 504 = 729 = 27^2 \\Rightarrow x = \\frac{15 \\pm 27}{4}$$\n\n$x_1 = \\dfrac{21}{2} > 6$ ✓;\\ $x_2 = -3$ (respins)\n\n$$\\boxed{x = \\dfrac{21}{2}}$$'
  },
  {
    id: 'log-el-008', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Diferență de logaritmi egală cu zero',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_3(x+6) - \\log_3(x^2-36) = 0$$',
    solution: '**Domeniu:** $x + 6 > 0$ și $x^2 - 36 > 0$ $\\Rightarrow x > 6$.\n\n$$\\log_3 \\frac{x+6}{x^2-36} = 0 \\Rightarrow \\frac{x+6}{x^2-36} = 1$$\n\nDeoarece $x^2 - 36 = (x-6)(x+6)$, simplificăm cu $x + 6 > 0$:\n$$\\frac{1}{x-6} = 1 \\Rightarrow x - 6 = 1$$\n$$\\boxed{x = 7}$$'
  },
  {
    id: 'log-el-009', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Sumă de logaritmi în baza 2',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_2(x+1) + \\log_2(x-2) = 2$$',
    solution: '**Domeniu:** $x + 1 > 0$ și $x - 2 > 0$ $\\Rightarrow x > 2$.\n\n$$\\log_2[(x+1)(x-2)] = 2 \\Rightarrow (x+1)(x-2) = 4$$\n$$x^2 - x - 2 = 4 \\Rightarrow x^2 - x - 6 = 0 \\Rightarrow (x-3)(x+2) = 0$$\n\n$x = 3 > 2$ ✓;\\ $x = -2$ (respins)\n\n$$\\boxed{x = 3}$$'
  },
  {
    id: 'log-el-010', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu baza variabilă',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_x(4x^2 - 3x) = 3$$',
    solution: '**Domeniu:** $x > 0$, $x \\neq 1$, $4x^2 - 3x > 0 \\Rightarrow x > \\tfrac{3}{4}$.\n\n$$4x^2 - 3x = x^3 \\Rightarrow x^3 - 4x^2 + 3x = 0 \\Rightarrow x(x-1)(x-3) = 0$$\n\n$x = 0$ (respins);\\ $x = 1$ (baza $\\neq 1$, respins);\\ $x = 3$ ✓\n\nVerificare: $\\log_3(36 - 9) = \\log_3 27 = 3$ ✓\n\n$$\\boxed{x = 3}$$'
  },
  {
    id: 'log-el-011', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Sumă de logaritmi în baza 6',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_6(2x-1) + \\log_6(x-6) = 1$$',
    solution: '**Domeniu:** $2x - 1 > 0$ și $x - 6 > 0$ $\\Rightarrow x > 6$.\n\n$$\\log_6[(2x-1)(x-6)] = 1 \\Rightarrow (2x-1)(x-6) = 6$$\n$$2x^2 - 13x + 6 = 6 \\Rightarrow 2x^2 - 13x = 0 \\Rightarrow x(2x-13) = 0$$\n\n$x = 0$ (respins);\\ $x = \\dfrac{13}{2} > 6$ ✓\n\nVerificare: $\\log_6 12 + \\log_6 \\tfrac{1}{2} = \\log_6 6 = 1$ ✓\n\n$$\\boxed{x = \\dfrac{13}{2}}$$'
  },
  {
    id: 'log-el-012', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu fracție și termen dublu',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_3 \\dfrac{x^2}{3} - 2\\log_3(3x^2) = -4$$',
    solution: '**Domeniu:** $x \\neq 0$.\n\nDescompunem fiecare termen:\n$$\\log_3\\frac{x^2}{3} = \\log_3 x^2 - \\log_3 3 = \\log_3 x^2 - 1$$\n$$2\\log_3(3x^2) = 2(\\log_3 3 + \\log_3 x^2) = 2 + 2\\log_3 x^2$$\n\nSubstituim:\n$$(\\log_3 x^2 - 1) - (2 + 2\\log_3 x^2) = -4$$\n$$-\\log_3 x^2 - 3 = -4 \\Rightarrow \\log_3 x^2 = 1$$\n$$x^2 = 3 \\Rightarrow x = \\pm\\sqrt{3}$$\n\nVerificare: $x = \\pm\\sqrt{3} \\neq 0$ ✓\n\n$$\\boxed{x \\in \\{-\\sqrt{3},\\;\\sqrt{3}\\}}$$'
  },

  {
    id: 'log-el-013', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație pătratică în lg cu coeficienți iraționali',
    statement: 'Să se rezolve în $\\mathbb{R}$ ecuația\n$$2\\lg^2 x + \\left(1-\\sqrt{2}\\right)\\lg x^2 = 2\\sqrt{2}$$',
    solution: '**Domeniu:** $x > 0$.\n\nDeoarece $\\lg x^2 = 2\\lg x$, **notăm** $t = \\lg x$:\n$$2t^2 + 2(1-\\sqrt{2})\\,t - 2\\sqrt{2} = 0 \\Rightarrow t^2 + (1-\\sqrt{2})\\,t - \\sqrt{2} = 0$$\n\n$$\\Delta = (1-\\sqrt{2})^2 + 4\\sqrt{2} = 3+2\\sqrt{2} = (1+\\sqrt{2})^2$$\n\n$$t = \\frac{-(1-\\sqrt{2})\\pm(1+\\sqrt{2})}{2}$$\n\n$t_1 = \\sqrt{2} \\Rightarrow \\lg x = \\sqrt{2} \\Rightarrow x = 10^{\\sqrt{2}}$\n\n$t_2 = -1 \\Rightarrow \\lg x = -1 \\Rightarrow x = \\dfrac{1}{10}$\n\n$$\\boxed{x \\in \\left\\{\\dfrac{1}{10},\\; 10^{\\sqrt{2}}\\right\\}}$$'
  },
  {
    id: 'log-el-014', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație cu radical dintr-un logaritm baza 3',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$3\\sqrt{\\log_3 x} - \\log_3(3x) - 1 = 0$$',
    solution: '**Domeniu:** $\\log_3 x \\geq 0 \\Rightarrow x \\geq 1$.\n\n$$\\log_3(3x) = 1 + \\log_3 x$$\n\n**Notăm** $t = \\sqrt{\\log_3 x} \\geq 0$, deci $\\log_3 x = t^2$:\n$$3t - (1+t^2) - 1 = 0 \\Rightarrow t^2 - 3t + 2 = 0 \\Rightarrow (t-1)(t-2) = 0$$\n\n$t = 1 \\Rightarrow \\log_3 x = 1 \\Rightarrow x = 3$\n\n$t = 2 \\Rightarrow \\log_3 x = 4 \\Rightarrow x = 81$\n\n$$\\boxed{x \\in \\{3,\\; 81\\}}$$'
  },
  {
    id: 'log-el-015', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu baza radical din 3',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_{\\sqrt{3}}\\!(x^2 - 5x - 3) = 2$$',
    solution: '**Domeniu:** $x^2 - 5x - 3 > 0$.\n\n$$x^2 - 5x - 3 = (\\sqrt{3})^2 = 3 \\Rightarrow x^2 - 5x - 6 = 0 \\Rightarrow (x-6)(x+1) = 0$$\n\nVerificăm condiția de domeniu:\n\n$x = 6$: $\\;36-30-3 = 3 > 0$ ✓\n\n$x = -1$: $\\;1+5-3 = 3 > 0$ ✓\n\n$$\\boxed{x \\in \\{-1,\\; 6\\}}$$'
  },
  {
    id: 'log-el-016', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Sistem de ecuații logaritmice în baza 3',
    statement: 'Rezolvați în $\\mathbb{R}\\times\\mathbb{R}$ sistemul de ecuații\n$$\\begin{cases} \\log_3 x + \\log_3 y = 2+\\log_3 2 \\\\ \\log_3(x+y) = 2 \\end{cases}$$',
    solution: '**Domeniu:** $x > 0$, $y > 0$, $x+y > 0$.\n\n**Din ecuația a doua:** $\\log_3(x+y) = 2 \\Rightarrow x+y = 9$.\n\n**Din ecuația întâi:**\n$$\\log_3(xy) = 2+\\log_3 2 = \\log_3 9 + \\log_3 2 = \\log_3 18 \\Rightarrow xy = 18$$\n\n$x$ și $y$ sunt rădăcinile ecuației $t^2 - 9t + 18 = 0$:\n$$(t-3)(t-6) = 0 \\Rightarrow t \\in \\{3,\\, 6\\}$$\n\n$$\\boxed{(x,y) \\in \\{(3,\\,6),\\;(6,\\,3)\\}}$$'
  },
  {
    id: 'log-el-017', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu polinom pătratic în baza 2',
    statement: 'Să se rezolve în $\\mathbb{R}$ ecuația\n$$\\log_2(x^2 - 3x + 10) = 3$$',
    solution: '**Domeniu:** $x^2-3x+10 > 0$ ($\\Delta = 9-40 < 0$, deci pozitiv $\\forall x\\in\\mathbb{R}$).\n\n$$x^2 - 3x + 10 = 2^3 = 8 \\Rightarrow x^2 - 3x + 2 = 0 \\Rightarrow (x-1)(x-2) = 0$$\n\n$$\\boxed{x \\in \\{1,\\; 2\\}}$$'
  },
  {
    id: 'log-el-018', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică compusă cu putere de 7',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_3\\!\\sqrt{130 - 7^{\\log_x(6-x)}} = 2$$',
    solution: '**Domeniu:** $x \\in (0,6)\\setminus\\{1\\}$.\n\n**Pasul 1.** Eliminăm radicalul și logaritmul exterior:\n$$\\sqrt{130 - 7^{\\log_x(6-x)}} = 9 \\Rightarrow 7^{\\log_x(6-x)} = 130-81 = 49 = 7^2$$\n\n$$\\Rightarrow \\log_x(6-x) = 2 \\Rightarrow 6-x = x^2$$\n\n**Pasul 2.** Rezolvăm ecuația pătratică:\n$$x^2+x-6=0 \\Rightarrow (x-2)(x+3)=0$$\n\n$x=2 \\in (0,6)\\setminus\\{1\\}$ ✓;\\ $x=-3$ (respins)\n\nVerificare: $\\log_2 4=2$ ✓ și $\\log_3\\sqrt{81}=\\log_3 9=2$ ✓\n\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'log-el-019', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație cu radical dintr-un logaritm baza 2',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$3\\sqrt{\\log_2 x} - \\log_2(8x) + 1 = 0$$',
    solution: '**Domeniu:** $\\log_2 x \\geq 0 \\Rightarrow x \\geq 1$.\n\n$$\\log_2(8x) = 3+\\log_2 x$$\n\n**Notăm** $t = \\sqrt{\\log_2 x} \\geq 0$, deci $\\log_2 x = t^2$:\n$$3t-(3+t^2)+1=0 \\Rightarrow t^2-3t+2=0 \\Rightarrow (t-1)(t-2)=0$$\n\n$t=1 \\Rightarrow \\log_2 x=1 \\Rightarrow x=2$\n\n$t=2 \\Rightarrow \\log_2 x=4 \\Rightarrow x=16$\n\n$$\\boxed{x \\in \\{2,\\; 16\\}}$$'
  },
  {
    id: 'log-el-020', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu radical în argument',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$0{,}5\\,\\lg(8-x) = \\lg\\!\\left(1+\\sqrt{x+5}\\right)$$',
    solution: '**Domeniu:** $8-x > 0$ și $x+5 \\geq 0$ $\\Rightarrow x \\in [-5,\\,8)$.\n\n$$\\lg\\sqrt{8-x} = \\lg(1+\\sqrt{x+5}) \\Rightarrow \\sqrt{8-x} = 1+\\sqrt{x+5}$$\n\n**Notăm** $u = \\sqrt{x+5} \\geq 0$, deci $x = u^2-5$:\n$$\\sqrt{13-u^2} = 1+u$$\n\nRidicăm la pătrat (ambii membri $\\geq 0$ ✓):\n$$13-u^2 = 1+2u+u^2 \\Rightarrow 2u^2+2u-12=0 \\Rightarrow (u+3)(u-2)=0$$\n\n$u=-3$ (respins);\\ $u=2 \\Rightarrow x=4-5=-1$\n\nVerificare: $0{,}5\\,\\lg 9 = \\lg 3$ și $\\lg(1+2)=\\lg 3$ ✓\n\n$$\\boxed{x = -1}$$'
  },
  {
    id: 'log-el-021', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu termen exponențial mixt',
    statement: 'Să se rezolve în $\\mathbb{R}$ ecuația\n$$\\lg\\!\\left(3\\cdot 5^x+24\\cdot 20^x\\right) = x+\\lg 18$$',
    solution: '**Domeniu:** $3\\cdot 5^x+24\\cdot 20^x > 0$ (adevărat $\\forall x\\in\\mathbb{R}$).\n\n$$\\lg(3\\cdot 5^x+24\\cdot 20^x) = \\lg(18\\cdot 10^x)$$\n$$\\Rightarrow 3\\cdot 5^x+24\\cdot 20^x = 18\\cdot 10^x$$\n\nÎmpărțim prin $5^x$:\n$$3+24\\cdot 4^x = 18\\cdot 2^x$$\n\n**Notăm** $t = 2^x > 0$:\n$$24t^2-18t+3=0 \\Rightarrow 8t^2-6t+1=0 \\Rightarrow (4t-1)(2t-1)=0$$\n\n$t=\\dfrac{1}{4} \\Rightarrow 2^x=2^{-2} \\Rightarrow x=-2$\n\n$t=\\dfrac{1}{2} \\Rightarrow 2^x=2^{-1} \\Rightarrow x=-1$\n\n$$\\boxed{x \\in \\{-2,\\;-1\\}}$$'
  },
  {
    id: 'log-el-022', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică zecimală cu polinom pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\lg(x^2-x+8)=1$$',
    solution: '**Domeniu:** $x^2-x+8>0$ ($\\Delta=1-32<0$, deci pozitiv $\\forall x\\in\\mathbb{R}$).\n\n$$x^2-x+8=10 \\Rightarrow x^2-x-2=0 \\Rightarrow (x-2)(x+1)=0$$\n\n$$\\boxed{x \\in \\{-1,\\; 2\\}}$$'
  },
  {
    id: 'log-el-023', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Aflarea lui x din relație cu proprietăți de logaritmi',
    statement: 'Să se afle $x$, știind că\n$$\\log_5 x = 2\\cdot\\log_5 3+\\frac{1}{2}\\cdot\\log_5 49-\\frac{1}{3}\\cdot\\log_5 27$$',
    solution: 'Aplicăm proprietățile logaritmilor:\n$$2\\log_5 3 = \\log_5 9,\\qquad \\frac{1}{2}\\log_5 49 = \\log_5 7,\\qquad \\frac{1}{3}\\log_5 27 = \\log_5 3$$\n\n$$\\log_5 x = \\log_5 9+\\log_5 7-\\log_5 3 = \\log_5\\frac{9\\cdot 7}{3} = \\log_5 21$$\n\n$$\\boxed{x = 21}$$'
  },
  {
    id: 'log-el-024', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație pătratică în log baza 3 cu argument negativ',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_3^2(-x) - 2\\log_3\\!\\left(\\dfrac{x^2}{27}\\right) - 6 = 0$$',
    solution: '**Domeniu:** $-x > 0 \\Rightarrow x < 0$.\n\nDeoarece $x < 0$, $x^2 = (-x)^2$, deci:\n$$\\log_3\\frac{x^2}{27} = \\log_3(-x)^2 - \\log_3 27 = 2\\log_3(-x) - 3$$\n\n**Notăm** $t = \\log_3(-x)$:\n$$t^2 - 2(2t-3) - 6 = 0 \\Rightarrow t^2 - 4t = 0 \\Rightarrow t(t-4) = 0$$\n\n$t = 0 \\Rightarrow -x = 1 \\Rightarrow x = -1$\n\n$t = 4 \\Rightarrow -x = 81 \\Rightarrow x = -81$\n\nVerificare:\n\n$x=-1$: $\\;0^2 - 2\\log_3\\!\\tfrac{1}{27} - 6 = 6 - 6 = 0$ ✓\n\n$x=-81$: $\\;4^2 - 2\\log_3 243 - 6 = 16 - 10 - 6 = 0$ ✓\n\n$$\\boxed{x \\in \\{-81,\\; -1\\}}$$'
  },
  {
    id: 'log-el-025', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație cu modulul logaritmului natural',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\ln^2 x + 2|\\ln x| - 3 = 0$$',
    solution: '**Domeniu:** $x > 0$.\n\n**Notăm** $u = |\\ln x| \\geq 0$, deci $\\ln^2 x = u^2$:\n$$u^2 + 2u - 3 = 0 \\Rightarrow (u+3)(u-1) = 0$$\n\n$u = -3$ (respins, $u \\geq 0$);\\ $u = 1$:\n$$|\\ln x| = 1 \\Rightarrow \\ln x = 1 \\text{ sau } \\ln x = -1$$\n$$x = e \\qquad x = e^{-1} = \\frac{1}{e}$$\n\nAmbele $> 0$ ✓\n\n$$\\boxed{x \\in \\left\\{\\dfrac{1}{e},\\; e\\right\\}}$$'
  },
  {
    id: 'log-el-026', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Sumă de logaritmi în baza 2 egală cu 1',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_2(x-1) + \\log_2(x-2) = 1$$',
    solution: '**Domeniu:** $x - 1 > 0$ și $x - 2 > 0$ $\\Rightarrow x > 2$.\n\n$$\\log_2[(x-1)(x-2)] = 1 \\Rightarrow (x-1)(x-2) = 2$$\n$$x^2 - 3x + 2 = 2 \\Rightarrow x^2 - 3x = 0 \\Rightarrow x(x-3) = 0$$\n\n$x = 0$ (respins);\\ $x = 3 > 2$ ✓\n\n$$\\boxed{x = 3}$$'
  },
  {
    id: 'log-el-027', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică ce se reduce la pătratică',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_3(x+2) = 2\\log_3 x$$',
    solution: '**Domeniu:** $x + 2 > 0$ și $x > 0$ $\\Rightarrow x > 0$.\n\n$$\\log_3(x+2) = \\log_3 x^2 \\Rightarrow x+2 = x^2$$\n$$x^2 - x - 2 = 0 \\Rightarrow (x-2)(x+1) = 0$$\n\n$x = 2 > 0$ ✓;\\ $x = -1$ (respins)\n\n$$\\boxed{x = 2}$$'
  },
  {
    id: 'log-el-028', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu baza variabilă x',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_x(-3x+4) = 2$$',
    solution: '**Domeniu:** $x > 0$, $x \\neq 1$, $-3x+4 > 0 \\Rightarrow x < \\dfrac{4}{3}$.\n\nDomeniu: $x \\in \\left(0,\\,\\dfrac{4}{3}\\right)$, $x \\neq 1$.\n\n$$-3x+4 = x^2 \\Rightarrow x^2+3x-4 = 0 \\Rightarrow (x+4)(x-1) = 0$$\n\n$x = -4$ (respins, $\\notin$ domeniu)\n\n$x = 1$ (respins, baza $\\neq 1$)\n\n$$\\boxed{x \\in \\emptyset}$$'
  },
  {
    id: 'log-el-029', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu baza x−1',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_{x-1}(x+19) = 2$$',
    solution: '**Domeniu:** $x-1 > 0 \\Rightarrow x > 1$, $x-1 \\neq 1 \\Rightarrow x \\neq 2$.\n\n$$x+19 = (x-1)^2 = x^2-2x+1 \\Rightarrow x^2-3x-18 = 0 \\Rightarrow (x-6)(x+3) = 0$$\n\n$x = 6 > 1$, $x \\neq 2$ ✓\n\n$x = -3$ (respins, $\\notin$ domeniu)\n\nVerificare: $\\log_5 25 = \\log_5 5^2 = 2$ ✓\n\n$$\\boxed{x = 6}$$'
  },
  {
    id: 'log-el-030', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică baza 3 cu argument pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_3(x^2-1) = 1$$',
    solution: '**Domeniu:** $x^2-1 > 0 \\Rightarrow |x| > 1$, adică $x < -1$ sau $x > 1$.\n\n$$x^2-1 = 3^1 = 3 \\Rightarrow x^2 = 4 \\Rightarrow x = \\pm 2$$\n\nAmbele satisfac $|x| > 1$ ✓\n\nVerificare: $\\log_3(4-1) = \\log_3 3 = 1$ ✓\n\n$$\\boxed{x \\in \\{-2,\\; 2\\}}$$'
  },
  {
    id: 'log-el-031', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică baza 5 cu argument pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_5(x^2+1) = 1$$',
    solution: '**Domeniu:** $x^2+1 > 0$ (adevărat $\\forall x \\in \\mathbb{R}$).\n\n$$x^2+1 = 5^1 = 5 \\Rightarrow x^2 = 4 \\Rightarrow x = \\pm 2$$\n\nVerificare: $\\log_5(4+1) = \\log_5 5 = 1$ ✓\n\n$$\\boxed{x \\in \\{-2,\\; 2\\}}$$'
  },
  {
    id: 'log-el-032', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu baza radical din 6',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_{\\sqrt{6}}(x^2-5) = 2$$',
    solution: '**Domeniu:** $x^2-5 > 0 \\Rightarrow |x| > \\sqrt{5}$.\n\n$$x^2-5 = (\\sqrt{6})^2 = 6 \\Rightarrow x^2 = 11 \\Rightarrow x = \\pm\\sqrt{11}$$\n\n$\\sqrt{11} > \\sqrt{5}$ ✓\n\n$$\\boxed{x \\in \\{-\\sqrt{11},\\; \\sqrt{11}\\}}$$'
  },
  {
    id: 'log-el-033', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică baza 1/2 fără soluție reală',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_{\\frac{1}{2}}(x^2+1) = 2$$',
    solution: '**Domeniu:** $x^2+1 > 0$ (adevărat $\\forall x \\in \\mathbb{R}$).\n\n$$x^2+1 = \\left(\\tfrac{1}{2}\\right)^2 = \\frac{1}{4} \\Rightarrow x^2 = -\\frac{3}{4}$$\n\nEcuația nu are soluție reală deoarece $x^2 \\geq 0$.\n\n$$\\boxed{x \\in \\emptyset}$$'
  },
  {
    id: 'log-el-034', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică baza 1/2 cu exponent negativ',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\log_{\\frac{1}{2}}(x^2-4x-1) = -2$$',
    solution: '**Domeniu:** $x^2-4x-1 > 0$; rădăcini: $x = 2 \\pm \\sqrt{5}$.\n\nDomeniu: $x < 2-\\sqrt{5}$ sau $x > 2+\\sqrt{5}$.\n\n$$x^2-4x-1 = \\left(\\tfrac{1}{2}\\right)^{-2} = 4 \\Rightarrow x^2-4x-5 = 0 \\Rightarrow (x-5)(x+1) = 0$$\n\n$x = 5 > 2+\\sqrt{5} \\approx 4{,}24$ ✓\n\n$x = -1 < 2-\\sqrt{5} \\approx -0{,}24$ ✓\n\nVerificare: $25-20-1 = 4 = \\left(\\tfrac{1}{2}\\right)^{-2}$ ✓;\\ $1+4-1 = 4$ ✓\n\n$$\\boxed{x \\in \\{-1,\\; 5\\}}$$'
  },

  {
    id: 'log-el-035', categoryId: 'algebra', subcategoryId: 'ec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'Culegere de matematică, clasa a XI-a',
    title: 'Ecuație logaritmică cu pătrat de logaritm și termen dublu',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$2\\log_2 x^2 + \\log_2^2(-x) = 12$$',
    solution: '**Domeniu:** $x^2 > 0$ (mereu) și $-x > 0 \\Rightarrow x < 0$.\n\nFie $t = \\log_2(-x)$. Deoarece $x < 0$: $\\log_2 x^2 = \\log_2(-x)^2 = 2\\log_2(-x) = 2t$.\n\nSubstituim:\n$$2 \\cdot 2t + t^2 = 12 \\Rightarrow t^2 + 4t - 12 = 0 \\Rightarrow (t+6)(t-2) = 0$$\n\n$t = 2 \\Rightarrow \\log_2(-x) = 2 \\Rightarrow -x = 4 \\Rightarrow x = -4$ ✓\n\n$t = -6 \\Rightarrow \\log_2(-x) = -6 \\Rightarrow -x = \\dfrac{1}{64} \\Rightarrow x = -\\dfrac{1}{64}$ ✓\n\n$$\\boxed{x \\in \\left\\{-4,\\;-\\dfrac{1}{64}\\right\\}}$$'
  },

  /* ============================================================
     ALGEBRĂ — Inecuații iraționale
     ============================================================ */
  {
    id: 'ira-in-001', categoryId: 'algebra', subcategoryId: 'inec-irationale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Inecuație irațională cu necunoscuta și în afara radicalului',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\sqrt{2+x} \\ge x$$',
    solution: '**Pasul 1.** Obținerea totalității de sisteme.\nRadicalul există când $2 + x \\ge 0$. Cum $\\sqrt{2+x} \\ge 0$, deosebim două cazuri după semnul membrului drept.\nDacă $x < 0$, membrul drept este negativ, iar radicalul (acolo unde există) este nenegativ, deci inegalitatea este adevărată pentru orice $x$ cu $2 + x \\ge 0$. Primul sistem este\n$$\\left\\{\\begin{aligned} x &< 0 \\\\ 2 + x &\\ge 0 \\end{aligned}\\right.$$\nDacă $x \\ge 0$, ambii membri sunt nenegativi, deci putem ridica la pătrat, iar condiția $2 + x \\ge 0$ este îndeplinită de la sine. Al doilea sistem este\n$$\\left\\{\\begin{aligned} x &\\ge 0 \\\\ 2 + x &\\ge x^2 \\end{aligned}\\right.$$\nSoluția inecuației este reuniunea soluțiilor celor două sisteme.\n\n**Pasul 2.** Rezolvarea inecuației $2 + x \\ge x^2$.\nO aducem la forma $x^2 - x - 2 \\le 0$. Calculăm discriminantul și rădăcinile:\n$$\\Delta = (-1)^2 - 4 \\cdot 1 \\cdot (-2) = 9, \\qquad x_1 = \\frac{1 - 3}{2} = -1, \\qquad x_2 = \\frac{1 + 3}{2} = 2$$\nCoeficientul lui $x^2$ este pozitiv, deci trinomul este $\\le 0$ între rădăcini: $x \\in [-1; 2]$.\n\n**Pasul 3.** Obținerea răspunsului.\nPrimul sistem dă $x \\in [-2; 0)$. În al doilea sistem avem $x \\ge 0$ și $x \\in [-1; 2]$, deci $x \\in [0; 2]$. Reunim:\n$$[-2; 0) \\cup [0; 2] = [-2; 2]$$\n\n$$\\boxed{[-2; 2]}$$',
    barem: [
      { descriere: "Obținerea totalității de sisteme: $x < 0$ și $2 + x \\ge 0$, sau $x \\ge 0$ și $2 + x \\ge x^2$ (câte 2 p. pentru fiecare sistem)", puncte_maxime: 4, explicatie: "Separăm analiza după semnul membrului drept $x$. Pentru $x < 0$, radicalul există dacă $2+x \\ge 0$ și este nenegativ, deci inecuația are loc:\n$$\\left\\{\\begin{aligned} x &< 0 \\\\ 2 + x &\\ge 0 \\end{aligned}\\right.$$\nPentru $x \\ge 0$, ridicăm la pătrat ambii membri nenegativi și obținem:\n$$\\left\\{\\begin{aligned} x &\\ge 0 \\\\ 2 + x &\\ge x^2 \\end{aligned}\\right.$$" },
      { descriere: "Rezolvarea inecuației $2 + x \\ge x^2$", puncte_maxime: 2, explicatie: "Scădem $2 + x$ din ambii membri și obținem $x^2 - x - 2 \\le 0$. Calculăm discriminantul $\\Delta = b^2 - 4ac$:\n$$\\begin{aligned} \\Delta &= (-1)^2 - 4 \\cdot 1 \\cdot (-2) \\\\ &= 1 + 8 \\\\ &= 9 \\end{aligned}$$\nAflăm rădăcinile ecuației $x^2 - x - 2 = 0$:\n$$\\begin{aligned} x_1 &= \\tfrac{1 - 3}{2} = -1 \\\\ x_2 &= \\tfrac{1 + 3}{2} = 2 \\end{aligned}$$\nTrinomul are valori negative sau nule între rădăcini, deci $x \\in [-1; 2]$." },
      { descriere: "Obținerea răspunsului corect: $\\boxed{[-2; 2]}$", puncte_maxime: 2, explicatie: "Rezolvăm inecuația $2 + x \\ge 0$ și obținem $x \\ge -2$. Soluția primului sistem este:\n$$[-2; \\infty) \\cap (-\\infty; 0) = [-2; 0)$$\nSoluția celui de-al doilea sistem este intersecția:\n$$[0; \\infty) \\cap [-1; 2] = [0; 2]$$\nReunim soluțiile celor două sisteme:\n$$[-2; 0) \\cup [0; 2] = [-2; 2]$$" }
    ]
  },
  {
    id: 'ira-in-002', categoryId: 'algebra', subcategoryId: 'inec-irationale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Inecuație irațională cu factor trigonometric',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\left(\\sqrt{4 - x^2} - x\\right)(1 + \\sin x) \\le 0$$',
    solution: '**Pasul 1.** Obținerea $x \\in [-2; 2]$.\nRadicalul există când $4 - x^2 \\ge 0$, adică $x^2 \\le 4$, deci $-2 \\le x \\le 2$. Inecuația se rezolvă numai pe $[-2; 2]$.\n\n**Pasul 2.** Obținerea $1 + \\sin x \\ge 0$.\nPentru orice $x$ avem $-1 \\le \\sin x \\le 1$, deci $1 + \\sin x \\ge 0$, iar factorul se anulează numai când $\\sin x = -1$. Un produs cu un factor nenegativ este $\\le 0$ în două situații: acel factor este $0$, sau celălalt factor este $\\le 0$.\n\n**Pasul 3.** Obținerea și rezolvarea inecuației $\\sqrt{4 - x^2} - x \\le 0$.\nAceasta revine la $\\sqrt{4 - x^2} \\le x$. Membrul stâng este nenegativ, deci trebuie $x \\ge 0$. Atunci ambii membri sunt nenegativi și putem ridica la pătrat:\n$$4 - x^2 \\le x^2 \\quad\\Leftrightarrow\\quad x^2 \\ge 2$$\nCum $x \\ge 0$, obținem $x \\ge \\sqrt{2}$. Împreună cu $x \\le 2$ rezultă $x \\in [\\sqrt{2}; 2]$.\n\n**Pasul 4.** Rezolvarea pe $[-2; 2]$ a ecuației $1 + \\sin x = 0$.\nDin $\\sin x = -1$ obținem $x = -\\frac{\\pi}{2} + 2k\\pi$, cu $k \\in \\mathbb{Z}$. Verificăm care valori sunt în $[-2; 2]$:\n$$k = 0:\\ -\\frac{\\pi}{2} \\approx -1{,}57 \\in [-2; 2], \\qquad k = 1:\\ \\frac{3\\pi}{2} \\approx 4{,}71 > 2, \\qquad k = -1:\\ -\\frac{5\\pi}{2} \\approx -7{,}85 < -2$$\nDeci pe $[-2; 2]$ ecuația are singura soluție $x = -\\frac{\\pi}{2}$.\n\n**Pasul 5.** Obținerea răspunsului.\nSoluțiile sunt cele din pasul 3 și cea din pasul 4:\n$$\\boxed{\\left[\\sqrt{2}; 2\\right] \\cup \\left\\{-\\frac{\\pi}{2}\\right\\}}$$',
    barem: [
      { descriere: "Obținerea $x \\in [-2; 2]$", puncte_maxime: 1, explicatie: "Punem condiția ca expresia de sub radicalul de ordin par să fie nenegativă:\n$$4 - x^2 \\ge 0$$\nRezolvăm inecuația prin trecere la valoare absolută:\n$$\\begin{aligned} x^2 &\\le 4 \\\\ |x| &\\le 2 \\end{aligned}$$\nObținem domeniul admisibil al inecuației $x \\in [-2; 2]$." },
      { descriere: "Obținerea $1 + \\sin x \\ge 0$", puncte_maxime: 2, explicatie: "Pentru orice număr real $x$, funcția sinus ia valori în intervalul $[-1; 1]$:\n$$-1 \\le \\sin x \\le 1$$\nAdunăm 1 în toți membrii acestei duble inegalități:\n$$\\begin{aligned} -1 + 1 &\\le 1 + \\sin x \\le 1 + 1 \\\\ 0 &\\le 1 + \\sin x \\le 2 \\end{aligned}$$\nDeoarece factorul $1 + \\sin x \\ge 0$, produsul este mai mic sau egal cu zero dacă factorul este 0 sau dacă celălalt factor este nepozitiv." },
      { descriere: "Obținerea și rezolvarea inecuației $\\sqrt{4 - x^2} - x \\le 0$", puncte_maxime: 2, explicatie: "Trecem termenul $x$ în membrul drept:\n$$\\sqrt{4 - x^2} \\le x$$\nDeoarece radicalul este nenegativ, este necesar ca $x \\ge 0$. Ridicăm ambii membri la pătrat:\n$$\\begin{aligned} 4 - x^2 &\\le x^2 \\\\ 2x^2 &\\ge 4 \\\\ x^2 &\\ge 2 \\end{aligned}$$\nFiindcă $x \\ge 0$, obținem $x \\ge \\sqrt{2}$. Intersectăm cu domeniul $x \\in [-2; 2]$ și obținem:\n$$x \\in [\\sqrt{2}; 2]$$" },
      { descriere: "Rezolvarea pe $[-2; 2]$ a ecuației $1 + \\sin x = 0$", puncte_maxime: 2, explicatie: "Scădem 1 din ambii membri ai ecuației $1 + \\sin x = 0$ și obținem:\n$$\\sin x = -1$$\nSoluția generală a acestei ecuații este:\n$$x = -\\frac{\\pi}{2} + 2k\\pi, \\quad k \\in \\mathbb{Z}$$\nVerificăm care valori ale lui $k$ produc soluții în intervalul $[-2; 2]$:\n$$\\begin{aligned} k = 0 &\\Rightarrow x = -\\tfrac{\\pi}{2} \\approx -1{,}57 \\in [-2; 2] \\\\ k = 1 &\\Rightarrow x = \\tfrac{3\\pi}{2} \\approx 4{,}71 > 2 \\\\ k = -1 &\\Rightarrow x = -\\tfrac{5\\pi}{2} \\approx -7{,}85 < -2 \\end{aligned}$$\nSingura soluție convenabilă este:\n$$x = -\\frac{\\pi}{2}$$" },
      { descriere: "Obținerea răspunsului corect: $\\boxed{\\left[\\sqrt{2}; 2\\right] \\cup \\left\\{-\\frac{\\pi}{2}\\right\\}}$", puncte_maxime: 1, explicatie: "Reunim soluțiile obținute din cele două cazuri posibile ale inecuației.\nSoluția finală este reuniunea dintre intervalul obținut la pasul 3 și mulțimea cu un singur element de la pasul 4:\n$$x \\in \\left[\\sqrt{2}; 2\\right] \\cup \\left\\{-\\frac{\\pi}{2}\\right\\}$$" }
    ]
  },

  /* ============================================================
     ALGEBRĂ — Inecuații exponențiale
     ============================================================ */
  {
    id: 'exp-in-001', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Inecuație exponențială în mulțimea numerelor naturale',
    statement: 'Rezolvați în $\\mathbb{N}$ inecuația\n$$100^{2-x} > 0{,}001$$',
    solution: '**Pasul 1.** Scrierea lui $100^{2-x}$ ca putere a lui $10$.\nCum $100 = 10^2$ și $(a^m)^n = a^{mn}$, obținem\n$$100^{2-x} = \\left(10^2\\right)^{2-x} = 10^{2(2-x)} = 10^{4-2x}$$\n\n**Pasul 2.** Scrierea lui $0{,}001$ ca putere a lui $10$.\n$$0{,}001 = \\frac{1}{1000} = \\frac{1}{10^3} = 10^{-3}$$\n\n**Pasul 3.** Obținerea inecuației în exponenți.\nInecuația devine $10^{4-2x} > 10^{-3}$. Baza $10$ este mai mare decât $1$, deci funcția exponențială este crescătoare și păstrăm sensul inegalității:\n$$4 - 2x > -3$$\n\n**Pasul 4.** Rezolvarea în $\\mathbb{N}$.\nScădem $4$ din ambii membri: $-2x > -7$. Împărțim la $-2$ și schimbăm sensul inegalității: $x < \\frac{7}{2} = 3{,}5$. Numerele naturale mai mici decât $3{,}5$ sunt $0, 1, 2, 3$.\n\n$$\\boxed{\\{0, 1, 2, 3\\}}$$',
    barem: [
      { descriere: "$100^{2-x} = 10^{4-2x}$", puncte_maxime: 2, explicatie: "Scriem baza $100$ ca $10^2$ și aplicăm formula puterilor $(a^m)^n = a^{mn}$:\n$$\\begin{aligned} &100^{2-x} \\\\ &= (10^2)^{2-x} \\\\ &= 10^{2(2-x)} \\\\ &= 10^{4-2x} \\end{aligned}$$" },
      { descriere: "$0{,}001 = 10^{-3}$", puncte_maxime: 2, explicatie: "Scriem numărul zecimal $0{,}001$ ca fracție ordinară și apoi ca putere cu exponent negativ:\n$$\\begin{aligned} &0{,}001 \\\\ &= \\frac{1}{1000} \\\\ &= \\frac{1}{10^3} \\\\ &= 10^{-3} \\end{aligned}$$" },
      { descriere: "Obținerea inecuației $4 - 2x > -3$", puncte_maxime: 2, explicatie: "Substituim $100^{2-x}$ cu $10^{4-2x}$ și $0{,}001$ cu $10^{-3}$ în inecuația inițială:\n$$10^{4-2x} > 10^{-3}$$\nDeoarece baza $10 > 1$, funcția exponențială este crescătoare, deci păstrăm sensul inegalității:\n$$4 - 2x > -3$$" },
      { descriere: "Rezolvarea în $\\mathbb{N}$ a inecuației $4 - 2x > -3$, cu răspunsul $\\boxed{\\{0, 1, 2, 3\\}}$", puncte_maxime: 2, explicatie: "Scădem $4$ din ambii membri ai inecuației $4 - 2x > -3$:\n$$-2x > -7$$\nÎmpărțim la $-2$ și schimbăm sensul inegalității:\n$$x < \\frac{7}{2} = 3{,}5$$\nSelectăm numerele naturale care satisfac condiția $x < 3{,}5$:\n$$x \\in \\{0, 1, 2, 3\\}$$" }
    ]
  },
  {
    id: 'exp-in-002', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Inecuație exponențială cu modul la numărător',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{|4 - x^2|}{4^x - 2^{x+1} - 8} \\ge 0$$',
    solution: '**Pasul 1.** Obținerea totalității.\nNumărătorul $|4 - x^2|$ este mereu nenegativ. Fracția este $\\ge 0$ în două situații: numărătorul este $0$ (cu numitorul definit și nenul) sau numitorul este pozitiv.\nNumărătorul se anulează când $4 - x^2 = 0$, adică $x = \\pm 2$. Pentru $x = 2$ numitorul este $4^2 - 2^3 - 8 = 16 - 8 - 8 = 0$, deci $x = 2$ nu convine. Pentru $x = -2$ numitorul este $4^{-2} - 2^{-1} - 8 \\ne 0$, deci $x = -2$ convine.\nCând numărătorul este pozitiv, fracția este $\\ge 0$ dacă numitorul este pozitiv. Obținem totalitatea:\n$$\\left[\\begin{aligned} &x = -2 \\\\ &4^x - 2^{x+1} - 8 > 0 \\end{aligned}\\right.$$\n\n**Pasul 2.** Rezolvarea inecuației $4^x - 2^{x+1} - 8 > 0$ prin substituție.\nScriem $4^x = \\left(2^x\\right)^2$ și $2^{x+1} = 2 \\cdot 2^x$. Notăm $t = 2^x$, cu $t > 0$, și obținem $t^2 - 2t - 8 > 0$.\nDiscriminantul este $\\Delta = (-2)^2 - 4 \\cdot 1 \\cdot (-8) = 36$, iar rădăcinile sunt $t = \\frac{2 \\pm 6}{2}$, adică $t = 4$ și $t = -2$. Deci $t^2 - 2t - 8 = (t - 4)(t + 2) > 0$. Cum $t > 0$, avem $t + 2 > 0$, deci $t > 4$.\n\n**Pasul 3.** Obținerea inecuației $2^x > 4$.\nRevenind la $t = 2^x$, din $t > 4$ obținem $2^x > 4$.\n\n**Pasul 4.** Rezolvarea inecuației $2^x > 4$ și răspunsul.\nScriem $4 = 2^2$, deci $2^x > 2^2$. Baza $2$ este mai mare decât $1$, deci $x > 2$. Reunind cu $x = -2$:\n$$\\boxed{\\{-2\\} \\cup (2; +\\infty)}$$',
    barem: [
      { descriere: "Obținerea totalității: $x = -2$ sau $4^x - 2^{x+1} - 8 > 0$ (2 p. pentru $x = -2$; 1 p. pentru $4^x - 2^{x+1} - 8 > 0$)", puncte_maxime: 3, explicatie: "Egalăm numărătorul cu zero pentru a găsi soluțiile particulare:\n$$4 - x^2 = 0 \\Rightarrow x = \\pm 2$$\nVerificăm numitorul în aceste două puncte:\n$$\\begin{aligned} x = 2 &\\Rightarrow 4^2 - 2^3 - 8 = 0 \\\\ x = -2 &\\Rightarrow \\tfrac{1}{16} - \\tfrac{1}{2} - 8 = -\\tfrac{135}{16} \\ne 0 \\end{aligned}$$\nReținem $x = -2$ și punem condiția ca numitorul să fie pozitiv:\n$$x = -2 \\quad \\text{sau} \\quad 4^x - 2^{x+1} - 8 > 0$$" },
      { descriere: "Rezolvarea inecuației $t^2 - 2t - 8 > 0$, unde $t = 2^x$, $t > 0$", puncte_maxime: 2, explicatie: "Notăm $t = 2^x$, cu $t > 0$. Cu $4^x = t^2$ și $2^{x+1} = 2t$, obținem inecuația:\n$$t^2 - 2t - 8 > 0$$\nCalculăm discriminantul ecuației atașate:\n$$\\begin{aligned} \\Delta &= (-2)^2 - 4 \\cdot 1 \\cdot (-8) \\\\ &= 4 + 32 \\\\ &= 36 \\end{aligned}$$\nAflăm rădăcinile ecuației:\n$$\\begin{aligned} t_1 &= \\tfrac{2 - 6}{2} = -2 \\\\ t_2 &= \\tfrac{2 + 6}{2} = 4 \\end{aligned}$$\nCum $t > 0$, soluția inecuației este:\n$$t > 4$$" },
      { descriere: "Obținerea inecuației $2^x > 4$", puncte_maxime: 2, explicatie: "Din substituția $t = 2^x$ și din rezultatul $t > 4$, înlocuim pe $t$ cu $2^x$:\n$$2^x > 4$$" },
      { descriere: "Rezolvarea inecuației $2^x > 4$ și scrierea răspunsului corect: $\\boxed{\\{-2\\} \\cup (2; +\\infty)}$", puncte_maxime: 1, explicatie: "Scriem numărul 4 ca putere a bazei 2, adică $4 = 2^2$, obținând:\n$$2^x > 2^2$$\nDeoarece baza $2 > 1$, funcția exponențială este strict crescătoare, deci:\n$$x > 2$$\nReunim soluția $x > 2$ cu soluția izolată $x = -2$ obținută inițial și scriem răspunsul final:\n$$x \\in \\{-2\\} \\cup (2; +\\infty)$$" }
    ]
  },
  {
    id: 'exp-in-003', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Inecuație exponențială cu bazele 0,25 și 2',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$0{,}25^{x+3} \\le 8 \\cdot 2^x$$',
    solution: '**Pasul 1.** Scrierea lui $0{,}25^{x+3}$ ca putere a lui $2$.\nCum $0{,}25 = \\frac{1}{4} = 2^{-2}$ și $(a^m)^n = a^{mn}$, obținem\n$$0{,}25^{x+3} = \\left(2^{-2}\\right)^{x+3} = 2^{-2(x+3)} = 2^{-2x-6}$$\n\n**Pasul 2.** Scrierea lui $8 \\cdot 2^x$ ca putere a lui $2$.\nCum $8 = 2^3$ și $a^m \\cdot a^n = a^{m+n}$, obținem\n$$8 \\cdot 2^x = 2^3 \\cdot 2^x = 2^{x+3}$$\n\n**Pasul 3.** Obținerea inecuației în exponenți.\nInecuația devine $2^{-2x-6} \\le 2^{x+3}$. Baza $2$ este mai mare decât $1$, deci păstrăm sensul inegalității:\n$$-2x - 6 \\le x + 3$$\n\n**Pasul 4.** Rezolvarea inecuației și răspunsul.\nTrecem termenii cu $x$ în stânga și numerele în dreapta: $-2x - x \\le 3 + 6$, adică $-3x \\le 9$. Împărțim la $-3$ și schimbăm sensul inegalității: $x \\ge -3$.\n\n$$\\boxed{[-3; +\\infty)}$$',
    barem: [
      { descriere: "$0{,}25^{x+3} = 2^{-2x-6}$", puncte_maxime: 2, explicatie: "Scriem baza $0{,}25$ ca $2^{-2}$ și aplicăm formula $(a^m)^n = a^{mn}$.\n$$\\begin{aligned} &0{,}25^{x+3} \\\\ &= (2^{-2})^{x+3} \\\\ &= 2^{-2(x+3)} \\\\ &= 2^{-2x-6} \\end{aligned}$$" },
      { descriere: "$8 \\cdot 2^x = 2^{x+3}$", puncte_maxime: 2, explicatie: "Scriem numărul $8$ ca $2^3$ și aplicăm formula de înmulțire a puterilor:\n$$a^m \\cdot a^n = a^{m+n}$$\nCalculăm expresia din membrul drept:\n$$\\begin{aligned} &8 \\cdot 2^x \\\\ &= 2^3 \\cdot 2^x \\\\ &= 2^{3+x} \\\\ &= 2^{x+3} \\end{aligned}$$" },
      { descriere: "Obținerea inecuației $-2x - 6 \\le x + 3$", puncte_maxime: 2, explicatie: "Înlocuim expresiile obținute în inecuația din enunț:\n$$2^{-2x-6} \\le 2^{x+3}$$\nBaza $2$ fiind mai mare decât $1$, păstrăm sensul inegalității pentru exponenți:\n$$-2x - 6 \\le x + 3$$" },
      { descriere: "Rezolvarea inecuației $-2x - 6 \\le x + 3$ și scrierea răspunsului corect: $\\boxed{[-3; +\\infty)}$", puncte_maxime: 2, explicatie: "Trecem termenii cu $x$ în membrul stâng și numerele în membrul drept:\n$$-2x - x \\le 3 + 6$$\nReducem termenii asemenea:\n$$-3x \\le 9$$\nÎmpărțim la $-3$ și schimbăm sensul inegalității:\n$$x \\ge -3$$\nScriem soluția sub formă de interval:\n$$x \\in [-3; +\\infty)$$" }
    ]
  },
  {
    id: 'exp-in-004', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Inecuație exponențială cu baze puteri ale lui 7',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\left(\\frac{1}{7}\\right)^x \\le 49^{x+3}$$',
    solution: '**Pasul 1.** Scrierea lui $\\left(\\frac{1}{7}\\right)^x$ ca putere a lui $7$.\nCum $\\frac{1}{7} = 7^{-1}$ și $(a^m)^n = a^{mn}$, obținem\n$$\\left(\\frac{1}{7}\\right)^x = \\left(7^{-1}\\right)^x = 7^{-x}$$\n\n**Pasul 2.** Scrierea lui $49^{x+3}$ ca putere a lui $7$.\nCum $49 = 7^2$, obținem\n$$49^{x+3} = \\left(7^2\\right)^{x+3} = 7^{2(x+3)} = 7^{2x+6}$$\n\n**Pasul 3.** Obținerea inecuației în exponenți.\nInecuația devine $7^{-x} \\le 7^{2x+6}$. Baza $7$ este mai mare decât $1$, deci păstrăm sensul inegalității:\n$$-x \\le 2x + 6$$\n\n**Pasul 4.** Rezolvarea inecuației și răspunsul.\nTrecem termenii cu $x$ în dreapta: $0 \\le 2x + x + 6$, adică $-6 \\le 3x$. Împărțim la $3$ și obținem $x \\ge -2$.\n\n$$\\boxed{[-2; +\\infty)}$$',
    barem: [
      { descriere: "$\\left(\\frac{1}{7}\\right)^x = 7^{-x}$", puncte_maxime: 1, explicatie: "Scriem baza fracționară ca putere cu exponent negativ:\n$$\\frac{1}{7} = 7^{-1}$$\nAplicăm formula $(a^m)^n = a^{mn}$ pentru calculul puterii:\n$$\\begin{aligned} &\\left(\\frac{1}{7}\\right)^x \\\\ &= (7^{-1})^x \\\\ &= 7^{-x} \\end{aligned}$$" },
      { descriere: "$49^{x+3} = 7^{2x+6}$", puncte_maxime: 1, explicatie: "Scriem numărul $49$ ca putere a bazei $7$:\n$$49 = 7^2$$\nAplicăm formula $(a^m)^n = a^{mn}$ și înmulțim exponenții:\n$$\\begin{aligned} &49^{x+3} \\\\ &= (7^2)^{x+3} \\\\ &= 7^{2(x+3)} \\\\ &= 7^{2x+6} \\end{aligned}$$" },
      { descriere: "Obținerea inecuației $-x \\le 2x + 6$", puncte_maxime: 1, explicatie: "Înlocuim expresiile obținute în inecuația inițială:\n$$7^{-x} \\le 7^{2x+6}$$\nDeoarece baza $7 > 1$, funcția exponențială este strict crescătoare, deci păstrăm sensul inegalității:\n$$-x \\le 2x + 6$$" },
      { descriere: "Rezolvarea inecuației $-x \\le 2x + 6$ și scrierea răspunsului corect: $\\boxed{[-2; +\\infty)}$", puncte_maxime: 2, explicatie: "Trecem termenul cu $x$ în membrul drept:\n$$0 \\le 2x + x + 6$$\nAdunăm termenii cu $x$ și scădem $6$ din ambii membri:\n$$-6 \\le 3x$$\nÎmpărțim la $3$:\n$$x \\ge -2$$\nScriem soluția sub formă de interval:\n$$[-2; +\\infty)$$" }
    ]
  },
  {
    id: 'exp-in-005', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Inecuație exponențială cu exponent în modul',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$4^{|x|} - 5 \\cdot 2^{|x|} + 4 \\ge 0$$',
    solution: '**Pasul 1.** Rezolvarea inecuației în $t$.\nScriem $4^{|x|} = \\left(2^2\\right)^{|x|} = \\left(2^{|x|}\\right)^2$. Notăm $t = 2^{|x|}$ și obținem $t^2 - 5t + 4 \\ge 0$.\nDiscriminantul este $\\Delta = (-5)^2 - 4 \\cdot 1 \\cdot 4 = 9$, iar rădăcinile sunt $t = \\frac{5 \\pm 3}{2}$, adică $t = 1$ și $t = 4$. Coeficientul lui $t^2$ este pozitiv, deci trinomul este $\\ge 0$ în afara rădăcinilor: $t \\le 1$ sau $t \\ge 4$.\n\n**Pasul 2.** Obținerea totalității în $2^{|x|}$.\nRevenind la $t = 2^{|x|}$, obținem totalitatea\n$$\\left[\\begin{aligned} &2^{|x|} \\ge 4 \\\\ &2^{|x|} \\le 1 \\end{aligned}\\right.$$\n\n**Pasul 3.** Obținerea totalității în $|x|$.\nScriem $4 = 2^2$ și $1 = 2^0$. Baza $2$ este mai mare decât $1$, deci păstrăm sensul inegalităților:\n$$\\left[\\begin{aligned} &|x| \\ge 2 \\\\ &|x| \\le 0 \\end{aligned}\\right.$$\n\n**Pasul 4.** Rezolvarea totalității și răspunsul.\nDin $|x| \\ge 2$ obținem $x \\le -2$ sau $x \\ge 2$. Din $|x| \\le 0$ și $|x| \\ge 0$ obținem $|x| = 0$, adică $x = 0$.\n\n$$\\boxed{(-\\infty; -2] \\cup \\{0\\} \\cup [2; +\\infty)}$$',
    barem: [
      { descriere: "Rezolvarea inecuației $t^2 - 5t + 4 \\ge 0$, unde $t = 2^{|x|}$", puncte_maxime: 2, explicatie: "Rescriem primul termen al inecuației:\n$$4^{|x|} = (2^2)^{|x|} = (2^{|x|})^2$$\nNotăm $t = 2^{|x|}$ și obținem inecuația $t^2 - 5t + 4 \\ge 0$. Calculăm rădăcinile ecuației atașate:\n$$\\begin{aligned} \\Delta &= (-5)^2 - 4 \\cdot 1 \\cdot 4 = 9 \\\\ t_1 &= \\frac{5 - 3}{2} = 1 \\\\ t_2 &= \\frac{5 + 3}{2} = 4 \\end{aligned}$$\nSemnul trinomului este pozitiv în afara intervalului rădăcinilor, deci $t \\le 1$ sau $t \\ge 4$." },
      { descriere: "Obținerea totalității: $2^{|x|} \\ge 4$ sau $2^{|x|} \\le 1$", puncte_maxime: 2, explicatie: "Înlocuim expresia $t = 2^{|x|}$ în cele două condiții obținute pentru $t$, adică $t \\ge 4$ și $t \\le 1$. Obținem totalitatea:\n$$\\begin{aligned} 2^{|x|} &\\ge 4 \\\\ 2^{|x|} &\\le 1 \\end{aligned}$$" },
      { descriere: "Obținerea totalității: $|x| \\ge 2$ sau $|x| \\le 0$", puncte_maxime: 2, explicatie: "Scriem membrii drepți ca puteri ale bazei $2$, adică $4 = 2^2$ și $1 = 2^0$. Deoarece baza $2 > 1$, funcția exponențială este strict crescătoare, deci se păstrează sensul inegalităților:\n$$\\begin{aligned} |x| &\\ge 2 \\\\ |x| &\\le 0 \\end{aligned}$$" },
      { descriere: "Rezolvarea totalității $|x| \\ge 2$ sau $|x| \\le 0$, cu răspunsul $\\boxed{(-\\infty; -2] \\cup \\{0\\} \\cup [2; +\\infty)}$", puncte_maxime: 2, explicatie: "Rezolvăm inecuațiile cu modul. Din $|x| \\ge 2$ obținem $x \\le -2$ sau $x \\ge 2$. Deoarece modulul este nenegativ, din $|x| \\le 0$ obținem $x = 0$. Reuniunea soluțiilor dă mulțimea finală:\n$$x \\in (-\\infty; -2] \\cup \\{0\\} \\cup [2; +\\infty)$$" }
    ]
  },
  {
    id: 'exp-in-006', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Inecuație exponențială cu factor irațional',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\left(3 \\cdot 9^x - 4 \\cdot 3^x + 1\\right)\\sqrt{1 - x} \\le 0$$',
    solution: '**Pasul 1.** Cazul în care radicalul este $0$.\nFactorul $\\sqrt{1 - x}$ este nenegativ, deci produsul este $\\le 0$ în două situații: radicalul este $0$, sau radicalul este pozitiv și celălalt factor este $\\le 0$.\nRadicalul este $0$ când $1 - x = 0$, adică $x = 1$; atunci produsul este $0$, deci $x = 1$ este soluție.\n\n**Pasul 2.** Obținerea sistemului.\nPentru $x < 1$ radicalul este pozitiv, deci cerem $3 \\cdot 9^x - 4 \\cdot 3^x + 1 \\le 0$. Scriem $9^x = \\left(3^x\\right)^2$ și notăm $t = 3^x$, cu $t > 0$: $3t^2 - 4t + 1 \\le 0$.\nDiscriminantul este $\\Delta = (-4)^2 - 4 \\cdot 3 \\cdot 1 = 4$, iar rădăcinile sunt $t = \\frac{4 \\pm 2}{6}$, adică $t = \\frac{1}{3}$ și $t = 1$. Coeficientul lui $t^2$ este pozitiv, deci trinomul este $\\le 0$ între rădăcini: $\\frac{1}{3} \\le t \\le 1$. Revenind la $t = 3^x$:\n$$\\left\\{\\begin{aligned} 3^x &\\le 1 \\\\ 3^x &\\ge \\frac{1}{3} \\end{aligned}\\right.$$\n\n**Pasul 3.** Rezolvarea sistemului.\nScriem $1 = 3^0$ și $\\frac{1}{3} = 3^{-1}$. Baza $3$ este mai mare decât $1$, deci păstrăm sensul inegalităților: $x \\le 0$ și $x \\ge -1$, adică $x \\in [-1; 0]$.\n\n**Pasul 4.** Domeniul de definiție și răspunsul.\nRadicalul există când $1 - x \\ge 0$, adică $x \\le 1$. Intervalul $[-1; 0]$ este inclus în acest domeniu. Reunind cu $x = 1$:\n$$\\boxed{[-1; 0] \\cup \\{1\\}}$$',
    barem: [
      { descriere: "$x = 1$", puncte_maxime: 2, explicatie: "Egalăm factorul cu radical cu $0$ pentru a găsi soluțiile particulare ale inecuației:\n$$\\sqrt{1 - x} = 0$$\nRidicăm la pătrat și scădem $1$:\n$$\\begin{aligned} 1 - x &= 0 \\\\ x &= 1 \\end{aligned}$$\nPentru $x = 1$, produsul este $0 \\le 0$, deci $x = 1$ este soluție." },
      { descriere: "Obținerea sistemului: $3^x \\le 1$ și $3^x \\ge \\frac{1}{3}$", puncte_maxime: 2, explicatie: "Pentru $x < 1$, factorul cu radical este pozitiv, deci primul factor trebuie să fie negativ sau nul. Notăm $t = 3^x$, unde $t > 0$:\n$$3t^2 - 4t + 1 \\le 0$$\nCalculăm discriminantul:\n$$\\begin{aligned} \\Delta &= (-4)^2 - 4 \\cdot 3 \\cdot 1 \\\\ &= 16 - 12 \\\\ &= 4 \\end{aligned}$$\nObținem rădăcinile:\n$$\\begin{aligned} t_1 &= \\frac{4 - 2}{6} = \\frac{1}{3} \\\\ t_2 &= \\frac{4 + 2}{6} = 1 \\end{aligned}$$\nTrinomul este negativ între rădăcini, de unde rezultă sistemul:\n$$\\begin{aligned} 3^x &\\le 1 \\\\ 3^x &\\ge \\frac{1}{3} \\end{aligned}$$" },
      { descriere: "Rezolvarea sistemului $3^x \\le 1$, $3^x \\ge \\frac{1}{3}$", puncte_maxime: 2, explicatie: "Rezolvăm prima inecuație scriind termenul din dreapta ca putere a bazei 3:\n$$\\begin{aligned} 3^x &\\le 3^0 \\\\ x &\\le 0 \\end{aligned}$$\nRezolvăm a doua inecuație în mod similar:\n$$\\begin{aligned} 3^x &\\ge \\frac{1}{3} \\\\ 3^x &\\ge 3^{-1} \\\\ x &\\ge -1 \\end{aligned}$$\nDeoarece baza $3 > 1$, păstrăm sensul inegalităților. Intersecția dă intervalul:\n$$x \\in [-1; 0]$$" },
      { descriere: "Scrierea DVA și obținerea răspunsului corect: $\\boxed{[-1; 0] \\cup \\{1\\}}$", puncte_maxime: 2, explicatie: "Aflăm domeniul de valori admise (DVA) impunând condiția ca expresia de sub radical să fie nenegativă:\n$$\\begin{aligned} 1 - x &\\ge 0 \\\\ x &\\le 1 \\end{aligned}$$\nDVA este intervalul $(-\\infty; 1]$. Intervalul $[-1; 0]$ este inclus în acest domeniu.\nReunim acest interval cu soluția particulară $x = 1$:\n$$x \\in [-1; 0] \\cup \\{1\\}$$" }
    ]
  },
  {
    id: 'exp-in-007', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Inecuație exponențială cu bazele 4, 6 și 9',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\frac{|x - 1|}{9 \\cdot 4^x - 13 \\cdot 6^x + 4 \\cdot 9^x} < 0$$',
    solution: '**Pasul 1.** Obținerea sistemului.\nNumărătorul $|x - 1|$ este nenegativ. Fracția este negativă dacă numărătorul este nenul și numitorul este negativ:\n$$\\left\\{\\begin{aligned} x &\\ne 1 \\\\ 9 \\cdot 4^x - 13 \\cdot 6^x + 4 \\cdot 9^x &< 0 \\end{aligned}\\right.$$\n\n**Pasul 2.** Obținerea inecuației în $t$.\nÎmpărțim inecuația a doua la $9^x > 0$, ceea ce păstrează sensul inegalității:\n$$9 \\cdot \\frac{4^x}{9^x} - 13 \\cdot \\frac{6^x}{9^x} + 4 < 0$$\nAvem $\\frac{4^x}{9^x} = \\left(\\frac{4}{9}\\right)^x = \\left(\\left(\\frac{2}{3}\\right)^2\\right)^x = \\left(\\left(\\frac{2}{3}\\right)^x\\right)^2$ și $\\frac{6^x}{9^x} = \\left(\\frac{6}{9}\\right)^x = \\left(\\frac{2}{3}\\right)^x$. Notăm $t = \\left(\\frac{2}{3}\\right)^x$, cu $t > 0$, și obținem $9t^2 - 13t + 4 < 0$.\n\n**Pasul 3.** Rezolvarea inecuației $9t^2 - 13t + 4 < 0$.\nDiscriminantul este $\\Delta = (-13)^2 - 4 \\cdot 9 \\cdot 4 = 169 - 144 = 25$, iar rădăcinile sunt $t = \\frac{13 \\pm 5}{18}$, adică $t = \\frac{4}{9}$ și $t = 1$. Coeficientul lui $t^2$ este pozitiv, deci trinomul este negativ între rădăcini: $\\frac{4}{9} < t < 1$.\n\n**Pasul 4.** Obținerea lui $x \\in (0; 2)$.\nRevenind la $t = \\left(\\frac{2}{3}\\right)^x$ și scriind $\\frac{4}{9} = \\left(\\frac{2}{3}\\right)^2$ și $1 = \\left(\\frac{2}{3}\\right)^0$:\n$$\\left(\\frac{2}{3}\\right)^2 < \\left(\\frac{2}{3}\\right)^x < \\left(\\frac{2}{3}\\right)^0$$\nBaza $\\frac{2}{3}$ este cuprinsă între $0$ și $1$, deci funcția exponențială este descrescătoare și schimbăm sensul inegalităților: $0 < x < 2$, adică $x \\in (0; 2)$.\n\n**Pasul 5.** Răspunsul.\nDin sistem mai cerem $x \\ne 1$, deci scoatem $1$ din intervalul $(0; 2)$:\n$$\\boxed{(0; 2) \\setminus \\{1\\}}$$',
    barem: [
      { descriere: "Obținerea sistemului: $x \\ne 1$ și $9 \\cdot 4^x - 13 \\cdot 6^x + 4 \\cdot 9^x < 0$", puncte_maxime: 2, explicatie: "Analizăm semnul fracției. Modulul este nenegativ, deci $|x - 1| \\ge 0$. Fracția este negativă dacă numărătorul este nenul și numitorul este negativ:\n$$x - 1 \\ne 0 \\Rightarrow x \\ne 1$$\n$$9 \\cdot 4^x - 13 \\cdot 6^x + 4 \\cdot 9^x < 0$$" },
      { descriere: "Obținerea inecuației $9t^2 - 13t + 4 < 0$, unde $t = \\left(\\frac{2}{3}\\right)^x$", puncte_maxime: 2, explicatie: "Împărțim inecuația la $9^x > 0$ și simplificăm fracțiile:\n$$9 \\cdot \\left(\\frac{4}{9}\\right)^x - 13 \\cdot \\left(\\frac{6}{9}\\right)^x + 4 < 0$$\n$$9 \\cdot \\left(\\frac{2}{3}\\right)^{2x} - 13 \\cdot \\left(\\frac{2}{3}\\right)^x + 4 < 0$$\nNotăm $t = (2/3)^x$, cu $t > 0$, și obținem:\n$$9t^2 - 13t + 4 < 0$$" },
      { descriere: "Rezolvarea inecuației $9t^2 - 13t + 4 < 0$", puncte_maxime: 1, explicatie: "Calculăm discriminantul ecuației de gradul al doilea:\n$$\\begin{aligned} \\Delta &= (-13)^2 - 4 \\cdot 9 \\cdot 4 \\\\ &= 169 - 144 \\\\ &= 25 \\end{aligned}$$\nDeterminăm rădăcinile $t_1$ și $t_2$:\n$$t = \\frac{13 \\pm 5}{18}$$\n$$t_1 = \\frac{4}{9}, \\, t_2 = 1$$\nCoeficientul lui $t^2$ este $9 > 0$, deci trinomul este negativ între rădăcini:\n$$\\frac{4}{9} < t < 1$$" },
      { descriere: "Obținerea $x \\in (0; 2)$", puncte_maxime: 2, explicatie: "Revenim la substituția $t = (2/3)^x$ și scriem marginile ca puteri:\n$$\\left(\\frac{2}{3}\\right)^2 < \\left(\\frac{2}{3}\\right)^x < \\left(\\frac{2}{3}\\right)^0$$\nBaza $2/3$ fiind sub-unitară, funcția exponențială este descrescătoare. Schimbăm sensul inegalităților:\n$$0 < x < 2$$\nObținem intervalul pentru $x$:\n$$x \\in (0; 2)$$" },
      { descriere: "Obținerea răspunsului corect: $\\boxed{(0; 2) \\setminus \\{1\\}}$", puncte_maxime: 1, explicatie: "Intersectăm intervalul $x \\in (0; 2)$ cu condiția $x \\ne 1$ obținută la primul pas. Excludem valoarea $1$ din interval:\n$$(0; 2) \\setminus \\{1\\}$$" }
    ]
  },
  {
    id: 'exp-in-008', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Inecuație exponențială cu radical în exponent',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$2^{\\sqrt{x-1}} + 2^{2-\\sqrt{x-1}} - 5 \\ge 0$$',
    solution: '**Pasul 1.** Obținerea inecuației cu o singură putere.\nRadicalul există când $x - 1 \\ge 0$, adică $x \\ge 1$. Scriem $2^{2-\\sqrt{x-1}} = \\frac{2^2}{2^{\\sqrt{x-1}}} = \\frac{4}{2^{\\sqrt{x-1}}}$. Notăm $t = 2^{\\sqrt{x-1}}$; cum $\\sqrt{x-1} \\ge 0$, avem $t \\ge 1$. Inecuația devine $t + \\frac{4}{t} - 5 \\ge 0$.\nÎnmulțim cu $t > 0$, ceea ce păstrează sensul inegalității: $t^2 + 4 - 5t \\ge 0$. Cum $t^2 = \\left(2^{\\sqrt{x-1}}\\right)^2 = 2^{2\\sqrt{x-1}}$, obținem\n$$2^{2\\sqrt{x-1}} - 5 \\cdot 2^{\\sqrt{x-1}} + 4 \\ge 0$$\n\n**Pasul 2.** Obținerea inecuațiilor $2^{\\sqrt{x-1}} \\ge 4$ și $2^{\\sqrt{x-1}} \\le 1$.\nDiscriminantul lui $t^2 - 5t + 4$ este $\\Delta = (-5)^2 - 4 \\cdot 1 \\cdot 4 = 9$, iar rădăcinile sunt $t = \\frac{5 \\pm 3}{2}$, adică $t = 1$ și $t = 4$. Coeficientul lui $t^2$ este pozitiv, deci trinomul este $\\ge 0$ în afara rădăcinilor: $t \\le 1$ sau $t \\ge 4$. Revenind la $t = 2^{\\sqrt{x-1}}$:\n$$2^{\\sqrt{x-1}} \\ge 4 \\quad \\text{sau} \\quad 2^{\\sqrt{x-1}} \\le 1$$\n\n**Pasul 3.** Rezolvarea inecuațiilor și răspunsul.\nScriem $4 = 2^2$ și $1 = 2^0$. Baza $2$ este mai mare decât $1$, deci păstrăm sensul inegalităților.\nDin $2^{\\sqrt{x-1}} \\ge 2^2$ obținem $\\sqrt{x-1} \\ge 2$; ridicăm la pătrat (ambii membri sunt nenegativi): $x - 1 \\ge 4$, deci $x \\ge 5$.\nDin $2^{\\sqrt{x-1}} \\le 2^0$ obținem $\\sqrt{x-1} \\le 0$; cum un radical este nenegativ, $\\sqrt{x-1} = 0$, deci $x = 1$.\n\n$$\\boxed{\\{1\\} \\cup [5; +\\infty)}$$',
    barem: [
      { descriere: "Obținerea inecuației $2^{2\\sqrt{x-1}} - 5 \\cdot 2^{\\sqrt{x-1}} + 4 \\ge 0$", puncte_maxime: 2, explicatie: "Scriem puterea $2^{2-\\sqrt{x-1}}$ sub formă de fracție:\n$$2^{2-\\sqrt{x-1}} = \\frac{4}{2^{\\sqrt{x-1}}}$$\nÎnlocuim în inecuație:\n$$2^{\\sqrt{x-1}} + \\frac{4}{2^{\\sqrt{x-1}}} - 5 \\ge 0$$\nÎnmulțim cu $2^{\\sqrt{x-1}} > 0$ și ordonăm termenii:\n$$2^{2\\sqrt{x-1}} - 5 \\cdot 2^{\\sqrt{x-1}} + 4 \\ge 0$$" },
      { descriere: "Obținerea inecuațiilor $2^{\\sqrt{x-1}} \\ge 4$ și $2^{\\sqrt{x-1}} \\le 1$", puncte_maxime: 2, explicatie: "Notăm $t = 2^{\\sqrt{x-1}}$ și scriem ecuația atașată:\n$$t^2 - 5t + 4 = 0$$\nCalculăm discriminantul și rădăcinile:\n$$\\begin{aligned} \\Delta &= (-5)^2 - 4 \\cdot 1 \\cdot 4 = 9 \\\\ t_1 &= \\frac{5-3}{2} = 1 \\\\ t_2 &= \\frac{5+3}{2} = 4 \\end{aligned}$$\nDeoarece coeficientul principal este pozitiv, inecuația $t^2 - 5t + 4 \\ge 0$ dă $t \\le 1$ sau $t \\ge 4$. Obținem:\n$$2^{\\sqrt{x-1}} \\le 1 \\quad \\text{sau} \\quad 2^{\\sqrt{x-1}} \\ge 4$$" },
      { descriere: "Rezolvarea inecuațiilor $2^{\\sqrt{x-1}} \\ge 4$ și $2^{\\sqrt{x-1}} \\le 1$ (câte 2 p. pentru fiecare) și scrierea răspunsului corect: $\\boxed{\\{1\\} \\cup [5; +\\infty)}$", puncte_maxime: 4, explicatie: "Pentru prima inecuație scriem $1 = 2^0$ și comparăm exponenții:\n$$2^{\\sqrt{x-1}} \\le 2^0 \\implies \\sqrt{x-1} \\le 0$$\nCum radicalul este nenegativ, obținem $x = 1$. Pentru a doua inecuație scriem $4 = 2^2$:\n$$2^{\\sqrt{x-1}} \\ge 2^2 \\implies \\sqrt{x-1} \\ge 2$$\nRidicăm la pătrat: $x - 1 \\ge 4$, adică $x \\ge 5$. Reunim soluțiile:\n$$\\{1\\} \\cup [5; +\\infty)$$" }
    ]
  },
  {
    id: 'exp-in-009', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Inecuație exponențială cu baza 0,25',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$64 \\cdot 0{,}25^t < 1$$',
    solution: '**Pasul 1.** Izolarea puterii.\nÎmpărțim ambii membri la $64 > 0$, ceea ce păstrează sensul inegalității:\n$$0{,}25^t < \\frac{1}{64}$$\n\n**Pasul 2.** Aducerea la aceeași bază.\nCum $0{,}25 = \\frac{1}{4}$ și $\\frac{1}{64} = \\frac{1}{4^3} = \\left(\\frac{1}{4}\\right)^3$, inecuația devine\n$$\\left(\\frac{1}{4}\\right)^t < \\left(\\frac{1}{4}\\right)^3$$\n\n**Pasul 3.** Rezolvarea inecuației și răspunsul.\nBaza $\\frac{1}{4}$ este cuprinsă între $0$ și $1$, deci funcția exponențială este descrescătoare și schimbăm sensul inegalității: $t > 3$.\n\n$$\\boxed{(3; +\\infty)}$$',
    barem: [
      { descriere: "Obținerea inecuației $0{,}25^t < \\frac{1}{64}$", puncte_maxime: 1, explicatie: "Împărțim ambii membri ai inecuației din enunț la $64$, număr pozitiv, ceea ce păstrează sensul inegalității:\n$$0{,}25^t < \\frac{1}{64}$$" },
      { descriere: "Obținerea inecuației $\\left(\\frac{1}{4}\\right)^t < \\left(\\frac{1}{4}\\right)^3$", puncte_maxime: 2, explicatie: "Scriem fracția zecimală $0{,}25$ sub formă de fracție ordinară:\n$$0{,}25 = \\frac{25}{100} = \\frac{1}{4}$$\nScriem al doilea membru ca o putere cu aceeași bază:\n$$\\frac{1}{64} = \\frac{1}{4^3} = \\left(\\frac{1}{4}\\right)^3$$\nÎnlocuim aceste expresii în inecuație și obținem:\n$$\\left(\\frac{1}{4}\\right)^t < \\left(\\frac{1}{4}\\right)^3$$" },
      { descriere: "Rezolvarea inecuației $\\left(\\frac{1}{4}\\right)^t < \\left(\\frac{1}{4}\\right)^3$, cu răspunsul $\\boxed{(3; +\\infty)}$", puncte_maxime: 2, explicatie: "Deoarece baza este un număr cuprins între $0$ și $1$, funcția exponențială este descrescătoare:\n$$0 < \\frac{1}{4} < 1$$\nSchimbăm sensul inegalității pentru exponenți și obținem:\n$$t > 3$$\nScriem mulțimea soluțiilor sub formă de interval:\n$$t \\in (3; +\\infty)$$" }
    ]
  },
  {
    id: 'exp-in-010', categoryId: 'algebra', subcategoryId: 'inec-exp',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Inecuație exponențială cu modul în exponent și bază 5',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$5^{2-|x|} + 5^{|x|} - 26 \\ge 0$$',
    solution: '**Pasul 1.** Obținerea inecuației în $t$.\nScriem $5^{2-|x|} = \\frac{5^2}{5^{|x|}} = \\frac{25}{5^{|x|}}$. Notăm $t = 5^{|x|}$; cum $|x| \\ge 0$, avem $t \\ge 1$. Inecuația devine $\\frac{25}{t} + t - 26 \\ge 0$.\nÎnmulțim cu $t > 0$, ceea ce păstrează sensul inegalității:\n$$t^2 - 26t + 25 \\ge 0$$\n\n**Pasul 2.** Rezolvarea inecuației în $t$ și obținerea totalității.\nDiscriminantul este $\\Delta = (-26)^2 - 4 \\cdot 1 \\cdot 25 = 576 = 24^2$, iar rădăcinile sunt $t = \\frac{26 \\pm 24}{2}$, adică $t = 1$ și $t = 25$. Coeficientul lui $t^2$ este pozitiv, deci trinomul este $\\ge 0$ în afara rădăcinilor: $t \\le 1$ sau $t \\ge 25$. Revenind la $t = 5^{|x|}$:\n$$\\left[\\begin{aligned} &5^{|x|} \\le 1 \\\\ &5^{|x|} \\ge 25 \\end{aligned}\\right.$$\n\n**Pasul 3.** Obținerea totalității în $|x|$.\nScriem $1 = 5^0$ și $25 = 5^2$. Baza $5$ este mai mare decât $1$, deci păstrăm sensul inegalităților:\n$$\\left[\\begin{aligned} &|x| \\le 0 \\\\ &|x| \\ge 2 \\end{aligned}\\right.$$\n\n**Pasul 4.** Rezolvarea totalității și răspunsul.\nDin $|x| \\le 0$ și $|x| \\ge 0$ obținem $|x| = 0$, adică $x = 0$. Din $|x| \\ge 2$ obținem $x \\le -2$ sau $x \\ge 2$.\n\n$$\\boxed{(-\\infty; -2] \\cup \\{0\\} \\cup [2; +\\infty)}$$',
    barem: [
      { descriere: "Obținerea inecuației $t^2 - 26t + 25 \\ge 0$, unde $t = 5^{|x|}$", puncte_maxime: 2, explicatie: "Rescriem primul termen din inecuație:\n$$5^{2-|x|} = \\frac{5^2}{5^{|x|}} = \\frac{25}{5^{|x|}}$$\nNotăm $t = 5^{|x|}$, cu $t > 0$, și substituim în inecuație:\n$$\\frac{25}{t} + t - 26 \\ge 0$$\nÎnmulțim cu $t > 0$ și ordonăm termenii:\n$$t^2 - 26t + 25 \\ge 0$$" },
      { descriere: "Rezolvarea inecuației $t^2 - 26t + 25 \\ge 0$ și obținerea totalității: $5^{|x|} \\le 1$ sau $5^{|x|} \\ge 25$", puncte_maxime: 2, explicatie: "Calculăm discriminantul ecuației $t^2 - 26t + 25 = 0$:\n$$\\begin{aligned} \\Delta &= (-26)^2 - 4 \\cdot 1 \\cdot 25 \\\\ &= 676 - 100 \\\\ &= 576 \\end{aligned}$$\nAflăm rădăcinile ecuației:\n$$\\begin{aligned} t_1 &= \\frac{26 - 24}{2} = 1 \\\\ t_2 &= \\frac{26 + 24}{2} = 25 \\end{aligned}$$\nSoluția inecuației este $t \\le 1$ sau $t \\ge 25$. Revenind la $t = 5^{|x|}$, obținem:\n$$5^{|x|} \\le 1 \\quad \\text{sau} \\quad 5^{|x|} \\ge 25$$" },
      { descriere: "Obținerea totalității: $|x| \\le 0$ sau $|x| \\ge 2$", puncte_maxime: 2, explicatie: "Rescriem membrii drepți ca puteri cu baza $5$:\n$$5^0 = 1 \\quad \\text{și} \\quad 5^2 = 25$$\nÎnlocuim aceste valori în inecuații:\n$$5^{|x|} \\le 5^0 \\quad \\text{sau} \\quad 5^{|x|} \\ge 5^2$$\nDeoarece baza $5 > 1$, funcția exponențială este strict crescătoare, deci păstrăm sensul inegalităților:\n$$|x| \\le 0 \\quad \\text{sau} \\quad |x| \\ge 2$$" },
      { descriere: "Rezolvarea totalității $|x| \\le 0$ sau $|x| \\ge 2$, cu răspunsul $\\boxed{(-\\infty; -2] \\cup \\{0\\} \\cup [2; +\\infty)}$", puncte_maxime: 2, explicatie: "Deoarece $|x| \\ge 0$, inecuația $|x| \\le 0$ are unica soluție $x = 0$:\n$$|x| \\le 0 \\implies x = 0$$\nInecuația $|x| \\ge 2$ se descompune în:\n$$x \\le -2 \\quad \\text{sau} \\quad x \\ge 2$$\nReunim soluțiile obținute pentru a scrie mulțimea finală:\n$$x \\in (-\\infty; -2] \\cup \\{0\\} \\cup [2; +\\infty)$$" }
    ]
  },

  /* ============================================================
     ALGEBRĂ — Inecuații logaritmice
     ============================================================ */
  {
    id: 'log-il-003', categoryId: 'algebra', subcategoryId: 'inec-log',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Inecuație logaritmică cu baza 1/3 și termen liber',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\log_{\\frac{1}{3}}(2-x) - 1 \\ge 0$$',
    solution: '**Pasul 1.** Obținerea inecuației cu logaritmi în același membru.\nTrecem $1$ în membrul drept: $\\log_{\\frac{1}{3}}(2-x) \\ge 1$. Scriem $1 = \\log_{\\frac{1}{3}}\\frac{1}{3}$ și obținem\n$$\\log_{\\frac{1}{3}}(2-x) \\ge \\log_{\\frac{1}{3}}\\frac{1}{3}$$\n\n**Pasul 2.** Obținerea sistemului.\nArgumentul logaritmului trebuie să fie pozitiv: $2 - x > 0$. Baza $\\frac{1}{3}$ este cuprinsă între $0$ și $1$, deci funcția logaritmică este descrescătoare și schimbăm sensul inegalității: $2 - x \\le \\frac{1}{3}$. Obținem sistemul\n$$\\begin{cases} 2 - x > 0 \\\\ 2 - x \\le \\frac{1}{3} \\end{cases}$$\n\n**Pasul 3.** Rezolvarea sistemului.\nDin prima inecuație obținem $x < 2$. Din a doua, $-x \\le \\frac{1}{3} - 2 = -\\frac{5}{3}$, deci $x \\ge \\frac{5}{3}$. Soluția este intersecția celor două condiții:\n$$\\boxed{\\left[\\frac{5}{3}; 2\\right)}$$',
    barem: [
      { descriere: "Obținerea inecuației $\\log_{\\frac{1}{3}}(2-x) \\ge \\log_{\\frac{1}{3}}\\frac{1}{3}$", puncte_maxime: 2, explicatie: "Trecem numărul $1$ în membrul drept, adunând $1$ în ambii membri:\n$$\\log_{\\frac{1}{3}}(2-x) \\ge 1$$\nScriem $1$ sub formă de logaritm folosind egalitatea $\\log_a a = 1$:\n$$1 = \\log_{\\frac{1}{3}}\\frac{1}{3}$$\nÎnlocuim valoarea lui $1$ în inecuație și obținem:\n$$\\log_{\\frac{1}{3}}(2-x) \\ge \\log_{\\frac{1}{3}}\\frac{1}{3}$$" },
      { descriere: "Obținerea sistemului $2 - x > 0$ și $2 - x \\le \\frac{1}{3}$", puncte_maxime: 4, explicatie: "Impunem condiția ca argumentul logaritmului să fie strict pozitiv:\n$$2 - x > 0$$\nBaza logaritmului este cuprinsă între 0 și 1:\n$$0 < \\frac{1}{3} < 1$$\nDeoarece funcția este descrescătoare, inversăm sensul inegalității:\n$$2 - x \\le \\frac{1}{3}$$\nObținem astfel sistemul de inecuații:\n$$\\begin{aligned} 2 - x &> 0 \\\\ 2 - x &\\le \\frac{1}{3} \\end{aligned}$$" },
      { descriere: "Rezolvarea sistemului, cu răspunsul $\\boxed{\\left[\\frac{5}{3}; 2\\right)}$", puncte_maxime: 2, explicatie: "Din prima inecuație scădem $2$ și înmulțim cu $-1$, obținând:\n$$x < 2$$\nDin a doua inecuație scădem $2$ și aducem la același numitor:\n$$\\begin{aligned} -x &\\le \\frac{1}{3} - 2 \\\\ &= \\frac{1}{3} - \\frac{6}{3} \\\\ &= -\\frac{5}{3} \\end{aligned}$$\nÎnmulțim cu $-1$ și schimbăm sensul inegalității:\n$$x \\ge \\frac{5}{3}$$\nIntersectăm soluțiile obținute pentru a găsi intervalul final:\n$$x \\in \\left[\\frac{5}{3}; 2\\right)$$" }
    ]
  },
  {
    id: 'log-il-004', categoryId: 'algebra', subcategoryId: 'inec-log',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Inecuație logaritmică cu baza variabilă',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\log_{3-x} 0{,}25 \\le -2$$',
    solution: '**Pasul 1.** Obținerea totalității.\nBaza logaritmului trebuie să fie pozitivă și diferită de $1$, iar argumentul $0{,}25 = \\frac{1}{4}$ este pozitiv. Notăm $a = 3 - x$, cu $a > 0$ și $a \\ne 1$.\nScriem $-2 = \\log_a a^{-2} = \\log_a \\frac{1}{a^2}$, deci inecuația devine $\\log_a \\frac{1}{4} \\le \\log_a \\frac{1}{a^2}$. Sensul inegalității depinde de bază:\n- dacă $0 < a < 1$, funcția logaritmică este descrescătoare și schimbăm sensul: $\\frac{1}{4} \\ge \\frac{1}{a^2}$;\n- dacă $a > 1$, funcția este crescătoare și păstrăm sensul: $\\frac{1}{4} \\le \\frac{1}{a^2}$.\n\nCu $a = 3 - x$ obținem totalitatea\n$$\\left[\\begin{aligned} &\\begin{cases} 0 < 3 - x < 1 \\\\ \\dfrac{1}{4} \\ge \\dfrac{1}{(3-x)^2} \\end{cases} \\\\ &\\begin{cases} 3 - x > 1 \\\\ \\dfrac{1}{4} \\le \\dfrac{1}{(3-x)^2} \\end{cases} \\end{aligned}\\right.$$\n\n**Pasul 2.** Rezolvarea primului sistem.\nDin $0 < 3 - x < 1$ obținem $2 < x < 3$, adică $0 < a < 1$. Inecuația $\\frac{1}{4} \\ge \\frac{1}{a^2}$ se scrie, prin înmulțire cu $4a^2 > 0$, $a^2 \\ge 4$, adică $a \\ge 2$ (deoarece $a > 0$). Aceasta contrazice $a < 1$, deci primul sistem nu are soluții.\n\n**Pasul 3.** Rezolvarea celui de-al doilea sistem.\nDin $3 - x > 1$ obținem $x < 2$, adică $a > 1$. Inecuația $\\frac{1}{4} \\le \\frac{1}{a^2}$ se scrie, prin înmulțire cu $4a^2 > 0$, $a^2 \\le 4$, adică $a \\le 2$ (deoarece $a > 0$). Deci $1 < 3 - x \\le 2$, de unde $1 \\le x < 2$.\n\n**Pasul 4.** Răspunsul.\nSoluția inecuației este soluția celui de-al doilea sistem:\n$$\\boxed{[1; 2)}$$',
    barem: [
      { descriere: "Obținerea totalității: $0 < 3 - x < 1$ și $\\frac{1}{4} \\ge \\frac{1}{(3-x)^2}$, sau $3 - x > 1$ și $\\frac{1}{4} \\le \\frac{1}{(3-x)^2}$", puncte_maxime: 4, explicatie: "Exprimăm $-2$ ca logaritm în baza $3 - x$:\n$$\\begin{aligned} -2 &= \\log_{3-x} (3-x)^{-2} \\\\ &= \\log_{3-x} \\frac{1}{(3-x)^2} \\end{aligned}$$\nPentru $0 < 3 - x < 1$, funcția este descrescătoare și inversăm sensul:\n$$\\frac{1}{4} \\ge \\frac{1}{(3-x)^2}$$\nPentru $3 - x > 1$, funcția este crescătoare și păstrăm sensul:\n$$\\frac{1}{4} \\le \\frac{1}{(3-x)^2}$$" },
      { descriere: "Rezolvarea totalității, cu răspunsul $\\boxed{[1; 2)}$", puncte_maxime: 4, explicatie: "Din $0 < 3 - x < 1$ avem $2 < x < 3$. Inversând fracțiile:\n$$\\begin{aligned} (3-x)^2 &\\ge 4 \\\\ 3 - x &\\ge 2 \\\\ x &\\le 1 \\end{aligned}$$\nPrimul sistem nu are soluții. Din $3 - x > 1$ avem $x < 2$:\n$$\\begin{aligned} (3-x)^2 &\\le 4 \\\\ 3 - x &\\le 2 \\\\ x &\\ge 1 \\end{aligned}$$\nIntersecția dă soluția $x \\in [1; 2)$." }
    ]
  },
  {
    id: 'log-il-005', categoryId: 'algebra', subcategoryId: 'inec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Inecuație logaritmică cu modul în argument și baza 1/2',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\log_{\\frac{1}{2}}|2-x| \\ge -2$$',
    solution: '**Pasul 1.** Determinarea domeniului de valori admisibile.\nArgumentul logaritmului trebuie să fie pozitiv: $|2 - x| > 0$, adică $|2 - x| \\ne 0$, deci $x \\ne 2$.\n\n**Pasul 2.** Obținerea inecuației $|2 - x| \\le 4$.\nScriem $-2 = \\log_{\\frac{1}{2}} 4$, deoarece $\\left(\\frac{1}{2}\\right)^{-2} = 4$. Inecuația devine\n$$\\log_{\\frac{1}{2}}|2-x| \\ge \\log_{\\frac{1}{2}} 4$$\nBaza $\\frac{1}{2}$ este cuprinsă între $0$ și $1$, deci funcția logaritmică este descrescătoare și schimbăm sensul inegalității: $|2 - x| \\le 4$.\n\n**Pasul 3.** Rezolvarea inecuației cu modul.\nInecuația $|2 - x| \\le 4$ este echivalentă cu $-4 \\le 2 - x \\le 4$, adică cu sistemul\n$$\\begin{cases} 2 - x \\le 4 \\\\ 2 - x \\ge -4 \\end{cases} \\Leftrightarrow \\begin{cases} x \\ge -2 \\\\ x \\le 6 \\end{cases} \\Leftrightarrow -2 \\le x \\le 6$$\n\n**Pasul 4.** Răspunsul.\nDin soluția $[-2; 6]$ excludem valoarea $x = 2$, care nu respectă domeniul de valori admisibile:\n$$\\boxed{[-2; 6] \\setminus \\{2\\}}$$',
    barem: [
      { descriere: "Obținerea DVA: $|2 - x| > 0 \\Leftrightarrow |2 - x| \\ne 0 \\Leftrightarrow x \\ne 2$", puncte_maxime: 1, explicatie: "Impunem ca argumentul logaritmului să fie strict pozitiv:\n$$|2-x| > 0$$\nModulul oricărui număr real este nenegativ, deci expresia este pozitivă dacă nu este nulă:\n$$|2-x| \\ne 0$$\nAsta înseamnă $2 - x \\ne 0$, adică:\n$$x \\ne 2$$" },
      { descriere: "Obținerea inecuației $|2 - x| \\le 4$", puncte_maxime: 2, explicatie: "Evaluăm exponentul negativ pentru a exprima $-2$ ca logaritm în baza $1/2$:\n$$\\begin{aligned} &\\left(\\frac{1}{2}\\right)^{-2} \\\\ &= 2^2 \\\\ &= 4 \\end{aligned}$$\nInecuația inițială devine:\n$$\\log_{\\frac{1}{2}}|2-x| \\ge \\log_{\\frac{1}{2}} 4$$\nDeoarece baza $1/2$ este sub unitate, funcția logaritmică este descrescătoare și schimbăm sensul inegalității:\n$$|2-x| \\le 4$$" },
      { descriere: "Rezolvarea inecuației $|2 - x| \\le 4$: $-2 \\le x \\le 6$", puncte_maxime: 4, explicatie: "Scriem inecuația cu modul sub formă de inegalitate dublă:\n$$-4 \\le 2 - x \\le 4$$\nScădem $2$ din fiecare membru:\n$$-4 - 2 \\le -x \\le 4 - 2$$\n$$-6 \\le -x \\le 2$$\nÎnmulțim cu $-1$ și schimbăm sensul inegalităților:\n$$-2 \\le x \\le 6$$" },
      { descriere: "Obținerea răspunsului corect: $\\boxed{[-2; 6] \\setminus \\{2\\}}$", puncte_maxime: 1, explicatie: "Intersectăm mulțimea de soluții obținută cu domeniul de valori admisibile:\n$$x \\in [-2; 6]$$\n$$x \\ne 2$$\nExcludem valoarea $2$ din intervalul obținut și scriem soluția finală:\n$$x \\in [-2; 6] \\setminus \\{2\\}$$" }
    ]
  },
  {
    id: 'log-il-006', categoryId: 'algebra', subcategoryId: 'inec-log',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Inecuație cu logaritmi în baze diferite și factor pătratic',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$x^2 \\log_9(x^2 - 6x + 9) \\ge 4\\log_3(3 - x)$$',
    solution: '**Pasul 1.** Determinarea domeniului de valori admisibile.\nArgumentul $\\log_3(3-x)$ cere $3 - x > 0$, adică $x < 3$. Argumentul $\\log_9(x^2 - 6x + 9)$ cere $x^2 - 6x + 9 = (x-3)^2 > 0$, adică $x \\ne 3$, condiție care rezultă din $x < 3$. Deci $x < 3$.\n\n**Pasul 2.** Aducerea logaritmilor la baza $3$.\nCum $x^2 - 6x + 9 = (3-x)^2$ și $9 = 3^2$, obținem\n$$\\log_9(x^2 - 6x + 9) = \\log_{3^2}(3-x)^2 = \\frac{2}{2}\\log_3(3-x) = \\log_3(3-x)$$\n\n**Pasul 3.** Obținerea inecuației $(x^2 - 4)\\log_3(3-x) \\ge 0$.\nÎnlocuim în inecuația dată: $x^2 \\log_3(3-x) \\ge 4\\log_3(3-x)$. Mutăm termenul din dreapta în stânga și dăm factor comun $\\log_3(3-x)$:\n$$(x^2 - 4)\\log_3(3-x) \\ge 0$$\n\n**Pasul 4.** Determinarea zerourilor funcției $f(x) = (x^2 - 4)\\log_3(3-x)$.\nDin $x^2 - 4 = 0$ obținem $x = -2$ sau $x = 2$, ambele mai mici decât $3$. Din $\\log_3(3-x) = 0$ obținem $3 - x = 1$, adică $x = 2$. Deci zerourile sunt $x = -2$ și $x = 2$.\n\n**Pasul 5.** Curba semnelor și răspunsul.\nStudiem semnul pe $(-\\infty; 3)$. Factorul $x^2 - 4$ este pozitiv pe $(-\\infty; -2) \\cup (2; 3)$ și negativ pe $(-2; 2)$. Factorul $\\log_3(3-x)$ este pozitiv pentru $3 - x > 1$, adică $x < 2$, și negativ pentru $2 < x < 3$. Înmulțim semnele celor doi factori pe fiecare interval:\n$$x \\in (-\\infty; -2): \\quad (+) \\cdot (+) = +$$\n$$x \\in (-2; 2): \\quad (-) \\cdot (+) = -$$\n$$x \\in (2; 3): \\quad (+) \\cdot (-) = -$$\nFuncția este nenegativă pe $(-\\infty; -2]$ și se anulează în $x = 2$:\n$$\\boxed{(-\\infty; -2] \\cup \\{2\\}}$$',
    barem: [
      { descriere: "Condiția de existență a logaritmilor: $x < 3$", puncte_maxime: 1, explicatie: "Impunem condițiile de existență pentru argumentele logaritmilor:\n$$\\begin{aligned} 3 - x &> 0 \\\\ x &< 3 \\end{aligned}$$\nPentru al doilea logaritm avem:\n$$x^2 - 6x + 9 = (x - 3)^2 > 0$$\nObținem $x \\ne 3$. Intersectând cu $x < 3$, domeniul admisibil este $x < 3$." },
      { descriere: "Obținerea $\\log_9(x^2 - 6x + 9) = \\log_3(3 - x)$", puncte_maxime: 2, explicatie: "Scriem baza $9 = 3^2$ și exprimăm argumentul prin $(3-x)^2$, având $x < 3$:\n$$x^2 - 6x + 9 = (3-x)^2$$\nFolosim formula puterii bazei și a argumentului:\n$$\\log_{a^k}(b^m) = \\tfrac{m}{k}\\log_a b$$\nObținem egalitatea dorită:\n$$\\begin{aligned} &\\log_9(x^2 - 6x + 9) \\\\ &= \\log_{3^2}(3-x)^2 \\\\ &= \\tfrac{2}{2}\\log_3(3-x) \\\\ &= \\log_3(3-x) \\end{aligned}$$" },
      { descriere: "Obținerea inecuației $(x^2 - 4)\\log_3(3 - x) \\ge 0$", puncte_maxime: 1, explicatie: "Înlocuim logaritmul transformat în inecuația inițială:\n$$x^2 \\log_3(3-x) \\ge 4\\log_3(3-x)$$\nTrecem termenul din dreapta în membru stâng și scoatem factor comun logaritmul:\n$$(x^2 - 4)\\log_3(3-x) \\ge 0$$" },
      { descriere: "Determinarea zerourilor funcției $f(x) = (x^2 - 4)\\log_3(3 - x)$", puncte_maxime: 2, explicatie: "Egalăm cu zero factorii pe domeniul $x < 3$. Din primul factor obținem:\n$$x^2 - 4 = 0 \\implies x = \\pm 2$$\nDin al doilea factor obținem:\n$$\\log_3(3-x) = 0 \\implies 3 - x = 1$$\n$$3 - x = 1 \\implies x = 2$$\nObținem zerourile $x = -2$ și $x = 2$." },
      { descriere: "Curba semnelor și obținerea răspunsului corect: $\\boxed{(-\\infty; -2] \\cup \\{2\\}}$", puncte_maxime: 2, explicatie: "Studiem semnul pe domeniul $x < 3$ în raport cu zerourile -2 și 2.\nPe intervalul $(-\\infty; -2)$ ambii factori sunt pozitivi:\n$$(+) \\cdot (+) = +$$\nPe $(-2; 2)$ și $(2; 3)$ produsul este negativ:\n$$(-) \\cdot (+) = - \\quad \\text{și} \\quad (+) \\cdot (-) = -$$\nInecuația fiind $\\ge 0$, selectăm semnele pozitive și zerourile:\n$$x \\in (-\\infty; -2] \\cup \\{2\\}$$" }
    ]
  },
  {
    id: 'log-il-007', categoryId: 'algebra', subcategoryId: 'inec-log',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Inecuație logaritmică cu bazele 5 și 0,2',
    statement: 'Rezolvați în $\\mathbb{R}$ inecuația\n$$\\log_5(4 - 3x) \\le \\log_{0{,}2} x$$',
    solution: '**Pasul 1.** Aducerea logaritmilor la baza $5$.\nCum $0{,}2 = \\frac{1}{5} = 5^{-1}$, avem\n$$\\log_{0{,}2} x = \\log_{5^{-1}} x = -\\log_5 x = \\log_5 \\frac{1}{x}$$\n\n**Pasul 2.** Obținerea sistemului.\nInecuația devine $\\log_5(4 - 3x) \\le \\log_5 \\frac{1}{x}$. Baza $5$ este mai mare decât $1$, deci păstrăm sensul inegalității: $4 - 3x \\le \\frac{1}{x}$. Argumentul din stânga trebuie să fie pozitiv: $4 - 3x > 0$. Argumentul $\\frac{1}{x}$ este pozitiv, deci $x > 0$. Obținem sistemul\n$$\\begin{cases} 4 - 3x > 0 \\\\ 4 - 3x \\le \\dfrac{1}{x} \\end{cases}$$\n\n**Pasul 3.** Rezolvarea sistemului.\nPrima inecuație dă $x < \\frac{4}{3}$.\nPentru a doua, mutăm totul în membrul stâng:\n$$4 - 3x - \\frac{1}{x} \\le 0 \\Leftrightarrow \\frac{-3x^2 + 4x - 1}{x} \\le 0$$\nNumărătorul se anulează pentru $3x^2 - 4x + 1 = 0$. Discriminantul este $\\Delta = 16 - 12 = 4$, iar rădăcinile sunt $x = \\frac{4 \\pm 2}{6}$, adică $x = \\frac{1}{3}$ și $x = 1$. Numitorul se anulează pentru $x = 0$.\nNumărătorul $-3x^2 + 4x - 1$ are coeficientul lui $x^2$ negativ, deci este pozitiv între rădăcini și negativ în afara lor. Împărțim semnul numărătorului la semnul numitorului pe fiecare interval:\n$$x \\in (-\\infty; 0): \\quad \\frac{(-)}{(-)} = +$$\n$$x \\in \\left(0; \\frac{1}{3}\\right): \\quad \\frac{(-)}{(+)} = -$$\n$$x \\in \\left(\\frac{1}{3}; 1\\right): \\quad \\frac{(+)}{(+)} = +$$\n$$x \\in (1; +\\infty): \\quad \\frac{(-)}{(+)} = -$$\nFracția este $\\le 0$ pentru $x \\in \\left(0; \\frac{1}{3}\\right] \\cup [1; +\\infty)$. Intersectăm cu $x < \\frac{4}{3}$:\n$$\\boxed{\\left(0; \\frac{1}{3}\\right] \\cup \\left[1; \\frac{4}{3}\\right)}$$',
    barem: [
      { descriere: "$\\log_{0{,}2} x = -\\log_5 x = \\log_5 \\frac{1}{x}$", puncte_maxime: 2, explicatie: "Scriem baza $0{,}2$ sub formă de fracție și apoi ca putere a lui $5$:\n$$0{,}2 = \\frac{1}{5} = 5^{-1}$$\nSchimbăm baza logaritmului și trecem exponentul în fața logaritmului:\n$$\\begin{aligned} &\\log_{0{,}2} x \\\\ &= \\log_{5^{-1}} x \\\\ &= -\\log_5 x \\\\ &= \\log_5 \\frac{1}{x} \\end{aligned}$$" },
      { descriere: "Obținerea sistemului $4 - 3x > 0$ și $4 - 3x \\le \\frac{1}{x}$ (câte 1 p. pentru fiecare condiție)", puncte_maxime: 2, explicatie: "Deoarece baza $5 > 1$, păstrăm sensul inegalității pentru argumente:\n$$4 - 3x \\le \\frac{1}{x}$$\nCondițiile ca argumentele logaritmilor să fie pozitive sunt $4 - 3x > 0$ și $x > 0$. Obținem sistemul:\n$$\\begin{aligned} 4 - 3x &> 0 \\\\ 4 - 3x &\\le \\frac{1}{x} \\end{aligned}$$" },
      { descriere: "Rezolvarea sistemului, cu răspunsul $\\boxed{\\left(0; \\frac{1}{3}\\right] \\cup \\left[1; \\frac{4}{3}\\right)}$ (1 p. pentru rezolvarea inecuației $4 - 3x > 0$; 1 p. pentru obținerea inecuației $\\frac{-3x^2 + 4x - 1}{x} \\le 0$; 1 p. pentru determinarea zerourilor numitorului și numărătorului; 1 p. pentru curba semnelor și obținerea răspunsului corect)", puncte_maxime: 4, explicatie: "Rezolvăm prima condiție $4 - 3x > 0$:\n$$x < \\frac{4}{3}$$\nAducem la același numitor a doua inecuație:\n$$\\frac{-3x^2 + 4x - 1}{x} \\le 0$$\nAflăm zerourile numărătorului $x \\in \\{1/3, 1\\}$ și ale numitorului $x = 0$ pentru a stabili semnele:\n$$x \\in \\left(0; \\frac{1}{3}\\right] \\cup [1; +\\infty)$$\nIntersectăm cu condiția $x < 4/3$:\n$$x \\in \\left(0; \\frac{1}{3}\\right] \\cup \\left[1; \\frac{4}{3}\\right)$$" }
    ]
  },

  /* ============================================================
     ALGEBRĂ — Trigonometrie
     ============================================================ */
  {
    id: 'trig-001', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Ecuație trigonometrică cu radical la numitor',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\frac{2\\cos^2 x + \\cos x}{\\sqrt{\\sin x}} = 0$$',
    solution: '**Pasul 1.** Obținerea sistemului.\nFracția are sens dacă $\\sin x > 0$ (radicandul este nenegativ, iar numitorul trebuie să fie nenul). O fracție este nulă dacă numărătorul este nul. Descompunem numărătorul:\n$$2\\cos^2 x + \\cos x = \\cos x\\,(2\\cos x + 1)$$\nDeci $\\cos x = 0$ sau $\\cos x = -\\frac{1}{2}$. Obținem sistemul\n$$\\left\\{\\begin{aligned} &\\sin x > 0 \\\\ &\\left[\\begin{aligned} &\\cos x = 0 \\\\ &\\cos x = -\\tfrac{1}{2} \\end{aligned}\\right. \\end{aligned}\\right.$$\n\n**Pasul 2.** Rezolvarea ecuației $\\cos x = 0$ în condiția $\\sin x > 0$.\nSoluțiile ecuației $\\cos x = 0$ sunt $x = \\frac{\\pi}{2} + k\\pi$, $k \\in \\mathbb{Z}$. Pentru ele, $\\sin\\left(\\frac{\\pi}{2} + k\\pi\\right) = \\cos(k\\pi) = (-1)^k$. Condiția $\\sin x > 0$ cere $(-1)^k = 1$, adică $k$ par, $k = 2n$. Rămân soluțiile $x = \\frac{\\pi}{2} + 2n\\pi$, $n \\in \\mathbb{Z}$.\n\n**Pasul 3.** Rezolvarea ecuației $\\cos x = -\\frac{1}{2}$ în condiția $\\sin x > 0$.\nSoluțiile ecuației sunt $x = \\pm\\frac{2\\pi}{3} + 2m\\pi$, $m \\in \\mathbb{Z}$. Pentru $x = \\frac{2\\pi}{3} + 2m\\pi$ avem $\\sin x = \\frac{\\sqrt{3}}{2} > 0$, deci convine. Pentru $x = -\\frac{2\\pi}{3} + 2m\\pi$ avem $\\sin x = -\\frac{\\sqrt{3}}{2} < 0$, deci nu convine. Rămân soluțiile $x = \\frac{2\\pi}{3} + 2m\\pi$, $m \\in \\mathbb{Z}$.\n\n**Pasul 4.** Răspunsul.\nReunind cele două familii de soluții obținute, ecuația are soluțiile\n$$\\begin{aligned} x &= \\frac{\\pi}{2} + 2k\\pi, \\quad k \\in \\mathbb{Z} \\\\ x &= \\frac{2\\pi}{3} + 2m\\pi, \\quad m \\in \\mathbb{Z} \\end{aligned}$$\nMulțimea soluțiilor este reuniunea celor două familii: $\\boxed{\\left\\{\\frac{\\pi}{2} + 2k\\pi,\\ k \\in \\mathbb{Z}\\right\\} \\cup \\left\\{\\frac{2\\pi}{3} + 2m\\pi,\\ m \\in \\mathbb{Z}\\right\\}}$',
    barem: [
      { descriere: "Obținerea sistemului: $\\sin x > 0$ și $\\cos x = 0$ sau $\\cos x = -\\frac{1}{2}$ (1 p. pentru $\\sin x > 0$; 1 p. pentru $\\cos x = 0$ sau $\\cos x = -\\frac{1}{2}$)", puncte_maxime: 2, explicatie: "Impunem condiția $\\sin x > 0$ pentru ca numitorul să aibă sens. Egalăm numărătorul cu zero:\n$$2\\cos^2 x + \\cos x = 0$$\nScoatem factor comun pe $\\cos x$:\n$$\\cos x\\,(2\\cos x + 1) = 0$$\nEgalăm fiecare factor cu zero și obținem sistemul format din $\\sin x > 0$ și egalitățile:\n$$\\cos x = 0 \\quad \\text{sau} \\quad \\cos x = -\\tfrac{1}{2}$$" },
      { descriere: "Rezolvarea, în condiția $\\sin x > 0$, a ecuației $\\cos x = 0$", puncte_maxime: 2, explicatie: "Rezolvăm ecuația $\\cos x = 0$, care are soluțiile generale:\n$$x = \\frac{\\pi}{2} + k\\pi, \\quad k \\in \\mathbb{Z}$$\nVerificăm condiția $\\sin x > 0$ folosind formula de reducere:\n$$\\sin\\left(\\frac{\\pi}{2} + k\\pi\\right) = (-1)^k$$\nCondiția $(-1)^k > 0$ cere ca $k = 2n$ să fie par. Obținem soluțiile valide:\n$$x = \\frac{\\pi}{2} + 2n\\pi, \\quad n \\in \\mathbb{Z}$$" },
      { descriere: "Rezolvarea, în condiția $\\sin x > 0$, a ecuației $\\cos x = -\\frac{1}{2}$", puncte_maxime: 3, explicatie: "Rezolvăm ecuația cu cosinus negativ, obținând ramurile de soluții:\n$$x = \\pm \\frac{2\\pi}{3} + 2m\\pi, \\quad m \\in \\mathbb{Z}$$\nTestăm prima ramură în condiția $\\sin x > 0$:\n$$\\sin\\left(\\frac{2\\pi}{3} + 2m\\pi\\right) = \\frac{\\sqrt{3}}{2} > 0$$\nTestăm a doua ramură:\n$$\\sin\\left(-\\frac{2\\pi}{3} + 2m\\pi\\right) = -\\frac{\\sqrt{3}}{2} < 0$$\nPăstrăm doar ramura care satisface condiția:\n$$x = \\frac{2\\pi}{3} + 2m\\pi, \\quad m \\in \\mathbb{Z}$$" },
      { descriere: "Scrierea răspunsului corect", puncte_maxime: 1, explicatie: "Reunim soluțiile valide obținute la pașii anteriori:\n$$\\left\\{\\frac{\\pi}{2} + 2k\\pi,\\ k \\in \\mathbb{Z}\\right\\} \\cup \\left\\{\\frac{2\\pi}{3} + 2m\\pi,\\ m \\in \\mathbb{Z}\\right\\}$$" }
    ]
  },
  {
    id: 'trig-002', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Valoarea unei expresii cu sin 2x și tg x',
    statement: 'Determinați valoarea expresiei $E(x) = 169\\sin(2x) - 50\\operatorname{tg} x$, dacă se cunoaște că $\\sin x = \\frac{12}{13}$, $x \\in \\left(\\frac{\\pi}{2}; \\pi\\right)$.',
    solution: '**Pasul 1.** Obținerea lui $\\cos^2 x$.\nDin identitatea fundamentală $\\sin^2 x + \\cos^2 x = 1$ obținem\n$$\\cos^2 x = 1 - \\sin^2 x = 1 - \\frac{144}{169} = \\frac{25}{169}$$\n\n**Pasul 2.** Obținerea lui $\\cos x$.\nDin $\\cos^2 x = \\frac{25}{169}$ avem $\\cos x = \\pm\\frac{5}{13}$. Unghiul $x$ aparține intervalului $\\left(\\frac{\\pi}{2}; \\pi\\right)$, unde cosinusul este negativ, deci\n$$\\cos x = -\\frac{5}{13}$$\n\n**Pasul 3.** Calcularea termenilor expresiei și a valorii $E(x)$.\nPentru primul termen folosim $\\sin(2x) = 2\\sin x\\cos x$:\n$$\\sin(2x) = 2 \\cdot \\frac{12}{13} \\cdot \\left(-\\frac{5}{13}\\right) = -\\frac{120}{169}, \\quad \\text{deci} \\quad 169\\sin(2x) = -120$$\nPentru al doilea termen folosim $\\operatorname{tg} x = \\frac{\\sin x}{\\cos x}$:\n$$\\operatorname{tg} x = \\frac{12/13}{-5/13} = -\\frac{12}{5}, \\quad \\text{deci} \\quad -50\\operatorname{tg} x = -50 \\cdot \\left(-\\frac{12}{5}\\right) = 120$$\nAtunci $E(x) = -120 + 120$:\n$$\\boxed{0}$$',
    barem: [
      { descriere: "Obținerea $\\cos^2 x = \\frac{25}{169}$", puncte_maxime: 2, explicatie: "Aplicăm identitatea trigonometrică fundamentală:\n$$\\sin^2 x + \\cos^2 x = 1$$\nExprimăm $\\cos^2 x$, înlocuim valoarea dată a sinusului și calculăm:\n$$\\begin{aligned} \\cos^2 x &= 1 - \\left(\\frac{12}{13}\\right)^2 \\\\ &= 1 - \\frac{144}{169} \\\\ &= \\frac{25}{169} \\end{aligned}$$" },
      { descriere: "Obținerea $\\cos x = -\\frac{5}{13}$", puncte_maxime: 2, explicatie: "Extragem rădăcina pătrată din valoarea lui $\\cos^2 x$:\n$$\\cos x = \\pm\\sqrt{\\frac{25}{169}} = \\pm\\frac{5}{13}$$\nDeoarece unghiul $x$ aparține cadranului II, cosinusul este negativ:\n$$x \\in \\left(\\frac{\\pi}{2}; \\pi\\right) \\implies \\cos x < 0$$\nPrin urmare, obținem valoarea cosinusului:\n$$\\cos x = -\\frac{5}{13}$$" },
      { descriere: "Obținerea valorii $E(x)$, cu răspunsul $\\boxed{0}$ (câte 2 p. pentru fiecare termen al expresiei)", puncte_maxime: 4, explicatie: "Calculăm primul termen folosind formula sinusului de unghi dublu:\n$$\\begin{aligned} &169\\sin(2x) \\\\ &= 169 \\cdot 2 \\cdot \\frac{12}{13} \\cdot \\left(-\\frac{5}{13}\\right) \\\\ &= 169 \\cdot \\left(-\\frac{120}{169}\\right) \\\\ &= -120 \\end{aligned}$$\nCalculăm al doilea termen exprimând tangenta ca raport dintre sinus și cosinus:\n$$\\begin{aligned} &-50\\operatorname{tg} x \\\\ &= -50 \\cdot \\frac{12/13}{-5/13} \\\\ &= -50 \\cdot \\left(-\\frac{12}{5}\\right) \\\\ &= 120 \\end{aligned}$$\nÎnsumăm valorile celor doi termeni pentru a obține $E(x)$:\n$$E(x) = -120 + 120 = 0$$" }
    ]
  },
  {
    id: 'trig-003', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Expresie trigonometrică cu diferența puterilor a patra',
    statement: 'Fie $E(\\alpha) = (\\sin\\alpha + \\cos\\alpha)^2 + \\sin^4\\alpha - \\cos^4\\alpha$. Arătați că $E\\left(\\frac{\\pi}{8}\\right)$ este un număr natural.',
    solution: '**Pasul 1.** Dezvoltarea primului termen.\n$$(\\sin\\alpha + \\cos\\alpha)^2 = \\sin^2\\alpha + 2\\sin\\alpha\\cos\\alpha + \\cos^2\\alpha = 1 + \\sin(2\\alpha)$$\n\n**Pasul 2.** Simplificarea diferenței $\\sin^4\\alpha - \\cos^4\\alpha$.\nFolosim formula $a^2 - b^2 = (a-b)(a+b)$ și identitatea $\\sin^2\\alpha + \\cos^2\\alpha = 1$:\n$$\\sin^4\\alpha - \\cos^4\\alpha = (\\sin^2\\alpha - \\cos^2\\alpha)(\\sin^2\\alpha + \\cos^2\\alpha) = \\sin^2\\alpha - \\cos^2\\alpha = -\\cos(2\\alpha)$$\n\n**Pasul 3.** Calcularea lui $E\\left(\\frac{\\pi}{8}\\right)$.\nDin pașii anteriori, $E(\\alpha) = 1 + \\sin(2\\alpha) - \\cos(2\\alpha)$. Pentru $\\alpha = \\frac{\\pi}{8}$ avem $2\\alpha = \\frac{\\pi}{4}$:\n$$E\\left(\\frac{\\pi}{8}\\right) = 1 + \\sin\\frac{\\pi}{4} - \\cos\\frac{\\pi}{4} = 1 + \\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2} = 1$$\nDeoarece $1$ este număr natural, afirmația este demonstrată.',
    barem: [
      { descriere: "$(\\sin\\alpha + \\cos\\alpha)^2 = 1 + \\sin(2\\alpha)$", puncte_maxime: 2, explicatie: "Dezvoltăm pătratul sumei:\n$$\\begin{aligned} &(\\sin\\alpha + \\cos\\alpha)^2 \\\\ &= \\sin^2\\alpha + 2\\sin\\alpha\\cos\\alpha + \\cos^2\\alpha \\end{aligned}$$\nUtilizăm identitatea fundamentală:\n$$\\sin^2\\alpha + \\cos^2\\alpha = 1$$\nUtilizăm formula unghiului dublu:\n$$2\\sin\\alpha\\cos\\alpha = \\sin(2\\alpha)$$\nÎnlocuim aceste relații și obținem:\n$$(\\sin\\alpha + \\cos\\alpha)^2 = 1 + \\sin(2\\alpha)$$" },
      { descriere: "Obținerea $\\sin^4\\alpha - \\cos^4\\alpha = \\sin^2\\alpha - \\cos^2\\alpha = -\\cos(2\\alpha)$", puncte_maxime: 3, explicatie: "Descompunem diferența de pătrate:\n$$\\begin{aligned} &\\sin^4\\alpha - \\cos^4\\alpha \\\\ &= (\\sin^2\\alpha - \\cos^2\\alpha)(\\sin^2\\alpha + \\cos^2\\alpha) \\end{aligned}$$\nFolosim formula unghiului dublu pentru cosinus:\n$$\\cos(2\\alpha) = \\cos^2\\alpha - \\sin^2\\alpha$$\nÎnlocuim suma cu $1$ și simplificăm:\n$$\\begin{aligned} &\\sin^4\\alpha - \\cos^4\\alpha \\\\ &= \\sin^2\\alpha - \\cos^2\\alpha \\\\ &= -\\cos(2\\alpha) \\end{aligned}$$" },
      { descriere: "$E\\left(\\frac{\\pi}{8}\\right) = 1 + \\sin\\frac{\\pi}{4} - \\cos\\frac{\\pi}{4} = 1$, deci $E\\left(\\frac{\\pi}{8}\\right) \\in \\mathbb{N}$", puncte_maxime: 3, explicatie: "Înlocuim expresiile obținute în enunț:\n$$E(\\alpha) = 1 + \\sin(2\\alpha) - \\cos(2\\alpha)$$\nCalculăm dublul unghiului dat:\n$$2 \\cdot \\frac{\\pi}{8} = \\frac{\\pi}{4}$$\nFolosim valorile trigonometrice:\n$$\\sin\\frac{\\pi}{4} = \\cos\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}$$\nÎnlocuim și calculăm final:\n$$\\begin{aligned} &E\\left(\\frac{\\pi}{8}\\right) \\\\ &= 1 + \\sin\\frac{\\pi}{4} - \\cos\\frac{\\pi}{4} \\\\ &= 1 + \\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2} \\\\ &= 1 \\end{aligned}$$\nDeoarece $1 \\in \\mathbb{N}$, numărul obținut este natural." }
    ]
  },
  {
    id: 'trig-004', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Ecuație trigonometrică pentru unghiul unui triunghi',
    statement: 'Într-un triunghi, $\\alpha$ este măsura în grade a unui unghi. Determinați $\\alpha$, dacă se cunoaște că $\\cos(2\\alpha) + \\sin\\alpha - 1 = 0$.',
    solution: '**Pasul 1.** Obținerea ecuației în $\\sin\\alpha$.\nFolosim formula $\\cos(2\\alpha) = 1 - 2\\sin^2\\alpha$ și ecuația devine\n$$1 - 2\\sin^2\\alpha + \\sin\\alpha - 1 = 0 \\iff \\sin\\alpha - 2\\sin^2\\alpha = 0$$\n\n**Pasul 2.** Obținerea totalității.\nDăm factor comun: $\\sin\\alpha\\,(1 - 2\\sin\\alpha) = 0$. Un produs este nul dacă un factor este nul:\n$$\\left[\\begin{aligned} &\\sin\\alpha = 0 \\\\ &\\sin\\alpha = \\tfrac{1}{2} \\end{aligned}\\right.$$\n\n**Pasul 3.** Rezolvarea ecuației $\\sin\\alpha = 0$.\nUnghiul $\\alpha$ este unghi al unui triunghi, deci $\\alpha \\in (0^\\circ; 180^\\circ)$. În acest interval $\\sin\\alpha > 0$, deci ecuația $\\sin\\alpha = 0$ nu are soluții (valorile $0^\\circ$ și $180^\\circ$ nu sunt unghiuri ale unui triunghi).\n\n**Pasul 4.** Rezolvarea ecuației $\\sin\\alpha = \\frac{1}{2}$ și răspunsul.\nÎn intervalul $(0^\\circ; 180^\\circ)$ ecuația $\\sin\\alpha = \\frac{1}{2}$ are soluțiile $\\alpha = 30^\\circ$ și $\\alpha = 180^\\circ - 30^\\circ = 150^\\circ$.\n$$\\boxed{\\{30^\\circ; 150^\\circ\\}}$$',
    barem: [
      { descriere: "Obținerea ecuației $\\sin\\alpha - 2\\sin^2\\alpha = 0$", puncte_maxime: 2, explicatie: "Aplicăm formula pentru cosinusul unghiului dublu:\n$$\\cos(2\\alpha) = 1 - 2\\sin^2\\alpha$$\nÎnlocuim această expresie în ecuația dată:\n$$1 - 2\\sin^2\\alpha + \\sin\\alpha - 1 = 0$$\nScădem termenii liberi $1$ și $-1$ pentru simplificare:\n$$\\sin\\alpha - 2\\sin^2\\alpha = 0$$" },
      { descriere: "Obținerea totalității $\\sin\\alpha = 0$ sau $\\sin\\alpha = \\frac{1}{2}$ (câte 1 p. pentru fiecare ecuație)", puncte_maxime: 2, explicatie: "Dăm factor comun pe $\\sin\\alpha$:\n$$\\sin\\alpha(1 - 2\\sin\\alpha) = 0$$\nPrima ecuație din totalitate este:\n$$\\sin\\alpha = 0$$\nA doua ecuație din totalitate este:\n$$1 - 2\\sin\\alpha = 0$$\nTrecem termenul liber și obținem:\n$$\\sin\\alpha = \\tfrac{1}{2}$$" },
      { descriere: "Rezolvarea ecuației $\\sin\\alpha = 0$, în condiția $\\alpha \\in (0^\\circ; 180^\\circ)$", puncte_maxime: 2, explicatie: "Măsura $\\alpha$ este unghi al unui triunghi, deci avem:\n$$\\alpha \\in (0^\\circ; 180^\\circ)$$\nPe acest interval deschis, funcția sinus este strict pozitivă:\n$$\\sin\\alpha > 0$$\nRezultă că prima ecuație nu are soluții pe intervalul dat:\n$$\\sin\\alpha = 0 \\implies \\alpha \\in \\emptyset$$" },
      { descriere: "Rezolvarea ecuației $\\sin\\alpha = \\frac{1}{2}$, în condiția $\\alpha \\in (0^\\circ; 180^\\circ)$, și scrierea răspunsului corect: $\\boxed{\\{30^\\circ; 150^\\circ\\}}$", puncte_maxime: 2, explicatie: "Prima soluție este unghiul de $30^\\circ$:\n$$\\alpha = 30^\\circ$$\ndeoarece valoarea sinusului său este:\n$$\\sin 30^\\circ = \\tfrac{1}{2}$$\nA doua soluție rezultă prin scădere din $180^\\circ$:\n$$\\alpha = 180^\\circ - 30^\\circ = 150^\\circ$$\nScriem mulțimea finală a soluțiilor:\n$$\\{30^\\circ; 150^\\circ\\}$$" }
    ]
  },
  {
    id: 'trig-005', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Expresie cu cosinusuri redusă la cos 2α',
    statement: 'Fie expresia $E(\\alpha) = (\\cos\\alpha + 1)^2 + (\\cos\\alpha - 1)^2 - 3$. Arătați că valoarea expresiei $2\\sqrt{3} \\cdot E(15^\\circ)$ este un număr natural.',
    solution: '**Pasul 1.** Simplificarea expresiei.\nDezvoltăm cele două pătrate:\n$$E(\\alpha) = \\cos^2\\alpha + 2\\cos\\alpha + 1 + \\cos^2\\alpha - 2\\cos\\alpha + 1 - 3 = 2\\cos^2\\alpha - 1$$\n\n**Pasul 2.** Aplicarea formulei cosinusului unghiului dublu.\nCum $\\cos(2\\alpha) = 2\\cos^2\\alpha - 1$, obținem\n$$E(\\alpha) = \\cos(2\\alpha)$$\n\n**Pasul 3.** Calcularea valorii cerute.\nPentru $\\alpha = 15^\\circ$ avem $2\\alpha = 30^\\circ$, deci $E(15^\\circ) = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$. Atunci\n$$2\\sqrt{3} \\cdot E(15^\\circ) = 2\\sqrt{3} \\cdot \\frac{\\sqrt{3}}{2} = 3$$\nDeoarece $3$ este număr natural, afirmația este demonstrată.',
    barem: [
      { descriere: "Obținerea $E(\\alpha) = 2\\cos^2\\alpha - 1$", puncte_maxime: 3, explicatie: "Dezvoltăm pătratele binomului $(a+b)^2$ și $(a-b)^2$ din expresia $E(\\alpha)$:\n$$(\\cos\\alpha + 1)^2 = \\cos^2\\alpha + 2\\cos\\alpha + 1$$\n$$(\\cos\\alpha - 1)^2 = \\cos^2\\alpha - 2\\cos\\alpha + 1$$\nÎnlocuim în expresie și reducem termenii $+2\\cos\\alpha$ și $-2\\cos\\alpha$:\n$$\\begin{aligned} &E(\\alpha) \\\\ &= 2\\cos^2\\alpha + 2 - 3 \\\\ &= 2\\cos^2\\alpha - 1 \\end{aligned}$$" },
      { descriere: "Obținerea $E(\\alpha) = \\cos(2\\alpha)$", puncte_maxime: 3, explicatie: "Aplicăm formula cosinusului unghiului dublu:\n$$\\cos(2\\alpha) = 2\\cos^2\\alpha - 1$$\nÎnlocuim această relație în expresia $E(\\alpha)$ și obținem:\n$$E(\\alpha) = \\cos(2\\alpha)$$" },
      { descriere: "Obținerea $2\\sqrt{3}\\,E(15^\\circ) = 3$", puncte_maxime: 2, explicatie: "Evaluăm expresia $E(15^\\circ)$ folosind $\\alpha = 15^\\circ$:\n$$E(15^\\circ) = \\cos(2 \\cdot 15^\\circ) = \\cos 30^\\circ$$\nȘtiind valoarea tabelară a cosinusului:\n$$\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$$\nCalculăm produsul din cerință:\n$$\\begin{aligned} &2\\sqrt{3} \\cdot E(15^\\circ) \\\\ &= 2\\sqrt{3} \\cdot \\frac{\\sqrt{3}}{2} \\\\ &= \\frac{2 \\cdot 3}{2} \\\\ &= 3 \\end{aligned}$$\nDeoarece 3 este un număr natural ($3 \\in \\mathbb{N}$), afirmația este demonstrată." }
    ]
  },
  {
    id: 'trig-006', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Numărul de soluții ale unei ecuații cu cos și tg',
    statement: 'Determinați numărul de soluții reale ale ecuației $\\dfrac{13\\cos\\alpha + 5}{5\\operatorname{tg}\\alpha + 12} = 0$, care aparțin intervalului $(-\\pi; \\pi)$.',
    solution: '**Pasul 1.** Obținerea sistemului.\nO fracție este nulă dacă numărătorul este nul, iar numitorul este definit și nenul:\n$$\\begin{cases} 13\\cos\\alpha + 5 = 0 \\\\ 5\\operatorname{tg}\\alpha + 12 \\ne 0 \\end{cases}$$\n\n**Pasul 2.** Aflarea lui $\\sin\\alpha$ din prima ecuație.\nDin $13\\cos\\alpha + 5 = 0$ obținem $\\cos\\alpha = -\\frac{5}{13}$. Atunci $\\sin^2\\alpha = 1 - \\frac{25}{169} = \\frac{144}{169}$, deci\n$$\\left[\\begin{aligned} &\\sin\\alpha = \\tfrac{12}{13} \\\\ &\\sin\\alpha = -\\tfrac{12}{13} \\end{aligned}\\right.$$\n\n**Pasul 3.** Verificarea condiției $5\\operatorname{tg}\\alpha + 12 \\ne 0$.\nFolosim $\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ cu $\\cos\\alpha = -\\frac{5}{13}$.\nPentru $\\sin\\alpha = \\frac{12}{13}$ obținem $\\operatorname{tg}\\alpha = \\frac{12/13}{-5/13} = -\\frac{12}{5}$, deci $5\\operatorname{tg}\\alpha + 12 = -12 + 12 = 0$: valoarea nu convine.\nPentru $\\sin\\alpha = -\\frac{12}{13}$ obținem $\\operatorname{tg}\\alpha = \\frac{-12/13}{-5/13} = \\frac{12}{5}$, deci $5\\operatorname{tg}\\alpha + 12 = 12 + 12 = 24 \\ne 0$: valoarea convine.\n\n**Pasul 4.** Numărul de soluții.\nPe intervalul $(-\\pi; \\pi)$ ecuația $\\cos\\alpha = -\\frac{5}{13}$ are două soluții, simetrice față de $0$: una cu $\\sin\\alpha > 0$ (în cadranul al doilea) și una cu $\\sin\\alpha < 0$ (în cadranul al treilea). Prima nu convine, a doua convine. Deci ecuația are o singură soluție:\n$$\\boxed{1}$$',
    barem: [
      { descriere: "Obținerea sistemului $13\\cos\\alpha + 5 = 0$ și $5\\operatorname{tg}\\alpha + 12 \\ne 0$ (câte 1 p. pentru fiecare condiție)", puncte_maxime: 2, explicatie: "Egalăm numărătorul cu zero și punem condiția ca numitorul să fie nenul. Obținem prima ecuație:\n$$13\\cos\\alpha + 5 = 0$$\nObținem condiția de neanulare pentru numitor:\n$$5\\operatorname{tg}\\alpha + 12 \\ne 0$$" },
      { descriere: "Obținerea, din $\\cos\\alpha = -\\frac{5}{13}$, a totalității $\\sin\\alpha = \\frac{12}{13}$ sau $\\sin\\alpha = -\\frac{12}{13}$", puncte_maxime: 2, explicatie: "Aflăm cosinusul din prima ecuație:\n$$\\cos\\alpha = -\\tfrac{5}{13}$$\nCalculăm pătratul sinusului folosind identitatea fundamentală:\n$$\\begin{aligned} &\\sin^2\\alpha \\\\ &= 1 - \\cos^2\\alpha \\\\ &= 1 - \\tfrac{25}{169} \\\\ &= \\tfrac{144}{169} \\end{aligned}$$\nExtragerea rădăcinii pătrate ne dă două posibilități:\n$$\\sin\\alpha = \\tfrac{12}{13} \\quad \\text{sau} \\quad \\sin\\alpha = -\\tfrac{12}{13}$$" },
      { descriere: "Obținerea, pentru $\\sin\\alpha = \\frac{12}{13}$ și $\\cos\\alpha = -\\frac{5}{13}$, a valorii $\\operatorname{tg}\\alpha = -\\frac{12}{5}$; obținerea, pentru $\\sin\\alpha = -\\frac{12}{13}$ și $\\cos\\alpha = -\\frac{5}{13}$, a valorii $\\operatorname{tg}\\alpha = \\frac{12}{5}$", puncte_maxime: 3, explicatie: "Calculăm tangenta pentru prima valoare a sinusului:\n$$\\operatorname{tg}\\alpha = \\frac{12/13}{-5/13} = -\\tfrac{12}{5}$$\nVerificăm condiția numitorului:\n$$5\\left(-\\tfrac{12}{5}\\right) + 12 = -12 + 12 = 0$$\nCalculăm tangenta pentru a doua valoare a sinusului:\n$$\\operatorname{tg}\\alpha = \\frac{-12/13}{-5/13} = \\tfrac{12}{5}$$\nVerificăm condiția numitorului:\n$$5\\left(\\tfrac{12}{5}\\right) + 12 = 12 + 12 = 24$$" },
      { descriere: "Obținerea răspunsului corect: o soluție, $\\boxed{1}$", puncte_maxime: 1, explicatie: "Pe intervalul $(-\\pi; \\pi)$, ecuația are două soluții:\n$$\\cos\\alpha = -\\tfrac{5}{13}$$\nSoluția din cadranul II cu sinus pozitiv nu convine, iar cea din cadranul III cu sinus negativ convine.\nAșadar, numărul de soluții reale este 1." }
    ]
  },
  {
    id: 'trig-007', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Valoarea unui unghi din tangenta sumei',
    statement: 'Determinați valoarea lui $\\beta \\in \\left(\\frac{\\pi}{2}; \\pi\\right)$, pentru care $\\operatorname{tg}(\\alpha + \\beta) = 2$ și $\\operatorname{tg}\\alpha = -3$.',
    solution: '**Pasul 1.** Obținerea ecuației în $\\operatorname{tg}\\beta$.\nFolosim formula tangentei sumei $\\operatorname{tg}(\\alpha + \\beta) = \\frac{\\operatorname{tg}\\alpha + \\operatorname{tg}\\beta}{1 - \\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$ cu $\\operatorname{tg}\\alpha = -3$:\n$$\\frac{-3 + \\operatorname{tg}\\beta}{1 + 3\\operatorname{tg}\\beta} = 2$$\n\n**Pasul 2.** Rezolvarea ecuației.\nNotăm $t = \\operatorname{tg}\\beta$. Din $\\frac{-3 + t}{1 + 3t} = 2$ obținem $-3 + t = 2 + 6t$, adică $-5t = 5$, deci $t = -1$. Numitorul $1 + 3t = -2$ este nenul, deci valoarea convine:\n$$\\operatorname{tg}\\beta = -1$$\n\n**Pasul 3.** Aflarea lui $\\beta$.\nUnghiul $\\beta$ aparține intervalului $\\left(\\frac{\\pi}{2}; \\pi\\right)$, unde $\\operatorname{tg}\\beta = -1$ pentru $\\beta = \\pi - \\frac{\\pi}{4}$:\n$$\\boxed{\\frac{3\\pi}{4}}$$',
    barem: [
      { descriere: "Obținerea $\\frac{-3 + \\operatorname{tg}\\beta}{1 + 3\\operatorname{tg}\\beta} = 2$", puncte_maxime: 2, explicatie: "Aplicăm formula tangentei sumei:\n$$\\operatorname{tg}(\\alpha + \\beta) = \\frac{\\operatorname{tg}\\alpha + \\operatorname{tg}\\beta}{1 - \\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$$\nÎnlocuim valorile din enunț:\n$$\\frac{-3 + \\operatorname{tg}\\beta}{1 - (-3)\\operatorname{tg}\\beta} = 2$$\nEfectuăm înmulțirea la numitor:\n$$\\frac{-3 + \\operatorname{tg}\\beta}{1 + 3\\operatorname{tg}\\beta} = 2$$" },
      { descriere: "Obținerea $\\operatorname{tg}\\beta = -1$", puncte_maxime: 3, explicatie: "Notăm cu $t$ expresia tangentei și rescriem ecuația:\n$$\\frac{-3 + t}{1 + 3t} = 2$$\nÎnmulțim ambele părți cu numitorul $1 + 3t$:\n$$\\begin{aligned} -3 + t &= 2(1 + 3t) \\\\ -3 + t &= 2 + 6t \\end{aligned}$$\nTrecem termenii cu $t$ în dreapta și numerele în stânga:\n$$\\begin{aligned} -5 &= 5t \\\\ t &= -1 \\end{aligned}$$\nRevenim la notația inițială cu $t = -1$:\n$$\\operatorname{tg}\\beta = -1$$" },
      { descriere: "Obținerea $\\beta = \\boxed{\\frac{3\\pi}{4}}$", puncte_maxime: 3, explicatie: "Căutăm unghiul $\\beta$ din intervalul dat cu tangenta $-1$:\n$$\\beta = \\pi - \\frac{\\pi}{4}$$\nAplicăm formula de reducere la primul cadran:\n$$\\operatorname{tg}\\left(\\pi - \\frac{\\pi}{4}\\right) = -\\operatorname{tg}\\frac{\\pi}{4} = -1$$\nScădem fracțiile aducând la numitorul comun 4:\n$$\\begin{aligned} \\beta &= \\frac{4\\pi}{4} - \\frac{\\pi}{4} \\\\ &= \\frac{3\\pi}{4} \\end{aligned}$$" }
    ]
  },
  {
    id: 'trig-008', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Sinusul unei sume cu unghiul în cadranul al treilea',
    statement: 'Calculați $\\sin\\left(\\alpha + \\frac{\\pi}{3}\\right)$, dacă se cunoaște că $\\cos\\alpha = -\\frac{3}{5}$ și $\\alpha \\in \\left[\\pi; \\frac{3\\pi}{2}\\right]$.',
    solution: '**Pasul 1.** Obținerea totalității pentru $\\sin\\alpha$.\nDin identitatea fundamentală, $\\sin^2\\alpha = 1 - \\cos^2\\alpha = 1 - \\frac{9}{25} = \\frac{16}{25}$, deci\n$$\\left[\\begin{aligned} &\\sin\\alpha = -\\tfrac{4}{5} \\\\ &\\sin\\alpha = \\tfrac{4}{5} \\end{aligned}\\right.$$\n\n**Pasul 2.** Selectarea valorii lui $\\sin\\alpha$.\nIntervalul $\\left[\\pi; \\frac{3\\pi}{2}\\right]$ corespunde cadranului al treilea, unde sinusul este negativ sau nul. Deci $\\sin\\alpha = -\\frac{4}{5}$.\n\n**Pasul 3.** Calcularea valorii cerute.\nFolosim formula $\\sin(a + b) = \\sin a\\cos b + \\sin b\\cos a$ cu $\\cos\\frac{\\pi}{3} = \\frac{1}{2}$ și $\\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$:\n$$\\sin\\left(\\alpha + \\frac{\\pi}{3}\\right) = -\\frac{4}{5} \\cdot \\frac{1}{2} + \\frac{\\sqrt{3}}{2} \\cdot \\left(-\\frac{3}{5}\\right) = \\frac{-4 - 3\\sqrt{3}}{10}$$\n$$\\boxed{\\frac{-4 - 3\\sqrt{3}}{10}}$$',
    barem: [
      { descriere: "Obținerea totalității $\\sin\\alpha = -\\frac{4}{5}$ sau $\\sin\\alpha = \\frac{4}{5}$", puncte_maxime: 3, explicatie: "Utilizăm identitatea trigonometrică fundamentală:\n$$\\sin^2\\alpha + \\cos^2\\alpha = 1$$\nExprimăm pătratul sinusului și substituim valoarea cosinusului:\n$$\\begin{aligned} &\\sin^2\\alpha \\\\ &= 1 - \\left(-\\tfrac{3}{5}\\right)^2 \\\\ &= 1 - \\tfrac{9}{25} \\\\ &= \\tfrac{16}{25} \\end{aligned}$$\nExtragem rădăcina pătrată și obținem cele două soluții:\n$$\\sin\\alpha = -\\tfrac{4}{5} \\quad \\text{sau} \\quad \\sin\\alpha = \\tfrac{4}{5}$$" },
      { descriere: "Selectarea, în condiția $\\alpha \\in \\left[\\pi; \\frac{3\\pi}{2}\\right]$, a valorii $\\sin\\alpha = -\\frac{4}{5}$", puncte_maxime: 2, explicatie: "Analizăm intervalul în care se află unghiul:\n$$\\alpha \\in \\left[\\pi; \\tfrac{3\\pi}{2}\\right]$$\nAcest interval corespunde cadranului III, unde funcția sinus are doar valori negative. Prin urmare, selectăm valoarea:\n$$\\sin\\alpha = -\\tfrac{4}{5}$$" },
      { descriere: "Calcularea valorii $\\sin\\left(\\alpha + \\frac{\\pi}{3}\\right) = \\boxed{\\frac{-4 - 3\\sqrt{3}}{10}}$", puncte_maxime: 3, explicatie: "Utilizăm formula sinusului sumei a două unghiuri:\n$$\\sin(a + b) = \\sin a \\cos b + \\sin b \\cos a$$\nFolosim valorile trigonometrice de bază:\n$$\\cos\\tfrac{\\pi}{3} = \\tfrac{1}{2}, \\sin\\tfrac{\\pi}{3} = \\tfrac{\\sqrt{3}}{2}$$\nÎnlocuim valorile și efectuăm calculele cu fracții:\n$$\\begin{aligned} &\\sin\\left(\\alpha + \\tfrac{\\pi}{3}\\right) \\\\ &= \\left(-\\tfrac{4}{5}\\right) \\cdot \\tfrac{1}{2} + \\tfrac{\\sqrt{3}}{2} \\cdot \\left(-\\tfrac{3}{5}\\right) \\\\ &= -\\tfrac{4}{10} - \\tfrac{3\\sqrt{3}}{10} \\\\ &= \\tfrac{-4 - 3\\sqrt{3}}{10} \\end{aligned}$$" }
    ]
  },
  {
    id: 'trig-009', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Ecuație trigonometrică cu domeniul dat de un radical',
    statement: 'Rezolvați în $\\mathbb{R}$ ecuația\n$$\\frac{18\\cos^2 x + 12\\sin^2 x + 11\\sqrt{3}\\cos x}{\\sqrt{\\pi x - x^2}} = 0$$',
    solution: '**Pasul 1.** Obținerea ecuației în $\\cos x$.\nO fracție este nulă dacă numărătorul este nul. Notăm $t = \\cos x$ și folosim $\\sin^2 x = 1 - t^2$. Numărătorul devine\n$$\\begin{aligned} 18t^2 + 12(1 - t^2) + 11\\sqrt{3}\\,t &= 18t^2 + 12 - 12t^2 + 11\\sqrt{3}\\,t \\\\ &= 6t^2 + 11\\sqrt{3}\\,t + 12 \\end{aligned}$$\nRevenind la $t = \\cos x$, obținem ecuația $6\\cos^2 x + 11\\sqrt{3}\\cos x + 12 = 0$.\n\n**Pasul 2.** Determinarea domeniului de valori admisibile.\nNumitorul trebuie să fie definit și nenul: $\\pi x - x^2 > 0$, adică $x(\\pi - x) > 0$, deci $x \\in (0; \\pi)$.\n\n**Pasul 3.** Obținerea totalității.\nNotăm $t = \\cos x$ și rezolvăm $6t^2 + 11\\sqrt{3}\\,t + 12 = 0$. Discriminantul este $\\Delta = (11\\sqrt{3})^2 - 4 \\cdot 6 \\cdot 12 = 363 - 288 = 75 = (5\\sqrt{3})^2$, iar rădăcinile sunt $t = \\frac{-11\\sqrt{3} \\pm 5\\sqrt{3}}{12}$, adică $t = -\\frac{\\sqrt{3}}{2}$ și $t = -\\frac{4\\sqrt{3}}{3}$. Obținem totalitatea\n$$\\left[\\begin{aligned} &\\cos x = -\\tfrac{4\\sqrt{3}}{3} \\\\ &\\cos x = -\\tfrac{\\sqrt{3}}{2} \\end{aligned}\\right.$$\n\n**Pasul 4.** Rezolvarea ecuației $\\cos x = -\\frac{4\\sqrt{3}}{3}$.\nCum $\\frac{4\\sqrt{3}}{3} = \\frac{4}{\\sqrt{3}} > 1$, avem $-\\frac{4\\sqrt{3}}{3} < -1$, iar cosinusul ia valori în $[-1; 1]$. Ecuația nu are soluții.\n\n**Pasul 5.** Rezolvarea ecuației $\\cos x = -\\frac{\\sqrt{3}}{2}$ pe $(0; \\pi)$ și răspunsul.\nPe intervalul $(0; \\pi)$ funcția cosinus este strict descrescătoare, deci ecuația are cel mult o soluție. Cum $\\cos\\frac{5\\pi}{6} = -\\frac{\\sqrt{3}}{2}$ și $\\frac{5\\pi}{6} \\in (0; \\pi)$, soluția este $x = \\frac{5\\pi}{6}$:\n$$\\boxed{\\left\\{\\frac{5\\pi}{6}\\right\\}}$$',
    barem: [
      { descriere: "Obținerea ecuației $6\\cos^2 x + 11\\sqrt{3}\\cos x + 12 = 0$", puncte_maxime: 1, explicatie: "Notăm $t = \\cos x$. Exprimăm $\\sin^2 x = 1 - t^2$ și simplificăm numărătorul:\n$$\\begin{aligned} &18t^2 + 12(1 - t^2) + 11\\sqrt{3}\\,t \\\\ &= 18t^2 + 12 - 12t^2 + 11\\sqrt{3}\\,t \\\\ &= 6t^2 + 11\\sqrt{3}\\,t + 12 \\end{aligned}$$\nEgalând cu zero și revenind la $\\cos x$, obținem:\n$$6\\cos^2 x + 11\\sqrt{3}\\cos x + 12 = 0$$" },
      { descriere: "Obținerea $x \\in (0; \\pi)$", puncte_maxime: 2, explicatie: "Radicalul de la numitor impune ca expresia de sub el să fie strict pozitivă:\n$$\\pi x - x^2 > 0$$\nFactorizăm expresia scotând pe $x$ în factor comun:\n$$x(\\pi - x) > 0$$\nEcuația $x(\\pi - x) = 0$ are soluțiile $x = 0$ și $x = \\pi$. Obținem intervalul:\n$$x \\in (0; \\pi)$$" },
      { descriere: "Obținerea totalității $\\cos x = -\\frac{4\\sqrt{3}}{3}$ sau $\\cos x = -\\frac{\\sqrt{3}}{2}$", puncte_maxime: 2, explicatie: "Notăm $t = \\cos x$ și scriem ecuația:\n$$6t^2 + 11\\sqrt{3}\\,t + 12 = 0$$\nCalculăm discriminantul:\n$$\\begin{aligned} \\Delta &= (11\\sqrt{3})^2 - 4 \\cdot 6 \\cdot 12 \\\\ &= 363 - 288 \\\\ &= 75 \\end{aligned}$$\nCum discriminantul este $75$, calculăm rădăcinile $t_1$ și $t_2$:\n$$\\begin{aligned} t_1 &= \\tfrac{-11\\sqrt{3} - 5\\sqrt{3}}{12} = -\\tfrac{4\\sqrt{3}}{3} \\\\ t_2 &= \\tfrac{-11\\sqrt{3} + 5\\sqrt{3}}{12} = -\\tfrac{\\sqrt{3}}{2} \\end{aligned}$$\nRevenim la $t = \\cos x$ și avem totalitatea:\n$$\\left[\\begin{aligned} \\cos x &= -\\tfrac{4\\sqrt{3}}{3} \\\\ \\cos x &= -\\tfrac{\\sqrt{3}}{2} \\end{aligned}\\right.$$" },
      { descriere: "Rezolvarea ecuației $\\cos x = -\\frac{4\\sqrt{3}}{3}$", puncte_maxime: 1, explicatie: "Analizăm prima ecuație din totalitate. Comparăm fracția cu $1$:\n$$\\frac{4\\sqrt{3}}{3} = \\frac{4}{\\sqrt{3}} > 1$$\nÎnmulțind cu $-1$, inegalitatea își schimbă sensul:\n$$-\\frac{4\\sqrt{3}}{3} < -1$$\nDeoarece funcția cosinus ia valori doar în intervalul $[-1; 1]$, această ecuație nu are soluții." },
      { descriere: "Rezolvarea pe $(0; \\pi)$ a ecuației $\\cos x = -\\frac{\\sqrt{3}}{2}$, cu răspunsul $\\boxed{\\left\\{\\frac{5\\pi}{6}\\right\\}}$", puncte_maxime: 2, explicatie: "Rezolvăm ecuația pe intervalul $(0; \\pi)$. Știm valoarea:\n$$\\cos\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2}$$\nAplicăm formula de reducere la primul cadran:\n$$\\cos(\\pi - t) = -\\cos t$$\nCalculăm valoarea cosinusului:\n$$\\cos\\left(\\pi - \\frac{\\pi}{6}\\right) = -\\cos\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{2}$$\nDeoarece soluția aparține intervalului $(0; \\pi)$, obținem:\n$$S = \\left\\{\\frac{5\\pi}{6}\\right\\}$$" }
    ]
  },
  {
    id: 'trig-010', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Expresie cu unghi înjumătățit și sin α dat',
    statement: 'Fie expresia $E(\\alpha) = \\left(\\sin\\frac{\\alpha}{2} + 3\\cos\\frac{\\alpha}{2}\\right)^2$. Determinați valoarea expresiei $E(\\alpha)$, dacă se cunoaște că $\\alpha \\in \\left(\\frac{\\pi}{2}; \\pi\\right)$ și $\\sin\\alpha = \\frac{4}{5}$.',
    solution: '**Pasul 1.** Dezvoltarea pătratului.\n$$E(\\alpha) = \\sin^2\\frac{\\alpha}{2} + 6\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2} + 9\\cos^2\\frac{\\alpha}{2}$$\nScriem $9\\cos^2\\frac{\\alpha}{2} = \\cos^2\\frac{\\alpha}{2} + 8\\cos^2\\frac{\\alpha}{2}$ și folosim $\\sin^2\\frac{\\alpha}{2} + \\cos^2\\frac{\\alpha}{2} = 1$:\n$$E(\\alpha) = 1 + 6\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2} + 8\\cos^2\\frac{\\alpha}{2}$$\n\n**Pasul 2.** Exprimarea în funcție de $\\alpha$.\nCum $\\sin\\alpha = 2\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2}$, avem $6\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2} = 3\\sin\\alpha$. Cum $1 + \\cos\\alpha = 2\\cos^2\\frac{\\alpha}{2}$, avem $8\\cos^2\\frac{\\alpha}{2} = 4(1 + \\cos\\alpha)$. Atunci\n$$E(\\alpha) = 1 + 3\\sin\\alpha + 4 + 4\\cos\\alpha = 5 + 3\\sin\\alpha + 4\\cos\\alpha$$\n\n**Pasul 3.** Aflarea lui $\\cos\\alpha$.\nDin $\\sin\\alpha = \\frac{4}{5}$ obținem $\\cos^2\\alpha = 1 - \\frac{16}{25} = \\frac{9}{25}$. Unghiul $\\alpha$ aparține intervalului $\\left(\\frac{\\pi}{2}; \\pi\\right)$, unde cosinusul este negativ, deci $\\cos\\alpha = -\\frac{3}{5}$.\n\n**Pasul 4.** Calcularea valorii expresiei.\n$$E(\\alpha) = 5 + 3 \\cdot \\frac{4}{5} + 4 \\cdot \\left(-\\frac{3}{5}\\right) = 5 + \\frac{12}{5} - \\frac{12}{5} = 5$$\n$$\\boxed{5}$$',
    barem: [
      { descriere: "Obținerea $E(\\alpha) = 1 + 6\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2} + 8\\cos^2\\frac{\\alpha}{2}$", puncte_maxime: 2, explicatie: "Desfacem pătratul expresiei folosind formula de calcul prescurtat:\n$$(a+b)^2 = a^2 + 2ab + b^2$$\nObținem dezvoltarea:\n$$\\begin{aligned} &E(\\alpha) \\\\ &= \\sin^2\\frac{\\alpha}{2} + 6\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2} + 9\\cos^2\\frac{\\alpha}{2} \\end{aligned}$$\nDespărțim ultimul termen și aplicăm identitatea fundamentală:\n$$E(\\alpha) = 1 + 6\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2} + 8\\cos^2\\frac{\\alpha}{2}$$" },
      { descriere: "Obținerea $E(\\alpha) = 5 + 3\\sin\\alpha + 4\\cos\\alpha$", puncte_maxime: 2, explicatie: "Aplicăm formulele trigonometrice ale unghiului dublu:\n$$\\sin\\alpha = 2\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2}$$\n$$1 + \\cos\\alpha = 2\\cos^2\\frac{\\alpha}{2}$$\nÎnlocuim acești termeni în expresia obținută:\n$$\\begin{aligned} &E(\\alpha) \\\\ &= 1 + 3\\sin\\alpha + 4(1 + \\cos\\alpha) \\\\ &= 5 + 3\\sin\\alpha + 4\\cos\\alpha \\end{aligned}$$" },
      { descriere: "Obținerea $\\cos\\alpha = -\\frac{3}{5}$", puncte_maxime: 2, explicatie: "Calculăm valoarea lui $\\cos^2\\alpha$ din identitatea trigonometrică fundamentală:\n$$\\begin{aligned} &\\cos^2\\alpha \\\\ &= 1 - \\left(\\frac{4}{5}\\right)^2 \\\\ &= 1 - \\frac{16}{25} \\\\ &= \\frac{9}{25} \\end{aligned}$$\nDeoarece unghiul se află în al doilea cadran, cosinusul este negativ:\n$$\\cos\\alpha = -\\sqrt{\\frac{9}{25}} = -\\frac{3}{5}$$" },
      { descriere: "Obținerea $E(\\alpha) = \\boxed{5}$", puncte_maxime: 2, explicatie: "Înlocuim valorile cunoscute în expresie și efectuăm calculele:\n$$\\begin{aligned} &E(\\alpha) \\\\ &= 5 + 3 \\cdot \\frac{4}{5} + 4 \\cdot \\left(-\\frac{3}{5}\\right) \\\\ &= 5 + \\frac{12}{5} - \\frac{12}{5} \\\\ &= 5 \\end{aligned}$$" }
    ]
  },
  {
    id: 'trig-011', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Expresie cu fracții trigonometrice și unghiul 5π/8',
    statement: 'Fie $E(x) = \\dfrac{\\sin x + \\cos x}{\\sin x - \\cos x} + \\dfrac{\\sin x - \\cos x}{\\sin x + \\cos x}$. Determinați $E\\left(\\frac{5\\pi}{8}\\right)$.',
    solution: '**Pasul 1.** Aducerea fracțiilor la numitor comun.\nNotăm $s = \\sin x$ și $c = \\cos x$. Numitorul comun este $(s - c)(s + c) = s^2 - c^2$, deci\n$$E(x) = \\frac{(s + c)^2 + (s - c)^2}{s^2 - c^2}$$\nAici $s + c = \\sin x + \\cos x$ și $s - c = \\sin x - \\cos x$.\n\n**Pasul 2.** Simplificarea expresiei.\nLa numărător, termenii $\\pm 2\\sin x\\cos x$ se reduc:\n$$(\\sin x + \\cos x)^2 + (\\sin x - \\cos x)^2 = 2\\sin^2 x + 2\\cos^2 x = 2$$\nLa numitor, $\\sin^2 x - \\cos^2 x = -\\cos(2x)$. Deci\n$$E(x) = -\\frac{2}{\\cos(2x)}$$\n\n**Pasul 3.** Calcularea valorii pentru $x = \\frac{5\\pi}{8}$.\nAvem $2x = \\frac{5\\pi}{4}$ și $\\cos\\frac{5\\pi}{4} = -\\frac{\\sqrt{2}}{2}$. Atunci\n$$E\\left(\\frac{5\\pi}{8}\\right) = -\\frac{2}{-\\frac{\\sqrt{2}}{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$$\n$$\\boxed{2\\sqrt{2}}$$',
    barem: [
      { descriere: "Obținerea $E(x) = \\frac{(\\sin x + \\cos x)^2 + (\\sin x - \\cos x)^2}{\\sin^2 x - \\cos^2 x}$", puncte_maxime: 2, explicatie: "Aducem fracțiile la numitor comun amplificând cu $\\sin x + \\cos x$, respectiv cu $\\sin x - \\cos x$:\n$$\\begin{aligned}\nE(x) &= \\frac{(\\sin x + \\cos x)^2 + (\\sin x - \\cos x)^2}{(\\sin x - \\cos x)(\\sin x + \\cos x)} \\\\\n&= \\frac{(\\sin x + \\cos x)^2 + (\\sin x - \\cos x)^2}{\\sin^2 x - \\cos^2 x}\n\\end{aligned}$$" },
      { descriere: "Obținerea $E(x) = -\\frac{2}{\\cos(2x)}$ (câte 2 p. pentru numărător și numitorul fracției)", puncte_maxime: 4, explicatie: "Calculăm numărătorul dezvoltând cele două pătrate.\n$$\\begin{aligned} &(\\sin x + \\cos x)^2 + (\\sin x - \\cos x)^2 \\\\ &= 2\\sin^2 x + 2\\cos^2 x \\\\ &= 2 \\cdot 1 = 2 \\end{aligned}$$\nLa numitor folosim formula cosinusului de unghi dublu.\n$$\\sin^2 x - \\cos^2 x = -\\cos(2x)$$\nÎnlocuim numărătorul și numitorul în expresie.\n$$E(x) = -\\frac{2}{\\cos(2x)}$$" },
      { descriere: "Obținerea $E\\left(\\frac{5\\pi}{8}\\right) = \\boxed{2\\sqrt{2}}$", puncte_maxime: 2, explicatie: "Calculăm dublul unghiului:\n$$2x = 2 \\cdot \\frac{5\\pi}{8} = \\frac{5\\pi}{4}$$\nDeterminăm cosinusul unghiului obținut, folosind formula de reducere la primul cadran:\n$$\\begin{aligned}\n&\\cos\\frac{5\\pi}{4} \\\\\n&= \\cos\\left(\\pi + \\frac{\\pi}{4}\\right) \\\\\n&= -\\cos\\frac{\\pi}{4} \\\\\n&= -\\frac{\\sqrt{2}}{2}\n\\end{aligned}$$\nÎnlocuim valoarea în expresia $E(x)$ și raționalizăm numitorul:\n$$\\begin{aligned}\n&E\\left(\\frac{5\\pi}{8}\\right) \\\\\n&= -\\frac{2}{-\\frac{\\sqrt{2}}{2}} \\\\\n&= \\frac{4}{\\sqrt{2}} \\\\\n&= 2\\sqrt{2}\n\\end{aligned}$$" }
    ]
  },
  {
    id: 'trig-012', categoryId: 'algebra', subcategoryId: 'trigonometrie',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Sinusul unui unghi dintr-un sistem cu unghi înjumătățit',
    statement: 'Fie $\\alpha \\in \\left(\\frac{\\pi}{2}; \\pi\\right)$ și $\\beta \\in \\left(0; \\frac{\\pi}{2}\\right)$, care verifică relațiile:\n$$\\frac{\\alpha}{2} + \\beta = \\frac{\\pi}{2}, \\qquad 27\\sin^2\\alpha + 6\\cos\\alpha - 26 = 0$$\nDeterminați valoarea lui $\\sin\\beta$.',
    solution: '**Pasul 1.** Obținerea ecuației în $\\cos\\alpha$.\nÎnlocuim $\\sin^2\\alpha = 1 - \\cos^2\\alpha$ în a doua relație:\n$$27(1 - \\cos^2\\alpha) + 6\\cos\\alpha - 26 = 0 \\iff -27\\cos^2\\alpha + 6\\cos\\alpha + 1 = 0 \\iff 27\\cos^2\\alpha - 6\\cos\\alpha - 1 = 0$$\n\n**Pasul 2.** Obținerea totalității.\nDiscriminantul este $\\Delta = 36 + 108 = 144$, iar rădăcinile sunt $\\cos\\alpha = \\frac{6 \\pm 12}{54}$, adică $\\frac{1}{3}$ și $-\\frac{1}{9}$:\n$$\\left[\\begin{aligned} &\\cos\\alpha = \\tfrac{1}{3} \\\\ &\\cos\\alpha = -\\tfrac{1}{9} \\end{aligned}\\right.$$\n\n**Pasul 3.** Selectarea valorii lui $\\cos\\alpha$.\nUnghiul $\\alpha$ aparține intervalului $\\left(\\frac{\\pi}{2}; \\pi\\right)$, unde cosinusul este negativ. Deci $\\cos\\alpha = -\\frac{1}{9}$.\n\n**Pasul 4.** Legătura dintre $\\sin\\beta$ și $\\alpha$.\nDin $\\frac{\\alpha}{2} + \\beta = \\frac{\\pi}{2}$ avem $\\beta = \\frac{\\pi}{2} - \\frac{\\alpha}{2}$, deci\n$$\\sin\\beta = \\sin\\left(\\frac{\\pi}{2} - \\frac{\\alpha}{2}\\right) = \\cos\\frac{\\alpha}{2}$$\n\n**Pasul 5.** Calcularea lui $\\cos\\frac{\\alpha}{2}$.\nDin $\\cos\\alpha = 2\\cos^2\\frac{\\alpha}{2} - 1$ obținem $\\cos^2\\frac{\\alpha}{2} = \\frac{1 + \\cos\\alpha}{2} = \\frac{1 - \\frac{1}{9}}{2} = \\frac{4}{9}$. Cum $\\frac{\\alpha}{2} \\in \\left(\\frac{\\pi}{4}; \\frac{\\pi}{2}\\right)$, cosinusul este pozitiv, deci $\\cos\\frac{\\alpha}{2} = \\frac{2}{3}$. Prin urmare\n$$\\boxed{\\frac{2}{3}}$$',
    barem: [
      { descriere: "Obținerea ecuației $27\\cos^2\\alpha - 6\\cos\\alpha - 1 = 0$", puncte_maxime: 2, explicatie: "Înlocuim identitatea trigonometrică în ecuația din enunț:\n$$\\sin^2\\alpha = 1 - \\cos^2\\alpha$$\n$$27(1 - \\cos^2\\alpha) + 6\\cos\\alpha - 26 = 0$$\nDesfacem paranteza și scădem termenii liberi $27 - 26 = 1$:\n$$-27\\cos^2\\alpha + 6\\cos\\alpha + 1 = 0$$\nÎnmulțim ecuația cu $-1$:\n$$27\\cos^2\\alpha - 6\\cos\\alpha - 1 = 0$$" },
      { descriere: "Obținerea totalității $\\cos\\alpha = \\frac{1}{3}$ sau $\\cos\\alpha = -\\frac{1}{9}$", puncte_maxime: 2, explicatie: "Calculăm discriminantul ecuației cu $a = 27$, $b = -6$, $c = -1$:\n$$\\begin{aligned} \\Delta &= (-6)^2 - 4 \\cdot 27 \\cdot (-1) \\\\ &= 36 + 108 \\\\ &= 144 \\end{aligned}$$\nObținem rădăcinile ecuației:\n$$\\cos\\alpha = \\frac{6 + 12}{54} = \\tfrac{1}{3}$$\n$$\\cos\\alpha = \\frac{6 - 12}{54} = -\\tfrac{1}{9}$$" },
      { descriere: "Selectarea valorii $\\cos\\alpha = -\\frac{1}{9}$", puncte_maxime: 1, explicatie: "Analizăm semnul funcției cosinus pe intervalul dat în enunț:\n$$\\alpha \\in \\left(\\frac{\\pi}{2}; \\pi\\right) \\implies \\cos\\alpha < 0$$\nDeoarece cosinusul este negativ, selectăm valoarea negativă:\n$$\\cos\\alpha = -\\tfrac{1}{9}$$" },
      { descriere: "Obținerea $\\sin\\beta = \\cos\\frac{\\alpha}{2}$", puncte_maxime: 2, explicatie: "Exprimăm unghiul $\\beta$ din prima relație dată în enunț:\n$$\\beta = \\frac{\\pi}{2} - \\frac{\\alpha}{2}$$\nAplicăm funcția sinus și folosim formula de reducere:\n$$\\sin\\left(\\frac{\\pi}{2} - x\\right) = \\cos x$$\nObținem egalitatea căutată:\n$$\\sin\\beta = \\sin\\left(\\frac{\\pi}{2} - \\frac{\\alpha}{2}\\right) = \\cos\\frac{\\alpha}{2}$$" },
      { descriere: "$\\cos\\frac{\\alpha}{2} = \\frac{2}{3}$, deci $\\sin\\beta = \\boxed{\\frac{2}{3}}$", puncte_maxime: 1, explicatie: "Utilizăm formula unghiului dublu:\n$$\\cos^2\\frac{\\alpha}{2} = \\frac{1 + \\cos\\alpha}{2}$$\nÎnlocuim valoarea calculată a cosinusului și efectuăm operațiile cu fracții:\n$$\\begin{aligned} &\\cos^2\\frac{\\alpha}{2} \\\\ &= \\frac{1 - \\tfrac{1}{9}}{2} \\\\ &= \\frac{\\tfrac{8}{9}}{2} \\\\ &= \\frac{4}{9} \\end{aligned}$$\nStabilim semnul cosinusului din încadrarea unghiului jumătate:\n$$\\frac{\\alpha}{2} \\in \\left(\\frac{\\pi}{4}; \\frac{\\pi}{2}\\right) \\implies \\cos\\frac{\\alpha}{2} > 0$$\nExtragem rădăcina pătrată pozitivă și obținem rezultatul final:\n$$\\sin\\beta = \\cos\\frac{\\alpha}{2} = \\frac{2}{3}$$" }
    ]
  },

  /* ============================================================
     ALGEBRĂ — Matrici inversabile
     ============================================================ */
  {
    id: 'mat-inv-001', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Matrice inversabilă cu radicali și puteri de 2',
    statement: 'Determinați valorile reale ale lui $x$, pentru care matricea\n$$A = \\begin{pmatrix} \\sqrt{6 - 2^x} & 2 \\\\ \\sqrt{5} & \\sqrt{6 + 2^x} \\end{pmatrix}$$\neste inversabilă.',
    solution: '**Pasul 1.** Scrierea condiției de inversabilitate.\nO matrice pătratică $A$ este inversabilă dacă și numai dacă $\\det A \\ne 0$. Calculăm determinantul:\n$$\\det A = \\sqrt{6 - 2^x} \\cdot \\sqrt{6 + 2^x} - 2\\sqrt{5} = \\sqrt{36 - 2^{2x}} - 2\\sqrt{5}$$\n(am folosit $(6 - 2^x)(6 + 2^x) = 36 - (2^x)^2 = 36 - 2^{2x}$). Condiția este $\\det A \\ne 0$.\n\n**Pasul 2.** Obținerea sistemului.\nRadicalul $\\sqrt{6 - 2^x}$ este definit pentru $6 - 2^x \\ge 0$ (radicalul $\\sqrt{6 + 2^x}$ este mereu definit, deoarece $6 + 2^x > 0$). Condiția $\\det A \\ne 0$ înseamnă $\\sqrt{36 - 2^{2x}} \\ne 2\\sqrt{5}$. Ridicând la pătrat, cu ambii membri nenegativi, obținem $36 - 2^{2x} \\ne 20$. Deci\n$$\\begin{cases} 6 - 2^x \\ge 0 \\\\ 36 - 2^{2x} - 20 \\ne 0 \\end{cases}$$\n\n**Pasul 3.** Rezolvarea inecuației $6 - 2^x \\ge 0$.\nDin $2^x \\le 6$ și $6 = 2^{\\log_2 6}$, cum baza $2$ este mai mare decât $1$, obținem $x \\le \\log_2 6$.\n\n**Pasul 4.** Rezolvarea ecuației $36 - 2^{2x} - 20 = 0$.\nEcuația se scrie $2^{2x} = 16 = 2^4$, deci $2x = 4$, adică $x = 2$. Condiția cere $x \\ne 2$. Valoarea $2$ aparține intervalului $(-\\infty; \\log_2 6]$, deoarece $\\log_2 6 > \\log_2 4 = 2$.\n\n**Pasul 5.** Răspunsul.\nDin $x \\le \\log_2 6$ excludem $x = 2$:\n$$\\boxed{(-\\infty; 2) \\cup (2; \\log_2 6]}$$',
    barem: [
      { descriere: "Scrierea condiției $\\det A \\ne 0$", puncte_maxime: 1, explicatie: "Calculăm determinantul matricei pătratice $A$ folosind formula $\\det A = ad - bc$ și impunem condiția de inversabilitate $\\det A \\ne 0$:\n$$\\begin{aligned} \\det A &= \\sqrt{6 - 2^x} \\cdot \\sqrt{6 + 2^x} - 2\\sqrt{5} \\\\ &= \\sqrt{(6 - 2^x)(6 + 2^x)} - 2\\sqrt{5} \\\\ &= \\sqrt{36 - 2^{2x}} - 2\\sqrt{5} \\end{aligned}$$\nCondiția de inversabilitate devine astfel $\\det A \\ne 0$." },
      { descriere: "Obținerea sistemului $6 - 2^x \\ge 0$ și $36 - 2^{2x} - 20 \\ne 0$ (câte 1 p. pentru fiecare condiție)", puncte_maxime: 2, explicatie: "Expresia de sub primul radical trebuie să fie nenegativă:\n$$6 - 2^x \\ge 0$$\nDin $\\det A \\ne 0$ rezultă că radicalul nu poate fi egal cu $2\\sqrt{5}$:\n$$\\sqrt{36 - 2^{2x}} \\ne 2\\sqrt{5}$$\nRidicăm ambii membri la pătrat și obținem a doua condiție:\n$$36 - 2^{2x} - 20 \\ne 0$$" },
      { descriere: "Rezolvarea inecuației $6 - 2^x \\ge 0$", puncte_maxime: 2, explicatie: "Separăm termenul exponențial în inecuația $6 - 2^x \\ge 0$:\n$$2^x \\le 6$$\nExprimăm numărul 6 ca $2^{\\log_2 6}$:\n$$2^x \\le 2^{\\log_2 6}$$\nBaza fiind 2 > 1, funcția este strict crescătoare, de unde rezultă:\n$$x \\le \\log_2 6$$" },
      { descriere: "Rezolvarea ecuației $36 - 2^{2x} - 20 = 0$", puncte_maxime: 2, explicatie: "Rezolvăm ecuația obținută din determinant pentru a identifica valoarea interzisă:\n$$\\begin{aligned} 2^{2x} &= 36 - 20 \\\\ &= 16 \\\\ &= 2^4 \\end{aligned}$$\nEgalăm exponenții, de unde $2x = 4$, adică $x = 2$. Deci avem condiția $x \\ne 2$. Verificăm că valoarea 2 este în interval:\n$$\\log_2 6 > \\log_2 4 = 2$$" },
      { descriere: "Obținerea răspunsului corect: $\\boxed{(-\\infty; 2) \\cup (2; \\log_2 6]}$", puncte_maxime: 1, explicatie: "Reunim condiția de existență $x \\le \\log_2 6$ cu restricția $x \\ne 2$ rezultată din determinant:\n$$x \\in (-\\infty; \\log_2 6] \\setminus \\{2\\}$$\nScriem mulțimea ca o reuniune de două intervale disjuncte:\n$$x \\in (-\\infty; 2) \\cup (2; \\log_2 6]$$" }
    ]
  },
  {
    id: 'mat-inv-002', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Matrice 3×3 inversabilă pentru orice x real',
    statement: 'Fie matricea\n$$A = \\begin{pmatrix} 0 & 1 & 4^{-|x|} \\\\ 1 & 1 & 1 \\\\ 0 & 4 & 2^{-x^2} \\end{pmatrix}$$\nArătați că matricea $A$ este inversabilă, oricare ar fi $x \\in \\mathbb{R}$.',
    solution: '**Pasul 1.** Condiția de inversabilitate.\nMatricea $A$ este inversabilă dacă și numai dacă $\\det A \\ne 0$. Trebuie să arătăm că $\\det A \\ne 0$ pentru orice $x \\in \\mathbb{R}$.\n\n**Pasul 2.** Calcularea determinantului.\nDezvoltăm după prima coloană, care conține două zerouri. Singurul element nenul este $a_{21} = 1$, cu semnul $(-1)^{2+1} = -1$ și minorul $\\begin{vmatrix} 1 & 4^{-|x|} \\\\ 4 & 2^{-x^2} \\end{vmatrix} = 2^{-x^2} - 4 \\cdot 4^{-|x|}$. Deci\n$$\\det A = -\\left(2^{-x^2} - 4 \\cdot 4^{-|x|}\\right) = -2^{-x^2} + 4^{-|x|+1}$$\n\n**Pasul 3.** Obținerea ecuației $\\det A = 0$.\nPresupunem $\\det A = 0$, adică $2^{-x^2} = 4^{-|x|+1}$. Scriem $4^{-|x|+1} = 2^{2(-|x|+1)} = 2^{-2|x|+2}$. Baza $2$ fiind aceeași, exponenții sunt egali:\n$$-x^2 = -2|x| + 2 \\iff x^2 - 2|x| + 2 = 0$$\n\n**Pasul 4.** Demonstrarea că ecuația nu are soluții reale.\nNotăm $t = |x|$, cu $t \\ge 0$, și obținem $t^2 - 2t + 2 = 0$. Discriminantul este $\\Delta = (-2)^2 - 4 \\cdot 1 \\cdot 2 = -4 < 0$, deci ecuația nu are soluții reale (echivalent, $t^2 - 2t + 2 = (t-1)^2 + 1 > 0$). Atunci $\\det A = 0$ nu se poate realiza pentru niciun $x \\in \\mathbb{R}$, deci $\\det A \\ne 0$ și matricea $A$ este inversabilă, oricare ar fi $x \\in \\mathbb{R}$.',
    barem: [
      { descriere: "$A$ inversabilă $\\Leftrightarrow \\det A \\ne 0$", puncte_maxime: 2, explicatie: "Aplicăm criteriul de inversabilitate pentru matricea pătratică $A$. O matrice este inversabilă dacă și numai dacă determinantul ei este nenul:\n$$\\det A \\ne 0, \\quad \\forall x \\in \\mathbb{R}$$" },
      { descriere: "Obținerea $\\det A = -2^{-x^2} + 4^{-|x|+1}$", puncte_maxime: 2, explicatie: "Calculăm determinantul matricei $A$ prin dezvoltare după prima coloană. Pentru elementul $a_{21} = 1$ semnul este $(-1)^{2+1} = -1$:\n$$\\begin{aligned}\n\\det A &= -\\left(2^{-x^2} - 4 \\cdot 4^{-|x|}\\right) \\\\\n&= -2^{-x^2} + 4 \\cdot 4^{-|x|} \\\\\n&= -2^{-x^2} + 4^{-|x|+1}\n\\end{aligned}$$" },
      { descriere: "Obținerea $-x^2 = -2|x| + 2$", puncte_maxime: 2, explicatie: "Egalăm determinantul cu $0$ pentru a verifica dacă matricea poate fi neinversabilă:\n$$\\det A = 0 \\iff 2^{-x^2} = 4^{-|x|+1}$$\nExprimăm membrul drept în baza $2$:\n$$\\begin{aligned}\n&4^{-|x|+1} \\\\\n&= \\left(2^2\\right)^{-|x|+1} \\\\\n&= 2^{2(-|x|+1)} \\\\\n&= 2^{-2|x|+2}\n\\end{aligned}$$\nEgalând exponenții, obținem ecuația cerută:\n$$-x^2 = -2|x| + 2$$" },
      { descriere: "Demonstrarea că ecuația $x^2 - 2|x| + 2 = 0$ nu admite soluții reale", puncte_maxime: 2, explicatie: "Trecem termenii în stânga și notăm $t = |x|$, cu $t \\ge 0$:\n$$t^2 - 2t + 2 = 0$$\nCalculăm discriminantul ecuației de gradul al doilea:\n$$\\begin{aligned}\n\\Delta &= b^2 - 4ac \\\\\n&= (-2)^2 - 4 \\cdot 1 \\cdot 2 \\\\\n&= 4 - 8 \\\\\n&= -4\n\\end{aligned}$$\nCum $\\Delta < 0$, ecuația nu are soluții reale, deci $\\det A \\ne 0$ și matricea este inversabilă pe $\\mathbb{R}$." }
    ]
  },
  {
    id: 'mat-inv-003', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Determinantul unei matrice cu numere complexe',
    statement: 'Calculați determinantul matricei $A = \\begin{pmatrix} 1 + 3i & -6 \\\\ i^3 & 1 + 3i \\end{pmatrix}$, unde $i^2 = -1$.',
    solution: '**Pasul 1.** Scrierea determinantului.\nPentru o matrice de ordinul doi, $\\det A = a_{11}a_{22} - a_{12}a_{21}$:\n$$\\det A = (1 + 3i)(1 + 3i) - (-6) \\cdot i^3 = (1 + 3i)^2 + 6i^3$$\n\n**Pasul 2.** Calcularea determinantului.\nDezvoltăm pătratul: $(1 + 3i)^2 = 1 + 6i + 9i^2 = 1 + 6i - 9 = -8 + 6i$. Cum $i^3 = i^2 \\cdot i = -i$, avem $6i^3 = -6i$. Atunci\n$$\\det A = -8 + 6i - 6i = -8$$\nPartea reală este $-8$, iar partea imaginară este $0$.\n$$\\boxed{-8}$$',
    barem: [
      { descriere: "$\\det A = (1 + 3i)^2 + 6i^3$", puncte_maxime: 1, explicatie: "Pentru o matrice de ordinul doi, aplicăm formula:\n$$\\det A = a_{11}a_{22} - a_{12}a_{21}$$\nÎnlocuim elementele din matricea $A$:\n$$\\begin{aligned} \\det A &= (1 + 3i)(1 + 3i) - (-6) \\cdot i^3 \\\\ &= (1 + 3i)^2 + 6i^3 \\end{aligned}$$" },
      { descriere: "Obținerea $\\det A = \\boxed{-8}$ (câte 2 p. pentru partea reală și partea imaginară)", puncte_maxime: 4, explicatie: "Calculăm pătratul $(1 + 3i)^2$ utilizând $i^2 = -1$:\n$$\\begin{aligned} &(1 + 3i)^2 \\\\ &= 1 + 6i + 9i^2 \\\\ &= 1 + 6i - 9 \\\\ &= -8 + 6i \\end{aligned}$$\nFolosim $i^3 = -i$ și înmulțim cu $6$:\n$$6i^3 = 6(-i) = -6i$$\nSubstituim ambele valori în expresia determinantului:\n$$\\begin{aligned} \\det A &= -8 + 6i - 6i \\\\ &= -8 \\end{aligned}$$" }
    ]
  },
  {
    id: 'mat-inv-004', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Valori ale lui x pentru care o matrice cu fracții este inversabilă',
    statement: 'Fie matricea\n$$A = \\begin{pmatrix} \\dfrac{1}{x-1} & 9 \\\\ x & x^3(x-1) \\end{pmatrix}$$\nDeterminați valorile reale ale lui $x$, pentru care matricea $A$ este inversabilă.',
    solution: '**Pasul 1.** Scrierea condiției de inversabilitate.\nElementul $\\frac{1}{x-1}$ este definit pentru $x \\ne 1$. Matricea $A$ este inversabilă dacă și numai dacă $\\det A \\ne 0$.\n\n**Pasul 2.** Obținerea sistemului.\nCalculăm determinantul și simplificăm cu $x - 1 \\ne 0$:\n$$\\det A = \\frac{1}{x-1} \\cdot x^3(x-1) - 9x = x^3 - 9x$$\nCondiția $\\det A \\ne 0$ devine $x^3 - 9x \\ne 0$, iar împreună cu $x \\ne 1$ obținem sistemul\n$$\\begin{cases} x^3 - 9x \\ne 0 \\\\ x \\ne 1 \\end{cases}$$\n\n**Pasul 3.** Rezolvarea sistemului.\nDescompunem $x^3 - 9x = x(x^2 - 9) = x(x - 3)(x + 3)$. Produsul este nenul dacă $x \\ne 0$, $x \\ne 3$ și $x \\ne -3$. Adăugând condiția $x \\ne 1$:\n$$\\boxed{\\mathbb{R} \\setminus \\{-3; 0; 1; 3\\}}$$',
    barem: [
      { descriere: "Scrierea condiției $\\det A \\ne 0$", puncte_maxime: 2, explicatie: "O matrice pătratică $A$ este inversabilă dacă și numai dacă determinantul său este nenul:\n$$\\det A \\ne 0$$\nDe asemenea, fracția din prima linie impune ca numitorul să fie nenul:\n$$x - 1 \\ne 0$$" },
      { descriere: "Obținerea sistemului $x^3 - 9x \\ne 0$ și $x \\ne 1$", puncte_maxime: 3, explicatie: "Calculăm determinantul matricei folosind diferența produselor de pe diagonale:\n$$\\det A = \\frac{1}{x-1} \\cdot x^3(x-1) - 9x$$\nSimplificăm factorul nenul $x - 1$ și impunem condițiile obținute:\n$$\\begin{aligned} x^3 - 9x &\\ne 0 \\\\ x &\\ne 1 \\end{aligned}$$" },
      { descriere: "Rezolvarea sistemului, cu răspunsul $\\boxed{\\mathbb{R} \\setminus \\{-3; 0; 1; 3\\}}$", puncte_maxime: 3, explicatie: "Descompunem în factori expresia din prima inegalitate:\n$$x^3 - 9x = x(x^2 - 9) = x(x - 3)(x + 3)$$\nProdusul este nenul dacă fiecare factor este nenul:\n$$\\begin{aligned} x &\\ne 0 \\\\ x &\\ne 3 \\\\ x &\\ne -3 \\end{aligned}$$\nExcluzând valorile $-3$, $0$, $1$, $3$, obținem mulțimea finală:\n$$x \\in \\mathbb{R} \\setminus \\{-3; 0; 1; 3\\}$$" }
    ]
  },
  {
    id: 'mat-inv-005', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Matrice 3×3 cu funcții trigonometrice, inversabilă pentru x = π/16',
    statement: 'Arătați că pentru $x = \\frac{\\pi}{16}$ matricea\n$$A(x) = \\begin{pmatrix} \\cos^2 x & 1 & \\cos x \\\\ 1 & \\sin x & 0 \\\\ \\sin^2 x & 1 & \\cos x \\end{pmatrix}$$\neste inversabilă.',
    solution: '**Pasul 1.** Calcularea determinantului.\nMatricea $A(x)$ este inversabilă dacă și numai dacă $\\det A(x) \\ne 0$. Aplicăm regula triunghiului (Sarrus). Termenii cu semnul plus, respectiv minus, care nu conțin factorul $0$ sunt:\n$$\\begin{aligned} t_1 &= \\cos^2 x \\cdot \\sin x \\cdot \\cos x = \\cos^3 x \\sin x \\\\ t_2 &= \\cos x \\cdot 1 \\cdot 1 = \\cos x \\\\ t_3 &= \\cos x \\cdot \\sin x \\cdot \\sin^2 x = \\sin^3 x \\cos x \\\\ t_4 &= 1 \\cdot 1 \\cdot \\cos x = \\cos x \\end{aligned}$$\nCeilalți doi termeni conțin factorul $0$ și dispar. Atunci $\\det A(x) = t_1 + t_2 - t_3 - t_4$, iar termenii $t_2$ și $t_4$ se reduc:\n$$\\det A(x) = \\cos^3 x \\sin x - \\sin^3 x \\cos x$$\n\n**Pasul 2.** Scoaterea factorului comun.\nDăm factor comun $\\sin x \\cos x$:\n$$\\det A(x) = \\sin x \\cos x \\left(\\cos^2 x - \\sin^2 x\\right)$$\n\n**Pasul 3.** Aplicarea formulelor unghiului dublu.\nCum $\\sin x \\cos x = \\frac{1}{2}\\sin(2x)$ și $\\cos^2 x - \\sin^2 x = \\cos(2x)$, obținem\n$$\\det A(x) = \\frac{1}{2}\\sin(2x)\\cos(2x)$$\n\n**Pasul 4.** Încă o aplicare a formulei unghiului dublu.\nCum $\\sin(2x)\\cos(2x) = \\frac{1}{2}\\sin(4x)$, obținem\n$$\\det A(x) = \\frac{1}{4}\\sin(4x)$$\n\n**Pasul 5.** Calcularea pentru $x = \\frac{\\pi}{16}$ și concluzia.\nPentru $x = \\frac{\\pi}{16}$ avem $4x = \\frac{\\pi}{4}$, deci\n$$\\det A\\left(\\frac{\\pi}{16}\\right) = \\frac{1}{4}\\sin\\frac{\\pi}{4} = \\frac{1}{4} \\cdot \\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{2}}{8} \\ne 0$$\nDeoarece determinantul este nenul, matricea $A\\left(\\frac{\\pi}{16}\\right)$ este inversabilă.',
    barem: [
      { descriere: "Obținerea $\\det A(x) = \\cos^3 x \\sin x - \\sin^3 x \\cos x$", puncte_maxime: 2, explicatie: "Calculăm determinantul matricei $A(x)$ însumând produsele elementelor de pe diagonale. Se reduc termenii $+\\cos x$ și $-\\cos x$:\n$$\\begin{aligned} &\\det A(x) \\\\ &= \\cos^3 x \\sin x + \\cos x - \\sin^3 x \\cos x - \\cos x \\\\ &= \\cos^3 x \\sin x - \\sin^3 x \\cos x \\end{aligned}$$" },
      { descriere: "Obținerea $\\det A(x) = \\sin x \\cos x \\left(\\cos^2 x - \\sin^2 x\\right)$", puncte_maxime: 1, explicatie: "Dăm factor comun expresia $\\sin x \\cos x$ din ambii termeni ai determinantului:\n$$\\begin{aligned} &\\det A(x) \\\\ &= \\cos^3 x \\sin x - \\sin^3 x \\cos x \\\\ &= \\sin x \\cos x (\\cos^2 x - \\sin^2 x) \\end{aligned}$$" },
      { descriere: "Obținerea $\\det A(x) = \\frac{1}{2}\\sin(2x)\\cos(2x)$", puncte_maxime: 2, explicatie: "Aplicăm formulele trigonometrice ale unghiului dublu:\n$$\\sin x \\cos x = \\tfrac{1}{2}\\sin(2x)$$\n$$\\cos^2 x - \\sin^2 x = \\cos(2x)$$\nÎnlocuim aceste două relații în expresia determinantului:\n$$\\det A(x) = \\tfrac{1}{2}\\sin(2x)\\cos(2x)$$" },
      { descriere: "$\\det A(x) = \\frac{1}{4}\\sin(4x)$", puncte_maxime: 1, explicatie: "Aplicăm formula unghiului dublu pentru produsul sinusului și cosinusului:\n$$\\sin(2x)\\cos(2x) = \\tfrac{1}{2}\\sin(4x)$$\nÎnlocuim această identitate în expresia determinantului:\n$$\\begin{aligned} &\\det A(x) \\\\ &= \\tfrac{1}{2} \\cdot \\tfrac{1}{2}\\sin(4x) \\\\ &= \\tfrac{1}{4}\\sin(4x) \\end{aligned}$$" },
      { descriere: "Calcularea $\\det A\\left(\\frac{\\pi}{16}\\right) = \\frac{\\sqrt{2}}{8} \\ne 0$ și concluzia corectă", puncte_maxime: 2, explicatie: "Calculăm determinantul pentru $x = \\pi/16$. Argumentul devine:\n$$4x = 4 \\cdot \\frac{\\pi}{16} = \\frac{\\pi}{4}$$\nFolosim valoarea trigonometrică:\n$$\\sin\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}$$\nÎnlocuim în expresia determinantului:\n$$\\begin{aligned} &\\det A\\left(\\frac{\\pi}{16}\\right) \\\\ &= \\tfrac{1}{4} \\cdot \\frac{\\sqrt{2}}{2} \\\\ &= \\frac{\\sqrt{2}}{8} \\neq 0 \\end{aligned}$$\nDeoarece determinantul este nenul, matricea $A(\\pi/16)$ este inversabilă." }
    ]
  },
  {
    id: 'mat-inv-006', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Polinom dat ca determinant, divizibil cu X − 2',
    statement: 'Fie polinomul $P(X) = \\begin{vmatrix} X & 3 & 0 \\\\ -1 & X & 3 \\\\ 2X & 6 & X - 2 \\end{vmatrix}$. Arătați că $P(X)$ este divizibil cu $X - 2$.',
    solution: '**Pasul 1.** Calcularea determinantului.\nDezvoltăm determinantul după prima linie. Minorii elementelor $X$ și $3$ sunt:\n$$\\begin{aligned} M_1 &= X(X-2) - 3 \\cdot 6 = X^2 - 2X - 18 \\\\ M_2 &= -1\\cdot(X-2) - 3 \\cdot 2X = -7X + 2 \\end{aligned}$$\nElementul al treilea al primei linii este $0$. Atunci $P(X) = X \\cdot M_1 - 3 \\cdot M_2$, adică\n$$\\begin{aligned} P(X) &= X(X^2 - 2X - 18) - 3(-7X + 2) \\\\ &= X^3 - 2X^2 + 3X - 6 \\end{aligned}$$\n\n**Pasul 2.** Aplicarea teoremei lui Bézout.\nPolinomul $P(X)$ este divizibil cu $X - 2$ dacă și numai dacă $P(2) = 0$. Calculăm\n$$P(2) = 2^3 - 2 \\cdot 2^2 + 3 \\cdot 2 - 6 = 8 - 8 + 6 - 6 = 0$$\nDeoarece $P(2) = 0$, polinomul $P(X)$ este divizibil cu $X - 2$.',
    barem: [
      { descriere: "Obținerea $P(X) = X^3 - 2X^2 + 3X - 6$", puncte_maxime: 3, explicatie: "Calculăm minorii primelor două elemente ale primei linii:\n$$\\begin{aligned} M_1 &= X(X-2) - 3 \\cdot 6 = X^2 - 2X - 18 \\\\ M_2 &= -1(X-2) - 3 \\cdot 2X = -7X + 2 \\end{aligned}$$\nDezvoltăm determinantul după prima linie și desfacem parantezele:\n$$\\begin{aligned} P(X) &= X \\cdot M_1 - 3 \\cdot M_2 \\\\ &= X(X^2 - 2X - 18) - 3(-7X + 2) \\\\ &= X^3 - 2X^2 - 18X + 21X - 6 \\\\ &= X^3 - 2X^2 + 3X - 6 \\end{aligned}$$" },
      { descriere: "$P(2) = 0$ și concluzia", puncte_maxime: 2, explicatie: "Aplicăm teorema lui Bézout: polinomul este divizibil cu $X - 2$ dacă $P(2) = 0$.\nCalculăm valoarea polinomului în punctul $X = 2$:\n$$\\begin{aligned} P(2) &= 2^3 - 2 \\cdot 2^2 + 3 \\cdot 2 - 6 \\\\ &= 8 - 2 \\cdot 4 + 6 - 6 \\\\ &= 8 - 8 + 6 - 6 \\\\ &= 0 \\end{aligned}$$\nDeoarece $P(2) = 0$, rezultă că polinomul este divizibil cu $X - 2$." }
    ]
  },
  {
    id: 'mat-inv-007', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Matrice 3×3 cu sin 2x, inversabilă pentru orice m din interval',
    statement: 'Fie matricea\n$$A = \\begin{pmatrix} \\sin(2x) & 1 & \\cos x \\\\ 1 & 4 & 1 \\\\ \\sin x & 1 & 1 \\end{pmatrix}$$\nunde $\\sin x + \\cos x = m$, $m \\in \\left[-\\frac{1}{2}; \\frac{1}{2}\\right]$. Arătați că matricea $A$ este inversabilă.',
    solution: '**Pasul 1.** Condiția de inversabilitate.\nMatricea $A$ este inversabilă dacă și numai dacă $\\det A \\ne 0$.\n\n**Pasul 2.** Calcularea determinantului.\nDezvoltăm determinantul după prima linie. Minorii celor trei elemente sunt:\n$$\\begin{aligned} M_1 &= 4 \\cdot 1 - 1 \\cdot 1 = 3 \\\\ M_2 &= 1 \\cdot 1 - 1 \\cdot \\sin x = 1 - \\sin x \\\\ M_3 &= 1 \\cdot 1 - 4 \\cdot \\sin x = 1 - 4\\sin x \\end{aligned}$$\nAtunci $\\det A = \\sin(2x) \\cdot M_1 - 1 \\cdot M_2 + \\cos x \\cdot M_3$, adică\n$$\\begin{aligned} \\det A &= 3\\sin(2x) - 1 + \\sin x + \\cos x - 4\\sin x\\cos x \\\\ &= 3\\sin(2x) - 2\\sin(2x) + \\sin x + \\cos x - 1 \\\\ &= \\sin(2x) + \\sin x + \\cos x - 1 \\end{aligned}$$\n(am folosit $4\\sin x\\cos x = 2\\sin(2x)$).\n\n**Pasul 3.** Exprimarea în funcție de $m$.\nDin $\\sin x + \\cos x = m$, ridicând la pătrat, $m^2 = \\sin^2 x + 2\\sin x\\cos x + \\cos^2 x = 1 + \\sin(2x)$, deci\n$$\\sin(2x) = m^2 - 1$$\nAtunci $\\det A = m^2 - 1 + m - 1 = m^2 + m - 2 = (m - 1)(m + 2)$.\n\n**Pasul 4.** Argumentarea că $\\det A \\ne 0$.\nPentru $m \\in \\left[-\\frac{1}{2}; \\frac{1}{2}\\right]$ avem $m - 1 \\le -\\frac{1}{2} < 0$ și $m + 2 \\ge \\frac{3}{2} > 0$. Produsul $(m-1)(m+2)$ este negativ, deci $\\det A < 0$, în particular $\\det A \\ne 0$. Prin urmare matricea $A$ este inversabilă pentru orice $m \\in \\left[-\\frac{1}{2}; \\frac{1}{2}\\right]$.',
    barem: [
      { descriere: "Condiția $\\det A \\ne 0$", puncte_maxime: 1, explicatie: "Amintim regula de inversabilitate a unei matrice pătratice: matricea $A$ este inversabilă dacă și numai dacă determinantul său este diferit de zero.\nScriem această condiție sub formă matematică:\n$$\\det A \\ne 0$$" },
      { descriere: "Obținerea $\\det A = \\sin(2x) + \\cos x + \\sin x - 1$", puncte_maxime: 2, explicatie: "Dezvoltăm determinantul matricei $A$ după prima linie, calculând minorii:\n$$\\begin{aligned} M_1 &= 4 - 1 = 3 \\\\ M_2 &= 1 - \\sin x \\\\ M_3 &= 1 - 4\\sin x \\end{aligned}$$\nFolosim formula dublului unghi:\n$$\\sin(2x) = 2\\sin x\\cos x$$\nÎnlocuim minorii și simplificăm expresia:\n$$\\begin{aligned} &\\det A \\\\ &= 3\\sin(2x) - (1 - \\sin x) + \\cos x(1 - 4\\sin x) \\\\ &= 3\\sin(2x) - 2\\sin(2x) + \\sin x + \\cos x - 1 \\\\ &= \\sin(2x) + \\cos x + \\sin x - 1 \\end{aligned}$$" },
      { descriere: "Obținerea $\\sin(2x) = m^2 - 1$", puncte_maxime: 2, explicatie: "Ridicăm la pătrat egalitatea din enunț:\n$$\\begin{aligned} &m^2 \\\\ &= (\\sin x + \\cos x)^2 \\\\ &= \\sin^2 x + 2\\sin x\\cos x + \\cos^2 x \\\\ &= 1 + \\sin(2x) \\end{aligned}$$\nObținem valoarea pentru $\\sin(2x)$:\n$$\\sin(2x) = m^2 - 1$$\nÎnlocuim în determinantul $\\det A$:\n$$\\begin{aligned} &\\det A \\\\ &= (m^2 - 1) + m - 1 \\\\ &= m^2 + m - 2 \\\\ &= (m - 1)(m + 2) \\end{aligned}$$" },
      { descriere: "Argumentarea că $\\det A \\ne 0$, $\\forall m \\in \\left[-\\frac{1}{2}; \\frac{1}{2}\\right]$", puncte_maxime: 3, explicatie: "Analizăm semnul fiecărui factor pe intervalul dat. Pentru primul factor:\n$$\\begin{aligned} m - 1 &\\le \\tfrac{1}{2} - 1 \\\\ &= -\\tfrac{1}{2} < 0 \\end{aligned}$$\nPentru al doilea factor:\n$$\\begin{aligned} m + 2 &\\ge -\\tfrac{1}{2} + 2 \\\\ &= \\tfrac{3}{2} > 0 \\end{aligned}$$\nProdusul dintre un număr negativ și unul pozitiv este negativ, deci:\n$$\\det A < 0 \\Rightarrow \\det A \\ne 0$$\nRezultă că matricea $A$ este inversabilă pentru orice valoare din interval." }
    ]
  },
  {
    id: 'mat-inv-008', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Determinant 3×3 cu funcții trigonometrice, valoarea în 5π/8',
    statement: 'Fie $E(x) = \\begin{vmatrix} \\sin x + \\cos x & 2\\cos(x + \\pi) & 0 \\\\ \\cos\\left(\\frac{\\pi}{2} - x\\right) & \\cos x - \\sin x & 1 \\\\ \\cos x & 0 & 1 \\end{vmatrix}$. Determinați valoarea lui $E\\left(\\frac{5\\pi}{8}\\right)$.',
    solution: '**Pasul 1.** Simplificarea elementelor și calcularea determinantului.\nFolosim formulele de reducere $\\cos(x + \\pi) = -\\cos x$ și $\\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin x$. Prima linie devine $\\left(\\sin x + \\cos x,\\ -2\\cos x,\\ 0\\right)$, iar a doua $\\left(\\sin x,\\ \\cos x - \\sin x,\\ 1\\right)$. Dezvoltăm determinantul după prima linie (al treilea element este $0$). Minorii primelor două elemente sunt:\n$$\\begin{aligned} M_1 &= (\\cos x - \\sin x) \\cdot 1 - 1 \\cdot 0 = \\cos x - \\sin x \\\\ M_2 &= \\sin x \\cdot 1 - 1 \\cdot \\cos x = \\sin x - \\cos x \\end{aligned}$$\nAtunci $E(x) = (\\sin x + \\cos x) \\cdot M_1 - (-2\\cos x) \\cdot M_2$. Efectuăm calculele:\n$$\\begin{aligned} E(x) &= \\cos^2 x - \\sin^2 x + 2\\cos x(\\sin x - \\cos x) \\\\ &= \\cos^2 x - \\sin^2 x + 2\\sin x\\cos x - 2\\cos^2 x \\\\ &= -\\sin^2 x - \\cos^2 x + 2\\sin x\\cos x \\end{aligned}$$\n\n**Pasul 2.** Aducerea la o formă simplă.\nCum $\\sin^2 x + \\cos^2 x = 1$ și $2\\sin x\\cos x = \\sin(2x)$, obținem\n$$E(x) = -1 + \\sin(2x)$$\n\n**Pasul 3.** Calcularea valorii pentru $x = \\frac{5\\pi}{8}$.\nAvem $2x = \\frac{5\\pi}{4}$ și $\\sin\\frac{5\\pi}{4} = -\\frac{\\sqrt{2}}{2}$. Atunci\n$$E\\left(\\frac{5\\pi}{8}\\right) = -1 - \\frac{\\sqrt{2}}{2}$$\n$$\\boxed{-1 - \\frac{\\sqrt{2}}{2}}$$',
    barem: [
      { descriere: "Obținerea $E(x) = -\\sin^2 x - \\cos^2 x + 2\\sin x\\cos x$", puncte_maxime: 4, explicatie: "Folosim formulele de reducere trigonometrică:\n$$\\cos(x+\\pi) = -\\cos x$$\n$$\\cos\\left(\\frac{\\pi}{2}-x\\right) = \\sin x$$\nDezvoltând determinantul după prima linie, obținem:\n$$\\begin{aligned} &E(x) \\\\ &= \\cos^2 x - \\sin^2 x + 2\\cos x(\\sin x - \\cos x) \\\\ &= \\cos^2 x - \\sin^2 x + 2\\sin x\\cos x - 2\\cos^2 x \\\\ &= -\\sin^2 x - \\cos^2 x + 2\\sin x\\cos x \\end{aligned}$$" },
      { descriere: "Obținerea $E(x) = -1 + \\sin(2x)$", puncte_maxime: 2, explicatie: "Aplicăm identitatea fundamentală și formula unghiului dublu:\n$$\\sin^2 x + \\cos^2 x = 1$$\n$$2\\sin x\\cos x = \\sin(2x)$$\nObținem forma simplificată:\n$$\\begin{aligned} &E(x) \\\\ &= -(\\sin^2 x + \\cos^2 x) + 2\\sin x\\cos x \\\\ &= -1 + \\sin(2x) \\end{aligned}$$" },
      { descriere: "Calcularea valorii lui $E\\left(\\frac{5\\pi}{8}\\right) = \\boxed{-1 - \\frac{\\sqrt{2}}{2}}$", puncte_maxime: 2, explicatie: "Înlocuim valoarea lui $x$ în expresie. Calculăm dublul unghiului $2x$:\n$$2x = 2 \\cdot \\frac{5\\pi}{8} = \\frac{5\\pi}{4}$$\nCalculăm valoarea sinusului:\n$$\\begin{aligned} &\\sin\\left(\\frac{5\\pi}{4}\\right) \\\\ &= -\\sin\\left(\\frac{\\pi}{4}\\right) \\\\ &= -\\frac{\\sqrt{2}}{2} \\end{aligned}$$\nObținem valoarea expresiei $E$:\n$$\\begin{aligned} &E\\left(\\frac{5\\pi}{8}\\right) \\\\ &= -1 + \\sin\\left(\\frac{5\\pi}{4}\\right) \\\\ &= -1 - \\frac{\\sqrt{2}}{2} \\end{aligned}$$" }
    ]
  },
  {
    id: 'mat-inv-009', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Valori ale lui α pentru care o matrice cu tg α este inversabilă',
    statement: 'Determinați valorile reale ale lui $\\alpha \\in \\left(\\pi; \\frac{7\\pi}{4}\\right)$, pentru care matricea $A = \\begin{pmatrix} 1 & -\\sin\\alpha \\\\ 2 & \\operatorname{tg}\\alpha \\end{pmatrix}$ este inversabilă.',
    solution: '**Pasul 1.** Scrierea condiției de existență.\nElementul $\\operatorname{tg}\\alpha$ este definit pentru $\\cos\\alpha \\ne 0$. În intervalul $\\left(\\pi; \\frac{7\\pi}{4}\\right)$ cosinusul se anulează doar pentru $\\alpha = \\frac{3\\pi}{2}$, deci $\\alpha \\ne \\frac{3\\pi}{2}$.\n\n**Pasul 2.** Calcularea determinantului.\nMatricea $A$ este inversabilă dacă și numai dacă $\\det A \\ne 0$:\n$$\\det A = 1 \\cdot \\operatorname{tg}\\alpha - (-\\sin\\alpha) \\cdot 2 = \\operatorname{tg}\\alpha + 2\\sin\\alpha$$\n\n**Pasul 3.** Scoaterea factorului comun.\nScriem $\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ și dăm factor comun $\\sin\\alpha$:\n$$\\det A = \\sin\\alpha\\left(\\frac{1}{\\cos\\alpha} + 2\\right)$$\nCondiția $\\det A \\ne 0$ cere $\\sin\\alpha \\ne 0$ și $\\frac{1}{\\cos\\alpha} + 2 \\ne 0$.\n\n**Pasul 4.** Condiția $\\sin\\alpha \\ne 0$.\nSinusul se anulează în punctele $k\\pi$, $k \\in \\mathbb{Z}$, iar intervalul deschis $\\left(\\pi; \\frac{7\\pi}{4}\\right)$ nu conține niciunul dintre ele. Deci $\\sin\\alpha \\ne 0$ pentru orice $\\alpha \\in \\left(\\pi; \\frac{7\\pi}{4}\\right)$.\n\n**Pasul 5.** Rezolvarea ecuației $\\frac{1}{\\cos\\alpha} + 2 = 0$ pe interval.\nEcuația dă $\\cos\\alpha = -\\frac{1}{2}$. În intervalul $\\left(\\pi; \\frac{7\\pi}{4}\\right)$, singura soluție este $\\alpha = \\frac{4\\pi}{3}$ (soluția $\\frac{2\\pi}{3}$ nu aparține intervalului). Aceasta este valoarea pentru care $\\det A = 0$.\n\n**Pasul 6.** Răspunsul.\nExcludem din interval valorile $\\alpha = \\frac{3\\pi}{2}$ și $\\alpha = \\frac{4\\pi}{3}$:\n$$\\alpha \\in \\left(\\pi; \\frac{7\\pi}{4}\\right) \\setminus \\left\\{\\frac{4\\pi}{3}; \\frac{3\\pi}{2}\\right\\}$$',
    barem: [
      { descriere: "Scrierea condiției $\\alpha \\ne \\frac{3\\pi}{2}$", puncte_maxime: 1, explicatie: "Funcția tangentă este definită doar dacă cosinusul este diferit de zero:\n$$\\cos\\alpha \\ne 0$$\nÎn intervalul dat, cosinusul se anulează doar pentru egalitatea:\n$$\\cos\\frac{3\\pi}{2} = 0$$\nPrin urmare, impunem restricția:\n$$\\alpha \\ne \\frac{3\\pi}{2}$$" },
      { descriere: "Obținerea $\\det A = \\operatorname{tg}\\alpha + 2\\sin\\alpha$", puncte_maxime: 1, explicatie: "Calculăm determinantul matricei $A$ scăzând din produsul elementelor de pe diagonala principală produsul celor de pe diagonala secundară:\n$$\\det A = 1 \\cdot \\operatorname{tg}\\alpha - (-\\sin\\alpha) \\cdot 2$$\n$$\\det A = \\operatorname{tg}\\alpha + 2\\sin\\alpha$$" },
      { descriere: "Obținerea $\\sin\\alpha\\left(\\frac{1}{\\cos\\alpha} + 2\\right) \\ne 0$", puncte_maxime: 1, explicatie: "Exprimăm tangenta ca raport dintre sinus și cosinus și factorizăm expresia determinantului:\n$$\\begin{aligned} \\det A &= \\frac{\\sin\\alpha}{\\cos\\alpha} + 2\\sin\\alpha \\\\ &= \\sin\\alpha\\left(\\frac{1}{\\cos\\alpha} + 2\\right) \\end{aligned}$$\nCondiția ca matricea să fie inversabilă este $\\det A \\ne 0$, deci obținem:\n$$\\sin\\alpha\\left(\\frac{1}{\\cos\\alpha} + 2\\right) \\ne 0$$" },
      { descriere: "$\\sin\\alpha \\ne 0$ pentru $\\alpha \\in \\left(\\pi; \\frac{7\\pi}{4}\\right)$", puncte_maxime: 2, explicatie: "Determinăm punctele în care sinusul este nul:\n$$\\alpha = k\\pi, \\quad k \\in \\mathbb{Z}$$\nCele mai apropiate valori de intervalul dat sunt:\n$$\\alpha = \\pi, \\quad \\alpha = 2\\pi$$\nDeoarece intervalul considerat este deschis:\n$$\\left(\\pi; \\frac{7\\pi}{4}\\right)$$\nniciuna dintre aceste valori nu aparține intervalului, deci factorul este nenul:\n$$\\sin\\alpha \\ne 0$$" },
      { descriere: "Rezolvarea pe intervalul $\\left(\\pi; \\frac{7\\pi}{4}\\right)$ a ecuației $\\frac{1}{\\cos\\alpha} + 2 = 0$", puncte_maxime: 2, explicatie: "Rezolvăm ecuația dată de al doilea factor al produsului:\n$$\\frac{1}{\\cos\\alpha} + 2 = 0 \\implies \\cos\\alpha = -\\frac{1}{2}$$\nCăutăm unghiul din intervalul dat pentru care cosinusul are această valoare:\n$$\\cos\\frac{4\\pi}{3} = -\\frac{1}{2} \\implies \\alpha = \\frac{4\\pi}{3}$$\nSoluția din cadranul al doilea nu aparține intervalului:\n$$\\frac{2\\pi}{3} \\notin \\left(\\pi; \\frac{7\\pi}{4}\\right)$$" },
      { descriere: "Obținerea răspunsului corect", puncte_maxime: 1, explicatie: "Excludem din intervalul inițial valorile lui $\\alpha$ pentru care matricea nu este definită sau nu este inversabilă:\n$$\\alpha_1 = \\frac{4\\pi}{3}, \\quad \\alpha_2 = \\frac{3\\pi}{2}$$\nScriem mulțimea finală a valorilor căutate sub formă de scădere de mulțimi:\n$$\\alpha \\in \\left(\\pi; \\frac{7\\pi}{4}\\right) \\setminus \\left\\{\\frac{4\\pi}{3}; \\frac{3\\pi}{2}\\right\\}$$" }
    ]
  },
  {
    id: 'mat-inv-010', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Valori ale lui x pentru care o matrice cu tg x și ctg x este inversabilă',
    statement: 'Determinați valorile reale ale lui $x$, pentru care matricea\n$$A = \\begin{pmatrix} 1 & 0 & \\sqrt{3}\\operatorname{ctg} x \\\\ 1 & \\operatorname{tg} x & 0 \\\\ -2 & \\sqrt{3} & 1 \\end{pmatrix}$$\neste inversabilă.',
    solution: '**Pasul 1.** Condiția de inversabilitate.\nMatricea $A$ este inversabilă dacă și numai dacă $\\det A \\ne 0$.\n\n**Pasul 2.** Condițiile de existență ale elementelor.\nElementul $\\operatorname{tg} x$ este definit pentru $\\cos x \\ne 0$, adică $x \\ne \\frac{\\pi}{2} + k\\pi$, $k \\in \\mathbb{Z}$. Elementul $\\operatorname{ctg} x$ este definit pentru $\\sin x \\ne 0$, adică $x \\ne k\\pi$, $k \\in \\mathbb{Z}$.\n\n**Pasul 3.** Calcularea determinantului.\nDezvoltăm după prima linie (al doilea element este $0$). Minorii primului și al treilea element sunt:\n$$\\begin{aligned} M_1 &= \\operatorname{tg} x \\cdot 1 - 0 \\cdot \\sqrt{3} = \\operatorname{tg} x \\\\ M_3 &= 1 \\cdot \\sqrt{3} - \\operatorname{tg} x \\cdot (-2) = \\sqrt{3} + 2\\operatorname{tg} x \\end{aligned}$$\nAtunci $\\det A = 1 \\cdot M_1 + \\sqrt{3}\\operatorname{ctg} x \\cdot M_3$, adică\n$$\\begin{aligned} \\det A &= \\operatorname{tg} x + \\sqrt{3}\\operatorname{ctg} x\\left(\\sqrt{3} + 2\\operatorname{tg} x\\right) \\\\ &= \\operatorname{tg} x + 3\\operatorname{ctg} x + 2\\sqrt{3}\\operatorname{ctg} x \\operatorname{tg} x \\end{aligned}$$\nCum $\\operatorname{tg} x \\cdot \\operatorname{ctg} x = 1$, obținem\n$$\\det A = \\operatorname{tg} x + 3\\operatorname{ctg} x + 2\\sqrt{3}$$\n\n**Pasul 4.** Obținerea condiției $\\operatorname{tg} x \\ne -\\sqrt{3}$.\nNotăm $t = \\operatorname{tg} x$, cu $t \\ne 0$, deci $\\operatorname{ctg} x = \\frac{1}{t}$. Ecuația $\\det A = 0$ devine $t + \\frac{3}{t} + 2\\sqrt{3} = 0$, adică $t^2 + 2\\sqrt{3}\\,t + 3 = 0$, care se scrie $(t + \\sqrt{3})^2 = 0$. Deci $\\det A = 0$ doar pentru $t = -\\sqrt{3}$, iar $\\det A \\ne 0$ pentru $\\operatorname{tg} x \\ne -\\sqrt{3}$.\n\n**Pasul 5.** Rezolvarea ecuației $\\operatorname{tg} x = -\\sqrt{3}$.\nSoluțiile ei sunt $x = -\\frac{\\pi}{3} + k\\pi$, $k \\in \\mathbb{Z}$, deci condiția este $x \\ne -\\frac{\\pi}{3} + k\\pi$.\n\n**Pasul 6.** Răspunsul.\nExcludem toate valorile obținute:\n$$x \\in \\mathbb{R} \\setminus \\left(\\left\\{\\frac{\\pi}{2} + k\\pi,\\ k \\in \\mathbb{Z}\\right\\} \\cup \\left\\{n\\pi,\\ n \\in \\mathbb{Z}\\right\\} \\cup \\left\\{-\\frac{\\pi}{3} + m\\pi,\\ m \\in \\mathbb{Z}\\right\\}\\right)$$',
    barem: [
      { descriere: "$A$ inversabilă $\\Leftrightarrow \\det A \\ne 0$", puncte_maxime: 1, explicatie: "O matrice pătratică este inversabilă dacă și numai dacă determinantul ei este nenul. Scriem această condiție:\n$$\\det A \\ne 0$$" },
      { descriere: "Obținerea $x \\ne \\frac{\\pi}{2} + k\\pi$, $k \\in \\mathbb{Z}$, $x \\ne k\\pi$, $k \\in \\mathbb{Z}$", puncte_maxime: 2, explicatie: "Determinăm domeniul de existență pentru funcțiile din matrice. Tangenta necesită $\\cos x \\ne 0$, iar cotangenta necesită $\\sin x \\ne 0$:\n$$\\cos x \\ne 0 \\Rightarrow x \\ne \\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}$$\n$$\\sin x \\ne 0 \\Rightarrow x \\ne k\\pi, k \\in \\mathbb{Z}$$" },
      { descriere: "$\\det A = \\operatorname{tg} x + 3\\operatorname{ctg} x + 2\\sqrt{3}$", puncte_maxime: 1, explicatie: "Calculăm determinantul dezvoltând după prima linie și aflăm minorii corespunzători:\n$$M_1 = 1 \\cdot \\operatorname{tg} x - 0 \\cdot \\sqrt{3} = \\operatorname{tg} x$$\n$$M_3 = 1 \\cdot \\sqrt{3} - (-2)\\operatorname{tg} x = \\sqrt{3} + 2\\operatorname{tg} x$$\nFolosim identitatea produsului tangentei cu cotangenta:\n$$\\operatorname{tg} x \\cdot \\operatorname{ctg} x = 1$$\n$$\\begin{aligned} \\det A &= \\operatorname{tg} x + \\sqrt{3}\\operatorname{ctg} x(\\sqrt{3} + 2\\operatorname{tg} x) \\\\ &= \\operatorname{tg} x + 3\\operatorname{ctg} x + 2\\sqrt{3} \\end{aligned}$$" },
      { descriere: "Obținerea $\\operatorname{tg} x \\ne -\\sqrt{3}$", puncte_maxime: 2, explicatie: "Notăm $t = \\operatorname{tg} x$, unde $t \\ne 0$. Rezultă că $\\operatorname{ctg} x$ este inversa lui $t$. Impunem $\\det A = 0$:\n$$t + \\frac{3}{t} + 2\\sqrt{3} = 0$$\n$$t^2 + 2\\sqrt{3}t + 3 = 0$$\n$$(t + \\sqrt{3})^2 = 0 \\Rightarrow t = -\\sqrt{3}$$\n$$\\operatorname{tg} x \\ne -\\sqrt{3}$$" },
      { descriere: "Obținerea $x \\ne -\\frac{\\pi}{3} + k\\pi$, $k \\in \\mathbb{Z}$", puncte_maxime: 1, explicatie: "Rezolvăm ecuația $\\operatorname{tg} x = -\\sqrt{3}$. Folosim valoarea cunoascută a functiei arctangentă:\n$$\\operatorname{arctg}(-\\sqrt{3}) = -\\frac{\\pi}{3}$$\n$$\\operatorname{tg} x = -\\sqrt{3} \\Rightarrow x = -\\frac{\\pi}{3} + k\\pi, k \\in \\mathbb{Z}$$\n$$x \\ne -\\frac{\\pi}{3} + k\\pi, k \\in \\mathbb{Z}$$" },
      { descriere: "Scrierea răspunsului corect", puncte_maxime: 1, explicatie: "Reunim toate mulțimile de valori interzise determinate la pașii anteriori:\n$$E_1 = \\left\\{ \\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z} \\right\\} \\cup \\{ n\\pi \\mid n \\in \\mathbb{Z} \\}$$\n$$E = E_1 \\cup \\left\\{ -\\frac{\\pi}{3} + m\\pi \\mid m \\in \\mathbb{Z} \\right\\}$$\nRăspunsul final este mulțimea numerelor reale din care excludem aceste valori:\n$$x \\in \\mathbb{R} \\setminus E$$" }
    ]
  },
  {
    id: 'mat-inv-011', categoryId: 'algebra', subcategoryId: 'matrici',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Valori ale lui x pentru care o matrice cu x și x³ este inversabilă',
    statement: 'Determinați valorile reale ale lui $x$, pentru care matricea $A = \\begin{pmatrix} \\frac{1}{x} & 4 + x \\\\ 2 & x^3 \\end{pmatrix}$ este inversabilă.',
    solution: '**Pasul 1.** Condiția de existență.\nElementul $\\frac{1}{x}$ este definit pentru $x \\ne 0$.\n\n**Pasul 2.** Condiția de inversabilitate.\nMatricea $A$ este inversabilă dacă și numai dacă $\\det A \\ne 0$.\n\n**Pasul 3.** Calcularea determinantului.\n$$\\det A = \\frac{1}{x} \\cdot x^3 - 2(4 + x) = x^2 - 8 - 2x = x^2 - 2x - 8$$\n\n**Pasul 4.** Rezolvarea ecuației $x^2 - 2x - 8 = 0$.\nDiscriminantul este $\\Delta = (-2)^2 - 4 \\cdot 1 \\cdot (-8) = 36$, iar rădăcinile sunt $x = \\frac{2 \\pm 6}{2}$, adică $x = 4$ și $x = -2$. Pentru aceste valori $\\det A = 0$, deci matricea nu este inversabilă.\n\n**Pasul 5.** Răspunsul.\nMatricea este inversabilă pentru $x \\ne -2$, $x \\ne 4$ și $x \\ne 0$:\n$$\\boxed{\\mathbb{R} \\setminus \\{-2; 0; 4\\}}$$',
    barem: [
      { descriere: "Menționarea că $x \\ne 0$", puncte_maxime: 1, explicatie: "Analizăm elementele matricei $A$. Fracția are numitorul $x$, iar împărțirea la zero nu este definită. Punem condiția de existență pentru numitor:\n$$x \\neq 0$$" },
      { descriere: "Matricea $A$ este inversabilă dacă și numai dacă $\\det A \\ne 0$", puncte_maxime: 2, explicatie: "Scriem condiția de inversabilitate pentru matricea pătratică $A$, conform căreia determinantul matricei trebuie să fie diferit de zero:\n$$\\det A \\neq 0$$" },
      { descriere: "Obținerea $\\det A = x^2 - 2x - 8$", puncte_maxime: 2, explicatie: "Calculăm determinantul matricei $A$ înmulțind elementele de pe diagonala principală și scăzând produsul elementelor de pe diagonala secundară:\n$$\\begin{aligned} \\det A &= \\frac{1}{x} \\cdot x^3 - 2(4 + x) \\\\ &= x^2 - 8 - 2x \\\\ &= x^2 - 2x - 8 \\end{aligned}$$" },
      { descriere: "Rezolvarea ecuației $x^2 - 2x - 8 = 0$", puncte_maxime: 2, explicatie: "Identificăm coeficienții ecuației $x^2 - 2x - 8 = 0$: $a = 1$, $b = -2$, $c = -8$ și calculăm discriminantul:\n$$\\begin{aligned} \\Delta &= (-2)^2 - 4 \\cdot 1 \\cdot (-8) \\\\ &= 4 + 32 \\\\ &= 36 \\end{aligned}$$\nCalculăm rădăcinile ecuației:\n$$\\begin{aligned} x_1 &= \\frac{2 + 6}{2} = 4 \\\\ x_2 &= \\frac{2 - 6}{2} = -2 \\end{aligned}$$" },
      { descriere: "Obținerea răspunsului corect: $\\boxed{\\mathbb{R} \\setminus \\{-2; 0; 4\\}}$", puncte_maxime: 1, explicatie: "Excludem valorile care anulează determinantul, $x = -2$ și $x = 4$, precum și valoarea $x = 0$ din condiția de existență. Obținem mulțimea valorilor pentru care matricea $A$ este inversabilă:\n$$\\mathbb{R} \\setminus \\{-2; 0; 4\\}$$" }
    ]
  },

  /* ============================================================
     ANALIZĂ MATEMATICĂ — Limite
     ============================================================ */
  {
    id: 'an-lim-001', categoryId: 'analiza', subcategoryId: 'limite',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC 2023, Varianta 20',
    title: 'Limită la infinit — funcție rațională',
    statement: 'Calculați:\n$$\\lim_{x \\to \\infty} \\frac{3x^2 + 2x - 1}{2x^2 - 5}$$',
    solution: 'Împărțim numărătorul și numitorul cu $x^2$:\n$$\\lim_{x \\to \\infty} \\frac{3 + \\frac{2}{x} - \\frac{1}{x^2}}{2 - \\frac{5}{x^2}} = \\frac{3+0-0}{2-0}$$\n\n$$\\boxed{\\lim = \\frac{3}{2}}$$'
  },
  {
    id: 'an-lim-002', categoryId: 'analiza', subcategoryId: 'limite',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC 2022, Varianta 6',
    title: 'Limită — nedeterminare 0/0 prin factorizare',
    statement: 'Calculați:\n$$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$$',
    solution: 'Substituind direct: $\\dfrac{0}{0}$ — nedeterminat.\n\nFactorizăm:\n$$\\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x-3} = \\lim_{x \\to 3}(x+3) = 6$$\n\n$$\\boxed{\\lim = 6}$$'
  },
  {
    id: 'an-lim-003', categoryId: 'analiza', subcategoryId: 'limite',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC 2021, Varianta 9',
    title: 'Limita remarcabilă $\\sin x / x$',
    statement: 'Calculați:\n$$\\lim_{x \\to 0} \\frac{\\sin 5x}{3x}$$',
    solution: '$$\\lim_{x \\to 0} \\frac{\\sin 5x}{3x} = \\frac{5}{3} \\cdot \\lim_{x \\to 0} \\frac{\\sin 5x}{5x} = \\frac{5}{3} \\cdot 1$$\n\n$$\\boxed{\\lim = \\frac{5}{3}}$$'
  },
  {
    id: 'an-lim-004', categoryId: 'analiza', subcategoryId: 'limite',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC 2023, Varianta 35',
    title: 'Limită cu radical — forma $\\infty - \\infty$',
    statement: 'Calculați:\n$$\\lim_{x \\to \\infty} \\left(\\sqrt{x+3} - \\sqrt{x}\\right)$$',
    solution: 'Înmulțim cu conjugatul:\n$$\\frac{(\\sqrt{x+3}-\\sqrt{x})(\\sqrt{x+3}+\\sqrt{x})}{\\sqrt{x+3}+\\sqrt{x}} = \\frac{3}{\\sqrt{x+3}+\\sqrt{x}}$$\n\nCând $x \\to \\infty$: numitorul $\\to +\\infty$\n\n$$\\boxed{\\lim = 0}$$'
  },
  {
    id: 'an-lim-005', categoryId: 'analiza', subcategoryId: 'limite',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC 2022, Varianta 13',
    title: 'Limita lui $e$ — varianta exponențială',
    statement: 'Calculați:\n$$\\lim_{x \\to 0} \\frac{e^{2x} - 1}{3x}$$',
    solution: 'Folosim limita remarcabilă $\\displaystyle\\lim_{t\\to 0}\\dfrac{e^t-1}{t} = 1$:\n$$\\frac{e^{2x}-1}{3x} = \\frac{2}{3} \\cdot \\frac{e^{2x}-1}{2x} \\xrightarrow{x\\to 0} \\frac{2}{3} \\cdot 1$$\n\n$$\\boxed{\\lim = \\frac{2}{3}}$$'
  },

  /* ============================================================
     ANALIZĂ MATEMATICĂ — Derivate
     ============================================================ */
  {
    id: 'an-der-001', categoryId: 'analiza', subcategoryId: 'derivate',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC 2022, Varianta 17',
    title: 'Derivata unui polinom',
    statement: 'Calculați derivata funcției:\n$$f(x) = x^4 - 3x^2 + 2x - 7$$',
    solution: '$$f\'(x) = 4x^3 - 6x + 2$$'
  },
  {
    id: 'an-der-002', categoryId: 'analiza', subcategoryId: 'derivate',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC 2023, Varianta 14',
    title: 'Derivata unui produs (regula produsului)',
    statement: 'Calculați derivata funcției:\n$$f(x) = x^2 \\cdot e^x$$',
    solution: '$(uv)\' = u\'v + uv\'$, cu $u = x^2$, $v = e^x$:\n$$f\'(x) = 2x \\cdot e^x + x^2 \\cdot e^x = xe^x(x+2)$$\n\n$$\\boxed{f\'(x) = xe^x(x+2)}$$'
  },
  {
    id: 'an-der-003', categoryId: 'analiza', subcategoryId: 'derivate',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC 2021, Varianta 18',
    title: 'Derivata funcției compuse',
    statement: 'Calculați derivata funcției:\n$$f(x) = \\ln(x^2 + 1)$$',
    solution: '$[\\ln g(x)]\' = \\dfrac{g\'(x)}{g(x)}$, cu $g(x) = x^2+1$:\n\n$$\\boxed{f\'(x) = \\frac{2x}{x^2+1}}$$'
  },
  {
    id: 'an-der-004', categoryId: 'analiza', subcategoryId: 'derivate',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC 2022, Varianta 26',
    title: 'Ecuația tangentei la o curbă',
    statement: 'Determinați ecuația tangentei la graficul lui $f(x) = x^2 - 3x + 2$ în punctul de abscisă $x_0 = 1$.',
    solution: '$f(1) = 1 - 3 + 2 = 0$ → punctul $A(1,\\, 0)$\n\n$f\'(x) = 2x - 3 \\Rightarrow f\'(1) = -1$ → panta $m = -1$\n\n$$y - 0 = -1(x-1)$$\n\n$$\\boxed{y = -x + 1}$$'
  },
  {
    id: 'an-der-005', categoryId: 'analiza', subcategoryId: 'derivate',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC 2023, Varianta 8',
    title: 'Punctele de extrem ale unei funcții',
    statement: 'Determinați punctele de extrem ale funcției:\n$$f(x) = x^3 - 6x^2 + 9x + 1$$',
    solution: '$$f\'(x) = 3x^2 - 12x + 9 = 3(x-1)(x-3) = 0 \\Rightarrow x_1=1,\\; x_2=3$$\n\n$f\'$ schimbă semnul: $+$ → $-$ în $x=1$ (maxim), $-$ → $+$ în $x=3$ (minim)\n\n$$f(1) = 5 \\;\\text{(maxim local)}, \\qquad f(3) = 1 \\;\\text{(minim local)}$$'
  },

  /* ============================================================
     ANALIZĂ MATEMATICĂ — Integrale
     ============================================================ */
  {
    id: 'an-int-001', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Integrala modulului unei funcții polinomiale',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^4 - 4x^3$.\n\nCalculați:\n$$\\int_{-1}^{1} |f(x)|\\, dx$$',
    solution: '**Pasul 1.** Zerourile și semnul funcției $f$.\n$f(x) = x^4 - 4x^3 = x^3(x - 4)$, deci $f(x) = 0 \\Leftrightarrow x = 0$ sau $x = 4$.\nPe $[-1; 0]$: $x^3 \\le 0$ și $x - 4 < 0$, deci $f(x) \\ge 0$.\nPe $[0; 1]$: $x^3 \\ge 0$ și $x - 4 < 0$, deci $f(x) \\le 0$.\n\n**Pasul 2.** Descompunerea integralei după semnul funcției.\n$$\\int_{-1}^{1} |f(x)|\\, dx = \\int_{-1}^{0} (x^4 - 4x^3)\\, dx + \\int_{0}^{1} (4x^3 - x^4)\\, dx$$\n\n**Pasul 3.** Determinarea unei primitive a funcției $f$.\n$$F(x) = \\frac{x^5}{5} - x^4$$\n\n**Pasul 4.** Aplicarea formulei Newton-Leibniz.\n$$\\int_{-1}^{0} (x^4 - 4x^3)\\, dx = F(0) - F(-1) = 0 - \\left(-\\frac{1}{5} - 1\\right) = \\frac{6}{5}$$\n$$\\int_{0}^{1} (4x^3 - x^4)\\, dx = -\\left(F(1) - F(0)\\right) = -\\left(\\frac{1}{5} - 1\\right) = \\frac{4}{5}$$\n$$\\frac{6}{5} + \\frac{4}{5} = 2$$\n\n$$\\boxed{2}$$',
    barem: [
      { descriere: "Zerourile și semnul funcției $f$", puncte_maxime: 2, explicatie: "Descompunem funcția și determinăm rădăcinile:\n$$\\begin{aligned} f(x) &= x^3(x - 4) \\\\ f(x) &= 0 \\implies x \\in \\{0, 4\\} \\end{aligned}$$\nStudiem semnul pe intervalele $[-1, 0]$ și $[0, 1]$:\n$$\\begin{aligned} f(x) &\\ge 0, \\forall x \\in [-1, 0] \\\\ f(x) &\\le 0, \\forall x \\in [0, 1] \\end{aligned}$$" },
      { descriere: "$\\int_{-1}^{1} |f(x)|\\, dx = \\int_{-1}^{0} (x^4 - 4x^3)\\, dx + \\int_{0}^{1} (4x^3 - x^4)\\, dx$", puncte_maxime: 2, explicatie: "Notăm cele două integrale parțiale pe intervalele de semn constant:\n$$\\begin{aligned} I_1 &= \\int_{-1}^{0} (x^4 - 4x^3)\\,dx \\\\ I_2 &= \\int_{0}^{1} (4x^3 - x^4)\\,dx \\end{aligned}$$\nIntegrala inițială devine suma acestora:\n$$\\int_{-1}^{1} |f(x)|\\,dx = I_1 + I_2$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 2, explicatie: "Determinăm o primitivă $F(x)$ a funcției $f(x)$ folosind formulele de integrare:\n$$F(x) = \\int (x^4 - 4x^3)\\,dx$$\nCalculăm integrala pentru fiecare termen în parte:\n$$\\begin{aligned} F(x) &= \\frac{x^5}{5} - 4 \\cdot \\frac{x^4}{4} \\\\ &= \\frac{x^5}{5} - x^4 \\end{aligned}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{2}$", puncte_maxime: 2, explicatie: "Calculăm prima integrală $I_1$ folosind primitiva $F(x)$ determinată:\n$$\\begin{aligned} I_1 &= F(0) - F(-1) \\\\ &= 0 - \\left( -\\tfrac{1}{5} - 1 \\right) \\\\ &= \\tfrac{6}{5} \\end{aligned}$$\nCalculăm a doua integrală $I_2$ în mod similar:\n$$\\begin{aligned} I_2 &= \\left[ x^4 - \\tfrac{x^5}{5} \\right]_{0}^{1} \\\\ &= 1 - \\tfrac{1}{5} \\\\ &= \\tfrac{4}{5} \\end{aligned}$$\nAdunăm cele două valori obținute:\n$$I_1 + I_2 = 2$$" }
    ]
  },
  {
    id: 'an-int-002', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Integrală definită prin substituție',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R}$, $f(x) = \\frac{x^2}{x-2}$.\n\nCalculați:\n$$\\int_{3}^{8} \\frac{f(x)(x-2)}{x\\sqrt{x+1}}\\, dx$$',
    solution: '**Pasul 1.** Simplificarea integrandului și substituția.\n$f(x)(x-2) = \\frac{x^2}{x-2} \\cdot (x-2) = x^2$, deci integrandul devine $\\frac{x^2}{x\\sqrt{x+1}} = \\frac{x}{\\sqrt{x+1}}$.\nNotăm $t = \\sqrt{x+1}$, de unde $x = t^2 - 1$ și $dx = 2t\\, dt$.\nLimitele de integrare: $x = 3 \\Rightarrow t = 2$, $x = 8 \\Rightarrow t = 3$.\n\n**Pasul 2.** Obținerea integralei în variabila $t$.\n$$\\int_{3}^{8} \\frac{x}{\\sqrt{x+1}}\\, dx = \\int_{2}^{3} \\frac{t^2-1}{t} \\cdot 2t\\, dt = 2\\int_{2}^{3} (t^2 - 1)\\, dt$$\n\n**Pasul 3.** Determinarea unei primitive.\n$$G(t) = \\frac{t^3}{3} - t$$\n\n**Pasul 4.** Aplicarea formulei Newton-Leibniz.\n$$2\\left(G(3) - G(2)\\right) = 2\\left[\\left(9 - 3\\right) - \\left(\\frac{8}{3} - 2\\right)\\right] = 2\\left(6 - \\frac{2}{3}\\right) = 2 \\cdot \\frac{16}{3} = \\frac{32}{3}$$\n\n$$\\boxed{\\frac{32}{3}}$$',
    barem: [
      { descriere: "$t = \\sqrt{x+1}$, $x = t^2 - 1$, $dx = 2t\\, dt$", puncte_maxime: 3, explicatie: "Simplificăm expresia de sub integrală folosind formula funcției:\n$$f(x)(x-2) = x^2$$\nIntegrandul devine:\n$$\\frac{x^2}{x\\sqrt{x+1}} = \\frac{x}{\\sqrt{x+1}}$$\nNotăm radicalul cu $t$ și determinăm $x$ și diferențiala $dx$:\n$$\\begin{aligned} t &= \\sqrt{x+1} \\\\ x &= t^2 - 1 \\\\ dx &= 2t\\,dt \\end{aligned}$$\nSchimbăm limitele de integrare:\n$$\\begin{aligned} x = 3 &\\Rightarrow t = 2 \\\\ x = 8 &\\Rightarrow t = 3 \\end{aligned}$$" },
      { descriere: "Obținerea $2\\int_{2}^{3} (t^2 - 1)\\, dt$", puncte_maxime: 1, explicatie: "Înlocuim variabila $x$, diferențiala $dx$ și noile limite în integrala simplificată:\n$$\\begin{aligned} &\\int_{3}^{8} \\frac{x}{\\sqrt{x+1}}\\,dx \\\\ &= \\int_{2}^{3} \\frac{t^2-1}{t} \\cdot 2t\\,dt \\\\ &= 2\\int_{2}^{3} (t^2-1)\\,dt \\end{aligned}$$" },
      { descriere: "Determinarea unei primitive a funcției de sub simbolul integralei", puncte_maxime: 2, explicatie: "Determinăm o primitivă $G(t)$ a funcției de sub integrală prin integrarea termen cu termen:\n$$G(t) = \\frac{t^3}{3} - t$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{\\frac{32}{3}}$", puncte_maxime: 2, explicatie: "Calculăm valorile primitivei $G(t)$ în noile limite de integrare:\n$$\\begin{aligned} G(3) &= \\frac{27}{3} - 3 = 6 \\\\ G(2) &= \\frac{8}{3} - 2 = \\frac{2}{3} \\end{aligned}$$\nAplicăm formula Leibniz-Newton pentru a găsi valoarea integralei:\n$$\\begin{aligned} &2[G(3) - G(2)] \\\\ &= 2\\left(6 - \\frac{2}{3}\\right) \\\\ &= 2 \\cdot \\frac{16}{3} \\\\ &= \\frac{32}{3} \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-003', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Primitiva cu condiție inițială, prin substituție',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x e^x$.\n\nFie funcția $g\\colon (0; +\\infty) \\to \\mathbb{R}$, $g(x) = \\frac{f(x)}{x(e^{2x}+1)}$. Determinați primitiva $G$ a funcției $g$, pentru care $x = \\frac{1}{2}\\ln 3$ este zero.',
    solution: '**Pasul 1.** Simplificarea funcției $g$.\nPentru $x > 0$: $g(x) = \\frac{x e^x}{x(e^{2x}+1)} = \\frac{e^x}{e^{2x}+1}$.\n\n**Pasul 2.** Determinarea primitivei funcției $g$, prin substituția $t = e^x$.\nDin $t = e^x$ obținem $dt = e^x\\,dx$ și $e^{2x} = t^2$, deci\n$$\\int \\frac{e^x}{e^{2x}+1}\\,dx = \\int \\frac{dt}{t^2+1} = \\operatorname{arctg} t + C$$\nRevenim la variabila $x$, înlocuind $t = e^x$:\n$$G(x) = \\operatorname{arctg} e^x + C$$\n\n**Pasul 3.** Condiția ca $x = \\frac{1}{2}\\ln 3$ să fie zero al lui $G$ este $G\\left(\\frac{1}{2}\\ln 3\\right) = 0$.\nCum $e^{\\frac{1}{2}\\ln 3} = \\sqrt{3}$ și $\\operatorname{arctg}\\sqrt{3} = \\frac{\\pi}{3}$:\n$$\\operatorname{arctg} e^{\\frac{1}{2}\\ln 3} + C = \\operatorname{arctg}\\sqrt{3} + C = \\frac{\\pi}{3} + C = 0$$\n\n**Pasul 4.** Determinarea constantei: $C = -\\frac{\\pi}{3}$.\n\n$$\\boxed{\\operatorname{arctg} e^x - \\frac{\\pi}{3}}$$',
    barem: [
      { descriere: "Determinarea primitivei funcției $g(x) = \\frac{e^x}{e^{2x}+1}$: notarea $t = e^x$", puncte_maxime: 1, explicatie: "Simplificăm funcția $g(x)$ înlocuind $f(x) = x e^x$:\n$$\\begin{aligned} g(x) &= \\frac{x e^x}{x(e^{2x}+1)} \\\\ &= \\frac{e^x}{e^{2x}+1} \\end{aligned}$$\nPentru calculul primitivei prin metoda substituției, notăm:\n$$t = e^x$$" },
      { descriere: "$dt = e^x\\,dx$", puncte_maxime: 1, explicatie: "Diferențiem relația de substituție $t = e^x$ pentru a exprima diferențiala $dt$ în funcție de $dx$:\n$$dt = (e^x)'\\,dx = e^x\\,dx$$\nDe asemenea, observăm că numitorul devine:\n$$e^{2x} = (e^x)^2 = t^2$$" },
      { descriere: "Primitiva funcției obținute", puncte_maxime: 1, explicatie: "Înlocuim $t$ și $dt$ în integrala simplificată și aplicăm formula de integrare directă:\n$$\\int \\frac{dt}{t^2+1} = \\operatorname{arctg} t + C$$\nunde $C$ este o constantă reală." },
      { descriere: "Înlocuirea lui $t = e^x$ în expresia primitivei obținute", puncte_maxime: 1, explicatie: "Revenim la variabila inițială $x$ prin înlocuirea lui $t$ cu $e^x$ în expresia primitivei găsite:\n$$G(x) = \\operatorname{arctg} e^x + C$$" },
      { descriere: "Scrierea $G\\left(\\frac{1}{2}\\ln 3\\right) = 0$", puncte_maxime: 1, explicatie: "Punem condiția ca valoarea $x$ dată să fie un zero al funcției $G$, ceea ce înseamnă că valoarea funcției în acest punct este nulă:\n$$G\\left(\\frac{1}{2}\\ln 3\\right) = 0$$" },
      { descriere: "Determinarea valorii lui $C = -\\frac{\\pi}{3}$", puncte_maxime: 2, explicatie: "Calculăm valoarea lui $G$ în punctul dat. Folosim proprietatea logaritmului:\n$$\\begin{aligned} &e^{\\frac{1}{2}\\ln 3} \\\\ &= e^{\\ln\\sqrt{3}} \\\\ &= \\sqrt{3} \\end{aligned}$$\nDin condiția ca valoarea funcției să fie nulă, obținem:\n$$\\operatorname{arctg}\\sqrt{3} + C = 0$$\nDeoarece tangenta de $\\pi/3$ este $\\sqrt{3}$, avem:\n$$\\operatorname{arctg}\\sqrt{3} = \\frac{\\pi}{3}$$\nRezultă valoarea constantei:\n$$\\begin{aligned} C &= -\\operatorname{arctg}\\sqrt{3} \\\\ &= -\\frac{\\pi}{3} \\end{aligned}$$" },
      { descriere: "Scrierea răspunsului corect: $\\boxed{\\operatorname{arctg} e^x - \\frac{\\pi}{3}}$", puncte_maxime: 1, explicatie: "Înlocuim valoarea constantei $C$ determinată anterior în expresia funcției $G(x)$ pentru a scrie răspunsul final:\n$$G(x) = \\operatorname{arctg} e^x - \\frac{\\pi}{3}$$" }
    ]
  },
  {
    id: 'an-int-004', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Integrală cu descompunere și substituția t = ln x',
    statement: 'Fie funcția $f\\colon (0; +\\infty) \\to \\mathbb{R}$, $f(x) = 4\\ln x - x$.\n\nCalculați:\n$$\\int_{1}^{e} \\frac{f(x)}{x}\\,dx$$',
    solution: '**Pasul 1.** Simplificarea expresiei de sub integrală.\n$$\\frac{f(x)}{x} = \\frac{4\\ln x - x}{x} = 4\\frac{\\ln x}{x} - 1$$\nDeci\n$$\\int_{1}^{e} \\frac{f(x)}{x}\\,dx = 4\\int_{1}^{e} \\frac{\\ln x}{x}\\,dx - \\int_{1}^{e} 1\\,dx$$\n\n**Pasul 2.** O primitivă a funcției $h(x) = 1$ este $H(x) = x$.\n\n**Pasul 3.** O primitivă a funcției $g(x) = 4\\frac{\\ln x}{x}$, prin substituția $t = \\ln x$.\nDin $t = \\ln x$ obținem $dt = \\frac{1}{x}\\,dx$, deci\n$$\\int 4\\frac{\\ln x}{x}\\,dx = \\int 4t\\,dt = 2t^2 + C = 2\\ln^2 x + C$$\nO primitivă este $G(x) = 2\\ln^2 x$.\n\n**Pasul 4.** Aplicarea formulei Newton-Leibniz, cu primitiva $F(x) = 2\\ln^2 x - x$ a lui $\\frac{f(x)}{x}$.\n$$\\int_{1}^{e} \\frac{f(x)}{x}\\,dx = F(e) - F(1) = (2 - e) - (0 - 1) = 3 - e$$\n\n$$\\boxed{3 - e}$$',
    barem: [
      { descriere: "$\\frac{f(x)}{x} = 4\\frac{\\ln x}{x} - 1$", puncte_maxime: 2, explicatie: "Înlocuim expresia funcției $f(x)$ în raportul de sub integrală și împărțim termen cu termen.\n$$\\begin{aligned} &\\frac{f(x)}{x} \\\\ &= \\frac{4\\ln x - x}{x} \\\\ &= 4\\frac{\\ln x}{x} - 1 \\end{aligned}$$" },
      { descriere: "Determinarea unei primitive a funcției $h(x) = 1$", puncte_maxime: 1, explicatie: "Determinăm o primitivă a funcției $h(x) = 1$. Folosim formula de integrare pentru funcția constantă.\n$$\\int 1\\,dx = x$$\nAlegem primitiva:\n$$H(x) = x$$" },
      { descriere: "Determinarea unei primitive a funcției $g(x) = 4\\frac{\\ln x}{x}$: notarea $t = \\ln x$", puncte_maxime: 1, explicatie: "Pentru a integra primul termen al integrandei, aplicăm metoda substituției. Notăm variabila nouă $t$ ca fiind logaritmul natural.\n$$g(x) = 4\\frac{\\ln x}{x}$$\n$$t = \\ln x$$" },
      { descriere: "$dt = \\frac{1}{x}\\,dx$", puncte_maxime: 1, explicatie: "Calculăm diferențiala noii variabile $t$ prin derivarea funcției logaritmice în raport cu $x$ și înmulțirea cu diferențiala $dx$.\n$$dt = (\\ln x)'\\,dx$$\n$$dt = \\frac{1}{x}\\,dx$$" },
      { descriere: "Primitiva funcției obținute", puncte_maxime: 1, explicatie: "Înlocuim $t$ și $dt$ în integrala nedefinită a funcției $g(x)$, integrăm în raport cu $t$ și revenim la variabila $x$.\n$$\\begin{aligned} &\\int 4\\frac{\\ln x}{x}\\,dx \\\\ &= \\int 4t\\,dt \\\\ &= 2t^2 \\\\ &= 2\\ln^2 x \\end{aligned}$$\n$$G(x) = 2\\ln^2 x$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{3 - e}$", puncte_maxime: 2, explicatie: "Scădem cele două primitive pentru a obține primitiva $F(x)$ a integrandei. Aplicăm formula Newton-Leibniz pe intervalul $[1, e]$, folosind valorile $\\ln e = 1$ și $\\ln 1 = 0$.\n$$F(x) = 2\\ln^2 x - x$$\n$$\\begin{aligned} F(e) &= 2\\ln^2 e - e \\\\ &= 2\\cdot 1^2 - e \\\\ &= 2 - e \\end{aligned}$$\n$$\\begin{aligned} F(1) &= 2\\ln^2 1 - 1 \\\\ &= 2\\cdot 0^2 - 1 \\\\ &= -1 \\end{aligned}$$\n$$\\begin{aligned} &\\int_{1}^{e} \\frac{f(x)}{x}\\,dx \\\\ &= F(e) - F(1) \\\\ &= (2 - e) - (-1) \\\\ &= 3 - e \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-005', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Volumul unui corp de rotație',
    statement: 'Fie funcția $f\\colon [-2; 6] \\to \\mathbb{R}$, $f(x) = \\sqrt{x+3} + 2$.\n\nDeterminați valoarea numerică a volumului corpului obținut prin rotirea subgraficului funcției $f$ în jurul axei $Ox$.',
    solution: '**Pasul 1.** Volumul corpului obținut prin rotirea subgraficului funcției $f$ în jurul axei $Ox$ este $V = \\pi \\int_{-2}^{6} f^2(x)\\,dx$.\nDezvoltăm pătratul: $\\left(\\sqrt{x+3} + 2\\right)^2 = (x + 3) + 4\\sqrt{x+3} + 4 = x + 7 + 4\\sqrt{x+3}$, deci\n$$V = \\pi \\int_{-2}^{6} \\left(\\sqrt{x+3} + 2\\right)^2 dx = \\pi \\int_{-2}^{6} \\left(x + 7 + 4\\sqrt{x+3}\\right) dx$$\n\n**Pasul 2.** Determinarea unei primitive a funcției de sub simbolul integralei, termen cu termen.\nPentru $x$ avem $\\frac{x^2}{2}$, pentru $7$ avem $7x$, iar pentru $4\\sqrt{x+3} = 4(x+3)^{\\frac{1}{2}}$ avem $4 \\cdot \\frac{2}{3}(x+3)^{\\frac{3}{2}} = \\frac{8}{3}(x+3)\\sqrt{x+3}$.\n$$F(x) = \\frac{x^2}{2} + 7x + \\frac{8}{3}(x+3)\\sqrt{x+3}$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\n$$F(6) = 18 + 42 + \\frac{8}{3} \\cdot 9 \\cdot 3 = 132, \\qquad F(-2) = 2 - 14 + \\frac{8}{3} \\cdot 1 \\cdot 1 = -\\frac{28}{3}$$\n$$V = \\pi\\left(F(6) - F(-2)\\right) = \\pi\\left(132 + \\frac{28}{3}\\right) = \\frac{424}{3}\\pi$$\n\n$$\\boxed{\\frac{424}{3}\\pi}$$',
    barem: [
      { descriere: "$V = \\pi \\int_{-2}^{6} \\left(\\sqrt{x+3} + 2\\right)^2 dx = \\pi \\int_{-2}^{6} \\left(x + 7 + 4\\sqrt{x+3}\\right) dx$", puncte_maxime: 2, explicatie: "Aplicăm formula volumului pe intervalul $[-2; 6]$:\n$$V = \\pi \\int_{-2}^{6} f^2(x)\\,dx$$\nÎnlocuim funcția $f(x)$ și dezvoltăm pătratul sumei:\n$$\\begin{aligned} &\\left(\\sqrt{x+3} + 2\\right)^2 \\\\ &= (\\sqrt{x+3})^2 + 4\\sqrt{x+3} + 4 \\\\ &= x + 3 + 4\\sqrt{x+3} + 4 \\end{aligned}$$\nGrupăm termenii liberi $3 + 4 = 7$ și obținem integrala:\n$$V = \\pi \\int_{-2}^{6} (x + 7 + 4\\sqrt{x+3})\\,dx$$" },
      { descriere: "Determinarea unei primitive a funcției de sub simbolul integralei: primitiva primului termen", puncte_maxime: 1, explicatie: "Determinăm primitiva primului termen, adică a funcției $g(x) = x$.\nAplicăm formula integrării pentru funcții putere:\n$$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$$\nPentru $n = 1$, obținem primitiva primului termen:\n$$G(x) = \\frac{x^2}{2}$$" },
      { descriere: "Determinarea unei primitive a funcției de sub simbolul integralei: primitiva celui de-al doilea termen", puncte_maxime: 1, explicatie: "Determinăm primitiva termenului al doilea, adică a funcției constante $h(x) = 7$.\nAplicăm formula integrării pentru o constantă $k$:\n$$\\int k\\,dx = kx$$\nPentru $k = 7$, obținem primitiva termenului al doilea:\n$$H(x) = 7x$$" },
      { descriere: "Determinarea unei primitive a funcției de sub simbolul integralei: primitiva termenului al treilea", puncte_maxime: 2, explicatie: "Determinăm primitiva termenului al treilea, adică a funcției $4\\sqrt{x+3}$.\nScriem radicalul ca putere cu exponent fracționar:\n$$4\\sqrt{x+3} = 4(x+3)^{\\frac{1}{2}}$$\nAplicăm formula integrării pentru funcții compuse:\n$$\\int (x+a)^n\\,dx = \\frac{(x+a)^{n+1}}{n+1}$$\nPentru $n = 1/2$, obținem primitiva:\n$$\\begin{aligned} U(x) &= 4 \\cdot \\frac{2}{3}(x+3)^{\\frac{3}{2}} \\\\ &= \\frac{8}{3}(x+3)\\sqrt{x+3} \\end{aligned}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei: $V = \\boxed{\\frac{424}{3}\\pi}$", puncte_maxime: 2, explicatie: "Adunăm primitivele obținute pentru a scrie primitiva totală $F(x)$:\n$$F(x) = \\frac{x^2}{2} + 7x + \\frac{8}{3}(x+3)\\sqrt{x+3}$$\nCalculăm valorile primitivei în capetele intervalului, $F(6)$ și $F(-2)$:\n$$\\begin{aligned} F(6) &= 18 + 42 + \\frac{8}{3} \\cdot 27 \\\\ &= 60 + 72 \\\\ &= 132 \\end{aligned}$$\n$$\\begin{aligned} F(-2) &= 2 - 14 + \\frac{8}{3} \\cdot 1 \\\\ &= -12 + \\frac{8}{3} \\\\ &= -\\frac{28}{3} \\end{aligned}$$\nAplicăm formula Newton-Leibniz pentru a afla volumul $V$:\n$$\\begin{aligned} V &= \\pi [F(6) - F(-2)] \\\\ &= \\pi \\left(132 + \\frac{28}{3}\\right) \\\\ &= \\frac{424}{3}\\pi \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-006', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Integrală cu substituția t = x² + 1',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = \\frac{x}{x^2+1}$.\n\nCalculați:\n$$\\int_{0}^{1} f(x)\\,dx$$',
    solution: '**Pasul 1.** Substituția $t = x^2 + 1$.\nDin $t = x^2 + 1$ obținem $dt = 2x\\,dx$, deci $x\\,dx = \\frac{dt}{2}$.\nLimitele de integrare: pentru $x = 0$ avem $t = 1$, iar pentru $x = 1$ avem $t = 2$, deci $t \\in [1; 2]$.\n\n**Pasul 2.** Obținerea integralei în variabila $t$.\n$$\\int_{0}^{1} \\frac{x}{x^2+1}\\,dx = \\frac{1}{2}\\int_{1}^{2} \\frac{dt}{t}$$\n\n**Pasul 3.** O primitivă a lui $\\frac{1}{t}$ este $\\ln t$, deci\n$$\\frac{1}{2}\\int_{1}^{2} \\frac{dt}{t} = \\frac{1}{2}\\ln t\\,\\Big|_{1}^{2}$$\n\n**Pasul 4.** Aplicarea formulei Newton-Leibniz.\n$$\\frac{1}{2}\\ln t\\,\\Big|_{1}^{2} = \\frac{1}{2}\\left(\\ln 2 - \\ln 1\\right) = \\frac{1}{2}\\ln 2$$\n\n$$\\boxed{\\frac{1}{2}\\ln 2}$$',
    barem: [
      { descriere: "$t = x^2 + 1$, $dt = 2x\\,dx$, $t \\in [1; 2]$", puncte_maxime: 3, explicatie: "Notăm numitorul cu $t$ și calculăm diferențiala. Schimbăm limitele de integrare înlocuind pe $x$ în formula lui $t$.\n$$\\begin{aligned} t &= x^2 + 1 \\\\ dt &= 2x\\,dx \\\\ x\\,dx &= \\tfrac{1}{2}\\,dt \\end{aligned}$$\nPentru limita inferioară $x = 0$ obținem:\n$$t = 0^2 + 1 = 1$$\nPentru limita superioară $x = 1$ obținem:\n$$t = 1^2 + 1 = 2$$" },
      { descriere: "Obținerea integralei $\\frac{1}{2}\\int_{1}^{2} \\frac{dt}{t}$", puncte_maxime: 1, explicatie: "Înlocuim variabila $x$ și diferențiala $x\\,dx$ în integrala inițială. Folosim noile limite de integrare determinate anterior.\n$$\\int_{0}^{1} \\frac{x}{x^2+1}\\,dx = \\int_{1}^{2} \\frac{\\tfrac{1}{2}\\,dt}{t}$$\nScoatem constanta în fața integralei:\n$$\\int_{1}^{2} \\frac{\\tfrac{1}{2}\\,dt}{t} = \\frac{1}{2}\\int_{1}^{2} \\frac{dt}{t}$$" },
      { descriere: "$\\frac{1}{2}\\int_{1}^{2} \\frac{dt}{t} = \\frac{1}{2}\\ln t\\,\\Big|_{1}^{2}$", puncte_maxime: 2, explicatie: "Integrăm funcția folosind formula integralei elementare pentru fracția inversă.\n$$\\int \\frac{1}{t}\\,dt = \\ln|t| + C$$\nDeoarece intervalul de integrare este pozitiv, scriem primitiva fără modul:\n$$\\frac{1}{2}\\int_{1}^{2} \\frac{dt}{t} = \\left. \\frac{1}{2}\\ln t \\right|_{1}^{2}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea răspunsului corect: $\\boxed{\\frac{1}{2}\\ln 2}$", puncte_maxime: 2, explicatie: "Aplicăm formula Newton-Leibniz scăzând valoarea primitivei în limita inferioară din valoarea în limita superioară. Folosim valoarea $\\ln 1 = 0$:\n$$\\left. F(t) \\right|_{a}^{b} = F(b) - F(a)$$\n$$\\begin{aligned} &\\left. \\frac{1}{2}\\ln t \\right|_{1}^{2} \\\\ &= \\frac{1}{2}\\ln 2 - \\frac{1}{2}\\ln 1 \\\\ &= \\frac{1}{2}\\ln 2 - 0 \\\\ &= \\frac{1}{2}\\ln 2 \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-007', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Integrala produsului x·f(x), prin părți',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = e^{2x} - 2x^2$.\n\nCalculați:\n$$\\int_{0}^{1} x\\, f(x)\\, dx$$',
    solution: '**Pasul 1.** Descompunerea integrandului și o primitivă a termenului $2x^3$.\n$x\\, f(x) = x e^{2x} - 2x^3$, deci avem nevoie de câte o primitivă pentru $u(x) = x e^{2x}$ și pentru $h(x) = 2x^3$.\n$$H(x) = \\frac{2x^4}{4} = \\frac{x^4}{2}$$\n\n**Pasul 2.** O primitivă a lui $u(x) = x e^{2x}$, prin părți.\nFolosim $\\int a\\, b^{\\prime}\\, dx = a\\, b - \\int a^{\\prime}\\, b\\, dx$ cu $a = x$ și $b^{\\prime} = e^{2x}$, deci $a^{\\prime} = 1$. Pe $b$ îl obținem integrând $e^{2x}$ cu formula $\\int e^{kx}\\, dx = \\frac{e^{kx}}{k}$, pentru $k = 2$.\n$$b = \\int e^{2x}\\, dx = \\frac{e^{2x}}{2}$$\nÎnlocuim în formulă; integrala rămasă se calculează cu aceeași formulă, iar constanta $\\frac{1}{2}$ iese în fața ei.\n$$U(x) = \\frac{x e^{2x}}{2} - \\frac{1}{2}\\int e^{2x}\\, dx = \\frac{x e^{2x}}{2} - \\frac{1}{2} \\cdot \\frac{e^{2x}}{2} = \\frac{x e^{2x}}{2} - \\frac{e^{2x}}{4}$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\nO primitivă a lui $x\\, f(x)$ este $F(x) = U(x) - H(x)$.\n$$F(1) = \\frac{e^2}{2} - \\frac{e^2}{4} - \\frac{1}{2} = \\frac{e^2}{4} - \\frac{1}{2}, \\qquad F(0) = -\\frac{1}{4}$$\n$$\\int_{0}^{1} x\\, f(x)\\, dx = F(1) - F(0) = \\frac{e^2}{4} - \\frac{1}{2} + \\frac{1}{4} = \\frac{e^2 - 1}{4}$$\n\n$$\\boxed{\\frac{e^2 - 1}{4}}$$',
    barem: [
      { descriere: "Determinarea unei primitive a funcției $h(x) = 2x^3$", puncte_maxime: 2, explicatie: "Înmulțim $x$ cu $f(x)$ și obținem termenul $h(x) = 2x^3$.\n$$x\\, f(x) = x(e^{2x} - 2x^2) = x e^{2x} - 2x^3$$\nIntegrăm termenul $h(x)$ folosind formula integrării puterilor.\n$$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$$\nObținem primitiva $H(x)$ prin simplificare.\n$$\\begin{aligned} H(x) &= 2 \\cdot \\frac{x^4}{4} \\\\ &= \\frac{x^4}{2} \\end{aligned}$$" },
      { descriere: "Determinarea unei primitive a funcției $u(x) = xe^{2x}$", puncte_maxime: 4, explicatie: "Pentru integrala termenului $x e^{2x}$ aplicăm metoda integrării prin părți.\n$$\\int a\\,b'\\,dx = a\\,b - \\int a' b\\,dx$$\nAlegem $a = x$, de unde $a' = 1$, iar pentru $b' = e^{2x}$ obținem $b$ prin integrare.\n$$\\int e^{kx}\\,dx = \\frac{e^{kx}}{k} \\Rightarrow b = \\frac{e^{2x}}{2}$$\nÎnlocuim expresiile obținute în formulă și calculăm.\n$$\\begin{aligned} U(x) &= \\frac{x e^{2x}}{2} - \\frac{1}{2} \\int e^{2x}\\,dx \\\\ &= \\frac{x e^{2x}}{2} - \\frac{1}{2} \\cdot \\frac{e^{2x}}{2} \\\\ &= \\frac{x e^{2x}}{2} - \\frac{e^{2x}}{4} \\end{aligned}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{\\frac{e^2 - 1}{4}}$", puncte_maxime: 2, explicatie: "Scriem primitiva $F(x) = U(x) - H(x)$ a integrandului $x\\, f(x)$.\n$$F(x) = \\frac{x e^{2x}}{2} - \\frac{e^{2x}}{4} - \\frac{x^4}{2}$$\nCalculăm valorile primitivei în capetele intervalului, folosind $e^0 = 1$.\n$$\\begin{aligned} F(1) &= \\frac{1 \\cdot e^2}{2} - \\frac{e^2}{4} - \\frac{1^4}{2} \\\\ &= \\frac{e^2}{2} - \\frac{e^2}{4} - \\frac{1}{2} \\\\ &= \\frac{e^2}{4} - \\frac{1}{2} \\end{aligned}$$\n$$\\begin{aligned} F(0) &= \\frac{0 \\cdot e^0}{2} - \\frac{e^0}{4} - \\frac{0^4}{2} \\\\ &= 0 - \\frac{1}{4} - 0 \\\\ &= -\\frac{1}{4} \\end{aligned}$$\nAplicăm formula Newton-Leibniz și scădem cele două valori.\n$$\\begin{aligned} &\\int_0^1 x\\, f(x)\\,dx \\\\ &= \\left(\\frac{e^2}{4} - \\frac{1}{2}\\right) - \\left(-\\frac{1}{4}\\right) \\\\ &= \\frac{e^2}{4} - \\frac{2}{4} + \\frac{1}{4} \\\\ &= \\frac{e^2 - 1}{4} \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-008', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Aria subgraficului funcției √(2x+1)',
    statement: 'Fie funcția $f\\colon \\left[-\\tfrac{1}{2};\\, 12\\right] \\to \\mathbb{R}$, $f(x) = \\sqrt{2x+1}$.\n\nDeterminați valoarea numerică a ariei subgraficului funcției $f$.',
    solution: '**Pasul 1.** Scrierea ariei ca integrală.\nFuncția $f$ este pozitivă pe $\\left[-\\tfrac{1}{2};\\, 12\\right]$, deci aria subgraficului este integrala ei.\n$$\\mathcal{A}(\\Gamma_f) = \\int_{-\\frac{1}{2}}^{12} \\sqrt{2x+1}\\,dx$$\n\n**Pasul 2.** Determinarea unei primitive.\nScriem $\\sqrt{2x+1} = (2x+1)^{\\frac{1}{2}}$ și folosim formula $\\int (ax+b)^n\\,dx = \\frac{(ax+b)^{n+1}}{a(n+1)} + C$ cu $a = 2$, $b = 1$, $n = \\frac{1}{2}$.\nExponentul devine $n + 1 = \\frac{3}{2}$, iar împărțirea la $a(n+1) = 2 \\cdot \\frac{3}{2} = 3$ dă coeficientul $\\frac{1}{3}$.\n$$F(x) = \\frac{(2x+1)^{\\frac{3}{2}}}{3}$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\nCalculăm valorile primitivei în capete: $F(12) = \\frac{25^{\\frac{3}{2}}}{3} = \\frac{125}{3}$ și $F\\left(-\\tfrac{1}{2}\\right) = \\frac{0}{3} = 0$.\n$$\\int_{-\\frac{1}{2}}^{12} \\sqrt{2x+1}\\,dx = F(12) - F\\left(-\\tfrac{1}{2}\\right) = \\frac{125}{3} - 0 = \\frac{125}{3}$$\n\n$$\\boxed{\\frac{125}{3}}$$',
    barem: [
      { descriere: "$\\mathcal{A}(\\Gamma_f) = \\int_{-\\frac{1}{2}}^{12} \\sqrt{2x+1}\\,dx$", puncte_maxime: 2, explicatie: "Verificăm că funcția $f(x)$ este nenegativă pe domeniul de definiție, deoarece radicalul are mereu valori mai mari sau egale cu zero. Aplicăm formula ariei subgraficului:\n$$\\mathcal{A}(\\Gamma_f) = \\int_{-\\frac{1}{2}}^{12} \\sqrt{2x+1}\\,dx$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 4, explicatie: "Scriem radicalul ca putere și folosim formula de integrare:\n$$\\int (ax+b)^n\\,dx = \\frac{(ax+b)^{n+1}}{a(n+1)}$$\nPentru funcția dată avem $a = 2$, $b = 1$ și exponentul $n = 0{,}5$. Calculăm primitiva $F(x)$:\n$$\\begin{aligned} F(x) &= \\frac{(2x+1)^{\\frac{1}{2}+1}}{2 \\cdot \\left(\\frac{1}{2}+1\\right)} \\\\ &= \\frac{(2x+1)^{\\frac{3}{2}}}{2 \\cdot \\frac{3}{2}} \\\\ &= \\frac{(2x+1)^{\\frac{3}{2}}}{3} \\end{aligned}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea răspunsului corect: $\\boxed{\\frac{125}{3}}$", puncte_maxime: 2, explicatie: "Aplicăm formula Newton-Leibniz:\n$$\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)$$\nCalculăm valoarea primitivei în capătul superior $x = 12$:\n$$\\begin{aligned} F(12) &= \\frac{(2 \\cdot 12 + 1)^{\\frac{3}{2}}}{3} \\\\ &= \\frac{25^{\\frac{3}{2}}}{3} \\\\ &= \\frac{125}{3} \\end{aligned}$$\nCalculăm valoarea primitivei în capătul inferior $x = -0{,}5$:\n$$\\begin{aligned} &F\\left(-\\tfrac{1}{2}\\right) \\\\ &= \\frac{(2 \\cdot (-0{,}5) + 1)^{\\frac{3}{2}}}{3} \\\\ &= \\frac{0^{\\frac{3}{2}}}{3} \\\\ &= 0 \\end{aligned}$$\nScădem cele două valori pentru a obține aria:\n$$\\mathcal{A}(\\Gamma_f) = \\frac{125}{3} - 0 = \\frac{125}{3}$$" }
    ]
  },
  {
    id: 'an-int-009', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Integrala unei funcții raționale, după împărțire',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R}$, $f(x) = \\frac{x^2+3}{x-1}$.\n\nCalculați:\n$$\\int_{2}^{3} f(x)\\,dx$$',
    solution: '**Pasul 1.** Scrierea funcției prin împărțire.\nScriem $x^2 + 3 = (x-1)(x+1) + 4$, deci\n$$f(x) = \\frac{(x-1)(x+1) + 4}{x-1} = x + 1 + \\frac{4}{x-1}$$\n\n**Pasul 2.** Determinarea unei primitive.\nFolosim formulele $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ și $\\int \\frac{1}{x+a}\\,dx = \\ln|x+a| + C$. Primitiva lui $x + 1$ este $\\frac{x^2}{2} + x$, iar primitiva lui $\\frac{4}{x-1}$ este $4\\ln|x-1|$ (constanta $4$ iese în fața integralei). Pe $[2; 3]$ avem $x - 1 > 0$, deci modulul se poate scrie fără semn.\n$$F(x) = \\frac{x^2}{2} + x + 4\\ln(x-1)$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\n$F(3) = \\frac{9}{2} + 3 + 4\\ln 2 = \\frac{15}{2} + 4\\ln 2$ și $F(2) = 2 + 2 + 4\\ln 1 = 4$.\n$$\\int_{2}^{3} f(x)\\,dx = F(3) - F(2) = \\frac{15}{2} + 4\\ln 2 - 4 = \\frac{7}{2} + 4\\ln 2$$\n\n$$\\boxed{\\frac{7}{2} + 4\\ln 2}$$',
    barem: [
      { descriere: "$f(x) = x + 1 + \\frac{4}{x-1}$", puncte_maxime: 2, explicatie: "Rescriem numărătorul funcției $f(x)$ sub formă de produs și rest:\n$$x^2+3 = (x-1)(x+1)+4$$\nÎmpărțim fiecare termen la numitorul $x-1$:\n$$\\begin{aligned} f(x) &= \\frac{(x-1)(x+1)}{x-1} + \\frac{4}{x-1} \\\\ &= x + 1 + \\frac{4}{x-1} \\end{aligned}$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 4, explicatie: "Aplicăm formulele de integrare pentru fiecare termen:\n$$\\int (x+1)\\,dx = \\frac{x^2}{2} + x$$\n$$\\int \\frac{4}{x-1}\\,dx = 4\\ln|x-1|$$\nDeoarece pe intervalul $[2, 3]$ avem $x-1 > 0$, eliminăm modulul și obținem primitiva:\n$$F(x) = \\frac{x^2}{2} + x + 4\\ln(x-1)$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{\\frac{7}{2} + 4\\ln 2}$", puncte_maxime: 2, explicatie: "Calculăm valorile primitivei $F(x)$ în capetele intervalului, având $\\ln 1 = 0$:\n$$\\begin{aligned} F(3) &= \\frac{3^2}{2} + 3 + 4\\ln(3-1) \\\\ &= \\frac{9}{2} + 3 + 4\\ln 2 \\\\ &= \\frac{15}{2} + 4\\ln 2 \\end{aligned}$$\n$$\\begin{aligned} F(2) &= \\frac{2^2}{2} + 2 + 4\\ln(2-1) \\\\ &= 2 + 2 + 4 \\cdot 0 \\\\ &= 4 \\end{aligned}$$\nAplicăm formula Newton-Leibniz și scădem cele două valori:\n$$\\begin{aligned} &\\int_{2}^{3} f(x)\\,dx \\\\ &= F(3) - F(2) \\\\ &= \\frac{15}{2} + 4\\ln 2 - 4 \\\\ &= \\frac{7}{2} + 4\\ln 2 \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-010', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Integrală cu logaritm și polinom',
    statement: 'Fie funcția $f\\colon (0; +\\infty) \\to \\mathbb{R}$, $f(x) = 8\\ln x - x^2$.\n\nCalculați:\n$$\\int_{1}^{e} f(x)\\,dx$$',
    solution: '**Pasul 1.** Determinarea unei primitive a funcției $f$.\nPentru $x^2$ folosim formula $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$, deci $\\int x^2\\,dx = \\frac{x^3}{3}$.\nPentru $\\ln x$ integrăm prin părți, cu formula $\\int a\\,b\'\\,dx = a\\,b - \\int a\'\\,b\\,dx$. Luăm $a = \\ln x$ și $b\' = 1$, deci $a\' = \\frac{1}{x}$ și $b = x$:\n$$\\int \\ln x\\,dx = x\\ln x - \\int x \\cdot \\frac{1}{x}\\,dx = x\\ln x - \\int 1\\,dx = x\\ln x - x$$\nÎnmulțim cu $8$ și scădem primitiva lui $x^2$:\n$$F(x) = 8x\\ln x - 8x - \\frac{x^3}{3}$$\n\n**Pasul 2.** Aplicarea formulei Newton-Leibniz.\n$F(e) = 8e\\ln e - 8e - \\frac{e^3}{3} = 8e - 8e - \\frac{e^3}{3} = -\\frac{e^3}{3}$ și $F(1) = 8\\ln 1 - 8 - \\frac{1}{3} = -8 - \\frac{1}{3} = -\\frac{25}{3}$.\n$$\\int_{1}^{e} f(x)\\,dx = F(e) - F(1) = -\\frac{e^3}{3} + \\frac{25}{3} = \\frac{25 - e^3}{3}$$\n\n$$\\boxed{\\frac{25 - e^3}{3}}$$',
    barem: [
      { descriere: "Determinarea unei primitive a funcției de sub simbolul integralei (2 p. pentru obținerea termenului $\\frac{x^3}{3}$; 2 p. pentru obținerea termenului $8x\\ln x$; 2 p. pentru obținerea termenului $8x$)", puncte_maxime: 6, explicatie: "Aflăm primitiva logaritmului integrând prin părți cu formula:\n$$\\int u v'\\,dx = u v - \\int u' v\\,dx$$\nPentru $u = \\ln x$ avem derivata $u' = 1/x$, iar pentru $v' = 1$ avem $v = x$:\n$$\\begin{aligned} &\\int \\ln x\\,dx \\\\ &= x\\ln x - \\int 1\\,dx \\\\ &= x\\ln x - x \\end{aligned}$$\nPentru termenul al doilea aplicăm formula puterii:\n$$\\int x^2\\,dx = \\tfrac{x^3}{3}$$\nÎnmulțim prima primitivă cu coeficientul $8$ și scădem a doua primitivă:\n$$F(x) = 8x\\ln x - 8x - \\tfrac{x^3}{3}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{\\frac{25 - e^3}{3}}$", puncte_maxime: 2, explicatie: "Calculăm valoarea $F(e)$ știind că $\\ln e = 1$:\n$$\\begin{aligned} F(e) &= 8e\\ln e - 8e - \\tfrac{e^3}{3} \\\\ &= 8e \\cdot 1 - 8e - \\tfrac{e^3}{3} \\\\ &= -\\tfrac{e^3}{3} \\end{aligned}$$\nCalculăm valoarea $F(1)$ știind că $\\ln 1 = 0$:\n$$\\begin{aligned} F(1) &= 8 \\cdot 1 \\cdot \\ln 1 - 8 \\cdot 1 - \\tfrac{1^3}{3} \\\\ &= 0 - 8 - \\tfrac{1}{3} \\\\ &= -\\tfrac{25}{3} \\end{aligned}$$\nAplicăm formula Newton-Leibniz $F(e) - F(1)$ și scădem valorile:\n$$\\begin{aligned} &\\int_{1}^{e} f(x)\\,dx \\\\ &= F(e) - F(1) \\\\ &= -\\tfrac{e^3}{3} - \\left(-\\tfrac{25}{3}\\right) \\\\ &= \\tfrac{25 - e^3}{3} \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-011', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Integrală cu radical din trinom',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = \\sqrt{x^2+x+1} - x$.\n\nCalculați:\n$$\\int_{-1}^{0} (2x+1) f(x)\\,dx$$',
    solution: '**Pasul 1.** Determinarea unei primitive a funcției de sub integrală.\nDesfacem parantezele:\n$$(2x+1) f(x) = (2x+1)\\sqrt{x^2+x+1} - 2x^2 - x$$\nPentru primul termen observăm că $(x^2+x+1)\' = 2x+1$. Notăm $u = x^2+x+1$, deci $du = (2x+1)\\,dx$. Folosim formula $\\int u^n\\,du = \\frac{u^{n+1}}{n+1}$ cu $n = \\frac{1}{2}$: exponentul devine $\\frac{3}{2}$, iar împărțirea la $\\frac{3}{2}$ dă coeficientul $\\frac{2}{3}$.\n$$\\int u^{\\frac{1}{2}}\\,du = \\frac{u^{\\frac{3}{2}}}{\\frac{3}{2}} = \\frac{2}{3}u^{\\frac{3}{2}}$$\nRevenind la $x$:\n$$\\int (2x+1)\\sqrt{x^2+x+1}\\,dx = \\frac{2}{3}(x^2+x+1)^{\\frac{3}{2}}$$\nPentru ceilalți doi termeni folosim $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$:\n$$\\int (2x^2 + x)\\,dx = \\frac{2x^3}{3} + \\frac{x^2}{2}$$\nPrimitiva funcției de sub integrală este diferența lor:\n$$F(x) = \\frac{2}{3}(x^2+x+1)^{\\frac{3}{2}} - \\frac{2x^3}{3} - \\frac{x^2}{2}$$\n\n**Pasul 2.** Aplicarea formulei Newton-Leibniz.\nPentru $x = 0$ avem $x^2+x+1 = 1$, deci $F(0) = \\frac{2}{3}$.\nPentru $x = -1$ avem $x^2+x+1 = 1 - 1 + 1 = 1$, deci $F(-1) = \\frac{2}{3} + \\frac{2}{3} - \\frac{1}{2} = \\frac{5}{6}$.\n$$\\int_{-1}^{0} (2x+1) f(x)\\,dx = F(0) - F(-1) = \\frac{2}{3} - \\frac{5}{6} = -\\frac{1}{6}$$\n\n$$\\boxed{-\\frac{1}{6}}$$',
    barem: [
      { descriere: "Determinarea unei primitive a funcției de sub simbolul integralei (4 p. pentru o primitivă a termenului $(2x+1)\\sqrt{x^2+x+1}$; câte 1 p. pentru termenii $2x^2$ și $x$)", puncte_maxime: 6, explicatie: "Desfacem paranteza din integrand:\n$$\\begin{aligned} &(2x+1)f(x) \\\\ &= (2x+1)\\sqrt{x^2+x+1} - 2x^2 - x \\end{aligned}$$\nPentru primul termen notăm $u = x^2+x+1$, cu $du = (2x+1)\\,dx$, și integrăm:\n$$\\begin{aligned} &\\int (2x+1)\\sqrt{x^2+x+1}\\,dx \\\\ &= \\frac{2}{3}(x^2+x+1)^{\\frac{3}{2}} \\end{aligned}$$\nIntegrăm termenii $2x^2$ și $x$:\n$$\\int (2x^2+x)\\,dx = \\frac{2x^3}{3} + \\frac{x^2}{2}$$\nO primitivă a funcției este diferența celor două expresii:\n$$F(x) = \\frac{2}{3}(x^2+x+1)^{\\frac{3}{2}} - \\frac{2x^3}{3} - \\frac{x^2}{2}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{-\\frac{1}{6}}$", puncte_maxime: 2, explicatie: "Calculăm valoarea primitivei în limita superioară $x = 0$:\n$$\\begin{aligned} F(0) &= \\tfrac{2}{3}(1)^{\\frac{3}{2}} - 0 - 0 \\\\ &= \\tfrac{2}{3} \\end{aligned}$$\nCalculăm valoarea primitivei în limita inferioară $x = -1$:\n$$\\begin{aligned} F(-1) &= \\tfrac{2}{3}(1)^{\\frac{3}{2}} - \\tfrac{2(-1)^3}{3} - \\tfrac{(-1)^2}{2} \\\\ &= \\tfrac{2}{3} + \\tfrac{2}{3} - \\tfrac{1}{2} \\\\ &= \\tfrac{4}{3} - \\tfrac{1}{2} \\\\ &= \\tfrac{5}{6} \\end{aligned}$$\nAplicăm formula Newton-Leibniz:\n$$\\begin{aligned} &F(0) - F(-1) \\\\ &= \\tfrac{2}{3} - \\tfrac{5}{6} \\\\ &= -\\tfrac{1}{6} \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-012', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Primitivă cu condiție, prin părți',
    statement: 'Fie funcția $f\\colon (-1; +\\infty) \\to \\mathbb{R}$, $f(x) = \\ln(x+1) - \\frac{x}{2}$.\n\nDeterminați primitiva $F$ a funcției $f$, graficul căreia trece prin punctul $A(0; 1)$.',
    solution: '**Pasul 1.** Primitiva termenului $\\frac{x}{2}$.\nFolosim $\\int x\\,dx = \\frac{x^2}{2} + C$, deci $\\int \\frac{x}{2}\\,dx = \\frac{x^2}{4}$.\n\n**Pasul 2.** Primitiva termenului $\\ln(x+1)$, prin părți.\nLuăm $a = \\ln(x+1)$ și $b\' = 1$, deci $a\' = \\frac{1}{x+1}$ și $b = x$:\n$$\\int \\ln(x+1)\\,dx = x\\ln(x+1) - \\int \\frac{x}{x+1}\\,dx$$\n\n**Pasul 3.** Calculul integralei $\\int \\frac{x}{x+1}\\,dx$.\nScriem $\\frac{x}{x+1} = \\frac{(x+1) - 1}{x+1} = 1 - \\frac{1}{x+1}$, deci\n$$\\int \\frac{x}{x+1}\\,dx = x - \\ln(x+1) + C$$\nRevenim în pasul 2 și scădem primitiva termenului $\\frac{x}{2}$:\n$$F(x) = x\\ln(x+1) - x + \\ln(x+1) - \\frac{x^2}{4} + C$$\n\n**Pasul 4.** Determinarea constantei $C$.\nGraficul trece prin $A(0; 1)$, deci $F(0) = 1$:\n$$F(0) = 0 - 0 + 0 - 0 + C = 1 \\Rightarrow C = 1$$\n$$\\boxed{x\\ln(x+1) - x + \\ln(x+1) - \\frac{x^2}{4} + 1}$$',
    barem: [
      { descriere: "$\\int x\\,dx = \\frac{x^2}{2} + c$", puncte_maxime: 2, explicatie: "Folosim formula integralei pentru puteri:\n$$\\int x\\,dx = \\frac{x^2}{2} + C$$\nScoatem factorul 1/2 în fața integralei și calculăm primitiva termenului x/2:\n$$\\begin{aligned} &\\int \\frac{x}{2}\\,dx \\\\ &= \\frac{1}{2} \\int x\\,dx \\\\ &= \\frac{1}{2} \\cdot \\frac{x^2}{2} \\\\ &= \\frac{x^2}{4} \\end{aligned}$$" },
      { descriere: "$\\int \\ln(x+1)\\,dx = x\\ln(x+1) - \\int \\frac{x}{x+1}\\,dx$", puncte_maxime: 2, explicatie: "Aplicăm formula integrării prin părți:\n$$\\int u \\cdot v' \\,dx = u \\cdot v - \\int u' \\cdot v \\,dx$$\nAlegem funcțiile $u = \\ln(x+1)$ și $v' = 1$. Derivăm pe $u$ și integrăm pe $v'$:\n$$\\begin{aligned} u' &= \\frac{1}{x+1} \\\\ v &= x \\end{aligned}$$\nÎnlocuim în formulă și obținem:\n$$\\begin{aligned} &\\int \\ln(x+1)\\,dx \\\\ &= x\\ln(x+1) - \\int \\frac{x}{x+1}\\,dx \\end{aligned}$$" },
      { descriere: "$\\int \\frac{x}{x+1}\\,dx = x - \\ln(x+1) + C$ (1 p. pentru $\\frac{x}{x+1} = 1 - \\frac{1}{x+1}$; câte 1 p. pentru primitivele lui $1$ și $\\frac{1}{x+1}$)", puncte_maxime: 3, explicatie: "Rescriem fracția din integrand adăugând și scăzând 1 la numărător:\n$$\\frac{x}{x+1} = \\frac{(x+1)-1}{x+1} = 1 - \\frac{1}{x+1}$$\nIntegrăm termen cu termen, deoarece $x + 1 > 0$:\n$$\\int \\frac{x}{x+1}\\,dx = x - \\ln(x+1)$$\nSubstituim rezultatul în integrala lui $\\ln(x+1)$:\n$$\\begin{aligned} &\\int \\ln(x+1)\\,dx \\\\ &= x\\ln(x+1) - (x - \\ln(x+1)) \\\\ &= x\\ln(x+1) - x + \\ln(x+1) \\end{aligned}$$\nScădem primitiva termenului $x/2$ și adăugăm constanta $C$ pentru a exprima $F(x)$:\n$$\\begin{aligned} &F(x) \\\\ &= x\\ln(x+1) - x + \\ln(x+1) - \\tfrac{x^2}{4} + C \\end{aligned}$$" },
      { descriere: "Determinarea valorii lui $C$ și scrierea răspunsului corect", puncte_maxime: 1, explicatie: "Punem condiția ca graficul să treacă prin punctul $A(0; 1)$, adică $F(0) = 1$.\nDeoarece $\\ln 1 = 0$, înlocuim $x = 0$ în expresia lui $F(x)$:\n$$\\begin{aligned} F(0) &= 0 \\cdot \\ln 1 - 0 + \\ln 1 - \\frac{0^2}{4} + C \\\\ &= 0 - 0 + 0 - 0 + C \\\\ &= C \\end{aligned}$$\nEgalăm cu 1, deci constanta este 1. Obținem răspunsul final:\n$$\\begin{aligned} &F(x) \\\\ &= x\\ln(x+1) - x + \\ln(x+1) - \\frac{x^2}{4} + 1 \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-013', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Aria figurii sub graficul funcției (2x−5)e^(2x)',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = (2x-5)e^{2x}$.\n\nDeterminați aria figurii mărginite de graficul funcției $f$, de axa $Ox$ și de dreptele $x = 0$, $x = 1$.',
    solution: '**Pasul 1.** Scrierea ariei ca integrală.\nPe $[0; 1]$ avem $2x - 5 < 0$ și $e^{2x} > 0$, deci $f(x) < 0$: graficul se află sub axa $Ox$. Aria este opusul integralei lui $f$.\n$$\\mathcal{A} = -\\int_{0}^{1} (2x-5)e^{2x}\\,dx = \\int_{0}^{1} (5-2x)e^{2x}\\,dx$$\n\n**Pasul 2.** Determinarea unei primitive a funcției $(5-2x)e^{2x}$, prin părți.\nLuăm $a = 5 - 2x$ și $b\' = e^{2x}$, deci $a\' = -2$ și $b = \\frac{e^{2x}}{2}$:\n$$\\int (5-2x)e^{2x}\\,dx = \\frac{(5-2x)e^{2x}}{2} - \\int (-2)\\cdot\\frac{e^{2x}}{2}\\,dx = \\frac{(5-2x)e^{2x}}{2} + \\int e^{2x}\\,dx$$\nCu $\\int e^{2x}\\,dx = \\frac{e^{2x}}{2}$ obținem:\n$$G(x) = \\frac{(5-2x)e^{2x}}{2} + \\frac{e^{2x}}{2} = \\frac{(6-2x)e^{2x}}{2} = (3-x)e^{2x}$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\n$G(1) = 2e^2$ și $G(0) = 3$.\n$$\\mathcal{A} = G(1) - G(0) = 2e^2 - 3$$\n\n$$\\boxed{2e^2 - 3}$$',
    barem: [
      { descriere: "$\\mathcal{A} = \\int_{0}^{1} (5-2x)e^{2x}\\,dx$", puncte_maxime: 2, explicatie: "Studiem semnul funcției $f(x)$ pe $[0, 1]$. Deoarece $2x-5 < 0$ și $e^{2x} > 0$, avem $f(x) < 0$. Aria figurii este dată de integrala din opusa funcției:\n$$\\begin{aligned} &\\mathcal{A} \\\\ &= -\\int_{0}^{1} (2x-5)e^{2x}\\,dx \\\\ &= \\int_{0}^{1} (5-2x)e^{2x}\\,dx \\end{aligned}$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 4, explicatie: "Aplicăm formula integrării prin părți:\n$$\\int u v' \\,dx = u v - \\int u' v \\,dx$$\nAlegem $u = 5-2x$ și $v' = e^{2x}$, de unde:\n$$\\begin{aligned} u' &= -2 \\\\ v &= \\tfrac{e^{2x}}{2} \\end{aligned}$$\nCalculăm primitiva $G(x)$:\n$$\\begin{aligned} G(x) &= \\frac{(5-2x)e^{2x}}{2} - \\int (-2)\\cdot\\frac{e^{2x}}{2}\\,dx \\\\ &= \\frac{(5-2x)e^{2x}}{2} + \\frac{e^{2x}}{2} \\\\ &= \\frac{(6-2x)e^{2x}}{2} \\\\ &= (3-x)e^{2x} \\end{aligned}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea răspunsului corect: $\\boxed{2e^2 - 3}$", puncte_maxime: 2, explicatie: "Aplicăm formula Newton-Leibniz pe $[0, 1]$ pentru $G(x) = (3-x)e^{2x}$. Calculăm valoarea la limita superioară $x = 1$:\n$$\\begin{aligned} G(1) &= (3-1)e^{2\\cdot 1} \\\\ &= 2e^2 \\end{aligned}$$\nCalculăm valoarea la limita inferioară $x = 0$, unde $e^0 = 1$:\n$$\\begin{aligned} G(0) &= (3-0)e^{2\\cdot 0} \\\\ &= 3\\cdot e^0 \\\\ &= 3 \\end{aligned}$$\nObținem aria:\n$$\\begin{aligned} &\\mathcal{A} \\\\ &= G(1) - G(0) \\\\ &= 2e^2 - 3 \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-014', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'usor', source: 'BAC Moldova',
    title: 'Primitiva funcției sin 2x − x, prin origine',
    statement: 'Fie funcția $f\\colon \\left[-\\frac{\\pi}{2}; \\frac{\\pi}{4}\\right] \\to \\mathbb{R}$, $f(x) = \\sin(2x) - x$.\n\nDeterminați primitiva $F$ a funcției $f$, graficul căreia trece prin originea sistemului de coordonate.',
    solution: '**Pasul 1.** Scrierea primitivelor lui $f$.\nCum $(\\cos 2x)\' = -2\\sin 2x$, primitiva lui $\\sin 2x$ este $-\\frac{1}{2}\\cos 2x$. Primitiva lui $x$ este $\\frac{x^2}{2}$.\n$$F(x) = -\\frac{1}{2}\\cos(2x) - \\frac{x^2}{2} + C$$\n\n**Pasul 2.** Condiția ca graficul să treacă prin origine.\nCerem $F(0) = 0$:\n$$F(0) = -\\frac{1}{2}\\cos 0 - 0 + C = -\\frac{1}{2} + C = 0$$\n\n**Pasul 3.** Valoarea constantei.\nDin $-\\frac{1}{2} + C = 0$ obținem $C = \\frac{1}{2}$.\n\n**Pasul 4.** Scrierea primitivei.\n$$\\boxed{-\\frac{1}{2}\\cos(2x) - \\frac{x^2}{2} + \\frac{1}{2}}$$',
    barem: [
      { descriere: "$F(x) = -\\frac{1}{2}\\cos(2x) - \\frac{x^2}{2} + C$ (2 p. pentru $-\\frac{1}{2}\\cos(2x)$; câte 1 p. pentru $\\frac{x^2}{2}$ și $C$)", puncte_maxime: 4, explicatie: "Utilizăm formulele de integrare pentru funcția compusă și funcția putere:\n$$\\int \\sin(ax)\\,dx = -\\frac{1}{a}\\cos(ax)$$\n$$\\int x\\,dx = \\frac{x^2}{2}$$\nScădem rezultatele și adăugăm constanta $C$:\n$$F(x) = -\\frac{1}{2}\\cos(2x) - \\frac{x^2}{2} + C$$" },
      { descriere: "Obținerea $-\\frac{1}{2} + C = 0$", puncte_maxime: 2, explicatie: "Graficul trece prin origine, adică prin punctul $(0,0)$, deci impunem $F(0) = 0$.\nDeoarece $\\cos 0 = 1$, calculăm valoarea expresiei:\n$$\\begin{aligned} F(0) &= -\\frac{1}{2}\\cos(2\\cdot 0) - \\frac{0^2}{2} + C \\\\ &= -\\frac{1}{2}\\cos 0 - 0 + C \\\\ &= -\\frac{1}{2}\\cdot 1 + C \\\\ &= -\\frac{1}{2} + C \\end{aligned}$$\nEgalăm rezultatul cu $0$:\n$$-\\frac{1}{2} + C = 0$$" },
      { descriere: "Obținerea $C = \\frac{1}{2}$", puncte_maxime: 1, explicatie: "Rezolvăm ecuația de gradul întâi obținută pentru a determina $C$:\n$$-\\frac{1}{2} + C = 0$$\nTrecem fracția negativă în membrul drept cu semn schimbat:\n$$C = \\frac{1}{2}$$" },
      { descriere: "Scrierea răspunsului corect: $\\boxed{-\\frac{1}{2}\\cos(2x) - \\frac{x^2}{2} + \\frac{1}{2}}$", puncte_maxime: 1, explicatie: "Înlocuim constanta $C$ determinată în expresia primitivei $F(x)$:\n$$F(x) = -\\frac{1}{2}\\cos(2x) - \\frac{x^2}{2} + \\frac{1}{2}$$" }
    ]
  },
  {
    id: 'an-int-015', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Integrala modulului unei funcții raționale',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\setminus \\{-2\\} \\to \\mathbb{R}$, $f(x) = \\frac{x^2-1}{x+2}$.\n\nCalculați:\n$$\\int_{0}^{2} |f(x)|\\,dx$$',
    solution: '**Pasul 1.** Descompunerea integralei după semnul funcției.\nPe $[0; 2]$ avem $x + 2 > 0$, iar $x^2 - 1 = (x-1)(x+1)$ se anulează în $x = 1$. Deci $f(x) \\le 0$ pe $[0; 1]$ și $f(x) \\ge 0$ pe $[1; 2]$.\n$$\\int_{0}^{2} |f(x)|\\,dx = -\\int_{0}^{1} f(x)\\,dx + \\int_{1}^{2} f(x)\\,dx$$\n\n**Pasul 2.** Scrierea funcției prin împărțire.\nScriem $x^2 - 1 = (x+2)(x-2) + 3$, deci\n$$f(x) = x - 2 + \\frac{3}{x+2}$$\n\n**Pasul 3.** Determinarea unei primitive.\nFolosim formulele $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ și $\\int \\frac{1}{x+a}\\,dx = \\ln|x+a| + C$. Primitiva lui $x - 2$ este $\\frac{x^2}{2} - 2x$, iar primitiva lui $\\frac{3}{x+2}$ este $3\\ln(x+2)$, deoarece $x + 2 > 0$.\n$$F(x) = \\frac{x^2}{2} - 2x + 3\\ln(x+2)$$\n\n**Pasul 4.** Aplicarea formulei Newton-Leibniz.\n$F(0) = 3\\ln 2$, $F(1) = \\frac{1}{2} - 2 + 3\\ln 3 = -\\frac{3}{2} + 3\\ln 3$ și $F(2) = 2 - 4 + 3\\ln 4 = -2 + 3\\ln 4$.\n$$\\int_{0}^{1} f(x)\\,dx = F(1) - F(0) = -\\frac{3}{2} + 3\\ln 3 - 3\\ln 2$$\n$$\\int_{1}^{2} f(x)\\,dx = F(2) - F(1) = -\\frac{1}{2} + 3\\ln 4 - 3\\ln 3$$\n$$-\\int_{0}^{1} f(x)\\,dx + \\int_{1}^{2} f(x)\\,dx = \\frac{3}{2} - \\frac{1}{2} + 3\\ln 2 + 3\\ln 4 - 6\\ln 3 = 1 + 3\\ln 2 + 3\\ln 4 - 6\\ln 3$$\nGrupăm logaritmii cu formulele $\\ln a + \\ln b = \\ln(ab)$ și $2\\ln 3 = \\ln 9$: $\\ln 2 + \\ln 4 = \\ln 8$, deci\n$$1 + 3(\\ln 8 - \\ln 9) = 1 + 3\\ln\\frac{8}{9}$$\n\n$$\\boxed{1 + 3\\ln\\frac{8}{9}}$$',
    barem: [
      { descriere: "$\\int_{0}^{2} |f(x)|\\,dx = -\\int_{0}^{1} f(x)\\,dx + \\int_{1}^{2} f(x)\\,dx$", puncte_maxime: 2, explicatie: "Aflăm semnul numărătorului $x^2 - 1$ și al numitorului $x + 2$ pe intervalul $[0; 2]$.\n$$\\begin{aligned} x &\\in [0; 2] \\Rightarrow x + 2 > 0 \\\\ x &\\in [0; 1] \\Rightarrow f(x) \\le 0 \\\\ x &\\in [1; 2] \\Rightarrow f(x) \\ge 0 \\end{aligned}$$\nDescompunem integrala în funcție de semnul funcției:\n$$\\int_{0}^{2} |f(x)|\\,dx = -\\int_{0}^{1} f(x)\\,dx + \\int_{1}^{2} f(x)\\,dx$$" },
      { descriere: "$f(x) = x - 2 + \\frac{3}{x+2}$", puncte_maxime: 1, explicatie: "Efectuăm împărțirea numărătorului $x^2 - 1$ la numitorul $x + 2$.\nScriem numărătorul sub forma $(x+2)(x-2) + 3$ și separăm fracția:\n$$\\begin{aligned} f(x) &= \\frac{(x+2)(x-2) + 3}{x+2} \\\\ &= \\frac{(x+2)(x-2)}{x+2} + \\frac{3}{x+2} \\\\ &= x - 2 + \\frac{3}{x+2} \\end{aligned}$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 3, explicatie: "Integrăm termen cu termen expresia funcției $f(x)$. Folosim integrarea puterilor:\n$$\\int x\\,dx = \\frac{x^2}{2}$$\nPentru termenul fracționar folosim logaritmul natural, unde $x + 2 > 0$:\n$$\\int \\frac{3}{x+2}\\,dx = 3\\ln(x+2)$$\nCombinând primitivele obținute, rezultă o primitivă a funcției:\n$$F(x) = \\frac{x^2}{2} - 2x + 3\\ln(x+2)$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și calcularea valorii integralei, egală cu $\\boxed{1 + 3\\ln\\frac{8}{9}}$", puncte_maxime: 2, explicatie: "Înlocuim capetele de integrare în primitiva $F(x)$:\n$$\\begin{aligned} F(0) &= \\tfrac{0}{2} - 0 + 3\\ln 2 = 3\\ln 2 \\\\ F(1) &= \\tfrac{1}{2} - 2 + 3\\ln 3 = -\\tfrac{3}{2} + 3\\ln 3 \\\\ F(2) &= 2 - 4 + 3\\ln 4 = -2 + 3\\ln 4 \\end{aligned}$$\nAplicăm formula Newton-Leibniz pe subintervalele $[0, 1]$ și $[1, 2]$:\n$$\\begin{aligned} &\\int_{0}^{1} f(x)\\,dx \\\\ &= F(1) - F(0) \\\\ &= -\\tfrac{3}{2} + 3\\ln 3 - 3\\ln 2 \\end{aligned}$$\n$$\\begin{aligned} &\\int_{1}^{2} f(x)\\,dx \\\\ &= F(2) - F(1) \\\\ &= -\\tfrac{1}{2} + 3\\ln 4 - 3\\ln 3 \\end{aligned}$$\nCalculăm suma integralelor pe $[0, 1]$ și $[1, 2]$:\n$$\\begin{aligned} &\\int_{0}^{2} |f(x)|\\,dx \\\\ &= \\tfrac{3}{2} - \\tfrac{1}{2} + 3\\ln 2 + 3\\ln 4 - 6\\ln 3 \\\\ &= 1 + 3(\\ln 8 - \\ln 9) \\\\ &= 1 + 3\\ln\\tfrac{8}{9} \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-016', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Aria dintre graficul x·ln x și dreapta y = x',
    statement: 'Fie funcția $f\\colon (0; +\\infty) \\to \\mathbb{R}$, $f(x) = x\\ln x$.\n\nDeterminați valoarea numerică a ariei figurii mărginite de graficul funcției $f$ și de dreptele $x = 1$, $x = 2$, $y = x$.',
    solution: '**Pasul 1.** Scrierea ariei ca integrală.\nInegalitatea $x\\ln x \\le x$ revine la $\\ln x \\le 1$, adică $x \\le e$. Pe $[1; 2]$ avem $x \\le 2 < e$, deci graficul lui $f$ se află sub dreapta $y = x$.\n$$\\mathcal{A} = \\int_{1}^{2} (x - x\\ln x)\\,dx$$\n\n**Pasul 2.** Determinarea unei primitive a funcției de sub integrală.\nPrimitiva lui $x$ este $\\frac{x^2}{2}$. Pentru $x\\ln x$ integrăm prin părți, cu formula $\\int a\\,b\'\\,dx = a\\,b - \\int a\'\\,b\\,dx$. Luăm $a = \\ln x$ și $b\' = x$, deci $a\' = \\frac{1}{x}$ și $b = \\frac{x^2}{2}$:\n$$\\int x\\ln x\\,dx = \\frac{x^2}{2}\\ln x - \\int \\frac{x^2}{2}\\cdot\\frac{1}{x}\\,dx = \\frac{x^2}{2}\\ln x - \\int \\frac{x}{2}\\,dx$$\nCum $\\int \\frac{x}{2}\\,dx = \\frac{x^2}{4}$, obținem:\n$$\\int x\\ln x\\,dx = \\frac{x^2}{2}\\ln x - \\frac{x^2}{4}$$\nScădem cele două primitive:\n$$G(x) = \\frac{x^2}{2} - \\frac{x^2}{2}\\ln x + \\frac{x^2}{4} = \\frac{3x^2}{4} - \\frac{x^2}{2}\\ln x$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\n$G(2) = 3 - 2\\ln 2$ și $G(1) = \\frac{3}{4} - 0 = \\frac{3}{4}$.\n$$\\mathcal{A} = G(2) - G(1) = 3 - 2\\ln 2 - \\frac{3}{4} = \\frac{9}{4} - 2\\ln 2$$\n\n$$\\boxed{\\frac{9}{4} - 2\\ln 2}$$',
    barem: [
      { descriere: "Obținerea $\\mathcal{A} = \\int_{1}^{2} (x - x\\ln x)\\,dx$", puncte_maxime: 2, explicatie: "Comparăm funcțiile pe intervalul $[1, 2]$. Inegalitatea $x\\ln x \\le x$ revine la $\\ln x \\le 1$, adică $x \\le e$. Cum $2 < e$, graficul se află sub dreaptă, deci aria este:\n$$\\mathcal{A} = \\int_{1}^{2} (x - x\\ln x)\\,dx$$" },
      { descriere: "Determinarea unei primitive a funcției de sub simbolul integralei", puncte_maxime: 4, explicatie: "Integrăm prin părți $x\\ln x$ folosind formula:\n$$\\int a\\,b'\\,dx = a\\,b - \\int a'\\,b\\,dx$$\nIdentificăm componentele:\n$$\\begin{aligned} a &= \\ln x \\\\ b' &= x \\\\ a' &= \\frac{1}{x} \\\\ b &= \\frac{x^2}{2} \\end{aligned}$$\nObținem integrala:\n$$\\begin{aligned} &\\int x\\ln x\\,dx \\\\ &= \\frac{x^2}{2}\\ln x - \\int \\frac{x}{2}\\,dx \\\\ &= \\frac{x^2}{2}\\ln x - \\frac{x^2}{4} \\end{aligned}$$\nScădem această integrală din primitiva lui $x$ și obținem $G(x)$:\n$$\\begin{aligned} G(x) &= \\frac{x^2}{2} - \\frac{x^2}{2}\\ln x + \\frac{x^2}{4} \\\\ &= \\frac{3x^2}{4} - \\frac{x^2}{2}\\ln x \\end{aligned}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{\\frac{9}{4} - 2\\ln 2}$", puncte_maxime: 2, explicatie: "Calculăm valoarea în capătul superior $x = 2$:\n$$\\begin{aligned} G(2) &= \\frac{3 \\cdot 2^2}{4} - \\frac{2^2}{2}\\ln 2 \\\\ &= 3 - 2\\ln 2 \\end{aligned}$$\nPentru $x = 1$, având $\\ln 1 = 0$, calculăm valoarea:\n$$\\begin{aligned} G(1) &= \\frac{3 \\cdot 1^2}{4} - \\frac{1^2}{2} \\cdot 0 \\\\ &= \\frac{3}{4} \\end{aligned}$$\nScădem cele două valori conform formulei Newton-Leibniz:\n$$\\begin{aligned} &\\mathcal{A} = G(2) - G(1) \\\\ &= 3 - 2\\ln 2 - \\frac{3}{4} \\\\ &= \\frac{9}{4} - 2\\ln 2 \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-017', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Primitiva unei funcții raționale, cu condiție',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R}$, $f(x) = \\frac{2x+1}{2x-2}$.\n\nDeterminați primitiva $F$ a funcției $f$, pentru care $x = \\frac{3}{2}$ este zerou.',
    solution: '**Pasul 1.** Scrierea funcției prin separarea părții întregi.\nScriem numărătorul $2x + 1 = (2x - 2) + 3$, deci\n$$f(x) = \\frac{(2x-2) + 3}{2x-2} = 1 + \\frac{3}{2x-2}$$\n\n**Pasul 2.** Determinarea unei primitive.\nPrimitiva lui $1$ este $x$. Pentru $\\frac{3}{2x-2}$ folosim $(\\ln|2x-2|)\' = \\frac{2}{2x-2}$, deci $\\frac{3}{2x-2} = \\frac{3}{2}\\cdot\\frac{2}{2x-2}$ are primitiva $\\frac{3}{2}\\ln|2x-2|$.\n$$F(x) = x + \\frac{3}{2}\\ln|2x-2| + C$$\n\n**Pasul 3.** Condiția $F\\left(\\frac{3}{2}\\right) = 0$.\nPentru $x = \\frac{3}{2}$ avem $2x - 2 = 1$ și $\\ln 1 = 0$:\n$$F\\left(\\tfrac{3}{2}\\right) = \\frac{3}{2} + \\frac{3}{2}\\ln 1 + C = \\frac{3}{2} + C = 0$$\n\n**Pasul 4.** Valoarea constantei.\nDin $\\frac{3}{2} + C = 0$ obținem $C = -\\frac{3}{2}$.\n$$\\boxed{x + \\frac{3}{2}\\ln|2x-2| - \\frac{3}{2}}$$',
    barem: [
      { descriere: "Scrierea $f(x) = 1 + \\frac{3}{2x-2}$", puncte_maxime: 2, explicatie: "Scriem numărătorul ca $2x - 2 + 3$ și separăm fracția:\n$$\\begin{aligned} f(x) &= \\frac{(2x-2) + 3}{2x-2} \\\\ &= \\frac{2x-2}{2x-2} + \\frac{3}{2x-2} \\\\ &= 1 + \\frac{3}{2x-2} \\end{aligned}$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 3, explicatie: "Integrăm mai întâi termenul constant:\n$$\\int 1\\,dx = x$$\nPentru al doilea termen scoatem factorul la numărător:\n$$\\begin{aligned} &\\int \\frac{3}{2x-2}\\,dx \\\\ &= \\frac{3}{2} \\int \\frac{2}{2x-2}\\,dx \\\\ &= \\frac{3}{2}\\ln|2x-2| \\end{aligned}$$\nÎnsumăm cele două rezultate și adăugăm constanta $C$:\n$$F(x) = x + \\frac{3}{2}\\ln|2x-2| + C$$" },
      { descriere: "$F\\left(\\frac{3}{2}\\right) = 0$", puncte_maxime: 2, explicatie: "Punctul $x = 3/2$ fiind zerou, avem egalitatea $F(3/2) = 0$. Calculăm modulul din logaritm:\n$$2 \\cdot \\frac{3}{2} - 2 = 3 - 2 = 1$$\nȘtiind că $\\ln 1 = 0$, înlocuim $x = 3/2$ în expresia primitivei:\n$$\\begin{aligned} &F\\left(\\frac{3}{2}\\right) \\\\ &= \\frac{3}{2} + \\frac{3}{2}\\ln 1 + C \\\\ &= \\frac{3}{2} + C \\end{aligned}$$\nEgalăm rezultatul obținut cu $0$:\n$$\\frac{3}{2} + C = 0$$" },
      { descriere: "Determinarea valorii lui $C$ și scrierea răspunsului corect: $\\boxed{x + \\frac{3}{2}\\ln|2x-2| - \\frac{3}{2}}$", puncte_maxime: 1, explicatie: "Aflăm constanta $C$ scăzând termenul din ecuația precedentă:\n$$C = -\\frac{3}{2}$$\nÎnlocuim valoarea constantei $C$ în expresia primitivei $F(x)$:\n$$F(x) = x + \\frac{3}{2}\\ln|2x-2| - \\frac{3}{2}$$" }
    ]
  },
  {
    id: 'an-int-018', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Integrală cu radical, prin substituție',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = \\sqrt{3x^2+1}$.\n\nCalculați:\n$$\\int_{0}^{1} x\\bigl(2 - f(x)\\bigr)\\,dx$$',
    solution: '**Pasul 1.** Determinarea unei primitive a funcției de sub integrală.\nDesfacem parantezele:\n$$x\\bigl(2 - f(x)\\bigr) = 2x - x\\sqrt{3x^2+1}$$\nPrimitiva lui $2x$ este $x^2$.\nPentru $x\\sqrt{3x^2+1}$ notăm $u = 3x^2 + 1$, deci $du = 6x\\,dx$ și $x\\,dx = \\frac{du}{6}$. Folosim formula $\\int u^n\\,du = \\frac{u^{n+1}}{n+1}$ cu $n = \\frac{1}{2}$: exponentul devine $\\frac{3}{2}$, iar împărțirea la $\\frac{3}{2}$ dă $\\int u^{\\frac{1}{2}}\\,du = \\frac{2}{3}u^{\\frac{3}{2}}$. Coeficientul final este $\\frac{1}{6}\\cdot\\frac{2}{3} = \\frac{1}{9}$:\n$$\\int x\\sqrt{3x^2+1}\\,dx = \\frac{1}{6}\\int u^{\\frac{1}{2}}\\,du = \\frac{(3x^2+1)^{\\frac{3}{2}}}{9}$$\nPrimitiva funcției de sub integrală este diferența lor:\n$$F(x) = x^2 - \\frac{(3x^2+1)^{\\frac{3}{2}}}{9}$$\n\n**Pasul 2.** Aplicarea formulei Newton-Leibniz.\n$F(1) = 1 - \\frac{4^{\\frac{3}{2}}}{9} = 1 - \\frac{8}{9} = \\frac{1}{9}$ și $F(0) = 0 - \\frac{1}{9} = -\\frac{1}{9}$.\n$$\\int_{0}^{1} x\\bigl(2 - f(x)\\bigr)\\,dx = F(1) - F(0) = \\frac{1}{9} + \\frac{1}{9} = \\frac{2}{9}$$\n\n$$\\boxed{\\frac{2}{9}}$$',
    barem: [
      { descriere: "Determinarea unei primitive a funcției de sub simbolul integralei (4 p. pentru $xf(x)$; 2 p. pentru $2x$)", puncte_maxime: 6, explicatie: "Desfacem paranteza din integrand:\n$$x\\bigl(2 - f(x)\\bigr) = 2x - x\\sqrt{3x^2+1}$$\nPrimitiva termenului $2x$ este $x^2$. Pentru al doilea termen notăm $u = 3x^2+1$, de unde $du = 6x\\,dx$:\n$$\\begin{aligned} &\\int x\\sqrt{3x^2+1}\\,dx \\\\ &= \\frac{1}{6} \\int u^{\\frac{1}{2}}\\,du \\\\ &= \\frac{1}{6} \\cdot \\frac{u^{\\frac{3}{2}}}{\\frac{3}{2}} \\\\ &= \\frac{(3x^2+1)^{\\frac{3}{2}}}{9} \\end{aligned}$$\nScădem cele două primitive și obținem primitiva $F(x)$:\n$$F(x) = x^2 - \\frac{(3x^2+1)^{\\frac{3}{2}}}{9}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{\\frac{2}{9}}$", puncte_maxime: 2, explicatie: "Calculăm valoarea primitivei $F(x)$ în capătul superior $x = 1$:\n$$\\begin{aligned} F(1) &= 1^2 - \\frac{(3 \\cdot 1 + 1)^{\\frac{3}{2}}}{9} \\\\ &= 1 - \\frac{8}{9} \\\\ &= \\frac{1}{9} \\end{aligned}$$\nCalculăm valoarea primitivei în capătul inferior $x = 0$:\n$$\\begin{aligned} F(0) &= 0^2 - \\frac{(3 \\cdot 0 + 1)^{\\frac{3}{2}}}{9} \\\\ &= 0 - \\frac{1}{9} \\\\ &= -\\frac{1}{9} \\end{aligned}$$\nAplicăm formula Newton-Leibniz $F(1) - F(0)$:\n$$\\begin{aligned} &\\int_{0}^{1} x\\bigl(2 - f(x)\\bigr)\\,dx \\\\ &= \\frac{1}{9} - \\left(-\\frac{1}{9}\\right) \\\\ &= \\frac{1}{9} + \\frac{1}{9} \\\\ &= \\frac{2}{9} \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-019', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Aria dintre axă și graficul funcției x·eˣ − 2x',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = xe^x - 2x$.\n\nDeterminați valoarea numerică a ariei figurii mărginite de axa absciselor și de graficul funcției $f$.',
    solution: '**Pasul 1.** Scrierea ariei ca integrală.\nScriem $f(x) = x(e^x - 2)$. Se anulează pentru $x = 0$ sau $e^x = 2$, adică $x = \\ln 2$. Pe $(0; \\ln 2)$ avem $x > 0$ și $e^x - 2 < 0$, deci $f(x) < 0$: figura se află sub axa absciselor și aria este opusul integralei lui $f$.\n$$\\mathcal{A} = -\\int_{0}^{\\ln 2} f(x)\\,dx = \\int_{0}^{\\ln 2} (2x - xe^x)\\,dx$$\n\n**Pasul 2.** Determinarea unei primitive a funcției de sub integrală.\nPrimitiva lui $2x$ este $x^2$. Pentru $xe^x$ integrăm prin părți, cu $a = x$ și $b\' = e^x$, deci $a\' = 1$ și $b = e^x$:\n$$\\int xe^x\\,dx = xe^x - \\int e^x\\,dx = xe^x - e^x = (x-1)e^x$$\nScădem cele două primitive:\n$$G(x) = x^2 - (x-1)e^x$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\nFolosim $e^{\\ln 2} = 2$ și $e^0 = 1$: $G(\\ln 2) = \\ln^2 2 - (\\ln 2 - 1)\\cdot 2 = \\ln^2 2 - 2\\ln 2 + 2$ și $G(0) = 0 - (0-1)\\cdot 1 = 1$.\n$$\\mathcal{A} = G(\\ln 2) - G(0) = \\ln^2 2 - 2\\ln 2 + 2 - 1 = \\ln^2 2 - 2\\ln 2 + 1$$\n\n$$\\boxed{\\ln^2 2 - 2\\ln 2 + 1}$$',
    barem: [
      { descriere: "Obținerea $\\mathcal{A} = \\int_{0}^{\\ln 2} (2x - xe^x)\\,dx$ (câte 1 p. pentru limitele de integrare; 1 p. pentru semnul funcției $f$)", puncte_maxime: 3, explicatie: "Egalăm funcția cu zero pentru a găsi limitele de integrare:\n$$x(e^x - 2) = 0$$\nObținem limitele $x = 0$ și $x = \\ln 2$. Pe intervalul $(0; \\ln 2)$ avem $f(x) < 0$. Deoarece funcția este negativă, aria este opusul integralei:\n$$\\mathcal{A} = -\\int_{0}^{\\ln 2} (xe^x - 2x)\\,dx$$\nIntroducem semnul minus sub integrală:\n$$\\mathcal{A} = \\int_{0}^{\\ln 2} (2x - xe^x)\\,dx$$" },
      { descriere: "Determinarea unei primitive a funcției $f$ (1 p. pentru termenul $2x$; 2 p. pentru termenul $xe^x$)", puncte_maxime: 3, explicatie: "Primitiva termenului $2x$ este $x^2$. Pentru termenul $xe^x$ folosim formula integrării prin părți:\n$$\\int u v'\\,dx = u v - \\int u' v\\,dx$$\nAlegem $u = x$ și $v' = e^x$:\n$$\\begin{aligned} &\\int xe^x\\,dx \\\\ &= x e^x - \\int 1 \\cdot e^x\\,dx \\\\ &= xe^x - e^x \\end{aligned}$$\nScădem cele două primitive și obținem:\n$$G(x) = x^2 - (x-1)e^x$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{\\ln^2 2 - 2\\ln 2 + 1}$", puncte_maxime: 2, explicatie: "Folosim $e^{\\ln 2} = 2$ și $e^0 = 1$ pentru a calcula valorile primitivei în capete:\n$$\\begin{aligned} &G(\\ln 2) \\\\ &= \\ln^2 2 - (\\ln 2 - 1) \\cdot 2 \\\\ &= \\ln^2 2 - 2\\ln 2 + 2 \\end{aligned}$$\n$$G(0) = 0^2 - (0 - 1) \\cdot 1 = 1$$\nAplicăm formula Newton-Leibniz:\n$$\\begin{aligned} &\\mathcal{A} \\\\ &= G(\\ln 2) - G(0) \\\\ &= (\\ln^2 2 - 2\\ln 2 + 2) - 1 \\\\ &= \\ln^2 2 - 2\\ln 2 + 1 \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-020', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Integrala unei funcții raționale, cu 4/(x+1)',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\setminus \\{-1\\} \\to \\mathbb{R}$, $f(x) = \\frac{x^2+3}{x+1}$.\n\nCalculați:\n$$\\int_{0}^{1} f(x)\\,dx$$',
    solution: '**Pasul 1.** Scrierea funcției prin împărțire.\nScriem $x^2 + 3 = (x+1)(x-1) + 4$, deci\n$$f(x) = \\frac{(x+1)(x-1) + 4}{x+1} = x - 1 + \\frac{4}{x+1}$$\n\n**Pasul 2.** Determinarea unei primitive.\nFolosim formulele $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ și $\\int \\frac{1}{x+a}\\,dx = \\ln|x+a| + C$. Primitiva lui $x$ este $\\frac{x^2}{2}$, a lui $-1$ este $-x$, iar a lui $\\frac{4}{x+1}$ este $4\\ln(x+1)$ (constanta $4$ iese în fața integralei), deoarece $x + 1 > 0$ pe $[0; 1]$.\n$$F(x) = \\frac{x^2}{2} - x + 4\\ln(x+1)$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\n$F(1) = \\frac{1}{2} - 1 + 4\\ln 2 = -\\frac{1}{2} + 4\\ln 2$ și $F(0) = 0 - 0 + 4\\ln 1 = 0$.\n$$\\int_{0}^{1} f(x)\\,dx = F(1) - F(0) = 4\\ln 2 - \\frac{1}{2}$$\n\n$$\\boxed{4\\ln 2 - \\frac{1}{2}}$$',
    barem: [
      { descriere: "Scrierea $f(x) = x - 1 + \\frac{4}{x+1}$", puncte_maxime: 3, explicatie: "Efectuăm împărțirea numărătorului $x^2+3$ la numitorul $x+1$ sau descompunem numărătorul:\n$$x^2 + 3 = (x+1)(x-1) + 4$$\nRescriem fracția descompunând-o în sumă de fracții:\n$$\\begin{aligned} f(x) &= \\frac{(x+1)(x-1)+4}{x+1} \\\\ &= x - 1 + \\frac{4}{x+1} \\end{aligned}$$" },
      { descriere: "Determinarea unei primitive a funcției $f$ (câte 1 p. pentru fiecare termen)", puncte_maxime: 3, explicatie: "Calculăm primitiva fiecărui termen folosind formulele uzuale:\n$$\\int x\\,dx = \\frac{x^2}{2}$$\n$$\\int \\frac{4}{x+1}\\,dx = 4\\ln(x+1)$$\nDeoarece $x + 1 > 0$ pe $[0, 1]$, omitem modulul la logaritm și obținem:\n$$F(x) = \\frac{x^2}{2} - x + 4\\ln(x+1)$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{4\\ln 2 - \\frac{1}{2}}$", puncte_maxime: 2, explicatie: "Aplicăm formula Newton-Leibniz. Calculăm valoarea $F(1)$:\n$$\\begin{aligned} F(1) &= \\frac{1^2}{2} - 1 + 4\\ln(1+1) \\\\ &= \\frac{1}{2} - 1 + 4\\ln 2 \\\\ &= 4\\ln 2 - \\frac{1}{2} \\end{aligned}$$\nCalculăm valoarea $F(0)$, știind că $\\ln 1 = 0$:\n$$\\begin{aligned} F(0) &= \\frac{0^2}{2} - 0 + 4\\ln(0+1) \\\\ &= 4\\ln 1 \\\\ &= 0 \\end{aligned}$$\nScădem cele două valori pentru a obține integrala:\n$$\\begin{aligned} &\\int_{0}^{1} f(x)\\,dx \\\\ &= F(1) - F(0) \\\\ &= 4\\ln 2 - \\frac{1}{2} \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-021', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Arii egale la funcția x·e^(x²)',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = xe^{x^2}$.\n\nDeterminați valoarea reală a lui $m$, pentru care dreapta $x = m$ împarte figura mărginită de dreptele $x = 0$, $x = \\sqrt{\\ln 3}$, de axa absciselor și de graficul funcției $f$ în două părți de arii egale.',
    solution: '**Pasul 1.** Scrierea condiției ariilor egale.\nPe $[0; \\sqrt{\\ln 3}]$ avem $f(x) \\ge 0$, deci ariile sunt integrale ale lui $f$. Dreapta $x = m$ cu $m \\in [0; \\sqrt{\\ln 3}]$ împarte figura în două părți de arii egale când\n$$\\int_{0}^{m} f(x)\\,dx = \\int_{m}^{\\sqrt{\\ln 3}} f(x)\\,dx$$\n\n**Pasul 2.** Determinarea unei primitive a funcției $f$.\nNotăm $u = x^2$, deci $du = 2x\\,dx$ și $x\\,dx = \\frac{du}{2}$:\n$$\\int xe^{x^2}\\,dx = \\frac{1}{2}\\int e^u\\,du = \\frac{e^{x^2}}{2}$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\nFolosim $e^{\\ln 3} = 3$ și $e^0 = 1$:\n$$\\int_{0}^{m} f(x)\\,dx = \\frac{e^{m^2} - 1}{2}, \\qquad \\int_{m}^{\\sqrt{\\ln 3}} f(x)\\,dx = \\frac{3 - e^{m^2}}{2}$$\nEgalitatea ariilor devine $e^{m^2} - 1 = 3 - e^{m^2}$, adică $2e^{m^2} = 4$, deci $e^{m^2} = 2$.\n\n**Pasul 4.** Obținerea valorii lui $m$.\nDin $e^{m^2} = 2$ obținem $m^2 = \\ln 2$. Cum $m \\ge 0$ și $\\ln 2 < \\ln 3$, avem $m = \\sqrt{\\ln 2}$.\n\n$$\\boxed{\\sqrt{\\ln 2}}$$',
    barem: [
      { descriere: "$\\int_{0}^{m} f(x)\\,dx = \\int_{m}^{\\sqrt{\\ln 3}} f(x)\\,dx$", puncte_maxime: 1, explicatie: "Deoarece $f(x) \\ge 0$ pentru orice $x \\ge 0$, aria unei regiuni este integrala definită a funcției $f$.\nEgalăm aria de pe primul interval cu aria de pe al doilea interval:\n$$\\int_{0}^{m} f(x)\\,dx = \\int_{m}^{\\sqrt{\\ln 3}} f(x)\\,dx$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 3, explicatie: "Folosim metoda schimbării de variabilă pentru $u = x^2$. Calculăm diferențiala:\n$$\\begin{aligned} du &= 2x\\,dx \\\\ x\\,dx &= \\tfrac{1}{2}\\,du \\end{aligned}$$\nAplicăm integrala funcției exponențiale și revenim la variabila $x$:\n$$\\begin{aligned} &\\int x e^{x^2}\\,dx \\\\ &= \\tfrac{1}{2} \\int e^u\\,du \\\\ &= \\tfrac{1}{2} e^u \\\\ &= \\tfrac{e^{x^2}}{2} \\end{aligned}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea $e^{m^2} = 2$", puncte_maxime: 2, explicatie: "Calculăm prima integrală folosind $e^0 = 1$:\n$$\\begin{aligned} &\\int_{0}^{m} f(x)\\,dx \\\\ &= \\tfrac{e^{m^2}}{2} - \\tfrac{e^0}{2} \\\\ &= \\tfrac{e^{m^2} - 1}{2} \\end{aligned}$$\nCalculăm a doua integrală folosind $e^{\\ln 3} = 3$:\n$$\\begin{aligned} &\\int_{m}^{\\sqrt{\\ln 3}} f(x)\\,dx \\\\ &= \\tfrac{e^{(\\sqrt{\\ln 3})^2}}{2} - \\tfrac{e^{m^2}}{2} \\\\ &= \\tfrac{3 - e^{m^2}}{2} \\end{aligned}$$\nEgalăm cele două arii și obținem valoarea lui $e^{m^2}$:\n$$\\frac{e^{m^2} - 1}{2} = \\frac{3 - e^{m^2}}{2}$$\n$$\\begin{aligned} 2e^{m^2} &= 4 \\\\ e^{m^2} &= 2 \\end{aligned}$$" },
      { descriere: "Obținerea valorii lui $m$: $\\boxed{\\sqrt{\\ln 2}}$", puncte_maxime: 2, explicatie: "Aplicăm logaritmul natural ecuației $e^{m^2} = 2$:\n$$m^2 = \\ln 2$$\nDeoarece $m \\ge 0$, extragem rădăcina pătrată și obținem soluția:\n$$m = \\sqrt{\\ln 2}$$" }
    ]
  },
  {
    id: 'an-int-022', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Primitiva funcției (ln x)/x², prin părți',
    statement: 'Fie funcția $f\\colon (0; +\\infty) \\to \\mathbb{R}$, $f(x) = \\frac{\\ln x}{x^2}$.\n\nDeterminați primitiva $F$ a funcției $f$, pentru care $x = 1$ este zerou.',
    solution: '**Pasul 1.** Pregătirea integrării prin părți.\nObservăm că $\\left(-\\frac{1}{x}\\right)\' = \\frac{1}{x^2}$, deci\n$$\\int \\frac{\\ln x}{x^2}\\,dx = \\int \\ln x \\cdot \\left(-\\frac{1}{x}\\right)\'\\,dx$$\n\n**Pasul 2.** Aplicarea formulei de integrare prin părți.\nFolosim $\\int a\\,b\'\\,dx = a\\,b - \\int a\'\\,b\\,dx$ cu $a = \\ln x$ și $b = -\\frac{1}{x}$, deci $a\' = \\frac{1}{x}$:\n$$\\int \\ln x \\cdot \\left(-\\frac{1}{x}\\right)\'\\,dx = -\\frac{1}{x}\\ln x + \\int \\frac{1}{x}\\cdot\\frac{1}{x}\\,dx$$\n\n**Pasul 3.** Calculul primitivei.\nScriem $\\frac{1}{x}\\cdot\\frac{1}{x} = x^{-2}$ și folosim $\\int x^{-2}\\,dx = \\frac{x^{-1}}{-1} = -\\frac{1}{x}$:\n$$F(x) = -\\frac{1}{x}\\ln x - \\frac{1}{x} + C$$\n\n**Pasul 4.** Condiția $F(1) = 0$.\nPentru $x = 1$ avem $\\ln 1 = 0$:\n$$F(1) = -\\frac{1}{1}\\cdot 0 - 1 + C = -1 + C = 0$$\n\n**Pasul 5.** Valoarea constantei.\nDin $-1 + C = 0$ obținem $C = 1$.\n\n**Pasul 6.** Scrierea primitivei.\n$$\\boxed{-\\frac{\\ln x}{x} - \\frac{1}{x} + 1}$$',
    barem: [
      { descriere: "$\\int \\frac{\\ln x}{x^2}\\,dx = \\int \\ln x \\left(-\\frac{1}{x}\\right)'\\,dx$", puncte_maxime: 2, explicatie: "Observăm că derivata funcției $-x^{-1}$ este $x^{-2}$. Scriem integrala sub o formă adecvată integrării prin părți:\n$$\\left(-\\frac{1}{x}\\right)' = \\frac{1}{x^2}$$\n$$\\int \\frac{\\ln x}{x^2}\\,dx = \\int \\ln x \\left(-\\frac{1}{x}\\right)'\\,dx$$" },
      { descriere: "$= -\\frac{1}{x}\\ln x + \\int \\frac{1}{x}(\\ln x)'\\,dx$", puncte_maxime: 1, explicatie: "Folosim formula integrării prin părți. Alegem funcțiile $u = \\ln x$ și $v = -x^{-1}$:\n$$\\begin{aligned} u &= \\ln x \\\\ v &= -\\frac{1}{x} \\end{aligned}$$\n$$\\begin{aligned} &\\int \\ln x \\left(-\\frac{1}{x}\\right)'\\,dx \\\\ &= \\ln x \\left(-\\frac{1}{x}\\right) - \\int (\\ln x)' \\left(-\\frac{1}{x}\\right)\\,dx \\\\ &= -\\frac{1}{x}\\ln x + \\int \\frac{1}{x} (\\ln x)'\\,dx \\end{aligned}$$" },
      { descriere: "$= -\\frac{1}{x}\\ln x + \\int \\frac{1}{x^2}\\,dx = -\\frac{1}{x}\\ln x - \\frac{1}{x} + C$", puncte_maxime: 2, explicatie: "Calculăm derivata $(\\ln x)' = x^{-1}$ și integrăm puterea $x^{-2}$:\n$$\\begin{aligned} &\\int \\frac{1}{x} (\\ln x)'\\,dx \\\\ &= \\int x^{-2}\\,dx \\\\ &= \\frac{x^{-1}}{-1} \\\\ &= -\\frac{1}{x} \\end{aligned}$$\nObținem astfel primitiva generală $F(x)$:\n$$F(x) = -\\frac{1}{x}\\ln x - \\frac{1}{x} + C$$" },
      { descriere: "$F(1) = 0$", puncte_maxime: 1, explicatie: "Condiția ca $x = 1$ să fie zerou pentru funcția $F$ înseamnă că valoarea primitivei în punctul $x = 1$ este egală cu $0$:\n$$F(1) = 0$$" },
      { descriere: "Obținerea $C = 1$", puncte_maxime: 1, explicatie: "Înlocuim $x = 1$ în expresia lui $F(x)$ și folosim valoarea $\\ln 1 = 0$:\n$$\\begin{aligned} F(1) &= -\\frac{1}{1}\\ln 1 - \\frac{1}{1} + C \\\\ &= -1 \\cdot 0 - 1 + C \\\\ &= -1 + C \\end{aligned}$$\nEgalăm rezultatul cu $0$ și obținem valoarea constantei $C$:\n$$-1 + C = 0 \\implies C = 1$$" },
      { descriere: "Obținerea răspunsului corect: $\\boxed{-\\frac{\\ln x}{x} - \\frac{1}{x} + 1}$", puncte_maxime: 1, explicatie: "Înlocuim constanta $C = 1$ în expresia primitivei $F(x)$ și scriem răspunsul final:\n$$F(x) = -\\frac{\\ln x}{x} - \\frac{1}{x} + 1$$" }
    ]
  },
  {
    id: 'an-int-023', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Aria cu schimbare de semn la cos 2x − sin 2x',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = \\cos(2x) - \\sin(2x)$.\n\nCalculați valoarea numerică a ariei figurii mărginite de axele de coordonate, de dreapta $x = \\frac{\\pi}{4}$ și de graficul funcției $f$.',
    solution: '**Pasul 1.** Determinarea zeroului funcției pe $\\left[0; \\frac{\\pi}{4}\\right]$.\n$f(x) = 0$ revine la $\\cos 2x = \\sin 2x$, adică $\\operatorname{tg} 2x = 1$. Pentru $x \\in \\left[0; \\frac{\\pi}{4}\\right]$ avem $2x \\in \\left[0; \\frac{\\pi}{2}\\right]$, deci $2x = \\frac{\\pi}{4}$ și $x = \\frac{\\pi}{8}$.\n\n**Pasul 2.** Scrierea ariei ca integrală.\nAvem $f(0) = 1 > 0$ și $f\\left(\\frac{\\pi}{4}\\right) = -1 < 0$, deci $f \\ge 0$ pe $\\left[0; \\frac{\\pi}{8}\\right]$ și $f \\le 0$ pe $\\left[\\frac{\\pi}{8}; \\frac{\\pi}{4}\\right]$.\n$$\\mathcal{A} = \\int_{0}^{\\frac{\\pi}{8}} f(x)\\,dx - \\int_{\\frac{\\pi}{8}}^{\\frac{\\pi}{4}} f(x)\\,dx$$\n\n**Pasul 3.** Determinarea unei primitive.\nPrimitiva lui $\\cos 2x$ este $\\frac{1}{2}\\sin 2x$, iar primitiva lui $-\\sin 2x$ este $\\frac{1}{2}\\cos 2x$.\n$$F(x) = \\frac{1}{2}\\sin 2x + \\frac{1}{2}\\cos 2x$$\n\n**Pasul 4.** Aplicarea formulei Newton-Leibniz.\n$F(0) = 0 + \\frac{1}{2} = \\frac{1}{2}$, $F\\left(\\frac{\\pi}{8}\\right) = \\frac{1}{2}\\cdot\\frac{\\sqrt{2}}{2} + \\frac{1}{2}\\cdot\\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{2}}{2}$ și $F\\left(\\frac{\\pi}{4}\\right) = \\frac{1}{2} + 0 = \\frac{1}{2}$.\n$$\\mathcal{A} = \\left(F\\left(\\tfrac{\\pi}{8}\\right) - F(0)\\right) - \\left(F\\left(\\tfrac{\\pi}{4}\\right) - F\\left(\\tfrac{\\pi}{8}\\right)\\right) = \\left(\\frac{\\sqrt{2}}{2} - \\frac{1}{2}\\right) - \\left(\\frac{1}{2} - \\frac{\\sqrt{2}}{2}\\right) = \\sqrt{2} - 1$$\n\n$$\\boxed{\\sqrt{2} - 1}$$',
    barem: [
      { descriere: "Determinarea zeroului funcției $f$ pe intervalul $\\left[0; \\frac{\\pi}{4}\\right]$", puncte_maxime: 1, explicatie: "Egalăm funcția cu zero pe intervalul dat:\n$$\\cos(2x) - \\sin(2x) = 0$$\nReducem ecuația la tangentă:\n$$\\operatorname{tg}(2x) = 1$$\nUnghiul cu tangenta egală cu 1 este $\\pi/4$, de unde găsim valoarea lui $x$:\n$$\\begin{aligned} 2x &= \\frac{\\pi}{4} \\\\ x &= \\frac{\\pi}{8} \\end{aligned}$$" },
      { descriere: "$\\mathcal{A}_{fig} = \\int_{0}^{\\frac{\\pi}{8}} f(x)\\,dx - \\int_{\\frac{\\pi}{8}}^{\\frac{\\pi}{4}} f(x)\\,dx$", puncte_maxime: 2, explicatie: "Zeroul $x = \\pi/8$ împarte intervalul $[0, \\pi/4]$ în două subintervale. Calculăm valorile funcției $f(x)$ la capete:\n$$f(0) = 1 > 0$$\n$$f\\left(\\frac{\\pi}{4}\\right) = -1 < 0$$\nAvem $f \\ge 0$ pe primul interval și $f \\le 0$ pe al doilea, deci aria este:\n$$\\mathcal{A} = \\int_{0}^{\\frac{\\pi}{8}} f(x)\\,dx - \\int_{\\frac{\\pi}{8}}^{\\frac{\\pi}{4}} f(x)\\,dx$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 2, explicatie: "Aplicăm formulele de integrare pentru funcțiile trigonometrice:\n$$\\int \\cos(ax)\\,dx = \\frac{1}{a}\\sin(ax)$$\n$$\\int \\sin(ax)\\,dx = -\\frac{1}{a}\\cos(ax)$$\nIntegrăm fiecare termen al funcției $f(x)$ și obținem primitiva $F(x)$:\n$$\\begin{aligned} F(x) &= \\frac{1}{2}\\sin(2x) - \\left(-\\frac{1}{2}\\cos(2x)\\right) \\\\ &= \\frac{1}{2}\\sin(2x) + \\frac{1}{2}\\cos(2x) \\end{aligned}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea răspunsului corect: $\\boxed{\\sqrt{2} - 1}$", puncte_maxime: 3, explicatie: "Calculăm valorile primitivei $F(x)$ în capetele celor două intervale de integrare:\n$$F(0) = \\frac{1}{2}\\cdot 0 + \\frac{1}{2}\\cdot 1 = \\frac{1}{2}$$\n$$\\begin{aligned} &F\\left(\\frac{\\pi}{8}\\right) \\\\ &= \\frac{1}{2}\\sin\\left(\\frac{\\pi}{4}\\right) + \\frac{1}{2}\\cos\\left(\\frac{\\pi}{4}\\right) \\\\ &= \\frac{1}{2}\\cdot\\frac{\\sqrt{2}}{2} + \\frac{1}{2}\\cdot\\frac{\\sqrt{2}}{2} \\\\ &= \\frac{\\sqrt{2}}{2} \\end{aligned}$$\n$$\\begin{aligned} &F\\left(\\frac{\\pi}{4}\\right) \\\\ &= \\frac{1}{2}\\sin\\left(\\frac{\\pi}{2}\\right) + \\frac{1}{2}\\cos\\left(\\frac{\\pi}{2}\\right) \\\\ &= \\frac{1}{2}\\cdot 1 + \\frac{1}{2}\\cdot 0 \\\\ &= \\frac{1}{2} \\end{aligned}$$\nAplicăm formula Newton-Leibniz pentru a calcula valoarea ariei:\n$$\\begin{aligned} &\\mathcal{A} \\\\ &= \\left(\\frac{\\sqrt{2}}{2} - \\frac{1}{2}\\right) - \\left(\\frac{1}{2} - \\frac{\\sqrt{2}}{2}\\right) \\\\ &= \\frac{\\sqrt{2}}{2} - \\frac{1}{2} - \\frac{1}{2} + \\frac{\\sqrt{2}}{2} \\\\ &= \\sqrt{2} - 1 \\end{aligned}$$" }
    ]
  },
  {
    id: 'an-int-024', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'dificil', source: 'BAC Moldova',
    title: 'Arii egale la funcția x/(x²+4)',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = \\frac{x}{x^2+4}$.\n\nDeterminați valoarea reală a lui $m > 0$, pentru care dreapta $x = m$ împarte figura mărginită de graficul funcției $f$, de axele de coordonate și de dreapta $x = 2\\sqrt{3}$ în două figuri de arii egale.',
    solution: '**Pasul 1.** Scrierea condiției ariilor egale.\nPe $[0; 2\\sqrt{3}]$ avem $f(x) \\ge 0$, deci ariile sunt integrale ale lui $f$. Dreapta $x = m$ împarte figura în două părți de arii egale când\n$$\\int_{0}^{m} f(x)\\,dx = \\int_{m}^{2\\sqrt{3}} f(x)\\,dx$$\n\n**Pasul 2.** Determinarea unei primitive a funcției $f$.\nNotăm $u = x^2 + 4$, deci $du = 2x\\,dx$ și $x\\,dx = \\frac{du}{2}$:\n$$\\int \\frac{x}{x^2+4}\\,dx = \\frac{1}{2}\\int \\frac{du}{u} = \\frac{1}{2}\\ln(x^2+4)$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\nPentru $x = 2\\sqrt{3}$ avem $x^2 + 4 = 12 + 4 = 16$, iar pentru $x = 0$ avem $x^2 + 4 = 4$. Calculăm cele două integrale:\n$$\\int_{0}^{m} f(x)\\,dx = \\frac{1}{2}\\ln(m^2+4) - \\frac{1}{2}\\ln 4 = \\frac{1}{2}\\bigl(\\ln(m^2+4) - \\ln 4\\bigr)$$\n$$\\int_{m}^{2\\sqrt{3}} f(x)\\,dx = \\frac{1}{2}\\ln 16 - \\frac{1}{2}\\ln(m^2+4) = \\frac{1}{2}\\bigl(\\ln 16 - \\ln(m^2+4)\\bigr)$$\nEgalăm cele două integrale; factorul $\\frac{1}{2}$ apare în ambele și se simplifică:\n$$\\ln(m^2+4) - \\ln 4 = \\ln 16 - \\ln(m^2+4)$$\n\n**Pasul 4.** Rezolvarea ecuației.\nDin $2\\ln(m^2+4) = \\ln 4 + \\ln 16 = \\ln 64$ obținem $(m^2+4)^2 = 64$. Cum $m^2 + 4 > 0$, avem $m^2 + 4 = 8$, deci $m^2 = 4$ și, cum $m > 0$, $m = 2$.\n\n$$\\boxed{2}$$',
    barem: [
      { descriere: "$\\mathcal{A} = \\int_{0}^{m} f(x)\\,dx = \\int_{m}^{2\\sqrt{3}} f(x)\\,dx$", puncte_maxime: 2, explicatie: "Pentru $x \\ge 0$ avem $f(x) \\ge 0$, deci aria este dată de integrala definită. Dreapta $x = m$ împarte suprafața de la $x = 0$ la $x = 2\\sqrt{3}$ în două regiuni egale. Egalăm integralele celor două arii:\n$$\\int_{0}^{m} f(x)\\,dx = \\int_{m}^{2\\sqrt{3}} f(x)\\,dx$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 2, explicatie: "Notăm $u = x^2+4$. Calculăm diferențiala $du = 2x\\,dx$. Exprimăm integrala și aplicăm formula primitivelor:\n$$\\begin{aligned} &\\int \\frac{x}{x^2+4}\\,dx \\\\ &= \\frac{1}{2} \\int \\frac{1}{u}\\,du \\\\ &= \\frac{1}{2}\\ln u \\\\ &= \\frac{1}{2}\\ln(x^2+4) \\end{aligned}$$\nDeoarece $x^2+4 > 0$, obținem primitiva funcției $f$:\n$$F(x) = \\frac{1}{2}\\ln(x^2+4)$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea ecuației $\\ln(m^2+4) - \\ln 4 = \\ln 16 - \\ln(m^2+4)$", puncte_maxime: 2, explicatie: "Aplicăm formula Newton-Leibniz folosind primitiva obținută. Calculăm integrala pe primul interval $[0, m]$:\n$$\\begin{aligned} &\\int_{0}^{m} f(x)\\,dx \\\\ &= F(m) - F(0) \\\\ &= \\frac{1}{2}\\ln(m^2+4) - \\frac{1}{2}\\ln(0^2+4) \\\\ &= \\frac{1}{2}\\ln(m^2+4) - \\frac{1}{2}\\ln 4 \\end{aligned}$$\nPe intervalul $[m, 2\\sqrt{3}]$ avem $(2\\sqrt{3})^2 = 12$, deci $12 + 4 = 16$:\n$$\\begin{aligned} &\\int_{m}^{2\\sqrt{3}} f(x)\\,dx \\\\ &= F(2\\sqrt{3}) - F(m) \\\\ &= \\frac{1}{2}\\ln(12+4) - \\frac{1}{2}\\ln(m^2+4) \\\\ &= \\frac{1}{2}\\ln 16 - \\frac{1}{2}\\ln(m^2+4) \\end{aligned}$$\nEgalăm cele două integrale și simplificăm factorul comun:\n$$\\ln(m^2+4) - \\ln 4 = \\ln 16 - \\ln(m^2+4)$$" },
      { descriere: "Rezolvarea ecuației $\\ln(m^2+4) - \\ln 4 = \\ln 16 - \\ln(m^2+4)$ și obținerea valorii lui $m$: $\\boxed{2}$", puncte_maxime: 2, explicatie: "Trecem termenii cu logaritm în stânga și adunăm logaritmii:\n$$\\begin{aligned} &2\\ln(m^2+4) \\\\ &= \\ln 16 + \\ln 4 \\\\ &= \\ln 64 \\end{aligned}$$\nObținem ecuația $(m^2+4)^2 = 64$. Extragem rădăcina pătrată, având $m^2+4 > 0$:\n$$m^2+4 = 8$$\nScădem $4$ din ambii membri:\n$$\\begin{aligned} m^2 &= 8 - 4 \\\\ &= 4 \\end{aligned}$$\nDeoarece din enunț avem $m > 0$, soluția este $m = 2$." }
    ]
  },
  {
    id: 'an-int-025', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Aria dintre graficele ln x + 1/x și 1/x',
    statement: 'Fie funcțiile $f, g\\colon (0; +\\infty) \\to \\mathbb{R}$, $f(x) = \\ln x + \\frac{1}{x}$, $g(x) = \\frac{1}{x}$.\n\nDeterminați valoarea numerică a ariei figurii mărginite de graficele funcțiilor $f$ și $g$ și de dreptele $x = \\frac{1}{e}$ și $x = 1$.',
    solution: '**Pasul 1.** Scrierea ariei ca integrală.\nDiferența funcțiilor este $f(x) - g(x) = \\ln x$. Pe $\\left[\\frac{1}{e}; 1\\right]$ avem $\\ln x \\le 0$, deci $|\\ln x| = -\\ln x$.\n$$\\mathcal{A}_{fig} = \\int_{\\frac{1}{e}}^{1} |f(x) - g(x)|\\,dx = \\int_{\\frac{1}{e}}^{1} |\\ln x|\\,dx = -\\int_{\\frac{1}{e}}^{1} \\ln x\\,dx$$\n\n**Pasul 2.** Determinarea unei primitive a lui $\\ln x$, prin părți.\nLuăm $a = \\ln x$ și $b\' = 1$, deci $a\' = \\frac{1}{x}$ și $b = x$:\n$$\\int \\ln x\\,dx = x\\ln x - \\int x\\cdot\\frac{1}{x}\\,dx = x\\ln x - x$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\nNotăm $G(x) = x\\ln x - x$. Atunci $G(1) = 0 - 1 = -1$ și $G\\left(\\frac{1}{e}\\right) = \\frac{1}{e}\\cdot(-1) - \\frac{1}{e} = -\\frac{2}{e}$.\n$$\\int_{\\frac{1}{e}}^{1} \\ln x\\,dx = G(1) - G\\left(\\tfrac{1}{e}\\right) = -1 + \\frac{2}{e}$$\n\n**Pasul 4.** Valoarea ariei.\nAria este opusul integralei:\n$$\\mathcal{A}_{fig} = -\\left(-1 + \\frac{2}{e}\\right) = 1 - \\frac{2}{e}$$\n\n$$\\boxed{1 - \\frac{2}{e}}$$',
    barem: [
      { descriere: "$\\mathcal{A}_{fig} = \\int_{\\frac{1}{e}}^{1} |f(x) - g(x)|\\,dx = \\int_{\\frac{1}{e}}^{1} |\\ln x|\\,dx$", puncte_maxime: 1, explicatie: "Calculăm diferența funcțiilor $f(x)$ și $g(x)$:\n$$f(x) - g(x) = \\ln x + \\tfrac{1}{x} - \\tfrac{1}{x} = \\ln x$$\nScriem aria ca integrala modulului diferenței obținute:\n$$\\begin{aligned} &\\mathcal{A}_{fig} \\\\ &= \\int_{\\frac{1}{e}}^{1} |f(x) - g(x)|\\,dx \\\\ &= \\int_{\\frac{1}{e}}^{1} |\\ln x|\\,dx \\end{aligned}$$" },
      { descriere: "$= -\\int_{\\frac{1}{e}}^{1} \\ln x\\,dx$", puncte_maxime: 2, explicatie: "Studiem semnul logaritmului pe interval. Pentru $x \\le 1$ avem $\\ln x \\le 0$, deoarece $\\ln 1 = 0$. Așadar, $|\\ln x| = -\\ln x$. Rescriem integrala ariei:\n$$\\int_{\\frac{1}{e}}^{1} |\\ln x|\\,dx = -\\int_{\\frac{1}{e}}^{1} \\ln x\\,dx$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 3, explicatie: "Aplicăm formula integrării prin părți:\n$$\\int u \\cdot v'\\,dx = u \\cdot v - \\int u'\\cdot v\\,dx$$\nAlegem $u = \\ln x$ și $v' = 1$, de unde obținem derivata și primitiva:\n$$\\begin{aligned} u' &= \\tfrac{1}{x} \\\\ v &= x \\end{aligned}$$\nCalculăm integrala nedefinită:\n$$\\begin{aligned} &\\int \\ln x\\,dx \\\\ &= x\\ln x - \\int x \\cdot \\tfrac{1}{x}\\,dx \\\\ &= x\\ln x - \\int 1\\,dx \\\\ &= x\\ln x - x \\end{aligned}$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{1 - \\frac{2}{e}}$", puncte_maxime: 2, explicatie: "Notăm primitiva $G(x) = x\\ln x - x$. Deoarece $\\ln 1 = 0$ și $\\ln(e^{-1}) = -1$, calculăm valorile în capete:\n$$G(1) = 1 \\cdot 0 - 1 = -1$$\n$$G\\left(\\tfrac{1}{e}\\right) = -\\tfrac{1}{e} - \\tfrac{1}{e} = -\\tfrac{2}{e}$$\nAplicăm formula Newton-Leibniz pentru a calcula integrala:\n$$\\begin{aligned} &\\int_{\\frac{1}{e}}^{1} \\ln x\\,dx = G(1) - G\\left(\\tfrac{1}{e}\\right) \\\\ &= -1 - \\left(-\\tfrac{2}{e}\\right) \\\\ &= -1 + \\tfrac{2}{e} \\end{aligned}$$\nAria este opusul integralei determinate:\n$$\\mathcal{A}_{fig} = -\\left(-1 + \\tfrac{2}{e}\\right) = 1 - \\tfrac{2}{e}$$" }
    ]
  },
  {
    id: 'an-int-026', categoryId: 'analiza', subcategoryId: 'integrale',
    puncteTotal: 8,
    difficulty: 'mediu', source: 'BAC Moldova',
    title: 'Integrala unei funcții raționale cu modul în logaritm',
    statement: 'Fie funcția $f\\colon \\mathbb{R} \\setminus \\{3\\} \\to \\mathbb{R}$, $f(x) = \\frac{x^2}{x-3}$.\n\nCalculați:\n$$\\int_{0}^{2} f(x)\\,dx$$',
    solution: '**Pasul 1.** Scrierea funcției prin împărțire.\nScriem $x^2 = (x-3)(x+3) + 9$, deoarece $(x-3)(x+3) = x^2 - 9$. Deci\n$$f(x) = \\frac{(x-3)(x+3) + 9}{x-3} = x + 3 + \\frac{9}{x-3}$$\n\n**Pasul 2.** Determinarea unei primitive.\nFolosim formulele $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ și $\\int \\frac{1}{x+a}\\,dx = \\ln|x+a| + C$. Primitiva lui $x + 3$ este $\\frac{x^2}{2} + 3x$, iar primitiva lui $\\frac{9}{x-3}$ este $9\\ln|x-3|$ (constanta $9$ iese în fața integralei).\nPe $[0; 2]$ avem $x - 3 < 0$, deci $|x-3| = 3 - x$ și\n$$F(x) = \\frac{x^2}{2} + 3x + 9\\ln(3-x)$$\n\n**Pasul 3.** Aplicarea formulei Newton-Leibniz.\n$F(2) = \\frac{4}{2} + 6 + 9\\ln 1 = 2 + 6 + 0 = 8$ și $F(0) = 0 + 0 + 9\\ln 3 = 9\\ln 3$.\n$$\\int_{0}^{2} f(x)\\,dx = F(2) - F(0) = 8 - 9\\ln 3$$\n\n$$\\boxed{8 - 9\\ln 3}$$',
    barem: [
      { descriere: "$f(x) = x + 3 + \\frac{9}{x-3}$", puncte_maxime: 2, explicatie: "Efectuăm împărțirea numărătorului $x^2$ la numitorul $x - 3$. Adăugăm și scădem $9$ la numărător pentru a restrânge formula de calcul prescurtat:\n$$\\begin{aligned}\nx^2 &= x^2 - 9 + 9 \\\\\n&= (x-3)(x+3) + 9\n\\end{aligned}$$\nSeparăm fracția în două componente:\n$$\\begin{aligned}\nf(x) &= \\frac{(x-3)(x+3) + 9}{x-3} \\\\\n&= x + 3 + \\frac{9}{x-3}\n\\end{aligned}$$" },
      { descriere: "Determinarea unei primitive a funcției $f$", puncte_maxime: 4, explicatie: "Integrăm pe rând fiecare termen al funcției descompuse:\n$$\\int x\\,dx = \\frac{x^2}{2}$$\n$$\\int 3\\,dx = 3x$$\n$$\\int \\frac{9}{x-3}\\,dx = 9\\ln|x-3|$$\nPe intervalul $[0, 2]$ avem $x - 3 < 0$, deci $|x-3| = 3 - x$. Obținem primitiva:\n$$F(x) = \\frac{x^2}{2} + 3x + 9\\ln(3-x)$$" },
      { descriere: "Aplicarea formulei Newton-Leibniz și obținerea valorii integralei, egală cu $\\boxed{8 - 9\\ln 3}$", puncte_maxime: 2, explicatie: "Calculăm valoarea primitivei în limita superioară $x = 2$, folosind $\\ln 1 = 0$:\n$$\\begin{aligned}\nF(2) &= \\frac{2^2}{2} + 3\\cdot 2 + 9\\ln(3-2) \\\\\n&= 2 + 6 + 9\\ln 1 \\\\\n&= 8\n\\end{aligned}$$\nCalculăm valoarea primitivei în limita inferioară $x = 0$:\n$$\\begin{aligned}\nF(0) &= \\frac{0^2}{2} + 3\\cdot 0 + 9\\ln(3-0) \\\\\n&= 0 + 0 + 9\\ln 3 \\\\\n&= 9\\ln 3\n\\end{aligned}$$\nAplicăm formula Newton-Leibniz:\n$$\\begin{aligned}\n&\\int_{0}^{2} f(x)\\,dx \\\\\n&= F(2) - F(0) \\\\\n&= 8 - 9\\ln 3\n\\end{aligned}$$" }
    ]
  },

  /* ============================================================
     ANALIZĂ — Șiruri
     ============================================================ */
  {
    id: 'an-sir-001', categoryId: 'analiza', subcategoryId: 'siruri',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC 2022, Varianta 5',
    title: 'Termenul general al unui șir aritmetic',
    statement: 'Determinați formula termenului general al șirului:\n$$2,\\; 5,\\; 8,\\; 11,\\; 14,\\; \\ldots$$',
    solution: 'Rația: $d = 5 - 2 = 3$ (progresie aritmetică)\n$$a_n = a_1 + (n-1)d = 2 + (n-1) \\cdot 3 = 3n - 1$$\n\n$$\\boxed{a_n = 3n - 1}$$'
  },
  {
    id: 'an-sir-002', categoryId: 'analiza', subcategoryId: 'siruri',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC 2023, Varianta 24',
    title: 'Limita unui șir',
    statement: 'Calculați:\n$$\\lim_{n \\to \\infty} \\frac{2n^2 + n - 1}{n^2 + 3n}$$',
    solution: '$$\\lim_{n\\to\\infty} \\frac{2 + \\frac{1}{n} - \\frac{1}{n^2}}{1 + \\frac{3}{n}} = \\frac{2}{1}$$\n\n$$\\boxed{\\lim = 2}$$'
  },

  /* ============================================================
     ANALIZĂ — Progresii
     ============================================================ */
  {
    id: 'an-prog-001', categoryId: 'analiza', subcategoryId: 'progresii',
    puncteTotal: 5,
    difficulty: 'usor', source: 'BAC 2022, Varianta 10',
    title: 'Suma termenilor progresiei aritmetice',
    statement: 'O progresie aritmetică are $a_1 = 4$ și $r = 3$. Calculați $S_{10}$.',
    solution: '$$S_n = \\frac{n}{2}(2a_1 + (n-1)r)$$\n$$S_{10} = \\frac{10}{2}(2\\cdot4 + 9\\cdot3) = 5(8+27) = 5 \\cdot 35$$\n\n$$\\boxed{S_{10} = 175}$$'
  },
  {
    id: 'an-prog-002', categoryId: 'analiza', subcategoryId: 'progresii',
    puncteTotal: 5,
    difficulty: 'mediu', source: 'BAC 2021, Varianta 23',
    title: 'Termenul și suma progresiei geometrice',
    statement: 'O progresie geometrică are $b_1 = 3$ și $q = 2$. Calculați $b_6$ și $S_6$.',
    solution: '$$b_6 = b_1 \\cdot q^5 = 3 \\cdot 32 = 96$$\n\n$$S_6 = b_1\\frac{q^6-1}{q-1} = 3 \\cdot \\frac{64-1}{1} = 3 \\cdot 63$$\n\n$$\\boxed{b_6 = 96, \\quad S_6 = 189}$$'
  },

];

/* ---- Funcții utilitare ---- */
BM.getExerciseCount = function(categoryId, subcategoryId) {
  return BM.EXERCISES.filter(e =>
    e.categoryId === categoryId &&
    (!subcategoryId || e.subcategoryId === subcategoryId)
  ).length;
};
/* ---- Clasa a 9-a: examenul are 12 iteme, fiecare cu altă temă și alt punctaj (50 de puncte în total).
   Nu are capitole, deci banca se împarte pe iteme: categoria ex1 ... ex12. Fiecare item e o categorie "plată":
   are o singură subcategorie ascunsă, cu același id (exercițiile se salvează cu category_id = subcategory_id = exN),
   iar pagina lui se deschide direct pe exerciții. `legend` = culoarea de capitol după temă (algebră, geometrie, funcții).
   Lista BM.CATEGORIES (clasa a 12-a, BAC) nu se atinge: nimic din ea nu vede itemii și invers. ---- */
BM.CATEGORIES_9 = [
  { n: 1,  topic: 'Calcul algebric',               points: 3, legend: 'algebra',   desc: 'Adunări, scăderi, ridicări la putere, fracții și numere negative.' },
  { n: 2,  topic: 'Geometrie simplă',              points: 2, legend: 'geometrie', desc: 'Un exercițiu simplu de geometrie. La examen valorează 2 puncte, uneori 3.' },
  { n: 3,  topic: 'Ecuații de gradul 2',           points: 3, legend: 'algebra',   desc: 'Ecuații de gradul 2.' },
  { n: 4,  topic: 'Rapoarte și procente',          points: 5, legend: 'algebra',   desc: 'Probleme cu rapoarte și procente.' },
  { n: 5,  topic: 'Funcții',                       points: 2, legend: 'analiza',   desc: 'Funcții de gradul 1 sau de gradul 2.' },
  { n: 6,  topic: 'Inecuații de gradul 1',         points: 4, legend: 'algebra',   desc: 'Inecuații de gradul 1.' },
  { n: 7,  topic: 'Calcul cu radicali',            points: 6, legend: 'algebra',   desc: 'Calcul mai complicat: radicali, puteri, raționalizări și amplificări.' },
  { n: 8,  topic: 'Geometrie în plan',             points: 5, legend: 'geometrie', desc: 'Probleme de geometrie în plan.' },
  { n: 9,  topic: 'Sisteme de ecuații',            points: 5, legend: 'algebra',   desc: 'Sisteme de ecuații.' },
  { n: 10, topic: 'Geometrie în spațiu',           points: 5, legend: 'geometrie', desc: 'Probleme de geometrie în spațiu.' },
  { n: 11, topic: 'Rapoarte algebrice',            points: 6, legend: 'algebra',   desc: 'Rapoarte algebrice cu domeniul de valori admisibile și ecuații cu fracții.' },
  { n: 12, topic: 'Funcții cu parametru',          points: 4, legend: 'analiza',   desc: 'Funcții cu parametru, de gradul 1 sau de gradul 2.' }
].map(it => ({
  id: 'ex' + it.n, name: 'Itemul ' + it.n, symbol: String(it.n), color: '#6C47BC',
  gradient: 'linear-gradient(135deg,#6C47BC,#3F236E)',
  description: it.desc,
  grade: '9', flat: true, topic: it.topic, points: it.points, legend: it.legend,
  subcategories: [{ id: 'ex' + it.n, name: 'Itemul ' + it.n, symbol: String(it.n), color: '#6C47BC', description: it.desc }]
}));
/* Clasele 5-8, 10 și 11: capitolele și exercițiile lor vin din js/banca.js (BM.GRADE_CHAPTERS, id-uri care încep cu c<clasa>-). */
BM.gradeOfCategory = id => {
  const s = String(id || ''), m = s.match(/^c(\d{1,2})-/);
  return m ? Number(m[1]) : (/^ex([1-9]|1[0-2])$/.test(s) ? 9 : 12);
};
BM.getCategoryById    = id => BM.categoriesForGrade(BM.gradeOfCategory(id)).find(c => c.id === id);
/* Lista de capitole a unei clase: 9 are itemii examenului, 12 are capitolele BAC, celelalte au capitolele manualului. */
BM.categoriesForGrade = g => String(g) === '9' ? BM.CATEGORIES_9 : ((BM.GRADE_CHAPTERS || {})[g] || BM.CATEGORIES);
/* Clasa pe care o urmărește pagina: elevul și-o alege (bm_grade), profesorul și adminul doar o privesc (bm_grade_view). */
BM.currentGrade = () => {
  try { const v = parseInt(localStorage.getItem('bm_grade_view') || localStorage.getItem('bm_grade') || '', 10); return v >= 5 && v <= 12 ? v : null; }
  catch (e) { return null; }
};
BM.isGrade9Category = id => /^ex([1-9]|1[0-2])$/.test(String(id || ''));
/* the emblem of a chapter (the four violet tiles of the Logo Kit); a chapter without one shows its symbol */
BM.chapterEmblem = (cat, px, cls) => (cat && cat.emblem)
  ? `<img class="chap-emblem${cls ? ' ' + cls : ''}" src="${cat.emblem}" alt="" width="${px || 48}" height="${px || 48}" decoding="async">`
  : ((cat && cat.symbol) || '?');
BM.getSubcategoryById = (catId, subId) => {
  const cat = BM.getCategoryById(catId);
  return cat ? cat.subcategories.find(s => s.id === subId) : null;
};

/* Difficulty -> collectible-card rarity tier, shared by js/category.js
   (exercise-bank cards) and js/training.js (Antrenament flip-cards) so
   both systems agree on what "rar"/"epic"/"legendar" mean. */
BM.RARITY_BY_DIFF = { usor: 'comun', mediu: 'rar', dificil: 'epic', legendar: 'legendar' };
