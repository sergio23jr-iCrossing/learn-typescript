// Drill 03: Dictionaries
//
// 1. Replace each `unknown` with a dictionary type (Lesson 3).
// 2. Once KitColors is in, `kitReport` stops compiling. Fix the LOOP, not the types:
//    KitColors must stay keyed by Position. (Lesson 3, "Looping over a Record".)
// Below the line, the valid examples must compile and every `@ts-expect-error` line must fail.

type Position = "GK" | "DF" | "MF" | "FW";
type Result = "W" | "D" | "L";

// Shirt numbers by player name. Any name can be a key.
type ShirtNumbers = Record<string, number>; // or { [name: string]: number }

// League points for each Result. Every Result must be there, and nothing else.
type PointsTable = Record<Result, number>;

// A kit color (text) for each Position. Every Position must be there.
type KitColors = Record<Position, string>;

const POSITIONS: Position[] = ["GK", "DF", "MF", "FW"];

// One line per position, in the order GK, DF, MF, FW, like "GK: green".
function kitReport(kit: KitColors): string[] {
  const lines: string[] = [];
  // Object.keys(kit) gives string[], and a string can't index Record<Position, string>.
  // Looping over the positions we know gives Position keys, and a fixed order too.
  for (const position of POSITIONS) {
    lines.push(`${position}: ${kit[position]}`);
  }
  return lines;
}

// ---- don't edit below ----

const shirts: ShirtNumbers = { "Ana Lopez": 9, "Kim Lee": 1 };
shirts["Eve Park"] = 11;
// @ts-expect-error: a shirt number is a number
shirts["Dan Ruiz"] = "four";

const points: PointsTable = { W: 3, D: 1, L: 0 };
// @ts-expect-error: every result needs its points
const noDraws: PointsTable = { W: 3, L: 0 };
// @ts-expect-error: "X" isn't a result
const extraResult: PointsTable = { W: 3, D: 1, L: 0, X: 5 };

const kit: KitColors = { GK: "green", DF: "red", MF: "red", FW: "red" };
// @ts-expect-error: every position needs a color
const noForwards: KitColors = { GK: "green", DF: "red", MF: "red" };

const report: string[] = kitReport(kit);

type _tests = [
  Expect<Equal<ShirtNumbers, Record<string, number>>>,
  Expect<Equal<PointsTable, Record<Result, number>>>,
  Expect<Equal<KitColors, Record<Position, string>>>,
];

// Makes this file a module, so its names don't clash with other files.
export {};
