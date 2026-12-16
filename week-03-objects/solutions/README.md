# Week 03 reference solutions

⚠️ Only open these after 20 minutes of honest struggle. Read just the part you need, close the file, then write it yourself.

Your version doesn't need to match. If the tests pass, `npm run types week-03` is clean, and you can explain every line, you're done.

A few places where there's more than one good answer:

- **`interface` or `type`** for object shapes: the exercises ask for one or the other so you practice both, but for your own code either is fine.
- **`Record<string, number>` or `{ [player: string]: number }`**: exactly the same type.
- **`combine` in exercise 4**: the solution loops over a list of stat names, but writing out `{ goals: a.goals + b.goals, ... }` by hand is just as good, and arguably clearer for three keys.
- **The homework**: the solution makes every property readonly. Making only what the lesson needs readonly is fine too, as long as `addGoal` can't change a player.
