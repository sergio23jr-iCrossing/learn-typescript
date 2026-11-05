// 🔮 Predict 4.2
// My prediction, written BEFORE running `npm run predict predicts/4.2.ts`:
//   Type errors (which lines, and roughly what they say):
//    First Error is on averageB we are returning a string if (scores.length === 0)
//   What node prints:
//
// Result: ✅
// Error 1: Type 'string' is not assignable to type 'number'.
// Error 2: Property 'toFixed' does not exist on type 'number | "n/a"'.

function averageA(scores: number[]) {
  if (scores.length === 0) return "n/a";
  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

function averageB(scores: number[]): number {
  if (scores.length === 0) return "n/a";
  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

const rounded = averageA([2, 4]).toFixed(1);
console.log(rounded, averageB([3, 5]));
