// 🔮 Predict 4.1
// My prediction, written BEFORE running `npm run predict predicts/4.1.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result: ✅ / ❌   If wrong, why:
//

function greet(name: string, greeting?: string) {
  return `${greeting ?? "Hi"}, ${name}`;
}

console.log(greet("Ana"));
console.log(greet("Ben", "Hola"));
console.log(greet());
console.log(greet("Cam", "Hey", "!"));
