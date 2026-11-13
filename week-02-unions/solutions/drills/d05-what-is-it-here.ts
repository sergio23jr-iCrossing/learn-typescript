// Drill 05: What is it here?
//
// Each function returns its parameter from inside one narrowed branch, so its return
// type is exactly what TypeScript has narrowed the parameter to on that line.
// Replace each `unknown` alias below with that exact type. (Lessons 2 and 4.)
//
// Write your guess first, then check it: the checks will tell you if you're right.
// Hovering before you guess defeats the point.

function q1(x: string | number | boolean) {
  if (typeof x === "boolean") throw new Error();
  return x;
}

function q2(x: string | number | null) {
  if (typeof x === "object") return x;
  throw new Error();
}

function q3(x: string | null | undefined) {
  if (x != null) return x;
  throw new Error();
}

function q4(x: number | null) {
  if (x) return x; // What happens to 0? And does the TYPE change because of it?
  throw new Error();
}

function q5(x: "W" | "D" | "L") {
  if (x === "W") throw new Error();
  return x;
}

function q6(x: { kind: "goal"; minute: number } | { kind: "card"; color: "yellow" | "red" }) {
  if (x.kind === "card") return x.color;
  throw new Error();
}

function q7(x: unknown) {
  if (typeof x === "object") return x;
  throw new Error();
}

function q8(x: unknown) {
  if (Array.isArray(x)) return x;
  throw new Error();
}

function q9(x: string | number) {
  if (typeof x === "string" && typeof x === "number") return x;
  throw new Error();
}

type Q1 = string | number;
type Q2 = null; // typeof null is "object"
type Q3 = string; // != null removes null AND undefined
type Q4 = number; // 0 is skipped at runtime, but there's no "non-zero number" type
type Q5 = "D" | "L";
type Q6 = "yellow" | "red";
type Q7 = object | null; // the typeof null trap again
type Q8 = any[]; // a surprise: Array.isArray narrows unknown to any[], not unknown[]
type Q9 = never; // nothing is both a string and a number

// ---- don't edit below ----

// `ReturnType<typeof q1>` means "the type q1 returns." (Week 5 explains how it works.)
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
