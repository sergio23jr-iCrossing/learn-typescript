import { displayStat, goalRate, totalGoals } from "./02-display";

describe("displayStat", () => {
  it("shows a dash for missing values", () => {
    expect(displayStat(null)).toBe("–");
    expect(displayStat(undefined)).toBe("–");
  });

  it("shows numbers, rounded to at most 1 decimal place", () => {
    expect(displayStat(3)).toBe("3");
    expect(displayStat(1.25)).toBe("1.3");
    expect(displayStat(2.5)).toBe("2.5");
  });

  it("shows 0 as 0, not as missing", () => {
    expect(displayStat(0)).toBe("0");
  });

  it("trims text, and treats blank text as missing", () => {
    expect(displayStat("  MF ")).toBe("MF");
    expect(displayStat("   ")).toBe("–");
    expect(displayStat("")).toBe("–");
  });
});

describe("totalGoals", () => {
  it("passes a season total straight through", () => {
    expect(totalGoals(7)).toBe(7);
    expect(totalGoals(0)).toBe(0);
  });

  it("adds up per-match goals", () => {
    expect(totalGoals([1, 0, 2])).toBe(3);
    expect(totalGoals([])).toBe(0);
  });
});

describe("goalRate", () => {
  it("divides goals by matches", () => {
    expect(goalRate(6, 4)).toBe("1.5");
    expect(goalRate(10, 3)).toBe("3.3");
  });

  it("treats 0 goals as a real value", () => {
    expect(goalRate(0, 4)).toBe("0");
  });

  it("shows a dash when it can't divide", () => {
    expect(goalRate(3, 0)).toBe("–");
    expect(goalRate(undefined, 4)).toBe("–");
    expect(goalRate(3, null)).toBe("–");
    expect(goalRate(null, undefined)).toBe("–");
  });
});
