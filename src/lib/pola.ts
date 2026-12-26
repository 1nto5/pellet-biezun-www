/**
 * What a form's field may hold, by the same rules on the page
 * (Formularz.astro, on top of the browser's own checks) and in the Pages
 * Functions (`functions/lib/formularz.ts`), so the page never sends what the
 * function then turns down.
 */

/** Stricter than the browser's own check, which takes an address without a dot: "jan@poczta". */
export const EMAIL = /^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\]+\.[^\s@<>,;:"()[\]\\]+$/;

/**
 * Line breaks of every kind, control characters and invisible formatting
 * characters (such as the one that reverses the text's direction): none of
 * them belongs in what a person types into a form.
 */
export const NIEWIDOCZNE = /[\p{Cc}\p{Cf}\u2028\u2029]+/gu;

/** For a subject or an address: a line break there could start a new header. */
export function jednaLinia(tekst: string): string {
  return tekst.replace(NIEWIDOCZNE, " ").trim();
}
