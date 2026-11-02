import { goalDifference, parseScore } from "./03-parse-score";

describe("parseScore", () => {
  it("parses a simple score", () => {
    expect(parseScore("2-1")).toEqual([2, 1]);
  });

  it("allows spaces", () => {
    expect(parseScore(" 3 - 0 ")).toEqual([3, 0]);
  });

  it("handles multi-digit scores", () => {
    expect(parseScore("10-12")).toEqual([10, 12]);
  });

  it.each(["2-x", "", "2", "1-2-3", "-1-2", "1.5-2", " - "])("rejects %j", (bad) => {
    expect(() => parseScore(bad)).toThrow("Invalid score");
  });
});

describe("goalDifference", () => {
  it("subtracts away goals from home goals", () => {
    expect(goalDifference([2, 1])).toBe(1);
    expect(goalDifference([0, 3])).toBe(-3);
    expect(goalDifference([2, 2])).toBe(0);
  });
});
