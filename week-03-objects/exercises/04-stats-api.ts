/**
 * Exercise 4: The stats API
 *
 * Everything from this week in one place: designing types for real API data.
 * The league's stats API sends a response that looks like this:
 *
 *   {
 *     team: "Windy City Ballers",
 *     season: "2026-27",
 *     players: {
 *       "p-ana": { name: "Ana Lopez", position: "FW", stats: { goals: 12, assists: 4, minutes: 1620 } },
 *       "p-kim": { name: "Kim Lee",   position: "GK", stats: { goals: 0,  assists: 1, minutes: 1800 } },
 *     },
 *   }
 *
 * Step 1: Replace each `unknown`:
 *   - `StatName`: "goals", "assists" or "minutes".
 *   - `PlayerStats`: one number for EACH StatName, all required. Which tool from
 *     Lesson 3 means "exactly these keys"?
 *   - `ApiPlayer`: `name`, `position` (a Position) and `stats` (PlayerStats).
 *   - `StatsResponse`: `team`, `season`, and `players`: a dictionary of ApiPlayers,
 *     keyed by player id. (Are the ids a fixed set of keys, or open-ended?)
 *   - `PlayerRow`: an ApiPlayer plus its `id`, written as an INTERSECTION.
 *   A response is data you read, not data you change: make every property of
 *   ApiPlayer, StatsResponse and PlayerRow's `id` readonly. (PlayerStats can stay as is.)
 *
 * Step 2: Annotate every parameter and return type, then implement the functions.
 *   Lists you're given should be readonly lists.
 */
import type { Position } from "./01-people";

export type StatName = unknown;

export type PlayerStats = unknown;

export type ApiPlayer = unknown;

export type StatsResponse = unknown;

export type PlayerRow = unknown;

/**
 * Turn the response's dictionary of players into a list for a table, adding each
 * player's id. Keep the order they appear in the response.
 *   toRows(response)
 *   // [
 *   //   { id: "p-ana", name: "Ana Lopez", position: "FW", stats: { goals: 12, assists: 4, minutes: 1620 } },
 *   //   { id: "p-kim", name: "Kim Lee", position: "GK", stats: { goals: 0, assists: 1, minutes: 1800 } },
 *   // ]
 */
export function toRows(response) {
  throw new Error("Not implemented");
}

/**
 * The top `count` rows for one stat, highest first, as a NEW array. `count` has a
 * DEFAULT of 3. Ties go to the player whose name comes first alphabetically.
 * Don't reorder the list you were given.
 *   leaders(rows, "goals")       // the 3 top scorers
 *   leaders(rows, "assists", 1)  // just the top assister
 *
 * Notice you can read `row.stats[stat]` when `stat` is a StatName. Why is that allowed,
 * when `Object.keys` keys aren't? (Lesson 3)
 */
export function leaders(rows, stat, count) {
  throw new Error("Not implemented");
}

/**
 * Goals or assists per 90 minutes, rounded to 2 decimal places, or `null` for a player
 * who hasn't played (0 minutes). Only "goals" and "assists" are allowed as the stat:
 * "minutes per 90 minutes" makes no sense.
 *   per90({ goals: 12, assists: 4, minutes: 1620 }, "goals")    // 0.67
 *   per90({ goals: 12, assists: 4, minutes: 1620 }, "assists")  // 0.22
 *   per90({ goals: 0, assists: 0, minutes: 0 }, "goals")        // null
 *
 * Hint: Math.round(n * 100) / 100 rounds to 2 decimal places.
 */
export function per90(stats, stat) {
  throw new Error("Not implemented");
}

/**
 * Add two stat lines together, like a player's league and cup stats. Returns a new object.
 *   combine({ goals: 12, assists: 4, minutes: 1620 }, { goals: 2, assists: 1, minutes: 270 })
 *   // { goals: 14, assists: 5, minutes: 1890 }
 *
 * Try writing it with a loop over Object.keys(a) first, and read the error. Then fix it
 * whichever way you like (Lesson 3, "Looping over a Record").
 */
export function combine(a, b) {
  throw new Error("Not implemented");
}
