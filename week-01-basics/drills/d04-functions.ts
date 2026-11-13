// Drill 04: Functions
//
// Four small tasks. Make every line compile and every check pass.

// 1. Write the type of a function that takes a number and returns a string.
//    Once it's right, `n` below will stop erroring, with no annotation on `n` itself. Why?
type Formatter = (n: number) => string;

const asGoals: Formatter = (n) => `${n} goals`;

// 2. `suffix` should be optional, so `label("Ana")` works. Add ONE character.
function label(name: string, suffix?: string) {
  return suffix ? `${name} (${suffix})` : name;
}

// 3. Give `width` a default value of 2, so `pad(5)` returns "05".
//    Don't write a type annotation for `width`: let TS infer it from the default.
function pad(value: number, width: number = 2) {
  return String(value).padStart(width, "0");
}

// 4. `applyAll` takes an array of numbers and a Formatter, and returns an array of strings.
//    Annotate both parameters and the return type.
function applyAll(values: number[], format: Formatter):string[] {
  return values.map(format);
}

// ---- don't edit below ----

label("Ana");
label("Ben", "C");
pad(5);
pad(5, 3);
applyAll([1, 2], asGoals);

type _tests = [
  Expect<Equal<Formatter, (value: number) => string>>,
  Expect<Equal<typeof label, (name: string, suffix?: string) => string>>,
  Expect<Equal<typeof pad, (value: number, width?: number) => string>>,
  Expect<Equal<typeof applyAll, (values: number[], format: Formatter) => string[]>>,
];

// Makes this file a module, so its names don't clash with other files.
export {};
