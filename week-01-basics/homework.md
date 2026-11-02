# Week 01 homework

Do these after the exercises and drills are green.

## 1. Convert a JavaScript file to TypeScript

[`homework/convert-me.js`](homework/convert-me.js) is a small set of match utilities in plain JavaScript. It runs, but it has bugs. Converting it to TypeScript will expose most of them.

- [ ] Run it first, from the repo root: `node week-01-basics/homework/convert-me.js`. The demo match is `10-9` to the Ballers. Do the two printed lines look right?
- [ ] Copy it to `homework/convert-me.ts`. (Leave the `.js` file as it is, for comparison.)
- [ ] Define three types at the top: `RawMatch` (the input shape: what does `raw` look like?), `Match` (what `parseMatch` returns: what *should* the goal types be?) and `Player`. Read how each function uses its parameters to work out the properties.
- [ ] Annotate every parameter, and the return type of every exported function.
- [ ] Run `npm run types week-01` and fix every error **by fixing the code**, not by loosening the types. No `any`.
- [ ] Run it again with `node week-01-basics/homework/convert-me.ts`. Now are the two lines right?
- [ ] In `notes.md`, list every bug TypeScript found, in one line each.
- [ ] **Bonus:** there's at least one bug TypeScript *can't* find, because the types are all correct. Find it, explain it in `notes.md`, and fix it. (Hint: what happens to the array you pass into `topScorers`?)

## 2. Hover hunt in a real project

Open wcb-stats (or any TypeScript project from work).

- [ ] Hover over 10 variables or function calls you didn't write types for. Write down one inferred type that surprised you, and why TypeScript inferred it.
- [ ] Find one exported function with no return type annotation. Decide whether it should have one, and write down why.
- [ ] Search the project for `any`. Pick one and figure out what the real type should be. (You don't have to change it yet.)

## 3. Teach it back

- [ ] In `notes.md`, write 150 to 250 words titled "TypeScript doesn't run your code". Explain to a junior dev why a value typed as `number` can still turn out to be a string at runtime. Use a real example, like data coming back from an API. (This sets up week 7.)
