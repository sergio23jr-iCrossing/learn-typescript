// Drill 02: Lock it
//
// Add `readonly` (to properties, and to array types) so that below the line:
// - every line marked `@ts-expect-error` is rejected: those changes must be impossible,
// - every other line still compiles: some changes are allowed!
// Change only the types and the functions' parameter types, not the function bodies.
// (Lesson 2. Remember: readonly is shallow, and a readonly parameter still accepts a
// normal array.)

type Fixture = {
  readonly home: string;
  readonly away: string;
  kickoff: string; // kickoff times DO get moved, so this one stays writable
};

type Season = {
  readonly name: string;
  readonly fixtures: readonly Fixture[]; // the first readonly stops `= []`, the second stops push and sort
};

function firstKickoff(fixtures: readonly Fixture[]): string {
  return fixtures.length > 0 ? fixtures[0].kickoff : "TBC";
}

function countFixtures(fixtures: readonly Fixture[]): number {
  return fixtures.length;
}

// ---- don't edit below ----

const derby: Fixture = { home: "Ballers", away: "Bulls", kickoff: "19:30" };
derby.kickoff = "20:00"; // allowed: kickoffs move
// @ts-expect-error: the teams in a fixture can't change
derby.home = "Fire";
// @ts-expect-error: the teams in a fixture can't change
derby.away = "Sox";

const season: Season = { name: "2026-27", fixtures: [derby] };
// @ts-expect-error: a season can't be renamed
season.name = "2027-28";
// @ts-expect-error: its fixture list can't be replaced...
season.fixtures = [];
// @ts-expect-error: ...or added to...
season.fixtures.push(derby);
// @ts-expect-error: ...or reordered
season.fixtures.sort((a, b) => a.kickoff.localeCompare(b.kickoff));
season.fixtures[0].kickoff = "21:00"; // allowed: kickoffs are still writable inside the list

// These functions only read their list, so they must accept a season's readonly list...
firstKickoff(season.fixtures);
countFixtures(season.fixtures);
// ...and still accept a normal array.
const loose: Fixture[] = [derby];
countFixtures(loose);

// Makes this file a module, so its names don't clash with other files.
export {};
