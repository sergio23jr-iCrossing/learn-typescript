// 🔮 Predict 2.2
// My prediction, written BEFORE running `npm run predict predicts/2.2.ts`:
//   Type errors (which lines, and roughly what they say):
//     there will be an error on line 12 becuase we are trying to reassign 
//     a variable with type number to a type string
//   What node prints:
//     cannot reassign type string to type number 
// Result: ✅ 
//   I have it corret but forgot to do the second part where you cannot push a number into an 
//   array of strings becuase upon delaration we dont specify number can be an option

let score = 3;
score = 4;
score = "four";

let players = ["Ana", "Ben"];
players.push("Cam");
players.push(7);

console.log(score, players);
