// Reference version of homework/match-card.ts, including the "abandoned" bonus.

// Naming each member makes it easy to write functions that only accept some states
// (see scoreLine).
type Teams = { home: string; away: string };

type ScheduledMatch = Teams & { status: "scheduled"; kickoff: string };
type LiveMatch = Teams & { status: "live"; minute: number; homeGoals: number; awayGoals: number };
type FinishedMatch = Teams & { status: "finished"; homeGoals: number; awayGoals: number };
type PostponedMatch = Teams & { status: "postponed"; reason: string };
type AbandonedMatch = Teams & { status: "abandoned"; minute: number; reason: string };

export type Match = ScheduledMatch | LiveMatch | FinishedMatch | PostponedMatch | AbandonedMatch;
// (`Teams & { ... }` means "has everything in both." It's called an intersection, and
// it's week 3. Repeating `home: string; away: string;` in every member works just as well.)

function assertNever(value: never): never {
  throw new Error(`Unhandled match: ${JSON.stringify(value)}`);
}

// Only live and finished matches have a score, so that's all this accepts.
// No more `?? 0`: the goals can't be missing any more.
export function scoreLine(match: LiveMatch | FinishedMatch): string {
  return `${match.home} ${match.homeGoals}-${match.awayGoals} ${match.away}`;
}

export function renderCard(match: Match): string {
  switch (match.status) {
    case "scheduled":
      return `${match.home} v ${match.away}, ${match.kickoff}`;
    case "live":
      return `LIVE ${match.minute}' | ${scoreLine(match)}`;
    case "finished":
      return `FT | ${scoreLine(match)}`;
    case "postponed":
      return `${match.home} v ${match.away}: postponed (${match.reason})`;
    case "abandoned":
      return `${match.home} v ${match.away}: abandoned after ${match.minute}' (${match.reason})`;
    default:
      return assertNever(match);
  }
  // The old fallback line is gone: every status is handled, and TS can prove it.
}

// The bonus bug: `return match.status === "finished"` compiled fine after "abandoned"
// was added, and quietly said an abandoned match wasn't over. An equality check has no
// exhaustiveness. A switch with assertNever forces a decision for every new status.
export function isOver(match: Match): boolean {
  switch (match.status) {
    case "scheduled":
    case "live":
      return false;
    case "finished":
    case "postponed": // a judgment call: it won't be played today, so it's not "in progress"
    case "abandoned":
      return true;
    default:
      return assertNever(match);
  }
}

// ---- demo ----

const matches: Match[] = [
  { home: "Ballers", away: "Bulls", status: "scheduled", kickoff: "19:30" },
  // Bug 1: "Live" (capital L) isn't a status. The old type allowed any string.
  { home: "Fire", away: "Sox", status: "live", minute: 67, homeGoals: 2, awayGoals: 1 },
  // Bug 2: a finished match with no away score silently showed 3-0. The real score
  // has to come from the data source, so 3-1 here is a stand-in.
  { home: "Cubs", away: "Hawks", status: "finished", homeGoals: 3, awayGoals: 1 },
  // Bug 3: a live match with no minute showed "LIVE undefined'".
  { home: "Sky", away: "Wolves", status: "live", minute: 80, homeGoals: 1, awayGoals: 1 },
  // Bug 4: a postponed match with no reason showed "(undefined)".
  { home: "Red Stars", away: "Wind", status: "postponed", reason: "Waterlogged pitch" },
  // Bug 5: a scheduled match can't have a score. Either the score was junk, or the match
  // had actually started. Here we decided it hadn't started, so the score goes.
  { home: "Ballers", away: "Fire", status: "scheduled", kickoff: "20:00" },
  { home: "Bulls", away: "Sox", status: "abandoned", minute: 63, reason: "Floodlights" },
];

for (const match of matches) {
  console.log(renderCard(match));
}
