// 🔮 Predict 1.2
// My prediction, written BEFORE running `npm run predict predicts/1.2.ts`:
//   Type errors (which lines, and roughly what they say):
//
//   What node prints:
//
// Result:
//

function shout(value: string | number) {
  console.log(value.toString());
  console.log(value.toUpperCase());
}

shout("ana");
shout(7);
