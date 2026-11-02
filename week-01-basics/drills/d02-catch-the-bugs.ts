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
  { name: "Cam", goals: 0, asists: 1 },
];

function totalGoals(list: Player[]): number {
  let total = 0;
  for (const p of list) total += p.goal;
  return total;
}

function headline(p: Player): string {
  return p.name.toUppercase() + " has " + p.goals + " goals";
}

function percent(part: number, whole: number): string {
  return ((part / whole) * 100).toFixed(1) + "%";
}

const share = percent("12", totalGoals(players));

// `.find()` returns undefined when nothing matches. Give `topName` a sensible
// fallback of "nobody" in that case. (Hint: `?.` and `??`.)
const top = players.find((p) => p.goals > 20);
const topName = top.name;

// ---- don't edit below ----

type _tests = [Expect<Equal<typeof share, string>>, Expect<Equal<typeof topName, string>>];
console.log(headline(players[0]), share, topName);

// Makes this file a module, so its names don't clash with other files.
export {};
