/* The redone dashboard: one path for the final, black with checkmarks.
   Plan (home) → 1 Summary → 2 Formula sheet → 3 Memorize → 4 Solve from the choices → 5 Practice final.
   Content: data/final.js (window.FINALPREP). Ticks live in this browser under "econ281:fp". */
window.FinalPrep = (function () {
  let ctx;
  const done = () => new Set(ctx.store.get('fp', []));
  const setDone = (id, on) => { const s = done(); if (on) s.add(id); else s.delete(id); ctx.store.set('fp', [...s]); };
  const chOf = (id) => ctx.chapters.find((c) => c.id === id);
  const chName = (id) => { const c = chOf(id); return c ? `Ch ${c.number} · ${c.title}` : id; };
  const ck = (id, label) => { const on = done().has(id); return `<button class="ck${on ? ' on' : ''}" data-ck="${id}" aria-pressed="${on}" title="${on ? 'Done' : 'Mark as done'}"><span class="ck-box">${on ? '✓' : ''}</span>${label ? `<span>${label}</span>` : ''}</button>`; };
  function wireChecks(root, after) {
    root.querySelectorAll('[data-ck]').forEach((b) => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      setDone(b.dataset.ck, on);
      root.querySelectorAll(`[data-ck="${b.dataset.ck}"]`).forEach((x) => { x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); x.querySelector('.ck-box').textContent = on ? '✓' : ''; });
      const card = b.closest('[data-card]'); if (card) card.classList.toggle('is-done', on);
      if (after) after();
      ctx.renderNav();
    }));
  }

  function stepStats() {
    const D = done(), P = window.FINALPREP;
    const best = ctx.store.get('mathfinal', null);
    const memIds = P.FORMULAS.map((f) => 'mem:' + f.id);
    return [
      { n: 1, id: 'summary', title: 'Summary', sub: 'Each chapter in a few lines, plus exactly what the test could ask.', got: P.SUMMARY.filter((x) => D.has('sum:' + x.ch)).length, of: P.SUMMARY.length },
      { n: 2, id: 'fsheet', title: 'Formula sheet', sub: '"If they ask for ___ and give you ___ → use ___." Every formula, matched to its question.', got: P.FORMULAS.filter((f) => D.has('f:' + f.id)).length, of: P.FORMULAS.length },
      { n: 3, id: 'memorize', title: 'Memorize', sub: 'A 4-step method and question → formula flashcards.', got: memIds.filter((x) => D.has(x)).length, of: memIds.length },
      { n: 4, id: 'solve', title: 'Solve from the choices', sub: 'How to test the four answers so the right one shows itself, on real A–D questions.', got: P.SOLVE.filter((x) => D.has('sv:' + x.id)).length, of: P.SOLVE.length },
      { n: 5, id: 'mathfinal', title: 'Practice final', sub: '30 multiple-choice math questions, new numbers every time. Goal: 24/30.', got: best == null ? 0 : best, of: 30, score: true },
    ];
  }
  const stepDone = (s) => (s.score ? s.got >= 24 : s.got >= s.of);

  const whereLine = (f) => (f.vars && f.vars.length ? `<p class="where"><span>where</span> ${f.vars.map(([k, v]) => `<b>${k}</b> = ${v}`).join(' · ')}</p>` : '');

  /* ---------- Plan (home) ---------- */
  function renderPlan(main) {
    const steps = stepStats();
    const fin = ctx.store.get('finalDate', null);
    const n = fin && fin.date ? Math.round((new Date(fin.date + 'T00:00') - new Date(new Date().toDateString())) / 86400000) : null;
    main.innerHTML = `<div class="page fp-page">
      <header class="fp-hero"><p class="eyebrow">ECON 281 · Final exam · 40% · 120 min · multiple choice</p><h1>Final prep</h1>
        <p class="lede">One path, five steps. Do them in order and tick things off as you go.</p>
        <p class="fp-when">${n != null && n >= 0 ? (n === 0 ? '<b>The final is today.</b>' : `<b>${n} day${n === 1 ? '' : 's'}</b> until the final.`) : '<a href="#course">Add your exam date</a> to see a countdown.'} Short on time? Do <b>2 → 4 → 5</b>.</p></header>
      <ol class="fp-steps">${steps.map((s) => { const d = stepDone(s); return `<li class="fp-step${d ? ' is-done' : ''}"><a href="#${s.id}"><span class="fp-num">${d ? '✓' : s.n}</span><span class="fp-body"><b>${s.title}</b><span>${s.sub}</span></span><span class="fp-count">${s.score ? (s.got ? `best ${s.got}/30` : 'not taken') : `${s.got}/${s.of} ✓`}</span></a>
        <div class="fp-bar"><i style="width:${Math.min(100, Math.round((s.got / s.of) * 100))}%"></i></div></li>`; }).join('')}</ol>
      <section class="fp-more"><h2>Full chapter notes</h2><div class="fp-chips">${ctx.chapters.map((c) => `<a href="#${c.id}">Ch ${c.number} ${ctx.esc(c.title)}</a>`).join('')}</div>
        <h2>Other tools</h2><div class="fp-chips"><a href="#walk">Step-by-step math walkthroughs</a><a href="#guide">Detailed study guide</a><a href="#calendar">Calendar</a><a href="#course">Course &amp; grades</a></div></section>
      <p class="local-note">Your ticks and scores are saved only in this browser.</p></div>`;
  }

  /* ---------- 1. Summary ---------- */
  function renderSummary(main) {
    const P = window.FINALPREP, byId = Object.fromEntries(P.FORMULAS.map((f) => [f.id, f])), D = done();
    main.innerHTML = `<div class="page fp-page"><header class="ch-head"><p class="eyebrow">Step 1 of 5</p><h1>Summary</h1>
      <p class="lede">Each chapter in three lines, then the questions the test could ask. Each question tells you which formula it needs (tap it to jump to the formula sheet). Tick a chapter when you've read it.</p></header>
      ${P.SUMMARY.map((x) => `<section class="fp-card${D.has('sum:' + x.ch) ? ' is-done' : ''}" data-card data-ch="${x.ch}">
        <header class="fp-card-head"><h2>${ctx.esc(chName(x.ch))}</h2>${ck('sum:' + x.ch, 'Read')}</header>
        <ul class="fp-idea">${x.idea.map((t) => `<li>${t}</li>`).join('')}</ul>
        <h3 class="fp-sub">What the test could ask → formula to use</h3>
        <ul class="fp-asks">${x.asks.map(([q, fid]) => `<li><span>${q}</span><a href="#fsheet" data-to="f-${fid}">→ ${byId[fid] ? byId[fid].find : fid}</a></li>`).join('')}</ul>
        <a class="fp-link" href="#${x.ch}">Full notes for this chapter</a></section>`).join('')}
      <div class="fp-next"><a class="btn primary big" href="#fsheet">Next: 2 · Formula sheet →</a></div></div>`;
    wireChecks(main);
    main.querySelectorAll('[data-to]').forEach((a) => a.addEventListener('click', () => { window.__fpScroll = a.dataset.to; }));
  }

  /* ---------- 2. Formula sheet ---------- */
  function renderSheet(main) {
    const P = window.FINALPREP, D = done();
    const chs = [...new Set(P.FORMULAS.map((f) => f.ch))];
    main.innerHTML = `<div class="page fp-page"><header class="ch-head"><p class="eyebrow">Step 2 of 5</p><h1>Formula sheet</h1>
      <p class="lede">Read each row as a sentence: <b>if they ask for</b> this <b>and give you</b> that, <b>use</b> this formula. Tick a row when you know it. <button class="btn" id="fp-print">Print</button></p></header>
      ${chs.map((ch) => `<section class="fp-card"><header class="fp-card-head"><h2>${ctx.esc(chName(ch))}</h2></header>
        <div class="fs-table"><div class="fs-row fs-head"><span></span><span>If they ask for</span><span>and give you</span><span>use</span><span>example</span></div>
        ${P.FORMULAS.filter((f) => f.ch === ch).map((f) => `<div class="fs-row${D.has('f:' + f.id) ? ' is-done' : ''}" id="f-${f.id}" data-card data-ch="${f.ch}">${ck('f:' + f.id)}<span class="fs-find">${f.find}</span><span class="fs-given">${f.given}</span><span class="fs-f">${f.f}</span><span class="fs-ex">${f.ex}</span>${whereLine(f)}</div>`).join('')}</div></section>`).join('')}
      <section class="fp-card"><header class="fp-card-head"><h2>What the letters mean</h2></header>
        <div class="fs-vars">${(window.VARIABLES || []).map((v) => `<div><b>${v.sym}</b><span>${v.name}</span></div>`).join('')}</div>
        <p class="muted">Watch out: L is labour (Ch 6–7) but also the Lerner index (Ch 10). q is one firm; Q is the whole market.</p></section>
      <div class="fp-next"><a class="btn primary big" href="#memorize">Next: 3 · Memorize →</a></div></div>`;
    wireChecks(main);
    main.querySelector('#fp-print').onclick = () => window.print();
    if (window.__fpScroll) { const t = main.querySelector('#' + window.__fpScroll); window.__fpScroll = null; if (t) setTimeout(() => { t.scrollIntoView({ block: 'center' }); t.classList.add('flash'); }, 50); }
  }

  /* ---------- 3. Memorize ---------- */
  function renderMemorize(main) {
    const P = window.FINALPREP;
    let filter = '', deck = [], i = 0, flipped = false;
    main.innerHTML = `<div class="page fp-page"><header class="ch-head"><p class="eyebrow">Step 3 of 5</p><h1>Memorize</h1>
      <p class="lede">You don't need to memorize 40 formulas cold. You need to recognize the question and know which formula goes with it. Here's how.</p></header>
      <section class="fp-card"><h2>The method</h2><ol class="fp-method">${P.MEMORIZE.steps.map(([t, d], k) => `<li data-card class="${done().has('mstep:' + k) ? 'is-done' : ''}">${ck('mstep:' + k)}<div><b>${t}</b><p>${d}</p></div></li>`).join('')}</ol></section>
      <section class="fp-card"><header class="fp-card-head"><h2>Question → formula cards</h2><span class="muted" id="fc-count"></span></header>
        <div class="fp-chips" id="fc-filter"><button data-f="" class="on">All</button>${[...new Set(P.FORMULAS.map((f) => f.ch))].map((ch) => `<button data-f="${ch}">Ch ${chOf(ch)?.number}</button>`).join('')}<button data-f="todo">Not ticked yet</button></div>
        <div id="fc"></div></section>
      <section class="fp-card"><h2>Memory hooks</h2><dl class="fp-hooks">${P.MEMORIZE.hooks.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
      <div class="fp-next"><a class="btn primary big" href="#solve">Next: 4 · Solve from the choices →</a></div></div>`;
    wireChecks(main);
    const box = main.querySelector('#fc');
    function build() { const D = done(); deck = P.FORMULAS.filter((f) => !filter || (filter === 'todo' ? !D.has('mem:' + f.id) : f.ch === filter)); i = Math.min(i, Math.max(0, deck.length - 1)); }
    function draw() {
      const D = done();
      main.querySelector('#fc-count').textContent = `${P.FORMULAS.filter((f) => D.has('mem:' + f.id)).length}/${P.FORMULAS.length} ✓`;
      if (!deck.length) { box.innerHTML = '<p class="muted">Nothing left in this set. Pick another filter.</p>'; return; }
      const f = deck[i];
      box.innerHTML = `<div class="mc-card${flipped ? ' flipped' : ''}" id="mc" data-ch="${f.ch}"><p class="eyebrow">${ctx.esc(chName(f.ch))} · card ${i + 1} of ${deck.length}${D.has('mem:' + f.id) ? ' · ✓ known' : ''}</p>
        <div class="mc-front"><p class="mc-q"><span>They ask for</span> ${f.find}</p><p class="mc-q"><span>They give you</span> ${f.given}</p><p class="mc-prompt">Which formula do you use? Say it, then flip.</p></div>
        ${flipped ? `<div class="mc-back"><p class="mc-f">${f.f}</p>${whereLine(f)}<p class="mc-ex">e.g. ${f.ex}</p></div>` : ''}</div>
        <div class="btn-row"><button class="btn${flipped ? '' : ' primary'}" id="mc-flip">${flipped ? 'Hide answer' : 'Flip: show the formula'}</button>${flipped ? '<button class="btn" id="mc-no">Still learning</button><button class="btn primary" id="mc-yes">✓ Got it</button>' : ''}<button class="btn ghost" id="mc-prev">← Prev</button><button class="btn ghost" id="mc-next">Next →</button></div>`;
      box.querySelector('#mc-flip').onclick = () => { flipped = !flipped; draw(); };
      box.querySelector('#mc-prev').onclick = () => { i = (i - 1 + deck.length) % deck.length; flipped = false; draw(); };
      box.querySelector('#mc-next').onclick = () => { i = (i + 1) % deck.length; flipped = false; draw(); };
      const y = box.querySelector('#mc-yes'), no = box.querySelector('#mc-no');
      if (y) y.onclick = () => { setDone('mem:' + f.id, true); ctx.renderNav(); flipped = false; if (filter === 'todo') build(); else i = (i + 1) % deck.length; draw(); };
      if (no) no.onclick = () => { setDone('mem:' + f.id, false); ctx.renderNav(); flipped = false; i = (i + 1) % deck.length; draw(); };
    }
    main.querySelectorAll('#fc-filter button').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; i = 0; flipped = false; main.querySelectorAll('#fc-filter button').forEach((x) => x.classList.toggle('on', x === b)); build(); draw(); }));
    build(); draw();
  }

  /* ---------- 4. Solve from the choices ---------- */
  function renderSolve(main) {
    const P = window.FINALPREP, D = done();
    main.innerHTML = `<div class="page fp-page"><header class="ch-head"><p class="eyebrow">Step 4 of 5</p><h1>Solve from the choices</h1>
      <p class="lede">It's all multiple choice, so you can always <b>test the four answers</b> instead of solving from scratch. For each question type: the test, then a real question. Pick an answer and you'll see the test run on every choice.</p></header>
      ${P.SOLVE.map((x, k) => `<section class="fp-card svc${D.has('sv:' + x.id) ? ' is-done' : ''}" data-card data-sv="${k}" data-ch="${x.ch}">
        <header class="fp-card-head"><div><p class="eyebrow">${ctx.esc(chName(x.ch))}</p><h2>${x.type}</h2></div>${ck('sv:' + x.id)}</header>
        <div class="sv-test"><span class="fp-sub">How to test the choices</span><ol>${x.test.map((t) => `<li>${t}</li>`).join('')}</ol></div>
        <p class="sv-q">${x.q}</p>
        <div class="sv-opts">${x.opts.map(([t], j) => `<button class="sv-opt" data-j="${j}"><span class="k">${'ABCD'[j]}</span><span class="sv-t">${t}</span><span class="sv-work"></span></button>`).join('')}</div>
        <p class="sv-msg" aria-live="polite"></p></section>`).join('')}
      <div class="fp-next"><a class="btn primary big" href="#mathfinal">Next: 5 · Practice final →</a></div></div>`;
    wireChecks(main);
    main.querySelectorAll('[data-sv]').forEach((card) => {
      const x = P.SOLVE[+card.dataset.sv];
      card.querySelectorAll('.sv-opt').forEach((b) => b.addEventListener('click', () => {
        if (card.classList.contains('answered')) return;
        card.classList.add('answered');
        const j = +b.dataset.j, ok = !!x.opts[j][2];
        card.querySelectorAll('.sv-opt').forEach((o, k) => { const [, work, right] = x.opts[k]; o.classList.add(right ? 'right' : k === j ? 'wrong' : 'other'); o.querySelector('.sv-work').innerHTML = work ? `${right ? '✓ ' : ''}${work}` : (right ? '✓' : ''); o.disabled = true; });
        card.querySelector('.sv-msg').innerHTML = ok ? '<b>Correct.</b> That\'s the test working: the right answer is the one that passes.' : '<b>Not that one.</b> Read the test result next to each choice to see why the right one wins.';
        if (ok && !done().has('sv:' + x.id)) { setDone('sv:' + x.id, true); const c = card.querySelector('[data-ck]'); c.classList.add('on'); c.setAttribute('aria-pressed', 'true'); c.querySelector('.ck-box').textContent = '✓'; card.classList.add('is-done'); ctx.renderNav(); }
      }));
    });
  }

  function stepsForNav() { return stepStats().map((s) => ({ ...s, done: stepDone(s) })); }
  return { init(c) { ctx = c; }, renderPlan, renderSummary, renderSheet, renderMemorize, renderSolve, stepsForNav };
})();
