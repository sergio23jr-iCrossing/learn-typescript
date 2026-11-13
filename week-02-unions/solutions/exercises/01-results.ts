export type Result = "W" | "D" | "L";

export function resultFor(scored: number, conceded: number): Result {
  if (scored > conceded) return "W";
  if (scored === conceded) return "D";
  return "L";
}

export function pointsFor(result: Result): number {
  switch (result) {
    case "W":
      return 3;
    case "D":
      return 1;
    case "L":
      return 0;
  }
  // No `default` needed: with `: number` declared, TS would flag this function if a
  // case were missing ("Function lacks ending return statement...").
}

// `count = 5`: TS infers `number` from the default.
export function formGuide(results: Result[], count = 5): string {
  return results.slice(-count).join("");
}

export function toResult(letter: string): Result | null {
  const upper = letter.toUpperCase(); // string
  if (upper === "W" || upper === "D" || upper === "L") {
    return upper; // narrowed to "W" | "D" | "L" by the === checks: no `as` needed
  }
  return null;
}
