/* Chapter 12: alternative methods for each formula, plus multi-step word problems. */
(function () {
  const ALT = {
    'Cartel (collusion) outcome': ['Method 1: MR = 200 − 6Q = 20 → Q = 30, P = $110.', 'It\'s the n = 1 case of the Cournot n-firm formula.'],
    'Payoff from cheating': ['Best possible cheat: use the reaction curve. q₁ = 30 − ½(15) = 22.5 → P = $87.50, π₁ = $1,518.75.'],
    'Bertrand with identical goods': ['Logic test: at any P > MC, undercutting by a cent doubles your sales, so no P > MC can last.'],
    'Residual demand': ['On a graph: shift market demand left by the rival\'s output.'],
    'Cournot reaction curve': ['Formula: q₁ = (a − c₁)/(2b) − ½q₂ = (200 − 20)/6 − ½q₂ = 30 − ½q₂.', 'Graph: plot the two intercepts (q₁ = 30 at q₂ = 0; q₂ = 60 at q₁ = 0) and join them.'],
    'Cournot Nash equilibrium': ['Substitution: q₁ = 30 − ½(30 − ½q₁) = 15 + ¼q₁ → q₁ = 20.', 'Graph: where R₁ and R₂ cross.', 'Each Cournot firm makes ⅔ of the monopoly output, and total Q is ⅔ of the competitive Q.'],
    'Cournot with n identical firms': ['Price via markup: P − c = (a − c)/(n + 1) = 180/4 = $45, so P = $65.'],
    'Stackelberg leader and follower': ['Formula: q₁ = (339 − 258 + 147)/2 = 114.', 'Symmetric costs: the leader makes the monopoly output (a − c)/2b and the follower makes half that.'],
    'Bertrand reaction curve (differentiated goods)': ['Calculus-free check with MR: inverse demand gives MR₁ = (16 + ½P₂) − ½Q₁ = 4 → Q₁ = 24 + P₂ → P₁ = 16 + ½P₂ − ¼(24 + P₂) = 10 + ¼P₂ ✓.'],
    'Bertrand Nash equilibrium (differentiated goods)': ['Graph: where the two upward-sloping reaction curves cross.', 'Fraction form: P₁ = (47/4)(40/39) = 470/39 = $12.05.'],
  };
  (window.FORMULAS.ch12 || []).forEach((f) => { if (ALT[f.name]) f.alt = ALT[f.name]; });

  (window.WORD_PROBLEMS = window.WORD_PROBLEMS || {}).ch12 = [
    {
      source: 'Word problem', title: 'Two pizza places in a small town', short: 'WP: All models',
      prompt: '<p>Only two pizza places in town. Market demand P = 30 − Q (pizzas per hour), MC = $6 for both, no FC.</p>',
      parts: [
        { l: 'a', q: 'They collude. Price, output and profit each?', a: '<p>P = ½(30 + 6) = <b>$18</b>, Q = 12, 6 each, π = 12 × 6 = <b>$72</b> each.</p>' },
        { l: 'b', q: 'Pizza Pete cheats while the other keeps making 6. Pete\'s best output and profit?', a: '<p>Reaction curve q₁ = 12 − ½q₂ = 12 − 3 = <b>9</b>. Q = 15, P = $15, π₁ = 9 × 9 = <b>$81</b> &gt; $72; the other earns 9 × 6 = $54.</p>' },
        { l: 'c', q: 'Cournot equilibrium.', a: '<p>q = (30 − 6)/3 = <b>8</b> each, Q = 16, P = <b>$14</b>, π = 8 × 8 = <b>$64</b> each.</p>' },
        { l: 'd', q: 'Stackelberg with Pete leading.', a: '<p>Follower: q₂ = 12 − ½q₁. Leader\'s demand: P = 30 − q₁ − 12 + ½q₁ = 18 − ½q₁; MR = 18 − q₁ = 6 → <b>q₁ = 12</b>, q₂ = <b>6</b>, P = <b>$12</b>. π₁ = $72, π₂ = $36.</p>' },
        { l: 'e', q: 'Bertrand price war.', a: '<p>P = MC = <b>$6</b>, Q = 24, profit <b>0</b>.</p>' },
        { l: 'f', q: 'Rank total output across the five outcomes.', a: '<p>Collusion 12 &lt; Cournot 16 &lt; Stackelberg 18 &lt; Bertrand 24. (Cheating: 15.) Price ranks in reverse.</p>' },
      ],
    },
    {
      source: 'Word problem', title: 'A third gas station opens', short: 'WP: n firms',
      prompt: '<p>Gas stations at a highway exit compete in Cournot fashion. P = 200 − 3Q, MC = $20.</p>',
      parts: [
        { l: 'a', q: 'With 2 stations: price and profit each?', a: '<p>20 each, P = <b>$80</b>, <b>$1,200</b> each.</p>' },
        { l: 'b', q: 'A third station opens. New outcome?', a: '<p>Each makes 180/(4 × 3) = <b>15</b>, Q = 45, P = (200 + 60)/4 = <b>$65</b>, π = 45 × 15 = <b>$675</b> each; industry $2,025.</p>' },
        { l: 'c', q: 'What happens as more stations open?', a: '<p>Q → 60, P → $20 = MC, profit → 0: the competitive outcome.</p>' },
      ],
    },
    {
      source: 'Word problem', title: 'Two coffee chains', short: 'WP: Bertrand diff.',
      prompt: '<p>Two coffee chains sell differentiated lattes. Q₁ = 100 − 4P₁ + 2P₂, Q₂ = 100 − 4P₂ + 2P₁. MC = $5 for both.</p>',
      parts: [
        { l: 'a', q: 'Chain 1\'s reaction curve.', a: '<p>Inverse: P₁ = (25 + ½P₂) − ¼Q₁, so a = 25 + ½P₂. Midpoint: P₁ = ½(25 + ½P₂ + 5) = <b>15 + ¼P₂</b>.</p>' },
        { l: 'b', q: 'Nash equilibrium prices, quantities, profits.', a: '<p>Symmetric: P = 15 + ¼P → <b>P = $20</b> each. Q = 100 − 80 + 40 = <b>60</b> each. π = (20 − 5) × 60 = <b>$900</b> each.</p>' },
        { l: 'c', q: 'If the lattes were identical, what would happen?', a: '<p>Bertrand with identical goods: P = MC = <b>$5</b>, profit 0. Differentiation is what keeps prices at $20.</p>' },
      ],
    },
  ];
})();
