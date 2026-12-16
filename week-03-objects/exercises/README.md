# Week 03 exercises

Same two checks as before. An exercise is only done when **both** pass:

```bash
npm run check 01-people    # one exercise: its type errors, then its tests
npm run week week-03       # all of this week's tests, re-run on save
npm run types week-03      # all of this week's type errors
```

The exercises build on each other: exercise 1 defines `Player` and `Position`, and exercises 2 to 4 import them. **Do them in order.** Until exercise 1's types are in, the later files will show errors that aren't really theirs.

**Reading the type checks.** You know `Expect<Equal<A, B>>` and `ReturnType<typeof fn>` from last week. One new piece this week: `Player["position"]` means "the type of `Player`'s `position` property." It's called an indexed access type, and week 5 covers it. Some test files also have `@ts-expect-error` lines, like the drills did last week. They check that your types **reject** something. If your type lets that thing through, you'll see *Unused '@ts-expect-error' directive.*

Errors inside a `.test.ts` file are clues: fix the exercise file, never the test.

| # | File | What to build | Lesson |
| --- | --- | --- | --- |
| 1 | `01-people.ts` | People at the club with `interface`, `extends` and `&` | 1, 4 |
| 2 | `02-squad.ts` | A squad you can only update by building a new one | 2 |
| 3 | `03-season-stats.ts` | Goal tallies and grouping by position with index signatures and `Record` | 3 |
| 4 | `04-stats-api.ts` | Types for a real API response, plus the helpers a stats table needs | All |

Rules:

- Don't edit the `.test.ts` files.
- No `any`, no `as`, no `// @ts-ignore`.
- 20-minute rule before peeking at `../solutions/exercises/`.
- Commit when a file is green on both checks.
