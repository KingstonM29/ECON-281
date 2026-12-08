/* Chapter 12 interactive figures: Cournot reaction curves (collusion, cheating, Nash, Stackelberg),
   a Bertrand price war, Cournot with n firms, and Bertrand competition with differentiated goods. */
(function () {
  const { Plot, fmt, tween } = Graph;
  const { mk, shell, slider, chips, readout, verdict, button, row } = UI;
  const reg = Study.registerWidget;
  const money = (v) => (v < -0.004 ? '−$' : '$') + (Math.round(Math.abs(v) * 100) / 100).toLocaleString();

  /* ---------- 12.1, 12.3, 12.4 Cournot lab ---------- */
  reg('cournotLab', (root) => {
    const { plotEl, side } = shell(root, 'Cournot quantity competition: reaction curves',
      'Each firm picks its output given the other\'s. Drag the point (q₁, q₂), or let the firms best-respond one at a time and watch them settle at the Nash equilibrium where the reaction curves cross.');
    const markets = [
      { name: 'Lecture: P = 200 − 3Q, MC = $20', a: 200, b: 3, c1: 20, c2: 20, max: 65 },
      { name: 'Airlines: P = 339 − Q, MC = $147 each', a: 339, b: 1, c1: 147, c2: 147, max: 200 },
      { name: 'Airlines: MC₁ = $129, MC₂ = $147', a: 339, b: 1, c1: 129, c2: 147, max: 220 },
    ];
    let m = markets[0], q1 = 15, q2 = 15, cancel, h, p;
    const R1 = (y) => Math.max(0, (m.a - m.c1 - m.b * y) / (2 * m.b));
    const R2 = (x) => Math.max(0, (m.a - m.c2 - m.b * x) / (2 * m.b));
    const nash = () => { const x = (m.a - 2 * m.c1 + m.c2) / (3 * m.b), y = (m.a - 2 * m.c2 + m.c1) / (3 * m.b); return [x, y]; };
    const stack = () => { const x = (m.a - 2 * m.c1 + m.c2) / (2 * m.b); return [x, R2(x)]; };
    const price = (x, y) => Math.max(0, m.a - m.b * (x + y));
    function build() {
      plotEl.innerHTML = '';
      p = new Plot(plotEl, { xmax: m.max, ymax: m.max, xlabel: 'Firm 1 output, q₁', ylabel: 'Firm 2 output, q₂' });
      h = p.handle(q1, q2, { label: 'Output pair (q₁, q₂)', step: m.max / 60, onMove: (x, y) => { if (cancel) cancel(); q1 = x; q2 = y; draw(); } });
    }
    const go = (x, y, ms = 700) => { if (cancel) cancel(); const f1 = q1, f2 = q2; cancel = tween(ms, (e) => { q1 = f1 + (x - f1) * e; q2 = f2 + (y - f2) * e; draw(); }); };
    chips(side, markets.map((x) => x.name), (i) => {
      if (cancel) cancel(); m = markets[i];
      [q1, q2] = i === 0 ? [15, 15] : [m.max * 0.15, m.max * 0.75];
      build(); presetRow(); draw();
    }, { active: [0] });
    const pr = mk('<div></div>'); side.appendChild(pr);
    function presetRow() {
      pr.innerHTML = '';
      const r1 = row(pr);
      button(r1, 'Firm 1 best-responds', () => go(R1(q2), q2), true);
      button(r1, 'Firm 2 best-responds', () => go(q1, R2(q1)), true);
      pr.appendChild(mk('<p class="lab-note">Jump to:</p>'));
      const r2 = row(pr);
      if (m === markets[0]) {
        button(r2, 'Collude 15 / 15', () => go(15, 15));
        button(r2, 'Firm 1 cheats 20 / 15', () => go(20, 15));
        button(r2, 'Both make 30', () => go(30, 30));
      }
      button(r2, 'Nash equilibrium', () => go(...nash()));
      button(r2, 'Stackelberg (Firm 1 leads)', () => go(...stack()));
      r2.querySelectorAll('.btn').forEach((b) => b.classList.add('small'));
    }
    side.appendChild(mk('<div class="legend"><span><i class="sw-acc"></i>Firm 1 reaction curve</span><span><i class="sw-ic"></i>Firm 2 reaction curve</span><span><i class="sw-ink"></i>Collusion: q₁ + q₂ = monopoly Q</span></div>'));
    const rd = readout(side), vd = verdict(side);
    function draw() {
      p.clear();
      const k1 = (m.a - m.c1) / m.b, k2 = (m.a - m.c2) / m.b;
      p.line(k1 / 2, 0, 0, k1, 'curve c3');
      p.line(0, k2 / 2, k2, 0, 'curve ic');
      if (m.c1 === m.c2) { const Qm = (m.a - m.c1) / (2 * m.b); p.line(Qm, 0, 0, Qm, 'curve ray'); p.text(Qm * 0.08, Qm * 0.92, 'collusion', 'clabel', 8, 0); }
      p.text(k1 / 2, 0, 'R₁', 'clabel', 6, -8); p.text(0, k1, 'R₁', 'clabel', 8, 14);
      p.text(k2, 0, 'R₂', 'clabel', -4, -8, 'end'); p.text(0, k2 / 2, 'R₂', 'clabel', 8, -8);
      const [nx, ny] = nash(), [sx, sy] = stack();
      p.dot(nx, ny, 5, 'ring-opt'); p.text(nx, ny, 'Nash', 'clabel', 10, -8);
      p.dot(sx, sy, 5, 'ring-opt'); p.text(sx, sy, 'Stackelberg', 'clabel', 10, 14);
      p.line(q1, 0, q1, q2, 'guide-v'); p.line(0, q2, q1, q2, 'guide-h');
      h.set(q1, q2);
      const P = price(q1, q2), pi1 = (P - m.c1) * q1, pi2 = (P - m.c2) * q2;
      const b1 = R1(q2), b2 = R2(q1), pb1 = (price(b1, q2) - m.c1) * b1, pb2 = (price(q1, b2) - m.c2) * b2;
      rd.set([['q₁ / q₂ / Q', `${fmt(q1)} / ${fmt(q2)} / ${fmt(q1 + q2)}`], ['Price P = a − bQ', '$' + fmt(P)], ['Profit firm 1 = (P − MC₁) q₁', money(pi1)], ['Profit firm 2 = (P − MC₂) q₂', money(pi2)], ['Industry profit', money(pi1 + pi2)],
        ['Firm 1 best reply → profit', `${fmt(b1)} → ${money(pb1)}`], ['Firm 2 best reply → profit', `${fmt(b2)} → ${money(pb2)}`]]);
      const tol = m.max / 150, on1 = Math.abs(q1 - b1) < tol, on2 = Math.abs(q2 - b2) < tol;
      if (on1 && on2) vd.set('good', `<b>Nash equilibrium.</b> Each firm is on its reaction curve: neither can raise its profit by changing output alone. Q = ${fmt(q1 + q2)}, P = $${fmt(P)}.`);
      else if (Math.abs(q1 - sx) < tol && Math.abs(q2 - sy) < tol) vd.set('ic', `<b>Stackelberg:</b> Firm 1 moves first and picks a big output, knowing Firm 2 will reply on R₂. Firm 1 is <i>not</i> on its own reaction curve (it would cut back if it could move again), but it committed first. First-mover advantage: ${money(pi1)} vs ${money(pi2)}.`);
      else {
        const msg = [];
        if (!on1) msg.push(`Firm 1 would switch to ${fmt(b1)} and earn ${money(pb1)} instead of ${money(pi1)}`);
        if (!on2) msg.push(`Firm 2 would switch to ${fmt(b2)} and earn ${money(pb2)} instead of ${money(pi2)}`);
        vd.set('bad', `<b>Not stable.</b> ${msg.join('; ')}.` + (m === markets[0] && Math.abs(q1 - 15) < 0.5 && Math.abs(q2 - 15) < 0.5 ? ' This is why cartels break down: each firm gains by cheating.' : ''));
      }
    }
    build(); presetRow(); draw();
  });

  /* ---------- 12.2 Bertrand price war with identical goods ---------- */
  reg('priceWar', (root) => {
    const { plotEl, side } = shell(root, 'Bertrand price war with identical goods',
      'P = 200 − 3Q, MC = $20 for both firms. Buyers all go to the cheaper firm. Starting from the cartel price of $110, each firm in turn undercuts the other by $10.');
    const p = new Plot(plotEl, { xmax: 10, ymax: 120, xlabel: 'Round', ylabel: 'Price ($)' });
    let hist = [[110, 110]];
    const r = row(side);
    button(r, 'Next undercut', () => { const [a, b] = hist[hist.length - 1]; if (Math.min(a, b) <= 20) return; const t = hist.length % 2 ? [Math.max(20, b - 10), b] : [a, Math.max(20, a - 10)]; hist.push(t); draw(); }, true);
    button(r, 'Run to the end', () => { let k = 0; const id = setInterval(() => { const [a, b] = hist[hist.length - 1]; if (Math.min(a, b) <= 20 || k++ > 12) { clearInterval(id); return; } hist.push(hist.length % 2 ? [Math.max(20, b - 10), b] : [a, Math.max(20, a - 10)]); draw(); }, 260); });
    button(r, 'Reset', () => { hist = [[110, 110]]; draw(); });
    side.appendChild(mk('<div class="legend"><span><i class="sw-acc"></i>Firm 1 price</span><span><i class="sw-ic"></i>Firm 2 price</span><span><i class="sw-opt"></i>MC = AVC</span></div>'));
    const rd = readout(side), vd = verdict(side);
    function draw() {
      p.clear();
      p.line(0, 20, 10, 20, 'curve c4'); p.text(9.9, 20, 'MC = $20', 'clabel', 0, -6, 'end');
      p.path(hist.map((x, i) => [i, x[0]]), 'curve c3'); p.path(hist.map((x, i) => [i, x[1]]), 'curve ic');
      hist.forEach((x, i) => { p.dot(i, x[0], 4, 'pt'); p.dot(i, x[1], 3, 'pt-ic'); });
      const [a, b] = hist[hist.length - 1], P = Math.min(a, b), Q = (200 - P) / 3;
      const s1 = a < b ? 1 : a > b ? 0 : 0.5;
      const pi1 = (P - 20) * Q * s1, pi2 = (P - 20) * Q * (1 - s1);
      rd.set([['Round', hist.length - 1], ['Firm 1 / Firm 2 price', `$${fmt(a)} / $${fmt(b)}`], ['Market price and Q', `$${fmt(P)}, Q = ${fmt(Q)}`], ['Who sells', s1 === 1 ? 'Firm 1 takes the whole market' : s1 === 0 ? 'Firm 2 takes the whole market' : 'They split it'], ['Profit firm 1 / firm 2', `${money(pi1)} / ${money(pi2)}`]]);
      if (P <= 20) vd.set('bad', `<b>P = MC = AVC = $20.</b> Nobody can undercut without losing money on every sale. Operating profit = 0 for both. With identical goods, just <b>two</b> firms give the competitive outcome.`);
      else if (hist.length === 1) vd.set('ic', 'Both charge the cartel price and split the market: $1,350 each. But either firm could cut its price a little and take <b>all</b> the buyers.');
      else vd.set('ic', `The cheaper firm gets every buyer. The other firm\'s best reply is to undercut again. Price keeps falling while it is above MC.`);
    }
    draw();
  });

  /* ---------- 12.3 Cournot with n firms ---------- */
  reg('cournotN', (root) => {
    const { plotEl, side } = shell(root, 'More firms in Cournot competition',
      'P = 200 − 3Q and MC = $20 for every firm. With n identical Cournot firms, each produces q = (a − c) / ((n + 1)b). Add firms and watch the outcome move from monopoly toward perfect competition.');
    const p = new Plot(plotEl, { xmax: 20.5, ymax: 120, xlabel: 'Number of firms, n', ylabel: 'Market price ($)' });
    let n = 2;
    slider(side, { label: 'Number of firms, n', min: 1, max: 20, step: 1, value: n, format: (v) => fmt(v, 0), onInput: (v) => { n = v; draw(); } });
    const rd = readout(side), vd = verdict(side);
    const P = (k) => 20 + 180 / (k + 1);
    function draw() {
      p.clear();
      p.line(0, 110, 20.5, 110, 'guide-h'); p.text(20.4, 110, 'Monopoly price $110', 'clabel', 0, -6, 'end');
      p.line(0, 20, 20.5, 20, 'curve c4'); p.text(20.4, 20, 'Competitive price = MC = $20', 'clabel', 0, -6, 'end');
      for (let k = 1; k <= 20; k++) p.dot(k, P(k), k === n ? 7 : 3.5, k === n ? 'pt-opt' : 'pt');
      const Q = (60 * n) / (n + 1), q = Q / n, pr = P(n), each = (pr - 20) * q;
      rd.set([['Each firm\'s q = 60/(n + 1)', fmt(q)], ['Total Q = 60n/(n + 1)', fmt(Q)], ['Price = 20 + 180/(n + 1)', '$' + fmt(pr)], ['Profit per firm', money(each)], ['Industry profit', money(each * n)], ['Lerner index (P − MC)/P', fmt((pr - 20) / pr)]]);
      if (n === 1) vd.set('ic', 'One firm is a monopolist: Q = 30, P = $110, profit $2,700.');
      else if (n === 2) vd.set('ic', 'Duopoly (the lecture example): each makes 20, Q = 40, P = $80, $1,200 each. Industry profit $2,400 &lt; $2,700.');
      else vd.set('good', `With ${n} firms, total output is closer to the competitive 60 and the price is closer to MC. As n grows, P → $20 and profit → 0.`);
    }
    draw();
  });

  /* ---------- 12.5 Bertrand with differentiated goods (Coke vs Pepsi) ---------- */
  reg('bertrandLab', (root) => {
    const { plotEl, side } = shell(root, 'Bertrand competition with differentiated goods',
      'Coke: Q₁ = 64 − 4P₁ + 2P₂. Pepsi: Q₂ = 50 − 5P₂ + P₁. MC = $4 for both. Reaction curves slope up: if the rival raises its price, you raise yours too. Drag the price pair or let them best-respond.');
    const p = new Plot(plotEl, { xmax: 20, ymax: 16, xlabel: 'Coke price, P₁ ($)', ylabel: 'Pepsi price, P₂ ($)' });
    let P1 = 6, P2 = 14, cancel;
    const R1 = (p2) => 10 + p2 / 4, R2 = (p1) => 7 + p1 / 10;
    const N1 = 470 / 39, N2 = 7 + N1 / 10;
    const h = p.handle(P1, P2, { label: 'Price pair (P₁, P₂)', step: 0.25, onMove: (x, y) => { if (cancel) cancel(); P1 = x; P2 = y; draw(); } });
    const go = (x, y) => { if (cancel) cancel(); const f1 = P1, f2 = P2; cancel = tween(700, (e) => { P1 = f1 + (x - f1) * e; P2 = f2 + (y - f2) * e; draw(); }); };
    const r = row(side);
    button(r, 'Coke best-responds', () => go(R1(P2), P2), true);
    button(r, 'Pepsi best-responds', () => go(P1, R2(P1)), true);
    button(r, 'Nash equilibrium', () => go(N1, N2));
    side.appendChild(mk('<div class="legend"><span><i class="sw-acc"></i>Coke reaction P₁ = 10 + P₂/4</span><span><i class="sw-ic"></i>Pepsi reaction P₂ = 7 + P₁/10</span></div>'));
    const rd = readout(side), vd = verdict(side);
    function draw() {
      p.clear();
      p.line(R1(0), 0, R1(16), 16, 'curve c3'); p.line(0, R2(0), 20, R2(20), 'curve ic');
      p.text(R1(16), 16, 'Coke', 'clabel', 6, 14); p.text(20, R2(20), 'Pepsi', 'clabel', -4, -8, 'end');
      p.dot(N1, N2, 5, 'ring-opt'); p.text(N1, N2, 'Nash', 'clabel', 10, 18);
      p.line(P1, 0, P1, P2, 'guide-v'); p.line(0, P2, P1, P2, 'guide-h');
      h.set(P1, P2);
      const Q1 = Math.max(0, 64 - 4 * P1 + 2 * P2), Q2 = Math.max(0, 50 - 5 * P2 + P1), pi1 = (P1 - 4) * Q1, pi2 = (P2 - 4) * Q2;
      const b1 = R1(P2), b2 = R2(P1);
      rd.set([['P₁ / P₂', `$${fmt(P1)} / $${fmt(P2)}`], ['Q₁ = 64 − 4P₁ + 2P₂', fmt(Q1)], ['Q₂ = 50 − 5P₂ + P₁', fmt(Q2)], ['Profit Coke / Pepsi', `${money(pi1)} / ${money(pi2)}`], ['Coke best reply to P₂', '$' + fmt(b1)], ['Pepsi best reply to P₁', '$' + fmt(b2)]]);
      const on1 = Math.abs(P1 - b1) < 0.08, on2 = Math.abs(P2 - b2) < 0.08;
      if (on1 && on2) vd.set('good', `<b>Bertrand–Nash equilibrium:</b> P₁ = $12.05, P₂ = $8.21. Both prices stay well above MC = $4: differentiation softens price competition. Coke has more brand loyalty (less elastic demand), so it charges more and earns more ($259 vs $88).`);
      else vd.set('bad', `Not an equilibrium. ${on1 ? '' : `Coke would rather charge $${fmt(b1)}. `}${on2 ? '' : `Pepsi would rather charge $${fmt(b2)}.`}`);
    }
    draw();
  });
})();
