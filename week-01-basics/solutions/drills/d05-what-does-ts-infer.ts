// Drill 05: What does TypeScript infer?
//
// For each value, replace `unknown` with the EXACT type TypeScript infers.
// Write your guess first, then check it: the checks will tell you if you're right.
// Hovering before you guess defeats the point, so try to get them without hovering.

let city = "Chicago";
const team = "Ballers";
const isHome = false;
const player = { name: "Ana", goals: 3 };
const pair = [2, 1];
const lineup = ["Ana", "Ben", 9];
const nothing = null;
function half(n: number) {
  return n / 2;
}
function describe(goals: number) {
  return goals > 0 ? "scored" : 0;
}

type City = string; // let: widened
type Team = "Ballers"; // const: literal
type IsHome = false; // const: literal, not boolean
type ThePlayer = { name: string; goals: number }; // properties always widen
type Pair = number[]; // array literals never infer as tuples
type Lineup = (string | number)[];
type Nothing = null;
type Half = (n: number) => number;
type Describe = (goals: number) => "scored" | 0; // return types keep literals

// ---- don't edit below ----

type _tests = [
  Expect<Equal<City, typeof city>>,
  Expect<Equal<Team, typeof team>>,
  Expect<Equal<IsHome, typeof isHome>>,
  Expect<Equal<ThePlayer, typeof player>>,
  Expect<Equal<Pair, typeof pair>>,
  Expect<Equal<Lineup, typeof lineup>>,
  Expect<Equal<Nothing, typeof nothing>>,
  Expect<Equal<Half, typeof half>>,
  Expect<Equal<Describe, typeof describe>>,
];

// Makes this file a module, so its names don't clash with other files.
export {};
