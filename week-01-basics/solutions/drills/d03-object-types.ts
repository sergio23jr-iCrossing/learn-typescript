// Drill 03: Object types
//
// Replace each `unknown` with an object type so the code and checks below compile.
// Read the example values carefully: which properties are always there, and which aren't?

type Venue = {
  name: string;
  city: string;
  capacity: number;
  roof?: boolean; // only one example has it, so it's optional
};

type Match = {
  home: string;
  away: string;
  venue: Venue;
  score?: [number, number]; // upcoming matches have no score yet
};

// ---- don't edit below ----

const wembley: Venue = { name: "Wembley", city: "London", capacity: 90000 };
const soldierField: Venue = { name: "Soldier Field", city: "Chicago", capacity: 61500, roof: false };

const final: Match = { home: "Ballers", away: "Bulls", venue: wembley, score: [2, 1] };
const upcoming: Match = { home: "Bulls", away: "Fire", venue: soldierField };

type _tests = [
  Expect<Equal<Venue["name"], string>>,
  Expect<Equal<Venue["capacity"], number>>,
  Expect<Equal<Venue["roof"], boolean | undefined>>,
  Expect<Equal<Match["venue"], Venue>>,
  Expect<Equal<Match["score"], [number, number] | undefined>>,
];
console.log(final, upcoming);

// Makes this file a module, so its names don't clash with other files.
export {};
