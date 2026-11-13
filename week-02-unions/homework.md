# Week 02 homework

Do these after the exercises and drills are green.

## 1. Make impossible states impossible

[`homework/match-card.ts`](homework/match-card.ts) renders match cards for a stats page. Unlike last week's file, it's already TypeScript, and it has **zero type errors**. It's still wrong, because its `Match` type is a bag of optional properties (Lesson 3).

- [ ] Run it from the repo root: `node week-02-unions/homework/match-card.ts`. Only one of the six lines is fully right. For each wrong line, write down in `notes.md` what went wrong.
- [ ] Replace `Match` with a discriminated union, with one member per status. Every member has `home` and `away`, plus exactly what its status needs, and nothing optional. (Repeat `home` and `away` in each member. There's a shorter way, but that's week 3.)
- [ ] Run `npm run types week-02`. Now the demo data at the bottom is full of errors. Each one is a bug the old type let through. Fix each piece of data the way it was obviously meant to be. For any where the intent *isn't* obvious, make a decision and write a one-line comment explaining it.
- [ ] Errors show up in two places in the functions too. Before you fix them, explain each one in `notes.md`:
  - `scoreLine` can't read the goals any more. Which matches *should* it accept? (Hint: you can give each member of the union its own name, like `type LiveMatch = { ... }`, and then use those names in a parameter type.)
  - The last line of `renderCard`, the fallback, now has an error mentioning `never`. Why?
- [ ] Rewrite `renderCard` as a `switch` with `assertNever`. Do you still need the fallback line? Do you still need `?? 0`?
- [ ] Run it again. Are all six lines right now?
- [ ] In `notes.md`, list every bug the new type caught, one line each.
- [ ] **Bonus:** add a fifth status, `"abandoned"`, with a `minute` and a `reason`, and add one abandoned match to the demo. *Before* changing any function, run `npm run types week-02` and look at where the errors are. Some functions get no error, and one of those now gives the wrong answer for abandoned matches. Which one, and why didn't TypeScript warn you? Fix it so it *would* warn you next time a status is added.

## 2. Hunt in a real project

Open wcb-stats (or any TypeScript project from work).

- [ ] Find a type with several optional properties, or a set of booleans like `isLoading` / `isError`, that's really describing a few distinct states. Sketch it as a discriminated union in `notes.md`. Which impossible states did the old shape allow?
- [ ] Find a `switch` or `if` chain over a status, type or kind field. If someone added a new value tomorrow, would TypeScript point at this code? If not, what would you change?
- [ ] Find one place where data comes in from outside the code: `fetch`, `JSON.parse`, `localStorage`, a form. What's its type: `any`, a specific type someone wrote, or `unknown`? What could go wrong at runtime? (Don't change it yet. That's week 7.)

## 3. Teach it back

- [ ] In `notes.md`, write 150 to 250 words titled "Make impossible states impossible". Explain to a junior dev why `{ isLoading: boolean; error?: string; data?: Player[] }` is riskier than a discriminated union for data fetching in a React component. Name at least two impossible states the first shape allows, and show what the component's rendering code looks like with the discriminated union.
