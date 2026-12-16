import { combine, leaders, per90, toRows } from "./04-stats-api";
import type { ApiPlayer, PlayerRow, PlayerStats, StatName, StatsResponse } from "./04-stats-api";
import { initials } from "./01-people";
import type { Position } from "./01-people";

// Type checks: these show up in `npm run types`, not in the test run.
type _types = [
  Expect<Equal<StatName, "goals" | "assists" | "minutes">>,
  Expect<Equal<PlayerStats, Record<StatName, number>>>,
  Expect<Equal<ApiPlayer, { readonly name: string; readonly position: Position; readonly stats: PlayerStats }>>,
  Expect<
    Equal<
      StatsResponse,
      { readonly team: string; readonly season: string; readonly players: Record<string, ApiPlayer> }
    >
  >,
  Expect<Equal<PlayerRow["id"], string>>,
  Expect<Equal<PlayerRow["stats"], PlayerStats>>,
  Expect<Equal<ReturnType<typeof toRows>, PlayerRow[]>>,
  Expect<Equal<ReturnType<typeof leaders>, PlayerRow[]>>,
  Expect<Equal<ReturnType<typeof per90>, number | null>>,
  Expect<Equal<ReturnType<typeof combine>, PlayerStats>>,
];

// Every stat is required...
// @ts-expect-error: minutes is missing
const missingStat: PlayerStats = { goals: 1, assists: 0 };
// ...and a row is still an ApiPlayer (Lesson 4: it has everything an ApiPlayer has).
function _rowIsAnApiPlayer(row: PlayerRow): ApiPlayer {
  return row;
}
// A response can't be changed.
function _cantChangeAResponse(response: StatsResponse) {
  // @ts-expect-error: the team name is readonly
  response.team = "Bulls";
}

const players: Record<string, ApiPlayer> = {
  "p-ana": { name: "Ana Lopez", position: "FW", stats: { goals: 12, assists: 4, minutes: 1620 } },
  "p-kim": { name: "Kim Lee", position: "GK", stats: { goals: 0, assists: 1, minutes: 1800 } },
  "p-mia": { name: "Mia Chen", position: "MF", stats: { goals: 5, assists: 9, minutes: 1500 } },
  "p-eve": { name: "Eve Park", position: "FW", stats: { goals: 5, assists: 2, minutes: 900 } },
  "p-dan": { name: "Dan Ruiz", position: "DF", stats: { goals: 1, assists: 2, minutes: 0 } },
};

// Real APIs often send more than your type describes. This one adds `generatedAt`.
// Because it arrives through a variable, not a fresh object literal, it still fits
// StatsResponse (Lesson 4).
const fromServer = { team: "Windy City Ballers", season: "2026-27", generatedAt: "2026-12-16T18:00:00Z", players };
const response: StatsResponse = fromServer;

describe("toRows", () => {
  it("turns the players dictionary into a list, adding each id", () => {
    const rows = toRows(response);
    expect(rows.map((r) => r.id)).toEqual(["p-ana", "p-kim", "p-mia", "p-eve", "p-dan"]);
    expect(rows[0]).toEqual({
      id: "p-ana",
      name: "Ana Lopez",
      position: "FW",
      stats: { goals: 12, assists: 4, minutes: 1620 },
    });
  });

  it("gives rows you can pass anywhere a name is needed", () => {
    expect(toRows(response).map(initials)).toEqual(["AL", "KL", "MC", "EP", "DR"]);
  });

  it("gives an empty list for a team with no players", () => {
    expect(toRows({ team: "New FC", season: "2026-27", players: {} })).toEqual([]);
  });
});

describe("leaders", () => {
  // `readonly`, so leaders has to accept a readonly list.
  const rows: readonly PlayerRow[] = toRows(response);

  it("gives the top 3 by default, highest first", () => {
    expect(leaders(rows, "goals").map((r) => r.name)).toEqual(["Ana Lopez", "Eve Park", "Mia Chen"]);
  });

  it("breaks ties alphabetically", () => {
    // Eve and Mia both have 5 goals: Eve comes first.
    expect(leaders(rows, "goals", 3)[1].name).toBe("Eve Park");
  });

  it("works for any stat, with a custom count", () => {
    expect(leaders(rows, "assists", 1).map((r) => r.name)).toEqual(["Mia Chen"]);
    expect(leaders(rows, "minutes", 2).map((r) => r.name)).toEqual(["Kim Lee", "Ana Lopez"]);
  });

  it("doesn't reorder the list it was given", () => {
    const before = rows.map((r) => r.id);
    leaders(rows, "assists");
    expect(rows.map((r) => r.id)).toEqual(before);
  });
});

describe("per90", () => {
  it("gives goals or assists per 90 minutes, to 2 decimal places", () => {
    const ana = { goals: 12, assists: 4, minutes: 1620 };
    expect(per90(ana, "goals")).toBe(0.67);
    expect(per90(ana, "assists")).toBe(0.22);
  });

  it("returns null for a player who hasn't played", () => {
    expect(per90({ goals: 0, assists: 0, minutes: 0 }, "goals")).toBeNull();
  });

  it("only accepts goals or assists", () => {
    // @ts-expect-error: minutes per 90 minutes isn't a stat
    per90({ goals: 1, assists: 1, minutes: 90 }, "minutes");
  });
});

describe("combine", () => {
  it("adds two stat lines together", () => {
    expect(
      combine({ goals: 12, assists: 4, minutes: 1620 }, { goals: 2, assists: 1, minutes: 270 }),
    ).toEqual({ goals: 14, assists: 5, minutes: 1890 });
  });

  it("returns a new object and leaves both inputs alone", () => {
    const a = { goals: 1, assists: 0, minutes: 90 };
    const b = { goals: 0, assists: 1, minutes: 45 };
    const total = combine(a, b);
    expect(total).not.toBe(a);
    expect(a).toEqual({ goals: 1, assists: 0, minutes: 90 });
    expect(b).toEqual({ goals: 0, assists: 1, minutes: 45 });
  });
});
