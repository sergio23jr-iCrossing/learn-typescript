# Week 03: Shaping objects

**By the end of this week you can:** choose between `type` and `interface`, build bigger object types out of smaller ones, stop code from changing data it shouldn't, type objects that are used as dictionaries, and predict when TypeScript will accept an object of a "different" type.

**Order:** Lesson (this file) → [Exercises](exercises/) → [Type drills](drills/) → [Homework](homework.md) → [Notes](notes.md)

**Optional reading, after the lesson:** TypeScript Handbook, [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html) (skip "Generic Object Types", which is week 4, except "The `ReadonlyArray` Type"); the "Differences Between Type Aliases and Interfaces" section of [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html); and "Starting out" in [Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html).

> **How to do the Predicts:** same as before. Write your guess in the comment at the top of each `predicts/` file *before* running anything, then run `npm run predict week-03-objects/predicts/1.1.ts` from the repo root (or `npm run predict predicts/1.1.ts` from inside this folder). Answers are at the [bottom of this file](#answers).

---

## Lesson 1: `type`, `interface`, and building on them

So far you've named every object shape with `type`:

```ts
type Player = {
  name: string;
  goals: number;
};
```

There's a second way to do the same thing, an **interface**:

```ts
interface Player {
  name: string;
  goals: number;
}
```

No `=`, and the shape follows the name directly. For describing an object, the two are interchangeable almost all the time: the same properties, the same `?` for optional ones, the same checks. You'll see both in every codebase, so you need to read both.

### What only `type` can do

An interface can only ever describe an object shape. A `type` can name **any** type:

```ts
type Result = "W" | "D" | "L";        // a literal union: no interface can do this
type Score = [number, number];        // a tuple
type MatchState = Scheduled | Live;   // a union of object types (week 2)
```

So every union you wrote last week *had* to be a `type`.

### What only `interface` does: merging

If you declare the same interface name twice in the same file, TypeScript doesn't complain. It quietly **merges** the two into one. This is called **declaration merging**. It exists so libraries can add properties to types that already exist (for example, adding your own fields to the browser's `Window`). In your own code it's usually just a surprise. Declaring the same `type` name twice is an error instead.

### 🔮 Predict 1.1

Which lines does the type checker flag, and what does Node print?

```ts
interface Player {
  name: string;
}

interface Player {
  goals: number;
}

const ana: Player = { name: "Ana" };
const ben: Player = { name: "Ben", goals: 2 };

type Club = { name: string };
type Club = { city: string };

console.log(ana, ben);
```

### Extending an interface: `extends`

Real types share a lot. Every player is a person, and every keeper is a player. Instead of repeating properties, build on what you have:

```ts
type Position = "GK" | "DF" | "MF" | "FW";

interface Person {
  id: string;
  name: string;
}

interface Player extends Person {
  position: Position;
  shirt: number;
}

interface Keeper extends Player {
  position: "GK";       // narrower than Position: allowed
  cleanSheets: number;
}
```

A `Player` has everything a `Person` has, plus `position` and `shirt`. A `Keeper` has all of that, plus `cleanSheets`, and its `position` can only be `"GK"`.

A few things to know:
- You can extend several at once: `interface Captain extends Player, Leader {}`.
- An interface can extend a `type`, as long as that type is an object shape.
- You can **narrow** a property while extending, like `position: "GK"` above, because `"GK"` is one of the `Position`s. You can't change it to something incompatible. `position: "ST"` would be an error: *Interface 'Striker' incorrectly extends interface 'Player'.*

### Combining types: intersections (`&`)

The `type` version of extending is an **intersection**:

```ts
type Person = { id: string; name: string };
type Player = Person & { position: Position; shirt: number };
```

Read `A & B` as "has everything in A **and** everything in B." The reference solution for week 2's homework uses it to avoid repeating `home` and `away` in every member of a union:

```ts
type Teams = { home: string; away: string };
type ScheduledMatch = Teams & { status: "scheduled"; kickoff: string };
type FinishedMatch = Teams & { status: "finished"; homeGoals: number; awayGoals: number };
```

Unlike `extends`, `&` works with any types, not just object shapes, so you can combine it with unions too.

### When both sides have the same property

`extends` and `&` mostly do the same job. They behave very differently when the two sides disagree about a property's type.

### 🔮 Predict 1.2

Which lines are flagged? Hover over `id` on the `kim` line: what type does TypeScript expect there? And what does Node print?

```ts
type Person = { id: string; name: string };

interface Player extends Person {
  id: number;
  goals: number;
}

type Keeper = Person & { id: number; saves: number };

const kim: Keeper = { id: 7, name: "Kim", saves: 4 };

console.log(kim.id);
```

### So which one should you use?

- **Anything that isn't a plain object shape** (unions, literal unions, tuples): `type`. There's no choice.
- **Object shapes:** either works. The Handbook's own rule of thumb is "use `interface` until you need a feature of `type`." Plenty of React codebases use `type` for everything instead. What matters most is being consistent within a project.
- `interface ... extends` has one real advantage: it checks for clashes when you *declare* the type (Predict 1.2). An intersection with a clash only fails later, at some confusing line where you use it.

This repo keeps using `type` by default, and `interface` when you're building one shape on top of another. The exercises tell you when it matters.

---

## Lesson 2: `readonly`

Twice now, tests have had to check that your code didn't change data it was given: the `.sort()` bug in week 1's homework, and "never change the state you were given" in week 2's match feed. Both times the *tests* caught it. This lesson makes the *type checker* catch it instead.

### `readonly` properties

Put `readonly` before a property name and TypeScript won't let you assign to it after the object is created:

```ts
type Fixture = {
  readonly home: string;
  readonly away: string;
  kickoff: string;          // this one can still change
};

const f: Fixture = { home: "Ballers", away: "Bulls", kickoff: "19:30" };
f.kickoff = "20:00";        // ✅
f.home = "Fire";            // ❌ Cannot assign to 'home' because it is a read-only property.
```

### `readonly` arrays

An array has its own version: `readonly Player[]` (you'll also see it written `ReadonlyArray<Player>`, which means the same thing). A readonly array has no methods that change it: no `push`, `pop`, `splice`, `sort` or `reverse`, and no assigning to an index. Everything that returns a *new* array still works: `map`, `filter`, `slice`, `concat`, `find`, spreading.

That makes it perfect for parameters:

```ts
function topScorers(players: readonly Player[]): Player[] {
  players.sort((a, b) => b.goals - a.goals);           // ❌ Property 'sort' does not exist on type 'readonly Player[]'.
  return [...players].sort((a, b) => b.goals - a.goals); // ✅ sort a copy
}
```

A `readonly` parameter is a promise to the caller: "I won't change your array." Callers can still pass a normal array, because a mutable array can do everything a readonly one can. The other direction doesn't work: you can't pass a `readonly` array where a mutable one is expected, because that function might `push` to it. That's why `as const` on `lineup` in week 2's drill d01 caused a different error: it made the array `readonly`, and `LineupEntry[]` is mutable.

### `readonly` is shallow

`readonly` only protects the one property or array it's written on, not what's inside it:

```ts
type Squad = {
  readonly name: string;
  readonly players: Player[];   // you can't replace the array... but you CAN push to it
};
```

To lock the array too, it has to be `readonly players: readonly Player[]`. And even then, each `Player` object inside can still be changed unless *its* properties are `readonly`.

### 🔮 Predict 2.1

Which lines are flagged? And what does Node print? (Careful: think about which array `lineup` points to.)

```ts
type Squad = {
  readonly name: string;
  readonly players: string[];
};

const squad: Squad = { name: "Ballers", players: ["Ana", "Ben"] };

squad.name = "Bulls";
squad.players.push("Cam");
squad.players = ["Dee"];

const lineup: readonly string[] = squad.players;
lineup.push("Eve");
lineup[0] = "Fay";

console.log(squad);
```

### `readonly` is a promise about one path to the data

Like every type, `readonly` is erased before the code runs. Node has no idea it was there. (If you need protection at runtime, `Object.freeze` exists, and it's shallow too.)

There's a second limit, and it's a real hole. `readonly` says "you can't change this *through this type*." It doesn't stop someone else from holding the same object under a type without `readonly`.

### 🔮 Predict 2.2

Which lines are flagged, and what does Node print?

```ts
type LockedStats = { readonly goals: number };
type Stats = { goals: number };

const locked: LockedStats = { goals: 3 };
const open: Stats = locked;
open.goals = 99;

const names: readonly string[] = ["Ana", "Ben"];
const copy: string[] = names;

function addGoal(stats: Stats) {
  stats.goals += 1;
}
addGoal(locked);

console.log(locked.goals);
```

### Changing things without changing them

So how do you "update" a readonly object? You don't. You build a new one, which is exactly what React state needs:

```ts
const scored = { ...player, goals: player.goals + 1 };       // a new object
const bigger = [...squad.players, newPlayer];                 // a new array
const smaller = squad.players.filter((p) => p.id !== id);     // a new array
const updated = squad.players.map((p) => (p.id === id ? { ...p, goals: p.goals + 1 } : p));
```

You did this in week 2's `applyEvent`. `readonly` just makes TypeScript hold you to it.

(One more you'll meet properly in week 5: `as const` makes an object readonly *all the way down*, and keeps its literal types.)

---

## Lesson 3: Dictionaries: index signatures and `Record`

Some objects aren't really "a thing with properties." They're lookup tables: goals by player name, players by id. You don't know the keys in advance.

### Index signatures

```ts
type GoalsByPlayer = { [player: string]: number };

const goals: GoalsByPlayer = { Ana: 3, Ben: 1 };
goals.Cam = 2;          // ✅ any string key is allowed
goals.Dee = "two";      // ❌ Type 'string' is not assignable to type 'number'.
```

Read `[player: string]: number` as "any string key, and every value is a number." The word `player` is just a label to make it readable. It could be `key` or `name`.

### 🔮 Predict 3.1

No type errors here. What's the type of `cam`? What does Node print?

```ts
const goals: { [player: string]: number } = { Ana: 3, Ben: 1 };

const cam = goals["Cam"];
const total = goals.Ana + goals.Cam;

console.log(cam);
console.log(total);
console.log(cam.toFixed(1));
```

### Reading from a dictionary

That's the big gotcha of index signatures: **TypeScript assumes every key you read exists.** So when a key might be missing, handle it yourself:

```ts
const camGoals = goals["Cam"] ?? 0;            // the usual fix
if ("Cam" in goals) { /* ... */ }              // or check first
```

The same thing happens with arrays: `players[10]` has the type `Player`, even if there are only three players. There's a compiler setting, `noUncheckedIndexedAccess`, that adds `| undefined` to every one of these reads. It's off in this repo for now; week 10 is about settings like that.

One more rule: if you mix fixed properties with an index signature, every fixed property has to fit the index signature too. `{ [key: string]: number; team: string }` is an error, because `team` would be a string key with a non-number value.

### `Record`

`Record<Keys, Value>` is a shorter way to write the same thing:

```ts
type GoalsByPlayer = Record<string, number>;   // same as { [player: string]: number }
```

(The `< >` means `Record` is generic: a type that takes other types as inputs. That's week 4. For now, read it as "a record with these keys and these values.")

`Record` really earns its keep when the keys are a **literal union**. Then it's not an open dictionary any more. It's an object with exactly those keys, all required:

```ts
type Position = "GK" | "DF" | "MF" | "FW";

const kitNumbers: Record<Position, number[]> = {
  GK: [1],
  DF: [2, 3, 4, 5],
  MF: [6, 8],
  FW: [9, 11],
};
```

Forget a position and it's an error. That's exhaustiveness for *data*, like `assertNever` is for a `switch`. It also gives you a tidy alternative to some switches:

```ts
const POINTS: Record<Result, number> = { W: 3, D: 1, L: 0 };

function pointsFor(result: Result): number {
  return POINTS[result];
}
```

Add a fourth `Result` and TypeScript points straight at the table.

### 🔮 Predict 3.2

Which lines are flagged? What does Node print? And what's the type of `loose.FW`?

```ts
type Position = "GK" | "DF" | "MF" | "FW";

const squadSize: Record<Position, number> = { GK: 2, DF: 6, MF: 6 };
const kitColor: Record<Position, string> = { GK: "green", DF: "red", MF: "red", FW: "red", SUB: "grey" };
const loose: Record<string, number> = { GK: 2, SUB: 5 };

console.log(squadSize.FW, loose.FW);
```

### Looping over a `Record`

`Object.keys(obj)` gives you `string[]`, and `Object.entries(obj)` gives `[string, Value][]`, **even for a `Record<Position, ...>`**. So this doesn't compile:

```ts
for (const key of Object.keys(kitNumbers)) {
  kitNumbers[key];   // ❌ Element implicitly has an 'any' type because expression of type 'string'
}                    //    can't be used to index type 'Record<Position, number[]>'.
```

Why `string` and not `Position`? That's Lesson 4. The usual fixes:

```ts
const POSITIONS: Position[] = ["GK", "DF", "MF", "FW"];
for (const pos of POSITIONS) kitNumbers[pos];                     // loop over the keys you know

for (const [pos, numbers] of Object.entries(kitNumbers)) { ... }  // or use entries when a string key is fine
```

### `Record` or `Map`?

Week 1's standings used a `Map`. Both are lookup tables. The differences that matter:
- `map.get(key)` returns `Value | undefined`, so TypeScript makes you handle a missing key. A dictionary read doesn't (Predict 3.1).
- Plain objects are what JSON gives you, so **API responses** are objects, not Maps.
- A `Record` with literal-union keys checks that every key is there. A `Map` can't.

Rule of thumb: a fixed set of keys, or data that came from (or goes to) JSON → `Record`. A lookup you build up inside your own code → a `Map` is great.

---

## Lesson 4: Structural typing, revisited

Week 1 introduced the idea: TypeScript compares objects by their **shape**, not their name. An object with extra properties still fits, except when you write an object literal directly where a type is expected (the excess property check). This week, the consequences.

### Same shape, same type

```ts
type Goal = { minute: number; player: string };
type Card = { minute: number; player: string };
```

To TypeScript, these are the same type. The names are just labels. So nothing stops you passing a list of bookings to a function that counts goals. If two things should never be mixed up, give them different shapes. Last week's tool does exactly that: a discriminant like `kind: "goal"` / `kind: "card"`.

### More is fine: ask for the smallest shape you need

An object with *more* properties fits wherever fewer are needed. A `Keeper` works anywhere a `Player` or `Person` is expected. That's not because of `extends`. `extends` and `&` just produce a shape with more properties, and *any* object with those properties qualifies, whether anyone declared a relationship or not.

That gives you a design rule: **a function should ask for the smallest shape it actually uses.**

```ts
function initials(person: { name: string }): string {
  return person.name.split(" ").map((word) => word[0]).join("");
}

initials(keeper);                      // ✅ a Keeper has a name
initials(coach);                       // ✅ so does a coach
initials({ name: "Windy City" });      // ✅ so does this
```

If `initials` asked for a `Player`, it couldn't be used for coaches, even though it never looks at `position` or `shirt`.

### Why `Object.keys` gives you `string[]`

Since an object can always have more properties than its type lists, TypeScript can't promise a `Record<Position, number>` has *only* those four keys at runtime:

```ts
const fromApi = { GK: 2, DF: 6, MF: 6, FW: 4, SUB: 5 };
const sizes: Record<Position, number> = fromApi;   // ✅ it has all four positions...
Object.keys(sizes);                                  // ...but this gives five keys at runtime
```

So `Object.keys` honestly returns `string[]`. The same reasoning explains Predict 2.2's loophole: TypeScript only checks that the *shape* fits.

### 🔮 Predict 4.1

Which lines are flagged? What does Node print? And what's the type of `keys`?

```ts
type Goal = { minute: number; player: string };
type Card = { minute: number; player: string };

function logGoal(goal: Goal) {
  console.log(`⚽ ${goal.player} ${goal.minute}'`);
}

const booking: Card = { minute: 30, player: "Ben" };
logGoal(booking);

const save = { minute: 12, player: "Kim", saved: true };
logGoal(save);

logGoal({ minute: 50, player: "Ana", assist: "Ben" });

const keys = Object.keys(save);
console.log(keys);
```

---

## Recap

- **`type` and `interface`** both describe object shapes, and are interchangeable for that almost all the time. Only `type` can name unions, literal unions and tuples. Only `interface` merges when declared twice.
- **`extends`** builds one interface on another. **`&`** (an intersection) does the same for types: "everything in A and everything in B." When the two sides disagree about a property, `extends` errors at the declaration, but `&` silently makes that property `never`.
- **`readonly`** stops assignment to a property, and `readonly T[]` removes every method that changes an array. It's **shallow**, erased at runtime, and readonly *properties* don't stop an object from being passed as a mutable type. Update by building new objects and arrays (spread, `map`, `filter`).
- **Index signatures** (`{ [key: string]: number }`) and **`Record<string, number>`** type dictionaries. Reading a key gives `number`, not `number | undefined`, so handle missing keys yourself (`?? 0`).
- **`Record<LiteralUnion, V>`** requires exactly those keys: exhaustiveness for data. `Object.keys` still returns `string[]`, so loop over a list of the keys you know.
- **Structural typing:** the same shape means the same type, and more properties are always fine (outside fresh object literals). Use a discriminant when two shapes must not be mixed up, and have functions ask for the smallest shape they need.

**Next:** [exercises/](exercises/).

---

## Answers

Only read these after you've written your predictions down.

**1.1**: Three errors.
- `ana`: *Property 'goals' is missing in type '{ name: string; }' but required in type 'Player'.* The two `Player` interfaces merged into one with both `name` and `goals`, so `goals` is required.
- Both `Club` lines: *Duplicate identifier 'Club'.* A `type` can't be declared twice, so TypeScript flags both declarations.

Node prints `{ name: 'Ana' } { name: 'Ben', goals: 2 }`. The types are erased, so Node never knew `ana` was missing anything.

**1.2**: Two errors, in two very different places.
- The `interface Player` line: *Interface 'Player' incorrectly extends interface 'Person'. Types of property 'id' are incompatible. Type 'number' is not assignable to type 'string'.* `extends` checks the clash right where you declare the type. (TypeScript calls `Person` an "interface" in that message even though it's a `type`. It means "the shape you're extending.")
- **The `type Keeper` line is not flagged.** An intersection can't fail. `id` has to be a `string` **and** a `number` at once, and since no value is both, its type quietly becomes **`never`**. That's the type you'll see when you hover over `id` on the `kim` line.
- The `kim` line: *Type 'number' is not assignable to type 'never'.* The real mistake was in `Keeper`, but the error shows up where you use it, in terms that don't explain much. That's why the "never" in an error message is a clue: two of your types contradict each other (week 2, Lesson 4).

Node prints `7`.

**2.1**: Four errors.
- `squad.name = "Bulls"`: *Cannot assign to 'name' because it is a read-only property.*
- `squad.players.push("Cam")` is **not** flagged. `players` is readonly, but the array inside it isn't. That's shallowness.
- `squad.players = ["Dee"]`: *Cannot assign to 'players' because it is a read-only property.* Replacing the array is what `readonly` on the property forbids.
- `lineup.push("Eve")`: *Property 'push' does not exist on type 'readonly string[]'.*
- `lineup[0] = "Fay"`: *Index signature in type 'readonly string[]' only permits reading.*

Node prints `{ name: 'Bulls', players: [ 'Fay', 'Eve' ] }`. Every flagged line still ran, because types are erased. Step by step: `push` made the list `Ana, Ben, Cam`, then the next line replaced it with a new array `["Dee"]`. `lineup` points to that new array, so `push("Eve")` gave `["Dee", "Eve"]`, and `lineup[0] = "Fay"` changed `Dee` to `Fay`. And since `lineup` and `squad.players` are the same array, the squad shows the change. Two names for one array is exactly how mutation bugs spread.

**2.2**: One error, on `const copy: string[] = names`: *The type 'readonly string[]' is 'readonly' and cannot be assigned to the mutable type 'string[]'.* Readonly **arrays** are protected.

Readonly **properties** aren't. `const open: Stats = locked` and `addGoal(locked)` both compile, because the shapes match: both have a numeric `goals`. TypeScript doesn't count `readonly` when it compares object shapes.

Node prints `100`. `open` and `locked` are the same object, so `open.goals = 99` changed it, and `addGoal` added one more. `readonly` protected one path to the data, and the code simply took another. In practice this is rare, because it needs a mutable type for the same data. But it's why you shouldn't treat `readonly` as a guarantee.

**3.1**: No type errors. The type of `cam` is **`number`**, not `number | undefined`.

Node prints `undefined`, then `NaN` (`3 + undefined`), then crashes: *TypeError: Cannot read properties of undefined (reading 'toFixed').* TypeScript believed every key exists, so it let you call a number method on a missing value. `goals["Cam"] ?? 0` would have avoided both the `NaN` and the crash.

**3.2**: Two errors.
- `squadSize`: *Property 'FW' is missing in type '{ GK: number; DF: number; MF: number; }' but required in type 'Record<Position, number>'.* Every key in the union is required.
- `kitColor`: *Object literal may only specify known properties, and 'SUB' does not exist in type 'Record<Position, string>'.* The excess property check, because only the four positions are allowed.
- `loose` is fine: `Record<string, number>` accepts any string key.

Node prints `undefined undefined`. The type of `loose.FW` is `number`: same gotcha as 3.1, because `Record<string, number>` is an index signature.

**4.1**: One error, on the last `logGoal` call: *Object literal may only specify known properties, and 'assist' does not exist in type 'Goal'.* It's the only *fresh* object literal, so it's the only place the excess property check applies.
- `logGoal(booking)` compiles: a `Card` has exactly the same shape as a `Goal`. TypeScript can't tell them apart, and the bug (logging a booking as a goal) goes straight through.
- `logGoal(save)` compiles: `save` has everything a `Goal` needs, and its extra `saved` is fine, because it was created first and passed in through a variable.

Node prints `⚽ Ben 30'`, `⚽ Kim 12'` and `⚽ Ana 50'`, then `[ 'minute', 'player', 'saved' ]`. The type of `keys` is **`string[]`**, and the runtime value shows why: `save` has a key that `Goal` doesn't know about.
