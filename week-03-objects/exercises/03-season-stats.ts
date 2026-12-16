/**
 * Exercise 3: Season stats
 *
 * Practice index signatures and `Record` (Lesson 3).
 *
 * Step 1: Define `GoalsByPlayer`: a dictionary from a player's name to how many goals
 *   they've scored. You don't know the names in advance.
 * Step 2: Annotate every parameter and return type, then implement the functions.
 *   Lists you're given should be readonly lists, like in exercise 2.
 */
import type { Player, Position } from "./01-people";

/** One goal: who scored it, and when. (Given: you don't need to change this.) */
export type Goal = { readonly scorer: string; readonly minute: number };

export type GoalsByPlayer = unknown;

/**
 * Count each player's goals.
 *   tallyGoals([
 *     { scorer: "Ana Lopez", minute: 12 },
 *     { scorer: "Mia Chen", minute: 40 },
 *     { scorer: "Ana Lopez", minute: 77 },
 *   ])
 *   // { "Ana Lopez": 2, "Mia Chen": 1 }
 *
 *   tallyGoals([])  // {}
 *
 * Careful: what's actually in the tally the FIRST time you see a name? And what does
 * TypeScript think is there? (Predict 3.1)
 */
export function tallyGoals(goals) {
  throw new Error("Not implemented");
}

/**
 * How many goals one player has. A player who isn't in the tally has 0.
 *   goalsFor({ "Ana Lopez": 2 }, "Ana Lopez")  // 2
 *   goalsFor({ "Ana Lopez": 2 }, "Kim Lee")    // 0
 */
export function goalsFor(tally, name) {
  throw new Error("Not implemented");
}

/**
 * The name of the player with the most goals, or `null` if the tally is empty.
 * If several players share the top spot, return the one that comes first alphabetically.
 *   topScorer({ "Mia Chen": 3, "Ana Lopez": 5 })  // "Ana Lopez"
 *   topScorer({ "Mia Chen": 5, "Ana Lopez": 5 })  // "Ana Lopez"
 *   topScorer({})                                 // null
 *
 * Hint: `Object.entries` gives you [name, goals] pairs.
 */
export function topScorer(tally) {
  throw new Error("Not implemented");
}

/**
 * Group players by position, for the squad page. The result ALWAYS has all four
 * positions, even ones with no players, and keeps the players in their original order.
 *   byPosition([ana, kim, mia])
 *   // { GK: [kim], DF: [], MF: [mia], FW: [ana] }
 *
 * The return type is a Record with Position keys and Player[] values.
 * Hint: start from an object that already has all four keys. What type does TypeScript
 * infer for an empty array `[]` if nothing tells it what goes inside?
 */
export function byPosition(players) {
  throw new Error("Not implemented");
}
