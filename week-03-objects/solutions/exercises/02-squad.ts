import type { Player } from "./01-people";

// `readonly players` alone would only stop the list being replaced. The second
// `readonly` stops it being changed (push, sort, splice...). Lesson 2, "readonly is shallow".
export type Squad = {
  readonly name: string;
  readonly players: readonly Player[];
};

export function addPlayer(squad: Squad, player: Player): Squad {
  if (squad.players.some((p) => p.id === player.id)) {
    throw new Error(`${player.name} is already in ${squad.name}`);
  }
  return { ...squad, players: [...squad.players, player] };
}

export function removePlayer(squad: Squad, id: string): Squad {
  return { ...squad, players: squad.players.filter((p) => p.id !== id) };
}

export function byShirt(players: readonly Player[]): Player[] {
  // players.sort(...) doesn't compile on a readonly array, so sort a copy.
  return [...players].sort((a, b) => a.shirt - b.shirt);
}

export function transfer(from: Squad, to: Squad, id: string): [Squad, Squad] {
  const player = from.players.find((p) => p.id === id);
  if (!player) {
    throw new Error(`No player ${id} in ${from.name}`);
  }
  // The return type makes this array literal a tuple (week 1, Lesson 3).
  return [removePlayer(from, id), addPlayer(to, player)];
}
