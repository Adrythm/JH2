/**
 * titleWidth.ts: how wide a search title shows in Google's desktop result.
 *
 * Google cuts a title at about 600 pixels of 20px Arial. Width, not character
 * count, decides it: a title of capitals runs over before 60 characters, one
 * of narrow letters fits past it. These are Arial's advance widths (per 1,000
 * units of the em), the same table the Adrythm site audit measures with
 * (T16), so a title that fits here is not flagged there.
 */

/** Arial advance widths per 1,000 units, printable ASCII from space (32) to tilde (126). */
const ARIAL: readonly number[] = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278,
  556, 556, 556, 556, 556, 556, 556, 556, 556, 556,
  278, 278, 584, 584, 584, 556, 1015,
  667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611,
  278, 278, 278, 469, 556, 333,
  556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500,
  334, 260, 334, 584,
];
/** A character outside the table: an average lowercase letter. */
const OTHER = 556;
const WIDE: Record<string, number> = { "–": 556, "—": 1000, "‘": 222, "’": 222, "“": 333, "”": 333, "…": 1000, " ": 278, "·": 278, "•": 350 };

/** Google's desktop title: 20px Arial, cut at about 600 pixels. */
export const TITLE_PX = 600;

/** A title's width in pixels in 20px Arial, rounded as the audit rounds it. */
export function titleWidth(text: string): number {
  let units = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0)!;
    units += code >= 32 && code <= 126 ? ARIAL[code - 32]! : WIDE[ch] ?? OTHER;
  }
  return Math.round((units * 20) / 1000);
}
