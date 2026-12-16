import { addPlayer, byShirt, removePlayer, transfer } from "./02-squad";
import type { Squad } from "./02-squad";
import type { Player } from "./01-people";

// Type checks: these show up in `npm run types`, not in the test run.
type _types = [
  Expect<Equal<Squad, { readonly name: string; readonly players: readonly Player[] }>>,
  Expect<Equal<ReturnType<typeof addPlayer>, Squad>>,
  Expect<Equal<ReturnType<typeof removePlayer>, Squad>>,
  Expect<Equal<ReturnType<typeof byShirt>, Player[]>>,
  Expect<Equal<ReturnType<typeof transfer>, [Squad, Squad]>>,
];

// Nothing can change a squad. (This function is never called: it's only here so the
// type checker can confirm each line is rejected.)
function _cantChangeASquad(squad: Squad, player: Player) {
  // @ts-expect-error: a squad can't be renamed
  squad.name = "Bulls";
  // @ts-expect-error: its list can't be replaced
  squad.players = [];
  // @ts-expect-error: and its list can't be changed
  squad.players.push(player);
}

const ana: Player = { id: "p-ana", name: "Ana Lopez", position: "FW", shirt: 9 };
const kim: Player = { id: "p-kim", name: "Kim Lee", position: "GK", shirt: 1 };
const mia: Player = { id: "p-mia", name: "Mia Chen", position: "MF", shirt: 8 };
const dan: Player = { id: "p-dan", name: "Dan Ruiz", position: "DF", shirt: 4 };

const ballers: Squad = { name: "Ballers", players: [ana, kim, mia] };
const bulls: Squad = { name: "Bulls", players: [dan] };

describe("addPlayer", () => {
  it("adds a player to the end", () => {
    expect(addPlayer(ballers, dan)).toEqual({ name: "Ballers", players: [ana, kim, mia, dan] });
  });

  it("leaves the original squad alone", () => {
    const before = structuredClone(ballers);
    addPlayer(ballers, dan);
    expect(ballers).toEqual(before);
  });

  it("refuses a player who's already in the squad", () => {
    expect(() => addPlayer(ballers, kim)).toThrow("Kim Lee is already in Ballers");
  });
});

describe("removePlayer", () => {
  it("removes a player by id", () => {
    expect(removePlayer(ballers, "p-kim")).toEqual({ name: "Ballers", players: [ana, mia] });
  });

  it("keeps the same players when the id isn't there", () => {
    expect(removePlayer(ballers, "p-nobody")).toEqual(ballers);
  });

  it("leaves the original squad alone", () => {
    const before = structuredClone(ballers);
    removePlayer(ballers, "p-ana");
    expect(ballers).toEqual(before);
  });
});

describe("byShirt", () => {
  it("sorts by shirt number, lowest first", () => {
    // This call also checks that byShirt accepts a squad's (readonly) player list.
    const sorted: Player[] = byShirt(ballers.players);
    expect(sorted.map((p) => p.shirt)).toEqual([1, 8, 9]);
  });

  it("returns a new array and leaves the original order alone", () => {
    const list = [ana, kim, mia];
    const result = byShirt(list);
    expect(result).not.toBe(list);
    expect(list.map((p) => p.shirt)).toEqual([9, 1, 8]);
  });
});

describe("transfer", () => {
  it("moves a player from one squad to the other", () => {
    const [newBallers, newBulls] = transfer(ballers, bulls, "p-mia");
    expect(newBallers).toEqual({ name: "Ballers", players: [ana, kim] });
    expect(newBulls).toEqual({ name: "Bulls", players: [dan, mia] });
  });

  it("leaves both original squads alone", () => {
    const before = structuredClone([ballers, bulls]);
    transfer(ballers, bulls, "p-ana");
    expect([ballers, bulls]).toEqual(before);
  });

  it("throws if the player isn't in the first squad", () => {
    expect(() => transfer(ballers, bulls, "p-dan")).toThrow("No player p-dan in Ballers");
  });
});
