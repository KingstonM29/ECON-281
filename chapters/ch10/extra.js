/* Chapter 10: alternative methods for each formula, plus multi-step word problems. */
(function () {
  const ALT = {
    'Marginal revenue: two effects': ['Table method: MR = TR(Q) − TR(Q − 1). 27 − 20 = $7.', 'Equation method: MR = 12 − 2Q evaluated halfway between the two quantities (Q = 2.5) also gives $7.'],
    'MR equation for linear demand': ['Graph method: draw a straight line from demand\'s vertical intercept to the midpoint of its horizontal intercept.', 'Two effects: MR = P + (ΔP/ΔQ)Q = (12 − Q) + (−1)Q = 12 − 2Q.'],
    'Monopoly output and price (Method 1)': ['Midpoint rule (if MC is constant): P = ½(a + c) first, then Q.', 'On a graph: where MR crosses MC gives Q; go straight up to demand for P.'],
    'Monopoly profit': ['Operating profit minus FC: (P − AVC) × Q − FC = (8 − 2) × 4 − 2 = $22.', 'On a graph: the rectangle between P and ATC, width Q.'],
    'Monopoly midpoint rule (Method 2)': ['Method 1 gives the same answer: MR = 200 − 6Q = 20 → Q = 30, P = 200 − 90 = $110.', 'Q shortcut: Q<sub>m</sub> is half the competitive quantity (a − c)/b when MC is constant.'],
    'Two-plant cost minimization': ['Graph: plot both MCs against the high-cost plant\'s output; they cross at the best split.', 'Intuition test: if MCs differ, moving one unit saves the gap. Keep moving until there is no gap.'],
    'Lerner index and P/MC': ['From elasticity: L = −1/E = 1/1.8 = 0.56.', 'They\'re linked: P/MC = 1/(1 − L) = 1/0.44 = 2.25.'],
    'Point elasticity on a linear demand curve': ['From inverse demand P = a − bQ: E = −(1/b)(P/Q) = −(1/11)(495/25) = −1.8.', 'At the optimum you can check with the markup rule: −P/(P − MC) = −495/275 = −1.8.'],
    'Markup rule (elasticity and market power)': ['Lerner route: (P − 220)/P = 0.556 → P(0.444) = 220 → P = $495.'],
    'Competitive benchmark and market distortion': ['On a graph: where demand crosses MC (the supply curve if the firm acted competitively).'],
    'Deadweight loss of monopoly': ['Total surplus difference: competitive TS $36 − monopoly TS $32 = $4.', 'Split it: C = ½ × 2 × (8 − 6) = $2 and E = ½ × 2 × (6 − 4) = $2.'],
    'Price regulation': ['Check point A: at Q = 20, demand price = 14 − 10 = $4 and LRATC = 2 + 40/20 = $4. Both match, so profit = 0.'],
  };
  (window.FORMULAS.ch10 || []).forEach((f) => { if (ALT[f.name]) f.alt = ALT[f.name]; });

  (window.WORD_PROBLEMS = window.WORD_PROBLEMS || {}).ch10 = [
    {
      source: 'Word problem', title: 'The only coffee shop on campus', short: 'WP: Monopoly',
      prompt: '<p>The only coffee shop on campus faces daily demand Q = 400 − 20P. Each cup costs $4 to make (constant MC), and FC = $500 a day.</p>',
      parts: [
        { l: 'a', q: 'Write inverse demand and MR.', a: '<p>20P = 400 − Q → <b>P = 20 − 0.05Q</b>. Double the slope: <b>MR = 20 − 0.1Q</b>.</p>' },
        { l: 'b', q: 'Find Q, P and profit.', a: '<p>MR = MC: 20 − 0.1Q = 4 → <b>Q = 160</b> cups. P = 20 − 8 = <b>$12</b> (midpoint check: ½(20 + 4) = $12). Profit = (12 − 4) × 160 − 500 = <b>$780</b>.</p>' },
        { l: 'c', q: 'Lerner index, P/MC, and elasticity at the optimum.', a: '<p>Lerner = 8/12 = <b>0.67</b>. P/MC = <b>3</b>. E = −20 × 12/160 = <b>−1.5</b>; check: −1/E = 0.67 ✓.</p>' },
        { l: 'd', q: 'A chain opens on campus and the shop\'s demand becomes more elastic. What happens to its markup?', a: '<p>More elastic demand → smaller −1/E → smaller Lerner index and P/MC. Less market power.</p>' },
        { l: 'e', q: 'Deadweight loss compared with competition?', a: '<p>Competitive: P = MC = $4 → Q = 400 − 80 = 320. DWL = ½ × (320 − 160) × (12 − 4) = <b>$640</b>.</p>' },
      ],
    },
    {
      source: 'Word problem', title: 'A patented drug', short: 'WP: Patent',
      prompt: '<p>A drug company has a patent. Demand: P = 100 − 2Q (Q in thousands of doses), MC = $10 per dose.</p>',
      parts: [
        { l: 'a', q: 'Monopoly Q and P?', a: '<p>P = ½(100 + 10) = <b>$55</b>; Q = (100 − 10)/4 = <b>22.5</b> thousand.</p>' },
        { l: 'b', q: 'The patent expires and generics flood in. What happens to P and Q?', a: '<p>Competition pushes P toward MC = <b>$10</b>; Q = (100 − 10)/2 = <b>45</b> thousand.</p>' },
        { l: 'c', q: 'DWL while the patent lasted? Why give patents at all?', a: '<p>DWL = ½ × (45 − 22.5) × (55 − 10) = <b>$506.25</b> thousand. Without the chance of monopoly profit, the firm wouldn\'t pay for the research, and the drug wouldn\'t exist.</p>' },
      ],
    },
    {
      source: 'Word problem', title: 'Movie theatre: student and adult prices', short: 'WP: Price discrim.',
      prompt: '<p>A theatre can check student ID (no resale). Students: P = 20 − Q<sub>s</sub>. Adults: P = 36 − Q<sub>a</sub>. MC = $4 per seat.</p>',
      parts: [
        { l: 'a', q: 'Profit-maximizing price in each market.', a: '<p>Students: P = ½(20 + 4) = <b>$12</b>, Q = 8. Adults: P = ½(36 + 4) = <b>$20</b>, Q = 16.</p>' },
        { l: 'b', q: 'Which group is less elastic? Check with elasticities.', a: '<p>Students E = −12/8 = −1.5; adults E = −20/16 = −1.25. Adults are <b>less elastic</b> and pay more ✓.</p>' },
        { l: 'c', q: 'Total profit with two prices vs one price for everyone.', a: '<p>Two prices: 8 × 8 + 16 × 16 = <b>$320</b>. One price: total demand Q = 56 − 2P → P = 28 − Q/2, MR = 28 − Q = 4 → Q = 24, P = $16, profit = 12 × 24 = <b>$288</b>. Discrimination earns $32 more.</p>' },
      ],
    },
    {
      source: 'Word problem', title: 'Two factories', short: 'WP: Two plants',
      prompt: '<p>A firm must produce 20 units. Factory 1: MC<sub>1</sub> = 2 + q<sub>1</sub>. Factory 2: MC<sub>2</sub> = 2 + 3q<sub>2</sub>.</p>',
      parts: [
        { l: 'a', q: 'If it makes 10 in each, what are the MCs?', a: '<p>MC<sub>1</sub> = $12, MC<sub>2</sub> = $32. Moving a unit from factory 2 to 1 saves about $20.</p>' },
        { l: 'b', q: 'Cost-minimizing split?', a: '<p>2 + q<sub>1</sub> = 2 + 3q<sub>2</sub> → q<sub>1</sub> = 3q<sub>2</sub>. 4q<sub>2</sub> = 20 → <b>q<sub>2</sub> = 5, q<sub>1</sub> = 15</b>. Both MCs = $17.</p>' },
      ],
    },
  ];
})();
