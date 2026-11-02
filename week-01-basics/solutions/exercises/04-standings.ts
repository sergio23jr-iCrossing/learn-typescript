export type Match = {
  home: string;
  away: string;
  homeGoals: number;
  awayGoals: number;
};

export type TableRow = {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
};

function blankRow(team: string): TableRow {
  return { team, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0 };
}

// Updates one team's row with one result, seen from that team's side.
function record(row: TableRow, scored: number, conceded: number): void {
  row.played += 1;
  row.goalsFor += scored;
  row.goalsAgainst += conceded;
  row.goalDiff = row.goalsFor - row.goalsAgainst;
  if (scored > conceded) row.won += 1;
  else if (scored === conceded) row.drawn += 1;
  else row.lost += 1;
  row.points = row.won * 3 + row.drawn;
}

export function buildStandings(matches: Match[]): TableRow[] {
  const rows = new Map<string, TableRow>();

  function rowFor(team: string): TableRow {
    let row = rows.get(team); // type: TableRow | undefined (the team might not be there yet)
    if (!row) {
      row = blankRow(team);
      rows.set(team, row);
    }
    return row; // TS knows it's a TableRow here: the `if` handled the undefined case
  }

  for (const match of matches) {
    record(rowFor(match.home), match.homeGoals, match.awayGoals);
    record(rowFor(match.away), match.awayGoals, match.homeGoals);
  }

  return [...rows.values()].sort(
    (a, b) =>
      b.points - a.points ||
      b.goalDiff - a.goalDiff ||
      b.goalsFor - a.goalsFor ||
      a.team.localeCompare(b.team),
  );
}
