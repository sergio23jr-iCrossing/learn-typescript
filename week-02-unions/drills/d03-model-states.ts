// Drill 03: Model the states
//
// Replace each `unknown` with a discriminated union (Lesson 3). Below the line:
// - the valid examples must compile,
// - every line marked `@ts-expect-error` must FAIL to compile. Those are the impossible
//   states your type has to reject. (If your type allows one, the error you'll see is
//   "Unused '@ts-expect-error' directive.")
// - `message()` must compile, so your types have to let TS narrow.

// 1. Loading data in a React component. You'll write this exact type at work.
//    The status is "idle", "loading", "success" (with `data`: a list of player names)
//    or "error" (with `message`: text). Use `status` as the discriminant.
type FetchState = { status: "idle" } |
{ status: "loading" } |
{ status: "success", data: string[] } |
{ status: "error", message: string };

// 2. A booking in a match. Every booking has a `minute`. A red card also has `straight`:
//    a boolean saying whether it was a straight red (true) or a second yellow (false).
//    Use `color` as the discriminant: "yellow" or "red".
type Booking = { color: "yellow", minute: number, straight?: false } | { color: "red", minute: number, straight: boolean }

// ---- don't edit below ----

const idle: FetchState = { status: "idle" };
const loading: FetchState = { status: "loading" };
const loaded: FetchState = { status: "success", data: ["Ana", "Ben"] };
const failed: FetchState = { status: "error", message: "Network down" };

// @ts-expect-error: success needs its data
const bad1: FetchState = { status: "success" };
// @ts-expect-error: while loading, there's no data yet
const bad2: FetchState = { status: "loading", data: [] };
// @ts-expect-error: an error needs a message
const bad3: FetchState = { status: "error" };
// @ts-expect-error: "done" isn't a status
const bad4: FetchState = { status: "done" };

const yellow: Booking = { color: "yellow", minute: 30 };
const red: Booking = { color: "red", minute: 70, straight: false };
// @ts-expect-error: a red card has to say whether it was straight
const bad5: Booking = { color: "red", minute: 70 };
// @ts-expect-error: a yellow card can't be "straight"
const bad6: Booking = { color: "yellow", minute: 30, straight: true };
// @ts-expect-error: every booking has a minute
const bad7: Booking = { color: "yellow" };

function message(state: FetchState): string {
  switch (state.status) {
    case "idle":
      return "Press load";
    case "loading":
      return "Loading...";
    case "success":
      return `${state.data.length} players: ${state.data.join(", ")}`;
    case "error":
      return `Something went wrong: ${state.message}`;
  }
}

// Makes this file a module, so its names don't clash with other files.
export { };
