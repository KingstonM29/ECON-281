/* Chapter 12 formulas with worked examples and drill generators. */
(function () {
  const F = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const r2 = (x) => Math.round(x * 100) / 100;
  const n = (x) => r2(x).toLocaleString();

  (window.FORMULAS = window.FORMULAS || {}).ch12 = [
    {
      sec: 's121', name: 'Cartel (collusion) outcome',
      formula: `P = ½(a + c) &nbsp;·&nbsp; Q = ${F('a − c', '2b')} &nbsp;·&nbsp; each firm makes Q/2`,
      words: 'The cartel acts as one monopolist (midpoint rule) and splits the output.',
      example: { given: 'P = 200 − 3Q, MC = $20, two firms.', steps: ['P = ½(200 + 20) = $110.', 'Q = (200 − 20)/6 = 30 → 15 each.', 'Profit = (110 − 20) × 30 = $2,700 → $1,350 each.'], answer: 'P = <b>$110</b>, 15 each, <b>$1,350</b> each.' },
    },
    {
      sec: 's121', name: 'Payoff from cheating',
      formula: 'New P = a − b(q<sub>cheat</sub> + q<sub>other</sub>) &nbsp;·&nbsp; π = (P − c) × q',
      example: { given: 'Cartel 15/15 in P = 200 − 3Q, MC $20. Firm 1 makes 20.', steps: ['Q = 35, P = 200 − 105 = $95.', 'π<sub>1</sub> = (95 − 20) × 20 = $1,500.', 'π<sub>2</sub> = (95 − 20) × 15 = $1,125.'], answer: 'Cheater earns <b>$1,500</b> &gt; $1,350: the cartel is unstable.' },
    },
    {
      sec: 's122', name: 'Bertrand with identical goods',
      formula: 'P<sub>1</sub> = P<sub>2</sub> = MC (= AVC) &nbsp;·&nbsp; operating profit = 0',
      words: 'Whoever is cheaper gets every buyer, so each firm undercuts until price hits MC.',
      example: { given: 'P = 200 − 3Q, MC = $20, two identical firms competing on price.', steps: ['P = $20.', 'Q = (200 − 20)/3 = 60, split 30 each.', 'π = (20 − 20) × 30 = 0.'], answer: 'P = <b>$20</b>, Q = 60, profit <b>0</b>.' },
    },
    {
      sec: 's123', name: 'Residual demand',
      formula: 'P = (a − b q<sub>2</sub>) − b q<sub>1</sub>',
      words: 'Swap Q for q₁ + q₂ and group the rival\'s output with the intercept. Firm 1 treats q₂ as a constant.',
      example: { given: 'P = 200 − 3Q, q<sub>2</sub> = 20.', steps: ['P = 200 − 3(q<sub>1</sub> + 20).', 'P = 140 − 3q<sub>1</sub>.'], answer: 'Residual demand <b>P = 140 − 3q<sub>1</sub></b> (market demand shifted left by 20).' },
    },
    {
      sec: 's123', name: 'Cournot reaction curve',
      formula: `MR<sub>1</sub> = (a − bq<sub>2</sub>) − 2bq<sub>1</sub> = c<sub>1</sub> &nbsp;→&nbsp; q<sub>1</sub> = ${F('a − c<sub>1</sub>', '2b')} − ½q<sub>2</sub>`,
      example: { given: 'P = 200 − 3Q, MC<sub>1</sub> = $20.', steps: ['MR<sub>1</sub> = (200 − 3q<sub>2</sub>) − 6q<sub>1</sub>.', 'Set = 20: 6q<sub>1</sub> = 180 − 3q<sub>2</sub>.', 'q<sub>1</sub> = 30 − ½q<sub>2</sub>.'], answer: '<b>q<sub>1</sub> = 30 − ½q<sub>2</sub></b>. Intercepts: 30 (rival makes 0) and q<sub>2</sub> = 60 (q<sub>1</sub> = 0).' },
      mistake: 'Only double the slope on your <i>own</i> quantity: −3q₂ stays −3q₂ in MR₁.',
    },
    {
      sec: 's123', name: 'Cournot Nash equilibrium',
      formula: `Identical firms: q = ${F('a − c', '3b')} &nbsp;·&nbsp; Different costs: q<sub>1</sub> = ${F('a − 2c<sub>1</sub> + c<sub>2</sub>', '3b')}`,
      words: 'Where the reaction curves cross. Then Q = q₁ + q₂, P from demand, π = (P − c)q.',
      example: { given: 'P = 200 − 3Q, MC = $20 for both.', steps: ['Symmetric: q = 30 − ½q → q = 20 (or 180/9 = 20).', 'Q = 40, P = 200 − 120 = $80.', 'π = (80 − 20) × 20 = $1,200 each.'], answer: '<b>20 each, P = $80, $1,200 each</b>.' },
    },
    {
      sec: 's123', name: 'Cournot with n identical firms',
      formula: `Q = ${F('n(a − c)', '(n + 1)b')} &nbsp;·&nbsp; P = ${F('a + nc', 'n + 1')}`,
      example: { given: 'P = 200 − 3Q, MC = $20, n = 3.', steps: ['Q = 3(180)/(4 × 3) = 45 → 15 each.', 'P = (200 + 60)/4 = $65.', 'π each = (65 − 20) × 15 = $675.'], answer: 'P = <b>$65</b>, Q = 45. n = 1 gives the monopoly, n → ∞ gives P = MC.' },
    },
    {
      sec: 's124', name: 'Stackelberg leader and follower',
      formula: `Plug R<sub>2</sub> into demand → leader's MR = c<sub>1</sub> &nbsp;·&nbsp; q<sub>1</sub> = ${F('a − 2c<sub>1</sub> + c<sub>2</sub>', '2b')}`,
      example: { given: 'P = 339 − Q, MC<sub>1</sub> = $129, MC<sub>2</sub> = $147; R<sub>2</sub>: q<sub>2</sub> = 96 − ½q<sub>1</sub>.', steps: ['Leader\'s demand: P = 339 − q<sub>1</sub> − 96 + ½q<sub>1</sub> = 243 − ½q<sub>1</sub>.', 'MR<sub>1</sub> = 243 − q<sub>1</sub> = 129 → q<sub>1</sub> = 114.', 'q<sub>2</sub> = 96 − 57 = 39; P = 339 − 153 = $186.', 'π<sub>1</sub> = 57 × 114 = $6,498; π<sub>2</sub> = 39 × 39 = $1,521.'], answer: 'Leader <b>114</b>, follower <b>39</b>, P = <b>$186</b>.' },
      mistake: 'Use the follower\'s reaction curve, not the leader\'s.',
    },
    {
      sec: 's125', name: 'Bertrand reaction curve (differentiated goods)',
      formula: 'Q<sub>1</sub> = A − kP<sub>1</sub> + mP<sub>2</sub> &nbsp;→&nbsp; a = (A + mP<sub>2</sub>)/k &nbsp;→&nbsp; P<sub>1</sub> = ½(a + c)',
      example: { given: 'Coke: Q<sub>1</sub> = 64 − 4P<sub>1</sub> + 2P<sub>2</sub>, MC = $4.', steps: ['Inverse: P<sub>1</sub> = (16 + ½P<sub>2</sub>) − ¼Q<sub>1</sub>, so a = 16 + ½P<sub>2</sub>.', 'Midpoint: P<sub>1</sub> = ½(16 + ½P<sub>2</sub> + 4).', 'P<sub>1</sub> = 10 + ¼P<sub>2</sub>.'], answer: '<b>P<sub>1</sub> = 10 + ¼P<sub>2</sub></b> (slopes up).' },
    },
    {
      sec: 's125', name: 'Bertrand Nash equilibrium (differentiated goods)',
      formula: `P<sub>1</sub> = α + βP<sub>2</sub>, P<sub>2</sub> = γ + δP<sub>1</sub> &nbsp;→&nbsp; P<sub>1</sub> = ${F('α + βγ', '1 − βδ')}`,
      example: { given: 'P<sub>1</sub> = 10 + ¼P<sub>2</sub>, P<sub>2</sub> = 7 + P<sub>1</sub>/10.', steps: ['Substitute: P<sub>1</sub> = 10 + ¼(7 + P<sub>1</sub>/10) = 11.75 + P<sub>1</sub>/40.', '(39/40)P<sub>1</sub> = 11.75 → P<sub>1</sub> = $12.05.', 'P<sub>2</sub> = 7 + 1.205 = $8.21.', 'Q<sub>1</sub> = 32.22, π<sub>1</sub> = $259.37; Q<sub>2</sub> = 21, π<sub>2</sub> = $88.41.'], answer: 'P<sub>1</sub> = <b>$12.05</b>, P<sub>2</sub> = <b>$8.21</b>.' },
    },
  ];

  (window.FORMULA_DRILLS = window.FORMULA_DRILLS || {}).ch12 = [
    { title: 'Cartel price and each firm\'s profit', make() { const b = pick([1, 2, 3, 4]), c = ri(2, 20) * 2, a = c + 4 * b * ri(3, 25); const P = (a + c) / 2, Q = (a - c) / (2 * b), each = (P - c) * Q / 2; return { q: `Two identical firms collude. P = ${a} − ${b}Q, MC = $${c}. What profit does each firm earn if they split the monopoly output?`, answer: each, prefix: '$', tol: 0.5, formula: 'P = ½(a + c), Q = (a − c)/2b, split', steps: [`P = ½(${a} + ${c}) = $${n(P)}.`, `Q = ${a - c}/${2 * b} = ${n(Q)} → ${n(Q / 2)} each.`, `Each: (${n(P)} − ${c}) × ${n(Q / 2)} = $${n(each)}.`] }; } },
    { title: 'Cournot output (identical firms)', make() { const b = pick([1, 2, 3, 4, 5]), c = ri(2, 30), a = c + 3 * b * ri(4, 40); const q = (a - c) / (3 * b); return { q: `Two identical Cournot firms: P = ${a} − ${b}Q, MC = $${c}. How much does each firm produce?`, answer: q, unit: 'units', formula: 'q = (a − c)/3b', steps: [`Reaction curve: q₁ = ${n((a - c) / (2 * b))} − ½q₂.`, `Symmetric: q = ${n((a - c) / (2 * b))} − ½q → 1.5q = ${n((a - c) / (2 * b))} → q = ${n(q)}.`, `Check: (${a} − ${c})/${3 * b} = ${n(q)}.`] }; } },
    { title: 'Cournot price', make() { const b = pick([1, 2, 3]), c = ri(2, 30), a = c + 3 * b * ri(4, 40); const q = (a - c) / (3 * b), P = a - 2 * b * q; return { q: `Two identical Cournot firms: P = ${a} − ${b}Q, MC = $${c}. What is the market price?`, answer: P, prefix: '$', formula: 'q = (a − c)/3b; P = a − b(2q) = (a + 2c)/3', steps: [`q = ${n(q)} each, Q = ${n(2 * q)}.`, `P = ${a} − ${b} × ${n(2 * q)} = $${n(P)}.`, `Shortcut: (a + 2c)/3 = (${a} + ${2 * c})/3 = $${n(P)}.`] }; } },
    { title: 'Reaction curve intercept', make() { const b = pick([1, 2, 3, 4]), c = ri(2, 30), a = c + 2 * b * ri(5, 50), q2 = ri(0, Math.floor((a - c) / b) - 2); const q1 = Math.max(0, (a - c - b * q2) / (2 * b)); return { q: `P = ${a} − ${b}Q, MC₁ = $${c}. Firm 2 produces ${q2}. What is Firm 1's best response q₁?`, answer: q1, unit: 'units', formula: 'q₁ = (a − c₁)/2b − ½q₂', steps: [`Residual demand: P = (${a} − ${b * q2}) − ${b}q₁ = ${a - b * q2} − ${b}q₁.`, `MR₁ = ${a - b * q2} − ${2 * b}q₁ = ${c} → q₁ = ${n(q1)}.`] }; } },
    { title: 'Cournot with different costs', make() { const c1 = ri(5, 30) * 3, c2 = c1 + ri(1, 8) * 3, b = 1, a = c2 + 3 * ri(20, 60) + 2 * (c2 - c1); const q1 = (a - 2 * c1 + c2) / 3, q2 = (a - 2 * c2 + c1) / 3; return { q: `Cournot duopoly: P = ${a} − Q, MC₁ = $${c1}, MC₂ = $${c2}. How much does Firm 1 produce?`, answer: q1, unit: 'units', formula: 'q₁ = (a − 2c₁ + c₂)/3b', steps: [`R₁: q₁ = ${n((a - c1) / 2)} − ½q₂; R₂: q₂ = ${n((a - c2) / 2)} − ½q₁.`, `q₁ = (${a} − ${2 * c1} + ${c2})/3 = ${n(q1)}.`, `q₂ = ${n(q2)}; P = $${n(a - q1 - q2)}.`] }; } },
    { title: 'Stackelberg leader output', make() { const c1 = ri(5, 30) * 2, c2 = c1 + ri(0, 8) * 2, b = pick([1, 2]), a = c2 + 2 * b * ri(20, 60) + (c2 - c1); const q1 = (a - 2 * c1 + c2) / (2 * b), q2 = Math.max(0, (a - c2 - b * q1) / (2 * b)); return { q: `Stackelberg: P = ${a} − ${b}Q, leader MC₁ = $${c1}, follower MC₂ = $${c2}. How much does the leader produce?`, answer: q1, unit: 'units', formula: 'Plug R₂ into demand; MR₁ = c₁ → q₁ = (a − 2c₁ + c₂)/2b', steps: [`R₂: q₂ = ${n((a - c2) / (2 * b))} − ½q₁.`, `Leader's demand: P = ${n(a - (a - c2) / 2)} − ${n(b / 2)}q₁.`, `MR₁ = ${n(a - (a - c2) / 2)} − ${b}q₁ = ${c1} → q₁ = ${n(q1)}.`, `Follower: q₂ = ${n(q2)}.`] }; } },
    { title: 'Cournot with n firms: price', make() { const k = pick([1, 2, 3, 4, 5, 9]), c = ri(2, 20), b = pick([1, 2, 3]), a = c + (k + 1) * ri(5, 30); const P = (a + k * c) / (k + 1); return { q: `${k} identical Cournot firm${k > 1 ? 's' : ''}: P = ${a} − ${b}Q, MC = $${c}. What is the market price?`, answer: P, prefix: '$', formula: 'P = (a + nc)/(n + 1)', steps: [`P = (${a} + ${k} × ${c})/${k + 1} = $${n(P)}.`, k === 1 ? 'n = 1 is the monopoly (midpoint rule).' : `Each firm makes (a − c)/((n + 1)b) = ${n((a - c) / ((k + 1) * b))}.`] }; } },
    { title: 'Bertrand equilibrium (differentiated)', make() { const al = ri(4, 12), be = pick([0.1, 0.2, 0.25, 0.5]), ga = ri(4, 12), de = pick([0.1, 0.2, 0.25, 0.5]); const P1 = (al + be * ga) / (1 - be * de); return { q: `Reaction curves: P₁ = ${al} + ${be}P₂ and P₂ = ${ga} + ${de}P₁. What is the equilibrium P₁?`, answer: P1, prefix: '$', formula: 'P₁ = (α + βγ)/(1 − βδ)', steps: [`Substitute: P₁ = ${al} + ${be}(${ga} + ${de}P₁) = ${n(al + be * ga)} + ${n(be * de)}P₁.`, `P₁(1 − ${n(be * de)}) = ${n(al + be * ga)} → P₁ = $${n(P1)}.`, `P₂ = ${ga} + ${de} × ${n(P1)} = $${n(ga + de * P1)}.`] }; } },
  ];
})();
