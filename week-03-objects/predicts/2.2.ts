// 🔮 Predict 2.2
// My prediction, written BEFORE running `npm run predict predicts/2.2.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

type LockedStats = { readonly goals: number };
type Stats = { goals: number };

const locked: LockedStats = { goals: 3 };
const open: Stats = locked;
open.goals = 99;

const names: readonly string[] = ["Ana", "Ben"];
const copy: string[] = names;

function addGoal(stats: Stats) {
  stats.goals += 1;
}
addGoal(locked);

console.log(locked.goals);

// Makes this file a module, so its names don't clash with other Predict files.
export {};
