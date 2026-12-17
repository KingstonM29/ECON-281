/* Makes the walkthroughs work like the exam.
   picks: for key steps, "Which formula do you use?" — the right formula plus the traps students fall into
          (each trap says why it's wrong). Format: { stepIndex: [correct, [wrong, why], [wrong, why]] }.
   exam:  multiple-choice questions like the final (A–D), built from the problem's own numbers (v).
          Numeric: { q, pre, ans, wrong: [[value, the mistake that gives it], …] }.
          Text:    { q, opts: [correct, [wrong, why], …], why }. */
(function () {
  const sub = (s) => `<sub>${s}</sub>`;
  window.WALK_PLUS = {
    'Best bundle with Cobb–Douglas utility': {
      picks: {
        0: ['share on X = a ÷ (a + b)', ['share on X = b ÷ (a + b)', 'That\'s Y\'s share. X\'s share uses X\'s power (a) on top.'], ['share on X = a ÷ b', 'Divide by the SUM of the powers, not by b.']],
        2: [`x = ($ on X) ÷ P${sub('X')}`, [`x = I ÷ P${sub('X')}`, 'That assumes ALL income goes to X.'], [`x = ($ on X) × P${sub('X')}`, 'Dollars ÷ price per unit = units. Multiplying makes no sense.']],
        4: ['MRS = (a ÷ b)(y ÷ x)', ['MRS = (a ÷ b)(x ÷ y)', 'MRS of X for Y = MU' + sub('X') + '/MU' + sub('Y') + ' = (a/b)(y/x): y goes on top.'], [`MRS = P${sub('Y')} ÷ P${sub('X')}`, 'At the optimum MRS equals P' + sub('X') + '/P' + sub('Y') + ' (X on top), and that\'s what you check against, not the formula for MRS.']],
      },
      exam: (v) => [
        { q: 'How many units of X does she buy?', ans: v.x, wrong: [[v.I / (2 * v.Px), 'used half of income on X (only true when a = b)'], [(v.b / (v.a + v.b)) * v.I / v.Px, 'used Y\'s share for X'], [v.I / v.Px, 'spent all income on X']] },
        { q: 'How many units of Y does she buy?', ans: v.y, wrong: [[(v.a / (v.a + v.b)) * v.I / v.Py, 'used X\'s share for Y'], [v.I / v.Py, 'spent all income on Y'], [(v.I - v.spX) / v.Px, 'divided Y\'s dollars by X\'s price']] },
      ],
    },
    'Drawing and shifting a budget line': {
      picks: {
        0: [`X-intercept = I ÷ P${sub('X')}`, [`X-intercept = I ÷ P${sub('Y')}`, 'That\'s the Y-intercept.'], [`X-intercept = I × P${sub('X')}`, 'Divide income by the price to get units.']],
        2: [`slope = −P${sub('X')} ÷ P${sub('Y')}`, [`slope = −P${sub('Y')} ÷ P${sub('X')}`, 'Flipped. With X on the horizontal axis, P' + sub('X') + ' goes on top.'], [`slope = −I ÷ P${sub('X')}`, 'That\'s (minus) an intercept, not the slope.']],
      },
      exam: (v) => [
        { q: 'What is the slope of the budget line (Y on the vertical axis)?', ans: -v.Px / v.Py, wrong: [[-v.Py / v.Px, 'flipped the price ratio'], [v.Px / v.Py, 'forgot the minus sign'], [-v.I / v.Px, 'used an intercept']] },
        { q: `Is the bundle (${v.x0}, ${v.y0}) affordable?`, opts: [v.cost <= v.I ? `Yes, it costs $${v.cost}` : `No, it costs $${v.cost}`, [v.cost <= v.I ? `No, it costs $${v.cost}` : `Yes, it costs $${v.cost}`, `Compare the cost with income ($${v.I}).`], ['You can\'t tell without the utility function', 'Affordability only needs prices and income.']], why: `Cost = P${sub('X')}x + P${sub('Y')}y = $${v.cost} vs income $${v.I}.` },
        { q: 'When income rises (prices fixed), the budget line…', opts: ['Shifts out, parallel to the old one', ['Rotates outward around the Y-intercept', 'That happens when P' + sub('X') + ' falls.'], ['Gets steeper', 'The slope depends only on prices.']], why: 'Both intercepts grow by the same proportion; the slope −P' + sub('X') + '/P' + sub('Y') + ' is unchanged.' },
      ],
    },
    'Perfect complements': {
      picks: {
        0: [`set cost = P${sub('X')} + k × P${sub('Y')}`, [`set cost = P${sub('X')} + P${sub('Y')}`, 'Each coffee needs k sugars, not one (unless k = 1).'], [`set cost = P${sub('X')} × P${sub('Y')}`, 'Costs add; they don\'t multiply.']],
      },
      exam: (v) => [
        { q: 'How many coffees does she buy?', ans: v.sets, wrong: [[v.I / v.Px, 'ignored the sugar'], [v.I / (v.Px + v.Py), 'used one sugar per coffee'], [v.sets * v.k, 'that\'s the number of sugars']] },
      ],
    },
    'Substitution and income effects (U = xy)': {
      picks: {
        3: [`x${sub('D')} = √(U${sub('A')} ÷ new P${sub('X')})`, [`x${sub('D')} = I ÷ (2 × new P${sub('X')})`, 'That\'s bundle B (real income, new price). D keeps the OLD utility.'], [`x${sub('D')} = √(U${sub('A')} ÷ old P${sub('X')})`, 'D uses the NEW price ratio (that\'s the whole point).']],
        4: [`SE = x${sub('D')} − x${sub('A')}`, [`SE = x${sub('B')} − x${sub('D')}`, 'That\'s the income effect.'], [`SE = x${sub('B')} − x${sub('A')}`, 'That\'s the total effect.']],
        6: [`IE = x${sub('B')} − x${sub('D')}`, [`IE = x${sub('D')} − x${sub('A')}`, 'That\'s the substitution effect.'], [`IE = x${sub('B')} − x${sub('A')}`, 'That\'s the total effect.']],
      },
      exam: (v) => [
        { q: 'What is the substitution effect on X?', ans: v.xD - v.xA, wrong: [[v.xB - v.xA, 'that\'s the total effect'], [v.xB - v.xD, 'that\'s the income effect'], [v.xD, 'that\'s x at D, not the change']] },
        { q: 'What is the income effect on X?', ans: v.xB - v.xD, wrong: [[v.xB - v.xA, 'that\'s the total effect'], [v.xD - v.xA, 'that\'s the substitution effect'], [v.xB, 'that\'s x at B, not the change']] },
        { q: 'The income effect is positive when the price falls, so X is…', opts: ['A normal good', ['An inferior good', 'An inferior good\'s income effect is negative when its price falls.'], ['A Giffen good', 'Giffen needs a negative income effect bigger than the substitution effect.']], why: 'Feeling richer → buys more X → normal good.' },
      ],
    },
    'Adding up market demand': {
      picks: {
        2: [`Q${sub('market')} = Q${sub('Ann')} + Q${sub('Bob')} at the same price`, ['Add their prices at the same quantity', 'Market demand adds QUANTITIES (horizontally), never prices.'], ['Average the two quantities', 'Market demand is the total, not the average.']],
      },
      exam: (v) => [
        { q: `What is market quantity demanded at $${v.P}?`, ans: v.q1 + v.q2, wrong: [[(v.q1 + v.q2) / 2, 'averaged instead of adding'], [v.A1 + v.A2, 'forgot to plug in the price'], [v.q2, 'only counted Bob']] },
        { q: 'Above what price does only Bob buy?', pre: '$', ans: v.c1, wrong: [[v.c2, 'that\'s Bob\'s choke price'], [v.A1, 'that\'s a quantity (Ann\'s intercept)'], [v.P, 'that\'s today\'s price']] },
      ],
    },
    'Consumer surplus and a price cut': {
      picks: {
        1: ['CS = ½ × Q × (a − P)', ['CS = Q × (a − P)', 'Consumer surplus is a triangle: it needs the ½.'], ['CS = ½ × Q × P', 'The height is (choke price − P), not P. P × Q is spending.']],
      },
      exam: (v) => [
        { q: `What is consumer surplus at $${v.P0}?`, pre: '$', ans: v.cs0, wrong: [[v.Q0 * (v.a - v.P0), 'forgot the ½'], [0.5 * v.Q0 * v.P0, 'used P as the height instead of a − P'], [0.5 * v.Q0 * v.a, 'used a as the height']] },
        { q: 'By how much does consumer surplus rise after the price cut?', pre: '$', ans: v.cs1 - v.cs0, wrong: [[(v.P0 - v.P1) * v.Q0, 'only counted the rectangle (forgot new buyers)'], [v.cs1, 'that\'s the new CS, not the change'], [0.5 * (v.P0 - v.P1) * (v.Q1 - v.Q0), 'only counted the triangle']] },
      ],
    },
    'MPL and APL from a production function': {
      picks: {
        2: ['MPL = Δq ÷ ΔL', ['MPL = q ÷ L', 'That\'s APL.'], ['MPL = q(L + 1)', 'That\'s total output, not the change.']],
        3: ['APL = q ÷ L', ['APL = Δq ÷ ΔL', 'That\'s MPL.'], ['APL = L ÷ q', 'Flipped: output per worker is q ÷ L.']],
      },
      exam: (v) => [
        { q: `What is the marginal product of worker #${v.L0 + 1}?`, ans: v.mpl, wrong: [[v.apl, 'that\'s APL'], [v.q1, 'that\'s total output'], [v.q0 / v.L0, 'APL with the old number of workers']] },
        { q: `What is APL with ${v.L0 + 1} workers?`, ans: v.apl, wrong: [[v.mpl, 'that\'s MPL'], [v.q0 / v.L0, 'used the old L'], [(v.L0 + 1) / v.q1, 'flipped L ÷ q']] },
      ],
    },
    'Cobb–Douglas: MRTS and returns to scale': {
      picks: {
        0: ['MRTS = (a ÷ b) × (K ÷ L)', ['MRTS = (a ÷ b) × (L ÷ K)', 'MRTS = MPL/MPK = (a/b)(K/L): K on top.'], ['MRTS = A × (a ÷ b) × (K ÷ L)', 'A cancels out in MPL/MPK.']],
        1: ['compare a + b with 1', ['compare a × b with 1', 'Returns to scale use the SUM of the powers.'], ['compare A with 1', 'A is technology; it doesn\'t decide returns to scale.']],
      },
      exam: (v) => [
        { q: 'What is the MRTS of L for K?', ans: v.mrts, wrong: [[(v.a / v.b) * (v.L / v.K), 'flipped K/L'], [(v.b / v.a) * (v.K / v.L), 'flipped a/b'], [v.a / v.b, 'forgot the K/L part']] },
        { q: 'This production function has…', opts: [v.sum > 1 ? 'Increasing returns to scale' : v.sum === 1 ? 'Constant returns to scale' : 'Decreasing returns to scale', [v.sum > 1 ? 'Constant returns to scale' : 'Increasing returns to scale', 'Compare a + b = ' + (Math.round(v.sum * 100) / 100) + ' with 1.'], [v.sum < 1 ? 'Constant returns to scale' : 'Decreasing returns to scale', 'Compare a + b with 1.'], ['Diminishing returns to scale because MPL falls', 'Diminishing MPL (short run) is a different idea from returns to scale (long run).']], why: `a + b = ${Math.round(v.sum * 100) / 100}.` },
      ],
    },
    'Short-run cost table': {
      picks: {
        3: ['ATC = TC ÷ q', ['ATC = VC ÷ q', 'That\'s AVC.'], ['ATC = FC ÷ q', 'That\'s AFC.']],
        4: ['MC = VC(q + 1) − VC(q)', ['MC = VC(q + 1) ÷ (q + 1)', 'That\'s AVC at q + 1.'], ['MC = TC(q) ÷ q', 'That\'s ATC.']],
      },
      exam: (v) => [
        { q: `What is ATC at q = ${v.q}?`, pre: '$', ans: v.TC / v.q, wrong: [[v.avc, 'that\'s AVC'], [v.avc + v.FC, 'added FC without dividing it by q'], [v.FC / v.q, 'that\'s AFC']] },
        { q: `What is the MC of unit ${v.q + 1}?`, pre: '$', ans: v.mc, wrong: [[v.VC2 / (v.q + 1), 'that\'s AVC at q + 1'], [(v.VC2 + v.FC) / (v.q + 1), 'that\'s ATC at q + 1'], [v.mc + v.FC, 'added fixed cost (FC doesn\'t change)']] },
      ],
    },
    'From productivity to cost': {
      picks: {
        0: ['MC = W ÷ MPL', ['MC = W ÷ APL', 'That\'s AVC.'], ['MC = MPL ÷ W', 'Flipped: cost per unit = dollars ÷ units.']],
      },
      exam: (v) => [
        { q: 'What is marginal cost?', pre: '$', ans: v.W / v.mpl, wrong: [[v.W / v.apl, 'that\'s AVC (used APL)'], [v.W * v.mpl, 'multiplied instead of dividing'], [v.mpl / v.W, 'flipped the fraction']] },
      ],
    },
    'Cheapest mix of labour and capital': {
      picks: {
        0: ['MRTS = W ÷ R', ['MPL = MPK', 'Inputs have different prices: you need MRTS = W/R (MPL/W = MPK/R).'], ['MRTS = R ÷ W', 'Flipped: MRTS (= MPL/MPK) equals W/R.']],
        3: ['C = W × L + R × K', ['C = W × K + R × L', 'Each price goes with its own input.'], ['C = (W + R) × q', 'Cost is spending on inputs, not on output.']],
      },
      exam: (v) => [
        { q: 'How many workers minimize the cost?', ans: v.L, wrong: [[v.K, 'that\'s K'], [Math.sqrt(v.q), 'assumed L = K (ignored the prices)'], [v.q / v.r, 'that\'s L², not L']] },
        { q: 'What is the minimum total cost?', pre: '$', ans: v.C, wrong: [[v.W * v.K + v.Rr * v.L, 'paired each price with the wrong input'], [v.W * v.L, 'forgot the cost of capital'], [(v.W + v.Rr) * Math.sqrt(v.q), 'used L = K (ignored prices)']] },
      ],
    },
    'Accounting vs economic profit': {
      picks: {
        2: ['economic profit = accounting profit − implicit costs', ['economic profit = revenue − implicit costs', 'You still subtract the explicit costs too.'], ['economic profit = accounting profit + implicit costs', 'Opportunity costs are costs: subtract them.']],
      },
      exam: (v) => [
        { q: 'What is Sam\'s economic profit?', pre: '$', ans: v.eco, wrong: [[v.acc, 'that\'s accounting profit'], [v.acc - v.sal, 'forgot the interest on savings'], [v.acc - v.sal - v.sav, 'subtracted all the savings instead of the interest']] },
      ],
    },
    'Competitive firm: output and profit': {
      picks: {
        0: ['P = MC', ['P = ATC', 'P = ATC is break-even, not the profit-maximizing rule.'], ['P = AVC', 'That\'s the shutdown point.']],
        3: ['π = TR − TC', ['π = TR − VC', 'That\'s operating profit; subtract FC too.'], ['π = P − ATC', 'That\'s profit per unit; multiply by q.']],
      },
      exam: (v) => [
        { q: 'How much does the firm produce?', ans: v.q, wrong: [[v.P / v.b, 'used MC = bq (MC of bq² is 2bq)'], [Math.sqrt(v.FC / v.b), 'that\'s the bottom of ATC, not P = MC'], [v.P / (4 * v.b), 'divided by 4b']] },
        { q: 'What is its profit?', pre: '$', ans: v.pi, wrong: [[v.TR - v.VC, 'forgot fixed cost'], [v.TR, 'that\'s revenue'], [-v.FC, 'that\'s the shutdown payoff']] },
      ],
    },
    'Operate or shut down?': {
      picks: {
        0: ['π = (P − ATC) × q', ['π = (P − AVC) × q', 'That\'s operating profit; total profit uses ATC.'], ['π = (P − MC) × q', 'MC is the cost of the last unit, not the average.']],
        1: ['FC = (ATC − AVC) × q', ['FC = ATC × q', 'That\'s TC.'], ['FC = AVC × q', 'That\'s VC.']],
      },
      exam: (v) => [
        { q: 'What is the firm\'s profit if it produces?', pre: '$', ans: v.pi, wrong: [[(v.P - v.avc) * v.q, 'used AVC instead of ATC'], [v.P * v.q, 'that\'s revenue'], [-v.FC, 'that\'s the shutdown payoff']] },
        { q: 'What should the firm do?', opts: [v.pi >= 0 ? 'Produce: it makes a profit' : v.P >= v.avc ? 'Keep producing: P ≥ AVC, so the loss is less than FC' : 'Shut down: P < AVC', [v.pi >= 0 || v.P >= v.avc ? 'Shut down: it should never accept a loss' : 'Keep producing: it covers part of FC', v.pi >= 0 || v.P >= v.avc ? 'Shutting down still costs FC. Compare P with AVC.' : 'P < AVC: it doesn\'t even cover variable cost, so producing loses MORE than FC.'], ['Raise its price', 'A competitive firm is a price taker.']], why: `P = $${v.P}, AVC = $${v.avc}, ATC = $${v.atc}.` },
      ],
    },
    'Long-run competitive equilibrium': {
      picks: {
        1: ['long-run P = min ATC', ['long-run P = min AVC', 'min AVC is the short-run shutdown price.'], ['long-run P = MC at any q', 'In the long run, entry and exit drive P to the bottom of ATC.']],
        3: ['n = Q ÷ q*', ['n = q* ÷ Q', 'Flipped.'], ['n = Q ÷ P', 'Divide the market quantity by each firm\'s quantity.']],
      },
      exam: (v) => [
        { q: 'What is the long-run equilibrium price?', pre: '$', ans: v.Ps, wrong: [[v.Ps / 2, 'used only one part of ATC (F/q or bq)'], [v.F, 'that\'s the fixed cost'], [v.qs, 'that\'s q*, a quantity']] },
        { q: 'How many firms are in the market?', ans: v.nF, wrong: [[v.Q, 'that\'s market Q'], [v.Q / v.Ps, 'divided by the price instead of q*'], [v.A / v.qs, 'used the demand intercept instead of Q at the LR price']] },
      ],
    },
    'Monopoly: the full exam question': {
      picks: {
        2: [`MR = MC, with MR = a − 2bQ`, ['P = MC', 'That\'s the competitive rule. A monopolist sets MR = MC.'], ['MR = a − bQ = MC', 'MR has DOUBLE the slope of demand.']],
        3: ['plug Q into DEMAND: P = a − bQ', ['plug Q into MR: P = a − 2bQ', 'That just gives MC back. The price is what buyers pay: read it off demand.'], ['P = MC', 'A monopolist charges above MC.']],
        6: ['E = −k × P ÷ Q', ['E = −k × Q ÷ P', 'E = (ΔQ/ΔP)(P/Q): P on top.'], ['E = −(1/k) × P ÷ Q', 'In Q = A − kP, ΔQ/ΔP = −k (1/k is ΔP/ΔQ).']],
        8: [`DWL = ½ × (Q${sub('c')} − Q${sub('m')}) × (P${sub('m')} − MC)`, [`DWL = (Q${sub('c')} − Q${sub('m')}) × (P${sub('m')} − MC)`, 'It\'s a triangle: ½.'], [`DWL = ½ × Q${sub('m')} × (P${sub('m')} − MC)`, 'The base is the LOST units, Q' + sub('c') + ' − Q' + sub('m') + '.']],
      },
      exam: (v) => [
        { q: 'What is the monopoly output?', ans: v.Q, wrong: [[v.Qc, 'used MR = a − bQ (forgot to double the slope) = competitive Q'], [(v.A - v.c) / 2, 'didn\'t invert the demand equation first'], [v.Q / 2, 'divided by 2 twice']] },
        { q: 'What price does the monopolist charge?', pre: '$', ans: v.P, wrong: [[v.c, 'that\'s MC (read the price off MC/MR)'], [(v.A + v.c) / 2, 'didn\'t invert demand (used A instead of A/k)'], [v.a / 2, 'midpoint rule is ½(a + MC), not ½a']] },
        { q: 'What is the Lerner index?', ans: v.L, wrong: [[(v.P - v.c) / v.c, 'divided by MC instead of P'], [v.P / v.c, 'that\'s P/MC'], [v.c / v.P, 'that\'s MC/P']] },
        { q: 'What is the deadweight loss?', pre: '$', ans: v.dwl, wrong: [[2 * v.dwl, 'forgot the ½'], [0.5 * (v.Qc - v.Q) * v.P, 'used P instead of P − MC for the height'], [v.pi + v.FC, 'that\'s operating profit']] },
      ],
    },
    'Monopoly with rising marginal cost': {
      picks: {
        1: ['MR = MC: a − 2bQ = mQ', ['Midpoint rule P = ½(a + MC)', 'Only works when MC is a constant number.'], ['P = MC: a − bQ = mQ', 'That\'s the competitive output.']],
      },
      exam: (v) => [
        { q: 'What is the monopoly output?', ans: v.Q, wrong: [[v.a / (v.b + v.m), 'used P = MC (competitive)'], [v.a / (2 * v.b), 'ignored MC (set MR = 0)'], [v.a / (2 * v.b + 2 * v.m), 'used MC = 2mQ']] },
        { q: 'What price does it charge?', pre: '$', ans: v.P, wrong: [[v.m * v.Q, 'that\'s MC at Q'], [v.a / 2, 'half the intercept'], [v.a - v.b * v.a / (v.b + v.m), 'price at the competitive output']] },
      ],
    },
    'Price discrimination in two markets': {
      picks: {
        0: [`P${sub('1')} = ½(a${sub('1')} + MC), market 1 on its own`, ['One price for both markets', 'Then it isn\'t price discrimination. Each market gets its own MR = MC.'], ['P = MC', 'That\'s competitive pricing.']],
      },
      exam: (v) => [
        { q: 'What price is charged in market 1?', pre: '$', ans: v.P1, wrong: [[v.a1 / 2, 'midpoint is ½(a + MC), not ½a'], [v.c, 'that\'s MC'], [v.P2, 'that\'s market 2\'s price']] },
        { q: 'Which market pays more, and why?', opts: ['Market 1: its demand is less elastic', ['Market 2: its demand is more elastic', 'More elastic buyers get the LOWER price.'], ['Both pay the same: MC is the same', 'Same MC, but different elasticities → different prices.']], why: 'The less price-sensitive group pays more.' },
      ],
    },
    'Markup rule from elasticity': {
      picks: {
        0: ['L = −1 ÷ E', ['L = −E', 'Lerner = −1/E (one over the elasticity).'], ['L = 1 + 1/E', 'That\'s MR ÷ P.']],
        1: ['P/MC = 1 ÷ (1 + 1/E)', ['P/MC = 1 + 1/E', 'Upside down: it\'s 1 ÷ (1 + 1/E).'], ['P/MC = −E', 'Use 1 ÷ (1 + 1/E).']],
      },
      exam: (v) => [
        { q: 'What price does the firm charge?', pre: '$', ans: v.MC * v.ratio, wrong: [[v.MC / (1 - 1 / v.E), 'sign slip: 1/E is negative'], [v.MC * (1 + v.L), 'marked up cost by L instead of using P = MC/(1 − L)'], [v.MC * -v.E, 'multiplied by |E|']] },
        { q: 'What is the Lerner index?', ans: v.L, wrong: [[-v.E, 'used |E| instead of 1/|E|'], [v.ratio, 'that\'s P/MC'], [1 + 1 / v.E, 'that\'s 1 + 1/E']] },
      ],
    },
    'Cartel and the temptation to cheat': {
      picks: {
        0: ['P = ½(a + MC): act like one monopolist', ['P = MC', 'That\'s Bertrand/competition, not a cartel.'], ['P = (a + 2MC) ÷ 3', 'That\'s the Cournot price.']],
        4: ['firm 1\'s reaction curve: q₁ = (a − MC)/(2b) − ½q₂', ['keep the quota: q₁ = Q/2', 'That\'s not cheating. The cheater picks its best reply to q₂.'], ['q₁ = (a − MC)/(3b)', 'That\'s the Cournot equilibrium, not the best reply to the quota.']],
      },
      exam: (v) => [
        { q: 'What is the cartel price?', pre: '$', ans: v.P, wrong: [[(v.a + 2 * v.c) / 3, 'that\'s the Cournot price'], [v.c, 'that\'s the Bertrand price'], [v.a / 2, 'forgot MC in the midpoint rule']] },
        { q: 'What profit does each member earn under the cartel?', pre: '$', ans: v.piE, wrong: [[2 * v.piE, 'that\'s the whole cartel\'s profit'], [v.P * v.each, 'that\'s revenue'], [(v.P - v.c) * v.cheat, 'used the cheating output']] },
        { q: 'What does the cheater earn?', pre: '$', ans: v.piC, wrong: [[v.piE, 'that\'s the cartel profit'], [(v.P - v.c) * v.cheat, 'used the old cartel price'], [(v.P2 - v.c) * v.each, 'that\'s the loyal firm\'s profit']] },
      ],
    },
    'Cournot duopoly (same costs)': {
      picks: {
        0: ['MR₁ = (a − bq₂) − 2bq₁', ['MR₁ = a − 2b(q₁ + q₂)', 'Only double the slope on your OWN quantity.'], ['MR₁ = (a − bq₂) − bq₁', 'That\'s residual demand (the price), not MR.']],
        2: ['set q₁ = q₂ = q, then q = R − ½q', ['q = R (the intercept)', 'That\'s firm 1\'s output only if firm 2 makes nothing.'], ['q = R ÷ 2', 'Solve q = R − ½q: 1.5q = R, so q = R ÷ 1.5.']],
      },
      exam: (v) => [
        { q: 'How much does each firm produce?', ans: v.q, wrong: [[(v.a - v.c) / (2 * v.b), 'that\'s the monopoly output (reaction-curve intercept)'], [(v.a - v.c) / (4 * v.b), 'split the monopoly output (cartel)'], [(v.a - v.c) / v.b / 2, 'split the competitive output']] },
        { q: 'What is the market price?', pre: '$', ans: v.P, wrong: [[(v.a + v.c) / 2, 'that\'s the monopoly price'], [v.c, 'that\'s the Bertrand price'], [v.a - v.b * v.q, 'used one firm\'s q instead of total Q']] },
        { q: 'What profit does each firm make?', pre: '$', ans: v.pi, wrong: [[2 * v.pi, 'that\'s industry profit'], [v.P * v.q, 'that\'s revenue'], [((v.a + v.c) / 2 - v.c) * v.q, 'used the monopoly price']] },
      ],
    },
    'Cournot with different costs': {
      picks: {
        0: ['q₁ = (a − MC₁)/2 − ½q₂', ['q₁ = (a − MC₂)/2 − ½q₂', 'Each firm\'s reaction curve uses its OWN MC.'], ['q₁ = (a − MC₁) − q₂', 'Divide by 2b: MR has slope 2.']],
        5: ['π₁ = (P − MC₁) × q₁', ['π₁ = (P − MC₂) × q₁', 'Use firm 1\'s own MC.'], ['π₁ = P × q₁', 'That\'s revenue.']],
      },
      exam: (v) => [
        { q: 'How much does firm 1 produce?', ans: v.q1, wrong: [[v.q2, 'that\'s firm 2'], [v.R1, 'that\'s firm 1\'s reaction-curve intercept'], [(v.a - v.c1) / 3, 'used the same-cost formula and ignored MC₂']] },
        { q: 'What is the market price?', pre: '$', ans: v.P, wrong: [[v.a - 2 * v.q1, 'used q₁ for both firms'], [(v.a + v.c1) / 2, 'monopoly price'], [v.a - v.R1 - v.R2, 'used the intercepts instead of the outputs']] },
        { q: 'What is firm 1\'s profit?', pre: '$', ans: (v.P - v.c1) * v.q1, wrong: [[(v.P - v.c2) * v.q1, 'used firm 2\'s MC'], [v.P * v.q1, 'that\'s revenue'], [(v.P - v.c1) * v.q2, 'used firm 2\'s output']] },
      ],
    },
    'Stackelberg leader and follower': {
      picks: {
        0: ['start with the FOLLOWER\'s reaction curve', ['start with the leader\'s reaction curve', 'The leader doesn\'t react; it moves first using the follower\'s reaction.'], ['set q₁ = q₂', 'The firms aren\'t symmetric: one moves first.']],
        2: ['leader: MR from P = (a − f) − ½q₁, set MR = MC₁', ['leader uses its own Cournot reaction curve', 'That gives Cournot, not Stackelberg.'], ['leader sets P = MC₁', 'The leader maximizes profit: MR = MC.']],
      },
      exam: (v) => [
        { q: 'How much does the leader produce?', ans: v.q1, wrong: [[(v.a - 2 * v.c1 + v.c2) / 3, 'that\'s its Cournot output'], [v.f, 'that\'s the follower\'s intercept'], [(v.a - v.c1) / 4, 'halved the monopoly output']] },
        { q: 'How much does the follower produce?', ans: v.q2, wrong: [[v.f, 'assumed the leader makes 0'], [(v.a - 2 * v.c2 + v.c1) / 3, 'that\'s its Cournot output'], [v.q1 / 2, 'took half the leader\'s output']] },
        { q: 'What is the market price?', pre: '$', ans: v.P, wrong: [[v.a - v.q1, 'forgot the follower\'s output'], [v.la - v.q1 / 2 + 5, 'arithmetic slip'], [(v.a + v.c1) / 2, 'monopoly price']] },
      ],
    },
    'Bertrand with differentiated goods': {
      picks: {
        0: ['invert own demand, then midpoint rule: P₁ = ½(a + MC)', ['set P₁ = MC', 'That\'s identical-goods Bertrand. Differentiated firms price above MC.'], ['set Q₁ = Q₂', 'The firms choose prices, not quantities.']],
        2: ['P = α ÷ (1 − β)', ['P = α ÷ (1 + β)', 'From P = α + βP: P − βP = α, so P(1 − β) = α.'], ['P = α', 'Forgot the βP term.']],
      },
      exam: (v) => [
        { q: 'What is the equilibrium price?', pre: '$', ans: v.P, wrong: [[v.c, 'that\'s identical-goods Bertrand'], [v.alpha, 'only the constant α'], [v.alpha / (1 + v.beta), 'sign slip: it\'s 1 − β']] },
        { q: 'What profit does each firm earn?', pre: '$', ans: v.pi, wrong: [[v.P * v.Q, 'that\'s revenue'], [(v.P - v.c) * v.A, 'used A instead of Q'], [2 * v.pi, 'both firms together']] },
      ],
    },
  };
})();
