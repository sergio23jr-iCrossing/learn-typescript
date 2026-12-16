// 🔮 Predict 1.1
// My prediction, written BEFORE running `npm run predict predicts/1.1.ts`:
//   Type errors (which lines, and roughly what they say): error for all of them sinbce they are not what tyescript expects as an input
//
//   
//
// Result: What node prints: Argument of type 'string' is not assignable to parameter of type 'Result'.
//

// Also: what return type does TypeScript infer for pointsFor? (Hover AFTER guessing.) 0, 1, 3

type Result = "W" | "D" | "L";

function pointsFor(result: Result) {
  if (result === "W") return 3;
  if (result === "D") return 1;
  return 0;
}

const a = "W";
let b = "D";
const c: string = "L";

console.log(pointsFor(a));
console.log(pointsFor(b));
console.log(pointsFor(c));
console.log(pointsFor("w"));
