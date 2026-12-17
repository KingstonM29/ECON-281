/* The redone final-prep path (one clean sequence, checkmarks for progress):
   1 SUMMARY   – each chapter's notes in a few lines + what the test could ask (each points to a formula)
   2 FORMULAS  – "If they ask for ___ and give you ___ → use ___"
   3 MEMORIZE  – method + question → formula flashcards (built from FORMULAS)
   4 SOLVE     – for each question type: how to test the four choices, worked on real A–D options
   Every number in the examples was checked. */
(function () {
  const F = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const s = (x) => `<sub>${x}</sub>`;

  /* ---------------- 2. FORMULAS: what they ask → what to use ---------------- */
  const FORMULAS = [
    // Ch 3
    { id: 'budget', ch: 'ch3', find: 'Budget line: intercepts or slope', given: 'Income I and two prices', f: `P${s('X')}X + P${s('Y')}Y = I · intercepts I ÷ P${s('X')} and I ÷ P${s('Y')} · slope −P${s('X')} ÷ P${s('Y')}`, ex: 'I = $60, P' + s('X') + ' = $4, P' + s('Y') + ' = $3 → 15 X or 20 Y, slope −1.33' },
    { id: 'mrs', ch: 'ch3', find: 'MRS (marginal rate of substitution)', given: 'A utility function or marginal utilities', f: `MRS = MU${s('X')} ÷ MU${s('Y')} · for U = x${'<sup>a</sup>'}y${'<sup>b</sup>'}: MRS = (a ÷ b)(y ÷ x)`, ex: 'U = xy at (2, 8) → MRS = 8 ÷ 2 = 4' },
    { id: 'cd', ch: 'ch3', find: 'Best bundle, Cobb–Douglas', given: 'U = x<sup>a</sup>y<sup>b</sup>, income, prices', f: `x = [a ÷ (a + b)] × I ÷ P${s('X')} · y = [b ÷ (a + b)] × I ÷ P${s('Y')}`, ex: 'U = xy, I = $40, P' + s('X') + ' = $4, P' + s('Y') + ' = $2 → x = 5, y = 10' },
    { id: 'tangency', ch: 'ch3', find: 'Is this bundle the best? Which way to move?', given: 'MRS (or MUs) and prices', f: `Best: MRS = P${s('X')} ÷ P${s('Y')} (same as MU${s('X')}/P${s('X')} = MU${s('Y')}/P${s('Y')}). MRS bigger → buy more X.`, ex: 'MU' + s('X') + '/P' + s('X') + ' = 4, MU' + s('Y') + '/P' + s('Y') + ' = 6 → buy more Y' },
    { id: 'compl', ch: 'ch3', find: 'Best bundle, perfect complements', given: '"Always 1 X with k Y", income, prices', f: `sets = I ÷ (P${s('X')} + k × P${s('Y')})`, ex: '1 X with 2 Y, P = $2 and $4, I = $50 → 5 sets: 5 X, 10 Y' },
    { id: 'subs', ch: 'ch3', find: 'Best bundle, perfect substitutes', given: 'A constant MRS (straight indifference curves)', f: `MRS > P${s('X')}/P${s('Y')} → all X · MRS < P${s('X')}/P${s('Y')} → all Y`, ex: 'MRS = 2, prices $3 and $1, I = $12 → ratio 3 > 2 → all Y: 12 ÷ 1 = 12' },
    // Ch 4
    { id: 'seie', ch: 'ch4', find: 'Substitution and income effects', given: 'U = xy, income, a price change', f: `x${s('A')} = I ÷ (2 × old P${s('X')}) · x${s('B')} = I ÷ (2 × new P${s('X')}) · x${s('D')} = √(U${s('A')} × P${s('Y')} ÷ new P${s('X')}) · SE = x${s('D')} − x${s('A')}, IE = x${s('B')} − x${s('D')}`, ex: 'I = $24, P' + s('Y') + ' = $1, P' + s('X') + ' $4 → $1: A 3, D 6, B 12 → SE +3, IE +6' },
    { id: 'goods', ch: 'ch4', find: 'Normal, inferior or Giffen?', given: 'How quantity reacts to income or price', f: 'Income ↑, Q ↑ → normal · income ↑, Q ↓ → inferior · price ↓, Q ↓ → Giffen (inferior with IE bigger than SE)', ex: 'Income +10%, quantity −5% → inferior' },
    { id: 'mktd', ch: 'ch4', find: 'Market demand', given: 'Two or more individual demand curves', f: 'Q' + s('market') + ' = Q' + s('1') + '(P) + Q' + s('2') + '(P) (add quantities at the same price). Kink at the highest price where someone drops out.', ex: 'Q = 16 − P and Q = 20 − 2P at P = $6 → 10 + 8 = 18' },
    { id: 'cs', ch: 'ch4', find: 'Consumer surplus', given: 'A demand curve and a price', f: 'CS = ½ × Q × (choke price − P) · choke price = price where Q = 0', ex: 'P = 50 − 2Q at $10 → Q = 20, CS = ½ × 20 × 40 = $400' },
    { id: 'elast', ch: 'ch4', find: 'Price elasticity of demand', given: 'A demand curve and a point', f: `E = ${F('%ΔQ', '%ΔP')} = ${F('ΔQ', 'ΔP')} × ${F('P', 'Q')} · |E| > 1 elastic`, ex: 'Q = 70 − P/11 at P = $495, Q = 25 → E = −(1/11)(495/25) = −1.8' },
    // Ch 6
    { id: 'mpl', ch: 'ch6', find: 'MPL or APL', given: 'Output for different numbers of workers', f: 'MPL = Δq ÷ ΔL · APL = q ÷ L · MPL > APL → APL rising', ex: 'q: 21 → 24 when L: 3 → 4 → MPL = 3, APL = 6' },
    { id: 'mrts', ch: 'ch6', find: 'MRTS (slope of the isoquant)', given: 'MPL and MPK, or q = AL<sup>a</sup>K<sup>b</sup>', f: 'MRTS = MPL ÷ MPK · Cobb–Douglas: (a ÷ b)(K ÷ L)', ex: 'q = L<sup>0.75</sup>K<sup>0.25</sup> at L = K = 5 → 3' },
    { id: 'rts', ch: 'ch6', find: 'Returns to scale', given: 'A production function', f: 'Cobb–Douglas: a + b > 1 increasing, = 1 constant, < 1 decreasing (or double every input and compare output)', ex: 'q = L<sup>0.3</sup>K<sup>0.3</sup> → 0.6 < 1 → decreasing' },
    // Ch 7
    { id: 'econpi', ch: 'ch7', find: 'Economic profit', given: 'Revenue, bills paid, owner\'s forgone salary or interest', f: 'Economic profit = (revenue − explicit costs) − implicit costs', ex: 'Accounting profit $90,000, forgone salary $100,000 → −$10,000' },
    { id: 'rent', ch: 'ch7', find: 'Rental price (yearly cost) of capital', given: 'Price of a machine, its life, an interest rate', f: 'Rental price = depreciation + interest rate × value', ex: '$120M machine, 20 years, 5% → $6M + $6M = $12M' },
    { id: 'costs', ch: 'ch7', find: 'TC, AFC, AVC, ATC or MC', given: 'FC and VC (or TC) at different outputs', f: 'TC = FC + VC · AFC = FC ÷ q · AVC = VC ÷ q · ATC = TC ÷ q · MC = ΔTC ÷ Δq', ex: 'FC $50, VC(4) $112, VC(5) $130 → ATC(4) $40.50, MC of unit 5 $18' },
    { id: 'wmpl', ch: 'ch7', find: 'MC or AVC from the wage', given: 'Wage W and MPL or APL', f: 'MC = W ÷ MPL · AVC = W ÷ APL', ex: 'W = $24, MPL = 6 → MC = $4' },
    { id: 'isocost', ch: 'ch7', find: 'Isocost line', given: 'W, R and a budget C', f: 'WL + RK = C · intercepts C ÷ W, C ÷ R · slope −W ÷ R', ex: 'W $25, R $50, C $500 → 20 L or 10 K, slope −0.5' },
    { id: 'costmin', ch: 'ch7', find: 'Cheapest mix of L and K', given: 'MPL, MPK, W, R (or q = LK)', f: 'MRTS = W ÷ R, i.e. MPL ÷ W = MPK ÷ R. Bigger "per dollar" → use more of it.', ex: 'MPL 6, MPK 4, W = R = $10 → 0.6 > 0.4 → more L' },
    // Ch 8
    { id: 'pmc', ch: 'ch8', find: 'Output of a competitive firm', given: 'Market price and MC (or a cost table)', f: 'Produce where P = MC (table: last unit with MC ≤ P)', ex: 'P = $24, MC = 2q → q = 12' },
    { id: 'profit', ch: 'ch8', find: 'Profit or loss', given: 'P, q and ATC (or TC)', f: 'π = TR − TC = (P − ATC) × q', ex: 'P $60, q 10, ATC $35 → $250' },
    { id: 'shut', ch: 'ch8', find: 'Operate or shut down?', given: 'P, AVC (and ATC) at the best q', f: 'Operate if P ≥ AVC (loss < FC) · shut down if P < AVC (loss = FC) · FC = (ATC − AVC) × q', ex: 'P $28, min AVC $25 → operate' },
    { id: 'lr', ch: 'ch8', find: 'Long-run price and number of firms', given: 'Firm costs and market demand', f: 'P = min ATC · Q from demand at that P · n = Q ÷ q*', ex: 'min ATC $20 at q* = 5, Q = 1,000 − 20P → 600 → 120 firms' },
    // Ch 10
    { id: 'inverse', ch: 'ch10', find: 'Inverse demand (P on its own)', given: 'Demand written as Q = A − kP', f: 'P = A/k − (1/k)Q → a = A ÷ k, b = 1 ÷ k', ex: 'Q = 240 − 4P → P = 60 − 0.25Q' },
    { id: 'mr', ch: 'ch10', find: 'Marginal revenue', given: 'Inverse demand P = a − bQ', f: 'MR = a − 2bQ (same intercept, double the slope)', ex: 'P = 12 − Q → MR = 12 − 2Q' },
    { id: 'monoq', ch: 'ch10', find: 'Monopoly output and price', given: 'Demand and MC', f: 'Q from MR = MC; P from DEMAND. Constant MC = c: Q = (a − c) ÷ 2b, P = ½(a + c)', ex: 'P = 200 − 3Q, MC $20 → Q = 30, P = $110' },
    { id: 'monorising', ch: 'ch10', find: 'Monopoly output with rising MC', given: 'Demand and MC = mQ (or TC with Q²)', f: 'a − 2bQ = mQ → Q = a ÷ (2b + m); P from demand', ex: 'P = 40 − Q, MC = 2Q → Q = 10, P = $30' },
    { id: 'lerner', ch: 'ch10', find: 'Market power (Lerner, P/MC)', given: 'P and MC, or elasticity E', f: 'Lerner = (P − MC) ÷ P = −1 ÷ E · P ÷ MC = 1 ÷ (1 + 1/E)', ex: 'P $495, MC $220 → 0.56; E = −2, MC $30 → P = $60' },
    { id: 'dwl', ch: 'ch10', find: 'Deadweight loss', given: 'Monopoly Q, P and MC', f: 'Q' + s('c') + ' where demand = MC · DWL = ½ × (Q' + s('c') + ' − Q' + s('m') + ') × (P' + s('m') + ' − MC)', ex: 'Q' + s('m') + ' 4, P' + s('m') + ' $8, MC $4, Q' + s('c') + ' 6 → $4' },
    { id: 'discrim', ch: 'ch10', find: 'Price discrimination', given: 'Two markets, same MC, no resale', f: 'Monopoly in each: P' + s('i') + ' = ½(a' + s('i') + ' + MC). Less elastic market pays more.', ex: 'P = 180 − Q and 120 − Q, MC $30 → $105 and $75' },
    { id: 'plants', ch: 'ch10', find: 'Split output between two plants', given: 'Each plant\'s MC and the total', f: 'MC' + s('1') + ' = MC' + s('2') + ' and q' + s('1') + ' + q' + s('2') + ' = Q', ex: 'MC' + s('L') + ' = q, MC' + s('H') + ' = 2q, Q = 12 → 8 and 4' },
    { id: 'regulate', ch: 'ch10', find: 'Regulated price', given: 'A monopoly or natural monopoly', f: 'Remove DWL: P' + s('max') + ' = competitive price · natural monopoly: P = LRATC (breaks even)', ex: 'P = 12 − Q, MC = Q → cap at $6' },
    // Ch 12
    { id: 'cartel', ch: 'ch12', find: 'Cartel price, output, profit each', given: 'Market demand, MC, number of firms', f: 'Act like a monopoly: P = ½(a + c), Q = (a − c) ÷ 2b, split equally', ex: 'P = 200 − 3Q, MC $20 → $110, 15 each, $1,350 each' },
    { id: 'react', ch: 'ch12', find: 'Reaction (best-response) curve', given: 'Market demand and a firm\'s MC', f: 'q' + s('1') + ' = (a − MC' + s('1') + ') ÷ 2b − ½q' + s('2'), ex: 'P = 200 − 3Q, MC $20 → q' + s('1') + ' = 30 − ½q' + s('2') },
    { id: 'cournot', ch: 'ch12', find: 'Cournot output, price, profit', given: 'Demand, MC (same for both)', f: 'q = (a − c) ÷ 3b each · P = (a + 2c) ÷ 3 · π = (P − c) × q', ex: 'P = 200 − 3Q, MC $20 → 20 each, P $80, $1,200 each' },
    { id: 'cournot2', ch: 'ch12', find: 'Cournot with different MCs', given: 'Demand, MC' + s('1') + ', MC' + s('2'), f: 'q' + s('1') + ' = (a − 2MC' + s('1') + ' + MC' + s('2') + ') ÷ 3b', ex: 'P = 339 − Q, MC $129 and $147 → 76 and 58' },
    { id: 'nfirms', ch: 'ch12', find: 'Cournot with n firms', given: 'Demand, MC, number of firms n', f: 'P = (a + nc) ÷ (n + 1) · each q = (a − c) ÷ [(n + 1)b]', ex: 'P = 200 − 3Q, MC $20, n = 3 → $65, 15 each' },
    { id: 'stack', ch: 'ch12', find: 'Stackelberg leader and follower', given: 'Demand, MCs, who moves first', f: 'Leader q' + s('1') + ' = (a − 2MC' + s('1') + ' + MC' + s('2') + ') ÷ 2b · follower from its reaction curve', ex: 'P = 339 − Q, MC $129 and $147 → 114 and 39' },
    { id: 'bertrand', ch: 'ch12', find: 'Bertrand prices', given: 'Price competition', f: 'Identical goods: P = MC. Differentiated: invert own demand → P' + s('1') + ' = ½(a + MC) → solve both reaction curves.', ex: 'Q' + s('1') + ' = 12 − 2P' + s('1') + ' + P' + s('2') + ', MC 0 → P' + s('1') + ' = 3 + ¼P' + s('2') + ' → $4' },
  ];


  /* What each letter means, for the "where:" line under every formula. [symbol, meaning] */
  const V = {
    PX: ['P' + s('X'), 'price of good X'], PY: ['P' + s('Y'), 'price of good Y'], I: ['I', 'income (the whole budget)'],
    X: ['X, Y', 'the two goods (amounts bought)'], xy: ['x, y', 'amounts of X and Y in a bundle'],
    MUX: ['MU' + s('X') + ', MU' + s('Y'), 'extra happiness from one more X / one more Y'],
    abU: ['a, b', 'the powers on x and y in U = x<sup>a</sup>y<sup>b</sup>'], abP: ['a, b', 'the powers on L and K in q = AL<sup>a</sup>K<sup>b</sup>'],
    abD: ['a', 'price where nobody buys (top of the demand line)'], bD: ['b', 'slope: how much P drops per extra unit sold'],
    k3: ['k', 'units of Y used with each X'], k10: ['k', 'the number in front of P in Q = A − kP'], A10: ['A', 'the quantity bought at a price of $0'],
    MRS: ['MRS', 'how much Y you\'d give up for one more X'],
    xA: ['x' + s('A'), 'X at the old best bundle (old price)'], xB: ['x' + s('B'), 'X at the new best bundle (new price)'], xD: ['x' + s('D'), 'X at D: old happiness, new prices'], UA: ['U' + s('A'), 'utility (happiness) at A'],
    SEIE: ['SE, IE', 'substitution effect, income effect'],
    Q: ['Q', 'quantity (whole market)'], q: ['q', 'output of one firm'], P: ['P', 'price'], dQ: ['ΔQ, ΔP', 'change in quantity, change in price'],
    Qi: ['Q' + s('1') + '(P), Q' + s('2') + '(P)', 'each buyer\'s quantity at price P'], choke: ['choke price', 'the price where Q = 0'], E: ['E', 'price elasticity of demand (negative)'],
    L: ['L', 'labour (workers)'], K: ['K', 'capital (machines)'], dq: ['Δq, ΔL', 'change in output, change in workers'],
    MPL: ['MPL, MPK', 'extra output from one more worker / one more machine'], APL: ['APL', 'output per worker (q ÷ L)'],
    W: ['W', 'wage (price of one unit of labour)'], R: ['R', 'rental rate (price of one unit of capital)'], C: ['C', 'total spending on inputs'],
    TC: ['TC, FC, VC', 'total, fixed and variable cost'], avg: ['AFC, AVC, ATC', 'fixed, variable and total cost per unit'], MC: ['MC', 'marginal cost: cost of one more unit'],
    pi: ['π', 'profit'], ATC: ['ATC', 'average total cost (cost per unit)'], AVC: ['AVC', 'average variable cost'], FC: ['FC', 'fixed cost (paid even at q = 0)'],
    qs: ['q*', 'each firm\'s output at minimum ATC'], n: ['n', 'number of firms'],
    c: ['c', 'marginal cost when it\'s the same for every unit'], m: ['m', 'how fast MC rises (MC = m × Q)'],
    Qc: ['Q' + s('c'), 'competitive quantity (where demand meets MC)'], Qm: ['Q' + s('m') + ', P' + s('m'), 'monopoly quantity and price'],
    Pi: ['P' + s('i') + ', a' + s('i'), 'price and demand intercept in market i'], MC12: ['MC' + s('1') + ', MC' + s('2'), 'marginal cost of plant/firm 1 and 2'],
    q12: ['q' + s('1') + ', q' + s('2'), 'output of firm (or plant) 1 and 2'], Pmax: ['P' + s('max'), 'the regulated price cap'], LRATC: ['LRATC', 'long-run average total cost'],
    P12: ['P' + s('1') + ', P' + s('2'), 'each firm\'s own price'], MR: ['MR', 'marginal revenue: revenue from one more unit'],
  };
  const VARS = {
    budget: ['PX', 'PY', 'X', 'I'], mrs: ['MRS', 'MUX', 'abU', 'xy'], cd: ['xy', 'abU', 'I', 'PX', 'PY'], tangency: ['MRS', 'MUX', 'PX', 'PY'],
    compl: ['I', 'PX', 'PY', 'k3'], subs: ['MRS', 'PX', 'PY'], seie: ['I', 'PX', 'PY', 'xA', 'xB', 'xD', 'UA', 'SEIE'], goods: ['Q', 'I'],
    mktd: ['Qi', 'P'], cs: ['Q', 'P', 'choke'], elast: ['E', 'dQ', 'P', 'Q'],
    mpl: ['q', 'L', 'dq', 'MPL', 'APL'], mrts: ['MPL', 'abP', 'K', 'L'], rts: ['abP'],
    econpi: [], rent: [], costs: ['q', 'TC', 'avg', 'MC'], wmpl: ['W', 'MPL', 'APL', 'MC'], isocost: ['W', 'R', 'L', 'K', 'C'], costmin: ['MPL', 'W', 'R'],
    pmc: ['P', 'MC', 'q'], profit: ['pi', 'P', 'q', 'ATC'], shut: ['P', 'AVC', 'ATC', 'q', 'FC'], lr: ['P', 'ATC', 'qs', 'Q', 'n'],
    inverse: ['A10', 'k10', 'abD', 'bD', 'P', 'Q'], mr: ['MR', 'abD', 'bD', 'Q'], monoq: ['MR', 'MC', 'abD', 'bD', 'c', 'Q', 'P'], monorising: ['abD', 'bD', 'm', 'Q', 'P'],
    lerner: ['P', 'MC', 'E'], dwl: ['Qc', 'Qm', 'MC'], discrim: ['Pi', 'MC'], plants: ['MC12', 'q12', 'Q'], regulate: ['Pmax', 'LRATC'],
    cartel: ['abD', 'bD', 'c', 'Q', 'P'], react: ['q12', 'abD', 'bD', 'MC12'], cournot: ['q', 'abD', 'bD', 'c', 'P', 'pi'], cournot2: ['q12', 'MC12', 'abD', 'bD'],
    nfirms: ['n', 'abD', 'bD', 'c', 'q', 'P'], stack: ['q12', 'MC12', 'abD', 'bD'], bertrand: ['P12', 'MC'],
  };
  FORMULAS.forEach((f) => { f.vars = (VARS[f.id] || []).map((k) => V[k]).filter(Boolean); });

  /* ---------------- 1. SUMMARY ---------------- */
  const SUMMARY = [
    { ch: 'ch3', idea: ['You have a budget (the budget line) and likes (indifference curves).', 'The best choice is on the budget line where MRS = P' + s('X') + '/P' + s('Y') + '.', 'Special cases: perfect complements (buy in sets), perfect substitutes (buy only one).'],
      asks: [['Find the intercepts or slope of a budget line, or what a price/income change does to it', 'budget'], ['Find the MRS at a bundle', 'mrs'], ['Find the best bundle for U = xy or U = x<sup>a</sup>y<sup>b</sup>', 'cd'], ['Should she buy more X or more Y?', 'tangency'], ['Best bundle with complements or substitutes', 'compl']] },
    { ch: 'ch4', idea: ['Income up: more of a normal good, less of an inferior good.', 'A price change = substitution effect (A → D) + income effect (D → B).', 'Market demand adds everyone\'s quantities; consumer surplus is the triangle under demand.'],
      asks: [['Find the substitution and income effects', 'seie'], ['Is the good normal, inferior or Giffen?', 'goods'], ['Add two demand curves; where is the kink?', 'mktd'], ['Consumer surplus, or how much it changes', 'cs'], ['Elasticity at a point', 'elast']] },
    { ch: 'ch6', idea: ['Short run: capital fixed, add workers; MPL eventually falls.', 'Isoquant = same output; its slope is MRTS = MPL/MPK.', 'Returns to scale: double all inputs, compare output.'],
      asks: [['MPL and APL from a table', 'mpl'], ['MRTS at a point', 'mrts'], ['Increasing, constant or decreasing returns to scale?', 'rts']] },
    { ch: 'ch7', idea: ['Economic cost includes opportunity costs; ignore sunk costs.', 'TC = FC + VC; averages divide by q; MC is the change in TC.', 'Cheapest input mix: MPL/W = MPK/R.'],
      asks: [['Economic vs accounting profit', 'econpi'], ['Fill in a cost table (ATC, AVC, MC)', 'costs'], ['MC from the wage and MPL', 'wmpl'], ['Rental price of capital', 'rent'], ['Use more labour or more capital?', 'costmin'], ['Isocost intercepts and slope', 'isocost']] },
    { ch: 'ch8', idea: ['Price taker: MR = P, so produce where P = MC.', 'P vs ATC → profit or loss. P vs AVC → keep producing or shut down.', 'Long run: firms enter/exit until P = min ATC and profit = 0.'],
      asks: [['How much does the firm produce?', 'pmc'], ['What is its profit or loss?', 'profit'], ['Should it shut down?', 'shut'], ['Long-run price and number of firms', 'lr']] },
    { ch: 'ch10', idea: ['One seller: MR < P, because selling more means cutting the price on every unit.', 'Q from MR = MC, P from the demand curve; P > MC.', 'Less output than competition → deadweight loss. Market power = (P − MC)/P = −1/E.'],
      asks: [['Write inverse demand and MR', 'mr'], ['Monopoly output and price', 'monoq'], ['Monopoly with rising MC', 'monorising'], ['Lerner index / price from elasticity', 'lerner'], ['Deadweight loss', 'dwl'], ['Prices in two markets', 'discrim'], ['Split output between two plants', 'plants']] },
    { ch: 'ch12', idea: ['A cartel acts like a monopoly but each member wants to cheat.', 'Cournot: each firm picks its best q given the other\'s (reaction curves) → Nash.', 'Stackelberg: the leader moves first and makes more. Bertrand: identical goods → P = MC; differentiated → P > MC.'],
      asks: [['Cartel price and each firm\'s profit; what cheating pays', 'cartel'], ['Write a reaction curve', 'react'], ['Cournot output, price, profit', 'cournot'], ['Cournot with different costs', 'cournot2'], ['Stackelberg outputs', 'stack'], ['Bertrand prices', 'bertrand']] },
  ];

  /* ---------------- 4. SOLVE FROM THE CHOICES ---------------- */
  const SOLVE = [
    { id: 'sv-bundle', ch: 'ch3', type: 'Best bundle', test: ['Cross out any choice that doesn\'t cost exactly your income.', 'Of the rest, compute utility. The highest wins.'],
      q: 'U = xy, I = $40, P' + s('X') + ' = $4, P' + s('Y') + ' = $2. What is the best bundle?',
      opts: [['(4, 12)', 'costs 16 + 24 = $40 ✓, U = 48'], ['(5, 10)', 'costs 20 + 20 = $40 ✓, U = 50', true], ['(10, 5)', 'costs 40 + 10 = $50 ✗ over budget'], ['(6, 9)', 'costs 24 + 18 = $42 ✗ over budget']] },
    { id: 'sv-se', ch: 'ch4', type: 'Substitution effect', test: ['Bundle D keeps the OLD happiness and is the cheapest at the NEW prices.', 'For each choice: x' + s('D') + ' = x' + s('A') + ' + choice, y' + s('D') + ' = U' + s('A') + ' ÷ x' + s('D') + ', then price it at the new prices. Cheapest wins.'],
      q: 'U = xy, I = $24, P' + s('Y') + ' = $1, P' + s('X') + ' falls $4 → $1. A = (3, 12), U = 36. Substitution effect on X?',
      opts: [['+3', 'D = (6, 6) costs $12 at new prices', true], ['+6', 'D = (9, 4) costs $13'], ['+9', 'D = (12, 3) costs $15'], ['−3', 'X can\'t fall when its price falls ✗']] },
    { id: 'sv-cs', ch: 'ch4', type: 'Consumer surplus', test: ['Draw it: a triangle under demand, above the price.', 'Base = Q at that price. Height = top of demand − price. Area = ½ × base × height. The other choices are usually "forgot the ½" or "used P as the height".'],
      q: 'P = 50 − 2Q and the price is $10. Consumer surplus?',
      opts: [['$100', 'used the price as the height: ½ × 20 × 10'], ['$400', 'Q = 20, height 50 − 10 = 40 → ½ × 20 × 40', true], ['$800', 'forgot the ½'], ['$1,000', 'used the whole box 20 × 50']] },
    { id: 'sv-mrts', ch: 'ch6', type: 'MRTS (no formula)', test: ['Nudge L up a little and find the K that keeps output the same.', 'MRTS ≈ K given up ÷ L added. Pick the closest choice.'],
      q: 'q = L<sup>0.5</sup>K<sup>0.5</sup>, L = 4, K = 16 (q = 8). MRTS of L for K?',
      opts: [['0.25', ''], ['1', ''], ['4', 'L 4 → 4.1 keeps q = 8 if K = 64 ÷ 4.1 = 15.61: K falls 0.39 for 0.1 L → 3.9 ≈ 4', true], ['16', '']] },
    { id: 'sv-rts', ch: 'ch6', type: 'Returns to scale (no formula)', test: ['Start at L = K = 1, then double both to L = K = 2.', 'Output more than doubles → increasing; exactly doubles → constant; less → decreasing.'],
      q: 'q = L<sup>0.3</sup>K<sup>0.3</sup> has…',
      opts: [['Increasing returns', ''], ['Constant returns', ''], ['Decreasing returns', 'q(1,1) = 1, q(2,2) = 2<sup>0.6</sup> = 1.52 < 2', true], ['Diminishing MPL only', 'that\'s a short-run idea']] },
    { id: 'sv-costmin', ch: 'ch7', type: 'Cheapest input mix', test: ['Each choice must actually make the required output (cross out the ones that don\'t).', 'Price each one: W × L + R × K. Cheapest wins.'],
      q: 'q = LK must equal 64. W = $4, R = $1. Cost-minimizing (L, K)?',
      opts: [['(8, 8)', '64 ✓, cost 32 + 8 = $40'], ['(4, 16)', '64 ✓, cost 16 + 16 = $32', true], ['(2, 32)', '64 ✓, cost 8 + 32 = $40'], ['(16, 4)', '64 ✓, cost 64 + 4 = $68']] },
    { id: 'sv-comp', ch: 'ch8', type: 'Competitive firm\'s output', test: ['For each choice: profit = P × q − TC(q).', 'Biggest profit wins.'],
      q: 'P = $24, TC = 100 + q². Profit-maximizing q?',
      opts: [['6', '144 − 136 = $8'], ['10', '240 − 200 = $40'], ['12', '288 − 244 = $44', true], ['24', '576 − 676 = −$100']] },
    { id: 'sv-shut', ch: 'ch8', type: 'Operate or shut down', test: ['Loss if it produces = (P − ATC) × q.', 'Loss if it shuts down = FC = (ATC − AVC) × q. Pick the smaller loss.'],
      q: 'P = $30, q = 50, ATC = $34, AVC = $28. The firm should…',
      opts: [['Shut down: it makes a loss', 'shutting down loses FC = 6 × 50 = $300'], ['Keep producing: it loses $200 instead of $300', 'producing loses 4 × 50 = $200 < $300', true], ['Raise its price', 'a competitive firm can\'t'], ['Produce more to make a profit', 'P < ATC at every q near here']] },
    { id: 'sv-lr', ch: 'ch8', type: 'Long-run price', test: ['Long-run price = the lowest ATC.', 'Compute ATC at a few outputs; the smallest is the answer.'],
      q: 'Every firm has TC = 50 + 2q². Long-run price?',
      opts: [['$10', ''], ['$20', 'ATC(4) = 20.50, ATC(5) = 20, ATC(6) = 20.33 → lowest $20', true], ['$25', ''], ['$50', 'that\'s FC']] },
    { id: 'sv-mono', ch: 'ch10', type: 'Monopoly price', test: ['For each price choice: Q from demand, then profit = (P − MC) × Q.', 'Biggest profit wins. (A choice equal to MC is the competitive trap.)'],
      q: 'Q = 240 − 4P, MC = $8. Monopoly price?',
      opts: [['$8', 'Q = 208, profit 0 (that\'s MC)'], ['$30', 'Q = 120, profit 22 × 120 = $2,640'], ['$34', 'Q = 104, profit 26 × 104 = $2,704', true], ['$124', 'Q negative ✗ (forgot to invert demand)']] },
    { id: 'sv-lerner', ch: 'ch10', type: 'Lerner index', test: ['Just the definition: (P − MC) ÷ P.', 'It must be between 0 and 1: cross out anything bigger than 1.'],
      q: 'P = $34, MC = $8. Lerner index?',
      opts: [['0.24', 'that\'s MC ÷ P'], ['0.76', '(34 − 8) ÷ 34', true], ['3.25', '(34 − 8) ÷ 8: divided by MC ✗ (> 1)'], ['4.25', 'that\'s P ÷ MC']] },
    { id: 'sv-elast', ch: 'ch10', type: 'Elasticity (no formula)', test: ['Raise the price by 1%, find the new quantity.', 'E = % change in Q ÷ % change in P. Pick the closest choice.'],
      q: 'Q = 240 − 4P at P = $34 (Q = 104). Elasticity?',
      opts: [['−0.31', ''], ['−0.76', ''], ['−1.31', 'P +1% → $34.34 → Q = 102.64, −1.31% → E ≈ −1.31', true], ['−4', 'that\'s ΔQ/ΔP, not elasticity']] },
    { id: 'sv-cartel', ch: 'ch12', type: 'Cartel price', test: ['A cartel acts like one monopolist: the price that gives the biggest TOTAL profit.', 'For each choice: Q from demand, profit = (P − MC) × Q.'],
      q: 'P = 200 − 3Q, MC = $20, two firms collude. Cartel price?',
      opts: [['$65', 'Q = 45, profit $2,025'], ['$80', 'Q = 40, profit $2,400 (Cournot price)'], ['$110', 'Q = 30, profit $2,700', true], ['$20', 'profit 0 (Bertrand price)']] },
    { id: 'sv-cournot', ch: 'ch12', type: 'Cournot equilibrium', test: ['Set both firms at the choice. Give firm 1 one unit more and one unit less.', 'If neither nudge raises firm 1\'s profit, it\'s the Nash equilibrium.'],
      q: 'P = 200 − 3Q, MC = $20. Each firm\'s Cournot output?',
      opts: [['15', 'q₁ = 15 → $1,350, but 16 → $1,392: firm 1 wants more ✗'], ['20', '19 → $1,197, 20 → $1,200, 21 → $1,197: nobody wants to change', true], ['22.5', '22.5 → $1,012.50, but 21.5 → $1,032 ✗'], ['30', 'P = $20 → profit 0; 29 → $87 ✗']] },
    { id: 'sv-stack', ch: 'ch12', type: 'Stackelberg leader', test: ['For each leader choice, the follower takes half of what\'s left: q₂ = (a − MC − bq₁) ÷ 2b.', 'Leader\'s profit = (P − MC) × q₁. Biggest wins.'],
      q: 'P = 120 − Q, MC = 0 for both. Leader\'s output?',
      opts: [['30', 'q₂ = 45, P = 45, π₁ = $1,350'], ['40', 'q₂ = 40, P = 40, π₁ = $1,600'], ['60', 'q₂ = 30, P = 30, π₁ = $1,800', true], ['80', 'q₂ = 20, P = 20, π₁ = $1,600']] },
    { id: 'sv-bertrand', ch: 'ch12', type: 'Bertrand (differentiated)', test: ['Set both prices at the choice. Move firm 1\'s price up and down a little (±$0.50).', 'If neither move raises its profit, it\'s the equilibrium.'],
      q: 'Q₁ = 12 − 2P₁ + P₂ (firm 2 is the mirror image), MC = 0. Equilibrium price?',
      opts: [['$3', 'at $3: $27, at $3.50: $28 ✗'], ['$4', '$3.50: $31.50, $4: $32, $4.50: $31.50', true], ['$6', 'at $6: $36, at $5.50: $38.50 ✗'], ['$12', 'Q = 0, profit 0 ✗']] },
  ];

  /* ---------------- 3. MEMORIZE ---------------- */
  const MEMORIZE = {
    steps: [
      ['Learn the 5 roots (5 min)', 'Average = total ÷ how many. Marginal = change in the total. Best choice = where the extra benefit equals the extra cost. Profit = TR − TC. CS, PS and DWL are triangles (½ × base × height).'],
      ['Learn the question → formula pairs (20 min)', 'Use the cards below. Read the question side, say which formula you\'d use out loud, flip, check. Tick it when you get it right twice.'],
      ['Blank-page test (10 min)', 'Close everything. Write every formula you can remember on paper, grouped by chapter. Check against the formula sheet. Redo only the ones you missed.'],
      ['Use them (rest of the time)', 'Do the Solve-from-the-choices examples and the practice final. Using a formula 3 times sticks better than reading it 10 times.'],
    ],
    hooks: [
      ['"Double the slope"', 'MR = a − 2bQ (invert demand first).'],
      ['"Halfway house"', 'Monopoly price = halfway between a and MC.'],
      ['"ATC for profit, AVC for shutdown"', 'P vs ATC → profit/loss; P vs AVC → keep going or close.'],
      ['"÷2, ÷3, ÷(n + 1)"', 'Output per firm: monopoly (a − c)/2b, Cournot duopoly (a − c)/3b, n firms (a − c)/((n + 1)b).'],
      ['"My monopoly output minus half of yours"', 'Reaction curve q₁ = (a − c)/2b − ½q₂.'],
      ['"Leader = monopolist, follower = half"', 'Stackelberg with equal costs.'],
      ['"Horizontal axis on top"', 'MU' + s('X') + '/MU' + s('Y') + ', MPL/MPK, P' + s('X') + '/P' + s('Y') + ', W/R.'],
      ['"Lerner = one over |E|"', '(P − MC)/P = 1/|E|.'],
      ['"Wage ÷ product"', 'MC = W/MPL, AVC = W/APL.'],
      ['"Triangles get ½"', 'CS, PS, DWL.'],
    ],
  };

  window.FINALPREP = { FORMULAS, SUMMARY, SOLVE, MEMORIZE };
})();
