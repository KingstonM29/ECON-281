/* Math walkthroughs: exam-style problems broken into small steps. Every make() picks fresh numbers
   that come out clean. Each step: ask (what to compute), ans (number), pre/unit (shown around the box),
   hint (the formula or idea), how (the worked line shown once the step is done). */
(function () {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const r2 = (x) => Math.round(x * 100) / 100;
  const n = (x) => r2(x).toLocaleString(undefined, { maximumFractionDigits: 2 });
  const $ = (x) => (x < 0 ? '−$' : '$') + n(Math.abs(x));
  const sup = (e) => (e === 1 ? '' : `<sup>${e}</sup>`);
  const S = (ask, ans, o = {}) => Object.assign({ ask, ans }, o);

  window.WALKS = [
    /* ---------------- Chapter 3 ---------------- */
    { ch: 'ch3', title: 'Best bundle with Cobb–Douglas utility', blurb: 'U = xᵃyᵇ with a budget: find how much of each good to buy.',
      make() {
        const [a, b] = pick([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]);
        const Px = ri(1, 6), Py = pick([1, 2, 4, 5]), s = ri(1, 3);
        const x = a * Py * s, y = b * Px * s, I = Px * x + Py * y, sh = a / (a + b), spX = sh * I;
        return {
          setup: `<p>Utility is <b>U = x${sup(a)}y${sup(b)}</b>. Income <b>I = $${I}</b>, P<sub>X</sub> = <b>$${Px}</b>, P<sub>Y</sub> = <b>$${Py}</b>. Find the best bundle.</p>`,
          steps: [
            S('What share of income is spent on X? (decimal)', sh, { hint: 'Cobb–Douglas: share on X = a ÷ (a + b), the exponents.', how: `${a} ÷ (${a} + ${b}) = ${n(sh)}` }),
            S('How many dollars go to X?', spX, { pre: '$', hint: 'Dollars on X = share × income.', how: `${n(sh)} × ${I} = $${n(spX)}` }),
            S('How many units of X does she buy?', x, { hint: 'x = dollars on X ÷ P<sub>X</sub>.', how: `${n(spX)} ÷ ${Px} = ${x}` }),
            S('How many units of Y?', y, { hint: 'The rest of the income buys Y: y = (I − dollars on X) ÷ P<sub>Y</sub>.', how: `(${I} − ${n(spX)}) ÷ ${Py} = ${y}` }),
            S('Check: MRS at (x, y) = (a/b)(y/x). What is it?', (a / b) * (y / x), { hint: 'Plug your x and y into (a/b)(y/x).', how: `(${a}/${b})(${y}/${x}) = ${n((a / b) * (y / x))} = P<sub>X</sub>/P<sub>Y</sub> = ${Px}/${Py} ✓` }),
          ],
          end: 'At the best bundle MRS = P<sub>X</sub>/P<sub>Y</sub> and all income is spent.',
        };
      } },
    { ch: 'ch3', title: 'Drawing and shifting a budget line', blurb: 'Intercepts, slope, the cost of a bundle, and what an income rise does.',
      make() {
        const Px = pick([2, 3, 4, 5, 6, 8, 10]), Py = pick([1, 2, 4, 5]), k = ri(2, 6), I = Px * Py * k;
        const x0 = ri(1, Math.floor(I / Px) - 1), y0 = ri(1, Math.floor(I / Py)), cost = Px * x0 + Py * y0, I2 = I + Px * Py * ri(1, 3);
        return {
          setup: `<p>Income <b>I = $${I}</b>, P<sub>X</sub> = <b>$${Px}</b>, P<sub>Y</sub> = <b>$${Py}</b>.</p>`,
          steps: [
            S('Most X she could buy (X-intercept)?', I / Px, { hint: 'Spend everything on X: I ÷ P<sub>X</sub>.', how: `${I} ÷ ${Px} = ${n(I / Px)}` }),
            S('Most Y she could buy (Y-intercept)?', I / Py, { hint: 'I ÷ P<sub>Y</sub>.', how: `${I} ÷ ${Py} = ${n(I / Py)}` }),
            S('Slope of the budget line (Y on the vertical axis)?', -Px / Py, { hint: 'Slope = −P<sub>X</sub>/P<sub>Y</sub>. It\'s negative.', how: `−${Px}/${Py} = ${n(-Px / Py)}: one more X costs ${n(Px / Py)} Y` }),
            S(`What does the bundle (${x0}, ${y0}) cost?`, cost, { pre: '$', hint: 'P<sub>X</sub>·x + P<sub>Y</sub>·y.', how: `${Px}×${x0} + ${Py}×${y0} = $${cost} → ${cost > I ? 'more than I: not affordable' : cost === I ? 'exactly I: on the line' : 'less than I: affordable, money left over'}` }),
            S(`Income rises to $${I2}. New X-intercept?`, I2 / Px, { hint: 'Same formula with the new income. The line shifts out in parallel (slope unchanged).', how: `${I2} ÷ ${Px} = ${n(I2 / Px)}` }),
          ],
          end: 'Income changes shift the line in parallel; a price change rotates it.',
        };
      } },
    { ch: 'ch3', title: 'Perfect complements', blurb: 'Goods used in a fixed ratio (coffee and sugar): buy in sets.',
      make() {
        const k = ri(1, 3), Px = ri(2, 8), Py = pick([0.5, 1, 2]), set = Px + k * Py, sets = ri(3, 12), I = set * sets;
        return {
          setup: `<p>Every cup of coffee (X) is always taken with <b>${k}</b> sugar${k > 1 ? 's' : ''} (Y). Coffee costs <b>$${Px}</b>, sugar <b>$${n(Py)}</b> each, and the budget is <b>$${n(I)}</b>.</p>`,
          steps: [
            S('What does one set (1 coffee + its sugar) cost?', set, { pre: '$', hint: 'Set cost = P<sub>X</sub> + k × P<sub>Y</sub>.', how: `${Px} + ${k} × ${n(Py)} = $${n(set)}` }),
            S('How many sets can she buy?', sets, { hint: 'Sets = income ÷ set cost.', how: `${n(I)} ÷ ${n(set)} = ${sets}` }),
            S('How many coffees (X)?', sets, { hint: 'One coffee per set.', how: `${sets}` }),
            S('How many sugars (Y)?', sets * k, { hint: 'k sugars per set.', how: `${sets} × ${k} = ${sets * k}` }),
          ],
          end: 'With perfect complements, extra X without its Y adds nothing, so she buys only whole sets (the corner of the L).',
        };
      } },

    /* ---------------- Chapter 4 ---------------- */
    { ch: 'ch4', title: 'Substitution and income effects (U = xy)', blurb: 'Split a price cut into the substitution effect and the income effect.',
      make() {
        const [P1, P2] = pick([[4, 1], [9, 1], [8, 2], [9, 4], [16, 4], [12, 3], [18, 2], [16, 1]]), t = ri(1, 3), I = 2 * P1 * P2 * t;
        const xA = I / (2 * P1), yA = I / 2, U = xA * yA, xD = Math.sqrt(P1 * P2) * t, xB = I / (2 * P2);
        return {
          setup: `<p><b>U = xy</b>, income <b>I = $${I}</b>, P<sub>Y</sub> = <b>$1</b>. The price of X falls from <b>$${P1}</b> to <b>$${P2}</b>. Split the change in X into the substitution and income effects.</p>`,
          steps: [
            S('Bundle A (old price): how much X?', xA, { hint: 'U = xy spends half of income on X: x = I ÷ (2P<sub>X</sub>).', how: `${I} ÷ (2 × ${P1}) = ${n(xA)} (and y = ${n(yA)})` }),
            S('Utility at A?', U, { hint: 'U = x × y at bundle A.', how: `${n(xA)} × ${n(yA)} = ${n(U)}` }),
            S('Bundle D: same utility, NEW price ratio. How much X?', xD, { hint: 'On xy = U<sub>A</sub> with MRS = y/x = new P<sub>X</sub>/P<sub>Y</sub> → y = ' + P2 + 'x, so ' + P2 + 'x² = U<sub>A</sub>.', how: `${P2}x² = ${n(U)} → x² = ${n(U / P2)} → x = ${n(xD)}` }),
            S('Substitution effect on X (D − A)?', xD - xA, { hint: 'SE = x<sub>D</sub> − x<sub>A</sub>.', how: `${n(xD)} − ${n(xA)} = +${n(xD - xA)}` }),
            S('Bundle B (new price, real income): how much X?', xB, { hint: 'x = I ÷ (2 × new P<sub>X</sub>).', how: `${I} ÷ (2 × ${P2}) = ${n(xB)}` }),
            S('Income effect on X (B − D)?', xB - xD, { hint: 'IE = x<sub>B</sub> − x<sub>D</sub>.', how: `${n(xB)} − ${n(xD)} = +${n(xB - xD)}` }),
          ],
          end: 'Total = SE + IE = B − A. Both positive here, so X is a normal good.',
        };
      } },
    { ch: 'ch4', title: 'Adding up market demand', blurb: 'Two buyers\' demand curves → market quantity, and where the kink is.',
      make() {
        const k1 = ri(1, 3), c1 = ri(8, 16), k2 = ri(1, 3), c2 = c1 + ri(3, 8), A1 = k1 * c1, A2 = k2 * c2, P = ri(2, c1 - 2);
        const q1 = A1 - k1 * P, q2 = A2 - k2 * P;
        return {
          setup: `<p>Ann: <b>Q = ${A1} − ${k1 === 1 ? '' : k1}P</b>. Bob: <b>Q = ${A2} − ${k2 === 1 ? '' : k2}P</b>. The price is <b>$${P}</b>.</p>`,
          steps: [
            S('How much does Ann buy?', q1, { hint: 'Plug P into her demand.', how: `${A1} − ${k1} × ${P} = ${q1}` }),
            S('How much does Bob buy?', q2, { hint: 'Plug P into his demand.', how: `${A2} − ${k2} × ${P} = ${q2}` }),
            S('Market quantity demanded?', q1 + q2, { hint: 'Add quantities at the same price (horizontal sum).', how: `${q1} + ${q2} = ${q1 + q2}` }),
            S('Above what price does Ann buy nothing (where the market curve kinks)?', c1, { hint: 'Ann\'s choke price: set her Q = 0.', how: `0 = ${A1} − ${k1}P → P = $${c1}. Above $${c1} the market is Bob alone.` }),
          ],
          end: 'Market demand = add quantities, never prices. It kinks where a buyer drops out.',
        };
      } },
    { ch: 'ch4', title: 'Consumer surplus and a price cut', blurb: 'Triangle under demand above the price, before and after.',
      make() {
        const b = pick([1, 2, 3, 4]), Q0 = ri(4, 15) * 2, gap = b * Q0, P0 = ri(2, 20), a = P0 + gap, dQ = ri(1, 5) * 2, P1 = P0 - b * dQ;
        const Q1 = Q0 + dQ, cs0 = 0.5 * Q0 * (a - P0), cs1 = 0.5 * Q1 * (a - P1);
        if (P1 <= 0) return this.make();
        return {
          setup: `<p>Market demand is <b>P = ${a} − ${b === 1 ? '' : b}Q</b>. The price is <b>$${P0}</b>, then falls to <b>$${P1}</b>.</p>`,
          steps: [
            S(`Quantity at $${P0}?`, Q0, { hint: 'Solve P = a − bQ for Q: Q = (a − P) ÷ b.', how: `(${a} − ${P0}) ÷ ${b} = ${Q0}` }),
            S(`Consumer surplus at $${P0}?`, cs0, { pre: '$', hint: 'CS = ½ × Q × (choke price a − P).', how: `½ × ${Q0} × (${a} − ${P0}) = $${n(cs0)}` }),
            S(`Quantity at $${P1}?`, Q1, { hint: 'Same formula with the new price.', how: `(${a} − ${P1}) ÷ ${b} = ${Q1}` }),
            S(`Consumer surplus at $${P1}?`, cs1, { pre: '$', hint: '½ × new Q × (a − new P).', how: `½ × ${Q1} × (${a} − ${P1}) = $${n(cs1)}` }),
            S('How much did consumer surplus rise?', cs1 - cs0, { pre: '$', hint: 'New CS − old CS (= rectangle on old buyers + triangle on new buyers).', how: `${n(cs1)} − ${n(cs0)} = $${n(cs1 - cs0)} = ${P0 - P1}×${Q0} + ½×${P0 - P1}×${dQ}` }),
          ],
          end: 'Cheaper prices help old buyers (rectangle) and bring in new ones (triangle).',
        };
      } },

    /* ---------------- Chapter 6 ---------------- */
    { ch: 'ch6', title: 'MPL and APL from a production function', blurb: 'Output, marginal product and average product with capital fixed.',
      make() {
        const m = ri(12, 24), L0 = ri(2, Math.floor(m / 2) - 2), q = (L) => m * L - L * L, q0 = q(L0), q1 = q(L0 + 1), mpl = q1 - q0, apl = q1 / (L0 + 1);
        return {
          setup: `<p>With capital fixed, output is <b>q = ${m}L − L²</b>. The firm has <b>${L0}</b> workers and is thinking of hiring one more.</p>`,
          steps: [
            S(`Output with ${L0} workers?`, q0, { hint: `Plug L = ${L0} into ${m}L − L².`, how: `${m}×${L0} − ${L0}² = ${q0}` }),
            S(`Output with ${L0 + 1} workers?`, q1, { hint: `Plug L = ${L0 + 1}.`, how: `${m}×${L0 + 1} − ${L0 + 1}² = ${q1}` }),
            S(`MPL of worker number ${L0 + 1}?`, mpl, { hint: 'MPL = Δq ÷ ΔL (ΔL = 1).', how: `${q1} − ${q0} = ${mpl}` }),
            S(`APL with ${L0 + 1} workers?`, apl, { hint: 'APL = q ÷ L.', how: `${q1} ÷ ${L0 + 1} = ${n(apl)}` }),
          ],
          end: `MPL (${mpl}) ${mpl < apl ? 'is below' : 'is above'} APL (${n(apl)}), so the average is being pulled ${mpl < apl ? 'down' : 'up'}. Each extra worker adds 2 fewer units: diminishing returns.`,
        };
      } },
    { ch: 'ch6', title: 'Cobb–Douglas: MRTS and returns to scale', blurb: 'q = ALᵃKᵇ: the slope of the isoquant and what doubling inputs does.',
      make() {
        const [a, b] = pick([[0.5, 0.5], [0.25, 0.75], [0.75, 0.25], [0.4, 0.6], [0.3, 0.3], [0.6, 0.6], [0.2, 0.8], [0.5, 0.25]]);
        const A = pick([1, 2, 4, 10]), L = ri(2, 12), K = ri(2, 16), mrts = (a / b) * (K / L), sum = a + b, mult = Math.pow(2, sum);
        return {
          setup: `<p><b>q = ${A === 1 ? '' : A}L<sup>${a}</sup>K<sup>${b}</sup></b>. The firm uses <b>L = ${L}</b> and <b>K = ${K}</b>.</p>`,
          steps: [
            S('MRTS of L for K at this point?', mrts, { hint: 'Cobb–Douglas: MRTS = (a/b)(K/L). A doesn\'t matter.', how: `(${a}/${b}) × (${K}/${L}) = ${n(mrts)}` }),
            S('Sum of the exponents a + b?', sum, { hint: 'Add the powers on L and K.', how: `${a} + ${b} = ${n(sum)} → ${sum > 1 ? 'increasing' : sum === 1 ? 'constant' : 'decreasing'} returns to scale` }),
            S('If both inputs double, output is multiplied by…?', mult, { hint: '2<sup>a + b</sup>.', how: `2<sup>${n(sum)}</sup> = ${n(mult)}` }),
          ],
          end: `One more worker can replace about ${n(mrts)} units of capital. Doubling inputs ${mult > 2.001 ? 'more than doubles' : mult < 1.999 ? 'less than doubles' : 'exactly doubles'} output.`,
        };
      } },

    /* ---------------- Chapter 7 ---------------- */
    { ch: 'ch7', title: 'Short-run cost table', blurb: 'TC, AFC, AVC, ATC and MC from fixed and variable cost.',
      make() {
        const FC = ri(2, 10) * 10, q = ri(3, 9), avc = ri(5, 30), VC = avc * q, mc = avc + ri(2, 20), VC2 = VC + mc, TC = FC + VC;
        return {
          setup: `<p>Fixed cost is <b>$${FC}</b>. Making <b>${q}</b> units costs <b>$${VC}</b> in variable cost; making <b>${q + 1}</b> units costs <b>$${VC2}</b>.</p>`,
          steps: [
            S(`Total cost at q = ${q}?`, TC, { pre: '$', hint: 'TC = FC + VC.', how: `${FC} + ${VC} = $${TC}` }),
            S(`AFC at q = ${q}?`, FC / q, { pre: '$', hint: 'AFC = FC ÷ q.', how: `${FC} ÷ ${q} = $${n(FC / q)}` }),
            S(`AVC at q = ${q}?`, avc, { pre: '$', hint: 'AVC = VC ÷ q.', how: `${VC} ÷ ${q} = $${avc}` }),
            S(`ATC at q = ${q}?`, TC / q, { pre: '$', hint: 'ATC = TC ÷ q (or AVC + AFC).', how: `${TC} ÷ ${q} = $${n(TC / q)}` }),
            S(`MC of unit ${q + 1}?`, mc, { pre: '$', hint: 'MC = ΔVC (or ΔTC) for one more unit. FC doesn\'t change.', how: `${VC2} − ${VC} = $${mc}` }),
          ],
          end: `MC ($${mc}) ${mc > TC / q ? 'is above ATC, so ATC will rise' : 'is below ATC, so ATC will fall'}: marginal pulls the average.`,
        };
      } },
    { ch: 'ch7', title: 'From productivity to cost', blurb: 'MC = W/MPL and AVC = W/APL.',
      make() {
        const W = pick([12, 15, 18, 20, 24, 30, 36]), mpl = pick([2, 3, 4, 5, 6]), apl = mpl + pick([1, 2, 3, 4]);
        return {
          setup: `<p>Workers earn <b>W = $${W}</b> an hour. The next worker adds <b>MPL = ${mpl}</b> units an hour; on average each worker makes <b>APL = ${apl}</b> units an hour.</p>`,
          steps: [
            S('Marginal cost of a unit?', W / mpl, { pre: '$', hint: 'MC = W ÷ MPL: the wage spread over the extra units.', how: `${W} ÷ ${mpl} = $${n(W / mpl)}` }),
            S('Average variable cost?', W / apl, { pre: '$', hint: 'AVC = W ÷ APL.', how: `${W} ÷ ${apl} = $${n(W / apl)}` }),
            S('If MPL doubled, what would MC be?', W / (2 * mpl), { pre: '$', hint: 'Same formula with 2 × MPL.', how: `${W} ÷ ${2 * mpl} = $${n(W / (2 * mpl))}` }),
          ],
          end: 'More productive workers → lower costs. Diminishing MPL is why MC eventually rises.',
        };
      } },
    { ch: 'ch7', title: 'Cheapest mix of labour and capital', blurb: 'q = LK: use MRTS = W/R to find L, K and the minimum cost.',
      make() {
        const r = pick([1, 2, 3, 4]), L = ri(2, 10), K = r * L, q = L * K, R = ri(1, 6), W = r * R, C = W * L + R * K;
        return {
          setup: `<p>Production is <b>q = LK</b> (so MRTS = K/L). The wage is <b>W = $${W}</b> and the rental rate of capital is <b>R = $${R}</b>. The firm must make <b>q = ${q}</b>.</p>`,
          steps: [
            S('At the cheapest mix, K/L equals…?', r, { hint: 'Cost minimum: MRTS = W/R, and MRTS = K/L.', how: `K/L = ${W}/${R} = ${r} → K = ${r === 1 ? '' : r}L` }),
            S('How many workers (L)?', L, { hint: `Substitute K = ${r}L into LK = ${q}: ${r}L² = ${q}.`, how: `${r}L² = ${q} → L² = ${q / r} → L = ${L}` }),
            S('How much capital (K)?', K, { hint: `K = ${r}L.`, how: `${r} × ${L} = ${K}` }),
            S('Minimum total cost?', C, { pre: '$', hint: 'C = WL + RK.', how: `${W}×${L} + ${R}×${K} = $${C}` }),
          ],
          end: `Check: MPL/W = K/W = ${K}/${W} = ${n(K / W)} and MPK/R = L/R = ${L}/${R} = ${n(L / R)}. Equal → no cheaper mix.`,
        };
      } },
    { ch: 'ch7', title: 'Accounting vs economic profit', blurb: 'Subtract the opportunity costs the accountant leaves out.',
      make() {
        const rev = ri(20, 60) * 10000, exp = Math.round(rev * (ri(40, 75) / 100) / 1000) * 1000, sal = ri(3, 8) * 10000, sav = ri(2, 10) * 10000, rate = pick([3, 4, 5, 6]);
        const acc = rev - exp, imp = sal + sav * rate / 100, eco = acc - imp;
        return {
          setup: `<p>Sam\'s shop takes in <b>$${n(rev)}</b> a year and pays <b>$${n(exp)}</b> in explicit costs. Sam gave up a <b>$${n(sal)}</b> salary to run it and put in <b>$${n(sav)}</b> of savings that could earn <b>${rate}%</b>.</p>`,
          steps: [
            S('Accounting profit?', acc, { pre: '$', hint: 'Revenue − explicit costs.', how: `${n(rev)} − ${n(exp)} = $${n(acc)}` }),
            S('Total implicit (opportunity) cost?', imp, { pre: '$', hint: 'Forgone salary + forgone interest (rate × savings).', how: `${n(sal)} + ${rate}% × ${n(sav)} = $${n(imp)}` }),
            S('Economic profit?', eco, { pre: '$', hint: 'Accounting profit − implicit costs.', how: `${n(acc)} − ${n(imp)} = ${$(eco)}` }),
          ],
          end: eco >= 0 ? 'Economic profit ≥ 0: Sam earns at least as much as the next best option.' : 'Economic profit < 0: Sam would do better working elsewhere and investing the savings.',
        };
      } },

    /* ---------------- Chapter 8 ---------------- */
    { ch: 'ch8', title: 'Competitive firm: output and profit', blurb: 'TC = FC + bq²: set P = MC, then profit and the shutdown check.',
      make() {
        const b = pick([0.5, 1, 2]), q = ri(3, 15), P = 2 * b * q, FC = ri(1, 12) * 10, TR = P * q, VC = b * q * q, TC = FC + VC, pi = TR - TC;
        return {
          setup: `<p>A price-taking firm has <b>TC = ${FC} + ${b === 1 ? '' : b}q²</b>, so <b>MC = ${2 * b === 1 ? '' : 2 * b}q</b>. The market price is <b>$${P}</b>.</p>`,
          steps: [
            S('Profit-maximizing output?', q, { hint: 'Set P = MC and solve for q.', how: `${P} = ${2 * b}q → q = ${q}` }),
            S('Total revenue?', TR, { pre: '$', hint: 'TR = P × q.', how: `${P} × ${q} = $${n(TR)}` }),
            S('Total cost?', TC, { pre: '$', hint: `TC = ${FC} + ${b}q².`, how: `${FC} + ${b}×${q}² = $${n(TC)}` }),
            S('Profit (negative for a loss)?', pi, { pre: '$', hint: 'π = TR − TC.', how: `${n(TR)} − ${n(TC)} = ${$(pi)}` }),
            S('AVC at that output?', b * q, { pre: '$', hint: 'AVC = VC ÷ q = bq.', how: `${n(VC)} ÷ ${q} = $${n(b * q)}` }),
          ],
          end: pi >= 0 ? `Profit is ${$(pi)}. In the long run, profit attracts entry and pushes P down.` : `A loss of ${$(-pi)}, but P ($${P}) > AVC ($${n(b * q)}), so operating loses less than shutting down (−$${FC}). Keep producing in the short run.`,
        };
      } },
    { ch: 'ch8', title: 'Operate or shut down?', blurb: 'Given P, ATC and AVC at the best q: profit, fixed cost, and the decision.',
      make() {
        const q = ri(5, 30) * 10, avc = ri(6, 30), atc = avc + ri(2, 10), P = pick([avc + ri(1, atc - avc - 1), avc - ri(1, 4), atc + ri(1, 5)]);
        const pi = (P - atc) * q, FC = (atc - avc) * q;
        return {
          setup: `<p>Price is <b>$${P}</b>. At the output where P = MC, <b>q = ${q}</b>, ATC = <b>$${atc}</b> and AVC = <b>$${avc}</b>.</p>`,
          steps: [
            S('Profit if it produces (negative for a loss)?', pi, { pre: '$', hint: 'π = (P − ATC) × q.', how: `(${P} − ${atc}) × ${q} = ${$(pi)}` }),
            S('Fixed cost?', FC, { pre: '$', hint: 'FC = (ATC − AVC) × q, because AFC = ATC − AVC.', how: `(${atc} − ${avc}) × ${q} = $${n(FC)}` }),
            S('Profit if it shuts down?', -FC, { pre: '$', hint: 'Shutting down still costs FC.', how: `−$${n(FC)}` }),
          ],
          end: pi >= 0 ? 'P > ATC: a profit. Produce.' : P >= avc ? `P ≥ AVC: the loss from producing (${$(pi)}) is smaller than FC. Keep operating.` : `P < AVC: producing loses ${$(-pi)}, more than FC. Shut down.`,
        };
      } },
    { ch: 'ch8', title: 'Long-run competitive equilibrium', blurb: 'Min ATC sets the price; demand sets how many firms there are.',
      make() {
        const b = pick([1, 2, 0.5]), qs = ri(2, 10) * (b === 0.5 ? 2 : 1), F = b * qs * qs, Ps = 2 * b * qs, nF = ri(20, 200), Q = nF * qs, k = ri(2, 20), A = Q + k * Ps;
        return {
          setup: `<p>Every firm has <b>TC = ${n(F)} + ${b === 1 ? '' : b}q²</b> (so ATC = ${n(F)}/q + ${b === 1 ? '' : b}q). Market demand is <b>Q = ${n(A)} − ${k}P</b>. Find the long-run equilibrium.</p>`,
          steps: [
            S('Output per firm at minimum ATC (q*)?', qs, { hint: `Min ATC where ${n(F)}/q = ${b}q (the two parts equal), i.e. q² = ${n(F / b)}.`, how: `q² = ${n(F)}/${b} = ${n(qs * qs)} → q* = ${qs}` }),
            S('Long-run price (= min ATC)?', Ps, { pre: '$', hint: `ATC at q*: ${n(F)}/q* + ${b}q*.`, how: `${n(F)}/${qs} + ${b}×${qs} = $${n(Ps)}` }),
            S('Market quantity demanded at that price?', Q, { hint: 'Plug P into demand.', how: `${n(A)} − ${k}×${n(Ps)} = ${n(Q)}` }),
            S('Number of firms?', nF, { hint: 'n = market Q ÷ q*.', how: `${n(Q)} ÷ ${qs} = ${nF}` }),
          ],
          end: 'In the long run P = min ATC and profit = 0. More demand means more firms, not a higher price.',
        };
      } },

    /* ---------------- Chapter 10 ---------------- */
    { ch: 'ch10', title: 'Monopoly: the full exam question', blurb: 'Demand Q = A − kP and constant MC: invert, MR, Q, P, profit, Lerner, elasticity, DWL.',
      make() {
        const k = pick([1, 2, 3, 4, 5]), c = ri(2, 20) * 2, a = c + 2 * ri(5, 40), A = k * a, FC = pick([0, 0, 50, 100, 200]);
        const b = 1 / k, Q = (a - c) / (2 * b), P = (a + c) / 2, pi = (P - c) * Q - FC, L = (P - c) / P, E = -k * P / Q, Qc = (a - c) / b, dwl = 0.5 * (Qc - Q) * (P - c);
        return {
          setup: `<p>A monopolist faces demand <b>Q = ${A} − ${k === 1 ? '' : k}P</b>. Marginal cost is constant at <b>$${c}</b>${FC ? ` and fixed cost is <b>$${FC}</b>` : ' and there is no fixed cost'}.</p>`,
          steps: [
            S('Inverse demand P = a − bQ. What is a (the vertical intercept)?', a, { hint: `Divide everything by ${k}: P = ${A}/${k} − Q/${k}.`, how: `a = ${A} ÷ ${k} = ${a}` }),
            S('What is b (the number in front of Q)?', b, { hint: `b = 1 ÷ ${k}.`, how: `b = ${n(b)}, so P = ${a} − ${n(b)}Q and MR = ${a} − ${n(2 * b)}Q` }),
            S('Monopoly output (MR = MC)?', Q, { hint: `MR = a − 2bQ = ${a} − ${n(2 * b)}Q. Set it equal to ${c}.`, how: `${a} − ${n(2 * b)}Q = ${c} → Q = ${a - c} ÷ ${n(2 * b)} = ${n(Q)}` }),
            S('Monopoly price?', P, { pre: '$', hint: 'Plug Q into the DEMAND curve (or midpoint rule ½(a + c)).', how: `${a} − ${n(b)}×${n(Q)} = $${n(P)} = ½(${a} + ${c}) ✓` }),
            S('Profit?', pi, { pre: '$', hint: 'π = (P − MC) × Q − FC.', how: `(${n(P)} − ${c}) × ${n(Q)} − ${FC} = ${$(pi)}` }),
            S('Lerner index (P − MC)/P?', L, { hint: 'Markup as a share of price.', how: `(${n(P)} − ${c}) ÷ ${n(P)} = ${n(L)}` }),
            S('Elasticity of demand at the optimum?', E, { hint: `E = (ΔQ/ΔP)(P/Q) = −${k} × P/Q.`, how: `−${k} × ${n(P)}/${n(Q)} = ${n(E)} (check: −1/E = ${n(-1 / E)} = Lerner ✓)` }),
            S('Competitive quantity (where P = MC)?', Qc, { hint: 'Set demand price = MC: a − bQ = c.', how: `(${a} − ${c}) ÷ ${n(b)} = ${n(Qc)}` }),
            S('Deadweight loss?', dwl, { pre: '$', hint: 'DWL = ½ × (Q<sub>c</sub> − Q<sub>m</sub>) × (P<sub>m</sub> − MC).', how: `½ × (${n(Qc)} − ${n(Q)}) × (${n(P)} − ${c}) = $${n(dwl)}` }),
          ],
          end: 'The monopolist makes half the competitive output and charges more; the DWL is the value of the trades that don\'t happen.',
        };
      } },
    { ch: 'ch10', title: 'Monopoly with rising marginal cost', blurb: 'P = a − bQ and MC = mQ: no midpoint rule, use MR = MC.',
      make() {
        const b = pick([1, 2]), m = pick([1, 2, 3]), Q = ri(3, 15), a = (2 * b + m) * Q, P = a - b * Q, FC = ri(0, 10) * 10, TC = (m / 2) * Q * Q + FC, pi = P * Q - TC;
        return {
          setup: `<p>Demand: <b>P = ${a} − ${b === 1 ? '' : b}Q</b>. Costs: <b>TC = ${m / 2 === 1 ? '' : n(m / 2)}Q² + ${FC}</b>, so <b>MC = ${m === 1 ? '' : m}Q</b>.</p>`,
          steps: [
            S('MR at Q = 0 (vertical intercept of MR)?', a, { hint: 'MR = a − 2bQ has the same intercept as demand.', how: `MR = ${a} − ${2 * b}Q → ${a}` }),
            S('Monopoly output?', Q, { hint: `MR = MC: ${a} − ${2 * b}Q = ${m}Q.`, how: `${a} = ${2 * b + m}Q → Q = ${Q}` }),
            S('Price?', P, { pre: '$', hint: 'From demand.', how: `${a} − ${b}×${Q} = $${P}` }),
            S('MC at that output?', m * Q, { pre: '$', hint: `MC = ${m}Q.`, how: `${m} × ${Q} = $${m * Q} (markup P − MC = $${P - m * Q})` }),
            S('Profit?', pi, { pre: '$', hint: 'π = TR − TC = P·Q − TC.', how: `${P}×${Q} − (${n(m / 2)}×${Q}² + ${FC}) = ${$(pi)}` }),
          ],
          end: 'With rising MC you can\'t use P = ½(a + c). Always fall back on MR = MC.',
        };
      } },
    { ch: 'ch10', title: 'Price discrimination in two markets', blurb: 'Act as a monopolist in each market: the less elastic market pays more.',
      make() {
        const c = ri(2, 20) * 2, a1 = c + 2 * ri(15, 60), a2 = c + 2 * ri(5, 14);
        const P1 = (a1 + c) / 2, Q1 = a1 - P1, P2 = (a2 + c) / 2, Q2 = a2 - P2;
        return {
          setup: `<p>A publisher (MC = <b>$${c}</b>, no FC) sells in two markets and can stop resale. Market 1: <b>P = ${a1} − Q</b>. Market 2: <b>P = ${a2} − Q</b>.</p>`,
          steps: [
            S('Price in market 1?', P1, { pre: '$', hint: 'Midpoint rule: ½(a<sub>1</sub> + c).', how: `½(${a1} + ${c}) = $${P1}` }),
            S('Quantity in market 1?', Q1, { hint: 'From demand: Q = a − P.', how: `${a1} − ${P1} = ${Q1}` }),
            S('Profit in market 1?', (P1 - c) * Q1, { pre: '$', hint: '(P − MC) × Q.', how: `(${P1} − ${c}) × ${Q1} = $${n((P1 - c) * Q1)}` }),
            S('Price in market 2?', P2, { pre: '$', hint: '½(a<sub>2</sub> + c).', how: `½(${a2} + ${c}) = $${P2}` }),
            S('Elasticity in market 1 at its price?', -P1 / Q1, { hint: 'E = −(1/b)(P/Q), b = 1.', how: `−${P1}/${Q1} = ${n(-P1 / Q1)}` }),
            S('Elasticity in market 2 at its price?', -P2 / (a2 - P2), { hint: 'Same formula.', how: `−${P2}/${a2 - P2} = ${n(-P2 / (a2 - P2))}` }),
          ],
          end: `Market 1 is less elastic (|E| closer to 1), so it pays more: $${P1} vs $${P2}.`,
        };
      } },
    { ch: 'ch10', title: 'Markup rule from elasticity', blurb: 'From E and MC to the Lerner index, P/MC and the price.',
      make() {
        const E = pick([-1.25, -1.5, -2, -2.5, -3, -4, -5]), MC = ri(2, 40) * 3, L = -1 / E, ratio = 1 / (1 + 1 / E);
        return {
          setup: `<p>At its profit-maximizing output a firm faces elasticity <b>E = ${E}</b>. Its marginal cost is <b>$${MC}</b>.</p>`,
          steps: [
            S('Lerner index?', L, { hint: '(P − MC)/P = −1/E.', how: `−1/(${E}) = ${n(L)}` }),
            S('Price as a multiple of MC (P/MC)?', ratio, { hint: 'P/MC = 1 ÷ (1 + 1/E). Careful: 1/E is negative.', how: `1 ÷ (1 + 1/(${E})) = 1 ÷ ${n(1 + 1 / E)} = ${n(ratio)}` }),
            S('Price?', MC * ratio, { pre: '$', hint: 'P = MC × (P/MC).', how: `${MC} × ${n(ratio)} = $${n(MC * ratio)}` }),
          ],
          end: 'The less elastic the demand (E closer to −1), the bigger the markup.',
        };
      } },

    /* ---------------- Chapter 12 ---------------- */
    { ch: 'ch12', title: 'Cartel and the temptation to cheat', blurb: 'Collude as a monopolist, split it, then see what cheating pays.',
      make() {
        const b = pick([1, 2, 3]), c = ri(2, 15) * 2, a = c + 8 * b * ri(3, 15);
        const Q = (a - c) / (2 * b), P = (a + c) / 2, each = Q / 2, piE = (P - c) * each, cheat = (a - c) / (2 * b) - each / 2, P2 = a - b * (cheat + each), piC = (P2 - c) * cheat;
        return {
          setup: `<p>Two identical firms, <b>P = ${a} − ${b === 1 ? '' : b}Q</b>, <b>MC = $${c}</b>, no FC. They form a cartel and split output equally.</p>`,
          steps: [
            S('Cartel (monopoly) price?', P, { pre: '$', hint: 'Midpoint rule: ½(a + c).', how: `½(${a} + ${c}) = $${n(P)}` }),
            S('Cartel total output?', Q, { hint: 'Q = (a − c)/2b.', how: `(${a} − ${c}) ÷ ${2 * b} = ${n(Q)}` }),
            S('Profit for each firm?', piE, { pre: '$', hint: 'Each makes Q/2; π = (P − MC) × q.', how: `(${n(P)} − ${c}) × ${n(each)} = $${n(piE)}` }),
            S(`Firm 1 cheats while firm 2 keeps making ${n(each)}. Firm 1's best output?`, cheat, { hint: 'Reaction curve: q<sub>1</sub> = (a − c)/2b − ½q<sub>2</sub>.', how: `${n((a - c) / (2 * b))} − ½×${n(each)} = ${n(cheat)}` }),
            S('New market price?', P2, { pre: '$', hint: `P = a − b(q<sub>1</sub> + q<sub>2</sub>).`, how: `${a} − ${b}×(${n(cheat)} + ${n(each)}) = $${n(P2)}` }),
            S('Cheater\'s profit?', piC, { pre: '$', hint: '(P − MC) × q<sub>1</sub>.', how: `(${n(P2)} − ${c}) × ${n(cheat)} = $${n(piC)}` }),
          ],
          end: `Cheating raises firm 1's profit from $${n(piE)} to $${n(piC)}. Both firms see this, so cartels are unstable.`,
        };
      } },
    { ch: 'ch12', title: 'Cournot duopoly (same costs)', blurb: 'Residual demand → reaction curve → Nash equilibrium → price and profit.',
      make() {
        const b = pick([1, 2, 3]), c = ri(2, 30), a = c + 6 * b * ri(3, 20), R = (a - c) / (2 * b), q = (a - c) / (3 * b), Q = 2 * q, P = a - b * Q, pi = (P - c) * q;
        return {
          setup: `<p>Two firms compete on quantity. <b>P = ${a} − ${b === 1 ? '' : b}Q</b>, <b>MC = $${c}</b> for both, no FC.</p>`,
          steps: [
            S('Firm 1\'s reaction curve is q<sub>1</sub> = ? − ½q<sub>2</sub>. What number goes in the blank?', R, { hint: `Residual demand P = (${a} − ${b}q<sub>2</sub>) − ${b}q<sub>1</sub> → MR<sub>1</sub> = (${a} − ${b}q<sub>2</sub>) − ${2 * b}q<sub>1</sub> = ${c}.`, how: `${2 * b}q<sub>1</sub> = ${a - c} − ${b}q<sub>2</sub> → q<sub>1</sub> = ${n(R)} − ½q<sub>2</sub>` }),
            S('Nash equilibrium output of each firm?', q, { hint: `Same costs → q<sub>1</sub> = q<sub>2</sub> = q: q = ${n(R)} − ½q.`, how: `1.5q = ${n(R)} → q = ${n(q)} (= (a − c)/3b)` }),
            S('Market price?', P, { pre: '$', hint: 'P = a − b(q<sub>1</sub> + q<sub>2</sub>).', how: `${a} − ${b}×${n(Q)} = $${n(P)}` }),
            S('Profit of each firm?', pi, { pre: '$', hint: '(P − MC) × q.', how: `(${n(P)} − ${c}) × ${n(q)} = $${n(pi)}` }),
          ],
          end: `Cournot output (${n(Q)}) is between the monopoly output (${n((a - c) / (2 * b))}) and the competitive output (${n((a - c) / b)}).`,
        };
      } },
    { ch: 'ch12', title: 'Cournot with different costs', blurb: 'The low-cost firm produces more and earns more.',
      make() {
        const c1 = ri(5, 40) * 3, c2 = c1 + ri(1, 8) * 3, a = c2 + 3 * ri(15, 60) + (c2 - c1);
        const q1 = (a - 2 * c1 + c2) / 3, q2 = (a - 2 * c2 + c1) / 3, P = a - q1 - q2;
        return {
          setup: `<p>Cournot duopoly: <b>P = ${a} − Q</b>. Firm 1 has <b>MC₁ = $${c1}</b>; firm 2 has <b>MC₂ = $${c2}</b>.</p>`,
          steps: [
            S('Firm 1\'s reaction curve: q<sub>1</sub> = ? − ½q<sub>2</sub>. The number?', (a - c1) / 2, { hint: `MR<sub>1</sub> = (${a} − q<sub>2</sub>) − 2q<sub>1</sub> = ${c1}.`, how: `q<sub>1</sub> = ${n((a - c1) / 2)} − ½q<sub>2</sub>` }),
            S('Firm 2\'s reaction curve: q<sub>2</sub> = ? − ½q<sub>1</sub>. The number?', (a - c2) / 2, { hint: `MR<sub>2</sub> = (${a} − q<sub>1</sub>) − 2q<sub>2</sub> = ${c2}.`, how: `q<sub>2</sub> = ${n((a - c2) / 2)} − ½q<sub>1</sub>` }),
            S('Solve: firm 1\'s output?', q1, { hint: 'Substitute firm 2\'s curve into firm 1\'s and solve (shortcut: (a − 2c₁ + c₂)/3).', how: `q<sub>1</sub> = ${n((a - c1) / 2)} − ½(${n((a - c2) / 2)} − ½q<sub>1</sub>) → ¾q<sub>1</sub> = ${n(0.75 * q1)} → q<sub>1</sub> = ${n(q1)}` }),
            S('Firm 2\'s output?', q2, { hint: 'Plug q<sub>1</sub> into firm 2\'s reaction curve.', how: `${n((a - c2) / 2)} − ½×${n(q1)} = ${n(q2)}` }),
            S('Market price?', P, { pre: '$', hint: 'P = a − (q<sub>1</sub> + q<sub>2</sub>).', how: `${a} − ${n(q1 + q2)} = $${n(P)}` }),
            S('Firm 1\'s profit?', (P - c1) * q1, { pre: '$', hint: '(P − MC₁) × q<sub>1</sub>.', how: `(${n(P)} − ${c1}) × ${n(q1)} = $${n((P - c1) * q1)}` }),
            S('Firm 2\'s profit?', (P - c2) * q2, { pre: '$', hint: '(P − MC₂) × q<sub>2</sub>.', how: `(${n(P)} − ${c2}) × ${n(q2)} = $${n((P - c2) * q2)}` }),
          ],
          end: 'Same price for both, but the low-cost firm sells more and earns more.',
        };
      } },
    { ch: 'ch12', title: 'Stackelberg leader and follower', blurb: 'The leader moves first using the follower\'s reaction curve.',
      make() {
        const c1 = ri(5, 40) * 2, c2 = c1 + ri(0, 6) * 2, a = c2 + 4 * ri(15, 60) + (c2 - c1);
        const f = (a - c2) / 2, la = a - f, q1 = (a - 2 * c1 + c2) / 2, q2 = f - q1 / 2, P = a - q1 - q2;
        return {
          setup: `<p><b>P = ${a} − Q</b>. Firm 1 (leader) has <b>MC₁ = $${c1}</b> and chooses first; firm 2 (follower) has <b>MC₂ = $${c2}</b>.</p>`,
          steps: [
            S('Follower\'s reaction curve: q<sub>2</sub> = ? − ½q<sub>1</sub>. The number?', f, { hint: `MR<sub>2</sub> = (${a} − q<sub>1</sub>) − 2q<sub>2</sub> = ${c2}.`, how: `q<sub>2</sub> = ${n(f)} − ½q<sub>1</sub>` }),
            S('Leader\'s demand after plugging that in: P = ? − ½q<sub>1</sub>. The number?', la, { hint: `P = ${a} − q<sub>1</sub> − (${n(f)} − ½q<sub>1</sub>).`, how: `P = ${n(la)} − ½q<sub>1</sub>` }),
            S('Leader\'s output?', q1, { hint: `Leader's MR = ${n(la)} − q<sub>1</sub>. Set = ${c1}.`, how: `q<sub>1</sub> = ${n(la)} − ${c1} = ${n(q1)}` }),
            S('Follower\'s output?', q2, { hint: 'Use the follower\'s reaction curve.', how: `${n(f)} − ½×${n(q1)} = ${n(q2)}` }),
            S('Market price?', P, { pre: '$', hint: 'P = a − (q<sub>1</sub> + q<sub>2</sub>).', how: `${a} − ${n(q1 + q2)} = $${n(P)}` }),
            S('Leader\'s profit?', (P - c1) * q1, { pre: '$', hint: '(P − MC₁) × q<sub>1</sub>.', how: `(${n(P)} − ${c1}) × ${n(q1)} = $${n((P - c1) * q1)}` }),
          ],
          end: 'First-mover advantage: the leader produces more than in Cournot and the follower cuts back.',
        };
      } },
    { ch: 'ch12', title: 'Bertrand with differentiated goods', blurb: 'Invert own demand, midpoint rule → reaction curve → equilibrium prices.',
      make() {
        let k, m, A, c, P;
        const kind = pick([0, 1, 2]);
        if (kind === 0) { k = 1; m = 1; A = ri(10, 40); c = ri(0, 6); P = A + c; }
        else if (kind === 1) { k = 2; m = 1; c = ri(0, 6); A = 2 * ri(4, 25); while ((A + 2 * c) % 3) A += 2; P = (A + 2 * c) / 3; }
        else { k = 4; m = 2; c = ri(0, 6); A = 4 * ri(6, 30); while ((A + 4 * c) % 6) A += 4; P = (A + 4 * c) / 6; }
        const alpha = (A / k + c) / 2, beta = m / (2 * k), Q = A - k * P + m * P, pi = (P - c) * Q;
        return {
          setup: `<p>Two firms sell differentiated products and set prices. Firm 1: <b>Q<sub>1</sub> = ${A} − ${k === 1 ? '' : k}P<sub>1</sub> + ${m === 1 ? '' : m}P<sub>2</sub></b>; firm 2 is the mirror image. <b>MC = $${c}</b> for both, no FC.</p>`,
          steps: [
            S('Firm 1\'s reaction curve is P<sub>1</sub> = α + βP<sub>2</sub>. What is α?', alpha, { hint: `Inverse demand: P<sub>1</sub> = (${n(A / k)} + ${n(m / k)}P<sub>2</sub>) − Q<sub>1</sub>/${k}. Midpoint rule: P<sub>1</sub> = ½(a + c) with a = ${n(A / k)} + ${n(m / k)}P<sub>2</sub>.`, how: `α = ½(${n(A / k)} + ${c}) = ${n(alpha)}` }),
            S('What is β (the number in front of P<sub>2</sub>)?', beta, { hint: `β = ½ × ${n(m / k)}.`, how: `β = ${n(beta)}, so P<sub>1</sub> = ${n(alpha)} + ${n(beta)}P<sub>2</sub>` }),
            S('Equilibrium price (both firms charge the same)?', P, { pre: '$', hint: 'Symmetric: P = α + βP → P = α ÷ (1 − β).', how: `${n(alpha)} ÷ (1 − ${n(beta)}) = $${n(P)}` }),
            S('Each firm\'s quantity?', Q, { hint: `Q<sub>1</sub> = ${A} − ${k}P + ${m}P at P<sub>1</sub> = P<sub>2</sub> = P.`, how: `${A} − ${k}×${n(P)} + ${m}×${n(P)} = ${n(Q)}` }),
            S('Each firm\'s profit?', pi, { pre: '$', hint: '(P − MC) × Q.', how: `(${n(P)} − ${c}) × ${n(Q)} = $${n(pi)}` }),
          ],
          end: `Price stays above MC ($${c}): differentiation softens price competition. With identical goods, Bertrand would push P down to $${c}.`,
        };
      } },
  ];
})();
