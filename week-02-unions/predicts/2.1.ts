// 🔮 Predict 2.1
// My prediction, written BEFORE running `npm run predict predicts/2.1.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

// Also: what's the type of `value` on the `return "nothing"` line? (Hover AFTER guessing.)

function describe(value: string | number | null) {
  if (typeof value === "object") {
    return "nothing";
  }
  if (!value) {
    return "empty";
  }
  return `got ${value}`;
}

console.log(describe(null));
console.log(describe("Ana"));
console.log(describe(""));
console.log(describe(0));
console.log(describe(3));
