/**
 * Exercise 2: Formatting helpers
 *
 * Practice optional parameters (`param?: type`) and default parameters (`param = value`).
 * Annotate every parameter and every return type. For the default parameter, let TS
 * infer its type from the default value: no annotation needed there (Lesson 4).
 */

/**
 * A match minute, football style. `addedTime` is OPTIONAL.
 *   formatMinute(45)      // "45'"
 *   formatMinute(45, 2)   // "45+2'"
 *   formatMinute(90, 0)   // "90'"   <- 0 added time shows nothing
 */
export function formatMinute(minute: number, addedTime = 0): string {

  return addedTime != 0 ? `${minute}+${addedTime}'` : `${minute}'`
}

/**
 * A scoreline. `separator` has a DEFAULT of "-".
 *   formatScore(2, 1)         // "2-1"
 *   formatScore(2, 1, " : ")  // "2 : 1"
 */
export function formatScore(home: number, away: number, separator?: string):string {
  return separator ? `${home}${separator}${away}` : `${home}-${away}`
}

/**
 * A player's display name. `short` has a DEFAULT of false.
 *   formatName("Ana", "Morgan")        // "Ana Morgan"
 *   formatName("Ana", "Morgan", true)  // "A. Morgan"
 */
export function formatName(first:string, last:string, short=false): string {
  return short ? `${first[0]}. ${last}` : `${first} ${last}`
}
