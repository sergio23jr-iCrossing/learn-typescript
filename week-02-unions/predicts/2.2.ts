// 🔮 Predict 2.2
// Write the type of the variable on each marked line, BEFORE hovering:
//   A:
//   B:
//   C:
//   D:
//   E:
//
// Result: ___ / 5   The one that surprised me, and why:
//

type Player = { name: string; goals: number; assists?: number };
type Keeper = { name: string; saves: number };

function stat(person: Player | Keeper, goals: number | number[] | undefined) {
  if ("saves" in person) {
    person; // A
  } else {
    person; // B
  }

  if (goals === undefined) return;
  goals; // C

  if (Array.isArray(goals)) {
    goals; // D
  } else {
    goals; // E
  }
}

export {};
