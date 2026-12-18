/** Returns the text in a different letter case: upper-case, or lower-case if it already was upper-case. */
export function differentCase(text: string): string {
  const upper = text.toUpperCase();
  return upper !== text ? upper : text.toLowerCase();
}
