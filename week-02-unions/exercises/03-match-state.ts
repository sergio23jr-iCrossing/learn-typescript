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
export type MatchState = unknown;

// TODO: write `assertNever` here, and export it.

/**
 * The little badge on a match card.
 *   scheduled → the kickoff time, e.g. "19:30"
 *   live      → the minute with an apostrophe, e.g. "67'"
 *   finished  → "FT"
 *   postponed → "P"
 */
export function badge(match) {
  throw new Error("Not implemented");
}

/**
 * The score so far, or `null` if there isn't one (scheduled or postponed).
 *   currentScore({ status: "live", minute: 67, score: [2, 1] })  // [2, 1]
 *   currentScore({ status: "scheduled", kickoff: "19:30" })      // null
 */
export function currentScore(match) {
  throw new Error("Not implemented");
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
export function matchLine(home, away, match) {
  throw new Error("Not implemented");
}
