/* Beginner layer for the whole course:
   - BASICS: a plain-English "Start here" for every chapter (the big question, the story, words you need,
     the things to know, and how to answer the typical exam question).
   - MASTER_SHEET: every formula in the course on one sheet, grouped by chapter and topic.
   - VARIABLES: every symbol and abbreviation, what it means in plain words, and where it shows up. */
(function () {
  const F = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;

  window.BASICS = {
    ch3: {
      question: 'How does a person decide what to buy with a limited amount of money?',
      story: 'You have a fixed amount of money (income) and two things you could buy. Everything you can afford is on or under your <b>budget line</b>. What you <i>like</i> is shown by <b>indifference curves</b>: each curve is a set of combinations you like equally, and curves further out are better. The best you can do is the point on your budget line that reaches the highest indifference curve. At that point, the rate you\'re <i>willing</i> to trade the goods (MRS) equals the rate the market <i>makes</i> you trade them (the price ratio).',
      words: [
        ['Bundle', 'A combination of goods, written (x, y): e.g. (3, 5) = 3 of good X and 5 of good Y.'],
        ['Budget line', 'Every bundle that costs exactly your income. Below it = affordable with money left; above it = too expensive.'],
        ['Utility', 'A score for how happy a bundle makes you. Only the ranking matters, not the number itself.'],
        ['Indifference curve', 'All bundles that give the same utility. Further from the origin = happier.'],
        ['MRS', 'How much Y you would give up to get one more X and feel just as happy. It\'s the slope of the indifference curve (without the minus).'],
        ['Marginal utility (MU)', 'Extra happiness from one more unit of a good.'],
        ['Corner solution', 'The best choice is to buy only one of the two goods.'],
      ],
      know: [
        'Budget line: P<sub>X</sub>·X + P<sub>Y</sub>·Y = I. Slope = −P<sub>X</sub>/P<sub>Y</sub>. Income ↑ shifts it out (parallel); a price change rotates it.',
        'Best bundle: MRS = P<sub>X</sub>/P<sub>Y</sub> (same as MU<sub>X</sub>/P<sub>X</sub> = MU<sub>Y</sub>/P<sub>Y</sub>), and you spend all your income.',
        'Cobb–Douglas shortcut: with U = x<sup>a</sup>y<sup>b</sup>, you spend the share a/(a + b) of income on X.',
      ],
      steps: [
        'Write the budget line: P<sub>X</sub>x + P<sub>Y</sub>y = I.',
        'Write the MRS from the utility function (MRS = MU<sub>X</sub>/MU<sub>Y</sub>).',
        'Set MRS = P<sub>X</sub>/P<sub>Y</sub>. This gives y in terms of x (e.g. y = 2x).',
        'Substitute that into the budget line and solve for x, then y.',
        'Check: does the bundle cost exactly I?',
      ],
    },
    ch4: {
      question: 'What happens to what people buy when their income or a price changes, and how do we add people up into a market?',
      story: 'Take Chapter 3\'s best bundle and change one thing. If <b>income rises</b>, people buy more of a <b>normal</b> good and less of an <b>inferior</b> good. If a <b>price falls</b>, two things happen at once: the good is now <i>relatively</i> cheaper, so you switch toward it (<b>substitution effect</b>), and you feel richer, so you buy more or less depending on whether it\'s normal or inferior (<b>income effect</b>). Repeating this at many prices traces out your <b>demand curve</b>. Adding everyone\'s quantities at each price gives the <b>market demand curve</b>, and the area under it above the price is <b>consumer surplus</b>.',
      words: [
        ['Normal good', 'You buy more when your income rises.'],
        ['Inferior good', 'You buy less when your income rises (e.g. instant noodles).'],
        ['Giffen good', 'An inferior good so strong that when its price falls, you buy less. Demand slopes up. Very rare.'],
        ['Substitution effect', 'The change in what you buy only because relative prices changed, keeping you equally happy (stay on the old indifference curve).'],
        ['Income effect', 'The change in what you buy because your buying power changed.'],
        ['Engel curve', 'A graph of quantity bought against income.'],
        ['Consumer surplus', 'What you\'d be willing to pay minus what you actually pay, added over all units.'],
        ['Network effect', 'Bandwagon: you want it more because others have it. Snob: you want it less because others have it.'],
      ],
      know: [
        'Price falls → substitution effect always increases the good. Income effect: + for normal, − for inferior.',
        'Total effect = substitution effect (A → D) + income effect (D → B).',
        'Market demand = add quantities across people at each price (horizontal sum). CS = ½ × base × height for a straight-line demand.',
      ],
      steps: [
        'Find the old best bundle A (Ch 3 method).',
        'Find the new best bundle B at the new price.',
        'Find D: on A\'s indifference curve, where MRS = the NEW price ratio.',
        'Substitution effect = D − A. Income effect = B − D. Total = B − A.',
      ],
    },
    ch6: {
      question: 'How does a firm turn workers and machines into output?',
      story: 'A <b>production function</b> tells you how much output (q) you get from labour (L) and capital (K). In the <b>short run</b> the firm is stuck with its capital (its building, machines), so it can only add workers. Each extra worker adds output (<b>marginal product</b>), but eventually less and less because they share the same machines: <b>diminishing returns</b>. In the <b>long run</b> the firm can change everything. An <b>isoquant</b> shows all the mixes of L and K that make the same output, and <b>returns to scale</b> asks: if you double every input, does output more than double, exactly double, or less?',
      words: [
        ['Production function', 'q = f(L, K): the most output you can make from given inputs.'],
        ['Short run / long run', 'Short run: at least one input (capital) is fixed. Long run: every input can change.'],
        ['Marginal product of labour (MPL)', 'Extra output from one more worker.'],
        ['Average product of labour (APL)', 'Output per worker.'],
        ['Diminishing returns', 'With capital fixed, each extra worker eventually adds less than the one before.'],
        ['Isoquant', 'All combinations of L and K that produce the same output.'],
        ['MRTS', 'How much capital one more worker can replace and keep output the same. The slope of the isoquant.'],
        ['Returns to scale', 'What happens to output when you multiply all inputs by the same amount.'],
      ],
      know: [
        'MPL = Δq/ΔL, APL = q/L. If MPL > APL, APL rises; if MPL < APL, APL falls. Output peaks when MPL = 0.',
        'MRTS = MPL/MPK. It shrinks as you use more L (isoquants bow in toward the origin).',
        'Cobb–Douglas q = AL<sup>a</sup>K<sup>b</sup>: a + b > 1 increasing, = 1 constant, < 1 decreasing returns to scale.',
      ],
      steps: [
        'From a table: MPL = change in q ÷ change in L, APL = q ÷ L, row by row.',
        'For MRTS on an isoquant: −ΔK/ΔL between two points, or MPL/MPK.',
        'For returns to scale: add the exponents (Cobb–Douglas), or double every input and compare output.',
      ],
    },
    ch7: {
      question: 'What does it cost a firm to produce, and how does it produce as cheaply as possible?',
      story: 'Economists count <b>every</b> cost, including <b>opportunity costs</b> (the salary the owner gave up, the interest their money could have earned). Costs you can\'t get back (<b>sunk</b>) don\'t matter for decisions. In the short run, cost = <b>fixed cost</b> (paid even at zero output) + <b>variable cost</b> (grows with output). Dividing by q gives average costs; the cost of one more unit is <b>marginal cost</b>. Because of diminishing returns, MC eventually rises, and it cuts through AVC and ATC at their lowest points. In the long run the firm chooses its mix of workers and machines so the last dollar spent on each gets the same output: <b>MPL/W = MPK/R</b>.',
      words: [
        ['Opportunity cost', 'The value of the best alternative you gave up.'],
        ['Accounting vs economic profit', 'Economic profit also subtracts implicit (opportunity) costs, so it\'s smaller.'],
        ['Sunk cost', 'Already spent and can\'t be recovered. Ignore it when deciding.'],
        ['Fixed cost (FC)', 'Doesn\'t change with output (rent, insurance). Paid even if q = 0.'],
        ['Variable cost (VC)', 'Rises with output (materials, hourly wages).'],
        ['Marginal cost (MC)', 'Extra cost of making one more unit.'],
        ['Isocost line', 'All the L and K combinations that cost the same total amount.'],
        ['Economies of scale', 'Average cost falls as the firm grows.'],
      ],
      know: [
        'TC = FC + VC. ATC = TC/q = AVC + AFC. MC = ΔTC/Δq (= ΔVC/Δq).',
        'MC = W/MPL and AVC = W/APL: more productive workers → lower cost.',
        'Cheapest input mix: MRTS = W/R, i.e. MPL/W = MPK/R. If MPL/W is bigger, use more labour.',
      ],
      steps: [
        'Build a cost table: VC = TC − FC; AFC = FC/q; AVC = VC/q; ATC = TC/q; MC = ΔTC from one row to the next.',
        'For cost minimization: compute MPL/W and MPK/R. Shift spending toward the input with the higher number until they are equal.',
        'For economic profit: accounting profit − every implicit cost.',
      ],
    },
    ch8: {
      question: 'In a market with many small sellers, how much does each firm produce, and when does it shut down?',
      story: 'In <b>perfect competition</b> there are so many sellers of the same product that no one can change the price: each firm is a <b>price taker</b>, so every extra unit sells for the market price (<b>MR = P</b>). The firm keeps producing while the next unit\'s cost (MC) is below the price, so it stops where <b>P = MC</b>. Then compare the price with average cost: above ATC → profit, below → loss. Losing money? Keep going in the short run if the price still covers <b>average variable cost</b>; otherwise <b>shut down</b> and just lose the fixed cost. In the long run, profit attracts new firms and losses push firms out, until price = minimum average cost and profit = 0.',
      words: [
        ['Perfect competition', 'Many firms, identical product, anyone can enter or leave.'],
        ['Price taker', 'A firm too small to affect the price; it sells at whatever the market price is.'],
        ['Total revenue (TR)', 'P × q: the money coming in.'],
        ['Marginal revenue (MR)', 'Extra revenue from one more unit. For a price taker, MR = P.'],
        ['Shutdown point', 'Minimum AVC. Below this price, producing loses more than closing.'],
        ['Break-even point', 'Minimum ATC. At this price profit is exactly zero.'],
        ['Long-run equilibrium', 'No reason for firms to enter or leave: P = minimum LRATC, profit = 0.'],
      ],
      know: [
        'Produce where P = MC. Profit = (P − ATC) × q.',
        'P vs min ATC → profit or loss. P vs min AVC → keep operating or shut down (loss = FC).',
        'Short-run supply = MC above min AVC. Long run: P = min LRATC, number of firms = market Q ÷ q per firm.',
      ],
      steps: [
        'Find q where P = MC (in a table: the last unit where MC ≤ P).',
        'Look up ATC at that q. Profit = (P − ATC) × q.',
        'If it\'s a loss, compare P with AVC: P ≥ AVC → operate; P < AVC → shut down, loss = FC.',
        'Long run: price ends up at min ATC (LRATC), profit = 0.',
      ],
    },
    ch10: {
      question: 'If there is only one seller, what price does it charge, and what does that cost society?',
      story: 'A <b>monopolist</b> is the only seller, so it faces the whole downward-sloping demand curve. To sell one more unit it has to lower the price on <i>every</i> unit, so the extra revenue (<b>MR</b>) is <b>less than the price</b>. It still produces where <b>MR = MC</b>, but then charges the highest price buyers will pay for that quantity, read off the <b>demand curve</b>. Result: less output and a higher price than in competition, and some trades that would have helped both sides don\'t happen. That lost value is the <b>deadweight loss</b>. How much power a firm has depends on how sensitive buyers are to price (<b>elasticity</b>).',
      words: [
        ['Monopoly', 'One seller, no close substitutes, barriers keep others out.'],
        ['Barriers to entry', 'Patents/copyrights, huge economies of scale (natural monopoly), big cost advantages.'],
        ['Inverse demand', 'Demand written with P alone on the left: P = a − bQ.'],
        ['Market power', 'Ability to charge a price above marginal cost.'],
        ['Lerner index', '(P − MC)/P: the markup as a share of the price. 0 means no market power.'],
        ['Price elasticity (E)', '% change in quantity ÷ % change in price. Always negative for demand.'],
        ['Deadweight loss (DWL)', 'Total value lost because fewer units are traded than in competition.'],
        ['Price discrimination', 'Charging different groups different prices (needs different elasticities and no resale).'],
      ],
      know: [
        'Inverse demand P = a − bQ → MR = a − 2bQ (double the slope).',
        'Q from MR = MC, then P from demand. With constant MC = c: P = ½(a + c).',
        'Lerner = (P − MC)/P = −1/E. DWL = ½ × (Q<sub>c</sub> − Q<sub>m</sub>) × (P<sub>m</sub> − MC).',
      ],
      steps: [
        'Get inverse demand (P alone). If it\'s Q = A − kP, divide through by k.',
        'MR = same intercept, double the slope.',
        'Set MR = MC → Q. Plug Q into demand → P.',
        'Profit = (P − ATC) × Q, or TR − TC.',
        'Competitive benchmark: set P = MC on demand → Q<sub>c</sub>. DWL = triangle between demand and MC from Q<sub>m</sub> to Q<sub>c</sub>.',
      ],
    },
    ch12: {
      question: 'What happens when there are only a few sellers who watch each other?',
      story: 'With a few firms (an <b>oligopoly</b>), each firm\'s best move depends on what the others do. They could team up as a <b>cartel</b> and act like one monopolist, but each member is tempted to <b>cheat</b> by producing more, so cartels break down. If they compete on <b>price</b> with identical products (<b>Bertrand</b>), they undercut each other until price = MC. If they compete on <b>quantity</b> (<b>Cournot</b>), each picks its best output given the other\'s (its <b>reaction curve</b>), and they settle where neither wants to change: the <b>Nash equilibrium</b>. If one firm moves first (<b>Stackelberg</b>), it grabs a bigger share. With <b>differentiated</b> products (Coke vs Pepsi), price competition is softer and prices stay above MC.',
      words: [
        ['Oligopoly / duopoly', 'A few firms / exactly two firms.'],
        ['Cartel / collusion', 'Firms agreeing to act like one monopolist (restrict output, raise price).'],
        ['Residual demand', 'The demand left for you after your rival has sold its output.'],
        ['Reaction (best-response) curve', 'Your best output (or price) for each possible choice your rival makes.'],
        ['Nash equilibrium', 'Each firm is doing its best given what the others are doing. Nobody wants to change alone.'],
        ['Cournot', 'Firms choose quantities at the same time.'],
        ['Stackelberg', 'One firm (the leader) chooses its quantity first; the follower reacts.'],
        ['Bertrand', 'Firms choose prices at the same time.'],
      ],
      know: [
        'Cartel = monopoly outcome, split between members; unstable because cheating pays.',
        'Cournot: residual demand → MR = MC → reaction curve → solve both together. Identical firms: q = (a − c)/3b each.',
        'Stackelberg: put the follower\'s reaction curve into demand, then the leader sets MR = MC. Bertrand identical: P = MC.',
      ],
      steps: [
        'Write residual demand for firm 1: P = (a − bq<sub>2</sub>) − bq<sub>1</sub>.',
        'MR<sub>1</sub> = (a − bq<sub>2</sub>) − 2bq<sub>1</sub>. Set = MC<sub>1</sub> → solve for q<sub>1</sub> (reaction curve).',
        'Do the same for firm 2 (or use symmetry).',
        'Solve the two reaction curves together → q<sub>1</sub>, q<sub>2</sub>. Then Q, P from demand, and π = (P − MC) × q.',
      ],
    },
  };

  // Every formula in the course. Each row: [name, formula, plain English, when you use it]
  window.MASTER_SHEET = [
    { ch: 'ch3', groups: [
      ['Budget line', [
        ['Budget line', 'P<sub>X</sub>X + P<sub>Y</sub>Y = I', 'Spending on X plus spending on Y equals income.', 'Drawing what you can afford.'],
        ['Intercepts', 'X-int = I/P<sub>X</sub> · Y-int = I/P<sub>Y</sub>', 'All income on one good.', 'Plotting the budget line.'],
        ['Slope', '−P<sub>X</sub>/P<sub>Y</sub>', 'Y you must give up to buy one more X.', 'The market trade-off.'],
      ]],
      ['Preferences', [
        ['MRS of X for Y', `MRS = −${F('ΔY', 'ΔX')} = ${F('MU<sub>X</sub>', 'MU<sub>Y</sub>')}`, 'Y you are willing to give up for one more X.', 'Slope of the indifference curve.'],
        ['Cobb–Douglas MRS', 'U = x<sup>a</sup>y<sup>b</sup> → MRS = (a/b)(y/x)', 'Plug the bundle in.', 'Any U = x<sup>a</sup>y<sup>b</sup> question.'],
        ['Marginal utility', 'MU<sub>X</sub> = ΔU/ΔX', 'Extra utility from one more X.', 'Tables or utility functions.'],
      ]],
      ['Best choice', [
        ['Tangency', 'MRS = P<sub>X</sub>/P<sub>Y</sub>', 'Willing trade-off = market trade-off.', 'Interior (both goods) optimum.'],
        ['Equal bang per buck', 'MU<sub>X</sub>/P<sub>X</sub> = MU<sub>Y</sub>/P<sub>Y</sub>', 'Last dollar gives the same utility on each good.', 'Same rule, written per dollar.'],
        ['Cobb–Douglas shortcut', 'x = [a/(a + b)] × I/P<sub>X</sub> · y = [b/(a + b)] × I/P<sub>Y</sub>', 'Spend a fixed share of income on each good.', 'Fast answers for U = x<sup>a</sup>y<sup>b</sup>.'],
        ['Perfect complements (1 X : k Y)', 'sets = I/(P<sub>X</sub> + kP<sub>Y</sub>)', 'Buy in fixed packs.', 'L-shaped indifference curves.'],
        ['Perfect substitutes', 'MRS > P<sub>X</sub>/P<sub>Y</sub> → all X; MRS < → all Y', 'Buy only the better deal.', 'Straight-line indifference curves (corner).'],
      ]],
    ] },
    { ch: 'ch4', groups: [
      ['Price and income changes', [
        ['Total effect', 'Total = SE + IE = (D − A) + (B − D) = B − A', 'Split a price change into two parts.', 'Decomposition questions.'],
        ['Point D', 'On A\'s indifference curve with MRS = new P<sub>X</sub>/P<sub>Y</sub>', 'Same happiness, new price ratio.', 'Finding the substitution effect.'],
        ['Sign rules (price falls)', 'SE: + · IE: + normal, − inferior · Giffen: IE beats SE', 'Which way each effect pushes.', 'Normal / inferior / Giffen questions.'],
      ]],
      ['Market demand and surplus', [
        ['Market demand', 'Q<sub>market</sub>(P) = Q<sub>1</sub>(P) + Q<sub>2</sub>(P) + …', 'Add quantities at the same price.', 'Combining individual demands (watch the kink).'],
        ['Consumer surplus (linear)', 'CS = ½ × Q × (choke price − P)', 'Triangle under demand above the price.', 'Value buyers get beyond what they pay.'],
        ['Change in CS', 'ΔCS = rectangle (ΔP × old Q) + triangle (½ × ΔP × ΔQ)', 'Gain from a price cut.', 'Price changes.'],
        ['Price elasticity', `E = ${F('%ΔQ', '%ΔP')} = ${F('ΔQ', 'ΔP')} × ${F('P', 'Q')}`, 'How strongly quantity reacts to price.', 'Elastic if |E| > 1.'],
      ]],
    ] },
    { ch: 'ch6', groups: [
      ['Short run (K fixed)', [
        ['Marginal product of labour', 'MPL = Δq/ΔL', 'Extra output from one more worker.', 'Tables, diminishing returns.'],
        ['Average product of labour', 'APL = q/L', 'Output per worker.', 'Productivity.'],
        ['MPL vs APL', 'MPL > APL → APL ↑ · MPL < APL → APL ↓ · MPL = APL at max APL', 'Marginal pulls the average.', 'Reading the curves.'],
      ]],
      ['Long run (all inputs vary)', [
        ['MRTS of L for K', `MRTS = −${F('ΔK', 'ΔL')} = ${F('MPL', 'MPK')}`, 'K one more worker can replace.', 'Slope of the isoquant.'],
        ['Cobb–Douglas', 'q = AL<sup>a</sup>K<sup>b</sup> → MRTS = (a/b)(K/L)', 'A = technology level.', 'Any Cobb–Douglas production question.'],
        ['Returns to scale', 'a + b > 1 IRTS · = 1 CRTS · < 1 DRTS', 'Double inputs: more than / exactly / less than double output.', 'Scale questions.'],
      ]],
    ] },
    { ch: 'ch7', groups: [
      ['What counts as a cost', [
        ['Economic profit', 'Economic profit = accounting profit − implicit costs', 'Subtract opportunity costs too.', 'Should the owner stay in business?'],
        ['Rental price of capital', 'Depreciation + interest rate × value of capital', 'Yearly cost of owning a machine.', 'Capital cost questions.'],
      ]],
      ['Short-run costs', [
        ['Total cost', 'TC = FC + VC', 'Fixed plus variable.', 'Building cost tables.'],
        ['Average costs', 'AFC = FC/q · AVC = VC/q · ATC = TC/q = AVC + AFC', 'Cost per unit.', 'Cost tables, profit.'],
        ['Marginal cost', 'MC = ΔTC/Δq = ΔVC/Δq', 'Cost of one more unit.', 'Profit max, cost tables.'],
        ['Productivity → cost', 'MC = W/MPL · AVC = W/APL', 'Workers that produce more make output cheaper.', 'Linking Ch 6 to Ch 7.'],
      ]],
      ['Long-run costs', [
        ['Isocost line', 'WL + RK = C · slope = −W/R · intercepts C/W, C/R', 'Input combos with the same total cost.', 'Cost minimization graph.'],
        ['Cost minimization', 'MRTS = W/R ⇔ MPL/W = MPK/R', 'Same output per dollar from each input.', 'Choosing L and K.'],
        ['Scale and cost', 'IRTS → LRATC ↓ (economies) · DRTS → LRATC ↑ (diseconomies)', 'Returns to scale shape LR average cost.', 'LRATC questions.'],
      ]],
    ] },
    { ch: 'ch8', groups: [
      ['Revenue and profit', [
        ['Total revenue', 'TR = P × q', 'Money coming in.', 'Every profit question.'],
        ['Marginal revenue', 'MR = ΔTR/Δq = P (price taker)', 'Each extra unit sells for P.', 'Competitive firms.'],
        ['Profit', 'π = TR − TC = (P − ATC) × q', 'Profit per unit × units.', 'Profit or loss.'],
      ]],
      ['Decisions', [
        ['Best output', 'MR = MC → P = MC', 'Stop where the next unit costs more than it earns.', 'How much to produce.'],
        ['Shutdown rule', 'Operate if P ≥ min AVC (TR ≥ VC); shut down if P < min AVC (loss = FC)', 'Keep going if revenue covers variable costs.', 'Losing money in the short run.'],
        ['Firm supply curve', 'MC above min AVC', 'Quantity at each price.', 'Short-run supply.'],
        ['Market supply', 'Q = q per firm × n firms', 'Add up identical firms.', 'Market questions.'],
        ['Long-run equilibrium', 'P = min LRATC, π = 0 · n = Q<sub>D</sub> ÷ q*', 'Entry/exit until profit is zero.', 'Long-run questions.'],
      ]],
    ] },
    { ch: 'ch10', groups: [
      ['Marginal revenue', [
        ['MR from linear demand', 'P = a − bQ → MR = a − 2bQ', 'Same intercept, double the slope.', 'Every monopoly question.'],
        ['MR two effects', `MR = P + ${F('ΔP', 'ΔQ')} × Q`, 'New unit\'s price minus the price cut on earlier units.', 'Why MR < P.'],
        ['MR and elasticity', 'MR = P(1 + 1/E)', 'MR < 0 when demand is inelastic.', 'Linking MR to E.'],
      ]],
      ['Profit maximization', [
        ['Output and price', 'MR = MC → Q; P from demand', 'Two steps: quantity, then price.', 'Method 1.'],
        ['Midpoint rule', 'P = ½(a + c) · Q = (a − c)/2b', 'Linear demand + constant MC only.', 'Method 2 (fast).'],
        ['Profit', 'π = (P − ATC) × Q = TR − TC', 'Same as Ch 8.', 'Monopoly profit.'],
        ['Two plants', 'MC<sub>1</sub> = MC<sub>2</sub>, q<sub>1</sub> + q<sub>2</sub> = Q', 'Cheapest way to split output.', 'Multi-plant firm.'],
      ]],
      ['Market power and efficiency', [
        ['Lerner index', 'L = (P − MC)/P = −1/E', 'Markup as a share of price.', 'Measuring market power.'],
        ['Price as a multiple of MC', 'P/MC = 1/(1 + 1/E)', 'How many times MC the price is.', 'Markup rule.'],
        ['Point elasticity (linear)', 'E = (ΔQ/ΔP)(P/Q) = −(1/b)(P/Q)', 'Use the number in front of P (or 1/b).', 'Elasticity at the optimum.'],
        ['Deadweight loss', 'DWL = ½ × (Q<sub>c</sub> − Q<sub>m</sub>) × (P<sub>m</sub> − MC(Q<sub>m</sub>))', 'Lost value from units not traded.', 'Efficiency questions.'],
        ['Price regulation', 'P<sub>max</sub> = competitive price · natural monopoly: P = LRATC', 'Fixes the DWL / keeps firm in business.', 'Policy questions.'],
        ['Price discrimination', 'MR<sub>1</sub> = MR<sub>2</sub> = MC → less elastic market pays more', 'Monopoly pricing in each market separately.', 'Two markets.'],
      ]],
    ] },
    { ch: 'ch12', groups: [
      ['Cartel and Bertrand (identical goods)', [
        ['Cartel', 'P = ½(a + c), Q = (a − c)/2b, split Q', 'Act like one monopolist.', 'Collusion.'],
        ['Bertrand, identical goods', 'P = MC, π = 0', 'Undercutting until price hits cost.', 'Price competition.'],
      ]],
      ['Cournot (quantity competition)', [
        ['Residual demand', 'P = (a − bq<sub>2</sub>) − bq<sub>1</sub>', 'Demand left after the rival\'s output.', 'Step 1.'],
        ['Reaction curve', 'q<sub>1</sub> = (a − c<sub>1</sub>)/2b − ½q<sub>2</sub>', 'Firm 1\'s best output for each q<sub>2</sub>.', 'Step 2 (from MR<sub>1</sub> = MC<sub>1</sub>).'],
        ['Nash equilibrium (identical)', 'q = (a − c)/3b each · P = (a + 2c)/3', 'Where reaction curves cross.', 'Same costs.'],
        ['Nash equilibrium (different costs)', 'q<sub>1</sub> = (a − 2c<sub>1</sub> + c<sub>2</sub>)/3b', 'Low-cost firm makes more.', 'Different MCs.'],
        ['n firms', 'Q = n(a − c)/[(n + 1)b] · P = (a + nc)/(n + 1)', 'More firms → P closer to MC.', 'Number of firms.'],
      ]],
      ['Stackelberg and differentiated Bertrand', [
        ['Stackelberg leader', 'Plug R<sub>2</sub> into demand → MR<sub>1</sub> = MC<sub>1</sub> · q<sub>1</sub> = (a − 2c<sub>1</sub> + c<sub>2</sub>)/2b', 'Leader uses the follower\'s reaction.', 'Leader–follower.'],
        ['Bertrand reaction curve', 'Invert own demand → a = intercept (includes rival price) → P<sub>1</sub> = ½(a + c)', 'Midpoint rule with the rival\'s price inside a.', 'Differentiated goods.'],
        ['Bertrand equilibrium', 'P<sub>1</sub> = α + βP<sub>2</sub>, P<sub>2</sub> = γ + δP<sub>1</sub> → P<sub>1</sub> = (α + βγ)/(1 − βδ)', 'Solve the two reaction curves together.', 'Coke vs Pepsi style.'],
      ]],
    ] },
  ];

  // Every symbol in the course: [symbol, name, plain meaning, example or unit, chapters, group]
  const V = (sym, name, plain, ex, chs, group) => ({ sym, name, plain, ex, chs, group });
  window.VARIABLES = [
    // Consumers
    V('X, Y', 'The two goods', 'The two things the consumer chooses between. X is on the horizontal axis.', 'X = movies, Y = concerts', ['ch3', 'ch4'], 'Consumers'),
    V('x, y', 'Quantities of X and Y', 'How many units of each good are in a bundle.', '(x, y) = (3, 5)', ['ch3', 'ch4'], 'Consumers'),
    V('P<sub>X</sub>, P<sub>Y</sub>', 'Prices of X and Y', 'Price per unit of each good.', 'P<sub>X</sub> = $4', ['ch3', 'ch4'], 'Consumers'),
    V('I', 'Income', 'The consumer\'s total budget.', 'I = $40', ['ch3', 'ch4'], 'Consumers'),
    V('U', 'Utility', 'Happiness score of a bundle. Only the ranking matters.', 'U = xy', ['ch3', 'ch4'], 'Consumers'),
    V('MU<sub>X</sub>', 'Marginal utility of X', 'Extra utility from one more unit of X.', 'MU<sub>X</sub> = 12 utils', ['ch3'], 'Consumers'),
    V('MRS', 'Marginal rate of substitution (of X for Y)', 'Y you\'d give up for one more X and stay equally happy. = MU<sub>X</sub>/MU<sub>Y</sub>.', 'MRS = 3', ['ch3', 'ch4'], 'Consumers'),
    V('a, b (utility)', 'Cobb–Douglas exponents', 'In U = x<sup>a</sup>y<sup>b</sup>: how much the person values each good. a/(a + b) = share of income spent on X.', 'U = x<sup>0.25</sup>y<sup>0.75</sup>', ['ch3'], 'Consumers'),
    V('IC', 'Indifference curve', 'All bundles with the same utility.', 'U = 36 curve', ['ch3', 'ch4'], 'Consumers'),
    V('A, D, B', 'Bundles in a decomposition', 'A = old best bundle, B = new best bundle, D = the in-between bundle on A\'s indifference curve at the new price ratio.', 'SE = D − A', ['ch4'], 'Consumers'),
    V('SE, IE', 'Substitution effect, income effect', 'The two parts of the response to a price change.', 'SE = +3, IE = +6', ['ch4'], 'Consumers'),
    V('CS', 'Consumer surplus', 'Willingness to pay minus price paid, summed over units.', 'CS = $400', ['ch4', 'ch10'], 'Consumers'),
    V('w', 'Wage (labour supply)', 'Pay per hour; the price of leisure.', 'w = $20/hr', ['ch4'], 'Consumers'),

    // Production
    V('q', 'Output of one firm', 'Units a single firm produces. Lower-case q = one firm, capital Q = the whole market.', 'q = 50 units', ['ch6', 'ch7', 'ch8', 'ch12'], 'Production'),
    V('L', 'Labour', 'Number of workers or worker-hours (horizontal axis in Ch 6–7).', 'L = 5 workers', ['ch6', 'ch7'], 'Production'),
    V('K', 'Capital', 'Machines, buildings, equipment. Fixed in the short run.', 'K = 10 machines', ['ch6', 'ch7'], 'Production'),
    V('MPL, MPK', 'Marginal product of labour / capital', 'Extra output from one more worker / one more unit of capital.', 'MPL = Δq/ΔL = 7', ['ch6', 'ch7'], 'Production'),
    V('APL', 'Average product of labour', 'Output per worker = q/L.', 'APL = 20', ['ch6', 'ch7'], 'Production'),
    V('MRTS', 'Marginal rate of technical substitution (of L for K)', 'Capital one more worker can replace, same output. = MPL/MPK.', 'MRTS = 4', ['ch6', 'ch7'], 'Production'),
    V('A (production)', 'Technology level', 'In q = AL<sup>a</sup>K<sup>b</sup>: a bigger A means more output from the same inputs.', 'q = 10L<sup>0.4</sup>K<sup>0.6</sup>', ['ch6'], 'Production'),
    V('a, b (production)', 'Cobb–Douglas exponents', 'In q = AL<sup>a</sup>K<sup>b</sup>. a + b tells you the returns to scale.', 'a + b = 1 → CRTS', ['ch6', 'ch7'], 'Production'),
    V('t', 'Scale factor', 'The number you multiply every input by when testing returns to scale.', 't = 2 (double)', ['ch6'], 'Production'),
    V('IRTS, CRTS, DRTS', 'Increasing / constant / decreasing returns to scale', 'Doubling inputs more than / exactly / less than doubles output.', 'q = L<sup>0.6</sup>K<sup>0.6</sup> → IRTS', ['ch6', 'ch7'], 'Production'),
    V('SR, LR', 'Short run, long run', 'SR: some input fixed. LR: every input (and the number of firms) can change.', '', ['ch6', 'ch7', 'ch8'], 'Production'),

    // Costs
    V('TC', 'Total cost', 'Everything it costs to produce q. TC = FC + VC.', 'TC = $162', ['ch7', 'ch8', 'ch10'], 'Costs'),
    V('FC', 'Fixed cost', 'Doesn\'t change with output; paid even at q = 0.', 'FC = $50 rent', ['ch7', 'ch8', 'ch10'], 'Costs'),
    V('VC', 'Variable cost', 'Rises with output.', 'VC = $112', ['ch7', 'ch8', 'ch10'], 'Costs'),
    V('AFC, AVC, ATC', 'Average fixed / variable / total cost', 'Cost per unit: FC/q, VC/q, TC/q. ATC = AVC + AFC.', 'ATC = $40.50', ['ch7', 'ch8', 'ch10'], 'Costs'),
    V('MC', 'Marginal cost', 'Cost of producing one more unit. = ΔTC/Δq.', 'MC = $29', ['ch7', 'ch8', 'ch10', 'ch12'], 'Costs'),
    V('W', 'Wage rate', 'Price of one unit of labour (per hour).', 'W = $24', ['ch7'], 'Costs'),
    V('R', 'Rental rate of capital', 'Price of using one unit of capital for a period (depreciation + interest forgone).', 'R = $50', ['ch7'], 'Costs'),
    V('C', 'Total cost level on an isocost line', 'The amount the firm spends on L and K: WL + RK = C.', 'C = $500', ['ch7'], 'Costs'),
    V('r, i', 'Interest rate', 'Return money could earn elsewhere (an opportunity cost).', '5%', ['ch7'], 'Costs'),
    V('SRATC, LRATC, LRMC', 'Short-run / long-run average cost, long-run marginal cost', 'LRATC = lowest average cost when the plant size can change. SRATC ≥ LRATC.', 'min LRATC = $32', ['ch7', 'ch8', 'ch10'], 'Costs'),

    // Markets
    V('P', 'Market price', 'Price per unit buyers pay and sellers receive.', 'P = $60', ['ch4', 'ch8', 'ch10', 'ch12'], 'Markets'),
    V('Q', 'Market quantity', 'Total quantity in the whole market (all firms together).', 'Q = 1,200', ['ch4', 'ch8', 'ch10', 'ch12'], 'Markets'),
    V('Q<sub>D</sub>, Q<sub>S</sub>, D, S', 'Quantity demanded / supplied, demand, supply', 'What buyers want / sellers offer at a price.', 'Q<sub>D</sub> = Q<sub>S</sub>', ['ch4', 'ch8'], 'Markets'),
    V('TR', 'Total revenue', 'P × q: money coming in.', 'TR = $600', ['ch8', 'ch10'], 'Markets'),
    V('MR', 'Marginal revenue', 'Extra revenue from one more unit. = P for a price taker, < P for a monopolist.', 'MR = 12 − 2Q', ['ch8', 'ch10', 'ch12'], 'Markets'),
    V('π', 'Profit (pi)', 'TR − TC = (P − ATC) × q.', 'π = $250', ['ch8', 'ch10', 'ch12'], 'Markets'),
    V('n', 'Number of firms', 'How many firms are in the market.', 'n = 175', ['ch8', 'ch12'], 'Markets'),
    V('q*', 'Output at minimum LRATC', 'Each firm\'s output in long-run competitive equilibrium.', 'q* = 8', ['ch8'], 'Markets'),
    V('PS', 'Producer surplus', 'Price received minus MC, summed over units (= TR − VC in the short run).', 'PS = $24', ['ch8', 'ch10'], 'Markets'),
    V('TS', 'Total surplus', 'CS + PS. Biggest at the competitive quantity.', 'TS = $36', ['ch10'], 'Markets'),
    V('E, E<sub>D</sub>', 'Price elasticity of demand', '%ΔQ ÷ %ΔP. Negative. |E| > 1 elastic, < 1 inelastic.', 'E = −1.8', ['ch4', 'ch10', 'ch12'], 'Markets'),

    // Monopoly
    V('a (demand)', 'Vertical intercept of inverse demand', 'In P = a − bQ: the price at which nobody buys (choke price).', 'P = 12 − Q → a = 12', ['ch10', 'ch12'], 'Monopoly & oligopoly'),
    V('b (demand)', 'Slope of inverse demand', 'In P = a − bQ: how much the price drops per extra unit sold.', 'P = 200 − 3Q → b = 3', ['ch10', 'ch12'], 'Monopoly & oligopoly'),
    V('c', 'Constant marginal cost', 'MC when it\'s the same for every unit (= AVC when FC = 0).', 'c = $20', ['ch10', 'ch12'], 'Monopoly & oligopoly'),
    V('Q<sub>m</sub>, P<sub>m</sub>', 'Monopoly quantity and price', 'From MR = MC and the demand curve.', 'Q<sub>m</sub> = 4, P<sub>m</sub> = $8', ['ch10'], 'Monopoly & oligopoly'),
    V('Q<sub>c</sub>, P<sub>c</sub>', 'Competitive quantity and price', 'Where demand meets MC (P = MC).', 'Q<sub>c</sub> = 6', ['ch10'], 'Monopoly & oligopoly'),
    V('L (Lerner)', 'Lerner index', '(P − MC)/P: markup as a share of the price. Not the same L as labour!', 'L = 0.56', ['ch10', 'ch12'], 'Monopoly & oligopoly'),
    V('DWL', 'Deadweight loss', 'Total surplus lost because fewer units are traded than in competition.', 'DWL = $4', ['ch10'], 'Monopoly & oligopoly'),
    V('P<sub>R</sub>', 'Regulated price', 'Price set by the regulator (a price ceiling).', 'P<sub>R</sub> = LRATC', ['ch10'], 'Monopoly & oligopoly'),

    // Oligopoly
    V('q<sub>1</sub>, q<sub>2</sub>', 'Output of firm 1 and firm 2', 'Each firm\'s quantity. Q = q<sub>1</sub> + q<sub>2</sub>.', 'q<sub>1</sub> = 20', ['ch12'], 'Monopoly & oligopoly'),
    V('MC<sub>1</sub>, c<sub>1</sub>', 'Firm 1\'s marginal cost', 'Subscript tells you which firm.', 'MC<sub>1</sub> = $129', ['ch12'], 'Monopoly & oligopoly'),
    V('MR<sub>1</sub>', 'Firm 1\'s marginal revenue', 'From firm 1\'s residual demand: (a − bq<sub>2</sub>) − 2bq<sub>1</sub>.', '', ['ch12'], 'Monopoly & oligopoly'),
    V('π<sub>1</sub>, π<sub>2</sub>', 'Profit of firm 1, firm 2', '(P − MC<sub>i</sub>) × q<sub>i</sub>.', 'π<sub>1</sub> = $1,200', ['ch12'], 'Monopoly & oligopoly'),
    V('R<sub>1</sub>, R<sub>2</sub>', 'Reaction curves', 'Each firm\'s best response to the other\'s choice.', 'q<sub>1</sub> = 30 − ½q<sub>2</sub>', ['ch12'], 'Monopoly & oligopoly'),
    V('P<sub>1</sub>, P<sub>2</sub>; Q<sub>1</sub>, Q<sub>2</sub>', 'Each firm\'s own price and quantity (Bertrand)', 'With differentiated goods each firm has its own price and demand.', 'Q<sub>1</sub> = 64 − 4P<sub>1</sub> + 2P<sub>2</sub>', ['ch12'], 'Monopoly & oligopoly'),
  ];

  window.SAME_LETTER = [
    ['L', 'Labour (Ch 6–7)', 'Lerner index (Ch 10)'],
    ['a, b', 'Exponents in U = x<sup>a</sup>y<sup>b</sup> or q = L<sup>a</sup>K<sup>b</sup>', 'Intercept and slope of P = a − bQ (Ch 10–12)'],
    ['A', 'Technology level in q = AL<sup>a</sup>K<sup>b</sup>', 'Starting bundle A in a decomposition (Ch 4)'],
    ['q vs Q', 'q = one firm\'s output', 'Q = whole market output'],
    ['C vs c', 'C = total cost level on an isocost line', 'c = a constant marginal cost'],
  ];
})();
