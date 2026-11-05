// 🔮 Predict 4.1
// My prediction, written BEFORE running `npm run predict predicts/4.1.ts`:
//   Type errors (which lines, and roughly what they say):
//    The first error will come from console.log(greet()); 
//
//    The second will come from console.log(greet("Cam", "Hey", "!"));
//    since we are passing an extra perameter 
//    becuase we set the first parameter to be required
//   What node prints:
//
// Result: ✅
// Error 1: An argument for 'name' was not provided.
// Error 2: Expected 1-2 arguments, but got 3.

function greet(name: string, greeting?: string) {
  return `${greeting ?? "Hi"}, ${name}`;
}

console.log(greet("Ana"));
console.log(greet("Ben", "Hola"));
console.log(greet());
console.log(greet("Cam", "Hey", "!"));
