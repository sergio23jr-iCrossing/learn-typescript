// 🔮 Predict 3.1
// My prediction, written BEFORE running `npm run predict predicts/3.1.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
// upcoming: cant have score since it has status of scheduled
// log: 67' 2-1
//
// Result:
// Object literal may only specify known properties, and 'score' does not exist in type '{ status: "scheduled"; kickoff: string; }'.
// 67' 2-1

type MatchState =
  | { status: "scheduled"; kickoff: string }
  | { status: "live"; minute: number; score: [number, number] }
  | { status: "finished"; score: [number, number] };

function label(match: MatchState): string {
  const [home, away] = match.score;
  if (match.status === "scheduled") return `Kickoff ${match.kickoff}`;
  if (match.status === "live") return `${match.minute}' ${home}-${away}`;
  return `FT ${home}-${away}`;
}

const upcoming: MatchState = { status: "scheduled", kickoff: "19:30", score: [0, 0] };

console.log(label({ status: "live", minute: 67, score: [2, 1] }));
