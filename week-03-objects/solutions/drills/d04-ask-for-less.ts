// Drill 04: Ask for less
//
// Each function below asks for a bigger type than it actually uses, so most calls
// below the line don't compile. Change ONLY the parameter types so that every call
// compiles, by asking for the smallest shape each function uses (Lesson 4).
//
// - Write the shape out, like `{ name: string }`. No `any`, `unknown`, `object` or `{}`.
// - A list the function only reads should be a readonly list (Lesson 2).
// - The `@ts-expect-error` calls must still fail: a function can't accept things it
//   can't work with.

type Player = {
  id: string;
  name: string;
  position: "GK" | "DF" | "MF" | "FW";
  shirt: number;
  goals: number;
};

type Fixture = {
  home: string;
  away: string;
  kickoff: string;
  venue: string;
  referee: string;
};

// Each parameter lists only the properties its body reads.
function greet(player: { name: string }): string {
  return `Welcome, ${player.name}!`;
}

function goalLine(player: { name: string; goals: number }): string {
  return `${player.name}: ${player.goals} goals`;
}

function totalGoals(players: readonly { goals: number }[]): number {
  return players.reduce((sum, p) => sum + p.goals, 0);
}

function kickoffLabel(fixture: { home: string; away: string; kickoff: string }): string {
  return `${fixture.home} v ${fixture.away}, ${fixture.kickoff}`;
}

// ---- don't edit below ----

const ana: Player = { id: "p-ana", name: "Ana Lopez", position: "FW", shirt: 9, goals: 12 };
const coach = { name: "Carla Diaz", role: "head" };
const club = { name: "Windy City Ballers", founded: 2019 };
const legend = { name: "Old Timer", goals: 158, seasons: 14 };
const guestTeam = { name: "Visitors XI", goals: 3 };

greet(ana);
greet(coach);
greet(club);

goalLine(ana);
goalLine(legend);

const everyone: readonly { name: string; goals: number }[] = [ana, legend, guestTeam];
totalGoals(everyone);
totalGoals([ana]);

kickoffLabel({ home: "Ballers", away: "Bulls", kickoff: "19:30" });

// @ts-expect-error: greet needs a name
greet({ goals: 3 });
// @ts-expect-error: goalLine needs goals
goalLine(coach);
// @ts-expect-error: kickoffLabel needs a kickoff time
kickoffLabel({ home: "Ballers", away: "Bulls" });

// `Parameters<typeof fn>[0]` means "the type of fn's first parameter" (week 5).
type _tests = [
  Expect<Equal<Parameters<typeof greet>[0], { name: string }>>,
  Expect<Equal<Parameters<typeof goalLine>[0], { name: string; goals: number }>>,
  Expect<Equal<Parameters<typeof totalGoals>[0], readonly { goals: number }[]>>,
  Expect<Equal<Parameters<typeof kickoffLabel>[0], { home: string; away: string; kickoff: string }>>,
];

// Makes this file a module, so its names don't clash with other files.
export {};
