# Week 02: Unions and narrowing

**By the end of this week you can:** model values that can be "one of several things," make TypeScript prove which one you have before you use it, design state types where impossible combinations can't even be written, and choose between `any`, `unknown` and `never`.

**Order:** Lesson (this file) → [Exercises](exercises/) → [Type drills](drills/) → [Homework](homework.md) → [Notes](notes.md)

**Optional reading, after the lesson:** TypeScript Handbook, [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) from "Union Types" through "Literal Types", plus "null and undefined"; [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) (skip "Using type predicates" and "Assertion functions", which are week 7); and the "Other Types to Know About" section of [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html).

> **How to do the Predicts:** same as last week. Write your guess in the comment at the top of each `predicts/` file *before* running anything, then run `npm run predict week-02-unions/predicts/1.1.ts` from the repo root (or `npm run predict predicts/1.1.ts` from inside this folder). Answers are at the [bottom of this file](#answers).

---

## Lesson 1: Union types

You've already met `|` a few times: `(string | number)[]` in Predict 2.1, `number | undefined` for optional properties, and `number | "n/a"` in Predict 4.2. This week it gets a proper introduction.

A **union type** is a value that can be one of several types:

```ts
let id: string | number;
id = "ana-01";   // fine
id = 7;          // fine
id = true;       // ❌ Type 'boolean' is not assignable to type 'string | number'.
```

Read `|` as "or." Each type in the union is called a **member**.

### Literal unions: "one of these exact values"

Last week you saw that `const team = "Ballers"` has the **literal type** `"Ballers"`. A literal type on its own isn't very useful. A union of them is one of the most useful things in TypeScript:

```ts
type Result = "W" | "D" | "L";
type Position = "GK" | "DF" | "MF" | "FW";
type CardColor = "yellow" | "red";
```

A `Result` can only be one of those three strings. Typos and made-up values become type errors, and VS Code autocompletes the allowed values for you.

**Literal union or plain `string`?** You hit this choice in Exercise 1 last week. Use a literal union when the full list of values is **known and small**, and you want typos caught. Use `string` when the values are open-ended (names, cities) or the spec says "text," like Exercise 1 did. A literal union that's missing a value is worse than `string`, because it rejects data that's actually valid. That's what `"DF"` ran into.

### The widening gotcha

Remember `let` vs `const` from last week? It matters a lot more now:

```ts
function pointsFor(result: Result) { /* ... */ }

const r1 = "W";
pointsFor(r1);   // ✅ r1 is "W", which is a Result

let r2 = "W";
pointsFor(r2);   // ❌ r2 is string, and not every string is a Result
```

`let r2 = "W"` widens to `string`, because you could reassign it to any text later. TypeScript can't promise a `string` is one of the three allowed values, so it refuses. The fixes are to use `const`, or to annotate the variable: `let r2: Result = "W"`.

### 🔮 Predict 1.1

Which calls does the type checker flag, and what does Node print? Also: what return type does TypeScript infer for `pointsFor`?

```ts
type Result = "W" | "D" | "L";

function pointsFor(result: Result) {
  if (result === "W") return 3;
  if (result === "D") return 1;
  return 0;
}

const a = "W";
let b = "D";
const c: string = "L";

console.log(pointsFor(a));
console.log(pointsFor(b));
console.log(pointsFor(c));
console.log(pointsFor("w"));
```

### What you can do with a union

Here's the rule that drives the rest of this week:

> **With a union, you can only use what every member supports.**

```ts
function show(value: string | number) {
  value.toString();      // ✅ strings and numbers both have toString()
  value.toUpperCase();   // ❌ numbers don't have toUpperCase()
}
```

TypeScript doesn't know *which* member `value` is on a given call, so it only allows what's safe for all of them. To use string-only methods, you first have to prove that `value` is a string. That's narrowing, in Lesson 2.

### 🔮 Predict 1.2

Which line is flagged, and what does Node print?

```ts
function shout(value: string | number) {
  console.log(value.toString());
  console.log(value.toUpperCase());
}

shout("ana");
shout(7);
```

### `null` and `undefined` are union members too

With `strict` mode on (it is, in this repo), `null` and `undefined` aren't allowed anywhere unless the type says so. When something might be missing, its type is a union:

```ts
const top = players.find((p) => p.goals > 20);   // Player | undefined
```

You met this in drill d02: `.find()` returns `undefined` when nothing matches, so TypeScript made you handle that case. Optional properties (`assists?: number`) and optional parameters work the same way: reading them gives `number | undefined`.

This is the single biggest bug-catcher in TypeScript. "Cannot read properties of undefined" is the most common JavaScript crash there is, and `strict` mode turns almost all of them into type errors.

---

## Lesson 2: Narrowing

**Narrowing** is how you go from "this could be several things" to "here, it's definitely this one." You write an ordinary JavaScript check, and TypeScript reads it too:

```ts
function shout(value: string | number) {
  if (typeof value === "string") {
    return value.toUpperCase();   // here, value is string
  }
  return value.toFixed(1);        // here, value is number
}
```

Inside the `if`, TypeScript knows `value` is a `string`. After the `if` returns, the only thing left is `number`. Hover over `value` on each line to watch its type change.

TypeScript follows every `if`, `return`, `switch` and `throw` to work out what's possible on each line. That's called **control flow analysis**. You already relied on it in Exercise 4 last week:

```ts
let row = rows.get(team);   // TableRow | undefined
if (!row) {
  row = blankRow(team);
}
return row;                 // TableRow: the if took care of undefined
```

Here are the checks TypeScript understands.

### `typeof`

```ts
typeof value === "string"     // also: "number", "boolean", "undefined", "function", "object"
```

Use it for primitive types. **Gotcha:** `typeof null` is `"object"`. That's a famous JavaScript mistake from 1995 that can never be fixed, and TypeScript models it faithfully. So `typeof x === "object"` does not rule out `null`.

### Truthiness

```ts
if (value) { /* value isn't null, undefined, 0, "", false or NaN */ }
```

A plain `if (value)` removes `null` and `undefined` from the type. It's handy, but it also throws away `0` and `""`, which are often real data. A player with 0 goals has a value. An empty name is still a string.

That's also the difference between `??` and `||`:

```ts
player.assists || 5   // 0 becomes 5 (a bug, if 0 was a real value)
player.assists ?? 5   // only null or undefined become 5
```

Reach for `??` and explicit `=== undefined` / `=== null` checks when 0 or `""` could be real values.

### Equality

```ts
if (result === "W") { /* result is "W" */ }
if (value === null) { /* value is null */ }
if (value != null)  { /* value is neither null nor undefined */ }
```

Comparing with `===` narrows to the exact value. One useful exception to "always use `===`": `x != null` (two equals signs) removes both `null` and `undefined` in one check.

### `in`

```ts
type Player = { name: string; goals: number };
type Keeper = { name: string; saves: number };

if ("saves" in person) { /* person is Keeper */ }
```

`"prop" in obj` checks whether an object has that property, and TypeScript narrows to the members that have it.

### `Array.isArray`

```ts
function total(goals: number | number[]) {
  if (Array.isArray(goals)) return goals.reduce((a, b) => a + b, 0);   // number[]
  return goals;                                                       // number
}
```

`typeof` can't tell you this one: `typeof [1, 2]` is `"object"`.

### Early returns

You don't need an `else`. Once a branch returns or throws, TypeScript removes that case for the rest of the function:

```ts
function label(name: string | undefined) {
  if (name === undefined) return "Unknown";
  return name.toUpperCase();   // name is string from here on
}
```

This "guard clause" style keeps the happy path flat, and it's how most real code narrows.

### 🔮 Predict 2.1

No type errors here. What does Node print for each call? And what's the type of `value` on the `return "nothing"` line?

```ts
function describe(value: string | number | null) {
  if (typeof value === "object") {
    return "nothing";
  }
  if (!value) {
    return "empty";
  }
  return `got ${value}`;
}

console.log(describe(null));
console.log(describe("Ana"));
console.log(describe(""));
console.log(describe(0));
console.log(describe(3));
```

### 🔮 Predict 2.2

Write down the type of the variable on each marked line (A to E). Nothing to run for this one.

```ts
type Player = { name: string; goals: number; assists?: number };
type Keeper = { name: string; saves: number };

function stat(person: Player | Keeper, goals: number | number[] | undefined) {
  if ("saves" in person) {
    person; // A
  } else {
    person; // B
  }

  if (goals === undefined) return;
  goals; // C

  if (Array.isArray(goals)) {
    goals; // D
  } else {
    goals; // E
  }
}
```

---

## Lesson 3: Discriminated unions

This is the most useful pattern of the week, and you'll use it in React constantly.

### The problem: a bag of optional properties

Say a match can be scheduled, live or finished. A first attempt usually looks like this:

```ts
type Match = {
  status: string;
  kickoff?: string;   // only when scheduled
  minute?: number;    // only when live
  score?: [number, number];   // only when live or finished
};
```

It compiles, but it allows nonsense:

```ts
const m1: Match = { status: "finished" };                          // finished, with no score?
const m2: Match = { status: "scheduled", score: [2, 1] };           // scheduled, with a score?
const m3: Match = { status: "Live", minute: 67, score: [1, 0] };     // "Live" isn't a status we handle
```

And every time you read `match.score`, you have to check for `undefined`, even in places where you *know* the match is finished. The comments know the rules. The type doesn't.

### The fix: one object type per state

```ts
type MatchState =
  | { status: "scheduled"; kickoff: string }
  | { status: "live"; minute: number; score: [number, number] }
  | { status: "finished"; score: [number, number] };
```

(The leading `|` is optional. It just lines the members up nicely.)

Each member has the same property, `status`, with a different **literal** type. That shared property is called the **discriminant**, and this whole pattern is called a **discriminated union** (you'll also see "tagged union").

Now the rules live in the type:

- A finished match **must** have a score. A scheduled one **can't** have one.
- `status` can only be one of the three exact strings.
- Once you check `status`, TypeScript knows exactly which properties exist:

```ts
function label(match: MatchState): string {
  if (match.status === "scheduled") {
    return `Kickoff ${match.kickoff}`;   // match is the scheduled member
  }
  const [home, away] = match.score;      // live or finished: both have a score
  return `${home}-${away}`;
}
```

This idea is often summed up as **"make impossible states impossible."** If a combination shouldn't exist, design the type so it can't be written.

### 🔮 Predict 3.1

Which lines are flagged, and what does Node print?

```ts
type MatchState =
  | { status: "scheduled"; kickoff: string }
  | { status: "live"; minute: number; score: [number, number] }
  | { status: "finished"; score: [number, number] };

function label(match: MatchState): string {
  const [home, away] = match.score;
  if (match.status === "scheduled") return `Kickoff ${match.kickoff}`;
  if (match.status === "live") return `${match.minute}' ${home}-${away}`;
  return `FT ${home}-${away}`;
}

const upcoming: MatchState = { status: "scheduled", kickoff: "19:30", score: [0, 0] };

console.log(label({ status: "live", minute: 67, score: [2, 1] }));
```

### `switch` works the same way

With three or more members, a `switch` on the discriminant reads better than a chain of `if`s:

```ts
function label(match: MatchState): string {
  switch (match.status) {
    case "scheduled":
      return `Kickoff ${match.kickoff}`;
    case "live":
      return `${match.minute}' ${match.score[0]}-${match.score[1]}`;
    case "finished":
      return `FT ${match.score[0]}-${match.score[1]}`;
  }
}
```

Each `case` narrows `match` to one member.

### Exhaustiveness: what happens when you add a state?

Real types grow. Six months from now someone adds `{ status: "postponed"; reason: string }`. Which of the 30 functions that switch on `status` now need a new case?

You want the type checker to tell you, and there are two ways to make it.

**1. Annotate the return type.** If the `switch` doesn't cover every case, the function can reach its end without returning. With `: string` declared, TypeScript reports that. (That's another reason for last week's "annotate exported return types" rule.)

**2. Use `never` in a `default` case.** This is the standard trick:

```ts
function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

function label(match: MatchState): string {
  switch (match.status) {
    case "scheduled": return "SOON";
    case "live":      return "LIVE";
    case "finished":  return "FT";
    default:          return assertNever(match);
  }
}
```

`never` is the type with **no values at all** (Lesson 4 has more). After every `case` has been handled, there's nothing left for `match` to be, so in the `default` branch its type is `never`, and `assertNever(match)` compiles. Add a fourth status without a `case`, and `match` in the `default` branch is that fourth member instead. That's not `never`, so the call becomes an error that points right at the `switch` you need to update.

The `throw` inside `assertNever` is a safety net for runtime, for data that doesn't match its type (say, from an API). Lesson 4 is about that.

### 🔮 Predict 3.2

Here, `"postponed"` has been added to the union, but none of the three functions handle it. Which functions get a type error, and where? What return type does TypeScript infer for `badgeA`? What does Node print?

```ts
type MatchState =
  | { status: "scheduled"; kickoff: string }
  | { status: "live"; minute: number }
  | { status: "finished" }
  | { status: "postponed"; reason: string };

function badgeA(match: MatchState) {
  switch (match.status) {
    case "scheduled": return "SOON";
    case "live": return "LIVE";
    case "finished": return "FT";
  }
}

function badgeB(match: MatchState): string {
  switch (match.status) {
    case "scheduled": return "SOON";
    case "live": return "LIVE";
    case "finished": return "FT";
  }
}

function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

function badgeC(match: MatchState): string {
  switch (match.status) {
    case "scheduled": return "SOON";
    case "live": return "LIVE";
    case "finished": return "FT";
    default: return assertNever(match);
  }
}

console.log(badgeA({ status: "postponed", reason: "Snow" }));
```

---

## Lesson 4: `any`, `unknown` and `never`

These three special types come up constantly, and they're easy to mix up.

| Type | What it holds | What you can do with it |
| --- | --- | --- |
| `any` | Anything | **Anything.** Type checking is switched off for this value. |
| `unknown` | Anything | **Nothing,** until you narrow it. |
| `never` | Nothing at all | It marks code that can't be reached, or a function that never returns. |

### `any`: the off switch

`any` tells TypeScript to stop checking. You can read any property, call it, pass it anywhere, and nothing is flagged. Worse, it spreads: anything you read from an `any` is also `any`.

You rarely write `any` yourself, but it sneaks in. The classic source is `JSON.parse`, whose return type is `any`. So is `response.json()` when you fetch data (week 7). Every API response in an untyped codebase is a little hole in the type checker.

### `unknown`: the safe version

`unknown` also accepts any value, but it won't let you *use* the value until you've narrowed it:

```ts
const data: unknown = JSON.parse(text);

data.name;                    // ❌ 'data' is of type 'unknown'.

if (typeof data === "object" && data !== null && "name" in data) {
  data.name;                  // ✅ allowed now (its type is unknown, so keep checking)
}
```

The narrowing tools from Lesson 2 all work on `unknown`. (Note the `data !== null` check. Remember: `typeof null` is `"object"`.)

**Rule of thumb:** when a value comes from outside your code (an API, `localStorage`, user input, `JSON.parse`), give it the type `unknown`, not `any`, and check it before you trust it. Week 7 shows tidier ways to do those checks.

### `never`: the empty type

`never` has no values. You'll see it in three places:

- **Exhaustiveness checks:** after every case is handled, what's left is `never` (Lesson 3).
- **Functions that never return:** a function that always throws has the return type `never`, like `assertNever`.
- **Impossible narrowing:** `if (typeof x === "string" && typeof x === "number")`. Inside that `if`, `x` is `never`.

When you see `never` in an error message, it almost always means "TypeScript thinks this can't happen." Either you've handled every case already, or two of your types contradict each other.

### 🔮 Predict 4.1

The "API" returned `goals` as a string, which is a very common real-world bug. Which line is flagged? What does Node print? And inside the `if`, what's the type of `fromApiB.goals`?

```ts
const text = '{ "name": "Ana", "goals": "3" }';

const fromApiA: any = JSON.parse(text);
const fromApiB: unknown = JSON.parse(text);

console.log(fromApiA.goals + 1);
console.log(fromApiB.goals + 1);

if (typeof fromApiB === "object" && fromApiB !== null && "goals" in fromApiB) {
  console.log(typeof fromApiB.goals);
}

console.log(fromApiA.goalz.toFixed(1));
```

---

## Recap

- A **union** (`A | B`) is "one of these." You can only use what **every member** supports.
- **Literal unions** (`"W" | "D" | "L"`) are for small, known sets of values. `let` widens a literal to `string`, so use `const` or an annotation when a literal union is expected.
- With `strict` on, `null` and `undefined` must be in the type to be allowed, and then you must handle them.
- **Narrowing:** `typeof`, truthiness, `===` / `!= null`, `in`, `Array.isArray`, and early returns. TypeScript follows your control flow. Watch out for `typeof null === "object"` and for truthiness checks throwing away `0` and `""`.
- **Discriminated unions:** one object type per state, sharing a literal **discriminant** like `status`. Check it with `if` or `switch`, and the other properties become available. Make impossible states impossible.
- **Exhaustiveness:** annotate return types, and use `assertNever` in a `default` case, so adding a new member points you to every `switch` that needs updating.
- **`any`** turns checking off and spreads. **`unknown`** accepts anything but makes you narrow first. Use it for data from outside your code. **`never`** has no values and marks the impossible.

**Next:** [exercises/](exercises/).

---

## Answers

Only read these after you've written your predictions down.

**1.1**: Three errors.
- `pointsFor(b)`: *Argument of type 'string' is not assignable to parameter of type 'Result'.* `let b = "D"` widened to `string`.
- `pointsFor(c)`: the same error. The `: string` annotation threw away the literal, so it doesn't matter that the value really is `"L"`. TypeScript goes by the type, not the value.
- `pointsFor("w")`: *Argument of type '"w"' is not assignable to parameter of type 'Result'.* Notice the error shows the literal type `"w"`. That's the typo the literal union exists to catch.
- `pointsFor(a)` is fine: `const a = "W"` has the literal type `"W"`.

Node prints `3`, `1`, `0`, `0`. The last line is the scary one. In plain JavaScript, the lowercase `"w"` silently scores a win as 0 points, and nothing crashes.

The inferred return type is **`0 | 1 | 3`**, not `number`. Return values keep their literal types, like `describe` in last week's drill d05.

**1.2**: One error, on `value.toUpperCase()`: *Property 'toUpperCase' does not exist on type 'string | number'.* The second, more specific line says why: *Property 'toUpperCase' does not exist on type 'number'.* `value.toString()` is fine, because both members have it.

Node prints `ana`, `ANA` and `7`, then crashes: *TypeError: value.toUpperCase is not a function.* The first call worked because `"ana"` happened to be a string. The second call is the case TypeScript was warning you about.

**2.1**: No type errors. On the `return "nothing"` line, `value` is **`null`**: the only member whose `typeof` is `"object"`. (That's the famous `typeof null` quirk, working in your favor this time.)

Node prints `nothing`, `got Ana`, `empty`, `empty`, `got 3`. The trap is `describe(0)`: `!0` is `true`, so 0 is treated as "empty" right alongside `""`. If 0 was a real stat, like 0 goals, that's a bug. To treat only missing values as empty, check for `null` explicitly instead of relying on truthiness.

**2.2**:
- A: `Keeper` (only `Keeper` has `saves`)
- B: `Player` (everything that isn't a `Keeper`)
- C: `number | number[]` (the early `return` removed `undefined`)
- D: `number[]`
- E: `number`

**3.1**: Two errors.
- `match.score` on the first line of `label`: *Property 'score' does not exist on type 'MatchState'.* The more specific last line: *Property 'score' does not exist on type '{ status: "scheduled"; kickoff: string; }'.* At that point, `match` could still be scheduled, and scheduled matches have no score. Move the destructuring below the `scheduled` check, or into each branch.
- `upcoming`: *Object literal may only specify known properties, and 'score' does not exist in type '{ status: "scheduled"; kickoff: string; }'.* That's last week's excess property check, now working per member. TypeScript saw `status: "scheduled"`, picked the matching member, and rejected the score. An impossible state, caught.

Node prints `67' 2-1`. The live match has a score, so nothing goes wrong at runtime this time. With a scheduled match, `match.score` would be `undefined`, and destructuring it would crash.

**3.2**: Two errors.
- `badgeA` (no return type): **no error at all.** Its inferred return type is `"FT" | "LIVE" | "SOON" | undefined`. TypeScript noticed the function can fall off the end of the `switch`, and quietly added `undefined` to the return type. (Your editor may list the literals in a different order. The order in a union doesn't matter.)
- `badgeB` (`: string`): *Function lacks ending return statement and return type does not include 'undefined'.* The error is on the return type annotation.
- `badgeC` (`assertNever`): *Argument of type '{ status: "postponed"; reason: string; }' is not assignable to parameter of type 'never'.* This is the most helpful error of the three: it names the exact member you forgot.

Node prints `undefined`. `badgeA` has no case for `"postponed"`, so it falls through the `switch` and returns nothing. Imagine that showing up as a blank badge in your UI, with no error anywhere. That's what `badgeB` and `badgeC` protect against.

**4.1**: One error, on `fromApiB.goals + 1`: *'fromApiB' is of type 'unknown'.* Nothing involving `fromApiA` is flagged, not even the typo `goalz`, because `any` switches checking off.

Inside the `if`, `fromApiB.goals` has the type **`unknown`**. The `in` check proved the property exists, but not what's in it, so you'd still need `typeof fromApiB.goals === "number"` before doing math with it.

Node prints `31`, `31` and `string`, then crashes: *TypeError: Cannot read properties of undefined (reading 'toFixed').*
- `"3" + 1` is `"31"`, because `goals` came back as a string. That's the same bug as `convert-me` last week, now arriving from an "API." Neither `any` nor `unknown` can stop it, because types are erased at runtime. But `unknown` at least forces you to *look* before you use the value. The check would have shown you `goals` is a string.
- `goalz` doesn't exist, so it's `undefined`, and calling `.toFixed` on `undefined` crashes. With `unknown`, TypeScript would have made you prove `goalz` exists first.
