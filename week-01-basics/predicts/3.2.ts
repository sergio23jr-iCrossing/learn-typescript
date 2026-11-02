// 🔮 Predict 3.2
// My prediction, written BEFORE running `npm run predict predicts/3.2.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result: ✅ / ❌   If wrong, why:
//

const score: [number, number] = [2, 1];
const [home, away] = score;
const bad: [number, number] = [2, 1, 0];

const pair = [2, 1];
pair.push(5);

console.log(home, away, score[2], pair);
