// 🔮 Predict 3.2
// My prediction, written BEFORE running `npm run predict predicts/3.2.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result: Argument of type '{ status: "postponed"; reason: string; }' is not assignable to parameter of type 'never'.
//

// Also: what return type does TypeScript infer for badgeA? (Hover AFTER guessing.)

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
