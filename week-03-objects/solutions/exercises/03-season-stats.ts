import type { Player, Position } from "./01-people";

export type Goal = { readonly scorer: string; readonly minute: number };

export type GoalsByPlayer = Record<string, number>; // or { [player: string]: number }

export function tallyGoals(goals: readonly Goal[]): GoalsByPlayer {
  const tally: GoalsByPlayer = {};
  for (const goal of goals) {
    // tally[goal.scorer] is typed `number`, but it's undefined the first time.
    tally[goal.scorer] = (tally[goal.scorer] ?? 0) + 1;
  }
  return tally;
}

export function goalsFor(tally: GoalsByPlayer, name: string): number {
  return tally[name] ?? 0;
}

export function topScorer(tally: GoalsByPlayer): string | null {
  let best: string | null = null;
  let bestGoals = 0;
  for (const [name, goals] of Object.entries(tally)) {
    if (best === null || goals > bestGoals || (goals === bestGoals && name < best)) {
      best = name;
      bestGoals = goals;
    }
  }
  return best;
}

export function byPosition(players: readonly Player[]): Record<Position, Player[]> {
  // Without the annotation, `{ GK: [], ... }` would be inferred with never[] arrays.
  const groups: Record<Position, Player[]> = { GK: [], DF: [], MF: [], FW: [] };
  for (const player of players) {
    // Pushing is fine here: these are arrays we just made, not ones we were given.
    groups[player.position].push(player);
  }
  return groups;
}
