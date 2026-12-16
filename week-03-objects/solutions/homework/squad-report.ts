// Reference version of homework/squad-report.ts, including the bonus.

type Position = "GK" | "DF" | "MF" | "FW";

// One shared base instead of repeating id and name three times.
interface Person {
  readonly id: string;
  readonly name: string;
}

// Every property readonly: `readonly` on Squad alone is shallow, and wouldn't have
// stopped `player.goals += 1` (Lesson 2).
interface Player extends Person {
  readonly position: Position;
  readonly goals: number;
}

interface Keeper extends Player {
  readonly position: "GK";
  readonly cleanSheets: number;
}

type Coach = Person & { readonly role: "head" | "assistant" };

type Squad = {
  readonly name: string;
  readonly players: readonly Player[];
};

// Same shape, different `kind`: TypeScript can finally tell a goal from a card (Lesson 4).
type Goal = { readonly kind: "goal"; readonly player: string; readonly minute: number };
type Card = { readonly kind: "card"; readonly player: string; readonly minute: number };

// Every position must have a color: the missing FW is now a type error, not "undefined".
const KIT: Record<Position, string> = { GK: "green", DF: "red", MF: "red", FW: "red" };

export function rosterLine(player: Player): string {
  return `${player.name} (${player.position}) | goals: ${player.goals} | kit: ${KIT[player.position]}`;
}

export function keeperLine(keeper: Keeper): string {
  return `${keeper.name} (GK): ${keeper.cleanSheets} clean sheets`;
}

// Only uses `name`, so that's all it asks for. Now it can welcome a club, a sponsor,
// a referee: anything with a name.
export function welcome(person: { name: string }): string {
  return `Welcome to the Ballers, ${person.name}!`;
}

// Builds a new squad with a new player object. The old squad is left exactly as it was.
export function addGoal(squad: Squad, id: string): Squad {
  return {
    ...squad,
    players: squad.players.map((p) => (p.id === id ? { ...p, goals: p.goals + 1 } : p)),
  };
}

export function goalsToday(goals: readonly Goal[], name: string): number {
  return goals.filter((g) => g.player === name).length;
}

// Bonus: Object.keys(KIT) gives string[], and a string can't index Record<Position, string>.
// Two fixes: loop over the positions you know (fixed order, Position keys)...
const POSITIONS: readonly Position[] = ["GK", "DF", "MF", "FW"];
export function kitSummary(): string[] {
  return POSITIONS.map((pos) => `${pos}: ${KIT[pos]}`);
}
// ...or use Object.entries, when a plain string key is all you need.
export function kitSummaryFromEntries(): string[] {
  return Object.entries(KIT).map(([pos, color]) => `${pos}: ${color}`);
}

// ---- demo ----

const ballers: Squad = {
  name: "Ballers",
  players: [
    { id: "p-kim", name: "Kim Lee", position: "GK", goals: 0 },
    { id: "p-dan", name: "Dan Ruiz", position: "DF", goals: 1 },
    // Bug: "Mf" was a typo. With `position: Position`, it no longer compiles.
    { id: "p-mia", name: "Mia Chen", position: "MF", goals: 3 },
    { id: "p-ana", name: "Ana Lopez", position: "FW", goals: 7 },
  ],
};

const kim: Keeper = { id: "p-kim", name: "Kim Lee", position: "GK", goals: 0, cleanSheets: 6 };
const carla: Coach = { id: "c-carla", name: "Carla Diaz", role: "head" };

const todaysGoals: Goal[] = [{ kind: "goal", player: "Ana Lopez", minute: 12 }];
const todaysCards: Card[] = [
  { kind: "card", player: "Ana Lopez", minute: 55 },
  { kind: "card", player: "Ana Lopez", minute: 81 },
];

console.log(welcome(carla));
for (const player of ballers.players) {
  console.log(rosterLine(player));
}
console.log(keeperLine(kim));

// Ana scores in the 12th minute.
const before = ballers;
const after = addGoal(ballers, "p-ana");
console.log(`Ana's goals before the match: ${before.players[3].goals}, after: ${after.players[3].goals}`);

// Bug: this used to pass todaysCards. Now that Goal and Card have different shapes,
// passing the cards is a type error.
console.log(`Ana scored ${goalsToday(todaysGoals, "Ana Lopez")} today`);

console.log(kitSummary().join(" · "));
