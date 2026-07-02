// Match the search string and the fragment, but ignore a "?" that acts as an
// optional path parameter modifier (i.e. is immediately followed by "/", "?",
// "#", or the end of the path).
const REDUNDANT_CHARACTERS_EXP = /(?:\?(?![/?#]|$)|#).*$/g

/**
 * Removes search parameters and the fragment
 * from a given URL string.
 */
export function cleanUrl(path: string): string {
  return path.replace(REDUNDANT_CHARACTERS_EXP, '')
}
