# Week 02 type drills

Same as last week: "make it compile" puzzles. There are no tests and nothing to run. A drill is done when it has **zero type errors**.

```bash
npm run check d03-model           # one drill (the name has to be unique across weeks: plain "d03" now matches week 1 too)
npm run types week-02             # the whole week
npm run types week-02 -- --watch  # keep checking as you save
```

## Rules

1. **Only edit above the `don't edit below` line.** The lines below it are the checks.
2. **No `any`, no `// @ts-ignore`, no `// @ts-expect-error`, no `as`.** The checks are built to catch `any`, so it won't help anyway.
3. **Guess before you hover.** For each fix, decide what the type should be, write it, *then* hover to confirm.

## Reading the checks

You know `Expect<Equal<A, B>>` from last week: "A must be exactly B." Two new kinds of check this week:

**`@ts-expect-error` lines below the line.** You're not allowed to *write* these, but some checks use them. The comment means "the next line MUST have a type error." It's how a drill checks that your type **rejects** an impossible value:

```ts
// @ts-expect-error: success needs its data
const bad1: FetchState = { status: "success" };
```

If your type wrongly allows that object, there's no error for the comment to expect, and you'll see *Unused '@ts-expect-error' directive.* Read that as: "your type let through something it should have refused."

**`ReturnType<typeof fn>`** means "the type `fn` returns." You'll learn how it works in week 5; for now, just read it out loud.

## The drills

| File | Practice | Lesson |
| --- | --- | --- |
| `d01-literal-unions.ts` | Write literal unions, then fix the widening errors | 1 |
| `d02-narrow-it.ts` | Add narrowing so union-typed code compiles (and does the right thing) | 2 |
| `d03-model-states.ts` | Design discriminated unions that reject impossible states | 3 |
| `d04-exhaustive.ts` | `assertNever`, and handling a newly added case everywhere | 3, 4 |
| `d05-what-is-it-here.ts` | Write down exactly what a value has been narrowed to | 2, 4 |
