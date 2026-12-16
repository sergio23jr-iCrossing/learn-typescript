import type { Position } from "./01-people";

export type StatName = "goals" | "assists" | "minutes";

// Exactly these three keys, all required: a Record with literal-union keys (Lesson 3).
export type PlayerStats = Record<StatName, number>;

export type ApiPlayer = {
  readonly name: string;
  readonly position: Position;
  readonly stats: PlayerStats;
};

export type StatsResponse = {
  readonly team: string;
  readonly season: string;
  readonly players: Record<string, ApiPlayer>; // keyed by player id: an open dictionary
};

export type PlayerRow = ApiPlayer & { readonly id: string };

export function toRows(response: StatsResponse): PlayerRow[] {
  return Object.entries(response.players).map(([id, player]) => ({ id, ...player }));
}

export function leaders(rows: readonly PlayerRow[], stat: StatName, count = 3): PlayerRow[] {
  return [...rows]
    .sort((a, b) => b.stats[stat] - a.stats[stat] || a.name.localeCompare(b.name))
    .slice(0, count);
}

export function per90(stats: PlayerStats, stat: "goals" | "assists"): number | null {
  if (stats.minutes === 0) return null;
  return Math.round(((stats[stat] * 90) / stats.minutes) * 100) / 100;
}

const STAT_NAMES: readonly StatName[] = ["goals", "assists", "minutes"];

export function combine(a: PlayerStats, b: PlayerStats): PlayerStats {
  // Looping over Object.keys(a) gives `string`, which can't index PlayerStats
  // (Lesson 3), so loop over the keys we know instead. Writing out
  // { goals: a.goals + b.goals, ... } by hand works just as well.
  const total: PlayerStats = { goals: 0, assists: 0, minutes: 0 };
  for (const stat of STAT_NAMES) {
    total[stat] = a[stat] + b[stat];
  }
  return total;
}
