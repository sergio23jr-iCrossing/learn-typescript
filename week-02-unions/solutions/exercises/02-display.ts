export function displayStat(value: string | number | null | undefined): string {
  // `== null` would also work here. Note we DON'T use `if (!value)`: that would treat 0 as missing.
  if (value === null || value === undefined) return "–";
  if (typeof value === "number") return String(Math.round(value * 10) / 10);
  const trimmed = value.trim(); // only string is left
  return trimmed === "" ? "–" : trimmed;
}

export function totalGoals(goals: number | number[]): number {
  if (Array.isArray(goals)) return goals.reduce((sum, g) => sum + g, 0);
  return goals;
}

export function goalRate(goals: number | null | undefined, matches: number | null | undefined): string {
  // `!= null` (two equals signs) rules out both null and undefined in one check.
  // `matches === 0` is checked separately, so a goals value of 0 still counts.
  if (goals == null || matches == null || matches === 0) return "–";
  return displayStat(goals / matches); // both are `number` here
}
