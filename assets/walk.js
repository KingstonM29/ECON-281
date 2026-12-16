/* Math walkthrough player (problems in data/walk.js).
   Teach me: every step shows what we're finding and why, the formula, and the formula with the
   numbers plugged in (each number keeps its colour from the question; answers from earlier steps are
   tagged "step k"). You do the last bit of arithmetic. Test me: just the question; Hint reveals the
   explanation, a second Hint reveals the plugged-in formula. Show me / Show the whole solution are
   always there. Progress is saved only in this browser. */
window.WalkView = (function () {
  const parseNum = (s) => {
    const t = String(s).replace(/[−–]/g, '-').replace(/[$,%\s]/g, '');
    const f = /^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/.exec(t);
    if (f) return parseFloat(f[1]) / parseFloat(f[2]);
    return t === '' ? NaN : Number(t);
  };
  const fmt = (x, pre) => {
    const v = (Math.round(Math.abs(x) * 100) / 100).toLocaleString(undefined, { maximumFractionDigits: 2 }), neg = x < -0.004;
    return pre === '$' ? (neg ? '−$' : '$') + v : (neg ? '−' : '') + v;
  };

  function render(main, sel, openIdx, ctx) {
    const { chapters, store, esc } = ctx;
    const W = window.WALKS || [];
    const list = W.map((w, i) => ({ w, i })).filter(({ w }) => !sel || w.ch === sel);
    const solved = store.get('walk', {});
    const chOf = (id) => chapters.find((c) => c.id === id);
    let mode = store.get('walkMode', 'teach');

    main.innerHTML = `<div class="page walk-page"><header class="ch-head"><p class="eyebrow">Study tool</p><h1>Math walkthroughs</h1>
      <p class="lede">Exam-style math, taught one small step at a time. Each number in the question gets its own <span class="gv" style="--gc:var(--gv0)">colour</span>, and you can follow it into every formula. Answers you found earlier show up as <span class="sv">12<small>step 2</small></span>. Hover over any number to see everywhere it goes.</p>
      <div class="wk-mode" role="group" aria-label="Walkthrough mode"><button data-mode="teach" aria-pressed="${mode === 'teach'}"><b>Teach me</b><span>Explains every step before you answer</span></button><button data-mode="test" aria-pressed="${mode === 'test'}"><b>Test me</b><span>Just the question; ask for hints if stuck</span></button></div>
      <div class="btn-row"><button class="btn primary big" id="wk-random">Random problem${sel ? ` from Ch ${chOf(sel)?.number}` : ' (any chapter)'}</button></div></header>
      <div id="wk-player"></div>
      <nav class="chip-row sheet-nav"><a class="chip${!sel ? ' on' : ''}" href="#walk">All chapters</a>${chapters.map((c) => `<a class="chip ch-chip${sel === c.id ? ' on' : ''}" style="--chc:var(--${c.id})" href="#walk-${c.id}"><i class="chdot"></i>Ch ${c.number}</a>`).join('')}</nav>
      <div class="wk-grid">${list.map(({ w, i }) => { const c = chOf(w.ch); const done = solved[i] || 0; return `<button class="wk-card" style="--chc:var(--${w.ch})" data-open="${i}"><span class="wk-ch">Ch ${c ? c.number : ''}</span><b>${esc(w.title)}</b><span class="wk-blurb">${esc(w.blurb)}</span><span class="wk-done">${done ? `✓ Done ${done}×` : 'Not tried yet'}</span></button>`; }).join('')}</div></div>`;

    const player = main.querySelector('#wk-player');
    let current = null;
    main.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => open(+b.dataset.open)));
    main.querySelector('#wk-random').onclick = () => open(list[Math.floor(Math.random() * list.length)].i);
    main.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
      mode = b.dataset.mode; store.set('walkMode', mode);
      main.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.mode === mode)));
      if (current != null) open(current.i, current.p);
    }));
    // Hover or focus a number → light up every copy of it in the player.
    const hl = (key, on) => player.querySelectorAll(`[data-g="${key}"]`).forEach((x) => x.classList.toggle('hl', on));
    player.addEventListener('mouseover', (e) => { const t = e.target.closest('[data-g]'); if (t) hl(t.dataset.g, true); });
    player.addEventListener('mouseout', (e) => { const t = e.target.closest('[data-g]'); if (t) hl(t.dataset.g, false); });

    const learnHTML = (s, k) => `<p class="wk-goal">${s.goal}</p><div class="wk-formula"><span class="wk-lbl">Formula</span><span>${s.formula}</span></div><div class="wk-plug"><span class="wk-lbl">Put in the numbers</span><span>${s.plug}</span></div>`;
    const doneHTML = (s, ok) => `<div class="wk-learn">${learnHTML(s)}</div><div class="wk-work"><span class="wk-lbl">${ok ? 'You got it' : 'Worked out'}</span><span>${s.plug} = <b>${fmt(s.ans, s.pre)}${s.unit ? ' ' + s.unit : ''}</b></span>${s.solve ? `<span class="wk-solve">${s.solve}</span>` : ''}</div>${s.why ? `<p class="wk-why">${s.why}</p>` : ''}`;

    function open(i, keep) {
      const w = W[i], c = chOf(w.ch);
      const p = keep || w.make();
      current = { i, p };
      let clean = 0;
      player.innerHTML = `<section class="wk-player" style="--chc:var(--${w.ch})">
        <header class="wk-head"><span class="wk-ch">Ch ${c ? c.number : ''} · ${esc(c ? c.title : '')} · ${mode === 'teach' ? 'Teach me' : 'Test me'}</span><h2>${esc(w.title)}</h2>
          <div class="btn-row"><button class="btn" data-a="all">Show the whole solution</button><button class="btn" data-a="new">New numbers</button><button class="btn ghost" data-a="close">Close</button></div></header>
        <div class="wk-setup">${p.setup}</div>
        <div class="wk-givens"><h3>Step 0 · What the question gives you</h3><p class="muted">Before any math, pull out every number and say what it means. Each keeps its colour for the rest of the problem.</p>
          <dl>${p.givens.map((gv) => `<div><dt>${gv.sym}</dt><dd>${gv.html}</dd><dd class="gm">${gv.meaning}</dd></div>`).join('')}</dl></div>
        <ol class="wk-steps">${p.steps.map((s, k) => `<li class="wk-step${k ? ' locked' : ''}" data-k="${k}"><div class="wk-title"><span class="wk-n">Step ${k + 1}</span><h4>${s.title}</h4></div><div class="wk-body"></div></li>`).join('')}</ol>
        <div class="wk-end"></div></section>`;
      player.querySelector('[data-a=new]').onclick = () => open(i);
      player.querySelector('[data-a=close]').onclick = () => { player.innerHTML = ''; current = null; };
      player.querySelector('[data-a=all]').onclick = () => {
        p.steps.forEach((s, k) => { const li = player.querySelector(`.wk-step[data-k="${k}"]`); if (li.classList.contains('right') || li.classList.contains('shown')) return; li.className = 'wk-step shown'; li.querySelector('.wk-body').innerHTML = doneHTML(s, false); });
        finish(true);
      };
      if (!keep) player.scrollIntoView({ behavior: 'smooth', block: 'start' });
      activate(0);

      function activate(k) {
        const li = player.querySelector(`.wk-step[data-k="${k}"]`);
        if (!li) return finish(false);
        if (li.classList.contains('shown')) return;
        const s = p.steps[k];
        li.classList.remove('locked'); li.classList.add('active');
        const id = 'wk-in-' + k;
        let usedHelp = false, hints = 0;
        li.querySelector('.wk-body').innerHTML = `${mode === 'teach' ? `<div class="wk-learn">${learnHTML(s)}</div>` : '<div class="wk-learn"></div>'}
          <div class="wk-ask"><span class="wk-lbl">${mode === 'teach' ? 'Your turn: do the arithmetic' : 'Your turn'}</span><span>${s.ask}</span></div>
          <div class="wk-input"><label class="sr" for="${id}">${s.ask}</label>${s.pre ? `<span class="wk-aff">${s.pre}</span>` : ''}<input id="${id}" inputmode="decimal" autocomplete="off" placeholder="Your answer">${s.unit ? `<span class="wk-aff">${s.unit}</span>` : ''}
          <button class="btn primary" data-a="check">Check</button>${mode === 'test' ? '<button class="btn" data-a="hint">Hint</button>' : ''}<button class="btn ghost" data-a="show">Show me</button></div>
          <div class="wk-fb" aria-live="polite"></div>`;
        const inp = li.querySelector('input'), fb = li.querySelector('.wk-fb'), learn = li.querySelector('.wk-learn');
        if (k > 0 || mode === 'test') inp.focus({ preventScroll: true });
        const done = (ok) => {
          li.classList.remove('active'); li.classList.add(ok ? 'right' : 'shown');
          li.querySelector('.wk-body').innerHTML = doneHTML(s, ok);
          if (ok && !usedHelp) clean++;
          activate(k + 1);
        };
        const check = () => {
          const v = parseNum(inp.value);
          if (!isFinite(v)) { fb.innerHTML = '<p class="wk-msg">Type a number first. Fractions like 1/3 work too.</p>'; return; }
          const tol = Math.max(0.011, Math.abs(s.ans) * 0.005);
          if (Math.abs(v - s.ans) <= tol) return done(true);
          usedHelp = true;
          const sign = Math.abs(-v - s.ans) <= tol ? ' Check the sign (+ or −).' : '';
          fb.innerHTML = `<p class="wk-msg bad">Not quite (you typed ${fmt(v)}).${sign} ${mode === 'teach' ? 'Re-check the line "Put in the numbers" above, one operation at a time.' : 'Press Hint to see the formula.'}</p>`;
          inp.select();
        };
        li.querySelector('[data-a=check]').onclick = check;
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
        const hb = li.querySelector('[data-a=hint]');
        if (hb) hb.onclick = () => {
          usedHelp = true; hints++;
          if (hints === 1) { learn.innerHTML = `<p class="wk-goal">${s.goal}</p><div class="wk-formula"><span class="wk-lbl">Formula</span><span>${s.formula}</span></div>`; hb.textContent = 'More help'; }
          else { learn.innerHTML = learnHTML(s); hb.remove(); }
          inp.focus();
        };
        li.querySelector('[data-a=show]').onclick = () => { usedHelp = true; done(false); };
      }
      function finish(watched) {
        const total = p.steps.length;
        if (!watched) { const st = store.get('walk', {}); st[i] = (st[i] || 0) + 1; store.set('walk', st); const card = main.querySelector(`.wk-card[data-open="${i}"] .wk-done`); if (card) card.textContent = `✓ Done ${st[i]}×`; }
        const msg = watched ? 'You watched the full solution. Now press "Same type, new numbers" and do it yourself.' : clean === total ? 'Every step on your own. Try it in Test me mode next.' : clean >= total / 2 ? 'Good. Do it again with new numbers until you need no help.' : 'Do it again with new numbers. The steps are always the same; only the numbers change.';
        player.querySelector('.wk-end').innerHTML = `<div class="wk-result">${watched ? '' : `<div class="score-big">${clean}/${total}</div>`}<div><b>${msg}</b>
          <div class="wk-recipe"><span class="wk-lbl">The recipe</span><p>${p.end || ''}</p><ol>${p.steps.map((s) => `<li><b>${s.title}:</b> ${s.formula}</li>`).join('')}</ol></div>
          <div class="btn-row"><button class="btn primary" data-a="again">Same type, new numbers</button><button class="btn" data-a="rand">Random problem</button></div></div></div>`;
        player.querySelector('[data-a=again]').onclick = () => open(i);
        player.querySelector('[data-a=rand]').onclick = () => open(list[Math.floor(Math.random() * list.length)].i);
      }
    }
    if (openIdx != null && W[openIdx]) open(openIdx);
  }
  return { render };
})();
