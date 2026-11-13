# Week 02 exercises

Same two checks as last week. An exercise is only done when **both** pass:

```bash
npm run check 01-results   # one exercise: its type errors, then its tests
npm run week week-02       # all of this week's tests, re-run on save
npm run types week-02      # all of this week's type errors
```

**New this week: type checks inside the test files.** Near the top of some `.test.ts` files you'll see lines like:

```ts
type _types = [
  Expect<Equal<Result, "W" | "D" | "L">>,
];
```

They're the same checks as in the drills: "expect `Result` to be exactly `"W" | "D" | "L"`." They make sure you wrote the type the exercise asks for, not just one that happens to compile. Like all types, they're erased before the tests run, so they only show up in `npm run types` and `npm run check`. When one fails, the error is *Type 'false' does not satisfy the constraint 'true'*: hover over the two sides of the `Equal` to compare them. (`ReturnType<typeof fn>` means "the type `fn` returns." You'll learn how it works in week 5.)

Everything else from last week still applies. Errors inside a `.test.ts` file are clues: fix the exercise file, never the test.

| # | File | What to build | Lesson |
| --- | --- | --- | --- |
| 1 | `01-results.ts` | A `Result` literal union, points, form guide, and safely turning a `string` into a `Result` | 1, 2 |
| 2 | `02-display.ts` | Display stats that might be numbers, text, lists or missing | 2 |
| 3 | `03-match-state.ts` | A `MatchState` discriminated union, with exhaustive `switch`es | 3 |
| 4 | `04-match-feed.ts` | A live-match reducer: apply events to a match state | All |

Rules:

- Don't edit the `.test.ts` files.
- No `any`, no `as`, no `// @ts-ignore`. This week especially, `as` would skip the exact narrowing you're here to practice.
- 20-minute rule before peeking at `../solutions/exercises/`.
- Commit when a file is green on both checks.
