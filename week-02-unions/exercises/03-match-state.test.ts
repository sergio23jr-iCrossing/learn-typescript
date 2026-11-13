import { badge, currentScore, matchLine } from "./03-match-state";
import type { assertNever, MatchState } from "./03-match-state";

// Type checks: these show up in `npm run types`, not in the test run.
type _types = [
  Expect<
    Equal<
      MatchState,
      | { status: "scheduled"; kickoff: string }
      | { status: "live"; minute: number; score: [number, number] }
      | { status: "finished"; score: [number, number] }
      | { status: "postponed"; reason: string }
    >
  >,
  Expect<Equal<typeof assertNever, (value: never) => never>>,
  Expect<Equal<ReturnType<typeof currentScore>, [number, number] | null>>,
];

const scheduled: MatchState = { status: "scheduled", kickoff: "19:30" };
const live: MatchState = { status: "live", minute: 67, score: [2, 1] };
const finished: MatchState = { status: "finished", score: [2, 1] };
const postponed: MatchState = { status: "postponed", reason: "Snow" };

describe("badge", () => {
  it("shows the right badge for each state", () => {
    expect(badge(scheduled)).toBe("19:30");
    expect(badge(live)).toBe("67'");
    expect(badge(finished)).toBe("FT");
    expect(badge(postponed)).toBe("P");
  });
});

describe("currentScore", () => {
  it("returns the score for live and finished matches", () => {
    expect(currentScore(live)).toEqual([2, 1]);
    expect(currentScore(finished)).toEqual([2, 1]);
  });

  it("returns null when there's no score yet", () => {
    expect(currentScore(scheduled)).toBeNull();
    expect(currentScore(postponed)).toBeNull();
  });
});

describe("matchLine", () => {
  it("formats every state", () => {
    expect(matchLine("Ballers", "Bulls", scheduled)).toBe("Ballers v Bulls, 19:30");
    expect(matchLine("Ballers", "Bulls", live)).toBe("Ballers 2-1 Bulls (67')");
    expect(matchLine("Ballers", "Bulls", finished)).toBe("Ballers 2-1 Bulls (FT)");
    expect(matchLine("Ballers", "Bulls", postponed)).toBe("Ballers v Bulls: postponed (Snow)");
  });

  it("works for a 0-0", () => {
    expect(matchLine("Fire", "Sox", { status: "live", minute: 5, score: [0, 0] })).toBe("Fire 0-0 Sox (5')");
  });
});
