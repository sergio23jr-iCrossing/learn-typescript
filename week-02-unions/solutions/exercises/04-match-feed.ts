import type { MatchState } from "./03-match-state";

export type MatchEvent =
  | { type: "kickoff" }
  | { type: "goal"; side: "home" | "away"; minute: number }
  | { type: "tick"; minute: number }
  | { type: "fulltime" }
  | { type: "postpone"; reason: string };

function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

// Returns `never` because it always throws. That lets `return invalid(...)` sit at the
// end of a branch without TS asking "what does this branch return?"
function invalid(state: MatchState, event: MatchEvent): never {
  throw new Error(`Can't apply ${event.type} to a ${state.status} match`);
}

export function applyEvent(state: MatchState, event: MatchEvent): MatchState {
  switch (state.status) {
    case "scheduled":
      if (event.type === "kickoff") return { status: "live", minute: 0, score: [0, 0] };
      if (event.type === "postpone") return { status: "postponed", reason: event.reason };
      return invalid(state, event);

    case "live":
      switch (event.type) {
        case "goal": {
          const [home, away] = state.score;
          // Built inside the returned object, so TS knows it's a [number, number] tuple.
          return {
            status: "live",
            minute: event.minute,
            score: event.side === "home" ? [home + 1, away] : [home, away + 1],
          };
        }
        case "tick":
          return { status: "live", minute: event.minute, score: state.score };
        case "fulltime":
          return { status: "finished", score: state.score };
        case "kickoff":
        case "postpone":
          return invalid(state, event);
        default:
          return assertNever(event);
      }

    case "finished":
    case "postponed":
      return invalid(state, event);

    default:
      return assertNever(state);
  }
}

export function replay(start: MatchState, events: MatchEvent[]): MatchState {
  let state = start;
  for (const event of events) {
    state = applyEvent(state, event);
  }
  return state;
  // Or, in one line: return events.reduce(applyEvent, start);
}
