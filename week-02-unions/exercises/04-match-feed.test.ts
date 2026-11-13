import { applyEvent, replay } from "./04-match-feed";
import type { MatchEvent } from "./04-match-feed";
import type { MatchState } from "./03-match-state";

// Type checks: these show up in `npm run types`, not in the test run.
type _types = [
  Expect<
    Equal<
      MatchEvent,
      | { type: "kickoff" }
      | { type: "goal"; side: "home" | "away"; minute: number }
      | { type: "tick"; minute: number }
      | { type: "fulltime" }
      | { type: "postpone"; reason: string }
    >
  >,
  Expect<Equal<typeof applyEvent, (state: MatchState, event: MatchEvent) => MatchState>>,
  Expect<Equal<typeof replay, (start: MatchState, events: MatchEvent[]) => MatchState>>,
];

const scheduled: MatchState = { status: "scheduled", kickoff: "19:30" };
const live: MatchState = { status: "live", minute: 30, score: [1, 0] };
const finished: MatchState = { status: "finished", score: [1, 0] };
const postponed: MatchState = { status: "postponed", reason: "Snow" };

describe("applyEvent: allowed moves", () => {
  it("kicks off a scheduled match", () => {
    expect(applyEvent(scheduled, { type: "kickoff" })).toEqual({ status: "live", minute: 0, score: [0, 0] });
  });

  it("postpones a scheduled match", () => {
    expect(applyEvent(scheduled, { type: "postpone", reason: "Snow" })).toEqual(postponed);
  });

  it("scores a home goal", () => {
    expect(applyEvent(live, { type: "goal", side: "home", minute: 41 })).toEqual({
      status: "live",
      minute: 41,
      score: [2, 0],
    });
  });

  it("scores an away goal", () => {
    expect(applyEvent(live, { type: "goal", side: "away", minute: 44 })).toEqual({
      status: "live",
      minute: 44,
      score: [1, 1],
    });
  });

  it("moves the clock on", () => {
    expect(applyEvent(live, { type: "tick", minute: 31 })).toEqual({ status: "live", minute: 31, score: [1, 0] });
  });

  it("finishes a live match with the same score", () => {
    expect(applyEvent(live, { type: "fulltime" })).toEqual(finished);
  });
});

describe("applyEvent: never changes the state it's given", () => {
  it.each<[string, MatchState, MatchEvent]>([
    ["kickoff", scheduled, { type: "kickoff" }],
    ["goal", live, { type: "goal", side: "home", minute: 41 }],
    ["tick", live, { type: "tick", minute: 31 }],
    ["fulltime", live, { type: "fulltime" }],
  ])("%s", (_, state, event) => {
    const before = structuredClone(state);
    applyEvent(state, event);
    expect(state).toEqual(before);
  });
});

describe("applyEvent: impossible moves", () => {
  it.each<[MatchState, MatchEvent, string]>([
    [scheduled, { type: "goal", side: "home", minute: 5 }, "Can't apply goal to a scheduled match"],
    [scheduled, { type: "tick", minute: 5 }, "Can't apply tick to a scheduled match"],
    [scheduled, { type: "fulltime" }, "Can't apply fulltime to a scheduled match"],
    [live, { type: "kickoff" }, "Can't apply kickoff to a live match"],
    [live, { type: "postpone", reason: "Fog" }, "Can't apply postpone to a live match"],
    [finished, { type: "goal", side: "away", minute: 95 }, "Can't apply goal to a finished match"],
    [finished, { type: "fulltime" }, "Can't apply fulltime to a finished match"],
    [postponed, { type: "kickoff" }, "Can't apply kickoff to a postponed match"],
  ])("%j + %j throws", (state, event, message) => {
    expect(() => applyEvent(state, event)).toThrow(message);
  });
});

describe("replay", () => {
  it("returns the start state when there are no events", () => {
    expect(replay(scheduled, [])).toEqual(scheduled);
  });

  it("replays a whole match", () => {
    const events: MatchEvent[] = [
      { type: "kickoff" },
      { type: "goal", side: "home", minute: 12 },
      { type: "tick", minute: 30 },
      { type: "goal", side: "away", minute: 55 },
      { type: "goal", side: "home", minute: 88 },
      { type: "fulltime" },
    ];
    expect(replay(scheduled, events)).toEqual({ status: "finished", score: [2, 1] });
  });

  it("can stop partway through, mid-match", () => {
    expect(replay(scheduled, [{ type: "kickoff" }, { type: "goal", side: "away", minute: 9 }])).toEqual({
      status: "live",
      minute: 9,
      score: [0, 1],
    });
  });

  it("throws as soon as an event is impossible", () => {
    expect(() => replay(scheduled, [{ type: "kickoff" }, { type: "fulltime" }, { type: "kickoff" }])).toThrow(
      "Can't apply kickoff to a finished match",
    );
  });
});
