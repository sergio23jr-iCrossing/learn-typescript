import { formGuide, pointsFor, resultFor, toResult } from "./01-results";
import type { Result } from "./01-results";

// Type checks: these show up in `npm run types`, not in the test run.
type _types = [
  Expect<Equal<Result, "W" | "D" | "L">>,
  Expect<Equal<ReturnType<typeof toResult>, Result | null>>,
];

describe("resultFor", () => {
  it("gives W, D or L from one team's side", () => {
    expect(resultFor(2, 1)).toBe("W");
    expect(resultFor(1, 1)).toBe("D");
    expect(resultFor(0, 3)).toBe("L");
    expect(resultFor(0, 0)).toBe("D");
  });
});

describe("pointsFor", () => {
  it("gives 3 for a win, 1 for a draw, 0 for a loss", () => {
    expect(pointsFor("W")).toBe(3);
    expect(pointsFor("D")).toBe(1);
    expect(pointsFor("L")).toBe(0);
  });
});

describe("formGuide", () => {
  it("shows the last 5 results by default, oldest first", () => {
    expect(formGuide(["W", "L", "D", "W", "W", "L", "W"])).toBe("DWWLW");
  });

  it("shows everything when there are fewer results than count", () => {
    expect(formGuide(["W", "D"])).toBe("WD");
    expect(formGuide([])).toBe("");
  });

  it("accepts a custom count", () => {
    expect(formGuide(["W", "L", "D"], 2)).toBe("LD");
  });
});

describe("toResult", () => {
  it("reads W, D and L, in either case", () => {
    expect(toResult("W")).toBe("W");
    expect(toResult("d")).toBe("D");
    expect(toResult("l")).toBe("L");
  });

  it.each(["X", "", "WW", "win", " "])("returns null for %j", (bad) => {
    expect(toResult(bad)).toBeNull();
  });

  it("can turn a whole form string back into results", () => {
    const results = [..."wdL"].map(toResult);
    expect(results).toEqual(["W", "D", "L"]);
  });
});
