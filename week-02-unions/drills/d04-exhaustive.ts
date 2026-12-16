// Drill 04: Never miss a case
//
// A new status, "abandoned", was just added to MatchState below. None of the three
// functions know about it yet, and only one of them gets a type error for it so far.
//
// 1. Write `assertNever` (Lesson 3): it takes a `never` and returns `never`.
// 2. Add a `default: return assertNever(match);` to the switches in `badge` and
//    `isOver`. Read the errors: they name exactly what's missing.
// 3. Handle "abandoned" everywhere:
//      badge    → "ABD"
//      isOver   → true
//      describe → "Abandoned after <minute>' (<reason>)", e.g. "Abandoned after 63' (Floodlights)"
// 4. `describe` uses an if-chain with a catch-all `return` at the end, so it silently
//    called abandoned matches "Full time", with no error anywhere. Rewrite it as a
//    `switch` with `assertNever`, so the NEXT new status can't slip through.

type MatchState =
  | { status: "scheduled"; kickoff: string }
  | { status: "live"; minute: number }
  | { status: "finished" }
  | { status: "abandoned"; minute: number; reason: string };

// TODO: write assertNever here.
export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
};

function badge(match: MatchState): string {
  switch (match.status) {
    case "scheduled":
      return match.kickoff;
    case "live":
      return `${match.minute}'`;
    case "finished":
      return "FT";
    case "abandoned":
      return "ABD"
    default: return assertNever(match);
  }
}

function isOver(match: MatchState): boolean {
  switch (match.status) {
    case "scheduled":
    case "live":
      return false;
    case "finished":
      return true;
    case "abandoned":
      return true
    default: return assertNever(match);
  }
}

function describe(match: MatchState): string {
  switch (match.status) {
    case "scheduled":
      return `Kicks off at ${match.kickoff}`
    case "live":
      return `Live, ${match.minute}'`
    case "finished":
      return "Full time";;
    case "abandoned":
      return `Abandoned after ${match.minute}' (${match.reason})`
    default: return assertNever(match);
  }
}

// ---- don't edit below ----

type _tests = [
  Expect<Equal<typeof assertNever, (value: never) => never>>,
  // No `| undefined` allowed: every case has to return something.
  Expect<Equal<typeof badge, (match: MatchState) => string>>,
];

// @ts-expect-error: assertNever must refuse any real value
assertNever("oops");

describe({ status: "abandoned", minute: 63, reason: "Floodlights" });
isOver({ status: "abandoned", minute: 63, reason: "Floodlights" });

// Makes this file a module, so its names don't clash with other files.
export { };
