import { byPosition, goalsFor, tallyGoals, topScorer } from "./03-season-stats";
import type { Goal, GoalsByPlayer } from "./03-season-stats";
import type { Player, Position } from "./01-people";

// Type checks: these show up in `npm run types`, not in the test run.
type _types = [
  Expect<Equal<GoalsByPlayer, Record<string, number>>>,
  Expect<Equal<ReturnType<typeof tallyGoals>, GoalsByPlayer>>,
  Expect<Equal<ReturnType<typeof goalsFor>, number>>,
  Expect<Equal<ReturnType<typeof topScorer>, string | null>>,
  Expect<Equal<ReturnType<typeof byPosition>, Record<Position, Player[]>>>,
];

const ana: Player = { id: "p-ana", name: "Ana Lopez", position: "FW", shirt: 9 };
const kim: Player = { id: "p-kim", name: "Kim Lee", position: "GK", shirt: 1 };
const mia: Player = { id: "p-mia", name: "Mia Chen", position: "MF", shirt: 8 };
const eve: Player = { id: "p-eve", name: "Eve Park", position: "FW", shirt: 11 };

const goals: readonly Goal[] = [
  { scorer: "Ana Lopez", minute: 12 },
  { scorer: "Mia Chen", minute: 40 },
  { scorer: "Ana Lopez", minute: 77 },
];

describe("tallyGoals", () => {
  it("counts each player's goals", () => {
    expect(tallyGoals(goals)).toEqual({ "Ana Lopez": 2, "Mia Chen": 1 });
  });

  it("gives an empty tally for no goals", () => {
    expect(tallyGoals([])).toEqual({});
  });

  it("never produces NaN", () => {
    const tally = tallyGoals([{ scorer: "Kim Lee", minute: 90 }]);
    expect(tally["Kim Lee"]).toBe(1);
  });
});

describe("goalsFor", () => {
  it("reads a player's goals", () => {
    expect(goalsFor({ "Ana Lopez": 2 }, "Ana Lopez")).toBe(2);
  });

  it("gives 0 for a player who isn't in the tally", () => {
    expect(goalsFor({ "Ana Lopez": 2 }, "Kim Lee")).toBe(0);
  });
});

describe("topScorer", () => {
  it("finds the player with the most goals", () => {
    expect(topScorer({ "Mia Chen": 3, "Ana Lopez": 5, "Kim Lee": 1 })).toBe("Ana Lopez");
  });

  it("breaks ties alphabetically", () => {
    expect(topScorer({ "Mia Chen": 5, "Ana Lopez": 5 })).toBe("Ana Lopez");
    expect(topScorer({ "Eve Park": 2, "Dan Ruiz": 2, "Mia Chen": 1 })).toBe("Dan Ruiz");
  });

  it("returns null for an empty tally", () => {
    expect(topScorer({})).toBeNull();
  });
});

describe("byPosition", () => {
  it("groups players by position, keeping their order", () => {
    const squad: readonly Player[] = [ana, kim, mia, eve];
    expect(byPosition(squad)).toEqual({ GK: [kim], DF: [], MF: [mia], FW: [ana, eve] });
  });

  it("always has all four positions", () => {
    expect(byPosition([])).toEqual({ GK: [], DF: [], MF: [], FW: [] });
  });

  it("leaves the original list alone", () => {
    const list = [ana, kim];
    byPosition(list);
    expect(list).toEqual([ana, kim]);
  });
});
