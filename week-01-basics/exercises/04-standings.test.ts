import { buildStandings } from "./04-standings";

const row = (team: string, played: number, won: number, drawn: number, lost: number, goalsFor: number, goalsAgainst: number) => ({
  team, played, won, drawn, lost, goalsFor, goalsAgainst,
  goalDiff: goalsFor - goalsAgainst,
  points: won * 3 + drawn,
});

describe("buildStandings", () => {
  it("returns an empty table for no matches", () => {
    expect(buildStandings([])).toEqual([]);
  });

  it("scores a single win", () => {
    expect(buildStandings([{ home: "Ballers", away: "Bulls", homeGoals: 2, awayGoals: 1 }])).toEqual([
      row("Ballers", 1, 1, 0, 0, 2, 1),
      row("Bulls", 1, 0, 0, 1, 1, 2),
    ]);
  });

  it("scores a draw for both teams", () => {
    const table = buildStandings([{ home: "Fire", away: "Bulls", homeGoals: 1, awayGoals: 1 }]);
    expect(table).toEqual([row("Bulls", 1, 0, 1, 0, 1, 1), row("Fire", 1, 0, 1, 0, 1, 1)]);
  });

  it("adds up a whole round of matches", () => {
    const table = buildStandings([
      { home: "Ballers", away: "Bulls", homeGoals: 2, awayGoals: 0 },
      { home: "Fire", away: "Sox", homeGoals: 1, awayGoals: 1 },
      { home: "Bulls", away: "Fire", homeGoals: 3, awayGoals: 1 },
      { home: "Sox", away: "Ballers", homeGoals: 2, awayGoals: 2 },
    ]);
    expect(table).toEqual([
      row("Ballers", 2, 1, 1, 0, 4, 2),
      row("Bulls", 2, 1, 0, 1, 3, 3),
      row("Sox", 2, 0, 2, 0, 3, 3),
      row("Fire", 2, 0, 1, 1, 2, 4),
    ]);
  });

  it("breaks ties on goal difference, then goals scored, then name", () => {
    const table = buildStandings([
      { home: "A", away: "Z", homeGoals: 3, awayGoals: 0 }, // A: +3
      { home: "B", away: "Z", homeGoals: 1, awayGoals: 0 }, // B: +1, 1 scored
      { home: "C", away: "Z", homeGoals: 2, awayGoals: 1 }, // C: +1, 2 scored
      { home: "D", away: "Y", homeGoals: 1, awayGoals: 0 }, // D: +1, 1 scored (ties B, sorts after it)
    ]);
    expect(table.map((r: { team: string }) => r.team)).toEqual(["A", "C", "B", "D", "Y", "Z"]);
  });
});
