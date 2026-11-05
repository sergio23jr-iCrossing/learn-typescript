// 🔮 Predict 3.2
// My prediction, written BEFORE running `npm run predict predicts/3.2.ts`:
//   Type errors (which lines, and roughly what they say):
// line with const bad: will get flagged becuase we declared 
// two indexes in the array as type number but we assgin it three
//
// the console log will also throw out an error 
// since there is no index of 2 in array of score([0, 1])
//   What node prints:
//
// Result: ✅ 
// Error 1: Type '[number, number, number]' is not assignable to type '[number, number]'.
//  Source has 3 element(s) but target allows only 2.
//
// Error 2: Type '[number, number, number]' is not assignable to type '[number, number]'.
// Source has 3 element(s) but target allows only 2.

const score: [number, number] = [2, 1];
const [home, away] = score;
const bad: [number, number] = [2, 1, 0];

const pair = [2, 1];
pair.push(5);

console.log(home, away, score[2], pair);
