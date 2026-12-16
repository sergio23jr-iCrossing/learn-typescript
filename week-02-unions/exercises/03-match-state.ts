/**
 * Exercise 3: Match state
 *
 * Practice discriminated unions and exhaustiveness (Lesson 3).
 *
 * Step 1: Define `MatchState` as a discriminated union, with `status` as the discriminant:
 *   - "scheduled": also has `kickoff`, text like "19:30"
 *   - "live":      also has `minute` (a number) and `score` (a [home, away] tuple of numbers)
 *   - "finished":  also has `score`
 *   - "postponed": also has `reason`, text like "Snow"
 *   No other properties, and nothing optional.
 *
 * Step 2: Write `assertNever` (Lesson 3), and use it in the `default` of every
 *   `switch` on `status`.
 *
 * Step 3: Annotate every parameter and return type, then implement the functions.
 */

// TODO: replace `unknown` with a discriminated union.
export type MatchState =
  { status: "scheduled", kickoff: string } |
  { status: "live", minute: number, score: [number, number] } |
  { status: "finished", score: [number, number] } |
  { status: "postponed", reason: string }

// TODO: write `assertNever` here, and export it.
export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
};

/**
 * The little badge on a match card.
 *   scheduled → the kickoff time, e.g. "19:30"
 *   live      → the minute with an apostrophe, e.g. "67'"
 *   finished  → "FT"
 *   postponed → "P"
 */
export function badge(match: MatchState): string {
  switch (match.status) {
    case "scheduled":
      return match.kickoff
    case "live":
      return `${match.minute}'`
    case "finished":
      return "FT"
    case "postponed":
      return "P"
    default:
      return assertNever(match)
  }
}

/**
 * The score so far, or `null` if there isn't one (scheduled or postponed).
 *   currentScore({ status: "live", minute: 67, score: [2, 1] })  // [2, 1]
 *   currentScore({ status: "scheduled", kickoff: "19:30" })      // null
 */
export function currentScore(match: MatchState): [number, number] | null {
  switch (match.status) {
    case "scheduled":
      return null
    case "live":
    case "finished":
      return match.score
    case "postponed":
      return null
    default:
      return assertNever(match)
  }
}

/**
 * One full line for the match list.
 *   scheduled → "Ballers v Bulls, 19:30"
 *   live      → "Ballers 2-1 Bulls (67')"
 *   finished  → "Ballers 2-1 Bulls (FT)"
 *   postponed → "Ballers v Bulls: postponed (Snow)"
 *
 * You may be able to reuse `badge` and `currentScore` here.
 */
export function matchLine(home: string, away: string, match: MatchState): string {
  switch (match.status) {
    case "scheduled":
      return `${home} v ${away}, ${badge(match)}`
    case "live":
    case "finished":
      return `${home} ${match.score.join("-")} ${away} (${badge(match)})`
    case "postponed":
      return `${home} v ${away}: ${match.status} (${match.reason})`
    default:
      return assertNever(match)
  }
}
