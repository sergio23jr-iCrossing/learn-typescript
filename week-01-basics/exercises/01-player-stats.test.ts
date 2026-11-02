import { goalContributions, totalGoals } from "./01-player-stats";

describe("totalGoals", () => {
  it("adds up every player's goals", () => {
    expect(
      totalGoals([
        { name: "Ana", position: "FW", goals: 3 },
        { name: "Ben", position: "MF", goals: 1, assists: 4 },
        { name: "Cam", position: "DF", goals: 0 },
      ]),
    ).toBe(4);
  });

  it("returns 0 for an empty list", () => {
    expect(totalGoals([])).toBe(0);
  });
});

describe("goalContributions", () => {
  it("adds goals and assists", () => {
    expect(goalContributions({ name: "Ana", position: "FW", goals: 3, assists: 2 })).toBe(5);
  });

  it("treats missing assists as 0", () => {
    expect(goalContributions({ name: "Ben", position: "MF", goals: 1 })).toBe(1);
  });

  it("handles assists of 0", () => {
    expect(goalContributions({ name: "Cam", position: "DF", goals: 0, assists: 0 })).toBe(0);
  });
});
