# How to study TypeScript

## Hover everything

The single best habit for learning TypeScript: hover over variables, parameters and function calls in VS Code to see the type TypeScript has worked out. Do it before you guess, after you guess, and whenever an error confuses you.

## Read errors bottom-up

- "Type **X** is not assignable to type **Y**" means "you gave me X, I need Y."
- For multi-line errors, the **last** line is the most specific. Start there.
- Errors inside test files mean your types don't match how the code is used. Fix your code, not the test.

## Per lesson

1. **Predict before you run.** Write your guess at the top of each `predicts/` file. A wrong guess you then understand is worth more than ten right ones.
2. **Type the examples** into the Playground or a scratch file. Change one thing and see what the checker says.

## Per exercise and drill

- Get one error or test fixed at a time. `npm run types week-01 -- --watch` and `npm run week week-01` both re-run on save.
- Never reach for `any`, `@ts-ignore` or `as` to make an error go away. Those hide the lesson.
- 20-minute rule before peeking at `solutions/`.

## Using AI while studying

- **Do:** ask it to explain an error message, quiz you, or review code you already wrote.
- **Don't:** have it write exercise or drill solutions, or keep inline autocomplete on while you study.
