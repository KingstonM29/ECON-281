/* Math walkthroughs that teach. Each make() returns:
   setup  – the question, with every given number colour-tagged (g.key)
   givens – each given: symbol, value, what it means (shown as "What the question gives you")
   steps  – { title, goal (what we're finding and why), formula, plug (formula with the numbers in:
             coloured = from the question, Rk(...) = your answer from step k), ask, ans, pre, unit,
             solve (the arithmetic to the answer), why (what the answer tells you) }
   end    – the big takeaway.
   Every problem picks fresh numbers that come out clean. */
(function () {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const r2 = (x) => Math.round(x * 100) / 100;
  const n = (x) => r2(x).toLocaleString(undefined, { maximumFractionDigits: 2 });
  const money = (x) => (x < -0.004 ? '−$' : '$') + n(Math.abs(x));
  const show = (v, pre) => (pre === '$' ? money(v) : pre === '%' ? n(v) + '%' : n(v));

  // Givens: [key, symbol (HTML), value, '$' | '%' | '', meaning]
  function kit(defs) {
    const g = {}, list = [];
    defs.forEach(([key, sym, val, pre, meaning], i) => {
      const txt = show(val, pre);
      g[key] = `<span class="gv" data-g="${key}" style="--gc:var(--gv${i % 7})">${txt}</span>`;
      list.push({ sym, html: g[key], meaning });
    });
    return { g, list };
  }
  // An answer from an earlier step, tagged so you can see where it came from.
  const R = (k, v, pre, disp) => `<span class="sv" data-g="s${k}">${disp || show(v, pre)}<small>step ${k}</small></span>`;

  window.WALKS = [
    /* ================= Chapter 3 ================= */
    { ch: 'ch3', title: 'Best bundle with Cobb–Douglas utility', blurb: 'U = xᵃyᵇ with a budget: find how much of each good to buy.',
      make() {
        const [a, b] = pick([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]);
        const Px = ri(1, 6), Py = pick([1, 2, 4, 5]), s = ri(1, 3);
        const x = a * Py * s, y = b * Px * s, I = Px * x + Py * y, sh = a / (a + b), spX = sh * I, mrs = (a / b) * (y / x);
        const { g, list } = kit([['a', 'a', a, '', 'the power on x: how much she values X'], ['b', 'b', b, '', 'the power on y: how much she values Y'], ['I', 'I', I, '$', 'income: her whole budget'], ['Px', 'P<sub>X</sub>', Px, '$', 'price of one unit of X'], ['Py', 'P<sub>Y</sub>', Py, '$', 'price of one unit of Y']]);
        return {
          v: { a, b, Px, Py, x, y, I, sh, spX },
          setup: `<p>Utility is <b>U = x<sup>${g.a}</sup>y<sup>${g.b}</sup></b>. Income is ${g.I}, the price of X is ${g.Px} and the price of Y is ${g.Py}. How much X and Y should she buy?</p>`,
          givens: list,
          steps: [
            { title: 'Find the share of income spent on X', goal: 'Cobb–Douglas utility has a shortcut: a person always spends the same fraction of income on each good. X\'s fraction is X\'s power divided by the sum of both powers.',
              formula: 'share on X = a ÷ (a + b)', plug: `${g.a} ÷ (${g.a} + ${g.b})`, ask: 'Share on X (decimal or fraction)', ans: sh, solve: `${a} ÷ ${a + b} = ${n(sh)} (keep it as the fraction ${a}/${a + b} so later steps come out exact)`, why: `${n(sh * 100)}% of every dollar goes to X; the other ${n(100 - sh * 100)}% goes to Y.` },
            { title: 'Turn the share into dollars', goal: 'Multiply the share by income to get the dollars she spends on X.',
              formula: '$ on X = share × I', plug: `${R(1, sh, '', `(${a}/${a + b})`)} × ${g.I}`, ask: 'Dollars spent on X', pre: '$', ans: spX, solve: `${a}/${a + b} × ${I} = $${n(spX)}`, why: `She spends $${n(spX)} on X and the remaining $${n(I - spX)} on Y.` },
            { title: 'Turn dollars into units of X', goal: 'Dollars ÷ price per unit = number of units.',
              formula: 'x = ($ on X) ÷ P<sub>X</sub>', plug: `${R(2, spX, '$')} ÷ ${g.Px}`, ask: 'Units of X', ans: x, solve: `${n(spX)} ÷ ${Px} = ${x}`, why: `She buys ${x} units of X.` },
            { title: 'Units of Y', goal: 'Whatever isn\'t spent on X is spent on Y. Divide those dollars by Y\'s price.',
              formula: 'y = (I − $ on X) ÷ P<sub>Y</sub>', plug: `(${g.I} − ${R(2, spX, '$')}) ÷ ${g.Py}`, ask: 'Units of Y', ans: y, solve: `${n(I - spX)} ÷ ${Py} = ${y}`, why: `Best bundle: (${x}, ${y}). Check the cost: ${Px}×${x} + ${Py}×${y} = $${I} = income ✓` },
            { title: 'Check it with the tangency rule', goal: 'At the best bundle, the rate she is willing to trade (MRS) must equal the rate the market makes her trade (P<sub>X</sub>/P<sub>Y</sub>). For Cobb–Douglas, MRS = (a/b)(y/x).',
              formula: 'MRS = (a ÷ b) × (y ÷ x)', plug: `(${g.a} ÷ ${g.b}) × (${R(4, y)} ÷ ${R(3, x)})`, ask: 'MRS at her bundle', ans: mrs, solve: `${n(a / b)} × ${n(y / x)} = ${n(mrs)}`, why: `P<sub>X</sub>/P<sub>Y</sub> = ${g.Px} ÷ ${g.Py} = ${n(Px / Py)}. They match, so no other affordable bundle makes her happier ✓` },
          ],
          end: 'Recipe: share = a/(a + b) → dollars = share × I → units = dollars ÷ price. Then check MRS = P<sub>X</sub>/P<sub>Y</sub>.',
        };
      } },
    { ch: 'ch3', title: 'Drawing and shifting a budget line', blurb: 'Intercepts, slope, the cost of a bundle, and what an income rise does.',
      make() {
        const Px = pick([2, 3, 4, 5, 6, 8, 10]), Py = pick([1, 2, 4, 5]), k = ri(2, 6), I = Px * Py * k;
        const x0 = ri(1, Math.floor(I / Px) - 1), y0 = ri(1, Math.floor(I / Py)), cost = Px * x0 + Py * y0, I2 = I + Px * Py * ri(1, 3);
        const { g, list } = kit([['I', 'I', I, '$', 'income'], ['Px', 'P<sub>X</sub>', Px, '$', 'price of X'], ['Py', 'P<sub>Y</sub>', Py, '$', 'price of Y'], ['x0', 'x', x0, '', 'units of X in the bundle we test'], ['y0', 'y', y0, '', 'units of Y in the bundle we test'], ['I2', 'new I', I2, '$', 'income after the raise']]);
        return {
          v: { Px, Py, I, x0, y0, cost, I2 },
          setup: `<p>Income is ${g.I}, P<sub>X</sub> = ${g.Px} and P<sub>Y</sub> = ${g.Py}. Draw the budget line, test whether the bundle (${g.x0}, ${g.y0}) is affordable, then see what happens when income rises to ${g.I2}.</p>`,
          givens: list,
          steps: [
            { title: 'Where the line hits the X axis', goal: 'If she spends every dollar on X (and none on Y), how many X can she buy? That point is the X-intercept.', formula: 'X-intercept = I ÷ P<sub>X</sub>', plug: `${g.I} ÷ ${g.Px}`, ask: 'X-intercept', ans: I / Px, solve: `${I} ÷ ${Px} = ${n(I / Px)}`, why: `The line touches the X axis at (${n(I / Px)}, 0).` },
            { title: 'Where the line hits the Y axis', goal: 'Same idea: all income on Y.', formula: 'Y-intercept = I ÷ P<sub>Y</sub>', plug: `${g.I} ÷ ${g.Py}`, ask: 'Y-intercept', ans: I / Py, solve: `${I} ÷ ${Py} = ${n(I / Py)}`, why: `Join (0, ${n(I / Py)}) and (${n(I / Px)}, 0) with a straight line: that\'s the budget line.` },
            { title: 'The slope', goal: 'Slope = rise ÷ run. Going from the Y-intercept down to the X-intercept, it simplifies to −P<sub>X</sub>/P<sub>Y</sub>: how many Y you give up to buy one more X.', formula: 'slope = −P<sub>X</sub> ÷ P<sub>Y</sub>', plug: `−${g.Px} ÷ ${g.Py}`, ask: 'Slope (include the minus sign)', ans: -Px / Py, solve: `−${Px} ÷ ${Py} = ${n(-Px / Py)}`, why: `Every extra X costs ${n(Px / Py)} units of Y.` },
            { title: 'Cost of the test bundle', goal: 'Price × quantity for each good, added up. Compare it with income.', formula: 'cost = P<sub>X</sub> × x + P<sub>Y</sub> × y', plug: `${g.Px} × ${g.x0} + ${g.Py} × ${g.y0}`, ask: 'Cost of the bundle', pre: '$', ans: cost, solve: `${Px * x0} + ${Py * y0} = $${cost}`, why: cost > I ? `$${cost} > $${I}: NOT affordable (outside the line).` : cost === I ? `Exactly $${I}: on the line.` : `$${cost} < $${I}: affordable, inside the line, with $${I - cost} left over.` },
            { title: 'Income rises: new X-intercept', goal: 'Only income changed, so recompute the intercept with the new income. Prices didn\'t change, so the slope stays the same: the line shifts out in parallel.', formula: 'new X-intercept = new I ÷ P<sub>X</sub>', plug: `${g.I2} ÷ ${g.Px}`, ask: 'New X-intercept', ans: I2 / Px, solve: `${I2} ÷ ${Px} = ${n(I2 / Px)}`, why: `The whole line moves out from ${n(I / Px)} to ${n(I2 / Px)} on the X axis.` },
          ],
          end: 'Intercepts = income ÷ price. Slope = −P<sub>X</sub>/P<sub>Y</sub>. Income changes shift the line in parallel; a price change rotates it.',
        };
      } },
    { ch: 'ch3', title: 'Perfect complements', blurb: 'Goods used in a fixed ratio (coffee and sugar): buy in sets.',
      make() {
        const k = ri(1, 3), Px = ri(2, 8), Py = pick([0.5, 1, 2]), set = Px + k * Py, sets = ri(3, 12), I = set * sets;
        const { g, list } = kit([['k', 'k', k, '', 'sugars that go with each coffee'], ['Px', 'P<sub>X</sub>', Px, '$', 'price of a coffee'], ['Py', 'P<sub>Y</sub>', Py, '$', 'price of a sugar'], ['I', 'I', I, '$', 'budget']]);
        return {
          v: { k, Px, Py, set, sets, I },
          setup: `<p>Every coffee (X) is always taken with ${g.k} sugar${k > 1 ? 's' : ''} (Y). A coffee costs ${g.Px}, a sugar costs ${g.Py}, and the budget is ${g.I}. How many of each does she buy?</p>`,
          givens: list,
          steps: [
            { title: 'Price one complete set', goal: 'With perfect complements, a coffee without its sugar adds nothing. So think in sets: 1 coffee + k sugars. First find what one set costs.', formula: 'set cost = P<sub>X</sub> + k × P<sub>Y</sub>', plug: `${g.Px} + ${g.k} × ${g.Py}`, ask: 'Cost of one set', pre: '$', ans: set, solve: `${Px} + ${n(k * Py)} = $${n(set)}`, why: `Each set costs $${n(set)}.` },
            { title: 'How many sets fit in the budget', goal: 'Budget ÷ cost per set.', formula: 'sets = I ÷ set cost', plug: `${g.I} ÷ ${R(1, set, '$')}`, ask: 'Number of sets', ans: sets, solve: `${n(I)} ÷ ${n(set)} = ${sets}`, why: `She can afford ${sets} complete sets.` },
            { title: 'Coffees', goal: 'One coffee per set.', formula: 'x = sets × 1', plug: `${R(2, sets)} × 1`, ask: 'Coffees (X)', ans: sets, solve: `${sets}`, why: '' },
            { title: 'Sugars', goal: 'k sugars per set.', formula: 'y = sets × k', plug: `${R(2, sets)} × ${g.k}`, ask: 'Sugars (Y)', ans: sets * k, solve: `${sets} × ${k} = ${sets * k}`, why: `Best bundle: (${sets}, ${sets * k}), the corner of the L-shaped indifference curve.` },
          ],
          end: 'Perfect complements: price one set, divide the budget by it, then multiply by how many of each good are in a set.',
        };
      } },

    /* ================= Chapter 4 ================= */
    { ch: 'ch4', title: 'Substitution and income effects (U = xy)', blurb: 'Split a price cut into the substitution effect and the income effect.',
      make() {
        const [P1, P2] = pick([[4, 1], [9, 1], [8, 2], [9, 4], [16, 4], [12, 3], [18, 2], [16, 1]]), t = ri(1, 3), I = 2 * P1 * P2 * t;
        const xA = I / (2 * P1), yA = I / 2, U = xA * yA, xD = Math.sqrt(P1 * P2) * t, xB = I / (2 * P2);
        const { g, list } = kit([['I', 'I', I, '$', 'income'], ['Py', 'P<sub>Y</sub>', 1, '$', 'price of Y (doesn\'t change)'], ['P1', 'old P<sub>X</sub>', P1, '$', 'price of X before'], ['P2', 'new P<sub>X</sub>', P2, '$', 'price of X after the cut']]);
        return {
          v: { P1, P2, I, xA, yA, U, xD, xB },
          setup: `<p>Utility is <b>U = xy</b>. Income is ${g.I} and P<sub>Y</sub> = ${g.Py}. The price of X falls from ${g.P1} to ${g.P2}. How much of the change in X is the substitution effect, and how much is the income effect?</p>`,
          givens: list,
          steps: [
            { title: 'Bundle A: X at the old price', goal: 'A is the best bundle BEFORE the price change. With U = xy (Cobb–Douglas with equal powers), she spends half her income on each good.', formula: 'x<sub>A</sub> = I ÷ (2 × old P<sub>X</sub>)', plug: `${g.I} ÷ (2 × ${g.P1})`, ask: 'x at A', ans: xA, solve: `${I} ÷ ${2 * P1} = ${n(xA)}`, why: `At A she buys ${n(xA)} units of X.` },
            { title: 'Bundle A: Y', goal: 'The other half of income goes to Y.', formula: 'y<sub>A</sub> = I ÷ (2 × P<sub>Y</sub>)', plug: `${g.I} ÷ (2 × ${g.Py})`, ask: 'y at A', ans: yA, solve: `${I} ÷ 2 = ${n(yA)}`, why: `A = (${n(xA)}, ${n(yA)}).` },
            { title: 'Happiness at A', goal: 'We need A\'s utility level, because D must stay on the same indifference curve.', formula: 'U<sub>A</sub> = x<sub>A</sub> × y<sub>A</sub>', plug: `${R(1, xA)} × ${R(2, yA)}`, ask: 'Utility at A', ans: U, solve: `${n(xA)} × ${n(yA)} = ${n(U)}`, why: `She stays on the indifference curve xy = ${n(U)} for the next step.` },
            { title: 'Bundle D: same happiness, new prices', goal: 'D is an imaginary bundle: same utility as A, but facing the NEW price ratio. Moving A → D is the pure substitution effect. Tangency at D: MRS = y/x = new P<sub>X</sub>/P<sub>Y</sub>, so y = (new P<sub>X</sub>)·x. Put that into xy = U<sub>A</sub>.', formula: 'new P<sub>X</sub> × x² = U<sub>A</sub> → x<sub>D</sub> = √(U<sub>A</sub> ÷ new P<sub>X</sub>)', plug: `√(${R(3, U)} ÷ ${g.P2})`, ask: 'x at D', ans: xD, solve: `√(${n(U / P2)}) = ${n(xD)}`, why: `At D she buys ${n(xD)} X (and y = ${n(P2 * xD)}).` },
            { title: 'Substitution effect', goal: 'Change in X caused only by X becoming relatively cheaper (A → D).', formula: 'SE = x<sub>D</sub> − x<sub>A</sub>', plug: `${R(4, xD)} − ${R(1, xA)}`, ask: 'Substitution effect', ans: xD - xA, solve: `${n(xD)} − ${n(xA)} = ${n(xD - xA)}`, why: 'Positive, as always when a price falls.' },
            { title: 'Bundle B: X at the new price', goal: 'B is the actual new best bundle, using real income and the new price.', formula: 'x<sub>B</sub> = I ÷ (2 × new P<sub>X</sub>)', plug: `${g.I} ÷ (2 × ${g.P2})`, ask: 'x at B', ans: xB, solve: `${I} ÷ ${2 * P2} = ${n(xB)}`, why: `At B she buys ${n(xB)} X.` },
            { title: 'Income effect', goal: 'Change in X because the price cut made her richer (D → B).', formula: 'IE = x<sub>B</sub> − x<sub>D</sub>', plug: `${R(6, xB)} − ${R(4, xD)}`, ask: 'Income effect', ans: xB - xD, solve: `${n(xB)} − ${n(xD)} = ${n(xB - xD)}`, why: `Positive → X is a normal good. Total change = ${n(xD - xA)} + ${n(xB - xD)} = ${n(xB - xA)} = x<sub>B</sub> − x<sub>A</sub> ✓` },
          ],
          end: 'A (old) → D (old happiness, new prices) = substitution effect. D → B (new) = income effect. They add up to the total.',
        };
      } },
    { ch: 'ch4', title: 'Adding up market demand', blurb: 'Two buyers\' demand curves → market quantity, and where the kink is.',
      make() {
        const k1 = ri(1, 3), c1 = ri(8, 16), k2 = ri(1, 3), c2 = c1 + ri(3, 8), A1 = k1 * c1, A2 = k2 * c2, P = ri(2, c1 - 2);
        const q1 = A1 - k1 * P, q2 = A2 - k2 * P;
        const { g, list } = kit([['A1', 'Ann\'s intercept', A1, '', 'what Ann buys if the price were 0'], ['k1', 'Ann\'s slope', k1, '', 'units Ann drops per $1 price rise'], ['A2', 'Bob\'s intercept', A2, '', 'what Bob buys at a price of 0'], ['k2', 'Bob\'s slope', k2, '', 'units Bob drops per $1'], ['P', 'P', P, '$', 'the market price']]);
        return {
          v: { A1, k1, A2, k2, c1, c2, P, q1, q2 },
          setup: `<p>Ann's demand: <b>Q = ${g.A1} − ${g.k1}P</b>. Bob's demand: <b>Q = ${g.A2} − ${g.k2}P</b>. The price is ${g.P}. What is the market quantity demanded, and where does the market demand curve kink?</p>`,
          givens: list,
          steps: [
            { title: 'Ann\'s quantity', goal: 'Plug the price into Ann\'s demand.', formula: 'Q<sub>Ann</sub> = A<sub>1</sub> − k<sub>1</sub> × P', plug: `${g.A1} − ${g.k1} × ${g.P}`, ask: 'Ann buys', ans: q1, solve: `${A1} − ${k1 * P} = ${q1}`, why: '' },
            { title: 'Bob\'s quantity', goal: 'Same for Bob.', formula: 'Q<sub>Bob</sub> = A<sub>2</sub> − k<sub>2</sub> × P', plug: `${g.A2} − ${g.k2} × ${g.P}`, ask: 'Bob buys', ans: q2, solve: `${A2} − ${k2 * P} = ${q2}`, why: '' },
            { title: 'Market quantity', goal: 'Market demand adds QUANTITIES at the same price (a horizontal sum). Never add prices.', formula: 'Q<sub>market</sub> = Q<sub>Ann</sub> + Q<sub>Bob</sub>', plug: `${R(1, q1)} + ${R(2, q2)}`, ask: 'Market quantity', ans: q1 + q2, solve: `${q1} + ${q2} = ${q1 + q2}`, why: `At $${P} the market buys ${q1 + q2}.` },
            { title: 'Where the market curve kinks', goal: 'Ann stops buying when her quantity reaches 0. Above that price, market demand is Bob alone, so the market curve bends there.', formula: '0 = A<sub>1</sub> − k<sub>1</sub>P → P = A<sub>1</sub> ÷ k<sub>1</sub>', plug: `${g.A1} ÷ ${g.k1}`, ask: 'Kink price', pre: '$', ans: c1, solve: `${A1} ÷ ${k1} = $${c1}`, why: `Above $${c1} only Bob buys; below it both do.` },
          ],
          end: 'Add quantities at each price. The curve kinks at the price where one buyer drops out (their choke price).',
        };
      } },
    { ch: 'ch4', title: 'Consumer surplus and a price cut', blurb: 'Triangle under demand above the price, before and after.',
      make() {
        let b, Q0, P0, a, dQ, P1;
        do { b = pick([1, 2, 3, 4]); Q0 = ri(4, 15) * 2; P0 = ri(2, 20); a = P0 + b * Q0; dQ = ri(1, 5) * 2; P1 = P0 - b * dQ; } while (P1 <= 0);
        const Q1 = Q0 + dQ, cs0 = 0.5 * Q0 * (a - P0), cs1 = 0.5 * Q1 * (a - P1);
        const { g, list } = kit([['a', 'a', a, '$', 'choke price: the most anyone would pay (where Q = 0)'], ['b', 'b', b, '', 'slope: how much the price falls per extra unit'], ['P0', 'old P', P0, '$', 'price before'], ['P1', 'new P', P1, '$', 'price after the cut']]);
        return {
          v: { a, b, P0, P1, Q0, Q1, cs0, cs1 },
          setup: `<p>Market demand is <b>P = ${g.a} − ${g.b}Q</b>. The price is ${g.P0}, then falls to ${g.P1}. How much does consumer surplus rise?</p>`,
          givens: list,
          steps: [
            { title: 'Quantity at the old price', goal: 'Read the quantity off the demand curve: solve P = a − bQ for Q.', formula: 'Q = (a − P) ÷ b', plug: `(${g.a} − ${g.P0}) ÷ ${g.b}`, ask: 'Old quantity', ans: Q0, solve: `${a - P0} ÷ ${b} = ${Q0}`, why: '' },
            { title: 'Consumer surplus at the old price', goal: 'CS is the triangle between the demand curve and the price line. Base = quantity bought; height = choke price − price paid.', formula: 'CS = ½ × Q × (a − P)', plug: `½ × ${R(1, Q0)} × (${g.a} − ${g.P0})`, ask: 'Old CS', pre: '$', ans: cs0, solve: `½ × ${Q0} × ${a - P0} = $${n(cs0)}`, why: '' },
            { title: 'Quantity at the new price', goal: 'Same formula with the new price.', formula: 'Q = (a − P) ÷ b', plug: `(${g.a} − ${g.P1}) ÷ ${g.b}`, ask: 'New quantity', ans: Q1, solve: `${a - P1} ÷ ${b} = ${Q1}`, why: '' },
            { title: 'Consumer surplus at the new price', goal: 'Bigger triangle: more units and a bigger gap between willingness to pay and price.', formula: 'CS = ½ × Q × (a − P)', plug: `½ × ${R(3, Q1)} × (${g.a} − ${g.P1})`, ask: 'New CS', pre: '$', ans: cs1, solve: `½ × ${Q1} × ${a - P1} = $${n(cs1)}`, why: '' },
            { title: 'The gain', goal: 'New CS − old CS.', formula: 'ΔCS = CS<sub>new</sub> − CS<sub>old</sub>', plug: `${R(4, cs1, '$')} − ${R(2, cs0, '$')}`, ask: 'Change in CS', pre: '$', ans: cs1 - cs0, solve: `${n(cs1)} − ${n(cs0)} = $${n(cs1 - cs0)}`, why: `Check with areas: rectangle (old buyers save $${P0 - P1} on ${Q0} units = $${(P0 - P1) * Q0}) + triangle (new buyers: ½ × ${P0 - P1} × ${dQ} = $${n(0.5 * (P0 - P1) * dQ)}) ✓` },
          ],
          end: 'CS = ½ × Q × (choke price − P). A price cut adds a rectangle for old buyers and a triangle for new ones.',
        };
      } },

    /* ================= Chapter 6 ================= */
    { ch: 'ch6', title: 'MPL and APL from a production function', blurb: 'Output, marginal product and average product with capital fixed.',
      make() {
        const m = ri(12, 24), L0 = ri(2, Math.floor(m / 2) - 2), q = (L) => m * L - L * L, q0 = q(L0), q1 = q(L0 + 1), mpl = q1 - q0, apl = q1 / (L0 + 1);
        const { g, list } = kit([['m', 'number in front of L', m, '', 'from q = mL − L²'], ['L0', 'L', L0, '', 'workers now']]);
        return {
          v: { m, L0, q0, q1, mpl, apl },
          setup: `<p>Capital is fixed and output is <b>q = ${g.m}L − L²</b>. The firm has ${g.L0} workers and is thinking about hiring one more.</p>`,
          givens: list,
          steps: [
            { title: 'Output with the current workers', goal: 'Plug L into the production function.', formula: 'q = m × L − L²', plug: `${g.m} × ${g.L0} − ${g.L0}²`, ask: 'Output now', ans: q0, solve: `${m * L0} − ${L0 * L0} = ${q0}`, why: '' },
            { title: 'Output with one more worker', goal: 'Plug in L + 1.', formula: 'q = m × (L + 1) − (L + 1)²', plug: `${g.m} × ${L0 + 1} − ${L0 + 1}²`, ask: 'Output with one more worker', ans: q1, solve: `${m * (L0 + 1)} − ${(L0 + 1) ** 2} = ${q1}`, why: '' },
            { title: 'Marginal product of the new worker', goal: 'MPL = how much output the extra worker adds.', formula: 'MPL = Δq ÷ ΔL', plug: `(${R(2, q1)} − ${R(1, q0)}) ÷ 1`, ask: 'MPL', ans: mpl, solve: `${q1} − ${q0} = ${mpl}`, why: `Worker #${L0 + 1} adds ${mpl} units.` },
            { title: 'Average product', goal: 'APL = output per worker.', formula: 'APL = q ÷ L', plug: `${R(2, q1)} ÷ ${L0 + 1}`, ask: 'APL', ans: apl, solve: `${q1} ÷ ${L0 + 1} = ${n(apl)}`, why: mpl < apl ? `MPL (${mpl}) < APL (${n(apl)}): the new worker is below average, so APL falls.` : `MPL (${mpl}) > APL (${n(apl)}): the new worker is above average, so APL rises.` },
          ],
          end: 'MPL = Δq/ΔL (the extra worker), APL = q/L (the average worker). Each worker here adds 2 less than the last: diminishing returns, because capital is fixed.',
        };
      } },
    { ch: 'ch6', title: 'Cobb–Douglas: MRTS and returns to scale', blurb: 'q = ALᵃKᵇ: the slope of the isoquant and what doubling inputs does.',
      make() {
        const [a, b] = pick([[0.5, 0.5], [0.25, 0.75], [0.75, 0.25], [0.4, 0.6], [0.3, 0.3], [0.6, 0.6], [0.2, 0.8], [0.5, 0.25]]);
        const A = pick([1, 2, 4, 10]), L = ri(2, 12), K = ri(2, 16), mrts = (a / b) * (K / L), sum = a + b, mult = Math.pow(2, sum);
        const { g, list } = kit([['A', 'A', A, '', 'technology level (doesn\'t affect MRTS)'], ['a', 'a', a, '', 'power on L'], ['b', 'b', b, '', 'power on K'], ['L', 'L', L, '', 'workers'], ['K', 'K', K, '', 'capital']]);
        return {
          v: { a, b, A, L, K, mrts, sum },
          setup: `<p>Production is <b>q = ${g.A}L<sup>${g.a}</sup>K<sup>${g.b}</sup></b>. The firm uses L = ${g.L} and K = ${g.K}. Find the MRTS and the returns to scale.</p>`,
          givens: list,
          steps: [
            { title: 'MRTS at this input mix', goal: 'MRTS = how much capital one more worker can replace and keep output the same = MPL/MPK. For Cobb–Douglas this simplifies to (a/b)(K/L); A cancels.', formula: 'MRTS = (a ÷ b) × (K ÷ L)', plug: `(${g.a} ÷ ${g.b}) × (${g.K} ÷ ${g.L})`, ask: 'MRTS', ans: mrts, solve: `${n(a / b)} × ${n(K / L)} = ${n(mrts)}`, why: `One more worker can replace about ${n(mrts)} units of capital.` },
            { title: 'Add the powers', goal: 'Returns to scale depend only on a + b.', formula: 'a + b', plug: `${g.a} + ${g.b}`, ask: 'a + b', ans: sum, solve: `${n(sum)}`, why: sum > 1 ? 'More than 1 → increasing returns to scale.' : sum === 1 ? 'Exactly 1 → constant returns to scale.' : 'Less than 1 → decreasing returns to scale.' },
            { title: 'What doubling every input does', goal: 'Multiply L and K by 2: output is multiplied by 2 to the power (a + b).', formula: 'output multiplier = 2<sup>a + b</sup>', plug: `2<sup>${R(2, sum)}</sup>`, ask: 'Output is multiplied by', ans: mult, solve: `2<sup>${n(sum)}</sup> = ${n(mult)}`, why: `Doubling inputs ${mult > 2.001 ? 'more than doubles' : mult < 1.999 ? 'less than doubles' : 'exactly doubles'} output.` },
          ],
          end: 'MRTS = (a/b)(K/L). Returns to scale: a + b compared with 1.',
        };
      } },

    /* ================= Chapter 7 ================= */
    { ch: 'ch7', title: 'Short-run cost table', blurb: 'TC, AFC, AVC, ATC and MC from fixed and variable cost.',
      make() {
        const FC = ri(2, 10) * 10, q = ri(3, 9), avc = ri(5, 30), VC = avc * q, mc = avc + ri(2, 20), VC2 = VC + mc, TC = FC + VC;
        const { g, list } = kit([['FC', 'FC', FC, '$', 'fixed cost: paid no matter how much you make'], ['q', 'q', q, '', 'units made'], ['VC', 'VC', VC, '$', 'variable cost at q'], ['VC2', 'VC at q + 1', VC2, '$', 'variable cost for one more unit']]);
        return {
          v: { FC, q, avc, VC, mc, VC2, TC },
          setup: `<p>Fixed cost is ${g.FC}. Making ${g.q} units costs ${g.VC} in variable cost; making ${q + 1} units costs ${g.VC2}. Fill in the cost table.</p>`,
          givens: list,
          steps: [
            { title: 'Total cost', goal: 'Total cost = what you pay no matter what (FC) + what grows with output (VC).', formula: 'TC = FC + VC', plug: `${g.FC} + ${g.VC}`, ask: 'TC', pre: '$', ans: TC, solve: `$${TC}`, why: '' },
            { title: 'Average fixed cost', goal: 'Fixed cost spread over each unit.', formula: 'AFC = FC ÷ q', plug: `${g.FC} ÷ ${g.q}`, ask: 'AFC', pre: '$', ans: FC / q, solve: `${FC} ÷ ${q} = $${n(FC / q)}`, why: 'AFC always falls as q rises (same FC, more units).' },
            { title: 'Average variable cost', goal: 'Variable cost per unit.', formula: 'AVC = VC ÷ q', plug: `${g.VC} ÷ ${g.q}`, ask: 'AVC', pre: '$', ans: avc, solve: `${VC} ÷ ${q} = $${avc}`, why: '' },
            { title: 'Average total cost', goal: 'Total cost per unit. Two ways: TC ÷ q, or AVC + AFC.', formula: 'ATC = TC ÷ q', plug: `${R(1, TC, '$')} ÷ ${g.q}`, ask: 'ATC', pre: '$', ans: TC / q, solve: `${TC} ÷ ${q} = $${n(TC / q)} (= ${avc} + ${n(FC / q)} ✓)`, why: '' },
            { title: 'Marginal cost of the next unit', goal: 'MC = extra cost of ONE more unit. FC doesn\'t change, so only VC matters.', formula: 'MC = VC(q + 1) − VC(q)', plug: `${g.VC2} − ${g.VC}`, ask: 'MC', pre: '$', ans: mc, solve: `$${mc}`, why: mc > TC / q ? `MC ($${mc}) > ATC ($${n(TC / q)}): the next unit pulls the average UP.` : `MC ($${mc}) < ATC ($${n(TC / q)}): the next unit pulls the average DOWN.` },
          ],
          end: 'TC = FC + VC. Divide by q for averages. MC = change in TC (or VC) for one more unit.',
        };
      } },
    { ch: 'ch7', title: 'From productivity to cost', blurb: 'MC = W/MPL and AVC = W/APL.',
      make() {
        const W = pick([12, 15, 18, 20, 24, 30, 36]), mpl = pick([2, 3, 4, 5, 6]), apl = mpl + pick([1, 2, 3, 4]);
        const { g, list } = kit([['W', 'W', W, '$', 'wage per hour'], ['MPL', 'MPL', mpl, '', 'extra units the next worker-hour makes'], ['APL', 'APL', apl, '', 'average units per worker-hour']]);
        return {
          v: { W, mpl, apl },
          setup: `<p>Workers earn ${g.W} an hour. The next worker-hour adds MPL = ${g.MPL} units; on average each worker-hour makes APL = ${g.APL} units. Find MC and AVC.</p>`,
          givens: list,
          steps: [
            { title: 'Marginal cost', goal: 'One more hour of labour costs W and makes MPL extra units. So each extra unit costs W ÷ MPL.', formula: 'MC = W ÷ MPL', plug: `${g.W} ÷ ${g.MPL}`, ask: 'MC', pre: '$', ans: W / mpl, solve: `$${n(W / mpl)}`, why: '' },
            { title: 'Average variable cost', goal: 'Same idea with the average worker: AVC = W ÷ APL.', formula: 'AVC = W ÷ APL', plug: `${g.W} ÷ ${g.APL}`, ask: 'AVC', pre: '$', ans: W / apl, solve: `$${n(W / apl)}`, why: '' },
            { title: 'If workers became twice as productive', goal: 'MPL doubles, so each unit needs half the labour.', formula: 'MC = W ÷ (2 × MPL)', plug: `${g.W} ÷ (2 × ${g.MPL})`, ask: 'New MC', pre: '$', ans: W / (2 * mpl), solve: `${W} ÷ ${2 * mpl} = $${n(W / (2 * mpl))}`, why: 'Higher productivity → lower cost. Diminishing MPL → rising MC.' },
          ],
          end: 'Cost per unit = wage ÷ units per hour: MC = W/MPL, AVC = W/APL.',
        };
      } },
    { ch: 'ch7', title: 'Cheapest mix of labour and capital', blurb: 'q = LK: use MRTS = W/R to find L, K and the minimum cost.',
      make() {
        const r = pick([1, 2, 3, 4]), L = ri(2, 10), K = r * L, q = L * K, Rr = ri(1, 6), W = r * Rr, C = W * L + Rr * K;
        const { g, list } = kit([['W', 'W', W, '$', 'wage (price of labour)'], ['R', 'R', Rr, '$', 'rental rate (price of capital)'], ['q', 'q', q, '', 'output the firm must make']]);
        return {
          v: { r, L, K, q, Rr, W, C },
          setup: `<p>Production is <b>q = LK</b>, so MPL = K, MPK = L and MRTS = K/L. The wage is ${g.W}, the rental rate of capital is ${g.R}, and the firm must make q = ${g.q}. Find the cheapest L and K.</p>`,
          givens: list,
          steps: [
            { title: 'The cost-minimizing rule', goal: 'The cheapest mix is where the isoquant is tangent to the isocost: MRTS = W/R. Here MRTS = K/L, so K/L must equal W/R.', formula: 'K ÷ L = W ÷ R', plug: `${g.W} ÷ ${g.R}`, ask: 'K/L ratio', ans: r, solve: `${W} ÷ ${Rr} = ${r}, so K = ${r}L`, why: `Use ${r} unit${r > 1 ? 's' : ''} of capital per worker.` },
            { title: 'Workers', goal: `Put K = ${r}L into q = LK: L × ${r}L = q, so ${r}L² = q and L = √(q ÷ ${r}).`, formula: 'L = √(q ÷ (K/L))', plug: `√(${g.q} ÷ ${R(1, r)})`, ask: 'L', ans: L, solve: `√${q / r} = ${L}`, why: '' },
            { title: 'Capital', goal: 'Use the ratio from step 1.', formula: 'K = (K/L) × L', plug: `${R(1, r)} × ${R(2, L)}`, ask: 'K', ans: K, solve: `${K}`, why: `Check: L × K = ${L} × ${K} = ${q} ✓` },
            { title: 'Minimum cost', goal: 'Cost = wage × workers + rental rate × capital.', formula: 'C = W × L + R × K', plug: `${g.W} × ${R(2, L)} + ${g.R} × ${R(3, K)}`, ask: 'Total cost', pre: '$', ans: C, solve: `${W * L} + ${Rr * K} = $${C}`, why: `Check the rule: MPL/W = ${K}/${W} = ${n(K / W)} and MPK/R = ${L}/${Rr} = ${n(L / Rr)}. Equal, so no cheaper mix exists ✓` },
          ],
          end: 'Set MRTS = W/R to get the ratio, plug it into the production function, then cost = WL + RK.',
        };
      } },
    { ch: 'ch7', title: 'Accounting vs economic profit', blurb: 'Subtract the opportunity costs the accountant leaves out.',
      make() {
        const rev = ri(20, 60) * 10000, exp = Math.round(rev * (ri(40, 75) / 100) / 1000) * 1000, sal = ri(3, 8) * 10000, sav = ri(2, 10) * 10000, rate = pick([3, 4, 5, 6]);
        const acc = rev - exp, imp = sal + sav * rate / 100, eco = acc - imp;
        const { g, list } = kit([['rev', 'revenue', rev, '$', 'money coming in'], ['exp', 'explicit costs', exp, '$', 'bills actually paid'], ['sal', 'forgone salary', sal, '$', 'what the owner could earn elsewhere'], ['sav', 'savings', sav, '$', 'owner\'s money tied up in the business'], ['rate', 'interest rate', rate, '%', 'what the savings could earn elsewhere']]);
        return {
          v: { rev, exp, sal, sav, rate, acc, imp, eco },
          setup: `<p>Sam's shop takes in ${g.rev} a year and pays ${g.exp} in explicit costs. Sam gave up a ${g.sal} salary to run it and put in ${g.sav} of savings that could earn ${g.rate}. Find accounting and economic profit.</p>`,
          givens: list,
          steps: [
            { title: 'Accounting profit', goal: 'What an accountant sees: revenue minus the bills actually paid.', formula: 'accounting profit = revenue − explicit costs', plug: `${g.rev} − ${g.exp}`, ask: 'Accounting profit', pre: '$', ans: acc, solve: `$${n(acc)}`, why: '' },
            { title: 'Implicit (opportunity) costs', goal: 'What Sam gives up by running the shop: the salary elsewhere plus the interest the savings could earn.', formula: 'implicit = forgone salary + rate × savings', plug: `${g.sal} + ${g.rate} × ${g.sav}`, ask: 'Implicit costs', pre: '$', ans: imp, solve: `${n(sal)} + ${n(sav * rate / 100)} = $${n(imp)}`, why: '' },
            { title: 'Economic profit', goal: 'Economists subtract the opportunity costs too.', formula: 'economic profit = accounting profit − implicit costs', plug: `${R(1, acc, '$')} − ${R(2, imp, '$')}`, ask: 'Economic profit', pre: '$', ans: eco, solve: `${money(eco)}`, why: eco >= 0 ? 'Positive: Sam does better here than in the next best option.' : 'Negative: Sam would earn more working elsewhere and investing the savings.' },
          ],
          end: 'Economic profit = accounting profit − implicit costs. It\'s always the smaller number.',
        };
      } },

    /* ================= Chapter 8 ================= */
    { ch: 'ch8', title: 'Competitive firm: output and profit', blurb: 'TC = FC + bq²: set P = MC, then profit and the shutdown check.',
      make() {
        const b = pick([0.5, 1, 2]), q = ri(3, 15), P = 2 * b * q, FC = ri(1, 12) * 10, TR = P * q, VC = b * q * q, TC = FC + VC, pi = TR - TC;
        const { g, list } = kit([['FC', 'FC', FC, '$', 'fixed cost (the number alone in TC)'], ['b', 'b', b, '', 'number in front of q² in TC'], ['MCk', 'MC slope', 2 * b, '', 'MC = (this) × q'], ['P', 'P', P, '$', 'market price (= MR for a price taker)']]);
        return {
          v: { b, q, P, FC, TR, VC, TC, pi },
          setup: `<p>A price-taking firm has <b>TC = ${g.FC} + ${g.b}q²</b>, so <b>MC = ${g.MCk}q</b>. The market price is ${g.P}. How much does it make, and what is its profit?</p>`,
          givens: list,
          steps: [
            { title: 'Output: set P = MC', goal: 'A price taker sells every unit at P (MR = P). It keeps producing until the next unit costs more than P, so it stops where P = MC.', formula: `P = ${n(2 * b)}q → q = P ÷ ${n(2 * b)}`, plug: `${g.P} ÷ ${g.MCk}`, ask: 'q', ans: q, solve: `${P} ÷ ${n(2 * b)} = ${q}`, why: '' },
            { title: 'Total revenue', goal: 'Price × quantity.', formula: 'TR = P × q', plug: `${g.P} × ${R(1, q)}`, ask: 'TR', pre: '$', ans: TR, solve: `$${n(TR)}`, why: '' },
            { title: 'Total cost', goal: 'Plug q into the TC formula.', formula: `TC = FC + b × q²`, plug: `${g.FC} + ${g.b} × ${R(1, q)}²`, ask: 'TC', pre: '$', ans: TC, solve: `${FC} + ${n(VC)} = $${n(TC)}`, why: '' },
            { title: 'Profit', goal: 'Revenue minus cost. Negative means a loss.', formula: 'π = TR − TC', plug: `${R(2, TR, '$')} − ${R(3, TC, '$')}`, ask: 'Profit', pre: '$', ans: pi, solve: `${money(pi)}`, why: '' },
            { title: 'Shutdown check: AVC', goal: 'If P is below AVC, the firm can\'t even cover its variable costs and should shut down. AVC = VC ÷ q = b × q.', formula: 'AVC = b × q', plug: `${g.b} × ${R(1, q)}`, ask: 'AVC', pre: '$', ans: b * q, solve: `$${n(b * q)}`, why: pi >= 0 ? `Profit is positive, so it clearly produces.` : `A loss, but P ($${P}) > AVC ($${n(b * q)}): producing loses ${money(-pi)}, less than the $${FC} it would lose by shutting down. Keep operating.` },
          ],
          end: 'q from P = MC → profit = TR − TC (or (P − ATC) × q) → compare P with AVC to decide whether to operate.',
        };
      } },
    { ch: 'ch8', title: 'Operate or shut down?', blurb: 'Given P, ATC and AVC at the best q: profit, fixed cost, and the decision.',
      make() {
        const q = ri(5, 30) * 10, avc = ri(6, 30), atc = avc + ri(2, 10), P = pick([avc + ri(1, atc - avc - 1), avc - ri(1, 4), atc + ri(1, 5)]);
        const pi = (P - atc) * q, FC = (atc - avc) * q;
        const { g, list } = kit([['P', 'P', P, '$', 'market price'], ['q', 'q', q, '', 'output where P = MC'], ['ATC', 'ATC', atc, '$', 'average total cost at q'], ['AVC', 'AVC', avc, '$', 'average variable cost at q']]);
        return {
          v: { q, avc, atc, P, pi, FC },
          setup: `<p>The price is ${g.P}. At the output where P = MC, q = ${g.q}, ATC = ${g.ATC} and AVC = ${g.AVC}. Should the firm produce or shut down?</p>`,
          givens: list,
          steps: [
            { title: 'Profit if it produces', goal: 'Profit per unit (P − ATC) times the number of units.', formula: 'π = (P − ATC) × q', plug: `(${g.P} − ${g.ATC}) × ${g.q}`, ask: 'Profit if it produces', pre: '$', ans: pi, solve: `${P - atc} × ${q} = ${money(pi)}`, why: '' },
            { title: 'Fixed cost', goal: 'ATC = AVC + AFC, so the gap ATC − AVC is the fixed cost per unit. Times q gives FC.', formula: 'FC = (ATC − AVC) × q', plug: `(${g.ATC} − ${g.AVC}) × ${g.q}`, ask: 'FC', pre: '$', ans: FC, solve: `${atc - avc} × ${q} = $${n(FC)}`, why: '' },
            { title: 'Profit if it shuts down', goal: 'Shutting down means q = 0 and no variable cost, but it still pays the fixed cost.', formula: 'π<sub>shut down</sub> = −FC', plug: `−${R(2, FC, '$')}`, ask: 'Profit if it shuts down', pre: '$', ans: -FC, solve: `−$${n(FC)}`, why: pi >= 0 ? 'Producing gives a profit, so produce.' : P >= avc ? `Producing loses ${money(-pi)}, less than ${money(FC)}. Keep operating (P ≥ AVC).` : `Producing loses ${money(-pi)}, more than ${money(FC)}. Shut down (P < AVC).` },
          ],
          end: 'Compare the loss from producing with FC. Shortcut: operate if P ≥ AVC, shut down if P < AVC.',
        };
      } },
    { ch: 'ch8', title: 'Long-run competitive equilibrium', blurb: 'Min ATC sets the price; demand sets how many firms there are.',
      make() {
        const b = pick([1, 2, 0.5]), qs = ri(2, 10) * (b === 0.5 ? 2 : 1), F = b * qs * qs, Ps = 2 * b * qs, nF = ri(20, 200), Q = nF * qs, k = ri(2, 20), A = Q + k * Ps;
        const { g, list } = kit([['F', 'F', F, '$', 'fixed cost in each firm\'s TC'], ['b', 'b', b, '', 'number in front of q²'], ['A', 'demand intercept', A, '', 'market Q at a price of 0'], ['k', 'demand slope', k, '', 'units lost per $1']]);
        return {
          v: { b, qs, F, Ps, nF, Q, k, A },
          setup: `<p>Every firm has <b>TC = ${g.F} + ${g.b}q²</b>, so ATC = F/q + bq. Market demand is <b>Q = ${g.A} − ${g.k}P</b>. Find the long-run equilibrium.</p>`,
          givens: list,
          steps: [
            { title: 'Output per firm at minimum ATC', goal: 'In the long run, entry and exit push the price to the bottom of ATC. ATC = F/q + bq is lowest where the two parts are equal: F/q = bq, so q² = F/b.', formula: 'q* = √(F ÷ b)', plug: `√(${g.F} ÷ ${g.b})`, ask: 'q*', ans: qs, solve: `√${n(F / b)} = ${qs}`, why: '' },
            { title: 'Long-run price = minimum ATC', goal: 'Plug q* into ATC.', formula: 'P = F ÷ q* + b × q*', plug: `${g.F} ÷ ${R(1, qs)} + ${g.b} × ${R(1, qs)}`, ask: 'Long-run price', pre: '$', ans: Ps, solve: `${n(F / qs)} + ${n(b * qs)} = $${n(Ps)}`, why: 'At this price every firm earns zero economic profit.' },
            { title: 'Market quantity', goal: 'How much buyers want at that price.', formula: 'Q = A − k × P', plug: `${g.A} − ${g.k} × ${R(2, Ps, '$')}`, ask: 'Market Q', ans: Q, solve: `${n(A)} − ${n(k * Ps)} = ${n(Q)}`, why: '' },
            { title: 'Number of firms', goal: 'Each firm makes q*, so divide the market quantity by q*.', formula: 'n = Q ÷ q*', plug: `${R(3, Q)} ÷ ${R(1, qs)}`, ask: 'Number of firms', ans: nF, solve: `${nF}`, why: 'More demand would mean more firms, not a higher long-run price.' },
          ],
          end: 'Long run: P = min ATC (find q* first), Q from demand, n = Q ÷ q*.',
        };
      } },

    /* ================= Chapter 10 ================= */
    { ch: 'ch10', title: 'Monopoly: the full exam question', blurb: 'Demand Q = A − kP and constant MC: invert, MR, Q, P, profit, Lerner, elasticity, DWL.',
      make() {
        const k = pick([1, 2, 3, 4, 5]), c = ri(2, 20) * 2, a = c + 2 * ri(5, 40), A = k * a, FC = pick([0, 0, 50, 100, 200]);
        const b = 1 / k, bs = k === 1 ? '1' : `1/${k}`, bsP = k === 1 ? '1' : `(1/${k})`, b2s = k === 1 ? '2' : `2/${k}`, Q = (a - c) / (2 * b), P = (a + c) / 2, pi = (P - c) * Q - FC, L = (P - c) / P, E = -k * P / Q, Qc = (a - c) / b, dwl = 0.5 * (Qc - Q) * (P - c);
        const { g, list } = kit([['A', 'A', A, '', 'quantity demanded at a price of 0'], ['k', 'k', k, '', 'number in front of P in demand'], ['c', 'MC', c, '$', 'marginal cost (constant)'], ['FC', 'FC', FC, '$', 'fixed cost']]);
        return {
          v: { k, c, a, A, FC, b, Q, P, pi, L, E, Qc, dwl },
          setup: `<p>A monopolist faces demand <b>Q = ${g.A} − ${g.k}P</b>. Marginal cost is constant at ${g.c} and fixed cost is ${g.FC}. Find the monopoly output, price, profit, Lerner index, elasticity and deadweight loss.</p>`,
          givens: list,
          steps: [
            { title: 'Inverse demand: the intercept a', goal: 'Monopoly formulas need demand with P alone on the left: P = a − bQ. Start from Q = A − kP and divide everything by k: P = A/k − Q/k. So a = A ÷ k.', formula: 'a = A ÷ k', plug: `${g.A} ÷ ${g.k}`, ask: 'a', ans: a, solve: `${A} ÷ ${k} = ${a}`, why: `a = $${a} is the highest price anyone would pay.` },
            { title: 'Inverse demand: the slope b', goal: 'The number in front of Q after dividing by k.', formula: 'b = 1 ÷ k', plug: `1 ÷ ${g.k}`, ask: 'b (decimal or fraction)', ans: b, solve: `b = ${bs}${k > 1 ? ' (≈ ' + n(b) + '; keep the fraction so later steps are exact)' : ''}`, why: `Inverse demand: P = ${a} − (${bs})Q. MR has the same intercept and double the slope: MR = ${a} − (${b2s})Q.` },
            { title: 'Monopoly output: MR = MC', goal: 'The monopolist produces until the extra revenue from one more unit (MR) equals its extra cost (MC). MR = a − 2bQ.', formula: 'a − 2bQ = MC → Q = (a − MC) ÷ (2b)', plug: `(${R(1, a)} − ${g.c}) ÷ (2 × ${R(2, b, '', bsP)})`, ask: 'Monopoly Q', ans: Q, solve: `${a - c} ÷ (${b2s}) = ${n(Q)}`, why: '' },
            { title: 'Monopoly price: read it off DEMAND', goal: 'The price is the most buyers will pay for that quantity: plug Q into the demand curve, not MR or MC. Shortcut: P = ½(a + MC).', formula: 'P = a − b × Q', plug: `${R(1, a)} − ${R(2, b, '', bsP)} × ${R(3, Q)}`, ask: 'Monopoly P', pre: '$', ans: P, solve: `${a} − ${n(b * Q)} = $${n(P)} (= ½(${a} + ${c}) ✓)`, why: '' },
            { title: 'Profit', goal: 'Profit per unit (P − MC, since ATC = MC when MC is constant) times units, minus fixed cost.', formula: 'π = (P − MC) × Q − FC', plug: `(${R(4, P, '$')} − ${g.c}) × ${R(3, Q)} − ${g.FC}`, ask: 'Profit', pre: '$', ans: pi, solve: `${n(P - c)} × ${n(Q)} − ${FC} = ${money(pi)}`, why: '' },
            { title: 'Lerner index (market power)', goal: 'How far price is above MC, as a share of the price. 0 = no market power.', formula: 'L = (P − MC) ÷ P', plug: `(${R(4, P, '$')} − ${g.c}) ÷ ${R(4, P, '$')}`, ask: 'Lerner index', ans: L, solve: `${n(P - c)} ÷ ${n(P)} = ${n(L)}`, why: `The markup is ${n(L * 100)}% of the price.` },
            { title: 'Elasticity at the optimum', goal: 'E = (ΔQ/ΔP) × (P/Q). In Q = A − kP, ΔQ/ΔP = −k.', formula: 'E = −k × P ÷ Q', plug: `−${g.k} × ${R(4, P, '$')} ÷ ${R(3, Q)}`, ask: 'Elasticity (negative)', ans: E, solve: `${n(E)}`, why: `Check: −1/E = ${n(-1 / E)} = the Lerner index ✓. |E| > 1, as it always is at a monopoly optimum.` },
            { title: 'Competitive quantity', goal: 'If the market were competitive, P would equal MC. Set the demand price equal to MC.', formula: 'a − bQ = MC → Q<sub>c</sub> = (a − MC) ÷ b', plug: `(${R(1, a)} − ${g.c}) ÷ ${R(2, b, '', bsP)}`, ask: 'Competitive Q', ans: Qc, solve: `${n(Qc)}`, why: `Twice the monopoly output (${n(Q)}).` },
            { title: 'Deadweight loss', goal: 'The triangle of trades that don\'t happen: base = units lost (Q<sub>c</sub> − Q<sub>m</sub>), height = gap between price and MC at Q<sub>m</sub>.', formula: 'DWL = ½ × (Q<sub>c</sub> − Q<sub>m</sub>) × (P<sub>m</sub> − MC)', plug: `½ × (${R(8, Qc)} − ${R(3, Q)}) × (${R(4, P, '$')} − ${g.c})`, ask: 'DWL', pre: '$', ans: dwl, solve: `½ × ${n(Qc - Q)} × ${n(P - c)} = $${n(dwl)}`, why: '' },
          ],
          end: 'Invert demand → MR (double the slope) → MR = MC gives Q → P from demand → profit, Lerner, E → Q<sub>c</sub> from P = MC → DWL triangle.',
        };
      } },
    { ch: 'ch10', title: 'Monopoly with rising marginal cost', blurb: 'P = a − bQ and MC = mQ: no midpoint rule, use MR = MC.',
      make() {
        const b = pick([1, 2]), m = pick([1, 2, 3]), Q = ri(3, 15), a = (2 * b + m) * Q, P = a - b * Q, FC = ri(0, 10) * 10, TC = (m / 2) * Q * Q + FC, pi = P * Q - TC;
        const { g, list } = kit([['a', 'a', a, '', 'demand intercept'], ['b', 'b', b, '', 'demand slope'], ['m', 'MC slope', m, '', 'MC = (this) × Q'], ['FC', 'FC', FC, '$', 'fixed cost']]);
        return {
          v: { b, m, Q, a, P, FC, TC, pi },
          setup: `<p>Demand: <b>P = ${g.a} − ${g.b}Q</b>. Costs: <b>TC = ${n(m / 2)}Q² + ${g.FC}</b>, so <b>MC = ${g.m}Q</b>. Find Q, P and profit.</p>`,
          givens: list,
          steps: [
            { title: 'Write MR', goal: 'Same intercept as demand, double the slope. What number goes in front of Q in MR?', formula: 'MR = a − 2bQ', plug: `${g.a} − 2 × ${g.b}Q`, ask: 'Number in front of Q in MR', ans: 2 * b, solve: `MR = ${a} − ${2 * b}Q`, why: '' },
            { title: 'Output: MR = MC', goal: 'MC isn\'t constant here, so the midpoint rule doesn\'t work. Set MR equal to MC and solve.', formula: `a − 2bQ = mQ → Q = a ÷ (2b + m)`, plug: `${g.a} ÷ (${R(1, 2 * b)} + ${g.m})`, ask: 'Q', ans: Q, solve: `${a} ÷ ${2 * b + m} = ${Q}`, why: '' },
            { title: 'Price from demand', goal: 'Plug Q into the demand curve.', formula: 'P = a − bQ', plug: `${g.a} − ${g.b} × ${R(2, Q)}`, ask: 'P', pre: '$', ans: P, solve: `$${P}`, why: '' },
            { title: 'MC at that output', goal: 'Compare with the price to see the markup.', formula: 'MC = mQ', plug: `${g.m} × ${R(2, Q)}`, ask: 'MC', pre: '$', ans: m * Q, solve: `$${m * Q}`, why: `Markup: P − MC = $${P - m * Q}.` },
            { title: 'Profit', goal: 'Total revenue minus total cost.', formula: 'π = P × Q − (½mQ² + FC)', plug: `${R(3, P, '$')} × ${R(2, Q)} − (${n(m / 2)} × ${R(2, Q)}² + ${g.FC})`, ask: 'Profit', pre: '$', ans: pi, solve: `${P * Q} − ${n(TC)} = ${money(pi)}`, why: '' },
          ],
          end: 'With rising MC, always use MR = MC (no midpoint rule). Price still comes from demand.',
        };
      } },
    { ch: 'ch10', title: 'Price discrimination in two markets', blurb: 'Act as a monopolist in each market: the less elastic market pays more.',
      make() {
        const c = ri(2, 20) * 2, a1 = c + 2 * ri(15, 60), a2 = c + 2 * ri(5, 14);
        const P1 = (a1 + c) / 2, Q1 = a1 - P1, P2 = (a2 + c) / 2, Q2 = a2 - P2;
        const { g, list } = kit([['a1', 'a<sub>1</sub>', a1, '', 'market 1 demand intercept'], ['a2', 'a<sub>2</sub>', a2, '', 'market 2 demand intercept'], ['c', 'MC', c, '$', 'marginal cost (same in both)']]);
        return {
          v: { c, a1, a2, P1, Q1, P2, Q2 },
          setup: `<p>A publisher (MC = ${g.c}, no FC) sells in two markets and can stop resale. Market 1: <b>P = ${g.a1} − Q</b>. Market 2: <b>P = ${g.a2} − Q</b>. Find each market's price and compare elasticities.</p>`,
          givens: list,
          steps: [
            { title: 'Price in market 1', goal: 'With no resale, treat each market as its own monopoly. Linear demand + constant MC → midpoint rule.', formula: 'P<sub>1</sub> = ½(a<sub>1</sub> + MC)', plug: `½(${g.a1} + ${g.c})`, ask: 'P₁', pre: '$', ans: P1, solve: `$${P1}`, why: '' },
            { title: 'Quantity in market 1', goal: 'From market 1\'s demand: Q = a − P.', formula: 'Q<sub>1</sub> = a<sub>1</sub> − P<sub>1</sub>', plug: `${g.a1} − ${R(1, P1, '$')}`, ask: 'Q₁', ans: Q1, solve: `${Q1}`, why: '' },
            { title: 'Profit in market 1', goal: 'Profit per unit × units.', formula: 'π<sub>1</sub> = (P<sub>1</sub> − MC) × Q<sub>1</sub>', plug: `(${R(1, P1, '$')} − ${g.c}) × ${R(2, Q1)}`, ask: 'π₁', pre: '$', ans: (P1 - c) * Q1, solve: `$${n((P1 - c) * Q1)}`, why: '' },
            { title: 'Price in market 2', goal: 'Same rule for market 2.', formula: 'P<sub>2</sub> = ½(a<sub>2</sub> + MC)', plug: `½(${g.a2} + ${g.c})`, ask: 'P₂', pre: '$', ans: P2, solve: `$${P2}`, why: '' },
            { title: 'Elasticity in market 1', goal: 'For P = a − Q, ΔQ/ΔP = −1, so E = −P/Q.', formula: 'E<sub>1</sub> = −P<sub>1</sub> ÷ Q<sub>1</sub>', plug: `−${R(1, P1, '$')} ÷ ${R(2, Q1)}`, ask: 'E₁', ans: -P1 / Q1, solve: `${n(-P1 / Q1)}`, why: '' },
            { title: 'Elasticity in market 2', goal: 'Q<sub>2</sub> = a<sub>2</sub> − P<sub>2</sub> = ' + Q2 + '.', formula: 'E<sub>2</sub> = −P<sub>2</sub> ÷ Q<sub>2</sub>', plug: `−${R(4, P2, '$')} ÷ ${Q2}`, ask: 'E₂', ans: -P2 / Q2, solve: `${n(-P2 / Q2)}`, why: `Market 1 (|E| = ${n(P1 / Q1)}) is less elastic than market 2 (|E| = ${n(P2 / Q2)}), so it pays more.` },
          ],
          end: 'Price discrimination: MR = MC in each market separately. The less elastic market gets the higher price.',
        };
      } },
    { ch: 'ch10', title: 'Markup rule from elasticity', blurb: 'From E and MC to the Lerner index, P/MC and the price.',
      make() {
        const E = pick([-1.25, -1.5, -2, -2.5, -3, -4, -5]), MC = ri(2, 40) * 3, L = -1 / E, ratio = 1 / (1 + 1 / E);
        const { g, list } = kit([['E', 'E', E, '', 'price elasticity of demand at the optimum'], ['MC', 'MC', MC, '$', 'marginal cost']]);
        return {
          v: { E, MC, L, ratio },
          setup: `<p>At its profit-maximizing output a firm faces elasticity E = ${g.E}. Its marginal cost is ${g.MC}. What price does it charge?</p>`,
          givens: list,
          steps: [
            { title: 'Lerner index from elasticity', goal: 'At the profit max, the markup share of price equals −1 ÷ E.', formula: 'L = −1 ÷ E', plug: `−1 ÷ ${g.E}`, ask: 'Lerner index', ans: L, solve: `${n(L)}`, why: '' },
            { title: 'Price as a multiple of MC', goal: 'From MR = P(1 + 1/E) = MC. Careful: 1/E is negative.', formula: 'P ÷ MC = 1 ÷ (1 + 1/E)', plug: `1 ÷ (1 + 1/${g.E})`, ask: 'P/MC', ans: ratio, solve: `1 ÷ ${n(1 + 1 / E)} = ${n(ratio)}`, why: '' },
            { title: 'The price', goal: 'Multiply MC by the ratio.', formula: 'P = MC × (P/MC)', plug: `${g.MC} × ${R(2, ratio)}`, ask: 'Price', pre: '$', ans: MC * ratio, solve: `$${n(MC * ratio)}`, why: `Check: (P − MC)/P = ${n((MC * ratio - MC) / (MC * ratio))} = Lerner ✓` },
          ],
          end: 'Less elastic demand (E closer to −1) → bigger markup.',
        };
      } },

    /* ================= Chapter 12 ================= */
    { ch: 'ch12', title: 'Cartel and the temptation to cheat', blurb: 'Collude as a monopolist, split it, then see what cheating pays.',
      make() {
        const b = pick([1, 2, 3]), c = ri(2, 15) * 2, a = c + 8 * b * ri(3, 15);
        const Q = (a - c) / (2 * b), P = (a + c) / 2, each = Q / 2, piE = (P - c) * each, Rr = (a - c) / (2 * b), cheat = Rr - each / 2, P2 = a - b * (cheat + each), piC = (P2 - c) * cheat;
        const { g, list } = kit([['a', 'a', a, '', 'demand intercept'], ['b', 'b', b, '', 'demand slope'], ['c', 'MC', c, '$', 'each firm\'s marginal cost']]);
        return {
          v: { b, c, a, Q, P, each, piE, Rr, cheat, P2, piC },
          setup: `<p>Two identical firms face <b>P = ${g.a} − ${g.b}Q</b> with MC = ${g.c} each and no FC. They form a cartel and split output equally. Then firm 1 thinks about cheating.</p>`,
          givens: list,
          steps: [
            { title: 'Cartel price', goal: 'A cartel acts like one monopolist. Linear demand + constant MC → midpoint rule.', formula: 'P = ½(a + MC)', plug: `½(${g.a} + ${g.c})`, ask: 'Cartel P', pre: '$', ans: P, solve: `$${n(P)}`, why: '' },
            { title: 'Cartel output', goal: 'Monopoly quantity.', formula: 'Q = (a − MC) ÷ (2b)', plug: `(${g.a} − ${g.c}) ÷ (2 × ${g.b})`, ask: 'Cartel Q', ans: Q, solve: `${n(Q)}`, why: '' },
            { title: 'Each firm\'s quota', goal: 'They split it equally.', formula: 'q = Q ÷ 2', plug: `${R(2, Q)} ÷ 2`, ask: 'Each firm makes', ans: each, solve: `${n(each)}`, why: '' },
            { title: 'Each firm\'s profit', goal: 'Profit per unit × units.', formula: 'π = (P − MC) × q', plug: `(${R(1, P, '$')} − ${g.c}) × ${R(3, each)}`, ask: 'Profit each', pre: '$', ans: piE, solve: `$${n(piE)}`, why: '' },
            { title: 'Firm 1 cheats: its best output', goal: `If firm 2 sticks to its quota, firm 1\'s best output comes from its reaction curve: q₁ = (a − MC)/(2b) − ½q₂.`, formula: 'q<sub>1</sub> = (a − MC) ÷ (2b) − ½ × q<sub>2</sub>', plug: `(${g.a} − ${g.c}) ÷ (2 × ${g.b}) − ½ × ${R(3, each)}`, ask: 'Cheater\'s output', ans: cheat, solve: `${n(Rr)} − ${n(each / 2)} = ${n(cheat)}`, why: '' },
            { title: 'New market price', goal: 'More total output → lower price.', formula: 'P = a − b(q<sub>1</sub> + q<sub>2</sub>)', plug: `${g.a} − ${g.b} × (${R(5, cheat)} + ${R(3, each)})`, ask: 'New P', pre: '$', ans: P2, solve: `$${n(P2)}`, why: '' },
            { title: 'Cheater\'s profit', goal: 'Compare with the cartel profit from step 4.', formula: 'π<sub>1</sub> = (P − MC) × q<sub>1</sub>', plug: `(${R(6, P2, '$')} − ${g.c}) × ${R(5, cheat)}`, ask: 'Cheater\'s profit', pre: '$', ans: piC, solve: `$${n(piC)}`, why: `$${n(piC)} > $${n(piE)}: cheating pays. Firm 2 sees the same thing, so the cartel falls apart.` },
          ],
          end: 'Cartel = monopoly outcome split up. Each member gains by cheating, so cartels are unstable.',
        };
      } },
    { ch: 'ch12', title: 'Cournot duopoly (same costs)', blurb: 'Residual demand → reaction curve → Nash equilibrium → price and profit.',
      make() {
        const b = pick([1, 2, 3]), c = ri(2, 30), a = c + 6 * b * ri(3, 20), Rr = (a - c) / (2 * b), q = (a - c) / (3 * b), Q = 2 * q, P = a - b * Q, pi = (P - c) * q;
        const { g, list } = kit([['a', 'a', a, '', 'demand intercept'], ['b', 'b', b, '', 'demand slope'], ['c', 'MC', c, '$', 'each firm\'s marginal cost']]);
        return {
          v: { b, c, a, Rr, q, Q, P, pi },
          setup: `<p>Two firms compete on quantity (Cournot). <b>P = ${g.a} − ${g.b}Q</b> where Q = q<sub>1</sub> + q<sub>2</sub>. MC = ${g.c} for both, no FC.</p>`,
          givens: list,
          steps: [
            { title: 'Firm 1\'s marginal revenue', goal: `Firm 1 treats q₂ as fixed. Its residual demand is P = (a − b·q₂) − b·q₁. Double the slope on ITS OWN quantity: MR₁ = (a − b·q₂) − 2b·q₁. What number is in front of q₁?`, formula: 'MR<sub>1</sub> = (a − b·q<sub>2</sub>) − 2b·q<sub>1</sub>', plug: `(${g.a} − ${g.b}q<sub>2</sub>) − 2 × ${g.b} q<sub>1</sub>`, ask: 'Number in front of q₁', ans: 2 * b, solve: `MR₁ = (${a} − ${b}q₂) − ${2 * b}q₁`, why: '' },
            { title: 'Firm 1\'s reaction curve', goal: 'Set MR₁ = MC and solve for q₁. You get q₁ = (a − MC)/(2b) − ½q₂. What is the number part?', formula: 'q<sub>1</sub> = (a − MC) ÷ (2b) − ½q<sub>2</sub>', plug: `(${g.a} − ${g.c}) ÷ ${R(1, 2 * b)} − ½q<sub>2</sub>`, ask: 'Reaction curve intercept', ans: Rr, solve: `q₁ = ${n(Rr)} − ½q₂`, why: 'If firm 2 made nothing, firm 1 would make this much (the monopoly output).' },
            { title: 'Nash equilibrium output', goal: 'Same costs → both firms make the same amount, q₁ = q₂ = q. Put q into the reaction curve: q = R − ½q, so 1.5q = R.', formula: 'q = R ÷ 1.5', plug: `${R(2, Rr)} ÷ 1.5`, ask: 'Each firm makes', ans: q, solve: `${n(q)}`, why: '' },
            { title: 'Market output', goal: 'Add both firms.', formula: 'Q = q<sub>1</sub> + q<sub>2</sub>', plug: `${R(3, q)} + ${R(3, q)}`, ask: 'Q', ans: Q, solve: `${n(Q)}`, why: '' },
            { title: 'Market price', goal: 'Plug Q into demand.', formula: 'P = a − bQ', plug: `${g.a} − ${g.b} × ${R(4, Q)}`, ask: 'P', pre: '$', ans: P, solve: `$${n(P)}`, why: '' },
            { title: 'Profit of each firm', goal: 'Profit per unit × units.', formula: 'π = (P − MC) × q', plug: `(${R(5, P, '$')} − ${g.c}) × ${R(3, q)}`, ask: 'Profit each', pre: '$', ans: pi, solve: `$${n(pi)}`, why: `Cournot total output (${n(Q)}) is between monopoly (${n((a - c) / (2 * b))}) and competition (${n((a - c) / b)}).` },
          ],
          end: 'Residual demand → MR (double own slope) → MR = MC → reaction curve → solve together → Q, P from demand → π.',
        };
      } },
    { ch: 'ch12', title: 'Cournot with different costs', blurb: 'The low-cost firm produces more and earns more.',
      make() {
        const c1 = ri(5, 40) * 3, c2 = c1 + ri(1, 8) * 3, a = c2 + 3 * ri(15, 60) + (c2 - c1);
        const R1 = (a - c1) / 2, R2 = (a - c2) / 2, q1 = (a - 2 * c1 + c2) / 3, q2 = (a - 2 * c2 + c1) / 3, P = a - q1 - q2;
        const { g, list } = kit([['a', 'a', a, '', 'demand intercept'], ['c1', 'MC₁', c1, '$', 'firm 1\'s marginal cost'], ['c2', 'MC₂', c2, '$', 'firm 2\'s marginal cost']]);
        return {
          v: { c1, c2, a, R1, R2, q1, q2, P },
          setup: `<p>Cournot duopoly: <b>P = ${g.a} − Q</b>. Firm 1 has MC₁ = ${g.c1}; firm 2 has MC₂ = ${g.c2}. Find each firm\'s output, the price and profits.</p>`,
          givens: list,
          steps: [
            { title: 'Firm 1\'s reaction curve', goal: 'MR₁ = (a − q₂) − 2q₁. Set it equal to MC₁: q₁ = (a − MC₁)/2 − ½q₂. Find the number part.', formula: 'q<sub>1</sub> = (a − MC<sub>1</sub>) ÷ 2 − ½q<sub>2</sub>', plug: `(${g.a} − ${g.c1}) ÷ 2`, ask: 'Firm 1 intercept', ans: R1, solve: `q₁ = ${n(R1)} − ½q₂`, why: '' },
            { title: 'Firm 2\'s reaction curve', goal: 'Same steps with firm 2\'s cost.', formula: 'q<sub>2</sub> = (a − MC<sub>2</sub>) ÷ 2 − ½q<sub>1</sub>', plug: `(${g.a} − ${g.c2}) ÷ 2`, ask: 'Firm 2 intercept', ans: R2, solve: `q₂ = ${n(R2)} − ½q₁`, why: '' },
            { title: 'Solve for firm 1', goal: 'Substitute firm 2\'s curve into firm 1\'s: q₁ = R₁ − ½(R₂ − ½q₁) = R₁ − ½R₂ + ¼q₁. So ¾q₁ = R₁ − ½R₂.', formula: 'q<sub>1</sub> = (R<sub>1</sub> − ½R<sub>2</sub>) ÷ 0.75', plug: `(${R(1, R1)} − ½ × ${R(2, R2)}) ÷ 0.75`, ask: 'q₁', ans: q1, solve: `${n(R1 - R2 / 2)} ÷ 0.75 = ${n(q1)}`, why: '' },
            { title: 'Firm 2\'s output', goal: 'Plug q₁ into firm 2\'s reaction curve.', formula: 'q<sub>2</sub> = R<sub>2</sub> − ½q<sub>1</sub>', plug: `${R(2, R2)} − ½ × ${R(3, q1)}`, ask: 'q₂', ans: q2, solve: `${n(q2)}`, why: '' },
            { title: 'Market price', goal: 'Total output into demand.', formula: 'P = a − (q<sub>1</sub> + q<sub>2</sub>)', plug: `${g.a} − (${R(3, q1)} + ${R(4, q2)})`, ask: 'P', pre: '$', ans: P, solve: `$${n(P)}`, why: '' },
            { title: 'Firm 1\'s profit', goal: 'Uses firm 1\'s own MC.', formula: 'π<sub>1</sub> = (P − MC<sub>1</sub>) × q<sub>1</sub>', plug: `(${R(5, P, '$')} − ${g.c1}) × ${R(3, q1)}`, ask: 'π₁', pre: '$', ans: (P - c1) * q1, solve: `$${n((P - c1) * q1)}`, why: '' },
            { title: 'Firm 2\'s profit', goal: 'Uses firm 2\'s MC.', formula: 'π<sub>2</sub> = (P − MC<sub>2</sub>) × q<sub>2</sub>', plug: `(${R(5, P, '$')} − ${g.c2}) × ${R(4, q2)}`, ask: 'π₂', pre: '$', ans: (P - c2) * q2, solve: `$${n((P - c2) * q2)}`, why: 'Same price for both, but the low-cost firm sells more and earns more.' },
          ],
          end: 'Each firm\'s reaction curve uses its own MC. Solve them together; profits use each firm\'s own MC.',
        };
      } },
    { ch: 'ch12', title: 'Stackelberg leader and follower', blurb: 'The leader moves first using the follower\'s reaction curve.',
      make() {
        const c1 = ri(5, 40) * 2, c2 = c1 + ri(0, 6) * 2, a = c2 + 4 * ri(15, 60) + (c2 - c1);
        const f = (a - c2) / 2, la = a - f, q1 = (a - 2 * c1 + c2) / 2, q2 = f - q1 / 2, P = a - q1 - q2;
        const { g, list } = kit([['a', 'a', a, '', 'demand intercept'], ['c1', 'MC₁', c1, '$', 'leader\'s marginal cost'], ['c2', 'MC₂', c2, '$', 'follower\'s marginal cost']]);
        return {
          v: { c1, c2, a, f, la, q1, q2, P },
          setup: `<p><b>P = ${g.a} − Q</b>. Firm 1 (leader) has MC₁ = ${g.c1} and chooses its output first; firm 2 (follower) has MC₂ = ${g.c2} and responds.</p>`,
          givens: list,
          steps: [
            { title: 'The follower\'s reaction curve', goal: 'Start with the follower: it takes q₁ as given, so MR₂ = (a − q₁) − 2q₂ = MC₂ → q₂ = (a − MC₂)/2 − ½q₁. Find the number part.', formula: 'q<sub>2</sub> = (a − MC<sub>2</sub>) ÷ 2 − ½q<sub>1</sub>', plug: `(${g.a} − ${g.c2}) ÷ 2`, ask: 'Follower intercept', ans: f, solve: `q₂ = ${n(f)} − ½q₁`, why: '' },
            { title: 'The leader\'s demand', goal: 'The leader knows how the follower will react, so it puts the follower\'s curve into market demand: P = a − q₁ − (f − ½q₁) = (a − f) − ½q₁. What is the intercept?', formula: 'P = (a − f) − ½q<sub>1</sub>', plug: `${g.a} − ${R(1, f)}`, ask: 'Leader\'s demand intercept', ans: la, solve: `P = ${n(la)} − ½q₁`, why: '' },
            { title: 'Leader\'s output: MR = MC', goal: 'Leader\'s MR = intercept − 1·q₁ (double the ½ slope). Set it equal to MC₁.', formula: 'q<sub>1</sub> = intercept − MC<sub>1</sub>', plug: `${R(2, la)} − ${g.c1}`, ask: 'q₁', ans: q1, solve: `${n(q1)}`, why: '' },
            { title: 'Follower\'s output', goal: 'Plug q₁ into the follower\'s reaction curve.', formula: 'q<sub>2</sub> = f − ½q<sub>1</sub>', plug: `${R(1, f)} − ½ × ${R(3, q1)}`, ask: 'q₂', ans: q2, solve: `${n(q2)}`, why: '' },
            { title: 'Market price', goal: 'Total output into demand.', formula: 'P = a − (q<sub>1</sub> + q<sub>2</sub>)', plug: `${g.a} − (${R(3, q1)} + ${R(4, q2)})`, ask: 'P', pre: '$', ans: P, solve: `$${n(P)}`, why: '' },
            { title: 'Leader\'s profit', goal: 'Profit per unit × units.', formula: 'π<sub>1</sub> = (P − MC<sub>1</sub>) × q<sub>1</sub>', plug: `(${R(5, P, '$')} − ${g.c1}) × ${R(3, q1)}`, ask: 'π₁', pre: '$', ans: (P - c1) * q1, solve: `$${n((P - c1) * q1)}`, why: `Follower earns (${n(P)} − ${c2}) × ${n(q2)} = $${n((P - c2) * q2)}. Moving first pays.` },
          ],
          end: 'Follower\'s reaction curve → plug into demand → leader sets MR = MC → follower reacts → P and profits.',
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
        const { g, list } = kit([['A', 'A', A, '', 'number part of firm 1\'s demand'], ['k', 'k', k, '', 'in front of its OWN price'], ['m', 'm', m, '', 'in front of the RIVAL\'s price'], ['c', 'MC', c, '$', 'marginal cost (both firms)']]);
        return {
          v: { k, m, A, c, P, alpha, beta, Q, pi },
          setup: `<p>Two firms sell differentiated products and set prices. Firm 1: <b>Q<sub>1</sub> = ${g.A} − ${g.k}P<sub>1</sub> + ${g.m}P<sub>2</sub></b>. Firm 2 is the mirror image. MC = ${g.c} for both, no FC. Find the equilibrium prices.</p>`,
          givens: list,
          steps: [
            { title: 'Firm 1\'s reaction curve: the constant', goal: `Invert firm 1\'s demand (treat P₂ as fixed): P₁ = (A/k + (m/k)P₂) − Q₁/k. The vertical intercept is a = A/k + (m/k)P₂. Midpoint rule: P₁ = ½(a + MC) = ½(A/k + MC) + (m/2k)P₂. Find the constant ½(A/k + MC).`, formula: 'α = ½(A ÷ k + MC)', plug: `½(${g.A} ÷ ${g.k} + ${g.c})`, ask: 'α', ans: alpha, solve: `½(${n(A / k)} + ${c}) = ${n(alpha)}`, why: '' },
            { title: 'Firm 1\'s reaction curve: the slope', goal: 'The number in front of P₂: m ÷ (2k). It\'s positive: if the rival raises its price, you raise yours.', formula: 'β = m ÷ (2k)', plug: `${g.m} ÷ (2 × ${g.k})`, ask: 'β', ans: beta, solve: `P₁ = ${n(alpha)} + ${n(beta)}P₂`, why: '' },
            { title: 'Equilibrium price', goal: 'The firms are mirror images, so P₁ = P₂ = P. Then P = α + βP, so P(1 − β) = α.', formula: 'P = α ÷ (1 − β)', plug: `${R(1, alpha)} ÷ (1 − ${R(2, beta)})`, ask: 'P', pre: '$', ans: P, solve: `${n(alpha)} ÷ ${n(1 - beta)} = $${n(P)}`, why: '' },
            { title: 'Each firm\'s quantity', goal: 'Plug P₁ = P₂ = P into firm 1\'s demand.', formula: 'Q = A − k·P + m·P', plug: `${g.A} − ${g.k} × ${R(3, P, '$')} + ${g.m} × ${R(3, P, '$')}`, ask: 'Q', ans: Q, solve: `${n(Q)}`, why: '' },
            { title: 'Each firm\'s profit', goal: 'Profit per unit × units.', formula: 'π = (P − MC) × Q', plug: `(${R(3, P, '$')} − ${g.c}) × ${R(4, Q)}`, ask: 'Profit', pre: '$', ans: pi, solve: `$${n(pi)}`, why: `P ($${n(P)}) stays above MC ($${c}): differentiation softens price competition. With identical goods, P would fall to $${c}.` },
          ],
          end: 'Invert own demand → midpoint rule → P₁ = α + βP₂ → set P₁ = P₂ (symmetric) → Q and profit.',
        };
      } },
  ];
})();
