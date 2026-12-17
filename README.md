# ECON 281 Study Lab

Made by [KingstonM29](https://github.com/KingstonM29).

**Final prep** (the home page) is one path in five steps, black with checkmarks for progress:
1. **Summary**: each chapter in three lines, plus what the test could ask and which formula each question needs.
2. **Formula sheet**: every formula as "if they ask for ___ and give you ___ → use ___", with an example.
3. **Memorize**: a 4-step method, question → formula flashcards and memory hooks.
4. **Solve from the choices**: for each question type, how to test the four multiple-choice answers, worked on real questions.
5. **Practice final**: 30 math questions, new numbers every time.

The full chapter notes and the other tools below are still there.

An interactive study site for ECON 281 (Intermediate Microeconomics, MacEwan University, Fall 2026), organized by chapter.

- **Start here dashboard**: the whole course as one story (people → firms → markets), a step-by-step learning path through every chapter with your progress, and a final-exam strip.
- **Start here in every chapter**: a plain-English explanation before any math: the big question, the story, the words you need, the things to know, and how to answer the typical exam question.
- **Final study guide**: the whole term ranked by estimated weight on the final, in the fastest order to learn it. Every likely question type has what it looks like, the recipe, a mini example, the trap, and buttons to learn or test it.
- **Math practice final**: 30 multiple-choice math questions weighted like the guide, new numbers every time, trap answers that name the mistake, and a step-by-step lesson for every miss using the same numbers.
- **Math walkthroughs**: 24 types of exam-style math problems (every chapter) that teach step by step: what each number in the question means, what each step finds and why, the formula, and the formula with the numbers plugged in (colour-coded so you can follow every number). At key steps you choose the formula from a list of traps. "Teach me", "Test me" and "Exam style" (multiple choice) modes, and new numbers every time.
- **Formula sheet**: every formula in the course on one printable page, grouped by chapter, with what it means and when to use it.
- **Every variable**: what every letter and abbreviation means (P, Q, q, MC, ATC, MRS, MPL, E, π…), searchable and filterable by chapter.
- **Course exercises**: the official Chapter 6, 7, 8, 10 and 12 exercise handouts (and the Ch 7 & 8 review) with the suggested answers worked step by step.
- **One colour per chapter** on a black background.
- **Calendar**: every lecture, quiz, midterm and no-class day from the course outline. Click a day for details, and add your own study sessions.
- **Course & grades**: instructor info, assessment table, grading scale and key policies. There's also a grade tracker that works out what you need on the final, and a place to enter your personal final exam date.
- **Chapters 3, 4, 6, 7, 8, 10 and 12**: lessons with interactive graphs, practice problems with worked answers, a quiz, flashcards and a formula sheet.
- **Exam prep**: timed practice tests with worked solutions for Midterm 1 (Ch 3–4), Quiz 2 (Ch 6–7) and Midterm 2 (Ch 6–8).
- **Final exam prep**: a condensed one-page review of every chapter (Ch 3–12) and a 50-question, 120-minute practice final.

Dark (blue and black) is the default theme. Switch to light mode at the bottom of the sidebar.

## Your data stays on your computer

Everything a student does is saved in their own browser's `localStorage`: quiz scores, flashcards, practice checkmarks, grades, the final exam date, calendar events and the theme. Nothing is uploaded, and there is no server or account. If two people use the same link, each sees only their own progress. Clearing browser data (or **Course & grades → Clear all my saved data**) removes it.

## Running it

There's no build step.

- **Locally:** open `index.html` in a browser.
- **On GitHub Pages:** in the repo go to *Settings → Pages*, choose *Deploy from a branch*, pick `main` and `/ (root)`, and save. Share the `https://kingstonm29.github.io/ECON-281/` link.

## Updating course info

Everything shared by all students is in `data/course.js`: the instructor, the lecture schedule, assessments (dates, weights, which chapters they cover), the chapter list, the grading scale and policies. Edit it and the dashboard, calendar and course page all update.

## Adding a chapter (e.g. Chapter 6)

1. The chapter is already listed in `chapterPlan` in `data/course.js` (it shows as "coming soon").
2. Create `chapters/ch6/content.js` that calls `Study.registerChapter({ id: 'ch6', number: 6, title, blurb, intro, sections, practice, quiz, cards, sheet })`. Copy `chapters/ch4/content.js` as a template.
3. Put new interactive graphs in `chapters/ch6/widgets.js` with `Study.registerWidget('name', (el, options) => { ... })`, and place them in lesson HTML with `<div data-widget="name" data-preset="..."></div>`. Widgets from earlier chapters can be reused.
4. Add the new files as `<script>` tags at the bottom of `index.html`, widgets before content.

## Files

```
index.html               page shell
assets/styles.css        theme tokens (dark default, light option) and layout
assets/graph.js          SVG plotting helper: axes, curves, draggable points, animation
assets/ui.js             shared controls for interactive graphs (sliders, chips, readouts)
assets/app.js            router, dashboard, calendar, course page, chapter views, local storage
data/course.js           course outline data
chapters/ch3/            Chapter 3 · Consumer Choice
chapters/ch4/econ.js     preference engine: traces indifference curves from the MRS (normal, inferior, Giffen)
chapters/ch4/            Chapter 4 · Individual and Market Demand
chapters/ch6/ … ch12/    Chapters 6, 7, 8, 10 (Monopoly) and 12 (Oligopoly): widgets, content, formulas, extra (alt methods + word problems)
```
