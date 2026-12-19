/**
 * Phone-sized copies for the floor plan pages' drawings and finished-home
 * carousels. Each listed file has 768w and 1280w WebP siblings in public/
 * (the plan drawings at quality 90 so their lines stay crisp; the cdn photos
 * from the gallery ladders). The original stays the <img src> and the
 * lightbox's image. A file not listed keeps its plain source, so a new
 * drawing or photo never points at a copy that does not exist.
 */
import ladders from "../data/planImageLadders.json";

const LISTED: ReadonlySet<string> = new Set(ladders.srcs);

export function planSrcSet(src: string): string | undefined {
  if (!LISTED.has(src)) return undefined;
  const base = src.replace(/\.(png|webp|jpe?g)$/i, "");
  return `${base}-768.webp 768w, ${base}-1280.webp 1280w`;
}

/** Drawings sit one to a row up to 700px, two to a row above it. */
export const DRAWING_SIZES = "(max-width: 700px) 100vw, 50vw";
/** The carousel shows one photo on a phone and three side by side above 600px. */
export const CAROUSEL_SIZES = "(max-width: 600px) 100vw, 33vw";
