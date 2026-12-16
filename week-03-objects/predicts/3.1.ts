// 🔮 Predict 3.1
// My prediction, written BEFORE running `npm run predict predicts/3.1.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

// Also: what's the type of `cam`? (Hover AFTER guessing.)

const goals: { [player: string]: number } = { Ana: 3, Ben: 1 };

const cam = goals["Cam"];
const total = goals.Ana + goals.Cam;

console.log(cam);
console.log(total);
console.log(cam.toFixed(1));

// Makes this file a module, so its names don't clash with other Predict files.
export {};
