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
export type TableRow = {
  team: string,
  played: number,
  won: number,
  drawn: number,
  lost: number,
  goalsFor: number,
  goalsAgainst: number,
  goalDiff: number,
  points: number
};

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
function getRow(rows: Map<string, TableRow>, team: string): TableRow {
  let row = rows.get(team);
  if (!row) {
    row = {
      team,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDiff: 0,
      points: 0,
    };
    rows.set(team, row);
  }
  return row;
}

export function buildStandings(matches: Match[]): TableRow[] {
  const rows = new Map<string, TableRow>();

  for (const match of matches) {
    const home = getRow(rows, match.home);
    const away = getRow(rows, match.away);

    home.played++;
    away.played++;

    home.goalsFor += match.homeGoals;
    home.goalsAgainst += match.awayGoals;
    away.goalsFor += match.awayGoals;
    away.goalsAgainst += match.homeGoals;

    if (match.homeGoals > match.awayGoals) {
      home.won++;
      home.points += 3;
      away.lost++;
    } else if (match.homeGoals < match.awayGoals) {
      away.won++;
      away.points += 3;
      home.lost++;
    } else {
      home.drawn++;
      away.drawn++;
      home.points += 1;
      away.points += 1;
    }
  }

  const table = [...rows.values()];

  for (const row of table) {
    row.goalDiff = row.goalsFor - row.goalsAgainst;
  }

  return table.sort(
    (a, b) =>
      b.points - a.points ||
      b.goalDiff - a.goalDiff ||
      b.goalsFor - a.goalsFor ||
      a.team.localeCompare(b.team)
  );
}
