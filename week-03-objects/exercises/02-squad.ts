/**
 * Exercise 2: The squad
 *
 * Practice `readonly` (Lesson 2). Every function here returns NEW data and never
 * changes what it was given. This time, make the types enforce that, so TypeScript
 * catches a mistake before the tests do.
 *
 * Step 1: Define `Squad`: a `name` (text) and `players` (a list of Player). Neither
 *   property can be reassigned, AND the list itself can't be changed.
 *   (Lesson 2, "readonly is shallow".)
 * Step 2: Annotate every parameter and return type, then implement the functions.
 *   Any parameter that's a list of players should be a readonly list.
 */
import type { Player } from "./01-people";

export type Squad = unknown;

/**
 * Add a player to the end of the squad. Returns a NEW squad.
 * If a player with the same id is already in it, throw
 *   new Error(`${player.name} is already in ${squad.name}`)
 *   addPlayer(ballers, cam)  // ballers' players, then cam
 */
export function addPlayer(squad, player) {
  throw new Error("Not implemented");
}

/**
 * Remove the player with this id. Returns a NEW squad. If no player has that id,
 * the new squad just has the same players.
 */
export function removePlayer(squad, id) {
  throw new Error("Not implemented");
}

/**
 * The players sorted by shirt number, lowest first, as a NEW array.
 * The list you're given must stay in its original order.
 * (Try `players.sort(...)` first, once your parameter is readonly, and read the error.)
 */
export function byShirt(players) {
  throw new Error("Not implemented");
}

/**
 * Move a player from one squad to another. Returns BOTH new squads, as a tuple:
 * [from without the player, to with the player added at the end].
 * If `from` has no player with that id, throw
 *   new Error(`No player ${id} in ${from.name}`)
 *
 * Hint: you've already written the two halves of this.
 */
export function transfer(from, to, id) {
  throw new Error("Not implemented");
}
