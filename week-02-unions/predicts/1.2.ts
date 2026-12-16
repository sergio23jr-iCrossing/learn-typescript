// 🔮 Predict 1.2
// My prediction, written BEFORE running `npm run predict predicts/1.2.ts`:
//   Type errors (which lines, and roughly what they say): itll throw an error on console.log(value.toUpperCase()); seeing that value can be a number and you cant run .toUpperCase on a number
//
//   What node prints: Property 'toUpperCase' does not exist on type 'number'
//
// Result:
//

function shout(value: string | number) {
  console.log(value.toString());
  console.log(value.toUpperCase());
}

shout("ana");
shout(7);
