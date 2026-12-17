/* Spells out abbreviations in brackets: "MRS" → "MRS (marginal rate of substitution)".
   Runs on everything rendered into #main (including content that appears later, like quiz questions
   and flashcards). Each abbreviation is expanded the first time it appears in each card, row or
   section, so every block you read has it without repeating it on every line. */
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
  const KEYS = Object.keys(FULL).sort((a, b) => b.length - a.length);
  const RE = new RegExp('(?<![A-Za-z])(' + KEYS.join('|') + ')([₀-₉ₐ-ₜ]*)(?![A-Za-z])', 'g');
  const BLOCK = '.fp-card, .fs-row, .fp-step, .mc-card, .svc, .lesson, .problem, .fx, .g-type, .g-ch-head, .wk-step, .wk-setup, .wk-givens, .wk-eq, .rev-card, .st-row, .vrow, .qcard, .tq, .mf-q, .explain, .sheet-card, .callout, .takeaways, .start-here, .fc, .missed .item, .lab, .rb-ideas li, .bf-list article, .rb-derive details, .fp-hooks div, .fp-method li, .sh-box, .path-item, .map-ch, .tool, .fp-asks li, .ch-head, .lede';
  const SKIP = 'svg, script, style, input, textarea, select, .plot, .vsym, .fs-vars b, .nk, .ck-box, .wk-input, .readout dt, .where';
  const seen = new WeakMap();
  const mine = new WeakSet();

  function process(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (mine.has(n) || !n.data || !/[A-Z]{2}|π/.test(n.data)) return NodeFilter.FILTER_REJECT;
        const el = n.parentElement;
        if (!el || el.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const block = node.parentElement.closest(BLOCK) || document.getElementById('main');
      let set = seen.get(block);
      if (!set) { set = new Set(); seen.set(block, set); }
      const text = node.data;
      let out = '', last = 0, changed = false, m, tail = null;
      RE.lastIndex = 0;
      while ((m = RE.exec(text))) {
        const ab = m[1], end = m.index + m[0].length, next = text.slice(end, end + 2);
        if (set.has(ab)) continue;
        if (next.startsWith('(')) continue; // function notation like AVC(4): try the next one
        const after = text.slice(end).replace(/^\s*\(/, '').toLowerCase();
        if (next.startsWith(' (') && after.startsWith(FULL[ab].slice(0, 8).toLowerCase())) { set.add(ab); continue; } // already spelled out
        set.add(ab);
        if (end === text.length && node.nextSibling && node.nextSibling.nodeName === 'SUB') { tail = ab; out += text.slice(last, end); last = end; changed = true; continue; }
        out += text.slice(last, end) + ` (${FULL[ab]})`;
        last = end; changed = true;
      }
      if (!changed) continue;
      out += text.slice(last);
      node.data = out;
      if (tail) { // put the brackets after a <sub> (e.g. MC<sub>1</sub> (marginal cost))
        const sub = node.nextSibling;
        const t = document.createTextNode(` (${FULL[tail]})`);
        mine.add(t);
        sub.after(t);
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
