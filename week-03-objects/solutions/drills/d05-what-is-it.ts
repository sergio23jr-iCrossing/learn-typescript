// Drill 05: What is it?
//
// Each function returns one value, so its return type is exactly the type TypeScript
// gives that value. Replace each `unknown` alias below with that exact type.
// (Lessons 1 to 4.)
//
// Write your guess first, then check it: the checks will tell you if you're right.
// Hovering before you guess defeats the point.

function q1(goals: { [player: string]: number }) {
  return goals["Cam"]; // There's no "Cam" in most tallies. Does the type know that?
}

function q2(goals: Map<string, number>) {
  return goals.get("Cam"); // Same question, with a Map.
}

function q3(sizes: Record<"GK" | "FW", number>) {
  return Object.keys(sizes);
}

function q4(sizes: Record<"GK" | "FW", number>) {
  return Object.entries(sizes);
}

function q5(player: { id: string } & { id: number }) {
  return player.id;
}

function q6(player: { position: "GK" | "FW"; shirt: number } & { position: "GK" }) {
  return player.position;
}

function q7(squad: { readonly players: string[] }) {
  return squad.players; // Is the list readonly too?
}

function q8(shirts: readonly number[]) {
  return shirts.map((n) => n + 1); // Readonly in... readonly out?
}

function q9(names: readonly string[]) {
  return [...names];
}

type Q1 = number; // an index signature assumes every key exists (Predict 3.1)
type Q2 = number | undefined; // a Map is honest about missing keys
type Q3 = string[]; // not ("GK" | "FW")[]: the object might have more keys (Lesson 4)
type Q4 = [string, number][]; // same reason: the keys come out as strings
type Q5 = never; // string & number: no value is both
type Q6 = "GK"; // ("GK" | "FW") & "GK" is just "GK"
type Q7 = string[]; // readonly is shallow: the property is locked, the array isn't
type Q8 = number[]; // map builds a brand-new array, and new arrays are mutable
type Q9 = string[]; // so does spreading: a copy is yours to change

// ---- don't edit below ----

type _tests = [
  Expect<Equal<Q1, ReturnType<typeof q1>>>,
  Expect<Equal<Q2, ReturnType<typeof q2>>>,
  Expect<Equal<Q3, ReturnType<typeof q3>>>,
  Expect<Equal<Q4, ReturnType<typeof q4>>>,
  Expect<Equal<Q5, ReturnType<typeof q5>>>,
  Expect<Equal<Q6, ReturnType<typeof q6>>>,
  Expect<Equal<Q7, ReturnType<typeof q7>>>,
  Expect<Equal<Q8, ReturnType<typeof q8>>>,
  Expect<Equal<Q9, ReturnType<typeof q9>>>,
];

// Makes this file a module, so its names don't clash with other files.
export {};
