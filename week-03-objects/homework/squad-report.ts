// Squad report for the stats page.
// Like last week's homework, it compiles with zero type errors, and it's still wrong.
// Run it and read every line it prints.
//
// Try it, from the repo root: node week-03-objects/homework/squad-report.ts

type Player = { id: string; name: string; position: string; goals: number };
type Keeper = { id: string; name: string; position: string; goals: number; cleanSheets: number };
type Coach = { id: string; name: string; role: string };

type Squad = { name: string; players: Player[] };

type Goal = { player: string; minute: number };
type Card = { player: string; minute: number };

// Kit color for each position.
const KIT: { [position: string]: string } = { GK: "green", DF: "red", MF: "red" };

export function rosterLine(player: Player): string {
  return `${player.name} (${player.position}) | goals: ${player.goals} | kit: ${KIT[player.position]}`;
}

export function keeperLine(keeper: Keeper): string {
  return `${keeper.name} (GK): ${keeper.cleanSheets} clean sheets`;
}

export function welcome(person: Player | Coach): string {
  return `Welcome to the Ballers, ${person.name}!`;
}

// Gives a player one more goal, and returns the updated squad.
export function addGoal(squad: Squad, id: string): Squad {
  const player = squad.players.find((p) => p.id === id);
  if (player) {
    player.goals += 1;
  }
  return { ...squad };
}

export function goalsToday(goals: Goal[], name: string): number {
  return goals.filter((g) => g.player === name).length;
}

// ---- demo ----

const ballers: Squad = {
  name: "Ballers",
  players: [
    { id: "p-kim", name: "Kim Lee", position: "GK", goals: 0 },
    { id: "p-dan", name: "Dan Ruiz", position: "DF", goals: 1 },
    { id: "p-mia", name: "Mia Chen", position: "Mf", goals: 3 },
    { id: "p-ana", name: "Ana Lopez", position: "FW", goals: 7 },
  ],
};

const kim: Keeper = { id: "p-kim", name: "Kim Lee", position: "GK", goals: 0, cleanSheets: 6 };
const carla: Coach = { id: "c-carla", name: "Carla Diaz", role: "head" };

const todaysGoals: Goal[] = [{ player: "Ana Lopez", minute: 12 }];
const todaysCards: Card[] = [
  { player: "Ana Lopez", minute: 55 },
  { player: "Ana Lopez", minute: 81 },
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

console.log(`Ana scored ${goalsToday(todaysCards, "Ana Lopez")} today`);
