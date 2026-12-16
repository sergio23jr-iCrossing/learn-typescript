// 🔮 Predict 1.1
// My prediction, written BEFORE running `npm run predict predicts/1.1.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

interface Player {
  name: string;
}

interface Player {
  goals: number;
}

const ana: Player = { name: "Ana" };
const ben: Player = { name: "Ben", goals: 2 };

type Club = { name: string };
type Club = { city: string };

console.log(ana, ben);

// Makes this file a module, so its names don't clash with other Predict files.
export {};
