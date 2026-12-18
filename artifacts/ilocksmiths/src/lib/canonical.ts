import { SITE, SITE_ID } from "@/config/site";
import { allInstallServices } from "@/data/installServices";

const UK_ORIGIN = "https://ilocksmiths.uk";

/** Pages that have their own wording on ilocksmiths.london. */
export const LONDON_UNIQUE_PATHS = new Set(allInstallServices.map((s) => `/services/${s.id}`));

/**
 * Canonical URL for a page. On ilocksmiths.london, pages that still share
 * their text with ilocksmiths.uk point Google at the .uk copy, so the two
 * domains don't compete. Pages with London-specific text keep their own.
 */
export function canonicalFor(path: string) {
  const origin = SITE_ID === "london" && !LONDON_UNIQUE_PATHS.has(path) ? UK_ORIGIN : SITE.origin;
  return `${origin}${path}`;
}
