# Week 03 notes

Started: ____  Finished: ____

## Predictions

Your guesses go in the comment at the top of each file in `predicts/`.

**Score:** ___ / 7 correct

**The miss that taught me the most:**

## In my own words

**`type` vs `interface`, and when I'd pick each:**

**`extends` vs `&`, and what happens when they clash:**

**What `readonly` protects, and its three limits (shallow, erased, the property loophole):**

**Index signatures vs `Record<string, V>` vs `Record<SomeUnion, V>`:**

**Structural typing: why a `Card` fits where a `Goal` is expected, and why `Object.keys` gives `string[]`:**

## Gotchas that got me

-

## Homework answers

**1. What went wrong in each line of the original output:**

-

**1. Why `addGoal` still compiled after `Squad` was made readonly:**

**1. Why TypeScript couldn't tell a `Card` from a `Goal`:**

**1. What `welcome` can accept now:**

**1. Bugs the new types caught:**

-

**1. Bonus: why the key from `Object.keys` is a `string`, and my two fixes:**

**2. Repeated types, and how I'd build them on each other:**

**2. A function that changes what it's given:**

**2. A lookup table, and whether its keys are really fixed:**

**2. A parameter that asks for too much:**

**3. Why React state should be readonly:**

## Self-check

Answer from memory, out loud or in writing. Repeat after 7 days and after 30 days.

1. Name one thing only `type` can do and one thing only `interface` does.
2. `interface B extends A` and `type B = A & { ... }`: what's the difference when both sides define the same property with different types? Which one tells you sooner?
3. Why is `readonly players: Player[]` not enough to stop `squad.players.push(p)`? What would you write instead?
4. A function takes `readonly Player[]`. Can you pass it a normal `Player[]`? Can you pass a `readonly Player[]` to a function that takes `Player[]`? Why the difference?
5. What type do you get when you read `goals["Cam"]` from a `Record<string, number>`? What actually comes back at runtime if Cam isn't there, and how do you handle it?
6. What does `Record<Position, string>` check that `Record<string, string>` doesn't?
7. Why does `Object.keys` return `string[]` even for a `Record<Position, number>`? What do you loop over instead?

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
