// 🔮 Predict 4.1
// My prediction, written BEFORE running `npm run predict predicts/4.1.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

// Also: inside the `if`, what's the type of `fromApiB.goals`? (Hover AFTER guessing.)

const text = '{ "name": "Ana", "goals": "3" }';

const fromApiA: any = JSON.parse(text);
const fromApiB: unknown = JSON.parse(text);

console.log(fromApiA.goals + 1);
console.log(fromApiB.goals + 1);

if (typeof fromApiB === "object" && fromApiB !== null && "goals" in fromApiB) {
  console.log(typeof fromApiB.goals);
}

console.log(fromApiA.goalz.toFixed(1));
