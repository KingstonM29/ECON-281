/* Chapter 12 · Oligopoly (Imperfect Competition). Follows the Chapter 12 lecture slides. */
(function () {
  const F = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;

  const s121 = `
    <p>A monopolist earns the highest profit possible. In an <b>oligopoly</b> a few firms compete; we focus on a <b>duopoly</b> (two firms). Their combined profit is lower than a monopolist's, unless they collude.</p>
    <div class="table-wrap"><table><thead><tr><th></th><th>Monopoly</th><th>Oligopoly</th><th>Monopolistic competition</th><th>Perfect competition</th></tr></thead><tbody>
      <tr><td>Number of firms</td><td>One</td><td>Few</td><td>Many</td><td>Many</td></tr>
      <tr><td>Product</td><td>Unique</td><td>Identical or differentiated</td><td>Differentiated</td><td>Identical</td></tr>
      <tr><td>Barriers to entry</td><td>Many</td><td>Some</td><td>None</td><td>None</td></tr>
      <tr><td>LR profit</td><td>Positive</td><td>Positive, unless they fight a price war</td><td>$0</td><td>$0</td></tr>
    </tbody></table></div>
    <p>Two options for oligopolists: (1) form a <b>cartel</b> (a group of firms acting together) and <b>collude</b> (agree on quantity or price) to act as a monopolist, or (2) act independently and compete in price or quantity.</p>
    <h3>The cartel: P = 200 − 3Q, MC = ATC = $20, FC = 0</h3>
    <ol>
      <li>Act like a monopolist (midpoint rule): P = ½(200 + 20) = <b>$110</b>; 110 = 200 − 3Q → <b>Q = 30</b>.</li>
      <li>Cartel profit = (110 − 20) × 30 = <b>$2,700</b>. Split it: 15 units and <b>$1,350</b> each.</li>
    </ol>
    <h3>Is the cartel stable? No.</h3>
    <div class="table-wrap"><table><thead><tr><th></th><th>Firm 1</th><th>Firm 2</th><th>Q</th><th>P = 200 − 3Q</th></tr></thead><tbody>
      <tr><td>Both keep the deal</td><td>15 → $1,350</td><td>15 → $1,350</td><td>30</td><td>$110</td></tr>
      <tr><td>Firm 1 cheats</td><td>20 → (95 − 20) × 20 = <b>$1,500</b></td><td>15 → (95 − 20) × 15 = $1,125</td><td>35</td><td>$95</td></tr>
    </tbody></table></div>
    <p>Each firm gains by producing more than agreed, at the other's expense. Firm 2 sees the same thing. So <b>cartels tend to be unstable</b>. OPEC: members produce more than their quotas, and their costs differ, so they fight over quotas (low-cost members should produce more, from Ch 10).</p>
    <div class="callout key"><span class="tag">When is collusion more likely to last?</span><ul>
      <li>Firms interact <b>repeatedly</b>: a cheater gets detected and punished.</li>
      <li>The cheater <b>cares about future profits</b>, so the threat of punishment works.</li>
      <li><b>Fewer firms</b>: easier to agree and cooperate.</li>
      <li><b>Similar costs</b>: less fighting over quotas.</li>
    </ul></div>
    <p class="muted">If they can't collude (it's illegal or unstable), how do they compete? Identical goods: Bertrand price competition (12.2, airlines in low season), Cournot quantity competition (12.3, airlines in high season), or Stackelberg leader–follower (12.4). Differentiated goods: Bertrand price competition (12.5, Coke vs Pepsi).</p>
  `;

  const s122 = `
    <p><b>Assumptions:</b> identical products; firms choose <b>prices</b>, simultaneously. Fits when firms are already committed to a quantity, like airlines whose capacity (planes) is fixed in the short run.</p>
    <p><b>Low season:</b> lots of empty seats. If P &gt; AVC, each airline can steal all of its rival's passengers by charging a little less. The rival undercuts back. The <b>price war</b> ends at</p>
    <div class="eq"><span class="lbl">Bertrand (identical goods)</span> P<sub>1</sub> = P<sub>2</sub> = AVC = MC &nbsp;→&nbsp; operating profit = 0</div>
    <p>Only <b>two firms</b> are needed to get the competitive outcome. Airlines lose money in low seasons (other costs of running an airline) and must make it back in high seasons.</p>
    <div data-widget="priceWar"></div>
  `;

  const s123 = `
    <p><b>High season:</b> no empty seats. Airlines compete on <b>capacity</b>, i.e. quantity. They choose capacity years ahead (a new plane takes about 3 years), taking the rival's capacity into account.</p>
    <p><b>Assumptions:</b> identical products, one market price; firms choose <b>quantities</b>, simultaneously; each picks the profit-maximizing q given the other's q.</p>
    <p>Expect oligopoly output, price and profit to be between monopoly and perfect competition. Could each firm just make the monopoly output of 30? Then Q = 60, P = 200 − 180 = $20 = ATC, and both earn $0. Each firm must account for its rival's output.</p>
    <h3>Step 1: residual demand</h3>
    <p>The demand left over for Firm 1 given q<sub>2</sub>. Replace Q with q<sub>1</sub> + q<sub>2</sub> and group the constant:</p>
    <div class="eq"><span class="lbl">Residual demand</span> P = 200 − 3(q<sub>1</sub> + q<sub>2</sub>) = (200 − 3q<sub>2</sub>) − 3q<sub>1</sub></div>
    <p>Firm 1 treats q<sub>2</sub> as a constant. If q<sub>2</sub> = 20: P = 140 − 3q<sub>1</sub>, the market demand shifted left by 20 units.</p>
    <h3>Step 2: reaction (best-response) curve</h3>
    <p>Apply MR = MC to the residual demand (Method 1 from Ch 10, double the slope on q<sub>1</sub>):</p>
    <div class="eq"><span class="lbl">Firm 1</span> MR<sub>1</sub> = (200 − 3q<sub>2</sub>) − 6q<sub>1</sub> = 20 &nbsp;→&nbsp; q<sub>1</sub> = 30 − ½ q<sub>2</sub></div>
    <p>Downward sloping: q<sub>2</sub> ↑ → Firm 1's residual demand ↓ → q<sub>1</sub> ↓. Intercepts: q<sub>2</sub> = 0 → q<sub>1</sub> = 30 (the monopoly output); q<sub>2</sub> = 60 → q<sub>1</sub> = 0 (P would be $20 − 3q<sub>1</sub> &lt; ATC). <b>By symmetry</b> (same costs): q<sub>2</sub> = 30 − ½ q<sub>1</sub>.</p>
    <h3>Step 3: Nash equilibrium</h3>
    <div class="callout def"><span class="tag">Nash equilibrium</span><p>Each firm does the best it can given what its rivals do. No firm wants to change on its own, so the outcome is stable. Graphically: where the reaction curves cross.</p></div>
    <p><b>Algebra:</b> substitute one reaction curve into the other: q<sub>1</sub> = 30 − ½(30 − ½q<sub>1</sub>) = 15 + ¼q<sub>1</sub> → ¾q<sub>1</sub> = 15 → <b>q<sub>1</sub> = 20</b>, and q<sub>2</sub> = 30 − 10 = <b>20</b>.<br><b>Shortcut for identical firms:</b> set q<sub>1</sub> = q<sub>2</sub> in one reaction curve: q = 30 − ½q → 1.5q = 30 → q = 20.</p>
    <h3>Step 4: price and profits</h3>
    <p>Q = 40, P = 200 − 3(40) = <b>$80</b>. π each = (80 − 20) × 20 = <b>$1,200</b> &lt; $1,350 under collusion.</p>
    <div data-widget="cournotLab"></div>
    <p class="muted">How do they get there? Firm 1 expects Firm 2 to make at most 30. If q<sub>2</sub> = 30, q<sub>1</sub> = 15. But if q<sub>1</sub> = 15, Firm 2 makes 22.5; then q<sub>1</sub> = 18.75… The thinking converges to 20. Press the best-response buttons to watch it.</p>
    <div class="table-wrap"><table><thead><tr><th></th><th>Monopoly / cartel</th><th>Cournot duopoly</th><th>Perfect competition</th></tr></thead><tbody>
      <tr><td>Total output</td><td>30</td><td>40</td><td>60</td></tr>
      <tr><td>Price</td><td>$110</td><td>$80</td><td>$20 = MC</td></tr>
      <tr><td>Industry profit</td><td>$2,700 (largest)</td><td>$2,400</td><td>$0</td></tr>
      <tr><td>Profit per firm</td><td>$1,350 (colluding)</td><td>$1,200</td><td>$0</td></tr>
    </tbody></table></div>
    <h3>More firms</h3>
    <p>As the number of Cournot firms rises, total output rises toward the competitive quantity, the price falls toward MC, and profit per firm and industry profit fall toward $0.</p>
    <div data-widget="cournotN"></div>
    <h3>Different costs (Ch 12 Exercise Q1)</h3>
    <p>Airlines: P = 339 − Q. With MC = $147 for both: q = 64 each, P = $211, π = $4,096 each. If American's MC falls to $129: <b>q<sub>1</sub> = 76, q<sub>2</sub> = 58</b>, P = $205, π<sub>1</sub> = $5,776, π<sub>2</sub> = $3,364. The low-cost firm produces more and earns more. That's why American became the largest US airline (2015: about 166 million passengers at roughly $5 profit each ≈ $828 million).</p>
  `;

  const s124 = `
    <p>Firm 1 (American, the low-cost firm) becomes the <b>leader</b>: it moves first and picks q<sub>1</sub>. Firm 2, the <b>follower</b>, sees q<sub>1</sub> and then picks q<sub>2</sub> from its reaction curve. Both have some market power.</p>
    <p>Will the leader just produce its Cournot quantity (76)? No: it uses its <b>first-mover advantage</b> to produce more and force the follower to produce less. (Apple moved first with the iPad in 2010 and out-earned rivals for three years.)</p>
    <h3>Solving it (P = 339 − Q, MC₁ = $129, MC₂ = $147)</h3>
    <ol>
      <li><b>Follower's reaction curve</b> (from Worksheet 1): q<sub>2</sub> = 96 − ½q<sub>1</sub>.</li>
      <li><b>Plug it into demand</b>: Q = q<sub>1</sub> + 96 − ½q<sub>1</sub> = 96 + ½q<sub>1</sub>, so P = 339 − 96 − ½q<sub>1</sub> = <b>243 − ½q<sub>1</sub></b> (the leader's demand, accounting for the follower).</li>
      <li><b>Leader's MR = MC</b>: MR<sub>1</sub> = 243 − q<sub>1</sub> = 129 → <b>q<sub>1</sub> = 114</b> (&gt; 76).</li>
      <li><b>Follower</b>: q<sub>2</sub> = 96 − 57 = <b>39</b> (&lt; 58).</li>
      <li>Q = 153, P = 339 − 153 = <b>$186</b>. π<sub>1</sub> = (186 − 129) × 114 = <b>$6,498</b>; π<sub>2</sub> = (186 − 147) × 39 = <b>$1,521</b>.</li>
    </ol>
    <div class="table-wrap"><table><thead><tr><th></th><th>q<sub>1</sub></th><th>q<sub>2</sub></th><th>Q</th><th>P</th><th>π<sub>1</sub></th><th>π<sub>2</sub></th></tr></thead><tbody>
      <tr><td>Cournot, MC₁ = MC₂ = $147</td><td>64</td><td>64</td><td>128</td><td>$211</td><td>$4,096</td><td>$4,096</td></tr>
      <tr><td>Cournot, MC₁ = $129, MC₂ = $147</td><td>76</td><td>58</td><td>134</td><td>$205</td><td>$5,776</td><td>$3,364</td></tr>
      <tr><td>Stackelberg, Firm 1 leads</td><td>114</td><td>39</td><td>153</td><td>$186</td><td>$6,498</td><td>$1,521</td></tr>
    </tbody></table></div>
    <p>Compared with Cournot: the leader produces more and earns more, the follower produces less and earns less, total output rises and the price falls. Pick the "Airlines: MC₁ = $129" market in the reaction-curve lab above and press <b>Stackelberg</b>.</p>
  `;

  const s125 = `
    <p>Coke and Pepsi are <b>differentiated</b>: similar but not perfect substitutes. They compete on <b>price</b>, set simultaneously.</p>
    <div class="eq"><span class="lbl">Demand</span> Coke: Q<sub>1</sub> = 64 − 4P<sub>1</sub> + 2P<sub>2</sub> &nbsp;·&nbsp; Pepsi: Q<sub>2</sub> = 50 − 5P<sub>2</sub> + P<sub>1</sub> &nbsp;·&nbsp; MC = $4</div>
    <h3>1. Reaction curves</h3>
    <p>Substitutes, so prices move together: P<sub>2</sub> ↑ → demand for Coke ↑ → Coke raises P<sub>1</sub>.</p>
    <ol>
      <li><b>Inverse demand for Coke</b> (P<sub>2</sub> is a constant): 4P<sub>1</sub> = (64 + 2P<sub>2</sub>) − Q<sub>1</sub> → P<sub>1</sub> = (16 + ½P<sub>2</sub>) − ¼Q<sub>1</sub>. So a = 16 + ½P<sub>2</sub>, c = 4.</li>
      <li><b>Midpoint rule</b> (Method 2 from Ch 10): P<sub>1</sub> = ½(16 + ½P<sub>2</sub> + 4) = <b>10 + ¼P<sub>2</sub></b>.</li>
      <li>Pepsi (Worksheet 2): 5P<sub>2</sub> = (50 + P<sub>1</sub>) − Q<sub>2</sub> → a = 10 + P<sub>1</sub>/5 → P<sub>2</sub> = ½(10 + P<sub>1</sub>/5 + 4) = <b>7 + P<sub>1</sub>/10</b>.</li>
    </ol>
    <h3>2. Nash equilibrium</h3>
    <p>Substitute: P<sub>1</sub> = 10 + ¼(7 + P<sub>1</sub>/10) = 47/4 + P<sub>1</sub>/40 → (39/40)P<sub>1</sub> = 47/4 → <b>P<sub>1</sub> = $12.05</b>. Then P<sub>2</sub> = 7 + 1.205 = <b>$8.21</b>.</p>
    <h3>3. Quantities and profits</h3>
    <p>Q<sub>1</sub> = 64 − 4(12.05) + 2(8.21) = 32.22; π<sub>1</sub> = (12.05 − 4) × 32.22 = <b>$259.37</b>. Q<sub>2</sub> = 50 − 5(8.21) + 12.05 = 21; π<sub>2</sub> = (8.21 − 4) × 21 = <b>$88.41</b>.</p>
    <div data-widget="bertrandLab"></div>
    <div class="callout key"><span class="tag">Why it matters</span><ol>
      <li><b>Differentiation softens price competition.</b> Cutting price doesn't steal every customer, so both prices stay above AVC ($12.05 and $8.21 &gt; $4) and both make an operating profit. With identical goods (12.2), P = AVC and profit = 0.</li>
      <li><b>Brand loyalty = market power.</b> Coke's demand is less elastic (E = −4 × 12.05/32.22 = −1.5 vs Pepsi −5 × 8.21/21 = −1.95), so Coke's Lerner index is 0.668 vs 0.513 and its P/MC is 3.01 vs 2.05.</li>
    </ol></div>
    <p><b>Application:</b> breakfast cereal (Kellogg, General Mills, Post, Quaker Oats) and Boston supermarkets both compete in Bertrand price competition with differentiated products. Brands and stores with stronger loyalty have less price-sensitive customers and charge higher markups.</p>
  `;

  const practice = [
    {
      source: 'Lecture 12.1', title: 'Is the cartel stable?', short: 'Cartel',
      prompt: '<p>P = 200 − 3Q. Both firms: MC = ATC = $20, FC = 0.</p>',
      widget: '<div data-widget="cournotLab"></div>',
      parts: [
        { l: 'a', q: 'Cartel output, price and profit.', a: '<p>Midpoint rule: P = ½(200 + 20) = <b>$110</b>, Q = <b>30</b>. Profit = 90 × 30 = <b>$2,700</b>, or $1,350 each at 15 units.</p>' },
        { l: 'b', q: 'Firm 1 secretly makes 20 while Firm 2 makes 15.', a: '<p>Q = 35, P = 200 − 105 = $95. π<sub>1</sub> = 75 × 20 = <b>$1,500</b> &gt; $1,350; π<sub>2</sub> = 75 × 15 = $1,125.</p>' },
        { l: 'c', q: 'What is Firm 1\'s best cheating output if Firm 2 sticks to 15?', a: '<p>Reaction curve: q<sub>1</sub> = 30 − ½(15) = <b>22.5</b>. Q = 37.5, P = $87.50, π<sub>1</sub> = 67.5 × 22.5 = $1,518.75.</p>' },
        { l: 'd', q: 'Why are cartels unstable? When can they last?', a: '<p>Each member gains by cheating. Collusion lasts better with repeated interaction (cheaters get punished), firms that care about future profit, few firms, and similar costs.</p>' },
      ],
    },
    {
      source: 'Worksheet 1', title: 'Cournot duopoly, step by step', short: 'Cournot',
      prompt: '<p>P = 200 − 3Q, MC<sub>1</sub> = MC<sub>2</sub> = $20.</p>',
      parts: [
        { l: 'a', q: 'Firm 1\'s residual demand when q<sub>2</sub> = 20.', a: '<p>P = (200 − 3 × 20) − 3q<sub>1</sub> = <b>140 − 3q<sub>1</sub></b>. Horizontal intercept 140/3 ≈ 46.7.</p>' },
        { l: 'b', q: 'Firm 1\'s reaction curve and its intercepts.', a: '<p>MR<sub>1</sub> = (200 − 3q<sub>2</sub>) − 6q<sub>1</sub> = 20 → <b>q<sub>1</sub> = 30 − ½q<sub>2</sub></b>. q<sub>1</sub> = 30 when q<sub>2</sub> = 0; q<sub>1</sub> = 0 when q<sub>2</sub> = 60.</p>' },
        { l: 'c', q: 'Nash equilibrium quantities.', a: '<p>Symmetric: q = 30 − ½q → <b>q<sub>1</sub> = q<sub>2</sub> = 20</b>.</p>' },
        { l: 'd', q: 'Price and profits; compare with collusion.', a: '<p>Q = 40, P = <b>$80</b>, π = 60 × 20 = <b>$1,200</b> each, $2,400 total &lt; $2,700 cartel.</p>' },
      ],
    },
    {
      source: 'Ch 12 Exercises Q1', title: 'Cournot with different costs', short: 'Asymmetric',
      prompt: '<p>Airlines: P = 339 − Q. MC<sub>1</sub> = $129 (American), MC<sub>2</sub> = $147 (United).</p>',
      parts: [
        { l: 'a', q: 'Both reaction curves.', a: '<p>Firm 1: (339 − q<sub>2</sub>) − 2q<sub>1</sub> = 129 → <b>q<sub>1</sub> = 105 − ½q<sub>2</sub></b>. Firm 2: (339 − q<sub>1</sub>) − 2q<sub>2</sub> = 147 → <b>q<sub>2</sub> = 96 − ½q<sub>1</sub></b>.</p>' },
        { l: 'b', q: 'Nash equilibrium.', a: '<p>q<sub>1</sub> = 105 − ½(96 − ½q<sub>1</sub>) = 57 + ¼q<sub>1</sub> → <b>q<sub>1</sub> = 76</b>; q<sub>2</sub> = 96 − 38 = <b>58</b>.</p>' },
        { l: 'c', q: 'Price and profits. Who earns more?', a: '<p>P = 339 − 134 = <b>$205</b>. π<sub>1</sub> = 76 × 76 = <b>$5,776</b>, π<sub>2</sub> = 58 × 58 = <b>$3,364</b>. The low-cost firm produces more and earns more.</p>' },
      ],
    },
    {
      source: 'Ch 12 Exercises Q2–Q3', title: 'Cournot vs Stackelberg: MC₁ = $147, MC₂ = $165', short: 'Stackelberg',
      prompt: '<p>Same demand P = 339 − Q. Now MC<sub>1</sub> = $147 and MC<sub>2</sub> = $165.</p>',
      parts: [
        { l: 'a', q: 'Cournot: reaction curves and equilibrium.', a: '<p>q<sub>1</sub> = 96 − ½q<sub>2</sub>; q<sub>2</sub> = 87 − ½q<sub>1</sub>. Solve: q<sub>1</sub> = 96 − ½(87 − ½q<sub>1</sub>) = 52.5 + ¼q<sub>1</sub> → <b>q<sub>1</sub> = 70, q<sub>2</sub> = 52</b>. P = <b>$217</b>, π<sub>1</sub> = 70 × 70 = <b>$4,900</b>, π<sub>2</sub> = 52 × 52 = <b>$2,704</b>.</p>' },
        { l: 'b', q: 'Stackelberg with Firm 1 leading: the leader\'s demand.', a: '<p>Plug q<sub>2</sub> = 87 − ½q<sub>1</sub> into demand: P = 339 − q<sub>1</sub> − 87 + ½q<sub>1</sub> = <b>252 − ½q<sub>1</sub></b>.</p>' },
        { l: 'c', q: 'Leader and follower outputs.', a: '<p>MR<sub>1</sub> = 252 − q<sub>1</sub> = 147 → <b>q<sub>1</sub> = 105</b>. q<sub>2</sub> = 87 − 52.5 = <b>34.5</b>.</p>' },
        { l: 'd', q: 'Price and profits; compare with Cournot.', a: '<p>Q = 139.5, P = <b>$199.50</b>. π<sub>1</sub> = 52.5 × 105 = <b>$5,512.50</b> (up from $4,900); π<sub>2</sub> = 34.5 × 34.5 = <b>$1,190.25</b> (down from $2,704). First-mover advantage.</p>' },
      ],
    },
    {
      source: 'Lecture 12.4', title: 'Stackelberg in the lecture airline example', short: 'Leader',
      prompt: '<p>P = 339 − Q, MC<sub>1</sub> = $129 (leader), MC<sub>2</sub> = $147 (follower, q<sub>2</sub> = 96 − ½q<sub>1</sub>).</p>',
      widget: '<div data-widget="cournotLab"></div>',
      parts: [
        { l: 'a', q: 'Leader\'s demand and output.', a: '<p>P = 339 − (96 + ½q<sub>1</sub>) = 243 − ½q<sub>1</sub>. MR = 243 − q<sub>1</sub> = 129 → <b>q<sub>1</sub> = 114</b>.</p>' },
        { l: 'b', q: 'Follower, price, profits.', a: '<p>q<sub>2</sub> = 96 − 57 = <b>39</b>. P = 339 − 153 = <b>$186</b>. π<sub>1</sub> = 57 × 114 = <b>$6,498</b>, π<sub>2</sub> = 39 × 39 = <b>$1,521</b>.</p>' },
      ],
    },
    {
      source: 'Worksheet 2', title: 'Coke vs Pepsi: Bertrand with differentiated goods', short: 'Bertrand diff.',
      prompt: '<p>Q<sub>1</sub> = 64 − 4P<sub>1</sub> + 2P<sub>2</sub>, Q<sub>2</sub> = 50 − 5P<sub>2</sub> + P<sub>1</sub>, MC = $4 for both.</p>',
      widget: '<div data-widget="bertrandLab"></div>',
      parts: [
        { l: 'a', q: 'Verify Pepsi\'s reaction curve P<sub>2</sub> = 7 + P<sub>1</sub>/10.', a: '<p>Inverse: 5P<sub>2</sub> = (50 + P<sub>1</sub>) − Q<sub>2</sub> → P<sub>2</sub> = (10 + P<sub>1</sub>/5) − Q<sub>2</sub>/5. Midpoint: P<sub>2</sub> = ½(10 + P<sub>1</sub>/5 + 4) = <b>7 + P<sub>1</sub>/10</b> ✓. Points: P<sub>1</sub> = 0 → $7; P<sub>1</sub> = 10 → $8; P<sub>1</sub> = 20 → $9.</p>' },
        { l: 'b', q: 'Nash equilibrium prices.', a: '<p>P<sub>1</sub> = 10 + ¼(7 + P<sub>1</sub>/10) → (39/40)P<sub>1</sub> = 11.75 → <b>P<sub>1</sub> = $12.05</b>; <b>P<sub>2</sub> = $8.21</b>.</p>' },
        { l: 'c', q: 'Quantities and profits.', a: '<p>Q<sub>1</sub> = 32.22, π<sub>1</sub> = <b>$259.37</b>. Q<sub>2</sub> = 21, π<sub>2</sub> = <b>$88.41</b>.</p>' },
        { l: 'd', q: 'Why does Coke charge more? Use Lerner indices and elasticities.', a: '<p>Lerner: Coke 8.05/12.05 = 0.668, Pepsi 4.21/8.21 = 0.513. Elasticity: Coke −4(12.05/32.22) = −1.5, Pepsi −5(8.21/21) = −1.95. Coke\'s stronger brand loyalty makes its demand less elastic, so it has more market power.</p>' },
      ],
    },
  ];

  const quiz = [
    { q: 'Two firms form a cartel facing P = 100 − 2Q with MC = $20. The cartel price is…', options: ['$20', '$40', '$60', '$80'], answer: 2, why: 'Act as a monopolist: P = ½(100 + 20) = $60 (Q = 20).' },
    { q: 'Cartels tend to be unstable because…', options: ['Profits are too low', 'Each member gains by producing more than its quota', 'Prices are set by the government', 'MC is constant'], answer: 1, why: 'Cheating raises your own profit at the other members\' expense.' },
    { q: 'Collusion is MORE likely to last when…', options: ['There are many firms', 'Firms have very different costs', 'Firms interact repeatedly and care about future profits', 'Firms meet only once'], answer: 2, why: 'Repeated interaction lets members punish cheaters; caring about the future makes the threat work.' },
    { q: 'In Bertrand competition with identical goods, equilibrium price equals…', options: ['The monopoly price', 'The Cournot price', 'MC (= AVC)', 'Average of the two firms\' costs'], answer: 2, why: 'Undercutting continues until P = MC; operating profit is 0.' },
    { q: 'P = 200 − 3Q, MC = $20, q₂ given. Firm 1\'s residual demand is…', options: ['P = 200 − 3q₁', 'P = (200 − 3q₂) − 3q₁', 'P = 200 − 6q₁', 'P = 20 − 3q₁'], answer: 1, why: 'Replace Q with q₁ + q₂ and treat q₂ as a constant.' },
    { q: 'For that market, Firm 1\'s Cournot reaction curve is…', options: ['q₁ = 60 − q₂', 'q₁ = 30 − ½q₂', 'q₁ = 30 − q₂', 'q₁ = 20'], answer: 1, why: 'MR₁ = (200 − 3q₂) − 6q₁ = 20 → q₁ = 30 − ½q₂.' },
    { q: 'A Nash equilibrium is a situation where…', options: ['Firms maximize joint profit', 'Each firm does its best given what the others do', 'Price equals MC', 'One firm moves first'], answer: 1, why: 'No firm can gain by changing its own choice alone.' },
    { q: 'Identical Cournot duopolists face P = 120 − Q with MC = $30. Each firm produces…', options: ['15', '30', '45', '60'], answer: 1, why: 'q = (a − c)/(3b) = 90/3 = 30. Q = 60, P = $60.' },
    { q: 'Compared with collusion, Cournot competition gives…', options: ['Lower output and a higher price', 'Higher output, a lower price and less industry profit', 'The same outcome', 'P = MC'], answer: 1, why: 'Lecture example: 40 vs 30 units, $80 vs $110, $2,400 vs $2,700.' },
    { q: 'As the number of Cournot firms increases…', options: ['Price rises', 'Total output falls', 'Price approaches MC and profit approaches 0', 'Each firm\'s profit rises'], answer: 2, why: 'The outcome moves toward perfect competition.' },
    { q: 'In Cournot with different costs, the low-cost firm…', options: ['Produces less', 'Produces more and earns more', 'Earns zero profit', 'Sets a lower price than its rival'], answer: 1, why: 'Airline example: MC $129 → 76 units, $5,776 vs MC $147 → 58 units, $3,364. (Same market price for both.)' },
    { q: 'In Stackelberg competition, the leader…', options: ['Produces its Cournot quantity', 'Produces more than in Cournot and earns more', 'Waits to see the follower', 'Always earns zero profit'], answer: 1, why: 'First-mover advantage: it commits to a big output, so the follower cuts back.' },
    { q: 'To find the Stackelberg leader\'s output you…', options: ['Use the leader\'s reaction curve only', 'Plug the follower\'s reaction curve into market demand, then set the leader\'s MR = MC', 'Set P = MC', 'Split the monopoly output'], answer: 1, why: 'The leader knows how the follower will respond, so it maximizes profit along that response.' },
    { q: 'In Bertrand competition with differentiated goods, reaction curves…', options: ['Slope down', 'Slope up: a higher rival price leads you to raise yours', 'Are vertical', 'Don\'t exist'], answer: 1, why: 'Substitutes: P₂ ↑ raises demand for good 1, so firm 1 raises P₁.' },
    { q: 'Coke\'s reaction curve is P₁ = 10 + ¼P₂ and Pepsi\'s is P₂ = 7 + P₁/10. Coke\'s equilibrium price is about…', options: ['$10.00', '$11.75', '$12.05', '$8.21'], answer: 2, why: 'P₁ = 10 + ¼(7 + P₁/10) → (39/40)P₁ = 11.75 → P₁ = $12.05.' },
    { q: 'Why can Coke and Pepsi both price above MC?', options: ['They collude', 'Their products are differentiated, so a price cut doesn\'t steal all customers', 'Government regulation', 'MC is zero'], answer: 1, why: 'Differentiation softens price competition.' },
    { q: 'Which market structure has many firms selling differentiated products with free entry and zero LR profit?', options: ['Monopoly', 'Oligopoly', 'Monopolistic competition', 'Perfect competition'], answer: 2, why: 'Monopolistic competition: each acts like a small monopolist but entry drives profit to 0.' },
  ];

  const cards = [
    { term: 'Oligopoly / duopoly', def: 'A few firms (two in a duopoly), identical or differentiated products, some barriers to entry.' },
    { term: 'Cartel and collusion', def: 'A cartel is a group of firms acting together; colluding = agreeing on quantity or price to act as a monopolist.' },
    { term: 'Why cartels are unstable', def: 'Each member can raise its own profit by producing more than agreed (OPEC overproduces its quotas).' },
    { term: 'Conditions favouring collusion', def: 'Repeated interaction, caring about future profit, few firms, similar costs.' },
    { term: 'Bertrand (identical goods)', def: 'Firms choose prices simultaneously; undercutting drives P = MC = AVC and operating profit to 0. Two firms are enough.' },
    { term: 'Cournot competition', def: 'Identical goods; firms choose quantities simultaneously, each given the other\'s output.' },
    { term: 'Residual demand', def: 'Demand left for a firm given its rival\'s output: P = (a − bq₂) − bq₁.' },
    { term: 'Reaction (best-response) curve', def: 'A firm\'s profit-maximizing choice for each possible choice of its rival. Cournot: q₁ = (a − c₁)/(2b) − ½q₂.' },
    { term: 'Nash equilibrium', def: 'Each firm does its best given the others\' actions; where reaction curves cross; stable.' },
    { term: 'Cournot equilibrium (identical firms)', def: 'q = (a − c)/(3b) each. Lecture: 20 each, P = $80, $1,200 each.' },
    { term: 'Cournot vs monopoly vs competition', def: 'Cournot output is between monopoly and competitive output; price between MC and the monopoly price.' },
    { term: 'More Cournot firms', def: 'Output ↑, price ↓ toward MC, profit ↓ toward 0.' },
    { term: 'Stackelberg competition', def: 'Leader picks quantity first; follower observes and responds on its reaction curve.' },
    { term: 'First-mover advantage', def: 'The leader produces more than in Cournot and earns more; the follower produces and earns less.' },
    { term: 'Solving Stackelberg', def: '1. Follower\'s reaction curve. 2. Substitute into demand → leader\'s demand. 3. Leader MR = MC. 4. Follower from its reaction curve.' },
    { term: 'Bertrand (differentiated goods)', def: 'Firms set prices; reaction curves slope up; equilibrium prices above MC (Coke $12.05, Pepsi $8.21).' },
    { term: 'Brand loyalty and markup', def: 'Stronger loyalty → less elastic demand → higher price, Lerner index and profit (Coke L = 0.668 vs Pepsi 0.513).' },
  ];

  const sheet = [
    { h: 'Cartel', f: 'P = ½(a + c), Q = (a − c)/2b, split', p: 'Unstable: each firm wants to cheat.' },
    { h: 'Bertrand (identical)', f: 'P = MC = AVC, π = 0', p: 'Two firms reach the competitive outcome.' },
    { h: 'Residual demand', f: 'P = (a − bq₂) − bq₁', p: 'Treat q₂ as a constant.' },
    { h: 'Cournot reaction', f: 'q₁ = (a − c₁)/2b − ½q₂', p: 'From MR₁ = (a − bq₂) − 2bq₁ = c₁.' },
    { h: 'Cournot Nash', f: 'Identical: q = (a − c)/3b · Different: q₁ = (a − 2c₁ + c₂)/3b', p: 'Or solve the two reaction curves.' },
    { h: 'n firms', f: 'Q = n(a − c)/((n + 1)b), P = (a + nc)/(n + 1)', p: 'n → ∞: P → MC.' },
    { h: 'Stackelberg', f: 'Leader: plug R₂ into demand, MR₁ = c₁', p: 'Leader q = (a − 2c₁ + c₂)/2b.' },
    { h: 'Bertrand (differentiated)', f: 'Inverse demand → midpoint rule → P₁ = f(P₂); solve both', p: 'Prices above MC; less elastic brand charges more.' },
  ];

  Study.registerChapter({
    id: 'ch12', number: 12, title: 'Oligopoly',
    blurb: 'Cartels and why they break down, Bertrand price wars, Cournot reaction curves and Nash equilibrium, Stackelberg leaders, and Coke vs Pepsi.',
    intro: 'What happens when a few firms compete: they can collude like a monopolist (but cheating pays), fight a price war, compete in quantities, or compete in prices with differentiated brands.',
    sections: [
      { id: 's121', num: '12.1', title: 'Collusion and Cartels', html: s121, takeaways: ['A cartel acts as a monopolist and splits the output.', 'Cartels are unstable: each firm gains by cheating.'] },
      { id: 's122', num: '12.2', title: 'Bertrand Competition with Identical Goods', html: s122, takeaways: ['Price war → P = MC = AVC, zero operating profit.'] },
      { id: 's123', num: '12.3', title: 'Cournot Quantity Competition', html: s123, takeaways: ['Residual demand → reaction curve → Nash equilibrium.', 'Lecture: 20 each, P = $80, $1,200 each.', 'More firms → closer to competition.'] },
      { id: 's124', num: '12.4', title: 'Stackelberg Competition', html: s124, takeaways: ['Leader moves first, produces more and earns more (first-mover advantage).'] },
      { id: 's125', num: '12.5', title: 'Bertrand Competition with Differentiated Goods', html: s125, takeaways: ['Reaction curves slope up; prices stay above MC.', 'Less elastic (more loyal) brand charges more.'] },
    ],
    practice, quiz, cards, sheet,
  });
})();
