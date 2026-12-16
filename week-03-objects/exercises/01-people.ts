/**
 * Exercise 1: People at the club
 *
 * Practice `interface`, `extends` and intersections (Lesson 1), and asking for the
 * smallest shape you need (Lesson 4).
 *
 * Step 1: Replace each `unknown` with the real type:
 *   - `Position`: one of "GK", "DF", "MF" or "FW". (Could this one be an interface?)
 *   - `Person`: an INTERFACE with `id` and `name`, both text.
 *   - `Player`: an interface that EXTENDS Person, adding `position` (a Position) and
 *     `shirt` (a number).
 *   - `Keeper`: an interface that extends Player. A keeper's position can only be "GK",
 *     and it adds `cleanSheets` (a number).
 *   - `Coach`: a TYPE, written as an INTERSECTION of Person and an object with `role`:
 *     "head" or "assistant".
 *   Don't repeat a property that a type already gets from the one it builds on.
 *
 * Step 2: Annotate every parameter and return type, then implement the functions.
 */

export type Position = unknown;

export type Person = unknown;

export type Player = unknown;

export type Keeper = unknown;

export type Coach = unknown;

/**
 * Initials, for the little avatar circles: the first letter of each word of the name.
 *   initials({ name: "Ana Lopez" })     // "AL"
 *   initials({ name: "Kim" })           // "K"
 *   initials({ name: "Mary Jo Smith" }) // "MJS"
 *
 * This works for players, keepers, coaches, and anything else with a name. The tests
 * even call it with `{ name: "Windy City Ballers" }`, which isn't a Person at all.
 * What's the SMALLEST type the parameter needs? (Lesson 4)
 */
export function initials(person) {
  throw new Error("Not implemented");
}

/**
 * The label printed on the squad sheet.
 *   shirtLabel(ana)  // "#9 Ana Lopez (FW)"
 */
export function shirtLabel(player) {
  throw new Error("Not implemented");
}

/**
 * The regular keeper is injured, so a player goes in goal. Return a NEW Keeper:
 * the same id, name and shirt, with position "GK" and the given cleanSheets.
 * Don't change the player you were given (the tests check).
 *   makeKeeper(ana, 0)  // { id: "p-ana", name: "Ana Lopez", position: "GK", shirt: 9, cleanSheets: 0 }
 *
 * Hint: spread the player, then override what changes.
 */
export function makeKeeper(player, cleanSheets) {
  throw new Error("Not implemented");
}

/**
 * One line for the staff page. Players show their position; coaches show their role.
 *   staffLine(ana)    // "Ana Lopez, FW"
 *   staffLine(carla)  // "Carla Diaz, head coach"
 *   staffLine(ben)    // "Ben Ode, assistant coach"
 *
 * The parameter is a Player or a Coach. How can you tell them apart? (Week 2, Lesson 2)
 */
export function staffLine(member) {
  throw new Error("Not implemented");
}
