// 🔮 Predict 2.1
// My prediction, written BEFORE running `npm run predict predicts/2.1.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

// Also: `lineup` and `squad.players`: same array or different arrays?

type Squad = {
  readonly name: string;
  readonly players: string[];
};

const squad: Squad = { name: "Ballers", players: ["Ana", "Ben"] };

squad.name = "Bulls";
squad.players.push("Cam");
squad.players = ["Dee"];

const lineup: readonly string[] = squad.players;
lineup.push("Eve");
lineup[0] = "Fay";

console.log(squad);

// Makes this file a module, so its names don't clash with other Predict files.
export {};
