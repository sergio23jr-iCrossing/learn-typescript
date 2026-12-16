/**
 * Exercise 4: Match feed
 *
 * Everything from this week in one place. A live match feed sends events one at a
 * time, and each event moves a match from one state to the next. This is the same
 * shape as a React reducer: (state, action) => new state.
 */
import type { MatchState } from "./03-match-state";
import { assertNever } from "./03-match-state";

/**
 * TODO: define `MatchEvent`, a discriminated union with `type` as the discriminant:
 *   - "kickoff":  nothing else
 *   - "goal":     `side` ("home" or "away") and `minute` (a number)
 *   - "tick":     `minute` (a number): the clock moved on
 *   - "fulltime": nothing else
 *   - "postpone": `reason` (text)
 */
export type MatchEvent =
  { type: "kickoff" } |
  { type: "goal", side: "home" | "away", minute: number } |
  { type: "tick", minute: number } |
  { type: "fulltime" } |
  { type: "postpone", reason: string }

/**
 * Apply one event to a match and return the NEW state. Never change the state you
 * were given (the tests check).
 *
 * The allowed moves:
 *   scheduled + kickoff  → live, minute 0, score [0, 0]
 *   scheduled + postpone → postponed, with the event's reason
 *   live + goal          → still live: that side's score goes up by 1, and the minute
 *                          becomes the goal's minute
 *   live + tick          → still live, with the new minute
 *   live + fulltime      → finished, with the same score
 *
 * Everything else is impossible: a goal before kickoff, a second kickoff, any event
 * after the match is finished or postponed... For those, throw
 *   new Error(`Can't apply ${event.type} to a ${state.status} match`)
 * e.g. "Can't apply goal to a scheduled match".
 *
 * Hints:
 * - Switch on the state first, then on the event inside each case (or the other way
 *   round). Use `assertNever` for both. Write it again here; it's two lines.
 * - If TS complains that `number[]` isn't assignable to `[number, number]`, remember
 *   last week: an array literal is inferred as an array, unless TS can see a tuple is
 *   expected. Writing the new score right inside the returned object literal (or
 *   annotating a variable for it) gives TS that context.
 */
export function applyEvent(state: MatchState, event: MatchEvent): MatchState {
  switch (state.status) {
    case "scheduled":
      switch (event.type) {
        case "kickoff":
          return { status: "live", minute: 0, score: [0, 0] };
        case "postpone":
          return { status: "postponed", reason: event.reason };
        case "goal":
        case "tick":
        case "fulltime":
          throw new Error(`Can't apply ${event.type} to a ${state.status} match`);
        default:
          return assertNever(event);
      }
    case "live":
      switch (event.type) {
        case "goal": {

          const [home, away] = state.score;
          return {
            status: "live",
            minute: event.minute,
            score: event.side === "home" ? [home + 1, away] : [home, away + 1]
          }
        }
        case "tick":
          return { status: "live", minute: event.minute, score: state.score }
        case "fulltime":
          return { status: "finished", score: state.score }
        case "kickoff":
        case "postpone":
          throw new Error(`Can't apply ${event.type} to a ${state.status} match`);
        default:
          return assertNever(event);
      }
    case "finished":
    case "postponed":
      throw new Error(`Can't apply ${event.type} to a ${state.status} match`);
    default:
      return assertNever(state)
  }
}

/**
 * Replay a whole feed, in order, starting from `start`.
 *   replay({ status: "scheduled", kickoff: "19:30" }, [
 *     { type: "kickoff" },
 *     { type: "goal", side: "home", minute: 12 },
 *     { type: "fulltime" },
 *   ])
 *   // { status: "finished", score: [1, 0] }
 *
 * No events? Return `start` unchanged. Hint: a for...of loop works, and so does `.reduce()`.
 */
export function replay(start: MatchState, events: MatchEvent[]): MatchState {
  return events.reduce((state, event) => applyEvent(state, event), start);
}
