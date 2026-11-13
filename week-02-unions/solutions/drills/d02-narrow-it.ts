// Drill 02: Narrow it
//
// Every function below has a type error, because its parameter is a union and the
// code treats it as just one member. Add narrowing (typeof, ===, != null, in,
// Array.isArray, early returns...) so each one compiles AND does what its comment says.
//
// Don't change any function signature, and no `as`. (Lesson 2.)

// 1. Numbers get exactly one decimal place: 3 → "3.0". Text comes back as it is.
function format(value: string | number): string {
  if (typeof value === "number") return value.toFixed(1);
  return value;
}

// 2. A missing name becomes "UNKNOWN". Anything else is uppercased.
function shoutName(name: string | undefined): string {
  if (name === undefined) return "UNKNOWN";
  return name.toUpperCase();
}

// 3. Accept one name or a list of names, and always return a list.
function toList(names: string | string[]): string[] {
  return Array.isArray(names) ? names : [names];
}

type Player = { name: string; goals: number };
type Keeper = { name: string; saves: number };

// 4. Players show their goals; keepers show their saves.
//    toLine(ana) → "Ana: 12 goals",  toLine(sam) → "Sam: 40 saves"
function toLine(person: Player | Keeper): string {
  if ("saves" in person) return `${person.name}: ${person.saves} saves`;
  return `${person.name}: ${person.goals} goals`;
}

// 5. Show "–" for null only. A real 0 must still show as "0".
//    (The type checker can't catch a mistake here. Think about which check you use.)
function showSaves(saves: number | null): string {
  // `if (!saves)` would also compile, but it would show 0 saves as "–".
  if (saves === null) return "–";
  return saves.toString();
}

// ---- don't edit below ----

type _tests = [
  Expect<Equal<typeof format, (value: string | number) => string>>,
  Expect<Equal<typeof shoutName, (name: string | undefined) => string>>,
  Expect<Equal<typeof toList, (names: string | string[]) => string[]>>,
  Expect<Equal<typeof toLine, (person: Player | Keeper) => string>>,
  Expect<Equal<typeof showSaves, (saves: number | null) => string>>,
];

// Makes this file a module, so its names don't clash with other files.
export {};
