// 🔮 Predict 3.1
// My prediction, written BEFORE running `npm run predict predicts/3.1.ts`:
//   Type errors (which lines, and roughly what they say):
// line 17 because the object is not complete
// line 19 becuase we are assigning a string to assists when it expects a number 
//   What node prints:
//
// Result: ✅ 
//.  i was correct on both d is valid as well FYI 

type Player = {
  name: string;
  goals: number;
  assists?: number;
};

const a: Player = { name: "Ana", goals: 3 };
const b: Player = { name: "Ben" };
const c: Player = { name: "Cam", goals: 1, team: "Ballers" };

const extra = { name: "Dee", goals: 2, team: "Ballers" };
const d: Player = extra;

console.log(a.assists, d);
