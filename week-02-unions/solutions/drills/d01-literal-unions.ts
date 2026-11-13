// Drill 01: Literal unions
//
// 1. Replace each `unknown` with a literal union of the values listed above it.
// 2. Once your types are in, three new errors show up below the line. Fix them without
//    touching the functions or the types: change how the three VALUES at the bottom
//    are declared. (Lesson 1, "The widening gotcha". For `lineup`, remember from last
//    week that object properties always widen, even with `const`.)

// The four positions: "GK", "DF", "MF" and "FW".
type Position = "GK" | "DF" | "MF" | "FW";

// A card is "yellow" or "red".
type CardColor = "yellow" | "red";

// A side of the pitch: "home" or "away".
type Side = "home" | "away";

type LineupEntry = { name: string; position: Position };

function cardLabel(color: CardColor, player: string) {
  return `${color === "red" ? "Red" : "Yellow"} card: ${player}`;
}

function sideName(side: Side, home: string, away: string) {
  return side === "home" ? home : away;
}

// Keep these values; change only how they're declared.
// `let` widened these to string. `const` keeps the literal (or annotate: let firstCard: CardColor = "yellow").
const firstCard = "yellow";
const attackingSide = "home";
// Object properties widen even with `const`, so `position` was string. Annotating the
// array tells TS what each entry should be, and it checks the literals against Position.
const lineup: LineupEntry[] = [
  { name: "Ana", position: "FW" },
  { name: "Ben", position: "MF" },
];

// ---- don't edit below ----

cardLabel(firstCard, "Ana");
sideName(attackingSide, "Ballers", "Bulls");
const starters: LineupEntry[] = lineup;

type _tests = [
  Expect<Equal<Position, "GK" | "DF" | "MF" | "FW">>,
  Expect<Equal<CardColor, "yellow" | "red">>,
  Expect<Equal<Side, "home" | "away">>,
];

// Makes this file a module, so its names don't clash with other files.
export {};
