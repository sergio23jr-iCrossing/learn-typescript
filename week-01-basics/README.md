# Week 01: TypeScript basics

**By the end of this week you can:** explain what TypeScript actually does (and doesn't do), read a type error calmly, predict the types TypeScript infers, and write types for everyday values, objects, arrays and functions.

**Order:** Lesson (this file) → [Exercises](exercises/) → [Type drills](drills/) → [Homework](homework.md) → [Notes](notes.md)

**Optional reading, after the lesson:** TypeScript Handbook, [The Basics](https://www.typescriptlang.org/docs/handbook/2/basic-types.html) and [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) (up to "Union Types").

> **How to do the Predicts:** open each Predict's file in `predicts/` and write your guess in the comment at the top *before* running anything. Then run it from the repo root with `npm run predict week-01-basics/predicts/1.1.ts` (or `npm run predict predicts/1.1.ts` from inside this folder). The command shows two things: what the type checker says, then what Node prints. Answers are at the [bottom of this file](#answers).

---

## Lesson 1: What TypeScript actually is

TypeScript is **JavaScript plus a type checker**. You write normal JavaScript, add notes about what kind of value each thing is, and a program called `tsc` (the TypeScript compiler) reads your code and tells you where those notes don't add up.

```ts
let goals: number = 3;   // ": number" is a type annotation
goals = "three";         // tsc: Type 'string' is not assignable to type 'number'.
```

The most important fact of the week:

> **Types only exist while you're writing code. They are erased before the code runs.**

When your code runs (in Node, in the browser, in Vitest), every type annotation is stripped out first, and what's left is plain JavaScript. Nothing checks types at runtime. The checking happens earlier, in two places:

- **Your editor.** VS Code runs the checker constantly. Those red squiggles are type errors.
- **`tsc` on the command line.** In this repo, that's `npm run types`. In a real project, it's usually part of `npm run build` or CI.

So TypeScript is like a very strict code reviewer who reads every line before it ships. It can block a bad build, but once the code is running, the reviewer has left the building.

### 🔮 Predict 1.1

Two questions: what does the type checker report, and what does Node print?

```ts
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(2, 3));
console.log(add(2, "3"));
```

### How to read a type error

Type errors look intimidating, but nearly all of them follow one pattern:

```
predicts/1.1.ts:6:20 - error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

Read it in pieces:

| Piece | Meaning |
| --- | --- |
| `predicts/1.1.ts:6:20` | File, line 6, column 20. In VS Code you can Cmd/Ctrl+click it to jump there. |
| `TS2345` | The error's ID. Searching "TS2345" finds explanations online. |
| `Argument of type 'string'` | **What you gave:** you passed a string... |
| `is not assignable to parameter of type 'number'` | **What was expected:** ...where a number was required. |

**"X is not assignable to Y"** is the sentence you'll see most. X is always what you *have*; Y is what's *expected*. Read it as "you gave me X, but I need Y."

When an error runs to several lines, **read the last line first.** TypeScript starts general and gets more specific as it goes, so the bottom line usually names the exact problem.

---

## Lesson 2: Inference: TypeScript figures out most types itself

You don't have to annotate everything. When you create a variable with a value, TypeScript **infers** its type from that value:

```ts
let city = "Chicago";   // TS infers: string
let goals = 3;          // TS infers: number
let ready = true;       // TS infers: boolean
```

Hover over a variable in VS Code to see what TypeScript inferred. **Hovering is the most useful habit you can build while learning TS.** Do it constantly.

The rule of thumb: **don't annotate what TypeScript can already infer.** `let goals: number = 3` is just noise. Annotate when TypeScript *can't* know the type, mostly function parameters (Lesson 4).

### The basic types

| Type | Example values |
| --- | --- |
| `string` | `"Ana"`, `` `Hi ${name}` `` |
| `number` | `3`, `-1.5`, `NaN` (integers and decimals are both `number`) |
| `boolean` | `true`, `false` |
| `null` | `null` |
| `undefined` | `undefined` |

Note the lowercase. `String`, `Number` and `Boolean` with capital letters are something else (JavaScript wrapper objects). Always use lowercase in types.

### `let` vs `const`: literal types

Here's the first thing about TypeScript that isn't obvious:

```ts
let teamA = "Ballers";     // type: string
const teamB = "Ballers";   // type: "Ballers"
```

`teamB`'s type is the exact text `"Ballers"`. That's called a **literal type**: a type that allows only one specific value.

Why the difference? A `let` can be reassigned later, so TypeScript picks the general type (`string`) to allow other strings. A `const` can never change, so TypeScript knows it will always be exactly `"Ballers"` and uses the narrowest type possible. This "general for `let`, exact for `const`" behavior is called **widening**, and it matters a lot from week 2 on.

### Arrays infer from their contents

```ts
let scores = [2, 1, 3];         // number[]  ("an array of numbers")
```

If an array mixes types, TypeScript infers an array of "any of these." You'll see it written with a `|`, which means "or." Unions get a whole lesson in week 2; for now, just read `|` as "or."

### 🔮 Predict 2.1

Write down the type of each variable, then hover over each one in VS Code to check. (Nothing to run for this one.)

```ts
let city = "Chicago";
const team = "Ballers";
let goals = 3;
const isHome = true;
let scores = [2, 1, 3];
const mixed = [1, "two", 3];
```

### 🔮 Predict 2.2

Which lines does the type checker flag? And what does Node print?

```ts
let score = 3;
score = 4;
score = "four";

let players = ["Ana", "Ben"];
players.push("Cam");
players.push(7);

console.log(score, players);
```

---

## Lesson 3: Arrays, tuples and objects

### Arrays

Two ways to write the same type:

```ts
const names: string[] = ["Ana", "Ben"];
const names2: Array<string> = ["Ana", "Ben"];   // same thing; the <> is generics (week 4)
```

Most code uses `string[]`. You'll see both.

### Tuples

A **tuple** is an array with a fixed length where each position has its own type:

```ts
const score: [number, number] = [2, 1];             // exactly two numbers
const entry: [string, number] = ["Ana", 3];         // a string, then a number

const [home, away] = score;   // destructuring works; both are number
```

**Gotcha:** an array literal is always inferred as an array, never a tuple. `const pair = [2, 1]` is `number[]`, which allows any length. If you want a tuple, you have to annotate it.

### Object types

Describe an object by listing its properties and their types:

```ts
const player: { name: string; goals: number } = { name: "Ana", goals: 3 };
```

Writing that shape inline every time gets old fast, so give it a name with `type`:

```ts
type Player = {
  name: string;
  goals: number;
};

const ana: Player = { name: "Ana", goals: 3 };
```

A `type` is just a name for a type, like a variable but for types. (Week 3 compares it to `interface`, which does almost the same job.)

When TypeScript infers an object's type, it widens every property, even with `const`. `const ana = { name: "Ana" }` is `{ name: string }`, not `{ name: "Ana" }`. That's because `const` stops you reassigning `ana`, but you can still change `ana.name`.

### Optional properties

Add `?` after a property name to make it optional:

```ts
type Player = {
  name: string;
  goals: number;
  assists?: number;   // may be left out entirely
};

const ana: Player = { name: "Ana", goals: 3 };   // fine: assists is optional
ana.assists;                                      // type: number | undefined
```

When you *read* an optional property, its type includes `undefined`, because it might not be there. TypeScript will make you handle that case before you can, say, do math with it. The `??` operator is the usual fix: `ana.assists ?? 0` means "assists, or 0 if it's missing."

### How TypeScript compares objects

TypeScript checks objects by their **shape**, not their name. Any object with the right properties counts as a `Player`, whether or not anyone called it one. This is called **structural typing**. An object with *extra* properties still has the right shape, so it's normally allowed too.

There is one exception, called the **excess property check**: when you write an object literal directly where a specific type is expected, TypeScript flags any properties the type doesn't list. It assumes an extra property written right there is probably a typo.

### 🔮 Predict 3.1

Which of these lines does the type checker flag? (Careful with `d`.)

```ts
type Player = {
  name: string;
  goals: number;
  assists?: number;
};

const a: Player = { name: "Ana", goals: 3 };
const b: Player = { name: "Ben" };
const c: Player = { name: "Cam", goals: 1, team: "Ballers" };

const extra = { name: "Dee", goals: 2, team: "Ballers" };
const d: Player = extra;

console.log(a.assists, d);
```

### 🔮 Predict 3.2

Which lines are flagged, and what does Node print?

```ts
const score: [number, number] = [2, 1];
const [home, away] = score;
const bad: [number, number] = [2, 1, 0];

const pair = [2, 1];
pair.push(5);

console.log(home, away, score[2], pair);
```

---

## Lesson 4: Functions

### Parameters need annotations

TypeScript can't guess what a function will be called with, so **parameters are the one place you almost always annotate**:

```ts
function shout(message) {          // ❌ Parameter 'message' implicitly has an 'any' type.
  return message.toUpperCase();
}

function shout(message: string) {  // ✅
  return message.toUpperCase();
}
```

That "implicitly has an 'any' type" error will be the most common one you see this week. `any` means "turn off type checking for this value," and this repo's settings (`strict` mode) don't let it creep in by accident. The fix is always to write the parameter's type.

### Return types: inferred, but worth writing sometimes

TypeScript infers what a function returns:

```ts
function double(n: number) {   // return type inferred: number
  return n * 2;
}
```

You *can* annotate it, after the parameter list:

```ts
function double(n: number): number {
  return n * 2;
}
```

When should you? A good rule: **annotate the return type of any function other files use** (anything you `export`). It documents the function and, as Predict 4.2 shows, puts errors in the right place. For small internal helpers, inference is fine.

If a function returns nothing, its return type is `void`.

### Optional and default parameters

```ts
// Optional: may be left out. Inside the function, its type is string | undefined.
function greet(name: string, greeting?: string) {
  return `${greeting ?? "Hi"}, ${name}`;
}

// Default: may be left out, and gets this value if it is. Its type is inferred from the default.
function pad(value: number, width = 2) {
  return String(value).padStart(width, "0");
}
```

Optional and default parameters have to come after the required ones.

### Function types

Functions are values in JavaScript, so they have types too. A **function type** looks like an arrow function with types instead of code:

```ts
type Formatter = (value: number) => string;   // "takes a number, returns a string"

const asGoals: Formatter = (n) => `${n} goals`;   // n is a number: TS knows from Formatter
```

Notice that `n` needs no annotation there. When TypeScript already knows what type a function must be, it fills in the parameter types for you. This is called **contextual typing**, and it's why you rarely annotate callbacks:

```ts
const players: Player[] = [/* ... */];
players.map((p) => p.name);   // p is a Player: TS knows from the array
```

### 🔮 Predict 4.1

Which calls are flagged, and what does Node print for each?

```ts
function greet(name: string, greeting?: string) {
  return `${greeting ?? "Hi"}, ${name}`;
}

console.log(greet("Ana"));
console.log(greet("Ben", "Hola"));
console.log(greet());
console.log(greet("Cam", "Hey", "!"));
```

### 🔮 Predict 4.2

These two functions have the same bug. One has a return type annotation and one doesn't. Where does the type checker report the problem for each? And what return type does TypeScript infer for `averageA`?

```ts
function averageA(scores: number[]) {
  if (scores.length === 0) return "n/a";
  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

function averageB(scores: number[]): number {
  if (scores.length === 0) return "n/a";
  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

const rounded = averageA([2, 4]).toFixed(1);
console.log(rounded, averageB([3, 5]));
```

---

## Recap

- TypeScript is **JavaScript plus a type checker**. Types are **erased** before code runs, so they protect you while writing and building, never at runtime.
- "**X is not assignable to Y**" means "you gave X, I need Y." For long errors, read the **last line first**.
- TypeScript **infers** most types. Hover to see them. Annotate **parameters**, and return types of exported functions.
- `let` widens (`string`); `const` keeps the **literal type** (`"Ballers"`). Object properties are always widened.
- `string[]` is any-length; `[number, number]` is a **tuple**. Array literals infer as arrays, never tuples.
- `prop?:` is **optional**; reading it gives `T | undefined`. Handle it with `??`.
- Objects are compared by **shape**. Extra properties are only flagged on object literals written directly against a type.
- Function types look like `(value: number) => string`. Callbacks get their parameter types from context.

**Next:** [exercises/](exercises/).

---

## Answers

Only read these after you've written your predictions down.

**1.1**: The checker flags `add(2, "3")`: *Argument of type 'string' is not assignable to parameter of type 'number'.* Node prints `5`, then `23`.
The type error didn't stop Node from running the code, because Node strips the types without checking them. And since `+` with a string means "join text" in JavaScript, `2 + "3"` is `"23"`. This is exactly the kind of bug TypeScript exists to catch, but only if you actually run the checker.

**2.1**:
- `city`: `string` (`let`, so widened)
- `team`: `"Ballers"` (`const`, so the literal type)
- `goals`: `number`
- `isHome`: `true` (`const`, so the literal type, not `boolean`)
- `scores`: `number[]`
- `mixed`: `(string | number)[]`: an array where each item is a string or a number. Note that `const` doesn't make the array's *contents* literal, because you can still push to it or change its items.

**2.2**: Two errors. `score = "four"`: *Type 'string' is not assignable to type 'number'.* `score` was inferred as `number` from its first value, and that type is fixed for good. `players.push(7)`: *Argument of type 'number' is not assignable to parameter of type 'string'.* `players` was inferred as `string[]`.
Node prints `four [ 'Ana', 'Ben', 'Cam', 7 ]`. Again, the types were erased, so the "impossible" values went right in.

**3.1**: Two errors.
- `b`: *Property 'goals' is missing in type '{ name: string; }' but required in type 'Player'.*
- `c`: *Object literal may only specify known properties, and 'team' does not exist in type 'Player'.* That's the excess property check.
- `d` is **not** flagged. `extra` was created without a type, so the excess property check doesn't apply. When it's assigned to `d`, TypeScript compares shapes: `extra` has a string `name` and a number `goals`, which is everything a `Player` needs. The extra `team` is allowed. Structural typing in action.

Node prints `undefined { name: 'Dee', goals: 2, team: 'Ballers' }`. `a.assists` is `undefined` because it was never set, and `d` still carries `team` at runtime even though the `Player` type doesn't know about it.

**3.2**: Two errors.
- `bad`: *Type '[number, number, number]' is not assignable to type '[number, number]'. Source has 3 element(s) but target allows only 2.* (A two-line error: the last line is the specific reason.)
- `score[2]`: *Tuple type '[number, number]' of length '2' has no element at index '2'.*
- `pair.push(5)` is fine: `pair` was inferred as `number[]`, not a tuple, so it can grow.

Node prints `2 1 undefined [ 2, 1, 5 ]`.

**4.1**: Two errors. `greet()`: *Expected 1-2 arguments, but got 0.* `greet("Cam", "Hey", "!")`: *Expected 1-2 arguments, but got 3.* "1-2" because `name` is required and `greeting` is optional.
Node prints `Hi, Ana`, `Hola, Ben`, `Hi, undefined`, `Hey, Cam`. Plain JavaScript lets you pass too few or too many arguments: missing ones become `undefined`, extra ones are ignored. TypeScript turns both mistakes into errors.

**4.2**:
- `averageB` (annotated): the error is on its `return "n/a"` line: *Type 'string' is not assignable to type 'number'.* That's where the mistake actually is.
- `averageA` (not annotated): no error in the function at all. TypeScript just infers the return type from both `return` statements: **`number | "n/a"`** ("a number, or the exact string 'n/a'"). The error shows up later, far from the bug, on the `.toFixed(1)` line: *Property 'toFixed' does not exist on type 'number | "n/a"'*, with the more specific last line *Property 'toFixed' does not exist on type '"n/a"'*. Strings don't have `.toFixed()`.

That's the case for annotating return types: the annotation says what the function *promises*, so TypeScript can report a broken promise inside the function, instead of at every place that uses it. In a big codebase, the second kind of error can be files away from the actual bug.

Node prints `3.0 4`. It runs fine here because neither call hits the empty-array case. The bug is still there, waiting.
