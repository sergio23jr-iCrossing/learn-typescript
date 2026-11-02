export type Player = {
  name: string;
  position: string;
  goals: number;
  assists?: number; // optional: reading it gives number | undefined
};

export function totalGoals(players: Player[]): number {
  let total = 0;
  for (const player of players) total += player.goals;
  return total;
  // Or: return players.reduce((sum, p) => sum + p.goals, 0);
  // (sum and p need no annotations there: contextual typing.)
}

export function goalContributions(player: Player): number {
  // `player.assists` is number | undefined, so TS won't let you add it directly.
  // `?? 0` replaces undefined (or null) with 0, and keeps a real 0 as 0.
  // (`|| 0` would work here too, but `??` says exactly what you mean.)
  return player.goals + (player.assists ?? 0);
}
