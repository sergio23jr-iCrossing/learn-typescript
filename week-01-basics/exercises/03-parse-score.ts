/**
 * Exercise 3: Parse a score
 *
 * Practice tuples (Lesson 3). Annotate parameters and return types.
 * Both functions work with a `[number, number]` tuple: [homeGoals, awayGoals].
 */

/**
 * Turn a score string into a tuple.
 *   parseScore("2-1")      // [2, 1]
 *   parseScore(" 3 - 0 ")  // [3, 0]     <- spaces around the numbers are fine
 *
 * Throw `new Error("Invalid score")` for anything else:
 *   "2-x", "", "2", "1-2-3", "-1-2", "1.5-2"
 *
 * Hints:
 * - `.split("-")` and `.trim()` are your friends.
 * - `Number("x")` is NaN, and `Number("")` is 0 (!). Checking each part against a
 *   regular expression like /^\d+$/ (one or more digits) avoids both traps.
 */
export function parseScore(input: string): [number, number] {
  const parts = input.split("-").map((part) => part.trim());

  if (parts.length !== 2) {
    throw new Error("Invalid score");
  }

  for (const part of parts) {
    if (!/^\d+$/.test(part)) {
      throw new Error("Invalid score");
    }
  }

  return [Number(parts[0]), Number(parts[1])];
}

/**
 * Home goals minus away goals. Use destructuring to pull the two numbers out.
 *   goalDifference([2, 1])  // 1
 *   goalDifference([0, 3])  // -3
 */
export function goalDifference(score:[number, number]) {
  const [homeGoal, awayGoal] = score;
  return homeGoal - awayGoal
}
