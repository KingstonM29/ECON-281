/* "Forgot a formula? Rebuild it." Shown on the study guide (#guide).
   ideas:  the 5 ideas almost every formula in the course comes from.
   derive: how to rebuild the formulas people forget, step by step.
   hooks:  short memory hooks.  checks: sanity checks on an answer.  mc: multiple-choice escape hatches. */
(function () {
  const F = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  window.REBUILD = {
    ideas: [
      { t: 'Total, average, marginal', d: '<b>Average = total ÷ how many.</b> <b>Marginal = the change in the total from one more unit.</b> That one sentence gives you AFC, AVC, ATC, APL, MC, MR, MPL and MU.',
        ex: 'VC goes $112 → $150 when q goes 4 → 5. AVC(4) = 112 ÷ 4 = $28. MC of unit 5 = 150 − 112 = $38. Same idea: APL = q ÷ L, MPL = Δq ÷ ΔL.' },
      { t: 'Keep going while the extra benefit beats the extra cost', d: 'Every "best choice" rule is the same idea: do one more unit as long as it adds more than it costs, and stop where they\'re equal.',
        ex: 'Firm: MR = MC (competitive: MR = P, so P = MC). Consumer: MRS = P<sub>X</sub>/P<sub>Y</sub> (or MU<sub>X</sub>/P<sub>X</sub> = MU<sub>Y</sub>/P<sub>Y</sub>). Inputs: MRTS = W/R (or MPL/W = MPK/R). Two plants: MC<sub>1</sub> = MC<sub>2</sub>.' },
      { t: 'Profit = what comes in − what goes out', d: 'π = TR − TC. Split per unit: π = (P − ATC) × q. Everything about profit, loss and shutting down starts here.',
        ex: 'Shut down → TR = 0 and VC = 0, so π = −FC. Producing beats that only if TR ≥ VC, i.e. P ≥ AVC. That\'s the shutdown rule, rebuilt.' },
      { t: 'Straight lines: intercepts, slope, where two lines cross', d: 'Intercept: set the other variable to 0. Slope: rise ÷ run. Where two lines cross: set them equal and solve. This covers budget lines, isocosts, inverse demand, reaction curves and equilibrium.',
        ex: 'Budget 4x + 2y = 40: x-intercept 40 ÷ 4 = 10, y-intercept 20, slope −20/10 = −2 = −P<sub>X</sub>/P<sub>Y</sub>. Nash equilibrium = where two reaction curves cross.' },
      { t: 'Areas: rectangles and triangles', d: 'Revenue, cost and profit are rectangles (height × width). Consumer surplus, producer surplus and deadweight loss are triangles: ½ × base × height. Read the base and height off the graph.',
        ex: 'DWL with P<sub>m</sub> = $8, MC = $4 at Q<sub>m</sub> = 4 and Q<sub>c</sub> = 6: base 6 − 4 = 2, height 8 − 4 = 4 → ½ × 2 × 4 = $4.' },
    ],
    derive: [
      { t: 'MR when you forget "double the slope"', how: ['TR = P × Q. Put the demand curve in for P: P = 12 − Q → TR = (12 − Q)Q = 12Q − Q².', 'MR = change in TR from one more unit. Q = 2 → TR = 20; Q = 3 → TR = 27. MR = $7.', 'The formula 12 − 2Q at the midpoint 2.5 gives 7 too ✓. So MR = a − 2bQ for any P = a − bQ.'] },
      { t: 'The monopoly midpoint rule', how: ['MR = MC: a − 2bQ = c → Q = (a − c) ÷ 2b.', 'Put Q into demand: P = a − b(a − c)/2b = a − ½(a − c) = ½(a + c).', 'Picture: the price sits halfway between the top of demand (a) and MC.'] },
      { t: 'Cobb–Douglas spending shares', how: [`Best bundle: MRS = P<sub>X</sub>/P<sub>Y</sub>, and for U = x<sup>a</sup>y<sup>b</sup>, MRS = (a/b)(y/x).`, '(a/b)(y/x) = P<sub>X</sub>/P<sub>Y</sub> → a·P<sub>Y</sub>·y = b·P<sub>X</sub>·x.', 'So spending on X : spending on Y = a : b → X gets a/(a + b) of income.'] },
      { t: 'Lerner = −1/E', how: [`MR = P + ${F('ΔP', 'ΔQ')}Q = P(1 + ${F('ΔP', 'ΔQ')}·${F('Q', 'P')}) = P(1 + 1/E).`, 'Set MR = MC: P(1 + 1/E) = MC → (P − MC)/P = −1/E.', 'And P/MC = 1 ÷ (1 + 1/E).'] },
      { t: 'Any Cournot reaction curve (don\'t memorize it)', how: ['Residual demand: replace Q with q<sub>1</sub> + q<sub>2</sub> → P = (a − bq<sub>2</sub>) − bq<sub>1</sub>.', 'MR<sub>1</sub>: same intercept, double the slope on q<sub>1</sub> only → (a − bq<sub>2</sub>) − 2bq<sub>1</sub>.', 'Set MR<sub>1</sub> = MC<sub>1</sub> and solve for q<sub>1</sub>. Same three steps every time.'] },
      { t: 'MC = W/MPL (and AVC = W/APL)', how: ['Units: W is $ per hour. MPL is units per hour.', '$ per hour ÷ units per hour = $ per unit. That\'s a cost per unit, so MC = W ÷ MPL.', 'Same with the average worker: AVC = W ÷ APL.'] },
      { t: 'Point elasticity on a straight line', how: [`E = ${F('%ΔQ', '%ΔP')} = ${F('ΔQ/Q', 'ΔP/P')} = ${F('ΔQ', 'ΔP')} × ${F('P', 'Q')}.`, 'In Q = A − kP, ΔQ/ΔP = −k. In P = a − bQ, ΔQ/ΔP = −1/b.', 'At the middle of a straight demand line |E| = 1 (where MR = 0).'] },
      { t: 'If you know a little calculus (optional)', how: ['Marginal = derivative. Power rule: cQ<sup>n</sup> → n·c·Q<sup>n−1</sup>.', 'TR = 12Q − Q² → MR = 12 − 2Q. TC = 50 + Q² → MC = 2Q. U = x<sup>a</sup>y<sup>b</sup> → MU<sub>X</sub> = a·x<sup>a−1</sup>y<sup>b</sup>.', 'MRS = MU<sub>X</sub>/MU<sub>Y</sub> = (a/b)(y/x). Not required: the course uses tables and "double the slope".'] },
    ],
    hooks: [
      ['Average vs marginal', 'Average = total ÷ how many. Marginal = change in the total.'],
      ['Marginal pulls the average', 'MC above ATC → ATC rises. MC below → ATC falls. MC crosses AVC and ATC at their lowest points.'],
      ['"ATC for profit, AVC for shutdown"', 'P vs ATC → profit or loss. P vs AVC → keep producing or shut down.'],
      ['"Double the slope"', 'P = a − bQ → MR = a − 2bQ. Invert demand first.'],
      ['"Halfway house"', 'Monopoly price = halfway between a and MC: ½(a + MC).'],
      ['"Horizontal axis goes on top"', 'MRS of X for Y = MU<sub>X</sub>/MU<sub>Y</sub>. MRTS of L for K = MPL/MPK. Budget slope = −P<sub>X</sub>/P<sub>Y</sub>. Isocost slope = −W/R.'],
      ['"Bang per buck"', 'MU<sub>X</sub>/P<sub>X</sub> = MU<sub>Y</sub>/P<sub>Y</sub> and MPL/W = MPK/R: the last dollar does equally well everywhere.'],
      ['"÷2, ÷3, ÷(n + 1)"', 'Same-cost firms: monopoly makes (a − c)/2b, each Cournot duopolist (a − c)/3b, each of n firms (a − c)/((n + 1)b).'],
      ['"My monopoly output minus half of yours"', 'Reaction curve: q<sub>1</sub> = (a − c)/2b − ½q<sub>2</sub>.'],
      ['"Leader = monopolist, follower = half"', 'Stackelberg with equal costs: leader (a − c)/2b, follower (a − c)/4b.'],
      ['"Lerner = one over |E|"', '(P − MC)/P = 1/|E|.'],
      ['"Triangles get ½"', 'CS, PS and DWL are triangles: ½ × base × height.'],
      ['"Substitution effect points to the cheaper good"', 'Price of X falls → SE on X is always +. IE: + normal, − inferior.'],
    ],
    checks: [
      'Monopoly: P must be above MC, and |E| > 1 at the optimum. Lerner is between 0 and 1.',
      'Monopoly with constant MC and linear demand: Q<sub>m</sub> is exactly half of Q<sub>c</sub>.',
      'Cournot: total output is between the monopoly and competitive outputs; price is between MC and the monopoly price.',
      'Stackelberg: leader output > Cournot output > follower output.',
      'ATC is always above AVC, and the gap (AFC) shrinks as q grows.',
      'Cost-minimizing bundle: plug L and K back in; you must get the required output.',
      'Best bundle: P<sub>X</sub>x + P<sub>Y</sub>y must equal income exactly.',
      'A negative quantity or a price below 0 means a mistake (usually a sign or a flipped fraction).',
    ],
    mc: [
      'Plug each answer back in. A monopoly price must sit on the demand curve at the monopoly Q; a best bundle must cost exactly I.',
      'Cross out the impossible answers first: monopoly P ≤ MC, Lerner above 1, negative quantities.',
      'Spot the trap answers: MC itself, the competitive Q, half or double the right answer, the other firm\'s number.',
      'Estimate first: monopoly P is roughly halfway between MC and the top of demand. Pick the closest sensible option.',
    ],
  };
})();
