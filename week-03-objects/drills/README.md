# Week 03 type drills

"Make it compile" puzzles. There are no tests and nothing to run. A drill is done when it has **zero type errors**.

```bash
npm run check d01-build           # one drill (use a name that's unique across weeks)
npm run types week-03             # the whole week
npm run types week-03 -- --watch  # keep checking as you save
```

## Rules

1. **Only edit above the `don't edit below` line.**
2. **No `any`, no `// @ts-ignore`, no `// @ts-expect-error`, no `as`.**
3. **Guess before you hover.** For each fix, decide what the type should be, write it, *then* hover to confirm.

## Reading the checks

Same as last week: `Expect<Equal<A, B>>` means "A must be exactly B," and a `@ts-expect-error` line below the line means "this MUST be an error." If your type lets it through, you'll see *Unused '@ts-expect-error' directive.*

New this week:
- **`Referee["badge"]`** means "the type of `Referee`'s `badge` property" (week 5).
- **`Parameters<typeof fn>[0]`** means "the type of `fn`'s first parameter" (also week 5). It's the parameter version of `ReturnType<typeof fn>`.

## The drills

| File | Practice | Lesson |
| --- | --- | --- |
| `d01-build-on-it.ts` | Build types with `extends` and `&`, and fix two intersections that quietly became `never` | 1 |
| `d02-lock-it.ts` | Add `readonly` so the forbidden changes fail and the allowed ones still work | 2 |
| `d03-dictionaries.ts` | Write index signature and `Record` types, then fix an `Object.keys` loop | 3 |
| `d04-ask-for-less.ts` | Shrink parameter types to the smallest shape each function uses | 4 |
| `d05-what-is-it.ts` | Write down the exact type of a value read from dictionaries, intersections and readonly arrays | 1–4 |
