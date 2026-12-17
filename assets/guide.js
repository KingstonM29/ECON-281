/* Final exam study guide (#guide) and the 30-question math practice final (#mathfinal).
   Guide content: data/guide.js. Final questions: built fresh each time from the walkthrough problems
   (data/walk.js) and their exam questions (data/walk-plus.js), weighted by the guide's chapter weights. */
window.GuideView = (function () {
  const stars = (n) => '★★★'.slice(0, n) + '<span class="dim">' + '★★★'.slice(n) + '</span>';
  const walkIdx = (title) => (window.WALKS || []).findIndex((w) => w.title === title);

  function rebuildHTML() {
    const R = window.REBUILD;
    if (!R) return '';
    return `<section class="g-rebuild" id="g-rebuild"><p class="eyebrow">Can't remember a formula?</p><h2>Rebuild it from 5 ideas</h2>
      <p class="muted">Almost every formula in the course comes from these five. If you forget one, rebuild it from the idea, and check your answer with the units and the sanity checks below.</p>
      <ol class="rb-ideas">${R.ideas.map((x) => `<li><h3>${x.t}</h3><p>${x.d}</p><p class="rb-ex">${x.ex}</p></li>`).join('')}</ol>
      <h3 class="rb-h">Rebuild the ones people forget</h3>
      <div class="rb-derive">${R.derive.map((x) => `<details><summary>${x.t}</summary><ol>${x.how.map((h) => `<li>${h}</li>`).join('')}</ol></details>`).join('')}</div>
      <div class="rb-cols"><div><h3 class="rb-h">Memory hooks</h3><dl class="rb-hooks">${R.hooks.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
        <div><h3 class="rb-h">Sanity-check your answer</h3><ul class="rb-list">${R.checks.map((c) => `<li>${c}</li>`).join('')}</ul>
        <h3 class="rb-h">Stuck on a multiple-choice question?</h3><ul class="rb-list">${R.mc.map((c) => `<li>${c}</li>`).join('')}</ul></div></div></section>
    ${R.brute ? `<section class="g-rebuild g-brute" id="g-brute"><p class="eyebrow">Know zero formulas?</p><h2>Brute-force it: try the answers</h2>
      <p class="muted">On a multiple-choice exam you can solve almost any math question with no formulas at all: try each answer choice and see which one works. It's slower (about 2–3 minutes a question), but it gets the right answer. You only need to know what these words <b>mean</b>:</p>
      <div class="bf-must">${R.mustKnow.map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('')}</div>
      <div class="bf-list">${R.brute.map((x) => `<article><h3>${x.t}</h3><p><b>How:</b> ${x.how}</p><p class="rb-ex">${x.ex}</p></article>`).join('')}</div>
      <p class="g-note">Best plan: learn the 3 shortcuts that save the most time (MR = a − 2bQ, P = ½(a + MC), Cournot q = (a − MC)/3b) and brute-force anything else you forget.</p></section>` : ''}`;
  }
  function renderGuide(main, ctx) {
    const { chapters, store, esc } = ctx;
    const G = window.GUIDE;
    const done = new Set(store.get('guide:done', []));
    const chOf = (id) => chapters.find((c) => c.id === id);
    const totalTypes = G.order.reduce((s, o) => s + o.types.length, 0);
    const learnMins = G.order.reduce((s, o) => s + o.mins, 0);
    const best = store.get('mathfinal', null);

    main.innerHTML = `<div class="page guide-page"><header class="ch-head"><p class="eyebrow">Final exam · 40% · 120 min · whole term</p><h1>Final study guide</h1>
      <p class="lede">Everything from the term that's likely on the final, in the <b>fastest order to learn it</b>. Every question type has what it looks like, the recipe, a worked mini example and the trap. Each one has a button that opens it in the walkthrough. Then take the math practice final.</p>
      <div class="btn-row"><a class="btn primary big" href="#guide-start" data-jump="g-${G.order[0].ch}">Start learning ↓</a><a class="btn big" href="#mathfinal">✎ Math practice final (30 Q)${best != null ? ` · best ${best}/30` : ''}</a><a class="btn big" href="#guide" data-jump="g-rebuild">Forgot a formula? ↓</a><a class="btn big" href="#guide" data-jump="g-brute">Know zero formulas? ↓</a></div></header>

      <section class="g-plan"><h2>The fast plan</h2>
        <ol class="g-steps">
          <li><b>Learn (about ${Math.round(learnMins / 5) * 5} min).</b> Go down this page in order. For each question type: read the recipe and the example, then press <b>Learn it</b> and do one walkthrough. Tick <b>Got it</b> when you can do it.</li>
          <li><b>Practice final (120 min).</b> 30 multiple-choice math questions, new numbers every time, weighted like the exam.</li>
          <li><b>Fix the misses.</b> Every missed question has a button that teaches it with the same numbers. Then take a new final.</li>
        </ol>
        <div class="g-weights" role="img" aria-label="Estimated weight of each chapter">${G.order.map((o) => `<i style="flex:${o.pct};--chc:var(--${o.ch})" title="Ch ${chOf(o.ch)?.number} ${o.pct}%"></i>`).join('')}</div>
        <div class="g-wlegend">${G.order.map((o, k) => `<span style="--chc:var(--${o.ch})"><i class="chdot"></i><b>${k + 1}.</b> Ch ${chOf(o.ch)?.number} ${esc(chOf(o.ch)?.title || '')} <em>≈${o.pct}%</em></span>`).join('')}</div>
        <p class="g-note">${G.note}</p>
        <p class="g-progress">Question types you've ticked: <b id="g-count">${done.size}/${totalTypes}</b></p></section>

      ${rebuildHTML()}
      ${G.order.map((o, k) => { const c = chOf(o.ch); return `<section class="g-ch" id="g-${o.ch}" style="--chc:var(--${o.ch})" data-ch="${o.ch}">
        <header class="g-ch-head"><span class="g-n">${c?.number}</span><div><p class="eyebrow">Step ${k + 1} of ${G.order.length} · ≈${o.pct}% of the final · about ${o.mins} min</p><h2>${esc(c?.title || '')}</h2><p class="muted">${o.why}</p></div>
          <div class="g-links"><a class="btn ghost" href="#${o.ch}">Full lesson</a><a class="btn ghost" href="#formulas-${o.ch}">Formulas</a></div></header>
        <div class="g-types">${o.types.map((t, j) => { const id = `${o.ch}:${j}`, wi = walkIdx(t.walk); return `<article class="g-type${done.has(id) ? ' got' : ''}" data-id="${id}">
          <div class="g-type-head"><span class="g-stars" title="How likely it is to be on the final">${stars(t.stars)}</span><h3>${t.name}</h3></div>
          <p class="g-looks"><b>Looks like:</b> ${t.looks}</p>
          <div class="g-recipe"><span class="wk-lbl">Recipe</span><ol>${t.recipe.map((r) => `<li>${r}</li>`).join('')}</ol></div>
          <div class="g-ex"><span class="wk-lbl">Mini example</span><p>${t.ex}</p></div>
          <p class="g-trap"><b>Trap:</b> ${t.trap}</p>
          <div class="btn-row">${wi >= 0 ? `<a class="btn primary" href="#walk-${o.ch}/${wi}/teach">Learn it step by step</a><a class="btn" href="#walk-${o.ch}/${wi}/exam">Test it (exam style)</a>` : ''}<label class="check g-got"><input type="checkbox" data-got="${id}" ${done.has(id) ? 'checked' : ''}> Got it</label></div></article>`; }).join('')}</div></section>`; }).join('')}

      <section class="g-final"><h2>Ready? Take the math practice final.</h2><p class="muted">30 questions in the same proportions as above, new numbers every time. Aim for 24/30 (80%) before the real thing.</p>
        <a class="btn primary big" href="#mathfinal">✎ Start the math practice final</a></section>
    </div>`;
    main.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); main.querySelector('#' + b.dataset.jump).scrollIntoView(); }));
    main.querySelectorAll('[data-got]').forEach((cb) => cb.addEventListener('change', () => {
      if (cb.checked) done.add(cb.dataset.got); else done.delete(cb.dataset.got);
      store.set('guide:done', [...done]);
      cb.closest('.g-type').classList.toggle('got', cb.checked);
      main.querySelector('#g-count').textContent = `${done.size}/${totalTypes}`;
    }));
  }

  /* ---------- Math practice final ---------- */
  function buildFinal(N) {
    const G = window.GUIDE, W = window.WALKS || [], PLUS = window.WALK_PLUS || {};
    const total = G.order.reduce((s, o) => s + o.pct, 0);
    let counts = G.order.map((o) => ({ ch: o.ch, exact: (N * o.pct) / total }));
    counts.forEach((c) => { c.n = Math.floor(c.exact); });
    let left = N - counts.reduce((s, c) => s + c.n, 0);
    [...counts].sort((a, b) => (b.exact - b.n) - (a.exact - a.n)).slice(0, left).forEach((c) => { c.n++; });
    const chOrder = ['ch3', 'ch4', 'ch6', 'ch7', 'ch8', 'ch10', 'ch12'];
    counts.sort((a, b) => chOrder.indexOf(a.ch) - chOrder.indexOf(b.ch));
    const qs = [];
    for (const { ch, n } of counts) {
      const pool = W.map((w, i) => ({ w, i })).filter(({ w }) => w.ch === ch && PLUS[w.title]);
      let bag = [];
      for (let k = 0; k < n; k++) {
        if (!bag.length) bag = [...pool].sort(() => Math.random() - 0.5);
        const { w, i } = bag.pop();
        const p = w.make();
        const ex = PLUS[w.title].exam(p.v);
        const e = ex[Math.floor(Math.random() * ex.length)];
        qs.push({ ch, i, w, p, e, opts: window.WalkView.examOpts(e) });
      }
    }
    return qs;
  }

  function renderFinal(main, ctx) {
    const { chapters, store, esc } = ctx;
    const chOf = (id) => chapters.find((c) => c.id === id);
    const N = 30, MIN = 120;
    const best = store.get('mathfinal', null);
    main.innerHTML = `<div class="page guide-page"><header class="ch-head"><p class="eyebrow">Final exam practice · math only</p><h1>Math practice final</h1>
      <p class="lede">${N} multiple-choice questions, weighted like the <a href="#guide">study guide</a>, with <b>new numbers every time</b>. Wrong answers are the numbers common mistakes give, so if you fall for one you'll see exactly which mistake it was. Every missed question has a button that teaches it with the same numbers.</p>
      <p class="muted">Best on this device: ${best == null ? '–' : best + '/' + N}. Bring a calculator; no notes.</p></header>
      <div id="mf"></div></div>`;
    const box = main.querySelector('#mf');
    let timerId;
    function intro() {
      clearInterval(timerId);
      box.innerHTML = `<div class="btn-row"><button class="btn primary big" id="mf-timed">Start with ${MIN}-min timer</button><button class="btn big" id="mf-free">Start untimed</button></div>`;
      box.querySelector('#mf-timed').onclick = () => start(true);
      box.querySelector('#mf-free').onclick = () => start(false);
    }
    function start(timed) {
      const qs = buildFinal(N);
      const answers = {};
      box.innerHTML = `<div class="test-bar"><span id="mf-prog">0/${N} answered</span>${timed ? '<span class="timer" id="mf-timer"></span>' : ''}</div>
        <ol class="test-list mf-list">${qs.map((q, k) => `<li class="tq mf-q" id="mf-${k}" style="--chc:var(--${q.ch})" data-ch="${q.ch}"><div class="tq-h"><span class="tq-n">${k + 1}</span><span class="vpill">Ch ${chOf(q.ch)?.number}</span><span class="muted small">${esc(q.w.title)}</span></div>
          <div class="mf-setup">${q.p.setup}</div><p class="tq-q">${q.e.q}</p>
          <div class="opts">${q.opts.map((o, j) => `<label class="opt"><input type="radio" name="mf${k}" value="${j}"><span class="k">${'ABCD'[j]}</span><span>${o.t}</span></label>`).join('')}</div><div class="tq-why"></div></li>`).join('')}</ol>
        <div class="btn-row"><button class="btn primary" id="mf-submit">Submit and see my score</button><button class="btn" id="mf-quit">Start over</button></div>`;
      box.querySelectorAll('input[type=radio]').forEach((r) => r.addEventListener('change', () => { answers[r.name.slice(2)] = +r.value; box.querySelector('#mf-prog').textContent = `${Object.keys(answers).length}/${N} answered`; }));
      box.querySelector('#mf-submit').onclick = () => finish(qs, answers);
      box.querySelector('#mf-quit').onclick = intro;
      if (timed) {
        const endAt = Date.now() + MIN * 60000;
        const tick = () => { const el = box.querySelector('#mf-timer'); if (!el) { clearInterval(timerId); return; } const l = Math.max(0, endAt - Date.now()); el.textContent = `${Math.floor(l / 60000)}:${String(Math.floor((l % 60000) / 1000)).padStart(2, '0')} left`; el.classList.toggle('low', l < 10 * 60000); if (!l) finish(qs, answers); };
        tick(); timerId = setInterval(tick, 1000);
      }
    }
    function finish(qs, answers) {
      clearInterval(timerId);
      let score = 0; const byCh = {};
      qs.forEach((q, k) => {
        const li = box.querySelector('#mf-' + k), pick = answers[k], ok = pick != null && q.opts[pick].ok;
        if (ok) score++;
        byCh[q.ch] = byCh[q.ch] || [0, 0]; byCh[q.ch][1]++; if (ok) byCh[q.ch][0]++;
        li.classList.add(ok ? 'ok' : 'bad');
        li.querySelectorAll('.opt').forEach((o, j) => { o.querySelector('input').disabled = true; if (q.opts[j].ok) o.classList.add('right'); else if (j === pick) o.classList.add('wrong'); });
        li.querySelector('.tq-why').innerHTML = `<div class="explain"><b>${ok ? 'Correct.' : pick == null ? 'Not answered.' : 'Not quite. ' + (q.opts[pick].why || '')}</b> ${q.e.why || ''}
          ${ok ? '' : `<div class="btn-row" style="margin-top:8px"><button class="btn primary" data-learn="${k}">Learn this one step by step (same numbers)</button></div>`}</div>`;
      });
      box.querySelectorAll('[data-learn]').forEach((b) => b.addEventListener('click', () => {
        const q = qs[+b.dataset.learn];
        window.__walkCarry = { i: q.i, p: q.p };
        location.hash = `#walk-${q.ch}/${q.i}/teach`;
      }));
      const b0 = store.get('mathfinal', null); if (b0 == null || score > b0) store.set('mathfinal', score);
      const pct = Math.round((score / N) * 100);
      const weak = Object.entries(byCh).filter(([, [r, t]]) => r / t < 0.7).map(([c]) => c);
      const res = document.createElement('div');
      res.className = 'test-result';
      res.innerHTML = `<div class="score-big">${score}/${N}</div><div><b>${pct}%</b>
        <div class="mf-bych">${Object.entries(byCh).map(([c, [r, t]]) => `<span style="--chc:var(--${c})" class="${r / t < 0.7 ? 'weak' : ''}"><i class="chdot"></i>Ch ${chOf(c)?.number}: ${r}/${t}</span>`).join('')}</div>
        <p class="muted">${weak.length ? `Focus next on: ${weak.map((c) => `<a href="#guide" data-g="${c}">Ch ${chOf(c)?.number}</a>`).join(', ')}. Use the "Learn this one" buttons below, then take a new final.` : 'Every chapter at 70% or better. Take another with new numbers to make sure.'}</p>
        <div class="btn-row"><button class="btn primary" id="mf-again">New final (new numbers)</button><a class="btn" href="#guide">Back to the study guide</a></div></div>`;
      box.prepend(res);
      box.querySelector('#mf-submit')?.remove();
      res.querySelector('#mf-again').onclick = intro;
      res.scrollIntoView();
    }
    intro();
  }
  return { renderGuide, renderFinal };
})();
