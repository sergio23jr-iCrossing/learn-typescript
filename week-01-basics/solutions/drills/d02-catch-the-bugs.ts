// Drill 02: Catch the bugs
//
// This code has five real bugs, and the type checker finds every one of them.
// Fix the CODE so it does what was clearly intended. Don't change the Player type,
// don't delete lines, and don't add any type annotations or `any`.
//
// For each bug, write a one-line comment above your fix: what was wrong?

type Player = {
  name: string;
  goals: number;
  assists: number;
};

const players: Player[] = [
  { name: "Ana", goals: 12, assists: 3 },
  { name: "Ben", goals: 4, assists: 9 },
  // Bug 1: typo in the property name (the excess property check caught it).
  { name: "Cam", goals: 0, assists: 1 },
];

function totalGoals(list: Player[]): number {
  let total = 0;
  // Bug 2: the property is `goals`, not `goal`.
  for (const p of list) total += p.goals;
  return total;
}

function headline(p: Player): string {
  // Bug 3: the method is toUpperCase, with a capital C.
  return p.name.toUpperCase() + " has " + p.goals + " goals";
}

function percent(part: number, whole: number): string {
  return ((part / whole) * 100).toFixed(1) + "%";
}

// Bug 4: passed a string where a number was required.
const share = percent(12, totalGoals(players));

// `.find()` returns undefined when nothing matches. Give `topName` a sensible
// fallback of "nobody" in that case. (Hint: `?.` and `??`.)
const top = players.find((p) => p.goals > 20);
// Bug 5: `top` may be undefined, so reading `.name` could crash at runtime.
const topName = top?.name ?? "nobody";

// ---- don't edit below ----

type _tests = [Expect<Equal<typeof share, string>>, Expect<Equal<typeof topName, string>>];
console.log(headline(players[0]), share, topName);

// Makes this file a module, so its names don't clash with other files.
export {};
