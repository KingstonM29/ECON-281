/* Chapter 10 interactive figures: why MR < P, monopoly profit maximization, deadweight loss and
   price regulation, the natural monopolist, the markup rule, and the two-plant monopolist. */
(function () {
  const { Plot, fmt, tween } = Graph;
  const { mk, shell, slider, chips, readout, verdict, button, row } = UI;
  const reg = Study.registerWidget;
  const money = (v) => (v < -0.004 ? '−$' : '$') + (Math.round(Math.abs(v) * 100) / 100).toLocaleString();

  /* ---------- 10.2 MR < P: quantity effect vs price effect ---------- */
  reg('mrEffects', (root) => {
    const { plotEl, side } = shell(root, 'Why marginal revenue is less than price',
      'To sell one more unit, a monopolist must cut the price on every unit. Green = what the new unit brings in (quantity effect). Red = what the price cut costs on the units it was already selling (price effect). MR = green − red.');
    const p = new Plot(plotEl, { xmax: 13, ymax: 13, xlabel: 'Quantity, Q', ylabel: 'Price, MR ($)' });
    const demands = [{ a: 12, b: 1, name: 'P = 12 − Q' }, { a: 20, b: 2, name: 'P = 20 − 2Q' }, { a: 10, b: 0.5, name: 'P = 10 − 0.5Q' }];
    let d = demands[0], Q = 3;
    chips(side, demands.map((x) => x.name), (i) => { d = demands[i]; Q = Math.min(Q, Math.floor(d.a / d.b) - 1); sl.set(Q); p.setDomain(d.a / d.b + 1, d.a + 1); draw(); }, { active: [0] });
    const sl = slider(side, { label: 'Sell unit number Q', min: 1, max: 19, step: 1, value: Q, format: (v) => fmt(v, 0), onInput: (v) => { Q = Math.min(v, Math.floor(d.a / d.b) - 1); draw(); } });
    side.appendChild(mk('<div class="legend"><span><i class="sw-acc"></i>Demand</span><span><i class="sw-ic"></i>MR = a − 2bQ</span></div>'));
    const rd = readout(side), vd = verdict(side);
    function draw() {
      p.clear();
      const P = d.a - d.b * Q, P0 = d.a - d.b * (Q - 1);
      p.rect(Q - 1, 0, Q, P, 'zone-better');
      if (Q > 1) p.rect(0, P, Q - 1, P0, 'zone-worse');
      p.line(0, d.a, d.a / d.b, 0, 'curve c3');
      p.line(0, d.a, d.a / (2 * d.b), 0, 'curve ic');
      p.text(d.a / d.b, 0, 'Demand', 'clabel', -4, -10, 'end');
      p.text(d.a / (2 * d.b), 0, 'MR', 'clabel', 6, -10);
      p.line(0, P, Q, P, 'guide-h'); p.line(Q, 0, Q, P, 'guide-v');
      p.dot(Q, P, 6, 'pt-opt');
      p.text(Q - 0.5, P / 2, 'A', 'lbl', 0, 5, 'middle');
      if (Q > 1) p.text((Q - 1) / 2, (P + P0) / 2, 'B', 'lbl', 0, 5, 'middle');
      const mr = P - d.b * (Q - 1), TR0 = P0 * (Q - 1), TR1 = P * Q;
      rd.set([['Price to sell Q units', '$' + fmt(P)], ['TR: Q − 1 → Q', `$${fmt(TR0)} → $${fmt(TR1)}`], ['Quantity effect (A) = new P', '+$' + fmt(P)], ['Price effect (B) = ΔP × (Q − 1)', '−$' + fmt(d.b * (Q - 1))], ['MR of unit Q = A − B', money(TR1 - TR0)]]);
      if (mr > 0.001) vd.set('good', `Unit ${Q} sells for $${fmt(P)}, but the price cut costs $${fmt(d.b * (Q - 1))} on the first ${Q - 1} units. <b>MR = $${fmt(mr)} &lt; P = $${fmt(P)}</b>.`);
      else if (mr > -0.001) vd.set('ic', `MR = 0: TR is at its peak. This is the midpoint of the demand curve, where demand is unit elastic.`);
      else vd.set('bad', `MR is <b>negative</b>: selling unit ${Q} lowers TR. A monopolist never produces here (demand is inelastic).`);
    }
    draw();
  });

  /* ---------- 10.2 Monopoly profit maximization (P = 12 − Q, MC = Q, FC = 2) ---------- */
  const D = (Q) => 12 - Q, MR = (Q) => 12 - 2 * Q, MCf = (Q) => Q, ATCf = (Q) => Q / 2 + 2 / Q;
  reg('monopolyMax', (root) => {
    const { plotEl, side } = shell(root, 'Choosing the monopoly output and price',
      'Lecture example: P = 12 − Q, MC = Q, FC = $2, so ATC = Q/2 + 2/Q. Try different outputs. The firm reads its price off the demand curve, not the MC curve.');
    const p = new Plot(plotEl, { xmax: 12.5, ymax: 13, xlabel: 'Quantity, Q', ylabel: 'Price and cost ($)' });
    let Q = 2, cancel;
    const sl = slider(side, { label: 'Output, Q', min: 0.5, max: 10, step: 0.25, value: Q, onInput: (v) => { if (cancel) cancel(); Q = v; draw(); } });
    const r = row(side);
    button(r, 'Go to MR = MC', () => { if (cancel) cancel(); const from = Q; cancel = tween(700, (e) => { Q = from + (4 - from) * e; sl.set(Q); draw(); }); }, true);
    side.appendChild(mk('<div class="legend"><span><i class="sw-acc"></i>Demand</span><span><i class="sw-ic"></i>MR</span><span><i class="sw-opt"></i>MC</span><span><i class="sw-ink"></i>ATC</span></div>'));
    const rd = readout(side), vd = verdict(side);
    function draw() {
      p.clear();
      const P = D(Q), a = ATCf(Q), pi = (P - a) * Q;
      p.rect(0, Math.min(P, a), Q, Math.max(P, a), pi >= 0 ? 'zone-better' : 'zone-worse');
      p.text(Q / 2, (P + a) / 2, pi >= 0 ? `Profit ${money(pi)}` : `Loss ${money(-pi)}`, 'lbl', 0, 5, 'middle');
      p.line(0, 12, 12, 0, 'curve c3'); p.line(0, 12, 6, 0, 'curve ic');
      p.fn(MCf, 0, 12, 'curve c4'); p.fn(ATCf, 0.4, 12, 'curve c2');
      p.text(11.6, 0.4, 'D', 'clabel', 0, -8, 'end'); p.text(6, 0, 'MR', 'clabel', 4, -8);
      p.text(11.8, 11.8, 'MC', 'clabel', -14, 4, 'end'); p.text(12, ATCf(12), 'ATC', 'clabel', -2, 16, 'end');
      p.line(Q, 0, Q, Math.max(P, a, MCf(Q)), 'guide-v');
      p.line(0, P, Q, P, 'guide-h');
      p.dot(Q, MR(Q), 5, 'pt-ic'); p.dot(Q, MCf(Q), 5, 'pt'); p.dot(Q, P, 7, 'pt-opt');
      p.text(0.15, P, `P = $${fmt(P)}`, 'ilabel', 2, -7);
      const mr = MR(Q), mc = MCf(Q);
      rd.set([['Price from demand, P = 12 − Q', '$' + fmt(P)], ['MR = 12 − 2Q', money(mr)], ['MC = Q', '$' + fmt(mc)], ['ATC = Q/2 + 2/Q', '$' + fmt(a)], ['Profit = (P − ATC) × Q', money(pi)]]);
      if (Math.abs(mr - mc) < 0.13) vd.set('good', `<b>MR = MC = $4</b> at Q = 4. The firm charges P = $8 (from demand), a markup of P − MC = $4 over marginal cost. Profit = (8 − 2.5) × 4 = <b>$22</b>, the most it can earn.`);
      else if (mr > mc) vd.set('ic', `MR ($${fmt(mr)}) &gt; MC ($${fmt(mc)}): one more unit adds more to revenue than to cost. <b>Produce more.</b>`);
      else vd.set('bad', `MR ($${fmt(mr)}) &lt; MC ($${fmt(mc)}): the last unit cost more than it brought in. <b>Produce less.</b>`);
    }
    draw();
  });

  /* ---------- 10.4–10.5 Deadweight loss and a price ceiling ---------- */
  reg('monopolyDWL', (root) => {
    const { plotEl, side } = shell(root, 'Deadweight loss and price regulation',
      'Same market (P = 12 − Q, MC = Q). Blue = consumer surplus, green = producer surplus, red = deadweight loss. Lower the regulated maximum price and watch the monopolist produce more.');
    const p = new Plot(plotEl, { xmax: 12.5, ymax: 13, xlabel: 'Quantity, Q', ylabel: 'Price ($)' });
    let cap = 12, cancel;
    const sl = slider(side, { label: 'Regulated maximum price', min: 3, max: 12, step: 0.25, value: cap, format: (v) => (v >= 8 ? 'No ceiling' : '$' + fmt(v)), onInput: (v) => { if (cancel) cancel(); cap = v; draw(); } });
    const go = (to) => { if (cancel) cancel(); const from = cap; cancel = tween(700, (e) => { cap = from + (to - from) * e; sl.set(cap); draw(); }); };
    chips(side, ['Unregulated monopoly', 'Ceiling = competitive price ($6)', 'Ceiling too low ($4)'], (i) => go([12, 6, 4][i]));
    const rd = readout(side), vd = verdict(side);
    function draw() {
      p.clear();
      let Q, P;
      if (cap >= 8) { Q = 4; P = 8; } else { P = cap; Q = Math.min(12 - cap, cap); }
      // CS: triangle above P under demand, from 0 to Q (Q <= 12 - P always)
      p.path([[0, 12], [0, P], [Q, P], [Q, D(Q)]], 'zone-cs', true);
      p.path([[0, 0], [0, P], [Q, P], [Q, Q]], 'zone-better', true);
      if (Q < 6) p.path([[Q, D(Q)], [6, 6], [Q, Q]], 'zone-dwl', true);
      p.line(0, 12, 12, 0, 'curve c3'); p.line(0, 12, 6, 0, 'curve faint');
      p.fn(MCf, 0, 12, 'curve c4');
      if (cap < 12) p.line(0, cap, Math.min(12 - cap, 12), cap, 'bl');
      p.text(11.6, 0.4, 'D', 'clabel', 0, -8, 'end'); p.text(11.8, 11.8, 'MC = S', 'clabel', -14, 4, 'end');
      p.dot(6, 6, 4, 'ring-opt'); p.text(6, 6, 'Competitive', 'clabel', 8, 4);
      p.dot(Q, P, 7, 'pt-opt'); p.line(Q, 0, Q, D(Q), 'guide-v');
      const csTrue = Q * (12 - P) - Q * Q / 2, ps = P * Q - Q * Q / 2, dwl = (6 - Q) * (6 - Q);
      const shortage = cap < 6 ? (12 - cap) - Q : 0;
      rd.set([['Quantity traded', fmt(Q)], ['Price', '$' + fmt(P)], ['Consumer surplus', '$' + fmt(csTrue)], ['Producer surplus', '$' + fmt(ps)], ['Total surplus (max $36)', '$' + fmt(csTrue + ps)], ['Deadweight loss', '$' + fmt(dwl)]]);
      if (cap >= 8) vd.set('bad', `Unregulated: Q = 4 &lt; 6 and P = $8 &gt; $6. The market distortion is −2 units, so DWL = ½ × 2 × (8 − 4) = <b>$4</b>.`);
      else if (Math.abs(cap - 6) < 0.13) vd.set('good', `Ceiling = competitive price: the firm's MR is now $6 (flat) up to the demand curve, so MR = MC gives <b>Q = 6</b>. No market distortion, <b>DWL = 0</b>.`);
      else if (cap > 6) vd.set('ic', `With a $${fmt(cap)} ceiling, MR = $${fmt(cap)} &gt; MC until demand runs out, so the firm sells Q = ${fmt(Q)}: more than 4, less DWL ($${fmt(dwl)}).`);
      else vd.set('bad', `Too low: the firm only supplies where MC = $${fmt(cap)} (Q = ${fmt(Q)}), but buyers want ${fmt(12 - cap)}. A <b>shortage of ${fmt(shortage)}</b> and DWL comes back ($${fmt(dwl)}).`);
    }
    draw();
  });

  /* ---------- 10.5 Regulating a natural monopolist ---------- */
  reg('naturalMono', (root) => {
    const { plotEl, side } = shell(root, 'Regulating a natural monopolist',
      'Water utility: demand P = 14 − 0.5Q, constant MC = $2, a big fixed cost of $40, so LRATC = 2 + 40/Q keeps falling. Compare three pricing rules.');
    const p = new Plot(plotEl, { xmax: 28, ymax: 15, xlabel: 'Quantity, Q', ylabel: 'Price and cost ($)' });
    const cases = [
      { name: 'Unregulated monopoly', Q: 12, P: 8 },
      { name: 'Regulate P = MC', Q: 24, P: 2 },
      { name: 'Regulate P = LRATC', Q: 20, P: 4 },
    ];
    let k = 0;
    chips(side, cases.map((c) => c.name), (i) => { k = i; draw(); }, { active: [0] });
    side.appendChild(mk('<div class="legend"><span><i class="sw-acc"></i>Demand</span><span><i class="sw-ic"></i>MR</span><span><i class="sw-opt"></i>MC</span><span><i class="sw-ink"></i>LRATC</span></div>'));
    const rd = readout(side), vd = verdict(side);
    const AC = (Q) => 2 + 40 / Q;
    function draw() {
      p.clear();
      const { Q, P } = cases[k], a = AC(Q), pi = (P - a) * Q, dwl = 0.5 * (24 - Q) * (14 - 0.5 * Q - 2);
      if (Math.abs(pi) > 0.01) p.rect(0, Math.min(P, a), Q, Math.max(P, a), pi > 0 ? 'zone-better' : 'zone-worse');
      if (Q < 24) p.path([[Q, 14 - 0.5 * Q], [24, 2], [Q, 2]], 'zone-dwl', true);
      p.line(0, 14, 28, 0, 'curve c3'); p.line(0, 14, 14, 0, 'curve ic');
      p.line(0, 2, 28, 2, 'curve c4'); p.fn(AC, 2.9, 28, 'curve c2');
      p.text(27.5, 0.4, 'D', 'clabel', 0, -8, 'end'); p.text(14, 0, 'MR', 'clabel', 4, -8);
      p.text(27.8, 2, 'MC', 'clabel', 0, -6, 'end'); p.text(27.8, AC(27.8), 'LRATC', 'clabel', 0, -8, 'end');
      p.line(Q, 0, Q, Math.max(P, a), 'guide-v'); p.line(0, P, Q, P, 'guide-h');
      p.dot(Q, P, 7, 'pt-opt');
      rd.set([['Price', '$' + fmt(P)], ['Quantity', fmt(Q)], ['LRATC at that Q', '$' + fmt(a)], ['Profit = (P − LRATC) × Q', money(pi)], ['Deadweight loss', '$' + fmt(dwl)]]);
      if (k === 0) vd.set('bad', `MR = 14 − Q = 2 gives Q = 12, P = $8. Profit = $${fmt(pi)}, but DWL = ½ × 12 × 6 = <b>$36</b>.`);
      else if (k === 1) vd.set('bad', `P = MC = $2 gives the efficient Q = 24 (no DWL), but P &lt; LRATC = $${fmt(a)}: a <b>loss of $40</b> (the fixed cost). The firm would leave the market.`);
      else vd.set('good', `P = LRATC: 14 − 0.5Q = 2 + 40/Q gives Q = 20, P = $4. The firm <b>breaks even</b> and serves all buyers at that price. A small DWL ($4) remains, far less than $36.`);
    }
    draw();
  });

  /* ---------- 10.3 Markup rule: P/MC = 1 / (1 + 1/E) ---------- */
  reg('markupRule', (root) => {
    const { plotEl, side } = shell(root, 'Elasticity and market power',
      'At the profit-maximizing output, P / MC = 1 / (1 + 1/E) and the Lerner index (P − MC)/P = −1/E. Less elastic demand (E closer to −1) means a bigger markup.');
    const p = new Plot(plotEl, { xmax: 10.5, ymax: 6, xlabel: 'Elasticity of demand |E|', ylabel: 'Price as a multiple of MC, P/MC' });
    let E = 1.8;
    const ex = [['US hospital', 1.02, 51], ['iPad 2010', 1.8], ['iPad 2011', 2.06], ['Brand names', 3], ['Corner stores', 5], ['Supermarkets', 10]];
    const sl = slider(side, { label: 'Price elasticity E', min: 1.1, max: 10, step: 0.01, value: E, format: (v) => '−' + fmt(v), onInput: (v) => { E = v; draw(); } });
    chips(side, ex.slice(1).map((x) => x[0]), (i) => { E = ex[i + 1][1]; sl.set(E); draw(); });
    const rd = readout(side), vd = verdict(side);
    const ratio = (e) => 1 / (1 - 1 / e);
    function draw() {
      p.clear();
      p.fn(ratio, 1.2, 10.5, 'curve c3');
      p.line(0, 1, 10.5, 1, 'guide-h'); p.text(10.4, 1, 'P = MC (perfect competition)', 'clabel', 0, 16, 'end');
      ex.slice(1).forEach(([n, e]) => { p.dot(e, ratio(e), 3.5, 'pt'); });
      p.line(E, 0, E, ratio(E), 'guide-v'); p.dot(E, ratio(E), 7, 'pt-opt');
      p.text(E, ratio(E), `P/MC = ${fmt(ratio(E))}`, 'ilabel', 10, -8);
      const L = 1 / E;
      rd.set([['E', '−' + fmt(E)], ['Lerner index = −1/E', fmt(L)], ['P / MC = 1/(1 + 1/E)', fmt(ratio(E))], ['If MC = $100, price', '$' + fmt(100 * ratio(E))]]);
      vd.set(E < 2.5 ? 'ic' : 'good', E < 2.5 ? `Demand is not very elastic: buyers are not price sensitive, so the firm marks price up to <b>${fmt(ratio(E))}× MC</b> (Lerner ${fmt(L)}).` : `More elastic demand (more substitutes, more competitors): price is only <b>${fmt(ratio(E))}× MC</b>. As |E| → ∞ the firm loses its market power and P → MC.`);
    }
    draw();
  });

  /* ---------- 10.2 Two-plant monopolist ---------- */
  reg('twoPlant', (root) => {
    const { plotEl, side } = shell(root, 'Splitting output between two plants',
      'The firm must make 12 units. Low-cost plant: MC = q. High-cost plant: MC = 2q. Move units between plants. The horizontal axis is the high-cost plant\'s output; the low-cost plant makes the rest.');
    const p = new Plot(plotEl, { xmax: 12, ymax: 25, xlabel: 'High-cost plant output qH (low-cost makes 12 − qH)', ylabel: 'Marginal cost ($)' });
    let qH = 6, cancel;
    const sl = slider(side, { label: 'High-cost plant output, q<sub>H</sub>', min: 0, max: 12, step: 0.25, value: qH, onInput: (v) => { if (cancel) cancel(); qH = v; draw(); } });
    const r = row(side);
    button(r, 'Equalize MCs', () => { if (cancel) cancel(); const from = qH; cancel = tween(700, (e) => { qH = from + (4 - from) * e; sl.set(qH); draw(); }); }, true);
    button(r, 'Split 50/50', () => { if (cancel) cancel(); qH = 6; sl.set(6); draw(); });
    side.appendChild(mk('<div class="legend"><span><i class="sw-bad"></i>MC high-cost = 2q<sub>H</sub></span><span><i class="sw-opt"></i>MC low-cost = q<sub>L</sub></span></div>'));
    const rd = readout(side), vd = verdict(side);
    const TC = (h) => h * h + (12 - h) * (12 - h) / 2;
    function draw() {
      p.clear();
      const qL = 12 - qH, mH = 2 * qH, mL = qL;
      p.fn((h) => 2 * h, 0, 12, 'curve bad'); p.fn((h) => 12 - h, 0, 12, 'curve c4');
      p.text(11.5, 23, 'MC high-cost', 'clabel', 0, 0, 'end'); p.text(0.3, 12, 'MC low-cost', 'clabel', 4, -8);
      p.dot(4, 8, 4, 'ring-opt');
      p.line(qH, 0, qH, Math.max(mH, mL), 'guide-v');
      p.dot(qH, mH, 6, 'pt-bad'); p.dot(qH, mL, 6, 'pt-opt');
      rd.set([['High-cost: q<sub>H</sub>, MC', `${fmt(qH)}, $${fmt(mH)}`], ['Low-cost: q<sub>L</sub>, MC', `${fmt(qL)}, $${fmt(mL)}`], ['Total cost', '$' + fmt(TC(qH))], ['Extra cost vs best split', '$' + fmt(TC(qH) - TC(4))]]);
      if (Math.abs(mH - mL) < 0.3) vd.set('good', `<b>MC<sub>H</sub> = MC<sub>L</sub> = $8</b>: q<sub>H</sub> = 4, q<sub>L</sub> = 8. Total cost is as low as possible ($48). The low-cost plant makes twice as much.`);
      else if (mH > mL) vd.set('bad', `MC in the high-cost plant ($${fmt(mH)}) &gt; low-cost plant ($${fmt(mL)}). Moving one unit to the low-cost plant saves about $${fmt(mH - mL)}. <b>Shift output to the low-cost plant.</b>`);
      else vd.set('bad', `MC in the low-cost plant ($${fmt(mL)}) is now higher than the high-cost plant ($${fmt(mH)}). Shift some output back.`);
    }
    draw();
  });
})();
