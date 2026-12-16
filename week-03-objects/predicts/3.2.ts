// 🔮 Predict 3.2
// My prediction, written BEFORE running `npm run predict predicts/3.2.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

// Also: what's the type of `loose.FW`? (Hover AFTER guessing.)

type Position = "GK" | "DF" | "MF" | "FW";

const squadSize: Record<Position, number> = { GK: 2, DF: 6, MF: 6 };
const kitColor: Record<Position, string> = { GK: "green", DF: "red", MF: "red", FW: "red", SUB: "grey" };
const loose: Record<string, number> = { GK: 2, SUB: 5 };

console.log(squadSize.FW, loose.FW);

// Makes this file a module, so its names don't clash with other Predict files.
export {};
