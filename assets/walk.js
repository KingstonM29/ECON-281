/* Math walkthrough player. Problems come from data/walk.js (window.WALKS). One step at a time:
   type an answer → Check; stuck → Hint, then Show me. Finished problems are counted per type,
   saved only in this browser. */
window.WalkView = (function () {
  const parseNum = (s) => {
    const t = String(s).replace(/[−–]/g, '-').replace(/[$,%\s]/g, '');
    const f = /^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/.exec(t);
    if (f) return parseFloat(f[1]) / parseFloat(f[2]);
    return t === '' ? NaN : Number(t);
  };
  const fmt = (x) => (Math.round(x * 100) / 100).toLocaleString(undefined, { maximumFractionDigits: 2 });

  function render(main, sel, openIdx, ctx) {
    const { chapters, store, esc } = ctx;
    const W = window.WALKS || [];
    const list = W.map((w, i) => ({ w, i })).filter(({ w }) => !sel || w.ch === sel);
    const solved = store.get('walk', {});
    const chOf = (id) => chapters.find((c) => c.id === id);

    main.innerHTML = `<div class="page walk-page"><header class="ch-head"><p class="eyebrow">Study tool</p><h1>Math walkthroughs</h1>
      <p class="lede">Exam-style math problems broken into small steps. Type each answer and press <b>Check</b>. Stuck? <b>Hint</b> shows the formula, <b>Show me</b> fills in the step. Every problem gets <b>new numbers</b> each time, so you can keep practising.</p>
      <div class="btn-row"><button class="btn primary big" id="wk-random">Random problem${sel ? ` from Ch ${chOf(sel)?.number}` : ' (any chapter)'}</button></div></header>
      <div id="wk-player"></div>
      <nav class="chip-row sheet-nav"><a class="chip${!sel ? ' on' : ''}" href="#walk">All chapters</a>${chapters.map((c) => `<a class="chip ch-chip${sel === c.id ? ' on' : ''}" style="--chc:var(--${c.id})" href="#walk-${c.id}"><i class="chdot"></i>Ch ${c.number}</a>`).join('')}</nav>
      <div class="wk-grid">${list.map(({ w, i }) => { const c = chOf(w.ch); const done = solved[i] || 0; return `<button class="wk-card" style="--chc:var(--${w.ch})" data-open="${i}"><span class="wk-ch">Ch ${c ? c.number : ''}</span><b>${esc(w.title)}</b><span class="wk-blurb">${esc(w.blurb)}</span><span class="wk-done">${done ? `✓ Done ${done}×` : 'Not tried yet'}</span></button>`; }).join('')}</div></div>`;

    const player = main.querySelector('#wk-player');
    main.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => open(+b.dataset.open)));
    main.querySelector('#wk-random').onclick = () => open(list[Math.floor(Math.random() * list.length)].i);

    function open(i) {
      const w = W[i], c = chOf(w.ch);
      const p = w.make();
      let cur = 0, clean = 0;
      player.innerHTML = `<section class="wk-player" style="--chc:var(--${w.ch})">
        <header class="wk-head"><span class="wk-ch">Ch ${c ? c.number : ''} · ${esc(c ? c.title : '')}</span><h2>${esc(w.title)}</h2>
          <div class="btn-row"><button class="btn" data-a="new">New numbers</button><button class="btn ghost" data-a="close">Close</button></div></header>
        <div class="wk-setup">${p.setup}</div>
        <ol class="wk-steps">${p.steps.map((s, k) => `<li class="wk-step${k ? ' locked' : ''}" data-k="${k}"><p class="wk-ask"><span class="wk-n">Step ${k + 1}</span> ${s.ask}</p><div class="wk-body"></div></li>`).join('')}</ol>
        <div class="wk-end"></div></section>`;
      player.querySelector('[data-a=new]').onclick = () => open(i);
      player.querySelector('[data-a=close]').onclick = () => { player.innerHTML = ''; };
      player.scrollIntoView({ behavior: 'smooth', block: 'start' });
      activate(0);

      function activate(k) {
        cur = k;
        const li = player.querySelector(`.wk-step[data-k="${k}"]`);
        if (!li) return finish();
        const s = p.steps[k];
        li.classList.remove('locked'); li.classList.add('active');
        const id = 'wk-in-' + k;
        let usedHelp = false;
        li.querySelector('.wk-body').innerHTML = `<div class="wk-input"><label class="sr" for="${id}">Your answer for step ${k + 1}</label>${s.pre ? `<span class="wk-aff">${s.pre}</span>` : ''}<input id="${id}" inputmode="decimal" autocomplete="off" placeholder="Your answer">${s.unit ? `<span class="wk-aff">${s.unit}</span>` : ''}
          <button class="btn primary" data-a="check">Check</button><button class="btn" data-a="hint">Hint</button><button class="btn ghost" data-a="show">Show me</button></div>
          <div class="wk-fb" aria-live="polite"></div>`;
        const inp = li.querySelector('input'), fb = li.querySelector('.wk-fb');
        inp.focus({ preventScroll: true });
        const done = (how, ok) => {
          li.classList.remove('active'); li.classList.add(ok ? 'right' : 'shown');
          li.querySelector('.wk-body').innerHTML = `<div class="wk-done-line"><b>${s.pre || ''}${fmt(s.ans)}${s.unit ? ' ' + s.unit : ''}</b><span>${how}</span></div>`;
          if (ok && !usedHelp) clean++;
          activate(k + 1);
        };
        const check = () => {
          const v = parseNum(inp.value);
          if (!isFinite(v)) { fb.innerHTML = '<p class="wk-msg">Type a number first. Fractions like 1/3 work too.</p>'; return; }
          const tol = Math.max(0.011, Math.abs(s.ans) * 0.005);
          if (Math.abs(v - s.ans) <= tol) done(s.how, true);
          else { usedHelp = true; fb.innerHTML = `<p class="wk-msg bad">Not quite (${fmt(v)}). ${s.hint ? 'Try the hint.' : 'Check your arithmetic.'}</p>`; inp.select(); }
        };
        li.querySelector('[data-a=check]').onclick = check;
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
        li.querySelector('[data-a=hint]').onclick = () => { usedHelp = true; fb.innerHTML = `<p class="wk-msg hint"><b>Hint:</b> ${s.hint || 'Use the formula for this step.'}</p>`; inp.focus(); };
        li.querySelector('[data-a=show]').onclick = () => { usedHelp = true; done(s.how, false); };
      }
      function finish() {
        const total = p.steps.length;
        const st = store.get('walk', {}); st[i] = (st[i] || 0) + 1; store.set('walk', st);
        const card = main.querySelector(`.wk-card[data-open="${i}"] .wk-done`); if (card) card.textContent = `✓ Done ${st[i]}×`;
        player.querySelector('.wk-end').innerHTML = `<div class="wk-result"><div class="score-big">${clean}/${total}</div><div><b>${clean === total ? 'Every step on your own. Nice.' : clean >= total / 2 ? 'Good. Redo it with new numbers until you need no help.' : 'Do it again with new numbers. The steps are always the same.'}</b>
          <p>${p.end || ''}</p><div class="btn-row"><button class="btn primary" data-a="again">Same type, new numbers</button><button class="btn" data-a="rand">Random problem</button></div></div></div>`;
        player.querySelector('[data-a=again]').onclick = () => open(i);
        player.querySelector('[data-a=rand]').onclick = () => open(list[Math.floor(Math.random() * list.length)].i);
      }
    }
    if (openIdx != null && W[openIdx]) open(openIdx);
  }
  return { render };
})();
