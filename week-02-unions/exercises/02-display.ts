/**
 * Exercise 2: Display values
 *
 * Stats arrive from different sources in different shapes: sometimes a number,
 * sometimes text, sometimes missing. Practice narrowing (Lesson 2).
 * Annotate every parameter and return type.
 */

/**
 * Turn one stat into display text.
 *   - null or undefined → "–"  (an en dash; copy it from here)
 *   - a number          → rounded to at most 1 decimal place: 3 → "3", 1.25 → "1.3", 0 → "0"
 *   - a string          → trimmed; if nothing is left, "–"
 *
 *   displayStat(null)     // "–"
 *   displayStat(0)        // "0"    <- 0 is a real value, not a missing one
 *   displayStat(1.25)     // "1.3"
 *   displayStat("  MF ")  // "MF"
 *   displayStat("   ")    // "–"
 *
 * The parameter can be a string, a number, null or undefined.
 * Hint: Math.round(n * 10) / 10 rounds to 1 decimal place. String(...) turns it into text.
 */
export function displayStat(value) {
  throw new Error("Not implemented");
}

/**
 * Total goals. Some sources give one number for the whole season; others give a
 * list with one number per match.
 *   totalGoals(7)          // 7
 *   totalGoals([1, 0, 2])  // 3
 *   totalGoals([])         // 0
 */
export function totalGoals(goals) {
  throw new Error("Not implemented");
}

/**
 * Goals per match, ready to display. Either number might be missing.
 * Return "–" if either one is null or undefined, or if `matches` is 0 (no dividing
 * by zero). Otherwise, return displayStat(goals / matches).
 *   goalRate(6, 4)          // "1.5"
 *   goalRate(0, 4)          // "0"   <- careful!
 *   goalRate(3, 0)          // "–"
 *   goalRate(undefined, 4)  // "–"
 *   goalRate(3, null)       // "–"
 *
 * Both parameters are `number | null | undefined`.
 */
export function goalRate(goals, matches) {
  throw new Error("Not implemented");
}
