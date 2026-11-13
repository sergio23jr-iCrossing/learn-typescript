// Match utilities for a stats page, written in plain JavaScript.
// It "works" when you test it casually, but there are bugs hiding in here.

export type RawMatch = {
  home: string,
  away: string,
  score: string,
  date: string 
}

export type Match = {
  home: string,
  away: string,
  homeGoals: number,
  awayGoals: number,
  playedOn: Date
}

export type Player = {
  name: string,
  position: string,
  goals: number
}

export function parseMatch(raw: RawMatch): Match {
  const [homeGoals, awayGoals] = raw.score.split("-");

  return {
    home: raw.home,
    away: raw.away,
    homeGoals: parseInt(homeGoals),
    awayGoals: parseInt(awayGoals),
    playedOn: new Date(raw.date),
  };
}

export function winner(match: Match): string {
  if (match.homeGoals > match.awayGoals) return match.home;
  if (match.awayGoals > match.homeGoals) return match.away;
  return "draw";
}

export function totalGoals(matches: Match[]):number {
  return matches.reduce((sum, m) => sum + m.homeGoals + m.awayGoals, 0);
}

export function playerLabel(player: Player): string {
  return `${player.name} (${player.position}) - ${player.goals} goals`;
}

export function topScorers(players: Player[], count = 3):Player[] {
  return [...players].sort((a, b) => b.goals - a.goals).slice(0, count);
};

export function formatDate(match: Match): string {
  return match.playedOn.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// Try it: node week-01-basics/homework/convert-me.js
const raw = { home: "Ballers", away: "Bulls", score: "10-9", date: "2026-11-01" };
const match = parseMatch(raw);
console.log(winner(match));
console.log(totalGoals([match]));
