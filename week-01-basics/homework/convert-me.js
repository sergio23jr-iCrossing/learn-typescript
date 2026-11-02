// Match utilities for a stats page, written in plain JavaScript.
// It "works" when you test it casually, but there are bugs hiding in here.

export function parseMatch(raw) {
  const [homeGoals, awayGoals] = raw.score.split("-");
  return {
    home: raw.home,
    away: raw.away,
    homeGoals,
    awayGoals,
    playedOn: new Date(raw.date),
  };
}

export function winner(match) {
  if (match.homeGoals > match.awayGoals) return match.home;
  if (match.awayGoals > match.homeGoals) return match.away;
  return "draw";
}

export function totalGoals(matches) {
  return matches.reduce((sum, m) => sum + m.homeGoals + m.awayGoals, 0);
}

export function playerLabel(player) {
  return `${player.name} (${player.positon}) - ${player.goals} goals`;
}

export function topScorers(players, count = 3) {
  return players.sort((a, b) => b.goals - a.goals).slice(0, count);
}

export function formatDate(match) {
  return match.playedOn.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// Try it: node week-01-basics/homework/convert-me.js
const raw = { home: "Ballers", away: "Bulls", score: "10-9", date: "2026-11-01" };
const match = parseMatch(raw);
console.log(winner(match));
console.log(totalGoals([match]));
