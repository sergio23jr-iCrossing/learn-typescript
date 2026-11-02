// `addedTime?: number` means it can be left out; inside, its type is number | undefined.
export function formatMinute(minute: number, addedTime?: number): string {
  return addedTime ? `${minute}+${addedTime}'` : `${minute}'`; // 0 and undefined are both falsy
}

// `separator = "-"`: TS infers `string` from the default, so no annotation needed.
export function formatScore(home: number, away: number, separator = "-"): string {
  return `${home}${separator}${away}`;
}

export function formatName(first: string, last: string, short = false): string {
  return short ? `${first[0]}. ${last}` : `${first} ${last}`;
}
