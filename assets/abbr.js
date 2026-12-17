/* Labels the shorthand everywhere on the site, in brackets:
   - abbreviations: "MRS" → "MRS (marginal rate of substitution)", "π" → "π (profit)"
   - single-letter variables used in math: "q = 12" → "q (one firm's output) = 12", "Pₓ" → "Pₓ (price of X)"
   Each label appears the first time a symbol shows up in each card, row or section (so every block you
   read is labelled without repeating it on every line). Letters are only labelled when they're used in
   math (next to =, −, ×, ÷, $, brackets or a number), so words like "a" and "I" in sentences are left
   alone. Letters that change meaning by chapter (a, b, k, A, L…) use the chapter of the card they're in.
   Runs on everything rendered into #main, including content that appears later. */
(function () {
  const FULL = {
    MRTS: 'marginal rate of technical substitution', MRS: 'marginal rate of substitution',
    MPL: 'marginal product of labour', MPK: 'marginal product of capital', APL: 'average product of labour', APK: 'average product of capital',
    MU: 'marginal utility', IC: 'indifference curve', SE: 'substitution effect', IE: 'income effect',
    CS: 'consumer surplus', PS: 'producer surplus', TS: 'total surplus', DWL: 'deadweight loss',
    TR: 'total revenue', TC: 'total cost', FC: 'fixed cost', VC: 'variable cost',
    AFC: 'average fixed cost', AVC: 'average variable cost', ATC: 'average total cost',
    LRATC: 'long-run average total cost', SRATC: 'short-run average total cost', LRMC: 'long-run marginal cost',
    MC: 'marginal cost', MR: 'marginal revenue',
    IRTS: 'increasing returns to scale', CRTS: 'constant returns to scale', DRTS: 'decreasing returns to scale',
    SR: 'short run', LR: 'long run', 'π': 'profit',
  };
  const ABBR = Object.keys(FULL).sort((a, b) => b.length - a.length);
  const SUBS = '₀₁₂₃₄₅₆₇₈₉ₐₑₒₓₕₖₗₘₙₚₛₜ';
  const fromSub = (t) => t.replace(/[₀-₉]/g, (d) => String(d.charCodeAt(0) - 8320)).replace(/ₓ/g, 'x').replace(/ₘ/g, 'm').replace(/ₐ/g, 'a');
  const RE = new RegExp(`(?<![A-Za-z])(${ABBR.join('|')}|[A-Za-zαβ])([${SUBS}]*)(?![A-Za-z])`, 'g');
  const OPS = /[=+\-−×÷/$0-9²³·*<>≤≥≈½¼¾]/, PAR = /[()]/, LETTER = /[A-Za-z]/;

  // Meaning of a single-letter variable, given its subscript (if any) and the chapter.
  function varMeaning(v, sub, ch) {
    const S = (sub || '').toLowerCase();
    const n = { ch3: 3, ch4: 4, ch6: 6, ch7: 7, ch8: 8, ch10: 10, ch12: 12 }[ch] || 0;
    const firm = (w) => (S === '1' || S === '2' ? `firm ${S}'s ${w}` : null);
    switch (v) {
      case 'P': return S === 'x' ? 'price of X' : S === 'y' ? 'price of Y' : S === 'm' ? 'monopoly price' : S === 'c' ? 'competitive price' : S === 'max' ? 'price cap' : S === 'r' ? 'regulated price' : S === 'i' ? 'price in market i' : firm('price') || (S ? null : 'price');
      case 'Q': return S === 'c' ? 'competitive quantity' : S === 'm' ? 'monopoly quantity' : S === 'd' ? 'quantity demanded' : S === 's' ? 'quantity supplied' : S === '1' || S === '2' ? (n === 4 ? `buyer ${S}'s quantity` : `firm ${S}'s quantity`) : S === 'market' ? 'market quantity' : S ? null : 'market quantity';
      case 'q': return S === '1' || S === '2' ? `${n === 10 ? 'plant' : 'firm'} ${S}'s output` : S === 'h' ? 'high-cost plant\'s output' : S === 'l' ? 'low-cost plant\'s output' : S ? null : n === 6 || n === 7 ? 'output' : 'one firm\'s output';
      case 'x': if (n && n !== 3 && n !== 4) return null; return S === 'a' || S === 'b' || S === 'd' ? `amount of X at bundle ${S.toUpperCase()}` : S ? null : 'amount of good X';
      case 'y': if (n && n !== 3 && n !== 4) return null; return S === 'a' || S === 'b' || S === 'd' ? `amount of Y at bundle ${S.toUpperCase()}` : S ? null : 'amount of good Y';
      case 'X': return S || (n && n !== 3 && n !== 4) ? null : 'good X';
      case 'Y': return S || (n && n !== 3 && n !== 4) ? null : 'good Y';
      case 'U': return S === 'a' ? 'utility at bundle A' : S ? null : 'utility';
      case 'I': return S ? null : 'income';
      case 'L': return S ? null : n === 10 || n === 12 ? 'Lerner index' : 'labour';
      case 'K': return S ? null : 'capital';
      case 'W': return S ? null : 'wage';
      case 'R': return S || n === 12 ? null : 'rental rate of capital';
      case 'C': return S ? null : n === 7 ? 'total spending on inputs' : null;
      case 'E': return S ? null : 'price elasticity of demand';
      case 'n': return S || (n && n !== 8 && n !== 12) ? null : 'number of firms';
      case 'c': return S === '1' || S === '2' ? `firm ${S}'s marginal cost` : S ? null : n >= 10 ? 'constant marginal cost' : null;
      case 'a': return S === 'i' ? 'demand intercept in market i' : S === '1' || S === '2' ? `market ${S}'s demand intercept` : S ? null : n === 3 ? 'power on x' : n === 6 || n === 7 ? 'power on L' : n === 8 ? null : 'demand intercept: the top of the demand line';
      case 'b': return S ? null : n === 3 ? 'power on y' : n === 6 || n === 7 ? 'power on K' : n === 8 ? 'number in front of q² in TC' : 'demand slope';
      case 'k': return S ? null : n === 3 ? 'units of Y per X' : !n || n === 4 || n === 8 || n === 10 || n === 12 ? 'number in front of P in demand' : null;
      case 'A': return S === '1' || S === '2' ? `buyer ${S}'s demand intercept` : S ? null : n === 6 ? 'technology level' : n === 10 || n === 12 ? 'quantity at a price of 0' : n === 4 ? 'the starting bundle' : null;
      case 'm': return S ? null : n === 10 ? 'how fast MC rises' : n === 6 ? 'number in front of L' : null;
      case 'F': return S ? null : n === 8 ? 'fixed cost' : null;
      case 'α': return n === 12 ? 'reaction-curve constant' : null;
      case 'β': return n === 12 ? 'reaction-curve slope' : null;
      default: return null;
    }
  }

  const BLOCK = '[data-ch], .fp-card, .fs-row, .fp-step, .mc-card, .svc, .lesson, .problem, .fx, .g-type, .g-ch-head, .wk-step, .wk-setup, .wk-givens, .wk-eq, .rev-card, .st-row, .vrow, .qcard, .tq, .mf-q, .explain, .sheet-card, .callout, .takeaways, .start-here, .fc, .missed .item, .lab, .rb-ideas li, .bf-list article, .rb-derive details, .fp-hooks div, .fp-method li, .sh-box, .path-item, .map-ch, .tool, .fp-asks li, .ch-head, .lede';
  const SKIP = 'svg, script, style, input, textarea, select, code, .plot, .vsym, .fs-vars, .nk, .ck-box, .wk-input, .readout dt, .where, .gv, .sv, .fs-f, .mc-f, .sh-varlist, .wk-givens dt, .k, .tq-n, .eyebrow, .wk-lbl, .sr';
  const seen = new WeakMap();
  const mine = new WeakSet();
  const chapterOf = (el) => { const b = el.closest('[data-ch]'); return (b && b.dataset.ch) || document.body.dataset.ch || ''; };
  const subOf = (node) => { const nx = node.nextSibling; return nx && nx.nodeName === 'SUB' ? nx.textContent.trim() : ''; };
  const isMath = (text, start, end, node) => {
    const before = text.slice(0, start).replace(/\s+$/, '').slice(-1), after = text.slice(end).replace(/^\s+/, '').charAt(0);
    if (OPS.test(before) || OPS.test(after)) return true;
    if (PAR.test(before) && !LETTER.test(after) && after !== '') return true;
    if (PAR.test(after) && !LETTER.test(before)) return true;
    if (end === text.length && node.nextSibling && /^(SUB|SUP)$/.test(node.nextSibling.nodeName)) return true;
    if (start === 0 && end === text.length && node.parentElement.closest('b, strong, td, .sv-t')) return true;
    return false;
  };

  function process(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (mine.has(n) || !n.data || !/[A-Za-zπαβ]/.test(n.data)) return NodeFilter.FILTER_REJECT;
        const el = n.parentElement;
        if (!el || el.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const el = node.parentElement;
      const block = el.closest(BLOCK) || document.getElementById('main');
      let set = seen.get(block);
      if (!set) { set = new Set(); seen.set(block, set); }
      const ch = chapterOf(el);
      const text = node.data;
      let out = '', last = 0, changed = false, m, tail = null;
      RE.lastIndex = 0;
      while ((m = RE.exec(text))) {
        const sym = m[1], usub = m[2], end = m.index + m[0].length, next = text.slice(end, end + 2);
        let label, key;
        if (FULL[sym]) {
          label = FULL[sym]; key = sym;
        } else {
          if (!isMath(text, m.index, end, node)) continue;
          if (/^[-‑–][A-Za-z]/.test(text.slice(end)) || /[A-Za-z][-‑–]$/.test(text.slice(0, m.index))) continue; // L-shaped, U-shaped
          const sub = usub ? fromSub(usub) : end === text.length ? subOf(node) : '';
          label = varMeaning(sym, sub, ch); key = sym + '_' + sub + '@' + ch;
          if (!label) continue;
        }
        if (set.has(key)) continue;
        if (next.startsWith('(')) continue; // function notation like AVC(4) or Q(P)
        const after = text.slice(end).replace(/^\s*\(/, '').toLowerCase();
        if (next.startsWith(' (') && after.startsWith(label.slice(0, 8).toLowerCase())) { set.add(key); continue; }
        set.add(key);
        if (end === text.length && node.nextSibling && /^(SUB|SUP)$/.test(node.nextSibling.nodeName)) { tail = label; out += text.slice(last, end); last = end; changed = true; continue; }
        out += text.slice(last, end) + ` (${label})`;
        last = end; changed = true;
      }
      if (!changed) continue;
      out += text.slice(last);
      node.data = out;
      if (tail) {
        const t = document.createTextNode(` (${tail})`);
        mine.add(t);
        node.nextSibling.after(t);
      }
    }
  }

  function start() {
    const main = document.getElementById('main');
    if (!main) return;
    let queued = false;
    const obs = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; obs.disconnect(); try { process(main); } finally { obs.observe(main, { childList: true, subtree: true }); } });
    });
    process(main);
    obs.observe(main, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(start, 0));
  else setTimeout(start, 0);
})();
