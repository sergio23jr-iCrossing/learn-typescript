// Match cards for the stats page.
// It compiles with zero type errors, and it's still wrong. Run it and look closely
// at every line it prints.
//
// Try it, from the repo root: node week-02-unions/homework/match-card.ts

export type Match = {
  home: string;
  away: string;
  status: string; // "scheduled", "live", "finished" or "postponed"
  kickoff?: string; // scheduled matches only, e.g. "19:30"
  minute?: number; // live matches only
  homeGoals?: number; // live and finished matches
  awayGoals?: number; // live and finished matches
  reason?: string; // postponed matches only
};

export function scoreLine(match: Match): string {
  return `${match.home} ${match.homeGoals ?? 0}-${match.awayGoals ?? 0} ${match.away}`;
}

export function renderCard(match: Match): string {
  if (match.status === "scheduled") return `${match.home} v ${match.away}, ${match.kickoff}`;
  if (match.status === "live") return `LIVE ${match.minute}' | ${scoreLine(match)}`;
  if (match.status === "finished") return `FT | ${scoreLine(match)}`;
  if (match.status === "postponed") return `${match.home} v ${match.away}: postponed (${match.reason})`;
  return `${match.home} v ${match.away}`;
}

export function isOver(match: Match): boolean {
  return match.status === "finished";
}

// ---- demo ----

const matches: Match[] = [
  { home: "Ballers", away: "Bulls", status: "scheduled", kickoff: "19:30" },
  { home: "Fire", away: "Sox", status: "Live", minute: 67, homeGoals: 2, awayGoals: 1 },
  { home: "Cubs", away: "Hawks", status: "finished", homeGoals: 3 },
  { home: "Sky", away: "Wolves", status: "live", homeGoals: 1, awayGoals: 1 },
  { home: "Red Stars", away: "Wind", status: "postponed" },
  { home: "Ballers", away: "Fire", status: "scheduled", kickoff: "20:00", homeGoals: 1, awayGoals: 0 },
];

for (const match of matches) {
  console.log(renderCard(match));
}
