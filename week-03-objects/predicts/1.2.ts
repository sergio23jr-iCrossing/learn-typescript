// 🔮 Predict 1.2
// My prediction, written BEFORE running `npm run predict predicts/1.2.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

// Also: hover over `id` on the `kim` line: what type does TypeScript expect there? (Hover AFTER guessing.)

type Person = { id: string; name: string };

interface Player extends Person {
  id: number;
  goals: number;
}

type Keeper = Person & { id: number; saves: number };

const kim: Keeper = { id: 7, name: "Kim", saves: 4 };

console.log(kim.id);

// Makes this file a module, so its names don't clash with other Predict files.
export {};
