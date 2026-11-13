export type MatchState =
  | { status: "scheduled"; kickoff: string }
  | { status: "live"; minute: number; score: [number, number] }
  | { status: "finished"; score: [number, number] }
  | { status: "postponed"; reason: string };

export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

export function badge(match: MatchState): string {
  switch (match.status) {
    case "scheduled":
      return match.kickoff;
    case "live":
      return `${match.minute}'`;
    case "finished":
      return "FT";
    case "postponed":
      return "P";
    default:
      return assertNever(match);
  }
}

export function currentScore(match: MatchState): [number, number] | null {
  switch (match.status) {
    case "live":
    case "finished":
      return match.score; // two cases sharing one body: match is live OR finished, and both have a score
    case "scheduled":
    case "postponed":
      return null;
    default:
      return assertNever(match);
  }
}

export function matchLine(home: string, away: string, match: MatchState): string {
  switch (match.status) {
    case "scheduled":
      return `${home} v ${away}, ${match.kickoff}`;
    case "postponed":
      return `${home} v ${away}: postponed (${match.reason})`;
    case "live":
    case "finished": {
      const [h, a] = match.score;
      return `${home} ${h}-${a} ${away} (${badge(match)})`;
    }
    default:
      return assertNever(match);
  }
}
