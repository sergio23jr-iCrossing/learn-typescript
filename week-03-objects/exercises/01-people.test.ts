import { initials, makeKeeper, shirtLabel, staffLine } from "./01-people";
import type { Coach, Keeper, Person, Player, Position } from "./01-people";

// Type checks: these show up in `npm run types`, not in the test run.
// `Player["position"]` means "the type of Player's `position` property" (week 5).
type _types = [
  Expect<Equal<Position, "GK" | "DF" | "MF" | "FW">>,
  Expect<Equal<Person, { id: string; name: string }>>,
  Expect<Equal<Player["id"], string>>,
  Expect<Equal<Player["position"], Position>>,
  Expect<Equal<Player["shirt"], number>>,
  Expect<Equal<Keeper["position"], "GK">>,
  Expect<Equal<Keeper["shirt"], number>>,
  Expect<Equal<Keeper["cleanSheets"], number>>,
  Expect<Equal<Coach["name"], string>>,
  Expect<Equal<Coach["role"], "head" | "assistant">>,
  Expect<Equal<ReturnType<typeof makeKeeper>, Keeper>>,
];

const ana: Player = { id: "p-ana", name: "Ana Lopez", position: "FW", shirt: 9 };
const kim: Keeper = { id: "p-kim", name: "Kim Lee", position: "GK", shirt: 1, cleanSheets: 6 };
const carla: Coach = { id: "c-carla", name: "Carla Diaz", role: "head" };
const ben: Coach = { id: "c-ben", name: "Ben Ode", role: "assistant" };

// Structural typing (Lesson 4): a keeper fits wherever a player or a person is expected,
// and so does a coach, because they have every property those types ask for.
const keeperAsPlayer: Player = kim;
const keeperAsPerson: Person = kim;
const coachAsPerson: Person = carla;

// @ts-expect-error: a keeper has to play in goal
const notAKeeper: Keeper = { ...ana, cleanSheets: 3 };
// @ts-expect-error: "manager" isn't a coaching role
const notACoach: Coach = { id: "c-x", name: "X", role: "manager" };

describe("initials", () => {
  it("takes the first letter of each word", () => {
    expect(initials({ name: "Ana Lopez" })).toBe("AL");
    expect(initials({ name: "Kim" })).toBe("K");
    expect(initials({ name: "Mary Jo Smith" })).toBe("MJS");
  });

  it("works for players, keepers, coaches, and anything else with a name", () => {
    expect(initials(ana)).toBe("AL");
    expect(initials(kim)).toBe("KL");
    expect(initials(carla)).toBe("CD");
    expect(initials({ name: "Windy City Ballers" })).toBe("WCB");
  });
});

describe("shirtLabel", () => {
  it("shows the shirt number, name and position", () => {
    expect(shirtLabel(ana)).toBe("#9 Ana Lopez (FW)");
    expect(shirtLabel(kim)).toBe("#1 Kim Lee (GK)");
  });
});

describe("makeKeeper", () => {
  it("puts a player in goal", () => {
    expect(makeKeeper(ana, 0)).toEqual({
      id: "p-ana",
      name: "Ana Lopez",
      position: "GK",
      shirt: 9,
      cleanSheets: 0,
    });
  });

  it("returns a new object and leaves the player alone", () => {
    const before = structuredClone(ana);
    const keeper = makeKeeper(ana, 2);
    expect(keeper).not.toBe(ana);
    expect(ana).toEqual(before);
  });
});

describe("staffLine", () => {
  it("shows a player's position", () => {
    expect(staffLine(ana)).toBe("Ana Lopez, FW");
    expect(staffLine(kim)).toBe("Kim Lee, GK");
  });

  it("shows a coach's role", () => {
    expect(staffLine(carla)).toBe("Carla Diaz, head coach");
    expect(staffLine(ben)).toBe("Ben Ode, assistant coach");
  });
});
