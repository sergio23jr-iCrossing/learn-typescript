# Week 01 type drills

These are "make it compile" puzzles. There are no tests and nothing to run: a drill is done when it has **zero type errors**.

```bash
npm run types week-01             # check once
npm run types week-01 -- --watch  # keep checking as you save
```

Or just watch the red squiggles in VS Code.

## Rules

1. **Only edit above the `don't edit below` line.** The lines below it are the checks.
2. **No `any`, no `// @ts-ignore`, no `// @ts-expect-error`, no `as`.** The checks are built to catch `any`, so it won't help anyway.
3. **Guess before you hover.** For each fix, decide what the type should be, write it, *then* hover to confirm.

## Reading the checks

Below the line, you'll see lines like:

```ts
Expect<Equal<typeof add, (a: number, b: number) => number>>,
```

Read it as: "expect that the type of `add` is **exactly** `(a: number, b: number) => number`." When it fails, the error is:

```
Type 'false' does not satisfy the constraint 'true'.
```

That's TypeScript's way of saying "these two types aren't the same." To see why, hover over the two sides of the `Equal` and compare them.

## The drills

| File | Practice | Lesson |
| --- | --- | --- |
| `d01-annotate.ts` | Add parameter annotations | 4 |
| `d02-catch-the-bugs.ts` | Fix real bugs that the checker finds (fix the code, not the types) | 1, 3 |
| `d03-object-types.ts` | Write object types, with optional properties and tuples | 3 |
| `d04-functions.ts` | Function types, optional and default parameters | 4 |
| `d05-what-does-ts-infer.ts` | Write down exactly what TypeScript infers | 2, 3 |
