/* Chapter 10 · Monopoly. Follows the Chapter 10 lecture slides. */
(function () {
  const F = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;

  const s101 = `
    <p>A <b>monopolist</b> is the only firm selling a product with no close substitutes, so it faces the whole market demand curve. In 2010 Apple was the only firm making tablets. Could it charge any price it wanted? No: the demand curve limits it. Monopolies last only if other firms can't get in. The three main <b>barriers to entry</b>:</p>
    <div class="table-wrap"><table><thead><tr><th>Barrier</th><th>How it keeps rivals out</th><th>Examples</th></tr></thead><tbody>
      <tr><td><b>1. Patents and copyrights</b></td><td>The government gives the exclusive right to make and sell a product. Without the chance of profit, firms wouldn't invest in new products in the first place.</td><td>Microsoft Windows and Office, textbooks, brand-name Tylenol for 20 years (generics entered once the patent expired, and the brand-name price fell)</td></tr>
      <tr><td><b>2. Extreme economies of scale</b></td><td>LRATC keeps falling with output, so one firm serving the whole market is cheaper than two. This is a <b>natural monopoly</b>.</td><td>Water (pipes underground are a huge fixed cost), electricity, natural gas. EPCOR supplies Edmonton's water.</td></tr>
      <tr><td><b>3. Absolute cost advantages</b></td><td>One producer's costs are so much lower that high-cost rivals can't undercut it.</td><td>OPEC: Middle East onshore MC $3–15 vs Canadian oil sands $11–20 and ATC $50–75</td></tr>
    </tbody></table></div>
    <div class="callout def"><span class="tag">Natural monopoly</span><p>Two firms each making Q/2 sit higher up the falling LRATC curve than one firm making Q. So total cost is lower with <b>one</b> firm: 2 × (A + B) &gt; 2B in the slide's diagram.</p></div>
  `;

  const s102 = `
    <p>A monopolist chooses output where <b>MR = MC</b>, just like a competitive firm. The difference: for a monopolist, <b>MR is less than P</b>.</p>
    <h3>1. Why MR &lt; P</h3>
    <p>To sell one more unit, the monopolist must lower the price on <i>all</i> its units, not just the new one. With demand Q = 12 − P (inverse demand P = 12 − Q), going from 2 to 3 units:</p>
    <div class="table-wrap"><table><thead><tr><th>Q</th><th>P = 12 − Q</th><th>TR = P × Q</th><th>MR = ΔTR/ΔQ</th></tr></thead><tbody>
      <tr><td>2</td><td>$10</td><td>$20</td><td></td></tr>
      <tr><td>3</td><td>$9</td><td>$27</td><td><b>$7</b> (not $9)</td></tr>
    </tbody></table></div>
    <div class="eq"><span class="lbl">MR</span> MR = quantity effect + price effect = P + ${F('ΔP', 'ΔQ')} × Q = $9 + (−$1)(2) = $7</div>
    <p><b>Quantity effect</b> (area A): the 3rd unit sells for $9. <b>Price effect</b> (area B): the price falls $1 on the 2 units already selling, a $2 loss.</p>
    <div data-widget="mrEffects"></div>
    <h3>2. Writing the MR equation: the shortcut</h3>
    <div class="callout key"><span class="tag">Double the slope</span><p>Step 1: write inverse demand with P alone on the left: <b>P = a − bQ</b>. Step 2: double the number in front of Q: <b>MR = a − 2bQ</b>.<br>Q = 12 − P → P = 12 − Q → <b>MR = 12 − 2Q</b>. MR falls twice as fast as price because of the price effect.</p></div>
    <p><b>Drawing MR:</b> same vertical intercept as demand (12), and it hits the horizontal axis at the <b>midpoint</b> of demand's horizontal intercept (12/2 = 6).</p>
    <h3>3. Profit maximization: Method 1 (quantity first)</h3>
    <p>Lecture example: P = 12 − Q, VC = Q²/2 so MC = Q, FC = $2, ATC = Q/2 + 2/Q.</p>
    <ol>
      <li><b>Q from MR = MC:</b> 12 − 2Q = Q → 3Q = 12 → <b>Q = 4</b>.</li>
      <li><b>P from the demand curve</b> (not MC!): P = 12 − 4 = <b>$8</b>.</li>
      <li><b>Profit</b> = TR − TC = 8 × 4 − (4²/2 + 2) = 32 − 10 = <b>$22</b>. Or (P − ATC) × Q = (8 − 2.5) × 4 = $22.</li>
    </ol>
    <p>P = $8 &gt; MC = $4: the monopolist charges a <b>markup</b> of P − MC = $4 because it has market power.</p>
    <div data-widget="monopolyMax"></div>
    <h3>4. Method 2: the monopoly midpoint rule (price first)</h3>
    <div class="eq"><span class="lbl">Midpoint rule</span> P = ½ (a + c) &nbsp;·&nbsp; Q = ${F('a − c', '2b')}</div>
    <p>Works only when demand is a <b>straight line</b> (a = its vertical intercept) and <b>MC is constant</b> (= c). Example: P = 200 − 3Q, MC = $20 → P = ½(200 + 20) = $110, then 110 = 200 − 3Q → Q = 30. iPad 2010: P = 770 − 11Q, MC = $220 → P = ½(770 + 220) = $495.</p>
    <p class="muted">Proof: MR = a − 2bQ = c gives Q = (a − c)/2b, so P = a − b(a − c)/2b = a − ½(a − c) = ½(a + c). Chapter 12 uses Method 1 for Cournot and Method 2 for Bertrand.</p>
    <h3>5. Extension: a monopolist with two plants</h3>
    <p>To maximize profit the firm must make its output as cheaply as possible. Splitting 50/50 is wrong if one plant is cheaper: if MC<sub>high</sub> = $6 &gt; MC<sub>low</sub> = $4, moving one unit to the low-cost plant saves $2. Keep moving output until</p>
    <div class="eq"><span class="lbl">Cost minimization</span> MC<sub>high-cost plant</sub> = MC<sub>low-cost plant</sub> (= MR at the profit-max total Q)</div>
    <p>So the low-cost plant makes more. OPEC works like a two-plant monopolist: low-cost members should produce a bigger share and earn more, which is one source of tension. The other: each member wants to maximize <i>its own</i> profit, not the cartel's (Ch 12).</p>
    <div data-widget="twoPlant"></div>
  `;

  const s103 = `
    <p><b>Market power</b> is a firm's ability to set its price above MC. Two ways to measure it (bigger = more power; a competitive firm has P = MC, so Lerner = 0 and P/MC = 1):</p>
    <div class="eq"><span class="lbl">Lerner index</span> L = ${F('P − MC', 'P')} &nbsp;(markup as a share of price) &nbsp;·&nbsp; Price as a multiple of MC = ${F('P', 'MC')}</div>
    <div class="table-wrap"><table><thead><tr><th>iPad</th><th>2010</th><th>2011</th></tr></thead><tbody>
      <tr><td>Demand</td><td>Q = 70 − P/11 → P = 770 − 11Q</td><td>Q = 113.2 − 0.178P → P = 635.96 − 5.618Q</td></tr>
      <tr><td>MC / FC</td><td>$220 / $2,000mn</td><td>$220 / $0</td></tr>
      <tr><td>Q, P</td><td>25 mn, $495</td><td>37 mn, $428</td></tr>
      <tr><td>Operating profit / profit</td><td>$6,875mn / $4,875mn</td><td>$7,696mn / $7,696mn</td></tr>
      <tr><td>Lerner = (P − MC)/P</td><td>(495 − 220)/495 = <b>0.56</b></td><td>(428 − 220)/428 = <b>0.49</b></td></tr>
      <tr><td>P/MC</td><td>495/220 = <b>2.25</b></td><td>428/220 = <b>1.95</b></td></tr>
      <tr><td>Elasticity at the equilibrium</td><td>−(1/11)(495/25) = <b>−1.8</b></td><td>−0.178(428/37) = <b>−2.06</b></td></tr>
    </tbody></table></div>
    <p>Apple lost market power in 2011 because more firms made tablets, so demand became <b>more elastic</b>.</p>
    <h3>Elasticity at a point on a linear demand curve</h3>
    <div class="eq"><span class="lbl">E</span> E<sub>D</sub> = ${F('%ΔQ', '%ΔP')} = ${F('ΔQ', 'ΔP')} × ${F('P', 'Q')} &nbsp;(ΔQ/ΔP = the number in front of P in the demand equation)</div>
    <h3>Three determinants of market power</h3>
    <ol>
      <li><b>Price elasticity of demand.</b> Less elastic (E closer to −1, steeper demand, buyers less price sensitive) → higher price and markup.</li>
      <li><b>Number of firms.</b> More rivals → each firm's demand falls and becomes more elastic → less power. With free entry (monopolistic competition), LR profit is driven to $0.</li>
      <li><b>Type of competition.</b> Competing on <i>price</i> is fierce (airlines in low season); competing on <i>quantity</i> is less fierce (airlines in high season). Ch 12.</li>
    </ol>
    <div class="callout key"><span class="tag">The markup rule (appendix)</span><p>MR = P(1 + 1/E). Setting MR = MC gives<br><b>(P − MC)/P = −1/E</b> &nbsp;and&nbsp; <b>P/MC = 1/(1 + 1/E)</b>.<br>iPad 2010: −1/(−1.8) = 0.56 and 1/(1 − 1/1.8) = 2.25 ✓.</p></div>
    <div data-widget="markupRule"></div>
    <div class="table-wrap"><table><thead><tr><th></th><th>US hospital</th><th>iPad 2010</th><th>iPad 2011</th><th>Brand names</th><th>Corner stores</th><th>Supermarkets</th></tr></thead><tbody>
      <tr><td>E</td><td>−1.02</td><td>−1.8</td><td>−2.06</td><td>−3</td><td>−5</td><td>−10</td></tr>
      <tr><td>P/MC</td><td>51</td><td>2.25</td><td>1.95</td><td>1.5</td><td>1.25</td><td>1.11</td></tr>
    </tbody></table></div>
    <p class="muted">Examples from the slides: Tylenol MC $0.176, P $9 · Levi's MC $60, P $90 · a hospital's nursing bra MC $8.92, P $455.</p>
    <h3>Price discrimination</h3>
    <p><b>Intertemporal price discrimination:</b> Apple charged $495 in 2010 and $428 in 2011 because it faced a different demand each year and maximized profit each year. It's a variation of:</p>
    <div class="callout def"><span class="tag">Third-degree price discrimination</span><p>A firm with two markets can charge two prices if (1) the markets have <b>different elasticities</b> and (2) it can <b>prevent resale</b>. It acts as a single-price monopolist in each (MR = MC in each market). The <b>less elastic</b> group pays more. Examples: designer bags (LV limits purchases in Paris to stop resale), haircuts, computer games, textbooks.</p></div>
  `;

  const s104 = `
    <p>A monopolist makes <b>less</b> than the competitive quantity and charges <b>more</b>, so some gains from trade are lost.</p>
    <ul>
      <li><b>Competitive outcome:</b> if the firm acted competitively, MC would be its supply curve. P = MC: 12 − Q = Q → <b>Q = 6, P = $6</b>. Total surplus is maximized.</li>
      <li><b>Monopoly outcome:</b> Q = 4, P = $8.</li>
      <li><b>Market distortion</b> = monopoly Q − competitive Q = 4 − 6 = <b>−2</b>: two fewer units are traded.</li>
    </ul>
    <div class="eq"><span class="lbl">Deadweight loss</span> DWL = area C + area E = ½ × (Q<sub>c</sub> − Q<sub>m</sub>) × (P<sub>m</sub> − MC(Q<sub>m</sub>)) = ½ × 2 × (8 − 4) = <b>$4</b></div>
    <p>Area C (lost consumer surplus on the 2 units) = ½ × 2 × (8 − 6) = $2. Area E (lost producer surplus on the 2 units) = ½ × 2 × (6 − 4) = $2. The monopolist still gains overall: it gets a higher price on the 4 units it does sell, extracting surplus from consumers.</p>
    <div class="table-wrap"><table><thead><tr><th></th><th>Competitive (Q = 6, P = $6)</th><th>Monopoly (Q = 4, P = $8)</th></tr></thead><tbody>
      <tr><td>Consumer surplus</td><td>½ × 6 × 6 = $18</td><td>½ × 4 × 4 = $8</td></tr>
      <tr><td>Producer surplus</td><td>½ × 6 × 6 = $18</td><td>8 × 4 − ½ × 4 × 4 = $24</td></tr>
      <tr><td>Total surplus</td><td>$36</td><td>$32 (DWL = $4)</td></tr>
    </tbody></table></div>
    <div data-widget="monopolyDWL"></div>
  `;

  const s105 = `
    <h3>1. Price regulation (a maximum price)</h3>
    <p><b>(a) U-shaped ATC:</b> set the regulated price = the competitive price ($6). The firm's MR becomes a flat $6 (each unit sells for $6), so MR = MC gives the competitive Q = 6. No market distortion, <b>no DWL</b>. Use the slider above to see it. Set the price too low and you get a shortage instead.</p>
    <p><b>(b) Natural monopoly (falling LRATC):</b> P = MC would be efficient, but MC &lt; LRATC, so the firm makes a loss and exits. Instead the regulator sets <b>P = LRATC</b> where it meets demand (point A): the firm breaks even and supplies everything demanded (MR = P<sub>R</sub> &gt; MC). A small DWL remains, but having the product supplied is worth it. In practice the price is set slightly above LRATC so the firm can keep some profit from cutting costs.</p>
    <div data-widget="naturalMono"></div>
    <h3>2. Competition laws</h3>
    <p>Statutes that let the government control markets: encourage competition and stop strategies that reduce it. Canada strengthened them in 1986 (in the US and EU they're <b>anti-trust laws</b>). Examples:</p>
    <ul>
      <li>Four chartered banks wanted to merge (into two mega banks) but were blocked: too much market power.</li>
      <li>Air Canada used <b>predatory pricing</b> (pricing below cost to drive out a discount airline, then raising prices) on some routes in the 1990s.</li>
    </ul>
  `;

  const practice = [
    {
      source: 'Worksheet part (a)', title: 'Writing the MR equation', short: 'MR equation',
      prompt: '<p>For each demand curve, write inverse demand, then MR, and find both intercepts of MR.</p>',
      widget: '<div data-widget="mrEffects"></div>',
      parts: [
        { l: 'a', q: 'Q = 12 − P', a: '<p>P = 12 − Q → <b>MR = 12 − 2Q</b>. Intercepts: MR = $12 at Q = 0; MR = 0 at Q = 6 (half of demand\'s 12).</p>' },
        { l: 'b', q: 'Q = 70 − P/11 (iPad 2010)', a: '<p>Multiply by 11: 11Q = 770 − P → P = 770 − 11Q → <b>MR = 770 − 22Q</b>. MR = 0 at Q = 35 (half of 70).</p>' },
        { l: 'c', q: 'Q = 100 − 2P', a: '<p>2P = 100 − Q → P = 50 − 0.5Q → <b>MR = 50 − Q</b>. MR = 0 at Q = 50 (half of 100).</p>' },
        { l: 'd', q: 'At Q = 3 on P = 12 − Q, split MR into its two effects.', a: '<p>Quantity effect = P = $9. Price effect = (ΔP/ΔQ) × Q<sub>before</sub> = (−1)(2) = −$2. MR = 9 − 2 = <b>$7</b>. (Using MR = 12 − 2Q at the midpoint Q = 2.5 also gives $7.)</p>' },
      ],
    },
    {
      source: 'Worksheet parts (b)–(f)', title: 'Monopoly output, price and profit', short: 'MR = MC',
      prompt: '<p>Demand Q = 12 − P. VC = Q²/2 (MC = Q), FC = $2, ATC = Q/2 + 2/Q.</p>',
      widget: '<div data-widget="monopolyMax"></div>',
      parts: [
        { l: 'a', q: 'Monopoly output?', a: '<p>MR = MC: 12 − 2Q = Q → <b>Q = 4</b>.</p>' },
        { l: 'b', q: 'Monopoly price?', a: '<p>From demand: P = 12 − 4 = <b>$8</b>. (MC at Q = 4 is $4; never read the price off MC.)</p>' },
        { l: 'c', q: 'Profit, two ways.', a: '<p>TR − TC = 32 − (8 + 2) = <b>$22</b>. (P − ATC) × Q = (8 − 2.5) × 4 = $22. Or (P − AVC)Q − FC = (8 − 2) × 4 − 2 = $22.</p>' },
        { l: 'd', q: 'Markup and Lerner index?', a: '<p>Markup = P − MC = 8 − 4 = $4. Lerner = 4/8 = <b>0.5</b>. P/MC = 2.</p>' },
      ],
    },
    {
      source: 'Worksheet part (g)', title: 'Monopoly midpoint rule', short: 'Midpoint rule',
      prompt: '<p>Use P = ½(a + c), then find Q from demand.</p>',
      parts: [
        { l: 'a', q: 'P = 200 − 3Q, MC = $20.', a: '<p>P = ½(200 + 20) = <b>$110</b>. 110 = 200 − 3Q → <b>Q = 30</b>. Profit = (110 − 20) × 30 = $2,700.</p>' },
        { l: 'b', q: 'P = 770 − 11Q, MC = $220 (iPad 2010).', a: '<p>P = ½(770 + 220) = <b>$495</b>. Q = (770 − 495)/11 = <b>25</b> million. Operating profit = 275 × 25 = $6,875mn; minus FC $2,000mn = $4,875mn.</p>' },
        { l: 'c', q: 'Q = 50 − P/2, MC = $10. (Careful: inverse first.)', a: '<p>P = 100 − 2Q, so a = 100. P = ½(100 + 10) = <b>$55</b>, Q = (100 − 55)/2 = <b>22.5</b>.</p>' },
        { l: 'd', q: 'Why can\'t you use the midpoint rule for the P = 12 − Q, MC = Q example?', a: '<p>MC = Q is not constant. The rule needs constant MC. Use MR = MC instead.</p>' },
      ],
    },
    {
      source: 'Lecture example', title: 'Market power: iPad 2010 vs 2011', short: 'Lerner & E',
      prompt: '<p>2010: P = 770 − 11Q. 2011: P = 635.96 − 5.618Q (Q = 113.2 − 0.178P). MC = $220 both years.</p>',
      widget: '<div data-widget="markupRule"></div>',
      parts: [
        { l: 'a', q: 'Find Q and P for 2011.', a: '<p>MR = 635.96 − 11.236Q = 220 → Q ≈ <b>37</b>. P = 635.96 − 5.618(37) ≈ <b>$428</b>.</p>' },
        { l: 'b', q: 'Lerner index and P/MC each year.', a: '<p>2010: (495 − 220)/495 = <b>0.56</b>, 495/220 = <b>2.25</b>. 2011: (428 − 220)/428 = <b>0.49</b>, 428/220 = <b>1.95</b>.</p>' },
        { l: 'c', q: 'Elasticity at each equilibrium.', a: '<p>2010: ΔQ/ΔP = −1/11, so E = −(1/11)(495/25) = <b>−1.8</b>. 2011: E = −0.178 × 428/37 = <b>−2.06</b>.</p>' },
        { l: 'd', q: 'Check with the markup rule and explain.', a: '<p>−1/E: 1/1.8 = 0.56 ✓, 1/2.06 = 0.49 ✓. Demand became more elastic as rivals entered, so Apple had less market power and a smaller markup.</p>' },
      ],
    },
    {
      source: 'Lecture example', title: 'Deadweight loss of monopoly', short: 'DWL',
      prompt: '<p>Same market: P = 12 − Q, MC = Q.</p>',
      widget: '<div data-widget="monopolyDWL"></div>',
      parts: [
        { l: 'a', q: 'Competitive quantity and price?', a: '<p>P = MC: 12 − Q = Q → <b>Q = 6, P = $6</b>.</p>' },
        { l: 'b', q: 'Market distortion?', a: '<p>4 − 6 = <b>−2</b> units.</p>' },
        { l: 'c', q: 'Deadweight loss? Split it into C and E.', a: '<p>DWL = ½ × 2 × (8 − 4) = <b>$4</b>. C (lost CS) = ½ × 2 × (8 − 6) = $2; E (lost PS) = ½ × 2 × (6 − 4) = $2.</p>' },
        { l: 'd', q: 'What regulated price removes the DWL? Why?', a: '<p>P<sub>max</sub> = $6. MR becomes a flat $6, so MR = MC at Q = 6, the competitive quantity.</p>' },
      ],
    },
    {
      source: 'Lecture idea', title: 'Regulating a natural monopolist', short: 'Natural monopoly',
      prompt: '<p>Water utility: P = 14 − 0.5Q, MC = $2, FC = $40, LRATC = 2 + 40/Q.</p>',
      widget: '<div data-widget="naturalMono"></div>',
      parts: [
        { l: 'a', q: 'Unregulated Q, P and profit?', a: '<p>MR = 14 − Q = 2 → Q = 12, P = $8. Profit = (8 − 2) × 12 − 40 = <b>$32</b>.</p>' },
        { l: 'b', q: 'Regulated at P = MC?', a: '<p>P = $2: Q = 24. LRATC = 2 + 40/24 = $3.67 &gt; $2: loss = <b>$40</b> (the FC). The firm would exit.</p>' },
        { l: 'c', q: 'Regulated at P = LRATC?', a: '<p>14 − 0.5Q = 2 + 40/Q → Q² − 24Q + 80 = 0 → Q = 20 (the larger root). P = <b>$4</b>, profit = 0. DWL = ½ × (24 − 20) × (4 − 2) = $4, much less than ½ × 12 × 6 = $36 unregulated.</p>' },
      ],
    },
    {
      source: 'Lecture idea', title: 'The two-plant monopolist', short: 'Two plants',
      prompt: '<p>The firm needs 12 units. Low-cost plant MC<sub>L</sub> = q<sub>L</sub>; high-cost plant MC<sub>H</sub> = 2q<sub>H</sub>.</p>',
      widget: '<div data-widget="twoPlant"></div>',
      parts: [
        { l: 'a', q: 'Split 6 / 6. Is cost minimized?', a: '<p>MC<sub>L</sub> = 6, MC<sub>H</sub> = 12. No: moving a unit from the high-cost plant saves about $6.</p>' },
        { l: 'b', q: 'Cost-minimizing split?', a: '<p>Set q<sub>L</sub> = 2q<sub>H</sub> and q<sub>L</sub> + q<sub>H</sub> = 12 → <b>q<sub>H</sub> = 4, q<sub>L</sub> = 8</b>, both MCs = $8.</p>' },
        { l: 'c', q: 'Connect it to OPEC.', a: '<p>To maximize cartel profit, low-cost members should produce a larger share and earn more. That causes tension, on top of each member\'s incentive to overproduce.</p>' },
      ],
    },
  ];

  const quiz = [
    { q: 'For a monopolist, marginal revenue is…', options: ['Equal to price', 'Greater than price', 'Less than price', 'Always zero'], answer: 2, why: 'To sell one more unit it must lower the price on all units, so MR = P + (ΔP/ΔQ)Q < P.' },
    { q: 'Inverse demand is P = 40 − 2Q. MR is…', options: ['40 − 2Q', '40 − 4Q', '20 − Q', '80 − 4Q'], answer: 1, why: 'Double the slope: MR = a − 2bQ = 40 − 4Q.' },
    { q: 'Demand is Q = 60 − 3P. MR is…', options: ['60 − 6Q', '20 − Q/3', '20 − (2/3)Q', '60 − 3Q'], answer: 2, why: 'Inverse first: P = 20 − Q/3. Double the slope: MR = 20 − (2/3)Q.' },
    { q: 'A monopolist maximizes profit where…', options: ['P = MC', 'MR = MC, then P from the demand curve', 'P = ATC', 'TR is largest'], answer: 1, why: 'Q from MR = MC; then read the price off demand.' },
    { q: 'P = 100 − Q and MC = $20 (constant). The monopoly price is…', options: ['$40', '$50', '$60', '$80'], answer: 2, why: 'Midpoint rule: ½(100 + 20) = $60. (Q = 40.)' },
    { q: 'Going from 2 to 3 units, price falls from $10 to $9. MR of the 3rd unit is…', options: ['$9', '$7', '$27', '$1'], answer: 1, why: 'TR goes from $20 to $27: MR = $7. Quantity effect +$9, price effect −$2.' },
    { q: 'P = $50 and MC = $30. The Lerner index is…', options: ['0.4', '0.6', '1.67', '20'], answer: 0, why: '(50 − 30)/50 = 0.4.' },
    { q: 'Demand elasticity at the profit-max point is −4. P/MC equals…', options: ['4', '1.33', '0.25', '0.75'], answer: 1, why: 'P/MC = 1/(1 + 1/E) = 1/(1 − 0.25) = 1.33. Lerner = 0.25.' },
    { q: 'Which gives a firm MORE market power?', options: ['More elastic demand', 'More rivals', 'Less elastic demand', 'Competing on price with identical goods'], answer: 2, why: 'Less elastic demand means buyers are less price sensitive, so the firm can mark up more.' },
    { q: 'Third-degree price discrimination requires…', options: ['Identical elasticities in both markets', 'Different elasticities and no resale', 'A price ceiling', 'Constant ATC'], answer: 1, why: 'Different elasticities make different prices profitable; no resale stops arbitrage. The less elastic group pays more.' },
    { q: 'Compared with perfect competition, a monopoly…', options: ['Produces more at a lower price', 'Produces less at a higher price, creating a DWL', 'Produces the same quantity', 'Has no producer surplus'], answer: 1, why: 'It restricts output to raise price; the lost gains from trade are the DWL.' },
    { q: 'P = 12 − Q, MC = Q. Monopoly Q = 4, P = $8; competitive Q = 6. DWL =', options: ['$2', '$4', '$8', '$12'], answer: 1, why: '½ × (6 − 4) × (8 − MC(4) = 4) = $4.' },
    { q: 'To remove a monopolist\'s DWL (U-shaped ATC), the regulator sets the maximum price equal to…', options: ['The monopoly price', 'The competitive price', 'Min AVC', 'Zero'], answer: 1, why: 'MR becomes flat at that price, so MR = MC at the competitive quantity.' },
    { q: 'For a natural monopolist, regulating P = MC…', options: ['Maximizes profit', 'Causes losses because MC < LRATC', 'Creates a shortage', 'Has a large DWL'], answer: 1, why: 'With falling LRATC, MC lies below LRATC, so P = MC means a loss. Regulators use P = LRATC.' },
    { q: 'A natural monopoly arises from…', options: ['A patent', 'Extreme economies of scale', 'Predatory pricing', 'Price discrimination'], answer: 1, why: 'LRATC falls over the whole market, so one firm is cheapest.' },
    { q: 'A monopolist with two plants minimizes cost by…', options: ['Splitting output 50/50', 'Using only the low-cost plant', 'Setting MC equal in both plants', 'Setting ATC equal in both plants'], answer: 2, why: 'If MCs differ, moving output to the lower-MC plant cuts cost.' },
    { q: 'A firm cuts its price below cost to drive out a rival, then raises it. This is…', options: ['Price discrimination', 'Predatory pricing', 'A natural monopoly', 'Collusion'], answer: 1, why: 'Air Canada was accused of this against a discount airline in the 1990s.' },
  ];

  const cards = [
    { term: 'Monopoly', def: 'One firm, unique product, many barriers to entry. Faces the market demand curve.' },
    { term: 'Three barriers to entry', def: '1. Patents and copyrights. 2. Extreme economies of scale (natural monopoly). 3. Absolute cost advantages (OPEC).' },
    { term: 'Natural monopoly', def: 'Created by economies of scale: LRATC falls over the market, so one firm is cheapest (water, electricity, EPCOR).' },
    { term: 'MR < P', def: 'To sell one more unit the monopolist lowers the price on all units. MR = quantity effect (P) + price effect ((ΔP/ΔQ) × Q).' },
    { term: 'MR shortcut', def: 'Inverse demand P = a − bQ → MR = a − 2bQ. MR hits zero at half of demand\'s horizontal intercept.' },
    { term: 'Monopoly profit max (Method 1)', def: 'Q from MR = MC, then P from the demand curve. Profit = (P − ATC) × Q.' },
    { term: 'Monopoly midpoint rule (Method 2)', def: 'Linear demand, constant MC = c: P = ½(a + c), Q = (a − c)/2b.' },
    { term: 'Two-plant rule', def: 'Minimize cost by setting MC₁ = MC₂. The low-cost plant produces more.' },
    { term: 'Market power', def: 'Ability to set P above MC.' },
    { term: 'Lerner index', def: '(P − MC)/P = −1/E. 0 for a competitive firm.' },
    { term: 'Price as a multiple of MC', def: 'P/MC = 1/(1 + 1/E). Equals 1 under perfect competition.' },
    { term: 'MR and elasticity', def: 'MR = P(1 + 1/E).' },
    { term: 'Determinants of market power', def: '1. Elasticity of demand. 2. Number of firms. 3. Type of competition (price vs quantity).' },
    { term: 'Third-degree price discrimination', def: 'Different prices in markets with different elasticities, if resale is prevented. Less elastic group pays more.' },
    { term: 'Intertemporal price discrimination', def: 'Different prices at different times (iPad $495 in 2010, $428 in 2011).' },
    { term: 'Market distortion', def: 'Monopoly Q − competitive Q (e.g. 4 − 6 = −2).' },
    { term: 'Deadweight loss (monopoly)', def: 'Lost total surplus from units not traded: triangle between demand and MC from Q_m to Q_c.' },
    { term: 'Regulating a natural monopolist', def: 'P = MC causes a loss; set P = LRATC so it breaks even and serves demand. Small DWL remains.' },
    { term: 'Competition laws', def: 'Laws to promote competition (anti-trust in US/EU): blocked bank mergers, predatory pricing cases.' },
    { term: 'Predatory pricing', def: 'Pricing below cost to drive out rivals, then raising prices.' },
  ];

  const sheet = [
    { h: 'MR (linear demand)', f: 'P = a − bQ → MR = a − 2bQ', p: 'Write inverse demand first. MR < P.' },
    { h: 'Profit max', f: 'MR = MC → Q; P from demand', p: 'Profit = (P − ATC) × Q.' },
    { h: 'Midpoint rule', f: 'P = ½(a + c), Q = (a − c)/2b', p: 'Only for linear demand and constant MC.' },
    { h: 'Market power', f: 'L = (P − MC)/P = −1/E · P/MC = 1/(1 + 1/E)', p: 'Less elastic → more power.' },
    { h: 'Point elasticity', f: 'E = (ΔQ/ΔP)(P/Q)', p: 'ΔQ/ΔP = coefficient on P in Q = … form.' },
    { h: 'DWL', f: '½ × (Q_c − Q_m) × (P_m − MC(Q_m))', p: 'Competitive Q from P = MC.' },
    { h: 'Two plants', f: 'MC₁ = MC₂', p: 'Low-cost plant produces more.' },
    { h: 'Regulation', f: 'P_max = competitive P · natural monopoly: P = LRATC', p: 'P = MC on a natural monopoly → loss.' },
  ];

  Study.registerChapter({
    id: 'ch10', number: 10, title: 'Monopoly',
    blurb: 'Barriers to entry, MR < P, MR = MC and the midpoint rule, market power and the Lerner index, deadweight loss and regulation.',
    intro: 'How a firm with no rivals picks its price and output, how much market power it has, what that costs society, and how regulation and competition law push back.',
    sections: [
      { id: 's101', num: '10.1', title: 'Barriers to Entry', html: s101, takeaways: ['Patents/copyrights, extreme economies of scale (natural monopoly), absolute cost advantages.'] },
      { id: 's102', num: '10.2', title: 'Profit Maximization', html: s102, takeaways: ['MR < P; for P = a − bQ, MR = a − 2bQ.', 'Q from MR = MC, P from demand.', 'Midpoint rule: P = ½(a + c).', 'Two plants: equalize MC.'] },
      { id: 's103', num: '10.3', title: 'Market Power and Its Determinants', html: s103, takeaways: ['Lerner = (P − MC)/P = −1/E; P/MC = 1/(1 + 1/E).', 'Less elastic demand, fewer firms, quantity competition → more power.', 'Price discrimination needs different elasticities and no resale.'] },
      { id: 's104', num: '10.4', title: 'Economic Inefficiency and Deadweight Loss', html: s104, takeaways: ['Monopoly Q < competitive Q; P > competitive P.', 'DWL = lost surplus on the units not traded.'] },
      { id: 's105', num: '10.5', title: 'Public Policy Toward Monopolies', html: s105, takeaways: ['Price ceiling at the competitive price removes DWL.', 'Natural monopoly: P = LRATC.', 'Competition laws block mergers and predatory pricing.'] },
    ],
    practice, quiz, cards, sheet,
  });
})();
