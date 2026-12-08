/* Chapter 10 formulas with worked examples and drill generators. */
(function () {
  const F = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const r2 = (x) => Math.round(x * 100) / 100;
  const n = (x) => r2(x).toLocaleString();

  (window.FORMULAS = window.FORMULAS || {}).ch10 = [
    {
      sec: 's102', name: 'Marginal revenue: two effects',
      formula: `MR = P + ${F('ΔP', 'ΔQ')} × Q &nbsp;(quantity effect + price effect)`,
      words: 'The new unit brings in P, but the price cut ΔP hits every unit already being sold. Use Q from before the extra unit.',
      example: { given: 'P = 12 − Q. Sales rise from 2 to 3 units.', steps: ['Quantity effect: the 3rd unit sells for P = $9.', 'Price effect: ΔP/ΔQ = −1, on 2 units → −$2.', 'MR = 9 − 2 = $7. Check: TR goes from 10 × 2 = $20 to 9 × 3 = $27.'], answer: 'MR = <b>$7</b>, less than P = $9.' },
    },
    {
      sec: 's102', name: 'MR equation for linear demand',
      formula: 'P = a − bQ &nbsp;→&nbsp; MR = a − 2bQ',
      words: 'Get P alone on the left first, then double the number in front of Q. MR has the same vertical intercept and half the horizontal intercept.',
      example: { given: 'Demand Q = 70 − P/11.', steps: ['Multiply by 11: 11Q = 770 − P.', 'Inverse demand: P = 770 − 11Q (a = 770, b = 11).', 'Double the slope: MR = 770 − 22Q.', 'MR = 0 at Q = 35, half of demand\'s 70.'], answer: '<b>MR = 770 − 22Q</b>.' },
      mistake: 'Don\'t double the slope of Q = 70 − P/11 directly. Invert it first.',
    },
    {
      sec: 's102', name: 'Monopoly output and price (Method 1)',
      formula: 'MR = MC &nbsp;→&nbsp; Q<sub>m</sub>; &nbsp;P<sub>m</sub> = demand at Q<sub>m</sub>',
      example: { given: 'P = 12 − Q, MC = Q.', steps: ['MR = 12 − 2Q.', 'MR = MC: 12 − 2Q = Q → 3Q = 12 → Q = 4.', 'Plug into demand: P = 12 − 4 = $8.'], answer: 'Q = <b>4</b>, P = <b>$8</b> (MC there is only $4: markup $4).' },
      mistake: 'The price comes from the demand curve, not from MC or MR.',
    },
    {
      sec: 's102', name: 'Monopoly profit',
      formula: 'π = TR − TC = (P − ATC) × Q = (P − AVC) × Q − FC',
      example: { given: 'Q = 4, P = $8, VC = Q²/2, FC = $2.', steps: ['TR = 8 × 4 = $32.', 'TC = 4²/2 + 2 = $10 (ATC = 10/4 = $2.50).', 'π = 32 − 10 = $22.'], answer: 'Profit = <b>$22</b>.' },
    },
    {
      sec: 's102', name: 'Monopoly midpoint rule (Method 2)',
      formula: `P = ½(a + c) &nbsp;·&nbsp; Q = ${F('a − c', '2b')}`,
      words: 'a = vertical intercept of (linear) demand, c = constant MC. Price is halfway between the top of demand and MC.',
      example: { given: 'P = 200 − 3Q, MC = $20.', steps: ['P = ½(200 + 20) = $110.', 'Q: 110 = 200 − 3Q → Q = 30 (or (200 − 20)/6 = 30).', 'Profit = (110 − 20) × 30 = $2,700.'], answer: 'P = <b>$110</b>, Q = <b>30</b>.' },
      mistake: 'Only works with constant MC and linear demand.',
    },
    {
      sec: 's102', name: 'Two-plant cost minimization',
      formula: 'MC<sub>1</sub>(q<sub>1</sub>) = MC<sub>2</sub>(q<sub>2</sub>) &nbsp;and&nbsp; q<sub>1</sub> + q<sub>2</sub> = Q',
      example: { given: 'Q = 12. MC<sub>L</sub> = q<sub>L</sub>, MC<sub>H</sub> = 2q<sub>H</sub>.', steps: ['Set equal: q<sub>L</sub> = 2q<sub>H</sub>.', 'Substitute: 2q<sub>H</sub> + q<sub>H</sub> = 12 → q<sub>H</sub> = 4.', 'q<sub>L</sub> = 8; both MCs = $8.'], answer: 'Low-cost plant <b>8</b>, high-cost plant <b>4</b>.' },
    },
    {
      sec: 's103', name: 'Lerner index and P/MC',
      formula: `L = ${F('P − MC', 'P')} &nbsp;·&nbsp; ${F('P', 'MC')}`,
      words: 'Both are bigger when the firm has more market power. Competitive firm: L = 0, P/MC = 1.',
      example: { given: 'iPad 2010: P = $495, MC = $220.', steps: ['L = (495 − 220)/495 = 275/495 = 0.56.', 'P/MC = 495/220 = 2.25.'], answer: 'Lerner <b>0.56</b>, P/MC <b>2.25</b>.' },
    },
    {
      sec: 's103', name: 'Point elasticity on a linear demand curve',
      formula: `E = ${F('ΔQ', 'ΔP')} × ${F('P', 'Q')}`,
      words: 'ΔQ/ΔP is the number in front of P when demand is written Q = … − (number)P.',
      example: { given: 'iPad 2010: Q = 70 − P/11, at P = $495, Q = 25.', steps: ['ΔQ/ΔP = −1/11.', 'P/Q = 495/25 = 19.8.', 'E = −19.8/11 = −1.8.'], answer: 'E = <b>−1.8</b>.' },
    },
    {
      sec: 's103', name: 'Markup rule (elasticity and market power)',
      formula: `MR = P(1 + 1/E) &nbsp;→&nbsp; ${F('P − MC', 'P')} = −${F('1', 'E')} &nbsp;·&nbsp; ${F('P', 'MC')} = ${F('1', '1 + 1/E')}`,
      example: { given: 'MC = $220, E = −1.8 at the optimum.', steps: ['Lerner = −1/(−1.8) = 0.556.', 'P/MC = 1/(1 − 0.556) = 2.25.', 'P = 2.25 × 220 = $495.'], answer: 'P = <b>$495</b> (matches MR = MC).' },
      mistake: 'E is negative. 1 + 1/E with E = −1.8 is 1 − 0.556 = 0.444, not 1.556.',
    },
    {
      sec: 's104', name: 'Competitive benchmark and market distortion',
      formula: 'Competitive: P = MC (demand meets MC) &nbsp;·&nbsp; Distortion = Q<sub>m</sub> − Q<sub>c</sub>',
      example: { given: 'P = 12 − Q, MC = Q; Q<sub>m</sub> = 4.', steps: ['12 − Q = Q → Q<sub>c</sub> = 6, P<sub>c</sub> = $6.', 'Distortion = 4 − 6 = −2.'], answer: 'Q<sub>c</sub> = <b>6</b>, distortion <b>−2</b>.' },
    },
    {
      sec: 's104', name: 'Deadweight loss of monopoly',
      formula: 'DWL = ½ × (Q<sub>c</sub> − Q<sub>m</sub>) × (P<sub>m</sub> − MC(Q<sub>m</sub>))',
      words: 'The triangle between demand and MC over the units that are no longer traded.',
      example: { given: 'Q<sub>m</sub> = 4, P<sub>m</sub> = $8, MC(4) = $4, Q<sub>c</sub> = 6.', steps: ['Base = 6 − 4 = 2.', 'Height = 8 − 4 = 4.', 'DWL = ½ × 2 × 4 = $4 (C = $2 lost CS + E = $2 lost PS).'], answer: 'DWL = <b>$4</b>.' },
      mistake: 'Height is P<sub>m</sub> minus MC <i>at Q<sub>m</sub></i>, not minus the competitive price.',
    },
    {
      sec: 's105', name: 'Price regulation',
      formula: 'U-shaped ATC: P<sub>max</sub> = competitive price &nbsp;·&nbsp; Natural monopoly: P<sub>R</sub> = LRATC where it meets demand',
      example: { given: 'Natural monopoly: P = 14 − 0.5Q, MC = $2, LRATC = 2 + 40/Q.', steps: ['P = MC = $2: Q = 24, but LRATC = $3.67 → loss of $40.', 'P = LRATC: 14 − 0.5Q = 2 + 40/Q → Q² − 24Q + 80 = 0 → Q = 20.', 'P = 14 − 10 = $4 = LRATC(20) = 2 + 2.'], answer: 'Regulate at <b>P = $4, Q = 20</b>: zero profit, small DWL.' },
    },
  ];

  (window.FORMULA_DRILLS = window.FORMULA_DRILLS || {}).ch10 = [
    { title: 'MR from demand', make() { const b = pick([0.5, 1, 2, 3, 4]), a = ri(4, 30) * 10, Q = ri(1, Math.floor(a / (2 * b)) - 1); return { q: `Inverse demand is P = ${a} − ${b}Q. What is MR at Q = ${Q}?`, answer: a - 2 * b * Q, prefix: '$', formula: 'MR = a − 2bQ', steps: [`MR = ${a} − ${2 * b}Q.`, `At Q = ${Q}: ${a} − ${2 * b} × ${Q} = ${n(a - 2 * b * Q)}.`, `Price there is ${n(a - b * Q)}, so MR < P.`] }; } },
    { title: 'Monopoly quantity (MR = MC)', make() { const b = pick([1, 2, 3, 4, 5]), c = ri(2, 20) * 5, a = c + 2 * b * ri(3, 30); const Q = (a - c) / (2 * b); return { q: `P = ${a} − ${b}Q and MC = $${c} (constant). What is the monopoly output?`, answer: Q, unit: 'units', formula: 'MR = MC → a − 2bQ = c → Q = (a − c)/2b', steps: [`MR = ${a} − ${2 * b}Q.`, `${a} − ${2 * b}Q = ${c} → Q = ${a - c}/${2 * b} = ${n(Q)}.`] }; } },
    { title: 'Monopoly price (midpoint rule)', make() { const b = pick([1, 2, 3, 5, 11]), c = ri(2, 30) * 2, a = c + ri(10, 200) * 2; const P = (a + c) / 2; return { q: `P = ${a} − ${b}Q and MC = $${c}. What price does the monopolist charge?`, answer: P, prefix: '$', formula: 'P = ½(a + c)', steps: [`P = ½(${a} + ${c}) = $${n(P)}.`, `Q = (${a} − ${c})/${2 * b} = ${n((a - c) / (2 * b))}.`] }; } },
    { title: 'Inverse first, then MR = MC', make() { const k = pick([2, 4, 5]), A = ri(20, 80) * k, c = ri(1, Math.floor(A / k) - 4); const a = A / k, b = 1 / k; const Q = (a - c) / (2 * b), P = a - b * Q; return { q: `Demand is Q = ${A} − ${k}P and MC = $${c}. What is the monopoly price?`, answer: P, prefix: '$', formula: 'Invert: P = A/k − Q/k; then P = ½(a + c)', steps: [`${k}P = ${A} − Q → P = ${n(a)} − Q/${k}.`, `a = ${n(a)}, so P = ½(${n(a)} + ${c}) = $${n(P)}.`, `Q = ${A} − ${k} × ${n(P)} = ${n(Q)}.`] }; } },
    { title: 'Monopoly profit', make() { const b = pick([1, 2, 3]), c = ri(2, 10) * 2, a = c + 4 * b * ri(3, 15), fc = ri(0, 20) * 10; const Q = (a - c) / (2 * b), P = a - b * Q, pi = (P - c) * Q - fc; return { q: `P = ${a} − ${b}Q, constant MC = $${c}, FC = $${fc}. What is the monopolist's profit?`, answer: pi, prefix: '$', tol: 0.5, formula: 'π = (P − MC) × Q − FC', steps: [`Q = (${a} − ${c})/${2 * b} = ${n(Q)}; P = ½(${a} + ${c}) = $${n(P)}.`, `Operating profit = (${n(P)} − ${c}) × ${n(Q)} = $${n((P - c) * Q)}.`, `π = ${n((P - c) * Q)} − ${fc} = $${n(pi)}.`] }; } },
    { title: 'Lerner index', make() { const mc = ri(2, 40) * 5, P = mc + ri(1, 40) * 5; return { q: `A firm charges $${P} and its MC is $${mc}. What is its Lerner index? (decimal)`, answer: (P - mc) / P, tol: 0.006, formula: 'L = (P − MC)/P', steps: [`(${P} − ${mc})/${P} = ${((P - mc) / P).toFixed(3)}.`] }; } },
    { title: 'Price from the markup rule', make() { const E = pick([-1.25, -1.5, -2, -2.5, -3, -4, -5, -10]), mc = ri(4, 50) * 2; const P = mc / (1 + 1 / E); return { q: `At its profit-maximizing output, demand elasticity is ${E} and MC = $${mc}. What price does the firm charge?`, answer: P, prefix: '$', formula: 'P = MC / (1 + 1/E)', steps: [`1 + 1/E = 1 + 1/(${E}) = ${n(1 + 1 / E)}.`, `P = ${mc} / ${n(1 + 1 / E)} = $${n(P)}.`, `Lerner = −1/E = ${n(-1 / E)}.`] }; } },
    { title: 'Point elasticity', make() { const k = pick([2, 3, 4, 5]), A = ri(30, 120) * k, P = ri(2, Math.floor(A / k) - 2); const Q = A - k * P, E = -k * P / Q; return { q: `Demand is Q = ${A} − ${k}P. What is the price elasticity at P = $${P}? (negative number)`, answer: E, tol: 0.011, formula: 'E = (ΔQ/ΔP)(P/Q)', steps: [`Q = ${A} − ${k} × ${P} = ${Q}.`, `E = −${k} × ${P}/${Q} = ${n(E)}.`, Math.abs(E) > 1 ? 'Elastic (|E| > 1).' : 'Inelastic (|E| < 1): a monopolist would never produce here.'] }; } },
    { title: 'Deadweight loss (constant MC)', make() { const b = pick([1, 2, 3, 4]), c = ri(2, 20), a = c + 2 * b * ri(2, 20); const Qm = (a - c) / (2 * b), Qc = (a - c) / b, Pm = (a + c) / 2, dwl = 0.5 * (Qc - Qm) * (Pm - c); return { q: `P = ${a} − ${b}Q, MC = $${c}. What is the deadweight loss of monopoly?`, answer: dwl, prefix: '$', tol: 0.5, formula: 'DWL = ½ (Q<sub>c</sub> − Q<sub>m</sub>)(P<sub>m</sub> − MC)', steps: [`Monopoly: Q<sub>m</sub> = ${n(Qm)}, P<sub>m</sub> = $${n(Pm)}.`, `Competitive: P = MC → Q<sub>c</sub> = (${a} − ${c})/${b} = ${n(Qc)}.`, `DWL = ½ × ${n(Qc - Qm)} × ${n(Pm - c)} = $${n(dwl)}.`] }; } },
    { title: 'Two plants', make() { const k = pick([2, 3, 4]), Q = (k + 1) * ri(2, 12); const qH = Q / (k + 1); return { q: `A firm makes ${Q} units in two plants. Low-cost plant MC = q<sub>L</sub>; high-cost plant MC = ${k}q<sub>H</sub>. How many units should the high-cost plant make?`, answer: qH, unit: 'units', formula: 'MC<sub>L</sub> = MC<sub>H</sub>, q<sub>L</sub> + q<sub>H</sub> = Q', steps: [`q<sub>L</sub> = ${k}q<sub>H</sub>.`, `${k}q<sub>H</sub> + q<sub>H</sub> = ${Q} → q<sub>H</sub> = ${qH}.`, `q<sub>L</sub> = ${Q - qH}; both MCs = $${k * qH}.`] }; } },
  ];
})();
