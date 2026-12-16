// Drill 01: Build on it
//
// 1. Write the three people types below WITHOUT repeating any property that the type
//    they build on already has. Use `extends` where it says "interface" and `&` where
//    it says "type" (Lesson 1).
// 2. The two types in the "fix" section compile, but they're broken: one property in
//    each has quietly become `never` (Lesson 1, Predict 1.2). Fix each type so the
//    examples below the line compile.

type Position = "GK" | "DF" | "MF" | "FW";

interface Person {
  id: string;
  name: string;
}

// An interface: a Person who also has a `badge` (a number).
interface Referee extends Person {
  badge: number;
}

// A type, written with `&`: a Person who also has a `clinic` (text).
type Physio = Person & { clinic: string };

// An interface: a Referee who also has a `flag`: "left" or "right".
// Build it on Referee, not on Person.
interface AssistantReferee extends Referee {
  flag: "left" | "right";
}

// ---- fix these ----

// The API always sends ids as text.
// Before: `id: number` in the second half clashed with `id: string`, so id was never.
type ApiPlayer = { id: string } & { name: string; position: Position };

// A keeper's position is always "GK".
// Before: Position & "Goalkeeper" is never, and because `position` is a literal type,
// TypeScript reduced the WHOLE Keeper type to never, so no object could ever be one.
type Keeper = { id: string; name: string; position: Position } & { position: "GK"; cleanSheets: number };

// ---- don't edit below ----

const ref: Referee = { id: "r-sam", name: "Sam Hill", badge: 42 };
const physio: Physio = { id: "s-jo", name: "Jo Bright", clinic: "Lakeside Sports Clinic" };
const assistant: AssistantReferee = { id: "r-lee", name: "Lee Park", badge: 7, flag: "left" };

// Every assistant referee is a referee, and every physio is a person.
const asReferee: Referee = assistant;
const asPerson: Person = physio;

// @ts-expect-error: a referee needs a badge
const bad1: Referee = { id: "r-x", name: "No Badge" };
// @ts-expect-error: the flag is "left" or "right"
const bad2: AssistantReferee = { id: "r-y", name: "Wrong Side", badge: 1, flag: "up" };
// @ts-expect-error: a physio is a person, so it needs an id
const bad3: Physio = { name: "No Id", clinic: "Somewhere" };

const ana: ApiPlayer = { id: "p-ana", name: "Ana Lopez", position: "FW" };
const kim: Keeper = { id: "p-kim", name: "Kim Lee", position: "GK", cleanSheets: 6 };

type _tests = [
  Expect<Equal<Referee["badge"], number>>,
  Expect<Equal<Physio["clinic"], string>>,
  Expect<Equal<AssistantReferee["flag"], "left" | "right">>,
  Expect<Equal<AssistantReferee["badge"], number>>,
  Expect<Equal<ApiPlayer["id"], string>>,
  Expect<Equal<Keeper["position"], "GK">>,
];

// Makes this file a module, so its names don't clash with other files.
export {};
