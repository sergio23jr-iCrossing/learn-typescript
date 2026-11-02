/**
 * Exercise 4: League table
 *
 * Everything from this week in one place: object types, arrays, functions.
 * (This is the kind of logic behind the Windy City Ballers standings page.)
 */

/** One finished match. This type is done for you. */
export type Match = {
  home: string;
  away: string;
  homeGoals: number;
  awayGoals: number;
};

/**
 * TODO: define one row of the league table, with these properties:
 *   team, played, won, drawn, lost, goalsFor, goalsAgainst, goalDiff, points
 * `team` is text; everything else is a number.
 */
export type TableRow = {};

/**
 * Build the league table from a list of results.
 *
 * Scoring: a win is 3 points, a draw 1, a loss 0.
 * goalDiff = goalsFor - goalsAgainst.
 *
 * Sort the table by:
 *   1. points, highest first
 *   2. then goalDiff, highest first
 *   3. then goalsFor, highest first
 *   4. then team name, A to Z
 *
 * Every team that played appears once. An empty list gives an empty table.
 *
 * Hints:
 * - Keep rows in a `Map<string, TableRow>`, keyed by team name. The `<string, TableRow>`
 *   part is generics (week 4): it says the keys are strings and the values are TableRows.
 * - Write a small helper that returns a team's row, creating a blank one the first time.
 *   Give the helper's parameters and return type annotations too.
 * - `[...map.values()]` turns the Map's rows into an array you can `.sort()`.
 * - For sorting text, `a.localeCompare(b)` returns a negative/zero/positive number.
 */
export function buildStandings(matches) {
  throw new Error("Not implemented");
}
