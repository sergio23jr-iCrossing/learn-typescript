// 🔮 Predict 2.1
// My prediction, written BEFORE running `npm run predict predicts/2.1.ts`:
//   Type errors (which lines, and roughly what they say):
// first log : empty
// second log : got Ana
// third log: empty 
// fourth log: got 0
// fifth log: got 3
//
//   What node prints:
//
// Result:
// first log : nothing
// second log : got Ana
// third log: empty 
// fourth log: empty
// fifth log: got 3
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
