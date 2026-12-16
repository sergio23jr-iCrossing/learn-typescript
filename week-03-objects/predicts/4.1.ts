// 🔮 Predict 4.1
// My prediction, written BEFORE running `npm run predict predicts/4.1.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

// Also: what's the type of `keys`? (Hover AFTER guessing.)

type Goal = { minute: number; player: string };
type Card = { minute: number; player: string };

function logGoal(goal: Goal) {
  console.log(`⚽ ${goal.player} ${goal.minute}'`);
}

const booking: Card = { minute: 30, player: "Ben" };
logGoal(booking);

const save = { minute: 12, player: "Kim", saved: true };
logGoal(save);

logGoal({ minute: 50, player: "Ana", assist: "Ben" });

const keys = Object.keys(save);
console.log(keys);

// Makes this file a module, so its names don't clash with other Predict files.
export {};
