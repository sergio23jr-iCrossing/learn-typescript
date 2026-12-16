# Learn TypeScript

A 10-week path from TypeScript beginner to advanced, one folder per week, added to as I go. Full plan in [ROADMAP.md](ROADMAP.md).

(The [back-to-basics](../back-to-basics) plan is paused until this is done.)

## How each week works

| Step | Where | What you do | Time |
| --- | --- | --- | --- |
| 1. Lesson | `README.md` + `predicts/` | Read the lesson. At every **🔮 Predict**, write your guess at the top of that `predicts/` file *before* running it. Answers are at the bottom of the lesson. | ~2 hrs |
| 2. Exercises | `exercises/` | Write real code that makes failing tests pass **and** type-checks with no errors. | ~1.5 hrs |
| 3. Type drills | `drills/` | "Make it compile" puzzles. No tests, no running: the goal is zero red squiggles. | ~1 hr |
| 4. Homework | `homework.md` | Apply the week to real code. | ~1.5 hrs |
| 5. Notes | `notes.md` | Self-check questions and the "done when" list. | ~15 min |

## Setup (once)

```bash
npm install
```

Requires Node 22.18 or newer (Node runs `.ts` files directly).

## Commands

Run these from the repo root:

```bash
npm run week week-01              # exercise tests, re-run on every save
npm run types week-01             # type-check this week's exercises + drills
npm run types week-01 -- --watch  # ...and keep re-checking on save
npm run predict week-01-basics/predicts/1.1.ts   # type-check a Predict, then run it
```

From inside a week folder, `npm run predict predicts/1.1.ts` works too.

**An exercise is only done when both are green:** its tests pass (`npm run week`) and it has no type errors (`npm run types`). Tests check your logic; the type checker checks your types. You need both.

## Why two checks?

Node and Vitest **strip types without checking them**. Code full of type errors still runs. Only `tsc` (the TypeScript compiler, run by `npm run types` and by VS Code's red squiggles) actually checks types. Week 1, Lesson 1 shows this in action.

## If you get stuck

1. Struggle for 20 minutes first. Re-read the lesson section the exercise points to.
2. Read the error message slowly, bottom line first (Lesson 1 shows how).
3. Hover over things in VS Code. Hovering shows the type TypeScript sees, and it's the single most useful habit for learning TS.
4. Still stuck? Open the matching file in `solutions/`, read only the part you need, close it, and write it yourself.

## Editor setup (VS Code)

- **Locked preview:** open a lesson with **Markdown: Open Locked Preview to the Side** (`Cmd/Ctrl+Shift+P`), so it stays put while you type in other files.
- **Use the repo's TypeScript:** open any `.ts` file, run **TypeScript: Select TypeScript Version** from the Command Palette, and pick **Use Workspace Version**. Your squiggles will then match `npm run types` exactly.

## Progress

| Week | Topic | Status |
| --- | --- | --- |
| 01 | [Basics](week-01-basics/) | ✅  |
| 02 | [Unions & narrowing](week-02-unions/) | ✅ |
| 03 | [Shaping objects](week-03-objects/) | ⬜ |

Status key: ⬜ not started · 🟨 in progress · ✅ done · 🔁 needs review
