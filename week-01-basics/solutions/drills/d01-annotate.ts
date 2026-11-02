// Drill 01: Annotate the parameters
//
// Every function below has "implicitly has an 'any' type" errors.
// Add parameter types so the errors go away and the checks pass.
// You shouldn't need to annotate any return types: let TS infer them.

function add(a: number, b: number) {
  return a + b;
}

function shout(message: string) {
  return message.toUpperCase() + "!";
}

function isAdult(age: number) {
  return age >= 18;
}

function initials(first: string, last: string) {
  return first[0] + last[0];
}

function sumAll(numbers: number[]) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}

// ---- don't edit below ----

type _tests = [
  Expect<Equal<typeof add, (a: number, b: number) => number>>,
  Expect<Equal<typeof shout, (message: string) => string>>,
  Expect<Equal<typeof isAdult, (age: number) => boolean>>,
  Expect<Equal<typeof initials, (first: string, last: string) => string>>,
  Expect<Equal<typeof sumAll, (numbers: number[]) => number>>,
];

// Makes this file a module, so its names don't clash with other files.
export {};
