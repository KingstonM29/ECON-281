/* Final exam prep (cumulative, Ch 3–12): a condensed one-page review of every chapter and a
   new 50-question timed practice final. Questions are original, written in the style of the
   lecture worksheets and exercises; none repeat the Midterm 1 / Quiz 2 / Midterm 2 practice tests. */
(function () {
  const review = [
    {
      ch: 'ch3', title: 'Consumer Choice',
      must: [
        'Budget line: P<sub>X</sub>X + P<sub>Y</sub>Y = I. Intercepts I/P<sub>X</sub> and I/P<sub>Y</sub>; slope −P<sub>X</sub>/P<sub>Y</sub> (the opportunity cost of one X in Y).',
        'Income change → parallel shift. One price change → pivot around the other intercept. All prices and I doubling → no change.',
        'MRS of X for Y = Y given up for one more X = MU<sub>X</sub>/MU<sub>Y</sub> = −slope of the indifference curve. Diminishing MRS → convex curves.',
        '★ Optimum (interior): MRS = P<sub>X</sub>/P<sub>Y</sub>, equivalently MU<sub>X</sub>/P<sub>X</sub> = MU<sub>Y</sub>/P<sub>Y</sub>, and on the budget line.',
        'If MRS &gt; P<sub>X</sub>/P<sub>Y</sub>, buy more X. If MRS &lt; P<sub>X</sub>/P<sub>Y</sub>, buy less X.',
        'Special cases: perfect substitutes (straight ICs, corner unless MRS = price ratio), perfect complements (L-shaped, buy in fixed sets).',
      ],
      formulas: [
        ['Cobb–Douglas U = x<sup>a</sup>y<sup>b</sup>', 'MRS = (a/b)(y/x) · spend a/(a + b) of I on X → x = [a/(a + b)]·I/P<sub>X</sub>'],
        ['Complements (1 X : k Y)', 'sets = I / (P<sub>X</sub> + kP<sub>Y</sub>)'],
      ],
      q: ['U = xy, P<sub>X</sub> = $2, P<sub>Y</sub> = $4, I = $40. Optimal bundle?', 'Half the budget on each: x = 20/2 = <b>10</b>, y = 20/4 = <b>5</b>. Check: MRS = y/x = 0.5 = 2/4 ✓.'],
    },
    {
      ch: 'ch4', title: 'Individual and Market Demand',
      must: [
        'Income ↑: normal good X ↑ (Engel curve slopes up); inferior good X ↓ (Engel curve slopes down).',
        '★ Price change splits into the substitution effect (A → D: stay on the old IC at the new price ratio, always opposite the price change) and the income effect (D → B).',
        'Normal good: both effects push the same way. Inferior: income effect works against substitution. Giffen: inferior AND income effect bigger, so demand slopes up.',
        'Market demand = horizontal sum of individual demands (add quantities at each price). Watch for the kink where a buyer drops out.',
        'Consumer surplus = area under demand above the price. Network effects: bandwagon → more elastic demand, snob → less elastic.',
        'Labour supply: a wage rise has a substitution effect (work more) and an income effect (more leisure); at high wages the income effect can win (backward-bending).',
      ],
      formulas: [
        ['Total effect', '= substitution effect (A → D) + income effect (D → B)'],
        ['Linear demand CS', '½ × Q × (choke price − P)'],
      ],
      q: ['U = xy, P<sub>Y</sub> = $1, I = $20, P<sub>X</sub> falls $5 → $1. Substitution and income effects on X?', 'A: x = 2, y = 10, U = 20. D: on xy = 20 with y/x = 1 → x = √20 ≈ 4.47, so SE ≈ <b>+2.47</b>. B: x = 10, IE ≈ <b>+5.53</b>. Total +8.'],
    },
    {
      ch: 'ch6', title: 'Production',
      must: [
        'Short run: at least one input (K) fixed. Long run: all inputs variable.',
        'MPL = Δq/ΔL, APL = q/L. MPL above APL pulls APL up; MPL below pulls it down (MPL crosses APL at max APL). q is max when MPL = 0.',
        '★ Law of diminishing marginal returns: with K fixed, MPL eventually falls (SR idea, not returns to scale).',
        'Isoquant = all (L, K) giving the same q. MRTS of L for K = −ΔK/ΔL = MPL/MPK; diminishing MRTS → convex.',
        'Returns to scale (LR, all inputs × t): output × more than t = IRTS, exactly t = CRTS, less than t = DRTS.',
      ],
      formulas: [
        ['Cobb–Douglas q = AL<sup>a</sup>K<sup>b</sup>', 'MRTS = (a/b)(K/L) · a + b &gt; 1 IRTS, = 1 CRTS, &lt; 1 DRTS'],
      ],
      q: ['q = L<sup>0.5</sup>K<sup>0.5</sup>, L = 4, K = 9. MRTS and returns to scale?', 'MRTS = (0.5/0.5)(9/4) = <b>2.25</b>. 0.5 + 0.5 = 1 → <b>CRTS</b>.'],
    },
    {
      ch: 'ch7', title: 'The Cost of Production',
      must: [
        'Economic cost includes implicit (opportunity) costs: forgone salary, forgone interest. Economic profit = accounting profit − implicit costs. Ignore sunk costs.',
        'Rental price of capital = depreciation + interest forgone on the money tied up.',
        'SR: TC = FC + VC. ATC = AVC + AFC. MC = ΔTC/Δq = ΔVC/Δq. MC cuts AVC and ATC at their minimums.',
        '★ MC = W/MPL and AVC = W/APL: when productivity rises, cost falls.',
        'Isocost WL + RK = C, slope −W/R. ★ Cost minimum: MRTS = W/R, i.e. MPL/W = MPK/R. If MPL/W &gt; MPK/R use more L.',
        'LR: economies of scale (LRATC falls) ↔ IRTS; diseconomies ↔ DRTS. SRATC ≥ LRATC (touches at the best plant size).',
      ],
      formulas: [
        ['Unit costs', 'AFC = FC/q · AVC = VC/q · ATC = TC/q'],
        ['Cost-min for q = LK', 'K/L = W/R → K = (W/R)L, then plug into q'],
      ],
      q: ['W = $20, R = $10, MPL = 4, MPK = 4. Cost-minimizing?', 'MPL/W = 0.2 &lt; MPK/R = 0.4: capital gives more per dollar. <b>Use more K, less L.</b>'],
    },
    {
      ch: 'ch8', title: 'Profit Maximization and Competitive Supply',
      must: [
        'Perfect competition: many firms, identical product, free entry, price takers → MR = P.',
        '★ Produce where P = MC (rising part). Profit = (P − ATC) × q.',
        '★ P vs min ATC → profit / break even / loss. P vs min AVC → operate or shut down (loss = FC when shut down).',
        'SR firm supply = MC above min AVC. Market supply = q per firm × number of firms.',
        '★ LR equilibrium: D = S and P = min LRATC, zero economic profit. Profit → entry → P falls; loss → exit → P rises.',
      ],
      formulas: [
        ['Shutdown', 'operate if TR ≥ VC (P ≥ AVC); π = (TR − VC) − FC'],
        ['LR number of firms', 'n = Q demanded at min LRATC ÷ q* per firm'],
      ],
      q: ['P = $30, at q = 50: ATC = $34, AVC = $28. Profit? Operate?', 'π = (30 − 34) × 50 = <b>−$200</b>. P &gt; AVC, so TR covers VC; FC = (34 − 28) × 50 = $300 &gt; $200. <b>Keep operating.</b>'],
    },
    {
      ch: 'ch10', title: 'Monopoly',
      must: [
        'Barriers: patents/copyrights, extreme economies of scale (natural monopoly), absolute cost advantages.',
        '★ MR &lt; P. For P = a − bQ, MR = a − 2bQ (double the slope). Invert demand first if it\'s written Q = …',
        '★ Q from MR = MC, then P from the DEMAND curve. Midpoint rule (linear demand, constant MC = c): P = ½(a + c).',
        'Market power: Lerner = (P − MC)/P = −1/E; P/MC = 1/(1 + 1/E). Less elastic → more power. Fewer firms and quantity competition → more power.',
        'Third-degree price discrimination: different elasticities + no resale; less elastic group pays more.',
        '★ DWL = triangle between demand and MC from Q<sub>m</sub> to Q<sub>c</sub>. Regulation: P<sub>max</sub> = competitive price removes DWL; natural monopoly → P = LRATC.',
        'Two plants: set MC<sub>1</sub> = MC<sub>2</sub>; the low-cost plant produces more.',
      ],
      formulas: [
        ['Monopoly with constant MC', 'Q = (a − c)/2b, P = (a + c)/2, π = (P − c)Q − FC'],
        ['DWL (constant MC)', '½ × (Q<sub>c</sub> − Q<sub>m</sub>) × (P<sub>m</sub> − c), with Q<sub>c</sub> = (a − c)/b'],
      ],
      q: ['P = 100 − 2Q, MC = $20. Q, P, Lerner, DWL?', 'P = ½(120) = <b>$60</b>, Q = 80/4 = <b>20</b>. Lerner = 40/60 = <b>0.67</b>. Q<sub>c</sub> = 40, DWL = ½ × 20 × 40 = <b>$400</b>.'],
    },
    {
      ch: 'ch12', title: 'Oligopoly',
      must: [
        '★ Cartel: act as a monopolist and split Q. Unstable: each firm gains by cheating (producing more). Collusion lasts with repeated play, few firms, similar costs.',
        'Bertrand, identical goods: undercutting → P = MC, zero operating profit, even with 2 firms.',
        '★ Cournot: residual demand P = (a − bq<sub>2</sub>) − bq<sub>1</sub> → MR<sub>1</sub> = (a − bq<sub>2</sub>) − 2bq<sub>1</sub> = c → reaction curve. Nash equilibrium = where reaction curves cross.',
        'Cournot output is between monopoly and competition; more firms → P falls toward MC.',
        '★ Stackelberg: plug the follower\'s reaction curve into demand, then leader sets MR = MC. Leader produces more and earns more (first-mover advantage).',
        'Bertrand, differentiated goods: invert own demand, midpoint rule → upward-sloping reaction curve; solve both. Prices stay above MC; the more loyal (less elastic) brand charges more.',
      ],
      formulas: [
        ['Cournot (identical, MC = c)', 'q<sub>i</sub> = (a − c)/3b · P = (a + 2c)/3'],
        ['Different costs', 'q<sub>1</sub> = (a − 2c<sub>1</sub> + c<sub>2</sub>)/3b'],
        ['Stackelberg leader', 'q<sub>1</sub> = (a − 2c<sub>1</sub> + c<sub>2</sub>)/2b; follower from its reaction curve'],
        ['n Cournot firms', 'P = (a + nc)/(n + 1)'],
      ],
      q: ['P = 90 − Q, MC = $30, two firms. Cartel, Cournot and Stackelberg outputs?', 'Cartel: Q = 30 (15 each), P = $60. Cournot: q = 60/3 = <b>20</b> each, P = $50. Stackelberg: leader <b>30</b>, follower (60 − 30)/2 = <b>15</b>, P = $45.'],
    },
  ];

  const questions = [
    // Ch 3
    { ch: 3, q: 'I = $60, P<sub>X</sub> = $4, P<sub>Y</sub> = $3. Which bundle is affordable but leaves money unspent?', options: ['(9, 8)', '(6, 10)', '(10, 8)', '(15, 1)'], answer: 1, why: '(6, 10) costs 24 + 30 = $54 &lt; $60. (9, 8) costs exactly $60 (on the line); (10, 8) costs $64 and (15, 1) $63.' },
    { ch: 3, q: 'U = x²y, I = $90, P<sub>X</sub> = $3, P<sub>Y</sub> = $5. The optimal bundle is…', options: ['(20, 6)', '(15, 9)', '(10, 12)', '(30, 0)'], answer: 0, why: 'Cobb–Douglas with exponents 2 and 1: spend 2/3 on X. $60/3 = 20 X; $30/5 = 6 Y.' },
    { ch: 3, q: 'U = x<sup>0.5</sup>y<sup>0.5</sup>. MRS of X for Y at (4, 16) is…', options: ['0.25', '2', '4', '64'], answer: 2, why: 'MRS = (0.5/0.5)(y/x) = 16/4 = 4.' },
    { ch: 3, q: 'P<sub>X</sub> = $6 and P<sub>Y</sub> = $2. The budget line tells you that…', options: ['One X costs 3 Y', 'One Y costs 3 X', 'The consumer is indifferent between X and Y', 'MRS = 3 at every bundle'], answer: 0, why: 'Slope = −P<sub>X</sub>/P<sub>Y</sub> = −3: buying one more X means giving up 3 Y. That\'s the market trade-off, not the MRS.' },
    { ch: 3, q: 'A person always takes 2 sugars per coffee. Coffee $3, sugar $0.50 each, I = $20. Coffees bought?', options: ['4', '5', '6.67', '10'], answer: 1, why: 'Perfect complements: one set costs 3 + 2(0.50) = $4. 20/4 = 5 coffees (and 10 sugars).' },
    { ch: 3, q: 'Two indifference curves can\'t cross because crossing would…', options: ['Make the budget line kink', 'Contradict "more is better" and transitivity', 'Make MRS constant', 'Make the goods complements'], answer: 1, why: 'The crossing bundle would be indifferent to two bundles where one has more of both goods.' },
    // Ch 4
    { ch: 4, q: 'An Engel curve shows the relationship between…', options: ['Price and quantity demanded', 'Income and quantity demanded', 'Two goods\' prices', 'Utility and income'], answer: 1, why: 'Engel curve: quantity vs income, prices fixed. It slopes up for normal goods and down for inferior goods.' },
    { ch: 4, q: 'The price of X falls and the consumer buys LESS X. X must be…', options: ['Normal', 'A perfect complement', 'A Giffen good: inferior with an income effect larger than the substitution effect', 'A luxury'], answer: 2, why: 'The substitution effect always raises X when P<sub>X</sub> falls; only a larger, opposite income effect can make X fall.' },
    { ch: 4, q: 'U = xy, I = $32, P<sub>Y</sub> = $2. P<sub>X</sub> falls from $8 to $2. The income effect on X is…', options: ['+2', '+4', '+6', '+8'], answer: 1, why: 'A: x = 32/16 = 2, y = 8, U = 16. D: on xy = 16 with y/x = 2/2 = 1 → x = 4 (SE = +2). B: x = 32/4 = 8. IE = 8 − 4 = +4. Total +6.' },
    { ch: 4, q: 'Ann: Q = 30 − 2P. Bob: Q = 20 − P. Market quantity demanded at P = $12?', options: ['6', '8', '14', '26'], answer: 2, why: 'Ann 30 − 24 = 6, Bob 20 − 12 = 8. Market = 14 (add quantities). Kink at P = $15, where Ann drops out.' },
    { ch: 4, q: 'Demand P = 40 − Q and the price is $10. Consumer surplus is…', options: ['$150', '$300', '$450', '$900'], answer: 2, why: 'Q = 30. CS = ½ × 30 × (40 − 10) = $450.' },
    { ch: 4, q: 'A snob effect makes market demand…', options: ['More elastic', 'Less elastic (steeper)', 'Perfectly elastic', 'Slope upward'], answer: 1, why: 'When price falls and more people own it, snobs want it less, so quantity rises by less than otherwise.' },
    // Ch 6
    { ch: 6, q: 'q = 10L − L² (K fixed). MPL as L goes from 3 to 4 is…', options: ['3', '6', '21', '24'], answer: 0, why: 'q(3) = 21, q(4) = 24, so MPL = 3. (APL at L = 4 is 24/4 = 6.)' },
    { ch: 6, q: 'When MPL = 0, …', options: ['APL is at its maximum', 'Total output is at its maximum', 'Output is zero', 'MRTS = 1'], answer: 1, why: 'The next worker adds nothing, so q has peaked. APL peaks where MPL = APL.' },
    { ch: 6, q: 'q = 4L<sup>0.5</sup>K<sup>0.5</sup> at L = 4, K = 16. MRTS of L for K and returns to scale?', options: ['4, CRTS', '0.25, CRTS', '4, IRTS', '2, DRTS'], answer: 0, why: 'MRTS = (0.5/0.5)(K/L) = 16/4 = 4. Exponents sum to 1 → CRTS. (The 4 in front doesn\'t affect either.)' },
    { ch: 6, q: 'The law of diminishing marginal returns applies when…', options: ['All inputs double', 'One input is fixed and another increases', 'Technology improves', 'Output prices fall'], answer: 1, why: 'It\'s a short-run idea: more L with fixed K eventually adds less and less.' },
    { ch: 6, q: 'q = L<sup>0.6</sup>K<sup>0.6</sup>. Doubling both inputs multiplies output by about…', options: ['1.5', '2', '2.3', '4'], answer: 2, why: '2<sup>1.2</sup> ≈ 2.3 &gt; 2: increasing returns to scale.' },
    // Ch 7
    { ch: 7, q: 'A firm spent $2M on research that can\'t be recovered. Deciding whether to launch the product, it should treat the $2M as…', options: ['Part of MC', 'A sunk cost to ignore', 'An implicit cost', 'A fixed cost to recover first'], answer: 1, why: 'Sunk costs can\'t be recovered whatever you decide, so they don\'t affect the decision.' },
    { ch: 7, q: 'Maya runs her store, giving up a $40,000 salary. Accounting profit is $30,000. Economic profit is…', options: ['$70,000', '$30,000', '−$10,000', '$10,000'], answer: 2, why: '30,000 − 40,000 (implicit cost) = −$10,000. She\'d earn more working elsewhere.' },
    { ch: 7, q: 'FC = $100 and TC at q = 10 is $400. AVC at q = 10 is…', options: ['$10', '$30', '$40', '$300'], answer: 1, why: 'VC = 400 − 100 = 300; AVC = 300/10 = $30. (ATC = $40.)' },
    { ch: 7, q: 'W = $20 per hour and APL = 5 units per hour. AVC is…', options: ['$4', '$25', '$100', '$0.25'], answer: 0, why: 'AVC = W/APL = 20/5 = $4.' },
    { ch: 7, q: 'MPL = 6, MPK = 4, W = $10, R = $10. To cut cost for the same output, the firm should…', options: ['Use more L, less K', 'Use more K, less L', 'Change nothing', 'Cut both'], answer: 0, why: 'MPL/W = 0.6 &gt; MPK/R = 0.4: labour gives more output per dollar.' },
    { ch: 7, q: 'q = LK (MRTS = K/L), W = $4, R = $1. The minimum cost of producing q = 64 is…', options: ['$20', '$32', '$40', '$64'], answer: 1, why: 'K/L = W/R = 4 → K = 4L. 4L² = 64 → L = 4, K = 16. Cost = 4(4) + 1(16) = $32.' },
    { ch: 7, q: 'Doubling output lowers ATC from $10 to $8 in the long run. The firm has…', options: ['Economies of scale', 'Diseconomies of scale', 'Diminishing MPL', 'Constant returns to scale'], answer: 0, why: 'Average cost falls as output grows (usually from IRTS).' },
    // Ch 8
    { ch: 8, q: 'P = $40. At the q where P = MC, q = 100, ATC = $45, AVC = $35. The firm…', options: ['Earns $500 profit', 'Loses $500 and keeps operating', 'Loses $500 and shuts down', 'Loses $1,000 and keeps operating'], answer: 1, why: 'π = (40 − 45) × 100 = −$500. FC = (45 − 35) × 100 = $1,000, so shutting down loses more. P &gt; AVC: operate.' },
    { ch: 8, q: 'A competitive firm has MC = 2q and the price is $24 (above min AVC). It produces…', options: ['6', '12', '24', '48'], answer: 1, why: 'P = MC: 24 = 2q → q = 12.' },
    { ch: 8, q: 'Identical firms each have TC = 50 + 2q². In long-run equilibrium the price is…', options: ['$5', '$10', '$20', '$50'], answer: 2, why: 'P = min ATC. ATC = 50/q + 2q is lowest where 50/q = 2q → q = 5, ATC = 10 + 10 = $20.' },
    { ch: 8, q: 'Same industry (P = $20, q* = 5 per firm). Demand is Q = 1,000 − 20P. How many firms in LR equilibrium?', options: ['50', '100', '120', '200'], answer: 2, why: 'Q = 1,000 − 400 = 600. n = 600/5 = 120.' },
    { ch: 8, q: 'In the short run, a competitive firm\'s producer surplus equals…', options: ['Profit', 'TR − VC (profit + FC)', 'TR − TC', 'FC'], answer: 1, why: 'Producer surplus is the area above MC (the supply curve) and below P, which adds up to TR − VC.' },
    { ch: 8, q: 'From LR equilibrium, demand falls. In the long run…', options: ['Price stays lower', 'Firms exit and price returns to min LRATC', 'Firms enter', 'Each firm makes a permanent loss'], answer: 1, why: 'SR losses cause exit; supply shifts left until P = min LRATC again.' },
    // Ch 10
    { ch: 10, q: 'Inverse demand P = 60 − 3Q. MR is…', options: ['60 − 3Q', '60 − 6Q', '30 − 3Q', '20 − Q'], answer: 1, why: 'Double the slope: MR = 60 − 6Q.' },
    { ch: 10, q: 'P = 60 − 3Q, MC = $12 (constant). Monopoly output is…', options: ['4', '8', '12', '16'], answer: 1, why: 'MR = 60 − 6Q = 12 → Q = 8. (P = 60 − 24 = $36, = ½(60 + 12).)' },
    { ch: 10, q: 'Same monopolist (P = $36, Q = 8, MC = $12) with FC = $50. Profit is…', options: ['$142', '$192', '$238', '$288'], answer: 0, why: '(36 − 12) × 8 − 50 = 192 − 50 = $142.' },
    { ch: 10, q: 'Same monopolist: P = $36, MC = $12. Lerner index?', options: ['0.33', '0.5', '0.67', '3'], answer: 2, why: '(36 − 12)/36 = 0.67. (P/MC = 3.)' },
    { ch: 10, q: 'Same market (P = 60 − 3Q, MC = $12). Deadweight loss of monopoly?', options: ['$48', '$96', '$192', '$288'], answer: 1, why: 'Competitive: 60 − 3Q = 12 → Q<sub>c</sub> = 16. DWL = ½ × (16 − 8) × (36 − 12) = $96.' },
    { ch: 10, q: 'At the profit-maximizing output, E = −1.25. P/MC is…', options: ['0.8', '1.25', '4', '5'], answer: 3, why: 'P/MC = 1/(1 + 1/E) = 1/(1 − 0.8) = 5. Lerner = 0.8.' },
    { ch: 10, q: 'A monopolist never produces where demand is inelastic because there…', options: ['MC is negative', 'MR is negative', 'P &lt; MC', 'ATC is rising'], answer: 1, why: 'MR = P(1 + 1/E) &lt; 0 when |E| &lt; 1. Cutting output would raise revenue and lower cost.' },
    { ch: 10, q: 'A firm price-discriminates. MC = $6. Market A has E = −2, market B has E = −4. Price in market A?', options: ['$8', '$9', '$12', '$24'], answer: 2, why: 'P<sub>A</sub> = 6/(1 − 1/2) = $12. P<sub>B</sub> = 6/(1 − 1/4) = $8. The less elastic market pays more.' },
    { ch: 10, q: 'Regulating a natural monopolist at P = MC would…', options: ['Maximize its profit', 'Cause a loss, since MC &lt; LRATC', 'Create a large DWL', 'Raise the price'], answer: 1, why: 'With falling LRATC, MC is below LRATC. Regulators set P = LRATC so the firm breaks even.' },
    { ch: 10, q: 'A firm makes 25 units in two plants: MC<sub>1</sub> = 10 + q<sub>1</sub>, MC<sub>2</sub> = 10 + 4q<sub>2</sub>. Plant 1 should make…', options: ['5', '12.5', '20', '25'], answer: 2, why: 'Equal MCs: q<sub>1</sub> = 4q<sub>2</sub>. 5q<sub>2</sub> = 25 → q<sub>2</sub> = 5, q<sub>1</sub> = 20 (both MCs = $30).' },
    // Ch 12
    { ch: 12, q: 'Two firms collude. P = 120 − 2Q, MC = $20. Each firm\'s profit if they split the output?', options: ['$500', '$625', '$1,250', '$2,500'], answer: 1, why: 'P = ½(140) = $70, Q = 100/4 = 25 → 12.5 each. Each: (70 − 20) × 12.5 = $625.' },
    { ch: 12, q: 'Same market. Firm 2 sticks to 12.5. Firm 1\'s best (cheating) output is…', options: ['12.5', '16.67', '18.75', '25'], answer: 2, why: 'Reaction curve: q<sub>1</sub> = (120 − 20)/4 − ½q<sub>2</sub> = 25 − 6.25 = 18.75.' },
    { ch: 12, q: 'Same market as Cournot duopolists (P = 120 − 2Q, MC = $20). Market price?', options: ['$20', '$36.67', '$53.33', '$70'], answer: 2, why: 'q = (a − c)/3b = 100/6 = 16.67 each, Q = 33.33. P = 120 − 66.67 = $53.33 (= (120 + 40)/3).' },
    { ch: 12, q: 'P = 120 − 2Q and Firm 2 produces 10. Firm 1\'s residual demand is…', options: ['P = 120 − 2q<sub>1</sub>', 'P = 100 − 2q<sub>1</sub>', 'P = 110 − 2q<sub>1</sub>', 'P = 100 − 4q<sub>1</sub>'], answer: 1, why: 'P = (120 − 2 × 10) − 2q<sub>1</sub> = 100 − 2q<sub>1</sub>.' },
    { ch: 12, q: 'Two airlines sell identical seats, MC = $80 each, and compete on price in the low season. Equilibrium price?', options: ['$80', 'Between $80 and the monopoly price', 'The monopoly price', '$0'], answer: 0, why: 'Bertrand with identical goods: undercutting continues until P = MC = $80.' },
    { ch: 12, q: 'Stackelberg: P = 120 − 2Q, MC = $20 for both, Firm 1 leads. Follower output?', options: ['8.33', '12.5', '16.67', '25'], answer: 1, why: 'Leader: q<sub>1</sub> = (a − c)/2b = 25. Follower: q<sub>2</sub> = 25 − ½(25) = 12.5.' },
    { ch: 12, q: 'A Nash equilibrium is reached when…', options: ['Joint profit is maximized', 'Each firm is doing its best given the other firms\' choices', 'Price equals MC', 'One firm moves first'], answer: 1, why: 'No firm can gain by changing only its own choice: where the reaction curves cross.' },
    { ch: 12, q: 'Differentiated Bertrand: P<sub>1</sub> = 6 + 0.5P<sub>2</sub> and P<sub>2</sub> = 6 + 0.5P<sub>1</sub>. Equilibrium P<sub>1</sub>?', options: ['$6', '$9', '$12', '$18'], answer: 2, why: 'Symmetric: P = 6 + 0.5P → P = $12.' },
    { ch: 12, q: 'As more identical firms join a Cournot market…', options: ['Price rises', 'Price falls toward MC and profit per firm falls', 'Each firm produces more', 'Industry profit rises'], answer: 1, why: 'P = (a + nc)/(n + 1) → c as n grows.' },
    { ch: 12, q: 'Which makes a cartel LESS stable?', options: ['Few members', 'Members with very different costs', 'Repeated interaction', 'Members who care about future profits'], answer: 1, why: 'Different costs make it hard to agree on quotas (low-cost members want a bigger share).' },
  ];

  const formulas = [
    ['Ch 3 optimum', 'MRS = MU<sub>X</sub>/MU<sub>Y</sub> = P<sub>X</sub>/P<sub>Y</sub> · Cobb–Douglas: x = [a/(a + b)] I/P<sub>X</sub>'],
    ['Ch 4 effects', 'Total = substitution (A → D, same IC) + income (D → B)'],
    ['Ch 6 production', 'MPL = Δq/ΔL · APL = q/L · MRTS = MPL/MPK'],
    ['Ch 7 costs', 'ATC = AVC + AFC · MC = W/MPL · AVC = W/APL · cost-min: MPL/W = MPK/R'],
    ['Ch 8 competition', 'P = MC · π = (P − ATC)q · shut down if P &lt; min AVC · LR: P = min LRATC'],
    ['Ch 10 monopoly', 'MR = a − 2bQ · MR = MC · P = ½(a + c) · L = (P − MC)/P = −1/E'],
    ['Ch 10 DWL', '½ (Q<sub>c</sub> − Q<sub>m</sub>)(P<sub>m</sub> − MC)'],
    ['Ch 12 Cournot', 'q<sub>1</sub> = (a − c<sub>1</sub>)/2b − ½q<sub>2</sub> · identical: q = (a − c)/3b'],
    ['Ch 12 Stackelberg', 'plug R<sub>2</sub> into demand → leader MR = MC'],
    ['Ch 12 Bertrand', 'identical: P = MC · differentiated: invert, midpoint, solve both'],
  ];

  const traps = [
    'Read the price from the <b>demand curve</b>, never from MC or MR (monopoly and Cournot).',
    'Invert demand before doubling the slope: Q = 70 − P/11 → P = 770 − 11Q → MR = 770 − 22Q.',
    'MRS of X for Y = MU<sub>X</sub>/MU<sub>Y</sub> (X on top). MRTS of L for K = MPL/MPK.',
    'Profit or loss: P vs <b>ATC</b>. Operate or shut down: P vs <b>AVC</b>.',
    'Diminishing MPL (short run) ≠ decreasing returns to scale (long run).',
    'Economic profit subtracts implicit costs; ignore sunk costs.',
    'Elasticity is negative: 1 + 1/E with E = −2 is 0.5, not 1.5.',
    'DWL height is P<sub>m</sub> − MC at Q<sub>m</sub>; its base is Q<sub>c</sub> − Q<sub>m</sub>.',
    'In Cournot, only your own q gets doubled in MR: MR<sub>1</sub> = (a − bq<sub>2</sub>) − 2bq<sub>1</sub>.',
    'Stackelberg uses the <b>follower\'s</b> reaction curve inside the leader\'s demand.',
    'Exam day: photo ID, a non-programmable calculator, no phone.',
  ];

  Study.registerPrep({
    id: 'final', assessment: 'final', title: 'Final exam prep', minutes: 120,
    covers: ['ch3', 'ch4', 'ch6', 'ch7', 'ch8', 'ch10', 'ch12'],
    lead: 'Pretend the final is tomorrow. Everything that matters from every chapter is condensed below (★ = most likely to be tested), followed by a brand-new 50-question practice final.',
    plan: [
      ['45 min', 'Read the condensed review below, one chapter card at a time. Do each card\'s exam-style question before opening the answer.'],
      ['120 min', 'Take the practice final with the timer on. No notes. It covers every chapter, with extra weight on Ch 10 and 12 (new since Midterm 2).'],
      ['40 min', 'Review every miss. For any chapter under 70%, open its Formulas & examples tab and do 5 drill questions.'],
      ['20 min', 'Flashcards for your two weakest chapters. Reread the traps list.'],
      ['Morning', '15 minutes on the must-know formulas only. Then stop and go write it.'],
    ],
    review, formulas, traps, questions,
  });
})();
