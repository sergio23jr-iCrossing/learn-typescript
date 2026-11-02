# Week 01 exercises

Each exercise has two checks, and it's only done when **both** pass:

```bash
npm run week week-01      # 1. tests: is the logic right?
npm run types week-01     # 2. types: no type errors, no `any`
```

The stubs are missing their type annotations on purpose, so `npm run types` starts with lots of *"implicitly has an 'any' type"* errors. Part of every exercise is writing those types. (`npm run types` also reports errors in `drills/`; ignore those until you get to the drills.)

**Errors inside a `.test.ts` file are clues, not bugs in the test.** They mean your function's types don't match how the tests call it. For example, *"Expected 3 arguments, but got 2"* means a test leaves out a parameter that your function still requires. Fix the exercise file, never the test.

| # | File | What to build | Lesson |
| --- | --- | --- | --- |
| 1 | `01-player-stats.ts` | Define a `Player` type; total goals and goal contributions | 3, 4 |
| 2 | `02-format.ts` | Formatting helpers with optional and default parameters | 4 |
| 3 | `03-parse-score.ts` | Turn `"2-1"` into a `[number, number]` tuple | 3, 4 |
| 4 | `04-standings.ts` | Build a league table from match results | All |

Rules:

- Don't edit the `.test.ts` files.
- No `any`, and no `// @ts-ignore`. If you're tempted, that's the moment to hover and read the error.
- 20-minute rule before peeking at `../solutions/exercises/`.
- Commit when a file is green on both checks.
