/* App shell: registries for chapters and interactive widgets, hash router, and the views:
   Dashboard, Calendar, Course & grades, and per chapter Lessons / Practice / Quiz / Flashcards / Formula sheet.
   All personal data lives in this browser's localStorage under "econ281:" keys. Nothing is sent anywhere. */
window.Study = (function () {
  const chapters = [];
  const preps = [];
  const widgets = {};
  const course = { code: 'ECON 281', title: '', term: '', assessments: [], schedule: [], chapterPlan: [], gradeScale: [], policies: [] };

  /* ---------- Local storage (per browser, per person) ---------- */
  const PREFIX = 'econ281:';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(PREFIX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
    clearAll() {
      try { Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
    },
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TABS = [['', 'Lessons'], ['practice', 'Practice'], ['quiz', 'Quiz'], ['cards', 'Flashcards'], ['sheet', 'Formulas & examples']];

  function registerChapter(c) { chapters.push(c); chapters.sort((a, b) => a.number - b.number); }
  function registerWidget(name, fn) { widgets[name] = fn; }
  function registerPrep(p) { preps.push(p); }
  function setCourse(c) { Object.assign(course, c); }

  function mountWidgets(root) {
    root.querySelectorAll('[data-widget]').forEach((el) => {
      const fn = widgets[el.dataset.widget];
      if (!fn) { el.innerHTML = `<p class="muted">Interactive "${esc(el.dataset.widget)}" is not available.</p>`; return; }
      try { fn(el, Object.assign({}, el.dataset)); }
      catch (e) { console.error(e); el.innerHTML = '<p class="muted">This interactive figure failed to load. Reload the page to try again.</p>'; }
    });
  }

  /* ---------- Dates ---------- */
  const D = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  const daysFrom = (s) => Math.round((D(s) - today()) / 86400000);
  const fmtDay = (s, o = { weekday: 'short', month: 'short', day: 'numeric' }) => D(s).toLocaleDateString(undefined, o);
  const plan = (id) => course.chapterPlan.find((c) => c.id === id);
  const chName = (id) => { const p = plan(id); return p ? `Ch ${p.number} · ${p.title}` : id; };
  const hasNotes = (id) => chapters.some((c) => c.id === id);
  const inDays = (n) => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n > 1 ? `In ${n} days` : n === -1 ? 'Yesterday' : `${-n} days ago`);

  // Every dated item in the course plus this person's own entries.
  function events() {
    const out = [];
    for (const s of course.schedule) {
      if (s.type === 'lecture') {
        const p = plan(s.ch), q = s.also ? plan(s.also) : null;
        out.push({ date: s.date, type: 'lecture', ch: s.ch, short: `Ch ${p.number}${q ? '→' + q.number : ''}`,
          title: `Lecture: ${chName(s.ch)}${q ? ', then ' + chName(s.also) : ''}`, sub: `${course.lectures.time} · Room ${course.lectures.room}${s.note ? ' · ' + s.note : ''}` });
      } else {
        out.push({ date: s.date, end: s.end, type: 'off', short: 'No class', title: s.title, sub: '' });
      }
    }
    const fin = store.get('finalDate', null);
    for (const a of course.assessments) {
      const date = a.id === 'final' ? fin && fin.date : a.date;
      if (!date) continue;
      const time = a.id === 'final' ? (fin.time || '') : a.time;
      out.push({ date, type: a.id === 'final' ? 'final' : a.id.startsWith('q') ? 'quiz' : 'midterm', id: a.id, short: a.short,
        title: a.name, sub: [time, a.duration, a.weight + '%', a.covers ? 'covers ' + a.covers.map((c) => 'Ch ' + plan(c).number).join(', ') : 'cumulative'].filter(Boolean).join(' · '), covers: a.covers, weight: a.weight });
    }
    for (const m of store.get('myEvents', [])) out.push({ date: m.date, type: 'mine', short: m.title, title: m.title, sub: [m.time, 'Your event'].filter(Boolean).join(' · '), mineId: m.id });
    return out.sort((a, b) => (a.date === b.date ? typeOrder(a) - typeOrder(b) : a.date < b.date ? -1 : 1));
  }
  const typeOrder = (e) => ['final', 'midterm', 'quiz', 'off', 'lecture', 'mine'].indexOf(e.type);
  const onDay = (e, s) => (e.end ? s >= e.date && s <= e.end : e.date === s);
  const TYPE_LABEL = { lecture: 'Lecture', quiz: 'Quiz', midterm: 'Midterm', final: 'Final exam', off: 'No class', mine: 'My event' };

  /* ---------- Routing ---------- */
  function parse() {
    const h = decodeURIComponent((location.hash || '').slice(1));
    if (h === 'calendar' || h === 'course') return { view: h };
    if (h === 'guide' || h === 'mathfinal') return { view: h };
    const wm = /^walk(?:-(ch\d+))?(?:\/(\d+))?(?:\/(teach|test|exam))?$/.exec(h);
    if (wm) return { view: 'walk', ch: wm[1] || '', idx: wm[2] != null ? +wm[2] : null, mode: wm[3] || null };
    const sm = /^(formulas|variables)(?:-(ch\d+))?$/.exec(h);
    if (sm) return { view: sm[1], ch: sm[2] || '' };
    const pm = /^prep-(\w+)$/.exec(h);
    if (pm && preps.find((x) => x.id === pm[1])) return { view: 'prep', id: pm[1] };
    const m = /^(ch\d+)(?:-(practice|quiz|cards|sheet))?$/.exec(h);
    if (m && chapters.find((c) => c.id === m[1])) return { view: 'chapter', ch: m[1], tab: m[2] || '' };
    return { view: 'home' };
  }
  function render() {
    const r = parse();
    renderNav(r);
    const main = document.getElementById('main');
    main.innerHTML = '';
    document.body.dataset.ch = r.view === 'chapter' ? r.ch : '';
    ({ home: renderHome, calendar: renderCalendar, course: renderCourse })[r.view]?.(main);
    if (r.view === 'formulas') renderFormulas(main, r.ch);
    if (r.view === 'variables') renderVariables(main, r.ch);
    if (r.view === 'walk' && window.WalkView) window.WalkView.render(main, r.ch, r.idx, { chapters, store, esc }, r.mode);
    if (r.view === 'guide' && window.GuideView) window.GuideView.renderGuide(main, { chapters, store, esc });
    if (r.view === 'mathfinal' && window.GuideView) window.GuideView.renderFinal(main, { chapters, store, esc });
    if (r.view === 'chapter') { store.set('lastCh', r.ch); renderChapter(main, chapters.find((c) => c.id === r.ch), r.tab); }
    if (r.view === 'prep') renderPrep(main, preps.find((x) => x.id === r.id));
    document.body.classList.remove('nav-open');
    window.scrollTo(0, 0);
  }

  function renderNav(r) {
    const nav = document.getElementById('nav');
    const cur = (on) => (on ? ' aria-current="page"' : '');
    const prepLinks = preps.map((x) => { const a = course.assessments.find((y) => y.id === x.assessment); const ad = a && a.id === 'final' ? (store.get('finalDate', null) || {}).date : a && a.date; const n = ad ? daysFrom(ad) : null; if (n != null && n < 0 && !(r.view === 'prep' && r.id === x.id)) return ''; return `<a class="nav-link prep-link" href="#prep-${x.id}"${cur(r.view === 'prep' && r.id === x.id)}><span class="ico">✎</span>${esc(x.title)}${n != null && n >= 0 ? `<span class="nav-badge">${n === 0 ? 'Today' : n + 'd'}</span>` : ''}</a>`; }).join('');
    let html = `<div class="nav-group">
      <a class="nav-link nav-hot" href="#guide"${cur(r.view === 'guide')}><span class="ico">★</span>Final study guide</a>
      <a class="nav-link nav-hot" href="#mathfinal"${cur(r.view === 'mathfinal')}><span class="ico">✎</span>Math practice final</a>
      <a class="nav-link" href="#home"${cur(r.view === 'home')}><span class="ico">◧</span>Start here</a>
      <a class="nav-link" href="#walk"${cur(r.view === 'walk')}><span class="ico">✚</span>Math walkthroughs</a>
      <a class="nav-link" href="#formulas"${cur(r.view === 'formulas')}><span class="ico">ƒ</span>Formula sheet</a>
      <a class="nav-link" href="#variables"${cur(r.view === 'variables')}><span class="ico">x</span>Every variable</a>${prepLinks}</div>`;
    html += `<div class="nav-group"><div class="nav-group-title">Chapters, in order</div>`;
    for (const p of course.chapterPlan) {
      const c = chapters.find((x) => x.id === p.id);
      if (!c) { html += `<span class="nav-link soon"><span class="num">Ch ${p.number}</span>${esc(p.title)}</span>`; continue; }
      html += `<a class="nav-link ch-link" style="--chc:var(--${c.id})" href="#${c.id}"${cur(r.view === 'chapter' && r.ch === c.id && !r.tab)}><span class="num"><i class="chdot"></i>${c.number}</span>${esc(c.title)}</a>`;
      if (r.view === 'chapter' && r.ch === c.id) {
        html += `<div class="nav-sub" style="--chc:var(--${c.id})">` + TABS.slice(1).map(([t, name]) => `<a class="nav-link" href="#${c.id}-${t}"${cur(r.tab === t)}>${name}</a>`).join('') + '</div>';
      }
    }
    html += `</div><div class="nav-group"><div class="nav-group-title">Course</div>
      <a class="nav-link" href="#calendar"${cur(r.view === 'calendar')}><span class="ico">▦</span>Calendar</a>
      <a class="nav-link" href="#course"${cur(r.view === 'course')}><span class="ico">≡</span>Course &amp; grades</a>`;
    nav.innerHTML = html + '</div>';
  }

  /* ---------- Progress helpers ---------- */
  function progress(c) {
    const best = store.get('quiz:' + c.id, null);
    const known = store.get('cards:' + c.id, []).length;
    const done = store.get('done:' + c.id, []).length;
    const parts = [best == null ? 0 : best / c.quiz.length, known / c.cards.length, done / c.practice.length];
    return { best, known, done, pct: Math.round((parts.reduce((a, b) => a + b, 0) / 3) * 100) };
  }

  /* ---------- Grades (local only) ---------- */
  function gradeSummary() {
    const g = store.get('grades', {});
    let earned = 0, weightDone = 0;
    for (const a of course.assessments) {
      if (a.id === 'ica') {
        const s = (g.ica || []).filter((v) => v !== '' && v != null && isFinite(v)).map(Number).sort((x, y) => y - x).slice(0, a.best);
        const each = a.weight / a.best;
        s.forEach((v) => { earned += (v / 100) * each; weightDone += each; });
      } else if (g[a.id] !== '' && g[a.id] != null && isFinite(g[a.id])) {
        earned += (Number(g[a.id]) / 100) * a.weight; weightDone += a.weight;
      }
    }
    const avg = weightDone ? (earned / weightDone) * 100 : null;
    return { earned, weightDone, avg, letter: avg == null ? null : letterFor(avg) };
  }
  const letterFor = (pct) => (course.gradeScale.find((r) => Math.round(pct) >= r[1]) || course.gradeScale[course.gradeScale.length - 1])[0];

  /* ---------- Dashboard: "Start here" for first-time learners ---------- */
  const PARTS = [
    { name: 'People', q: 'What do people buy?', ids: ['ch3', 'ch4'] },
    { name: 'Firms', q: 'How do firms make things, and what does it cost?', ids: ['ch6', 'ch7'] },
    { name: 'Markets', q: 'How many sellers are there, and what price do they set?', ids: ['ch8', 'ch10', 'ch12'] },
  ];
  function finalInfo() {
    const fin = store.get('finalDate', null);
    const n = fin && fin.date ? daysFrom(fin.date) : null;
    return { fin, n };
  }
  function renderHome(main) {
    const { fin, n } = finalInfo();
    const B = window.BASICS || {};
    const last = store.get('lastCh', null);
    const lastC = last && chapters.find((c) => c.id === last);
    const first = chapters[0];
    const finalPrep = preps.find((x) => x.assessment === 'final');
    const gs = gradeSummary();

    const finalTxt = fin && n != null && n >= 0 ? (n === 0 ? '<b>Today</b>' : n === 1 ? '<b>Tomorrow</b>' : `<b>${n} days</b> away`) + ` · ${fmtDay(fin.date, { weekday: 'short', month: 'short', day: 'numeric' })}${fin.time ? ', ' + esc(fin.time) : ''}`
      : fin && n != null ? 'Done' : '<a href="#course">Add your exam date</a> to count down';

    const map = PARTS.map((part, i) => `<div class="map-part"><p class="map-step">Part ${i + 1} · ${part.name}</p><h3>${part.q}</h3>
      <div class="map-chs">${part.ids.map((id) => { const c = chapters.find((x) => x.id === id); if (!c) return ''; return `<a class="map-ch" style="--chc:var(--${id})" href="#${id}"><span class="map-n">${c.number}</span><span><b>${esc(c.title)}</b><small>${B[id] ? B[id].question : ''}</small></span></a>`; }).join('')}</div></div>`).join('<div class="map-arrow" aria-hidden="true">→</div>');

    const path = chapters.map((c, i) => {
      const pr = progress(c), b = B[c.id] || {};
      const seen = store.get('seen:' + c.id, false);
      return `<li class="path-item" style="--chc:var(--${c.id})"><div class="path-num">${c.number}</div><div class="path-body">
        <p class="eyebrow">Step ${i + 1} of ${chapters.length}${plan(c.id) ? ' · ' + esc(plan(c.id).part) : ''}</p><h3>${esc(c.title)}</h3>
        ${b.question ? `<p class="path-q">${b.question}</p>` : ''}
        <div class="path-steps"><span class="${seen ? 'ok' : ''}">${seen ? '✓' : '1'} Read the lesson</span><span class="${pr.done ? 'ok' : ''}">${pr.done ? '✓' : '2'} Practice ${pr.done}/${c.practice.length}</span><span class="${pr.best != null ? 'ok' : ''}">${pr.best != null ? '✓' : '3'} Quiz ${pr.best == null ? '' : pr.best + '/' + c.quiz.length}</span><span class="${pr.known ? 'ok' : ''}">${pr.known ? '✓' : '4'} Flashcards ${pr.known}/${c.cards.length}</span></div>
        <div class="meter" role="img" aria-label="${pr.pct}% done"><i style="width:${pr.pct}%"></i></div></div>
        <div class="path-go"><a class="btn primary" href="#${c.id}">${seen ? 'Open' : 'Start'} →</a><a class="btn ghost" href="#walk-${c.id}">Math steps</a><a class="btn ghost" href="#formulas-${c.id}">Formulas</a></div></li>`;
    }).join('');

    main.innerHTML = `<div class="page home2">
      <header class="home-hero">
        <p class="eyebrow">${esc(course.code)} · ${esc(course.title)} · ${esc(course.term)}</p>
        <h1>Learn it <span class="grad">from zero.</span></h1>
        <p class="lede">The whole course is one story told in three parts: how <b>people</b> choose, how <b>firms</b> produce, and how <b>markets</b> set prices. Every chapter starts with a plain-English <b>Start here</b> before any math. Go in order and you'll have the full picture.</p>
        <a class="final-cta" href="#guide"><span class="fc-tag">Final exam</span><b>Final study guide: the whole term, fastest order, every question type</b><span>Then a 30-question math practice final with new numbers every time →</span></a>
        <div class="btn-row">${lastC ? `<a class="btn primary big" href="#${lastC.id}">Continue: Ch ${lastC.number} ${esc(lastC.title)} →</a>` : first ? `<a class="btn primary big" href="#${first.id}">Start with Chapter ${first.number} →</a>` : ''}
          <a class="btn big" href="#walk">✚ Math walkthroughs</a><a class="btn big" href="#formulas">ƒ Formula sheet</a><a class="btn big" href="#variables">x Every variable</a></div>
        <div class="final-strip"><span class="final-tag">Final exam</span><span>40% · 120 min · covers everything</span><span>${finalTxt}</span>${finalPrep ? `<a href="#prep-${finalPrep.id}">Practice final (${finalPrep.questions.length} Q) →</a>` : ''}</div>
      </header>

      <section class="home-sec"><div class="sec-head"><h2>The whole course in one picture</h2><p class="muted">Each colour is one chapter. The colour follows you onto that chapter's pages.</p></div>
        <div class="course-map">${map}</div></section>

      <section class="home-sec"><div class="sec-head"><h2>Your learning path</h2><p class="muted">Each chapter uses ideas from the one before it, so go top to bottom. Your ticks are saved on this device only.</p></div>
        <ol class="path">${path}</ol></section>

      <section class="home-sec"><div class="sec-head"><h2>Study tools</h2></div>
        <div class="tool-grid">
          <a class="tool tool-wide" href="#walk"><span class="tool-ico">✚</span><b>Math walkthroughs (${(window.WALKS || []).length} problem types)</b><span>Exam-style math, one small step at a time. Type each answer, get a hint if you're stuck, and get new numbers every time. Best way to practise for a math-heavy final.</span></a>
          <a class="tool" href="#formulas"><span class="tool-ico">ƒ</span><b>Formula sheet</b><span>Every formula in the course on one page, grouped by chapter, with what it means and when to use it.</span></a>
          <a class="tool" href="#variables"><span class="tool-ico">x</span><b>Every variable</b><span>What every letter means: P, Q, q, MC, ATC, MRS, MPL, E, π… Search it or filter by chapter.</span></a>
          ${finalPrep ? `<a class="tool" href="#prep-${finalPrep.id}"><span class="tool-ico">✎</span><b>Final exam prep</b><span>One-page review of every chapter and a ${finalPrep.questions.length}-question timed practice final with worked answers.</span></a>` : ''}
          <a class="tool" href="#course"><span class="tool-ico">≡</span><b>Course &amp; grades</b><span>${gs.avg == null ? 'Enter your marks and see what you need on the final.' : `Running grade: <b>${gs.avg.toFixed(1)}% (${gs.letter})</b>. See what you need on the final.`}</span></a>
        </div></section>
      <p class="local-note">Everything you tick, score or enter is saved only in this browser. Other people using this site see their own.</p>
    </div>`;
  }

  /* ---------- Formula sheet: every formula in the course ---------- */
  function sheetNav(base, sel) {
    return `<nav class="chip-row sheet-nav"><a class="chip${!sel ? ' on' : ''}" href="#${base}">All chapters</a>${chapters.map((c) => `<a class="chip ch-chip${sel === c.id ? ' on' : ''}" style="--chc:var(--${c.id})" href="#${base}-${c.id}"><i class="chdot"></i>Ch ${c.number}</a>`).join('')}</nav>`;
  }
  function renderFormulas(main, sel) {
    const S = (window.MASTER_SHEET || []).filter((s) => !sel || s.ch === sel);
    main.innerHTML = `<div class="page sheet-page"><header class="ch-head"><p class="eyebrow">Study tool</p><h1>Formula sheet</h1>
      <p class="lede">Every formula in the course, in chapter order. Each row says what the formula is, what it means in plain English, and when you'd use it. Not sure what a letter means? Check <a href="#variables${sel ? '-' + sel : ''}">Every variable</a>.</p>
      <div class="btn-row"><button class="btn" id="print">Print this sheet</button></div></header>
      ${sheetNav('formulas', sel)}
      ${S.map((s) => { const c = chapters.find((x) => x.id === s.ch); if (!c) return ''; return `<section class="sheet-ch" style="--chc:var(--${s.ch})" id="sheet-${s.ch}"><header class="sheet-ch-head"><span class="sheet-n">${c.number}</span><div><h2>${esc(c.title)}</h2>${window.BASICS?.[s.ch] ? `<p class="muted">${window.BASICS[s.ch].question}</p>` : ''}</div><a class="btn ghost" href="#${s.ch}-sheet">Worked examples →</a></header>
        ${s.groups.map(([g, rows]) => `<h3 class="sheet-g">${g}</h3><div class="sheet-table" role="table"><div class="st-row st-head" role="row"><span role="columnheader">Name</span><span role="columnheader">Formula</span><span role="columnheader">In plain English</span><span role="columnheader">Use it when</span></div>
          ${rows.map(([n, f, p, w]) => `<div class="st-row" role="row"><span class="st-name" role="cell">${n}</span><span class="st-f" role="cell">${f}</span><span class="st-p" role="cell">${p}</span><span class="st-w" role="cell">${w}</span></div>`).join('')}</div>`).join('')}</section>`; }).join('')}
    </div>`;
    main.querySelector('#print').onclick = () => window.print();
  }

  /* ---------- Variables: every symbol in the course ---------- */
  function renderVariables(main, sel) {
    const all = window.VARIABLES || [];
    const groups = [...new Set(all.map((v) => v.group))];
    const chPill = (id) => { const c = chapters.find((x) => x.id === id); return c ? `<a class="vpill" style="--chc:var(--${id})" href="#${id}">Ch ${c.number}</a>` : ''; };
    main.innerHTML = `<div class="page sheet-page"><header class="ch-head"><p class="eyebrow">Study tool</p><h1>Every variable</h1>
      <p class="lede">What every letter and abbreviation in the course means, in plain words, with an example. Type to search, or pick a chapter to see only its variables.</p></header>
      <input class="vsearch" id="vsearch" type="search" placeholder="Search, e.g. MC, elasticity, labour" aria-label="Search variables">
      ${sheetNav('variables', sel)}
      <div class="same-letter"><h3>Same letter, different meaning</h3><div class="sl-grid">${(window.SAME_LETTER || []).map(([l, a, b]) => `<div><b>${l}</b><span>${a}</span><span>${b}</span></div>`).join('')}</div></div>
      <div id="vlist"></div></div>`;
    const list = main.querySelector('#vlist'), inp = main.querySelector('#vsearch');
    const strip = (s) => s.replace(/<[^>]+>/g, '').toLowerCase();
    function draw() {
      const q = inp.value.trim().toLowerCase();
      const rows = all.filter((v) => (!sel || v.chs.includes(sel)) && (!q || strip(v.sym + ' ' + v.name + ' ' + v.plain).includes(q)));
      list.innerHTML = groups.map((g) => { const rs = rows.filter((v) => v.group === g); if (!rs.length) return ''; return `<section class="vgroup"><h2>${g}</h2><div class="vtable">
        ${rs.map((v) => `<div class="vrow" style="--chc:var(--${v.chs[0]})"><div class="vsym">${v.sym}</div><div class="vbody"><b>${v.name}</b><p>${v.plain}</p>${v.ex ? `<p class="vex">e.g. ${v.ex}</p>` : ''}</div><div class="vchs">${v.chs.map(chPill).join('')}</div></div>`).join('')}</div></section>`; }).join('') || '<p class="muted">No variables match that search.</p>';
    }
    inp.addEventListener('input', draw);
    draw();
  }

  /* ---------- Calendar ---------- */
  let calMonth = null, calSel = null;
  function renderCalendar(main) {
    const all = events();
    const t = iso(today());
    if (!calMonth) {
      const first = D(course.schedule[0].date), last = D(course.schedule[course.schedule.length - 1].date);
      const now = today();
      const base = now < first ? first : now > last ? last : now;
      calMonth = new Date(base.getFullYear(), base.getMonth(), 1);
      calSel = iso(now < first || now > last ? first : now);
    }
    main.innerHTML = `<div class="page"><header class="ch-head"><p class="eyebrow">${esc(course.code)} · ${esc(course.term)}</p><h1>Calendar</h1></header>
      <div class="cal-wrap"><section class="panel cal-panel">
        <div class="cal-top"><button class="icon-btn" id="cal-prev" aria-label="Previous month">‹</button><h2 id="cal-title"></h2><button class="icon-btn" id="cal-next" aria-label="Next month">›</button><button class="btn small" id="cal-today">Today</button></div>
        <div class="cal-legend">${['lecture', 'quiz', 'midterm', 'final', 'off', 'mine'].map((k) => `<span><i class="dotk k-${k}"></i>${TYPE_LABEL[k]}</span>`).join('')}</div>
        <div class="cal-grid" id="cal-grid" role="grid"></div></section>
        <aside class="panel day-panel" id="day-panel" aria-live="polite"></aside></div>
      <section class="panel"><div class="panel-head"><h2>All course dates</h2></div><div id="agenda"></div></section></div>`;

    const grid = main.querySelector('#cal-grid');
    function drawMonth() {
      main.querySelector('#cal-title').textContent = calMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
      const start = new Date(calMonth); start.setDate(1 - start.getDay());
      let html = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<div class="cal-dow">${d}</div>`).join('');
      for (let i = 0; i < 42; i++) {
        const d = new Date(start); d.setDate(start.getDate() + i);
        const s = iso(d), evs = all.filter((e) => onDay(e, s));
        const out = d.getMonth() !== calMonth.getMonth();
        if (i >= 35 && out && d.getDate() > 7) break;
        html += `<button class="cal-day${out ? ' out' : ''}${s === t ? ' today' : ''}${s === calSel ? ' sel' : ''}" data-d="${s}" aria-label="${fmtDay(s, { weekday: 'long', month: 'long', day: 'numeric' })}${evs.length ? ', ' + evs.map((e) => e.short).join(', ') : ''}">
          <span class="dn">${d.getDate()}</span><span class="evs">${evs.slice(0, 3).map((e) => `<span class="ev k-${e.type}">${esc(e.short)}</span>`).join('')}${evs.length > 3 ? `<span class="more">+${evs.length - 3}</span>` : ''}</span></button>`;
      }
      grid.innerHTML = html;
      grid.querySelectorAll('.cal-day').forEach((b) => b.addEventListener('click', () => { calSel = b.dataset.d; drawMonth(); drawDay(); }));
    }
    function drawDay() {
      const panel = main.querySelector('#day-panel');
      const evs = all.filter((e) => onDay(e, calSel));
      const n = daysFrom(calSel);
      panel.innerHTML = `<p class="eyebrow">${inDays(n)}</p><h2>${fmtDay(calSel, { weekday: 'long', month: 'long', day: 'numeric' })}</h2>
        <ul class="day-list">${evs.map((e) => `<li class="k-border-${e.type}"><span class="pill p-${e.type}">${TYPE_LABEL[e.type]}</span><b>${esc(e.title)}</b>${e.sub ? `<small>${esc(e.sub)}</small>` : ''}
          ${e.ch && hasNotes(e.ch) ? `<a href="#${e.ch}">Open the ${esc(chName(e.ch).split(' · ')[0])} notes →</a>` : ''}
          ${(e.covers || []).filter(hasNotes).map((c) => `<a href="#${c}-quiz">Practice: ${esc(chName(c).split(' · ')[0])} quiz →</a>`).join('')}
          ${e.mineId ? `<button class="linkish" data-del="${e.mineId}">Remove this event</button>` : ''}</li>`).join('') || '<li class="muted">Nothing scheduled.</li>'}</ul>
        <form class="add-ev" id="add-ev"><h3>Add your own event</h3>
          <label for="ev-title">What</label><input id="ev-title" required maxlength="60" placeholder="e.g. Study group, review Ch 4">
          <div class="two"><div><label for="ev-date">Date</label><input id="ev-date" type="date" required value="${calSel}"></div>
          <div><label for="ev-time">Time (optional)</label><input id="ev-time" type="time"></div></div>
          <button class="btn primary" type="submit">Add to my calendar</button><p class="muted small">Saved only in this browser.</p></form>`;
      panel.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
        store.set('myEvents', store.get('myEvents', []).filter((m) => m.id !== b.dataset.del)); renderCalendar(main);
      }));
      panel.querySelector('#add-ev').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const title = panel.querySelector('#ev-title').value.trim(), date = panel.querySelector('#ev-date').value, time = panel.querySelector('#ev-time').value;
        if (!title || !date) return;
        const tm = time ? new Date('1970-01-01T' + time).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : '';
        store.set('myEvents', [...store.get('myEvents', []), { id: 'e' + Date.now(), title, date, time: tm }]);
        calSel = date; calMonth = new Date(D(date).getFullYear(), D(date).getMonth(), 1);
        renderCalendar(main);
      });
    }
    function drawAgenda() {
      const byMonth = {};
      all.forEach((e) => { const k = e.date.slice(0, 7); (byMonth[k] = byMonth[k] || []).push(e); });
      main.querySelector('#agenda').innerHTML = Object.entries(byMonth).map(([k, evs]) => `<div class="ag-month"><h3>${D(k + '-01').toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h3>
        <ul>${evs.map((e) => `<li class="${(e.end || e.date) < t ? 'past' : ''}"><span class="ag-d">${fmtDay(e.date)}${e.end ? ' – ' + fmtDay(e.end, { month: 'short', day: 'numeric' }) : ''}</span><i class="dotk k-${e.type}"></i><span class="ag-t"><b>${esc(e.title)}</b>${e.sub ? ` <small>${esc(e.sub)}</small>` : ''}</span></li>`).join('')}</ul></div>`).join('')
        + `<div class="ag-month"><h3>Final exam</h3><ul><li><span class="ag-d">${store.get('finalDate', null) ? fmtDay(store.get('finalDate').date) : 'Date TBA'}</span><i class="dotk k-final"></i><span class="ag-t"><b>Final exam</b> <small>120 min · 40% · cumulative · ${store.get('finalDate', null) ? 'your date' : 'check myStudentSystem, then add it on the Course page'}</small></span></li></ul></div>`;
    }
    main.querySelector('#cal-prev').onclick = () => { calMonth.setMonth(calMonth.getMonth() - 1); drawMonth(); };
    main.querySelector('#cal-next').onclick = () => { calMonth.setMonth(calMonth.getMonth() + 1); drawMonth(); };
    main.querySelector('#cal-today').onclick = () => { const n = today(); calMonth = new Date(n.getFullYear(), n.getMonth(), 1); calSel = iso(n); drawMonth(); drawDay(); };
    drawMonth(); drawDay(); drawAgenda();
  }

  /* ---------- Course & grades ---------- */
  function renderCourse(main) {
    const c = course, g = store.get('grades', {}), fin = store.get('finalDate', null) || {};
    const covers = (a) => (a.covers ? a.covers.map((id) => hasNotes(id) ? `<a href="#${id}">Ch ${plan(id).number}</a>` : `Ch ${plan(id).number}`).join(', ') : a.id === 'final' ? 'Everything' : 'Recent lectures');
    const rows = c.assessments.map((a) => `<tr><td><b>${esc(a.name)}</b>${a.note ? `<div class="muted small">${esc(a.note)}</div>` : ''}</td><td class="num">${a.weight}%</td>
      <td>${a.date ? fmtDay(a.date, { weekday: 'short', month: 'short', day: 'numeric' }) + (a.time ? ', ' + a.time : '') : a.id === 'final' ? (fin.date ? fmtDay(fin.date) + ' (yours)' : 'Exam week, TBA') : 'Unannounced'}</td>
      <td>${esc(a.duration || '')}${a.duration ? ' · ' : ''}${esc(a.format)}</td><td>${covers(a)}</td></tr>`).join('');
    const inputs = c.assessments.map((a) => a.id === 'ica'
      ? `<div class="g-row"><label>${esc(a.name)} <small>best ${a.best} of ${a.count}</small></label><div class="g-multi">${Array.from({ length: a.count }, (_, i) => `<input type="number" min="0" max="100" step="0.1" inputmode="decimal" id="g-ica-${i}" data-ica="${i}" value="${esc((g.ica || [])[i] ?? '')}" placeholder="#${i + 1}" aria-label="In-class assignment ${i + 1} (%)">`).join('')}</div></div>`
      : `<div class="g-row"><label for="g-${a.id}">${esc(a.name)} <small>${a.weight}%</small></label><input type="number" min="0" max="100" step="0.1" inputmode="decimal" id="g-${a.id}" data-g="${a.id}" value="${esc(g[a.id] ?? '')}" placeholder="%"></div>`).join('');

    main.innerHTML = `<div class="page"><header class="ch-head"><p class="eyebrow">${esc(c.code)} · ${esc(c.term)} · ${esc(c.school)}</p><h1>Course &amp; grades</h1></header>
      <div class="info-grid">
        <section class="panel"><h2>Instructor</h2><dl class="kv"><dt>Name</dt><dd>${esc(c.instructor.name)}</dd><dt>Office</dt><dd>${esc(c.instructor.office)}</dd><dt>Office hours</dt><dd>${esc(c.instructor.hours)}</dd><dt>Email</dt><dd><span class="mono sel-all">${esc(c.instructor.email)}</span> <button class="btn small" id="copy-email">Copy</button></dd></dl><p class="muted small">Use your myMacEwan email.</p></section>
        <section class="panel"><h2>Lectures</h2><dl class="kv"><dt>When</dt><dd>${esc(c.lectures.days)}, ${esc(c.lectures.time)}</dd><dt>Room</dt><dd>${esc(c.lectures.room)}</dd><dt>Format</dt><dd>${esc(c.lectures.format)}</dd><dt>Textbook</dt><dd>${esc(c.textbook)}</dd><dt>Prerequisite</dt><dd>${esc(c.prerequisite)}</dd></dl></section>
      </div>
      <section class="panel"><h2>Assessments</h2><div class="table-wrap"><table><thead><tr><th>What</th><th class="num">Weight</th><th>When</th><th>Format</th><th>Covers</th></tr></thead><tbody>${rows}</tbody></table></div></section>
      <div class="info-grid">
        <section class="panel grades"><div class="panel-head"><h2>My grades</h2><span class="pill p-mine">Only on this device</span></div>
          <p class="muted small">Type your percentage for each piece as marks come back. Your running grade updates as you type.</p>
          <div class="g-form">${inputs}</div><div id="g-out"></div>
          <div class="g-row"><label for="g-target">Target final letter</label><select id="g-target">${c.gradeScale.filter((r) => r[1] > 0).map((r) => `<option value="${r[1]}"${(g.target ?? 70) == r[1] ? ' selected' : ''}>${r[0]} (${r[1]}%+)</option>`).join('')}</select></div>
          <div id="g-need"></div></section>
        <section class="panel"><h2>My final exam date</h2><p class="muted small">Your personal final schedule is in myStudentSystem. Add it here and it shows up on your calendar and countdown.</p>
          <form id="fin-form" class="add-ev"><div class="two"><div><label for="fin-date">Date</label><input id="fin-date" type="date" value="${esc(fin.date || '')}"></div><div><label for="fin-time">Time</label><input id="fin-time" type="time" value="${esc(fin.time24 || '')}"></div></div>
          <div class="btn-row"><button class="btn primary" type="submit">Save my final date</button>${fin.date ? '<button class="btn" type="button" id="fin-clear">Remove</button>' : ''}</div><p class="muted small" id="fin-msg"></p></form>
          <h2 style="margin-top:12px">Grading scale</h2><div class="table-wrap"><table class="scale"><thead><tr><th>Grade</th><th class="num">%</th><th class="num">Points</th><th>Descriptor</th></tr></thead><tbody>
          ${c.gradeScale.map((r, i) => `<tr><td><b>${r[0]}</b></td><td class="num">${r[1]}${i ? '–' + (c.gradeScale[i - 1][1] - 1) : '–100'}</td><td class="num">${r[2].toFixed(1)}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div></section>
      </div>
      <section class="panel"><h2>Rules worth remembering</h2><ul class="rules">${c.policies.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></section>
      <section class="panel"><h2>Your saved data</h2><p class="muted">Quiz scores, flashcards, practice checkmarks, grades, your final date, calendar events and the theme are stored in this browser only. Nothing is uploaded, and nobody else can see them. Clearing your browser data also clears them.</p>
        <div class="btn-row" id="clear-row"><button class="btn danger" id="clear-all">Clear all my saved data</button></div></section></div>`;

    const out = main.querySelector('#g-out'), need = main.querySelector('#g-need');
    function save() {
      const ng = { ica: [], target: +main.querySelector('#g-target').value };
      main.querySelectorAll('[data-ica]').forEach((i) => { ng.ica[+i.dataset.ica] = i.value === '' ? '' : clampPct(i.value); });
      main.querySelectorAll('[data-g]').forEach((i) => { ng[i.dataset.g] = i.value === '' ? '' : clampPct(i.value); });
      store.set('grades', ng);
      const s = gradeSummary();
      out.innerHTML = s.avg == null ? '<p class="muted">No marks entered yet.</p>'
        : `<div class="gbig">${s.avg.toFixed(1)}%<span>${s.letter}</span></div><p class="muted small">Running average over the ${+s.weightDone.toFixed(1)}% of the course entered. You've banked ${s.earned.toFixed(1)} of 100 course points.</p>`;
      const finalDone = ng.final !== '' && ng.final != null;
      if (s.avg == null || finalDone) { need.innerHTML = ''; return; }
      const nonFinal = 100 - 40;
      const projected = s.earned + (s.avg / 100) * (nonFinal - s.weightDone);
      const req = ((ng.target - projected) / 40) * 100;
      need.innerHTML = `<div class="verdict ${req > 100 ? 'v-bad' : 'v-good'}">${req <= 0 ? `If you keep averaging ${s.avg.toFixed(1)}% on the rest of the term work, you reach your target even with 0% on the final.`
        : req > 100 ? `Keeping your current average, you'd need ${req.toFixed(0)}% on the final, which isn't possible. Raising your remaining term marks is the way there.`
        : `Keep averaging ${s.avg.toFixed(1)}% on the remaining term work and you need about <b>${req.toFixed(0)}%</b> on the final to reach your target.`}</div>`;
    }
    const clampPct = (v) => Math.max(0, Math.min(100, Number(v)));
    main.querySelectorAll('.g-form input, #g-target').forEach((i) => i.addEventListener('input', save));
    save();
    main.querySelector('#copy-email').onclick = (e) => {
      const b = e.currentTarget;
      navigator.clipboard?.writeText(c.instructor.email).then(() => { b.textContent = 'Copied'; }, () => { selectText(main.querySelector('.sel-all')); b.textContent = 'Press Ctrl/⌘ C'; });
    };
    main.querySelector('#fin-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const date = main.querySelector('#fin-date').value, t24 = main.querySelector('#fin-time').value;
      if (!date) { main.querySelector('#fin-msg').textContent = 'Pick a date first.'; return; }
      store.set('finalDate', { date, time24: t24, time: t24 ? new Date('1970-01-01T' + t24).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : '' });
      renderCourse(main); main.querySelector('#fin-msg').textContent = 'Saved. It now appears on your calendar and dashboard.';
    });
    const fc = main.querySelector('#fin-clear');
    if (fc) fc.onclick = () => { store.set('finalDate', null); renderCourse(main); };
    main.querySelector('#clear-all').onclick = () => {
      const row = main.querySelector('#clear-row');
      row.innerHTML = '<span>This removes all your progress, grades and events from this browser. Continue?</span><button class="btn danger" id="clear-yes">Yes, clear everything</button><button class="btn" id="clear-no">Cancel</button>';
      row.querySelector('#clear-yes').onclick = () => { store.clearAll(); applyTheme('dark'); render(); };
      row.querySelector('#clear-no').onclick = () => renderCourse(main);
    };
  }
  function selectText(el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }

  /* ---------- Chapter ---------- */
  function renderChapter(main, ch, tab) {
    const tabs = TABS.map(([t, name]) => `<a href="#${ch.id}${t ? '-' + t : ''}"${t === tab ? ' aria-current="page"' : ''}>${name}</a>`).join('');
    const p = plan(ch.id) || {};
    const lect = course.schedule.filter((s) => s.ch === ch.id || s.also === ch.id).map((s) => fmtDay(s.date, { month: 'short', day: 'numeric' }));
    const tests = course.assessments.filter((a) => (a.covers || []).includes(ch.id));
    main.innerHTML = `<div class="page"><header class="ch-head"><p class="eyebrow">Chapter ${ch.number}${p.part ? ' · ' + esc(p.part) : ''}</p><h1>${esc(ch.title)}</h1>
      <p class="ch-meta">${lect.length ? `<span>Lectures ${lect.join(', ')}</span>` : ''}${p.pages ? `<span>Textbook ${esc(p.pages)}</span>` : ''}${tests.map((a) => `<span class="pill p-${a.id.startsWith('q') ? 'quiz' : 'midterm'}">On ${esc(a.name)} · ${fmtDay(a.date, { month: 'short', day: 'numeric' })}</span>`).join('')}</p></header>
      <nav class="tabs" aria-label="Chapter sections">${tabs}</nav><div id="view" style="display:grid;gap:28px"></div></div>`;
    const view = main.querySelector('#view');
    ({ '': lessons, practice, quiz, cards, sheet })[tab](view, ch);
  }

  const fxFor = (ch, sec) => (window.FORMULAS?.[ch.id] || []).filter((f) => !sec || f.sec === sec);
  function fxCard(f) {
    return `<article class="fx"><h4>${f.name}</h4><div class="fx-eq"><span class="fx-lbl">Formula</span><span class="fx-f">${f.formula}</span></div>${f.words ? `<p class="fx-words">${f.words}</p>` : ''}
      ${f.symbols ? `<dl class="fx-sym">${f.symbols.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
      ${f.example ? `<div class="fx-ex"><span class="tag">Worked example</span><p class="fx-given">${f.example.given}</p><ol class="fx-steps">${f.example.steps.map((st) => `<li>${st}</li>`).join('')}</ol><p class="fx-ans">${f.example.answer}</p></div>` : ''}
      ${f.alt ? `<div class="fx-alt"><span class="tag">Other ways to get it</span><ul>${f.alt.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : ''}
      ${f.mistake ? `<p class="fx-trap"><b>Watch out:</b> ${f.mistake}</p>` : ''}</article>`;
  }
  function startHere(ch) {
    const b = window.BASICS?.[ch.id];
    if (!b) return '';
    const vars = (window.VARIABLES || []).filter((v) => v.chs.includes(ch.id));
    return `<section class="start-here"><p class="sh-tag">Start here · Chapter ${ch.number} in plain English</p>
      <h2 class="sh-q">${b.question}</h2>
      <div class="sh-story"><h3>The story</h3><p>${b.story}</p></div>
      <div class="sh-grid">
        <div class="sh-box"><h3>Words you need</h3><dl class="sh-words">${b.words.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
        <div class="sh-col">
          <div class="sh-box"><h3>The ${b.know.length} things to know</h3><ol class="sh-know">${b.know.map((k) => `<li>${k}</li>`).join('')}</ol></div>
          <div class="sh-box"><h3>How to answer the typical exam question</h3><ol class="sh-steps">${b.steps.map((k) => `<li>${k}</li>`).join('')}</ol></div>
        </div>
      </div>
      ${vars.length ? `<div class="sh-vars"><h3>Letters used in this chapter</h3><div class="sh-varlist">${vars.map((v) => `<span><b>${v.sym}</b> ${v.name}</span>`).join('')}</div></div>` : ''}
      <div class="btn-row"><a class="btn primary" href="#${ch.id}" data-jump-lessons>Read the full lessons ↓</a><a class="btn" href="#walk-${ch.id}">Walk through a problem</a><a class="btn" href="#formulas-${ch.id}">This chapter's formulas</a><a class="btn" href="#variables-${ch.id}">This chapter's variables</a></div></section>`;
  }
  function lessons(view, ch) {
    const toc = ch.sections.map((s) => `<button class="chip" data-jump="${ch.id}-${s.id}">${esc(s.num)} ${esc(s.title)}</button>`).join('');
    store.set('seen:' + ch.id, true);
    view.innerHTML = startHere(ch) + `<h2 class="lessons-title">The full lessons</h2><p class="lede">${ch.intro}</p><div class="toc">${toc}</div>` +
      ch.sections.map((s) => `<section class="lesson" id="${ch.id}-${s.id}"><h2><span class="sec">${esc(s.num)}</span>${esc(s.title)}</h2>
        <div class="prose">${s.html}</div>
        ${fxFor(ch, s.id).length ? `<div class="fx-block"><h3 class="fx-title">Formulas in ${esc(s.num)}, with worked examples</h3><div class="fx-grid">${fxFor(ch, s.id).map(fxCard).join('')}</div></div>` : ''}
        ${s.takeaways ? `<div class="takeaways"><h4>Takeaways</h4><ul>${s.takeaways.map((t) => `<li>${t}</li>`).join('')}</ul></div>` : ''}</section>`).join('') +
      `<div class="btn-row"><a class="btn primary" href="#${ch.id}-practice">Next: practice problems →</a></div>`;
    view.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => document.getElementById(b.dataset.jump).scrollIntoView()));
    view.querySelectorAll('[data-jump-lessons]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); view.querySelector('.lessons-title').scrollIntoView(); }));
    mountWidgets(view);
  }

  function walkBox(ch) {
    const ws = (window.WALKS || []).map((w, i) => ({ w, i })).filter(({ w }) => w.ch === ch.id);
    if (!ws.length) return '';
    return `<section class="walk-box"><div><p class="sh-tag">Step-by-step math</p><h3>Walk through a Chapter ${ch.number} problem</h3><p class="muted">Each one is broken into small steps you type in yourself, with hints. New numbers every time.</p></div>
      <div class="walk-links">${ws.map(({ w, i }) => `<a class="btn" href="#walk-${ch.id}/${i}">${esc(w.title)} →</a>`).join('')}</div></section>`;
  }
  function practice(view, ch) {
    const key = 'done:' + ch.id;
    const done = new Set(store.get(key, []));
    view.innerHTML = `<p class="lede">The worksheets and the official Chapter ${ch.number} exercises, with every answer worked step by step. Try each part first, then open the answer. Tick a problem off when you've done it; the tick is saved on this device.</p>
      ${walkBox(ch)}
      ${(window.FORMULA_DRILLS || {})[ch.id] ? `<div data-widget="formulaDrill" data-ch="${ch.id}"></div>` : ''}
      <div class="toc">${ch.practice.map((p, i) => `<button class="chip${done.has(i) ? ' done' : ''}" data-jump="${ch.id}-p${i}">${done.has(i) ? '✓ ' : ''}${esc(p.short || p.title)}</button>`).join('')}</div>` +
      ch.practice.map((p, i) => `<article class="problem" id="${ch.id}-p${i}"><div class="problem-head"><span class="src">${esc(p.source)}</span><h3>${esc(p.title)}</h3>
        <label class="check done-check"><input type="checkbox" data-done="${i}" ${done.has(i) ? 'checked' : ''}> Done</label></div>
        <div class="prose">${p.prompt}</div>
        ${p.widget || ''}
        ${p.parts ? `<ol class="parts">${p.parts.map((pt) => `<li class="part"><div class="q"><span class="l">${pt.l}.</span><div>${pt.q}</div></div>
          <details class="ans"><summary>Show answer</summary><div class="a">${pt.a}</div></details></li>`).join('')}</ol>` : ''}
      </article>`).join('');
    view.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => document.getElementById(b.dataset.jump).scrollIntoView()));
    view.querySelectorAll('[data-done]').forEach((c) => c.addEventListener('change', () => {
      const i = +c.dataset.done; if (c.checked) done.add(i); else done.delete(i);
      store.set(key, [...done]);
      const chip = view.querySelector(`[data-jump="${ch.id}-p${i}"]`);
      chip.classList.toggle('done', c.checked); chip.textContent = (c.checked ? '✓ ' : '') + (ch.practice[i].short || ch.practice[i].title);
    }));
    mountWidgets(view);
  }

  function quiz(view, ch) {
    const key = 'quiz:' + ch.id;
    let order, i, score, missed;
    function start(indices) { order = indices; i = 0; score = 0; missed = []; show(); }
    function show() {
      if (i >= order.length) return finish();
      const q = ch.quiz[order[i]];
      view.innerHTML = `<div class="quiz"><div class="quiz-bar"><span>Question ${i + 1} of ${order.length}</span><div class="track"><div class="fill" style="width:${(i / order.length) * 100}%"></div></div><span>${score} correct</span></div>
        <div class="qcard"><h2>${q.q}</h2><div class="opts">${q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${'ABCDE'[k]}</span><span>${o}</span></button>`).join('')}</div>
        <div id="after"></div></div></div>`;
      view.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => answer(+b.dataset.k)));
    }
    function answer(k) {
      const q = ch.quiz[order[i]];
      const ok = k === q.answer;
      if (ok) score++; else missed.push(order[i]);
      view.querySelectorAll('.opt').forEach((b) => {
        b.disabled = true;
        const bk = +b.dataset.k;
        if (bk === q.answer) b.classList.add('right'); else if (bk === k) b.classList.add('wrong');
      });
      view.querySelector('.quiz-bar span:last-child').textContent = score + ' correct';
      const after = view.querySelector('#after');
      after.innerHTML = `<div class="explain"><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${q.why}</div>
        <div class="btn-row" style="margin-top:12px"><button class="btn primary" id="next">${i + 1 < order.length ? 'Next question →' : 'See my score'}</button></div>`;
      const nb = after.querySelector('#next');
      nb.addEventListener('click', () => { i++; show(); });
      nb.focus();
    }
    function finish() {
      if (order.length === ch.quiz.length) {
        const best = store.get(key, null);
        if (best == null || score > best) store.set(key, score);
      }
      const best = store.get(key, null);
      view.innerHTML = `<div class="quiz"><div class="qcard"><p class="eyebrow">Your score</p><div class="score-big">${score}/${order.length}</div>
        <p class="muted">${score === order.length ? 'Every question right.' : missed.length + ' to review below.'}${best != null ? ` Best full-quiz score on this device: ${best}/${ch.quiz.length}.` : ''}</p>
        <div class="btn-row"><button class="btn primary" id="again">Retake all ${ch.quiz.length}</button>${missed.length ? '<button class="btn" id="miss">Retry the ones I missed</button>' : ''}</div></div>
        ${missed.length ? `<div class="missed"><h3 style="font-size:18px">Review</h3>${missed.map((m) => { const q = ch.quiz[m]; return `<div class="item"><b>${q.q}</b><span>Answer: ${q.options[q.answer]}</span><span class="muted">${q.why}</span></div>`; }).join('')}</div>` : ''}</div>`;
      const m = [...missed];
      view.querySelector('#again').addEventListener('click', () => start(ch.quiz.map((_, k) => k)));
      const mb = view.querySelector('#miss');
      if (mb) mb.addEventListener('click', () => start(m));
    }
    start(ch.quiz.map((_, k) => k));
  }

  function cards(view, ch) {
    const key = 'cards:' + ch.id;
    let known = new Set(store.get(key, []));
    let onlyLearning = false, deck, i = 0, flipped = false;
    function build() {
      deck = ch.cards.map((_, k) => k).filter((k) => !onlyLearning || !known.has(k));
      i = Math.min(i, Math.max(0, deck.length - 1));
    }
    function save() { store.set(key, [...known]); }
    function draw() {
      if (!deck.length) {
        view.innerHTML = `<div class="fc-wrap"><div class="qcard"><h2>You marked every card as known.</h2><p class="muted">Show all cards again to keep reviewing.</p>
          <div class="btn-row"><button class="btn primary" id="all">Show all cards</button><button class="btn" id="resetk">Reset progress</button></div></div></div>`;
        view.querySelector('#all').onclick = () => { onlyLearning = false; build(); draw(); };
        view.querySelector('#resetk').onclick = () => { known = new Set(); save(); onlyLearning = false; build(); draw(); };
        return;
      }
      const c = ch.cards[deck[i]];
      const isKnown = known.has(deck[i]);
      view.innerHTML = `<div class="fc-wrap">
        <div class="fc-controls"><span class="muted tnum">Card ${i + 1} of ${deck.length} · ${known.size}/${ch.cards.length} known</span>
          <label class="check"><input type="checkbox" id="fc-only" ${onlyLearning ? 'checked' : ''}> Only cards I'm still learning</label></div>
        <button class="fc${flipped ? ' flipped' : ''}" id="fc" aria-label="Flashcard. Press to flip."><div class="fc-inner">
          <div class="fc-face front"><span class="hint">Term${isKnown ? ' · known' : ''}</span><div class="term">${c.term}</div><span class="hint">Tap or press space to flip</span></div>
          <div class="fc-face back"><span class="hint">${c.term}</span><div class="defn">${c.def}</div></div>
        </div></button>
        <div class="fc-controls"><div class="btn-row"><button class="btn" id="prev">← Prev</button><button class="btn" id="next">Next →</button><button class="btn" id="shuf">Shuffle</button></div>
          <div class="btn-row"><button class="btn" id="learn">Still learning</button><button class="btn primary" id="gotit">Got it</button></div></div></div>`;
      const fc = view.querySelector('#fc');
      fc.onclick = () => { flipped = !flipped; fc.classList.toggle('flipped', flipped); };
      view.querySelector('#prev').onclick = () => move(-1);
      view.querySelector('#next').onclick = () => move(1);
      view.querySelector('#shuf').onclick = () => { for (let k = deck.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [deck[k], deck[j]] = [deck[j], deck[k]]; } i = 0; flipped = false; draw(); };
      view.querySelector('#learn').onclick = () => { known.delete(deck[i]); save(); move(1); };
      view.querySelector('#gotit').onclick = () => {
        known.add(deck[i]); save();
        if (onlyLearning) { build(); flipped = false; draw(); } else move(1);
      };
      view.querySelector('#fc-only').onchange = (e) => { onlyLearning = e.target.checked; i = 0; build(); flipped = false; draw(); };
    }
    function move(d) { i = (i + d + deck.length) % deck.length; flipped = false; draw(); }
    const onKey = (e) => {
      if (!document.body.contains(view) || !view.querySelector('#fc')) { document.removeEventListener('keydown', onKey); return; }
      if (e.target.closest('input')) return;
      if (e.key === 'ArrowRight') move(1);
      else if (e.key === 'ArrowLeft') move(-1);
      else if (e.key === ' ' && e.target.id !== 'fc') { e.preventDefault(); view.querySelector('#fc').click(); }
    };
    document.addEventListener('keydown', onKey);
    build(); draw();
  }

  function sheet(view, ch) {
    const quick = `<div class="sheet-grid">${ch.sheet.map((s) => `<div class="sheet-card"><h3>${s.h}</h3><div class="f">${s.f}</div>${s.p ? `<p>${s.p}</p>` : ''}</div>`).join('')}</div>`;
    const fx = fxFor(ch);
    if (!fx.length) { view.innerHTML = `<p class="lede">Everything in Chapter ${ch.number} you should be able to write from memory.</p>${quick}`; return; }
    const bySec = ch.sections.map((s) => ({ s, items: fx.filter((f) => f.sec === s.id) })).filter((g) => g.items.length);
    view.innerHTML = `<p class="lede">Every Chapter ${ch.number} formula, what each symbol means, and a worked example with every step. Then drill them with fresh numbers.</p>
      <div class="toc">${bySec.map((g) => `<button class="chip" data-jump="fx-${g.s.id}">${esc(g.s.num)} ${esc(g.s.title)}</button>`).join('')}<button class="chip" data-jump="fx-drill">Formula drill</button><button class="chip" data-jump="fx-quick">One-page summary</button></div>
      ${bySec.map((g) => `<section class="fx-block" id="fx-${g.s.id}"><h3 class="fx-title">${esc(g.s.num)} ${esc(g.s.title)}</h3><div class="fx-grid">${g.items.map(fxCard).join('')}</div></section>`).join('')}
      <section id="fx-drill" class="fx-anchor"><div data-widget="formulaDrill" data-ch="${ch.id}"></div></section>
      <section id="fx-quick" class="fx-anchor"><h3 class="fx-title">One-page summary</h3>${quick}</section>`;
    view.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => document.getElementById(b.dataset.jump).scrollIntoView()));
    mountWidgets(view);
  }


  /* ---------- Exam prep: cram sheet + timed practice test ---------- */
  function renderPrep(main, P) {
    const a = course.assessments.find((x) => x.id === P.assessment) || {};
    const key = 'prep:' + P.id;
    const fin = a.id === 'final' ? store.get('finalDate', null) : null;
    const aDate = fin ? fin.date : a.date, aTime = fin ? fin.time : a.time;
    const n = aDate ? daysFrom(aDate) : null;
    const best = store.get(key, null);
    const covers = P.covers || a.covers || [];
    const review = P.review ? `<section class="panel rev-wrap" id="prep-review"><div class="panel-head"><h2>Condensed review: every chapter</h2><span class="muted small">★ = most likely on the exam</span></div>
        <nav class="chip-row rev-nav">${P.review.map((r) => `<a class="chip" href="#rev-${r.ch}" data-rev="${r.ch}">Ch ${plan(r.ch).number}</a>`).join('')}</nav>
        <div class="rev-grid">${P.review.map((r) => `<article class="rev-card" id="rev-${r.ch}"><header><span class="rev-num">${plan(r.ch).number}</span><h3>${esc(r.title)}</h3>${hasNotes(r.ch) ? `<a class="rev-link" href="#${r.ch}">Full notes →</a>` : ''}</header>
          <ul class="rev-must">${r.must.map((m) => `<li${m.startsWith('★') ? ' class="star"' : ''}>${m}</li>`).join('')}</ul>
          ${r.formulas.length ? `<dl class="kv formula-kv rev-fx">${r.formulas.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>` : ''}
          <details class="rev-q"><summary><span class="tag">Exam-style question</span> ${r.q[0]}</summary><p>${r.q[1]}</p></details></article>`).join('')}</div></section>` : '';
    main.innerHTML = `<div class="page"><header class="ch-head"><p class="eyebrow">${esc(a.name || '')}${aDate ? ' · ' + fmtDay(aDate, { weekday: 'long', month: 'long', day: 'numeric' }) + (aTime ? ', ' + aTime : '') : ''}</p><h1>${esc(P.title)}</h1>
      <p class="ch-meta">${n != null ? `<span class="pill p-midterm">${n > 0 ? 'In ' + n + ' days' : n === 0 ? 'Today' : 'Done'}</span>` : ''}<span>${esc(a.duration || '')} · ${esc(a.format || '')} · multiple choice · ${a.weight || ''}%</span>${covers.map((c) => hasNotes(c) ? `<a href="#${c}-sheet">${esc(chName(c).split(' · ')[0])} formula sheet</a>` : '').join('')}</p>${P.lead ? `<p class="lede">${P.lead}</p>` : ''}</header>
      <section class="panel"><h2>Plan</h2><ol class="plan">${P.plan.map(([t, d]) => `<li><b>${esc(t)}</b><span>${d}</span></li>`).join('')}</ol>
        <div class="btn-row">${P.review ? '<a class="btn" href="#prep-review" data-go="review">Read the condensed review ↓</a>' : ''}<a class="btn primary" href="#prep-test" data-go="test">Start the practice test →</a></div></section>
      ${review}
      <div class="info-grid"><section class="panel"><h2>Must-know formulas</h2><dl class="kv formula-kv">${P.formulas.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></section>
        <section class="panel"><h2>Traps that cost marks</h2><ol class="rules">${P.traps.map((t) => `<li>${t}</li>`).join('')}</ol></section></div>
      <section class="panel" id="prep-test"><div class="panel-head"><h2>Practice test</h2><span class="muted small">${P.questions.length} questions · best on this device: ${best == null ? '–' : best + '/' + P.questions.length}</span></div><div id="test"></div></section>
      <p class="local-note">These questions are original practice written in the style of the course worksheets and exercises. They are not past ${esc(course.code)} exams.</p></div>`;
    main.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); main.querySelector('#prep-' + b.dataset.go).scrollIntoView(); }));
    main.querySelectorAll('[data-rev]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); main.querySelector('#rev-' + b.dataset.rev).scrollIntoView(); }));
    const box = main.querySelector('#test');
    let answers, timerId, endAt;
    function intro() {
      clearInterval(timerId);
      box.innerHTML = `<p class="muted">Answer every question, then submit to see your score and worked solutions. Like the real thing: no notes, ${P.minutes} minutes.</p>
        <div class="btn-row"><button class="btn primary" id="t-timed">Start with ${P.minutes}-min timer</button><button class="btn" id="t-free">Start untimed</button>
        ${[...new Set(P.questions.map((q) => q.ch))].map((c) => `<button class="btn" data-only="${c}">Only Ch ${c} questions</button>`).join('')}</div>`;
      box.querySelector('#t-timed').onclick = () => start(P.questions.map((_, i) => i), true);
      box.querySelector('#t-free').onclick = () => start(P.questions.map((_, i) => i), false);
      box.querySelectorAll('[data-only]').forEach((btn) => { btn.onclick = () => start(P.questions.map((q, i) => (q.ch === +btn.dataset.only ? i : -1)).filter((i) => i >= 0), false); });
    }
    function start(order, timed) {
      answers = {};
      box.innerHTML = `<div class="test-bar"><span id="t-progress">0/${order.length} answered</span>${timed ? '<span class="timer" id="t-timer"></span>' : ''}</div>
        <ol class="test-list">${order.map((qi, k) => { const q = P.questions[qi]; return `<li class="tq" id="tq-${qi}"><div class="tq-h"><span class="tq-n">${k + 1}</span><span class="pill p-lecture">Ch ${q.ch}</span></div><p class="tq-q">${q.q}</p>
          <div class="opts">${q.options.map((o, j) => `<label class="opt"><input type="radio" name="q${qi}" value="${j}"><span class="k">${'ABCD'[j]}</span><span>${o}</span></label>`).join('')}</div><div class="tq-why"></div></li>`; }).join('')}</ol>
        <div class="btn-row"><button class="btn primary" id="t-submit">Submit and see my score</button><button class="btn" id="t-quit">Start over</button></div>`;
      box.querySelectorAll('input[type=radio]').forEach((r) => r.addEventListener('change', () => {
        answers[r.name.slice(1)] = +r.value;
        box.querySelector('#t-progress').textContent = `${Object.keys(answers).length}/${order.length} answered`;
      }));
      box.querySelector('#t-submit').onclick = () => finish(order);
      box.querySelector('#t-quit').onclick = intro;
      if (timed) {
        endAt = Date.now() + P.minutes * 60000;
        const tick = () => {
          const left = Math.max(0, endAt - Date.now()), el = box.querySelector('#t-timer');
          if (!el) { clearInterval(timerId); return; }
          el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor((left % 60000) / 1000)).padStart(2, '0')} left`;
          el.classList.toggle('low', left < 5 * 60000);
          if (left === 0) finish(order);
        };
        tick(); timerId = setInterval(tick, 1000);
      }
      box.scrollIntoView();
    }
    function finish(order) {
      clearInterval(timerId);
      let score = 0;
      const byCh = {};
      order.forEach((qi) => {
        const q = P.questions[qi], li = box.querySelector('#tq-' + qi), pick = answers[qi];
        const ok = pick === q.answer; if (ok) score++;
        byCh[q.ch] = byCh[q.ch] || [0, 0]; byCh[q.ch][1]++; if (ok) byCh[q.ch][0]++;
        li.classList.add(ok ? 'ok' : 'bad');
        li.querySelectorAll('.opt').forEach((o, j) => { o.querySelector('input').disabled = true; if (j === q.answer) o.classList.add('right'); else if (j === pick) o.classList.add('wrong'); });
        li.querySelector('.tq-why').innerHTML = `<div class="explain"><b>${ok ? 'Correct.' : pick == null ? 'Not answered.' : 'Not quite.'}</b> ${q.why}</div>`;
      });
      if (order.length === P.questions.length) { const b = store.get(key, null); if (b == null || score > b) store.set(key, score); }
      const pct = Math.round((score / order.length) * 100);
      const res = document.createElement('div');
      res.className = 'test-result';
      res.innerHTML = `<div class="score-big">${score}/${order.length}</div><div><b>${pct}% · ${letterFor(pct)}</b><p class="muted">${Object.entries(byCh).map(([c, [r, t]]) => `Ch ${c}: ${r}/${t}`).join(' · ')}. Missed questions are marked in red with worked solutions.</p>
        <div class="btn-row"><button class="btn primary" id="t-again">Try again</button>${Object.entries(byCh).map(([c, [r, t]]) => (r < t && hasNotes('ch' + c) ? `<a class="btn" href="#ch${c}-sheet">Review Ch ${c} formula sheet</a>` : '')).join('')}</div></div>`;
      box.prepend(res);
      box.querySelector('#t-submit').remove();
      res.querySelector('#t-again').onclick = intro;
      res.scrollIntoView();
    }
    intro();
  }

  /* ---------- Theme & boot ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    document.querySelectorAll('[data-theme-set]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.themeSet === t)));
  }
  function boot() {
    chapters.forEach((c) => {
      if (c._wp) return;
      const ex = Object.entries(window.EXERCISES || {}).filter(([k]) => k === c.id || k.startsWith(c.id + ':')).flatMap(([, v]) => v);
      c.practice = c.practice.concat(ex, window.WORD_PROBLEMS?.[c.id] || []);
      c._wp = true;
    });
    applyTheme(store.get('theme', 'dark') === 'light' ? 'light' : 'dark');
    document.querySelectorAll('[data-theme-set]').forEach((b) => b.addEventListener('click', () => { store.set('theme', b.dataset.themeSet); applyTheme(b.dataset.themeSet); }));
    document.getElementById('menu').addEventListener('click', () => document.body.classList.toggle('nav-open'));
    document.getElementById('scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));
    window.addEventListener('hashchange', render);
    render();
  }

  return { registerChapter, registerPrep, registerWidget, setCourse, store, mountWidgets, boot, esc };
})();
document.addEventListener('DOMContentLoaded', () => window.Study.boot());
