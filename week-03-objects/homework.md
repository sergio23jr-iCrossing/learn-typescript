# Week 03 homework

Do these after the exercises and drills are green.

## 1. Shape it, lock it, look it up

[`homework/squad-report.ts`](homework/squad-report.ts) prints a squad report for the stats page. Like last week, it has **zero type errors** and it's still wrong. This time the problems are copy-pasted types, a lookup table with a hole in it, data being changed behind your back, and two types TypeScript can't tell apart.

- [ ] Run it from the repo root: `node week-03-objects/homework/squad-report.ts`. Four of the eight lines are wrong. For each one, write down in `notes.md` what went wrong.
- [ ] **Shape it.** `Player`, `Keeper` and `Coach` repeat `id` and `name`. Add a `Person` interface and rebuild the other three on it: `extends` for `Player` and `Keeper` (a keeper is a player), and `&` for `Coach` (Lesson 1). While you're there, give `position` a `Position` literal union, and give `role` a literal union too (`"head"` or `"assistant"`). Run `npm run types week-03`. Which line of the demo data is an error now, and which wrong output line did it cause?
- [ ] **Look it up.** `KIT` is an index signature, so it accepts any position and any number of them. Change it to a `Record` keyed by `Position` (Lesson 3). What does TypeScript say now? Fix it.
- [ ] **Lock it.** Make `Squad` readonly: its `name`, and its list of players, all the way (Lesson 2). Run `npm run types week-03`. Does `addGoal` get an error? Explain in `notes.md` why not. Then make every property of `Player` readonly too, and run it again.
- [ ] Rewrite `addGoal` so it returns a new squad with a new player object, and doesn't change anything it was given (Lesson 2, "Changing things without changing them"). Run the file: are "before" and "after" different now?
- [ ] **Tell them apart.** `goalsToday(todaysCards, ...)` still compiles. Explain in `notes.md` why TypeScript can't catch it (Lesson 4). Then give `Goal` and `Card` a `kind` discriminant, fix the demo data, and look at what TypeScript says about that call. Fix the call.
- [ ] **Ask for less.** `welcome` takes a `Player | Coach`, but look at what it actually uses. Change its parameter to the smallest shape it needs (Lesson 4). What else could it welcome now?
- [ ] Run it again. Are all eight lines right?
- [ ] In `notes.md`, list every bug the new types caught, one line each.
- [ ] **Bonus:** write a `kitSummary()` function that returns one line per position, like `"GK: green"`, by looping over `Object.keys(KIT)`. Read the error. Why is the key a `string` and not a `Position`? Fix it two different ways.

## 2. Hunt in a real project

Open wcb-stats (or any TypeScript project from work).

- [ ] Find two types that repeat several of the same properties. Could one extend the other, or could both build on a shared base? Sketch the new version in `notes.md`.
- [ ] Find a function that changes something it was given: a `push`, `sort`, `splice` or `reverse` on a parameter, or an assignment to one of its properties. Is that on purpose? Would a `readonly` parameter type have flagged it?
- [ ] Find an object used as a lookup table: an index signature, a `Record`, or an untyped object literal. Is its set of keys really fixed? If it is, would `Record<SomeUnion, ...>` catch a missing key?
- [ ] Find a function whose parameter type is bigger than what it uses, like a whole `User` when it only reads `user.name`. Who else could call it if it asked for less?

## 3. Teach it back

- [ ] In `notes.md`, write 150 to 250 words titled "Why React state should be readonly". Explain to a junior dev what goes wrong with `state.players.push(newPlayer); setState(state);`. (Hint: React compares the old and new state with `Object.is`. What does it see when you pass back the same object?) Then show how `readonly` types catch that mistake, and what the update looks like without mutating anything.
