/* Math walkthrough player (problems in data/walk.js, formula choices and exam questions in data/walk-plus.js).
   Teach me: each step explains what we're finding; at key steps you PICK the formula (wrong picks explain
             the trap), then you see the numbers plugged in and do the arithmetic.
   Test me:  pick the formula, then calculate with no help unless you ask for a hint.
   Exam:     the question as multiple choice (A–D) like the final; wrong answers are the numbers common
             mistakes give, and each one says which mistake it was.
   Every given number keeps its colour; earlier answers are tagged "step k". Progress stays in this browser. */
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
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const key2 = (x) => (Math.round(x * 100) / 100).toFixed(2);

  // Multiple-choice options for an exam question: [{ t, ok, why }]
  function examOpts(e) {
    let arr;
    if (e.opts) {
      const [c, ...w] = e.opts;
      arr = [{ t: c, ok: true }, ...w.map(([t, why]) => ({ t, why }))];
    } else {
      const seen = new Set([key2(e.ans)]);
      arr = [{ t: fmt(e.ans, e.pre), ok: true }];
      const add = (val, why) => { if (arr.length >= 4 || !isFinite(val)) return; const k = key2(val); if (seen.has(k)) return; seen.add(k); arr.push({ t: fmt(val, e.pre), why }); };
      e.wrong.forEach(([val, why]) => add(val, 'Trap: ' + why + '.'));
      const step = Math.abs(e.ans) >= 20 ? 10 : Math.abs(e.ans) >= 2 ? 1 : 0.1;
      [[e.ans * 2, 'Doubled by mistake.'], [e.ans / 2, 'Halved by mistake.'], [e.ans + step, 'Arithmetic slip.'], [e.ans - step, 'Arithmetic slip.'], [e.ans * 1.5, 'Arithmetic slip.']].forEach(([v, w]) => add(v, w));
    }
    return shuffle(arr);
  }

  function render(main, sel, openIdx, ctx, modeIn) {
    const { chapters, store, esc } = ctx;
    const W = window.WALKS || [], PLUS = window.WALK_PLUS || {};
    const list = W.map((w, i) => ({ w, i })).filter(({ w }) => !sel || w.ch === sel);
    const solved = store.get('walk', {});
    const chOf = (id) => chapters.find((c) => c.id === id);
    let mode = modeIn || store.get('walkMode', 'teach');
    if (!['teach', 'test', 'exam'].includes(mode)) mode = 'teach';
    if (modeIn) store.set('walkMode', modeIn);

    main.innerHTML = `<div class="page walk-page"><header class="ch-head"><p class="eyebrow">Study tool</p><h1>Math walkthroughs</h1>
      <p class="lede">Exam-style math, one step at a time. At the key steps <b>you choose the formula</b>, and the wrong choices are the traps people fall into. Each number from the question keeps its <span class="gv" style="--gc:var(--gv0)">colour</span>, and answers from earlier steps show as <span class="sv">12<small>step 2</small></span>. Hover over a number to see everywhere it goes.</p>
      <div class="wk-mode wk-mode3" role="group" aria-label="Walkthrough mode">
        <button data-mode="teach" aria-pressed="${mode === 'teach'}"><b>1 · Teach me</b><span>Explains each step; you pick the formula and do the math</span></button>
        <button data-mode="test" aria-pressed="${mode === 'test'}"><b>2 · Test me</b><span>Pick the formula and calculate, help only if you ask</span></button>
        <button data-mode="exam" aria-pressed="${mode === 'exam'}"><b>3 · Exam style</b><span>Multiple choice like the final, with trap answers</span></button></div>
      <div class="btn-row"><button class="btn primary big" id="wk-random">Random problem${sel ? ` from Ch ${chOf(sel)?.number}` : ' (any chapter)'}</button></div></header>
      <div id="wk-player"></div>
      <nav class="chip-row sheet-nav"><a class="chip${!sel ? ' on' : ''}" href="#walk">All chapters</a>${chapters.map((c) => `<a class="chip ch-chip${sel === c.id ? ' on' : ''}" style="--chc:var(--${c.id})" href="#walk-${c.id}"><i class="chdot"></i>Ch ${c.number}</a>`).join('')}</nav>
      <div class="wk-grid">${list.map(({ w, i }) => { const c = chOf(w.ch); const done = solved[i] || 0; return `<button class="wk-card" data-ch="${w.ch}" style="--chc:var(--${w.ch})" data-open="${i}"><span class="wk-ch">Ch ${c ? c.number : ''}</span><b>${esc(w.title)}</b><span class="wk-blurb">${esc(w.blurb)}</span><span class="wk-done">${done ? `✓ Done ${done}×` : 'Not tried yet'}</span></button>`; }).join('')}</div></div>`;

    const player = main.querySelector('#wk-player');
    let current = null;
    main.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => open(+b.dataset.open)));
    main.querySelector('#wk-random').onclick = () => open(list[Math.floor(Math.random() * list.length)].i);
    const setMode = (m, save = true) => {
      mode = m; if (save) store.set('walkMode', m);
      main.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.mode === mode)));
    };
    main.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { setMode(b.dataset.mode); if (current != null) open(current.i, current.p); }));
    const hl = (key, on) => player.querySelectorAll(`[data-g="${key}"]`).forEach((x) => x.classList.toggle('hl', on));
    player.addEventListener('mouseover', (e) => { const t = e.target.closest('[data-g]'); if (t) hl(t.dataset.g, true); });
    player.addEventListener('mouseout', (e) => { const t = e.target.closest('[data-g]'); if (t) hl(t.dataset.g, false); });

    const formulaHTML = (s) => `<div class="wk-formula"><span class="wk-lbl">Formula</span><span>${s.formula}</span></div>`;
    const plugHTML = (s) => `<div class="wk-plug"><span class="wk-lbl">Put in the numbers</span><span>${s.plug}</span></div>`;
    const doneHTML = (s, ok) => `<div class="wk-learn"><p class="wk-goal">${s.goal}</p>${formulaHTML(s)}${plugHTML(s)}</div><div class="wk-work"><span class="wk-lbl">${ok ? 'You got it' : 'Worked out'}</span><span>${s.plug} = <b>${fmt(s.ans, s.pre)}${s.unit ? ' ' + s.unit : ''}</b></span>${s.solve ? `<span class="wk-solve">${s.solve}</span>` : ''}</div>${s.why ? `<p class="wk-why">${s.why}</p>` : ''}`;

    function open(i, keep) {
      const w = W[i], c = chOf(w.ch), plus = PLUS[w.title] || {};
      const p = keep || w.make();
      p.steps.forEach((s, k) => { if (plus.picks && plus.picks[k]) s.pick = plus.picks[k]; });
      if (!p.exam && plus.exam) { try { p.exam = plus.exam(p.v || {}); } catch (e) { p.exam = []; } }
      current = { i, p };
      const head = `<header class="wk-head"><span class="wk-ch">Ch ${c ? c.number : ''} · ${esc(c ? c.title : '')} · ${mode === 'teach' ? 'Teach me' : mode === 'test' ? 'Test me' : 'Exam style'}</span><h2>${esc(w.title)}</h2>
          <div class="btn-row">${mode !== 'exam' ? '<button class="btn" data-a="all">Show the whole solution</button>' : ''}<button class="btn" data-a="new">New numbers</button><button class="btn ghost" data-a="close">Close</button></div></header>
        <div class="wk-setup">${p.setup}</div>`;
      if (mode === 'exam') return openExam(i, p, head, w);

      let clean = 0;
      player.innerHTML = `<section class="wk-player" style="--chc:var(--${w.ch})" data-ch="${w.ch}">${head}
        <div class="wk-givens"><h3>Step 0 · What the question gives you</h3><p class="muted">Before any math, pull out every number and say what it means. Each keeps its colour for the rest of the problem.</p>
          <dl>${p.givens.map((gv) => `<div><dt>${gv.sym}</dt><dd>${gv.html}</dd><dd class="gm">${gv.meaning}</dd></div>`).join('')}</dl></div>
        <ol class="wk-steps">${p.steps.map((s, k) => `<li class="wk-step${k ? ' locked' : ''}" data-k="${k}"><div class="wk-title"><span class="wk-n">Step ${k + 1}</span><h4>${mode === 'test' ? s.ask : s.title}</h4>${s.pick ? '<span class="wk-tag">choose the formula</span>' : ''}</div><div class="wk-body"></div></li>`).join('')}</ol>
        <div class="wk-end"></div></section>`;
      wireHead(i);
      player.querySelector('[data-a=all]').onclick = () => {
        p.steps.forEach((s, k) => { const li = player.querySelector(`.wk-step[data-k="${k}"]`); if (li.classList.contains('right') || li.classList.contains('shown')) return; li.className = 'wk-step shown'; li.querySelector('.wk-title h4').innerHTML = s.title; li.querySelector('.wk-body').innerHTML = doneHTML(s, false); });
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
        let usedHelp = false;
        const body = li.querySelector('.wk-body');
        const goalHTML = mode === 'teach' ? `<p class="wk-goal">${s.goal}</p>` : '';
        if (s.pick) pickStage(); else calcStage(false);

        function pickStage() {
          const opts = shuffle([{ t: s.pick[0], ok: true }, ...s.pick.slice(1).map(([t, why]) => ({ t, why }))]);
          body.innerHTML = `${goalHTML}<div class="wk-pick"><span class="wk-lbl">Which formula do you use?</span><div class="wk-opts">${opts.map((o, j) => `<button class="wk-opt" data-j="${j}"><span class="k">${'ABCD'[j]}</span><span>${o.t}</span></button>`).join('')}</div><div class="wk-pfb" aria-live="polite"></div></div>`;
          body.querySelectorAll('.wk-opt').forEach((b) => b.addEventListener('click', () => {
            const o = opts[+b.dataset.j];
            if (o.ok) {
              b.classList.add('right');
              body.querySelectorAll('.wk-opt').forEach((x) => { x.disabled = true; });
              calcStage(true);
            } else {
              usedHelp = true; b.classList.add('wrong'); b.disabled = true;
              body.querySelector('.wk-pfb').innerHTML = `<p class="wk-msg bad"><b>Not that one.</b> ${o.why}</p>`;
            }
          }));
        }
        function calcStage(afterPick) {
          const id = 'wk-in-' + k;
          const wrap = document.createElement('div');
          wrap.className = 'wk-calc';
          wrap.innerHTML = `${mode === 'teach' ? `${afterPick ? '' : goalHTML}${afterPick ? '' : formulaHTML(s)}${plugHTML(s)}` : '<div class="wk-learn"></div>'}
            <div class="wk-ask"><span class="wk-lbl">${mode === 'teach' ? 'Your turn: do the arithmetic' : 'Your turn: calculate it'}</span><span>${s.ask}</span></div>
            <div class="wk-input"><label class="sr" for="${id}">${s.ask}</label>${s.pre ? `<span class="wk-aff">${s.pre}</span>` : ''}<input id="${id}" inputmode="decimal" autocomplete="off" placeholder="Your answer">${s.unit ? `<span class="wk-aff">${s.unit}</span>` : ''}
            <button class="btn primary" data-a="check">Check</button>${mode === 'test' ? '<button class="btn" data-a="hint">Hint</button>' : ''}<button class="btn ghost" data-a="show">Show me</button></div>
            <div class="wk-fb" aria-live="polite"></div>`;
          if (afterPick) {
            const picked = body.querySelector('.wk-pick');
            picked.insertAdjacentHTML('beforeend', `<p class="wk-msg good"><b>Right formula.</b> ${mode === 'teach' ? 'Now the numbers go in:' : 'Now calculate it.'}</p>`);
          } else body.innerHTML = '';
          body.appendChild(wrap);
          const inp = wrap.querySelector('input'), fb = wrap.querySelector('.wk-fb'), learn = wrap.querySelector('.wk-learn');
          if (k > 0 || afterPick || mode === 'test') inp.focus({ preventScroll: true });
          const done = (ok) => {
            li.classList.remove('active'); li.classList.add(ok ? 'right' : 'shown');
            li.querySelector('.wk-title h4').innerHTML = s.title;
            body.innerHTML = doneHTML(s, ok);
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
            fb.innerHTML = `<p class="wk-msg bad">Not quite (you typed ${fmt(v)}).${sign} ${mode === 'teach' ? 'Re-check the line "Put in the numbers", one operation at a time.' : 'Press Hint for help.'}</p>`;
            inp.select();
          };
          wrap.querySelector('[data-a=check]').onclick = check;
          inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
          const hb = wrap.querySelector('[data-a=hint]');
          let hints = 0;
          if (hb) hb.onclick = () => {
            usedHelp = true; hints++;
            if (hints === 1) { learn.innerHTML = `<p class="wk-goal">${s.goal}</p>${s.pick ? '' : formulaHTML(s)}`; hb.textContent = 'More help'; }
            else { learn.innerHTML = `<p class="wk-goal">${s.goal}</p>${plugHTML(s)}`; hb.remove(); }
            inp.focus();
          };
          wrap.querySelector('[data-a=show]').onclick = () => { usedHelp = true; done(false); };
        }
      }
      function finish(watched) {
        const total = p.steps.length;
        if (!watched) { const st = store.get('walk', {}); st[i] = (st[i] || 0) + 1; store.set('walk', st); const card = main.querySelector(`.wk-card[data-open="${i}"] .wk-done`); if (card) card.textContent = `✓ Done ${st[i]}×`; }
        const nextMode = mode === 'teach' ? 'Test me' : 'Exam style';
        const msg = watched ? 'You watched the full solution. Now press "Same type, new numbers" and do it yourself.' : clean === total ? `Every step on your own. Try it in ${nextMode} next.` : clean >= total / 2 ? 'Good. Do it again with new numbers until you need no help.' : 'Do it again with new numbers. The steps are always the same; only the numbers change.';
        player.querySelector('.wk-end').innerHTML = `<div class="wk-result">${watched ? '' : `<div class="score-big">${clean}/${total}</div>`}<div><b>${msg}</b>
          <div class="wk-recipe"><span class="wk-lbl">The recipe</span><p>${p.end || ''}</p><ol>${p.steps.map((s) => `<li><b>${s.title}:</b> ${s.formula}</li>`).join('')}</ol></div>
          <div class="btn-row"><button class="btn primary" data-a="again">Same type, new numbers</button>${p.exam && p.exam.length ? '<button class="btn" data-a="exam">Try it exam style</button>' : ''}<button class="btn" data-a="rand">Random problem</button></div></div></div>`;
        player.querySelector('[data-a=again]').onclick = () => open(i);
        const eb = player.querySelector('[data-a=exam]'); if (eb) eb.onclick = () => { setMode('exam'); open(i); };
        player.querySelector('[data-a=rand]').onclick = () => open(list[Math.floor(Math.random() * list.length)].i);
      }
    }

    function wireHead(i) {
      player.querySelector('[data-a=new]').onclick = () => open(i);
      player.querySelector('[data-a=close]').onclick = () => { player.innerHTML = ''; current = null; };
    }

    function openExam(i, p, head, w) {
      const qs = (p.exam || []).map((e) => ({ e, opts: examOpts(e) }));
      player.innerHTML = `<section class="wk-player" style="--chc:var(--${w.ch})" data-ch="${w.ch}">${head}
        ${qs.length ? `<ol class="wk-exam">${qs.map(({ e, opts }, qi) => `<li class="wk-eq" data-q="${qi}"><p class="wk-eq-q">${e.q}</p><div class="opts">${opts.map((o, j) => `<label class="opt"><input type="radio" name="eq${qi}" value="${j}"><span class="k">${'ABCD'[j]}</span><span>${o.t}</span></label>`).join('')}</div><div class="wk-eq-why"></div></li>`).join('')}</ol>
        <div class="btn-row"><button class="btn primary" data-a="submit">Submit answers</button></div>` : '<p class="muted">No exam-style questions for this one yet. Use Teach me or Test me.</p>'}
        <div class="wk-end"></div></section>`;
      wireHead(i);
      player.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const sb = player.querySelector('[data-a=submit]');
      if (!sb) return;
      sb.onclick = () => {
        let right = 0;
        qs.forEach(({ e, opts }, qi) => {
          const li = player.querySelector(`.wk-eq[data-q="${qi}"]`);
          const pickEl = li.querySelector('input:checked'), pick = pickEl ? +pickEl.value : null;
          const ok = pick != null && opts[pick].ok; if (ok) right++;
          li.classList.add(ok ? 'ok' : 'bad');
          li.querySelectorAll('.opt').forEach((o, j) => { o.querySelector('input').disabled = true; if (opts[j].ok) o.classList.add('right'); else if (j === pick) o.classList.add('wrong'); });
          const traps = opts.filter((o) => !o.ok && o.why).map((o) => `<li><b>${o.t}</b>: ${o.why}</li>`).join('');
          li.querySelector('.wk-eq-why').innerHTML = `<div class="explain"><b>${ok ? 'Correct.' : pick == null ? 'Not answered.' : `Not quite. ${opts[pick].why || ''}`}</b> ${e.why || ''}${traps ? `<details class="wk-traps"><summary>Where each wrong answer comes from</summary><ul>${traps}</ul></details>` : ''}</div>`;
        });
        sb.remove();
        const st = store.get('walk', {}); st[i] = (st[i] || 0) + 1; store.set('walk', st);
        player.querySelector('.wk-end').innerHTML = `<div class="wk-result"><div class="score-big">${right}/${qs.length}</div><div><b>${right === qs.length ? 'All correct. Do another with new numbers.' : 'See exactly how it\'s done with these same numbers:'}</b>
          <div class="btn-row" style="margin-top:10px"><button class="btn primary" data-a="learn">Learn it step by step (same numbers)</button><button class="btn" data-a="again">New numbers</button><button class="btn" data-a="rand">Random problem</button></div></div></div>`;
        player.querySelector('[data-a=learn]').onclick = () => { setMode('teach', false); open(i, p); };
        player.querySelector('[data-a=again]').onclick = () => open(i);
        player.querySelector('[data-a=rand]').onclick = () => open(list[Math.floor(Math.random() * list.length)].i);
      };
    }

    const carry = window.__walkCarry; window.__walkCarry = null;
    if (openIdx != null && W[openIdx]) open(openIdx, carry && carry.i === openIdx ? carry.p : undefined);
  }
  return { render, examOpts };
})();
