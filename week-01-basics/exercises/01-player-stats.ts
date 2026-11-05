/**
 * Exercise 1: Player stats
 *
 * Step 1: Define the `Player` type below (Lesson 3). A player has:
 *   - name:     text
 *   - position: text, like "FW" or "MF"
 *   - goals:    a number
 *   - assists:  a number, but OPTIONAL (some data sources don't track it)
 *
 * Step 2: Annotate the parameters and return types of both functions, then implement them.
 */

// TODO: describe the shape of a player. `{}` means "an object with no known properties",
// so right now TS won't let you read `.goals` from a Player. Fixing that is step 1.
export type Player = {
  name: string,
  position: "FW" | "MF",
  goals: number,
  assists?: number
};

/**
 * Total goals scored by every player in the list.
 *   totalGoals([{ name: "Ana", position: "FW", goals: 3 }, { name: "Ben", position: "MF", goals: 1 }])  // 4
 *   totalGoals([])  // 0
 */
export function totalGoals(players: Player[]): number {
  let total = 0;

  for (const player of players) {
    total += player.goals;
  }

  return total;
}

/**
 * Goals + assists for one player. A missing `assists` counts as 0.
 *   goalContributions({ name: "Ana", position: "FW", goals: 3, assists: 2 })  // 5
 *   goalContributions({ name: "Ben", position: "MF", goals: 1 })              // 1
 *
 * Hover over `player.assists` once your type is written. What's its type, and why?
 */
export function goalContributions(
  player: {
    name: string;
    position: "FW" | "MF";
    goals: number;
    assists?: number;
  }
): number {
  let total:number = 0
  total = player.goals + (player.assists || 0)
  return total
}
