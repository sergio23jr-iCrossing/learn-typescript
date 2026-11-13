// 🔮 Predict 3.1
// My prediction, written BEFORE running `npm run predict predicts/3.1.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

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
