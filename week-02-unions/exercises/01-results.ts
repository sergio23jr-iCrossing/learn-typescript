/**
 * Exercise 1: Results and form
 *
 * Practice literal unions (Lesson 1) and narrowing with `===` (Lesson 2).
 *
 * Step 1: Define `Result` below: one of the exact strings "W", "D" or "L".
 * Step 2: Annotate every parameter and return type, then implement the functions.
 */

// TODO: replace `unknown` with a literal union.
export type Result = "W" | "D" | "L";

/**
 * One match result, from one team's point of view.
 *   resultFor(2, 1)  // "W"
 *   resultFor(1, 1)  // "D"
 *   resultFor(0, 3)  // "L"
 */
export function resultFor(scored: number, conceded: number): Result {
  switch ( Math.sign(scored - conceded) ) {
    case 1:
      return "W"
    case -1:
      return "L"
    default:
      return "D"
  }
}

/**
 * League points for a result: W = 3, D = 1, L = 0.
 * Use a `switch`.
 */
export function pointsFor(result: string): number {
  switch (result){
    case "W":
      return 3
    case "L":
      return 0
    default:
      return 1
  }
}

/**
 * A team's recent form, as shown next to the league table: the LAST `count` results,
 * oldest first, joined into one string. `count` has a DEFAULT of 5.
 *   formGuide(["W", "L", "D", "W", "W", "L", "W"])  // "DWWLW"
 *   formGuide(["W", "D"])                           // "WD"
 *   formGuide(["W", "L", "D"], 2)                   // "LD"
 */
export function formGuide(results: Result[], count: number = 5): string {
  let returnString = "";
  const start = Math.max(0, results.length - count);
  for (let i = start; i < results.length; i++) {
    returnString += results[i];
  }
  return returnString;
}

/**
 * Read one letter of a form string. Returns the Result, or `null` for anything else.
 * Lowercase counts: "w" means "W".
 *   toResult("W")  // "W"
 *   toResult("d")  // "D"
 *   toResult("X")  // null
 *   toResult("")   // null
 *
 * The parameter is a plain string. The return type is `Result | null`.
 * Hint: `.toUpperCase()` still gives you a `string`. Without using `as`, how can you
 * prove to TypeScript that it's one of the three allowed letters?
 */
export function toResult(letter: string): Result | null {
  const upper = letter.toUpperCase();
  switch (upper) {
    case "W":
    case "D":
    case "L":
      return upper;
    default:
      return null;
  }
}
