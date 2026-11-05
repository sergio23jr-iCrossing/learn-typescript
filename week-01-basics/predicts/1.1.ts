// 🔮 Predict 1.1
// My prediction, written BEFORE running `npm run predict predicts/1.1.ts`:
//   Type errors (which lines, and roughly what they say):
// there will be on error on line 15 becuase we are passing 
// a string in the second perameter when it expects a number 
//   What node prints:
// 
// Result: ✅
//

function add(a: number, b: number): number {
  return a + b;
}

console.log(add(2, 3));
console.log(add(2, "3"));
