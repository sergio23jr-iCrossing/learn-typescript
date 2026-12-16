export type Position = "GK" | "DF" | "MF" | "FW"; // a union, so it has to be a `type`

export interface Person {
  id: string;
  name: string;
}

export interface Player extends Person {
  position: Position;
  shirt: number;
}

export interface Keeper extends Player {
  position: "GK"; // narrows Player's position: allowed, because "GK" is a Position
  cleanSheets: number;
}

export type Coach = Person & { role: "head" | "assistant" };

// Only `name` is used, so that's all it asks for (Lesson 4). Players, keepers, coaches
// and anything else with a name all fit.
export function initials(person: { name: string }): string {
  return person.name
    .split(" ")
    .map((word) => word[0])
    .join("");
}

export function shirtLabel(player: Player): string {
  return `#${player.shirt} ${player.name} (${player.position})`;
}

export function makeKeeper(player: Player, cleanSheets: number): Keeper {
  // A new object. The return type tells TS that "GK" should stay the literal "GK".
  return { ...player, position: "GK", cleanSheets };
}

export function staffLine(member: Player | Coach): string {
  if ("role" in member) {
    return `${member.name}, ${member.role} coach`;
  }
  return `${member.name}, ${member.position}`;
}
