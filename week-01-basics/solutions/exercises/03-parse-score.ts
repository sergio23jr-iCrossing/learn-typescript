export function parseScore(input: string): [number, number] {
  const parts = input.split("-").map((part) => part.trim());
  if (parts.length !== 2 || !parts.every((part) => /^\d+$/.test(part))) {
    throw new Error("Invalid score");
  }
  // The explicit return type matters: without it, TS would infer number[] here,
  // and callers would lose the "exactly two numbers" guarantee.
  return [Number(parts[0]), Number(parts[1])];
}

export function goalDifference(score: [number, number]): number {
  const [home, away] = score;
  return home - away;
}
