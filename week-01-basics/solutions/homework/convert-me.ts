// Reference conversion of homework/convert-me.js.

type RawMatch = {
  home: string;
  away: string;
  score: string; // e.g. "10-9"
  date: string; // e.g. "2026-11-01"
};

type Match = {
  home: string;
  away: string;
  homeGoals: number; // numbers, not strings: that's the whole point
  awayGoals: number;
  playedOn: Date;
};

type Player = {
  name: string;
  position: string;
  goals: number;
};

export function parseMatch(raw: RawMatch): Match {
  // Bug 1 (TS found it): split() gives strings. In the JS version, homeGoals was "10",
  // so winner() compared text ("10" < "9", alphabetically) and totalGoals() glued
  // strings together ("0" + "10" + "9" = "0109").
  const [homeGoals, awayGoals] = raw.score.split("-").map(Number);
  return {
    home: raw.home,
    away: raw.away,
    homeGoals,
    awayGoals,
    playedOn: new Date(raw.date),
  };
}

export function winner(match: Match): string {
  if (match.homeGoals > match.awayGoals) return match.home;
  if (match.awayGoals > match.homeGoals) return match.away;
  return "draw";
}

export function totalGoals(matches: Match[]): number {
  return matches.reduce((sum, m) => sum + m.homeGoals + m.awayGoals, 0);
}

export function playerLabel(player: Player): string {
  // Bug 2 (TS found it): `positon` typo. The JS version printed "undefined".
  return `${player.name} (${player.position}) - ${player.goals} goals`;
}

export function topScorers(players: Player[], count = 3): Player[] {
  // Bug 3 (TS CAN'T find this one): .sort() reorders the array in place, so the
  // caller's list got silently rearranged. The types are all correct, so TS is happy.
  // Copy first with [...players], or use .toSorted() (Node 20+).
  return [...players].sort((a, b) => b.goals - a.goals).slice(0, count);
}

export function formatDate(match: Match): string {
  // Another one TS can't see: new Date("2026-11-01") means midnight UTC, which is
  // the evening of Oct 31 in Chicago, so this would print "Oct 31". Formatting in UTC
  // shows the date that was actually written in the data.
  return match.playedOn.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

// Try it: node week-01-basics/solutions/homework/convert-me.ts
const raw: RawMatch = { home: "Ballers", away: "Bulls", score: "10-9", date: "2026-11-01" };
const match = parseMatch(raw);
console.log(winner(match));
console.log(totalGoals([match]));
