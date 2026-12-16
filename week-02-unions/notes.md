# Week 02 notes

Started: ____  Finished: 12/16

## Predictions

Your guesses go in the comment at the top of each file in `predicts/`.

**Score:** ___ / 7 correct

**The miss that taught me the most:**

## In my own words

**What you can do with a union, and why:**

**How narrowing works (and the two traps: `typeof null` and truthiness):**

**Discriminated unions, and how `assertNever` catches a missing case:**

**`any` vs `unknown` vs `never`:**

## Gotchas that got me

-

## Homework answers

**1. What went wrong in each line of the original output:**

- Originally Match was full of optional keys meaning that not all the info that was needed was aviable for each status

**1. Why `scoreLine` broke, and what it should accept:**
- After fixing Match scoreLine broke becuase it could accept any status object and not all have home and away goals. it should have a switch case allowing all possible status to render the correct info

**1. Why the fallback line in `renderCard` got a `never` error:**

**1. Bugs the new type caught:**

-

**1. Bonus: the function TypeScript didn't warn about, and why:**

**2. The type I'd turn into a discriminated union (before and after):**

**2. The switch or if chain, and whether it would catch a new value:**

**2. Data from outside the code, its type, and what could go wrong:**

**3. Make impossible states impossible:**

## Self-check

Answer from memory, out loud or in writing. Repeat after 7 days and after 30 days.

1. With a value of type `string | number`, what can you do with it before narrowing? Why only that?
2. Why does `let r = "W"` fail where a `Result` is expected, when `const r = "W"` works? Give two ways to fix the `let` version.
3. Name five ways to narrow a union. Which one tells a `number` from a `number[]`?
4. Why is `if (value)` risky when `value` is `number | null`? What would you write instead?
5. What makes a union "discriminated"? What does checking the discriminant let you do?
6. How does `assertNever` work? Why does it stop compiling when someone adds a new member to the union?
7. `any` and `unknown` both accept any value. What's the difference, and which one should the result of `JSON.parse` get?

| Review | Date | All 7 answered confidently? |
| --- | --- | --- |
| End of week | | |
| +7 days | | |
| +30 days | | |

## Done when

- [ ] All 7 Predicts guessed before running, every miss explained
- [ ] Exercises 01–04: tests pass **and** no type errors
- [ ] Drills d01–d05: no type errors
- [ ] Homework 1–3 done
- [ ] Self-check answered from memory
- [ ] Committed and pushed
