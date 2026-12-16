// Match cards for the stats page.
// It compiles with zero type errors, and it's still wrong. Run it and look closely
// at every line it prints.
//
// Try it, from the repo root: node week-02-unions/homework/match-card.ts

export type Match =
  { status: "scheduled", kickoff: string, home: string, away: string } |
  { status: "live", minute: number, homeGoals: number, awayGoals: number, home: string, away: string } |
  { status: "finished", homeGoals: number, awayGoals: number, home: string, away: string } |
  { status: "postponed", reason: string, home: string, away: string }

export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
};

export function scoreLine(match: Match): string {
  switch (match.status) {
    case "live":
    case "finished":
      return `${match.home} ${match.homeGoals ?? 0}-${match.awayGoals ?? 0} ${match.away}`;
    default: throw new Error(`Can't apply goals to a ${match.status} match`);
  }
}

export function renderCard(match: Match): string {
  switch (match.status) {
    case "scheduled":
      return `${match.home} v ${match.away}, ${match.kickoff}`
    case "live":
      return `LIVE ${match.minute}' | ${scoreLine(match)}`
    case "finished":
      return `FT | ${scoreLine(match)}`
    case "postponed":
      return `${match.home} v ${match.away}: postponed (${match.reason})`
    default:
      assertNever(match)
  }
}

export function isOver(match: Match): boolean {
  return match.status === "finished";
}

// ---- demo ----

const matches: Match[] = [
  { home: "Ballers", away: "Bulls", status: "scheduled", kickoff: "19:30" },
  { home: "Fire", away: "Sox", status: "live", minute: 67, homeGoals: 2, awayGoals: 1 },
  { home: "Cubs", away: "Hawks", status: "finished", homeGoals: 3, awayGoals: 1 },
  { home: "Sky", away: "Wolves", status: "live", homeGoals: 1, awayGoals: 1, minute: 90 },
  { home: "Red Stars", away: "Wind", status: "postponed", reason: "Fan protests" },
  { home: "Ballers", away: "Fire", status: "scheduled", kickoff: "20:00" },
];

for (const match of matches) {
  console.log(renderCard(match));
}
