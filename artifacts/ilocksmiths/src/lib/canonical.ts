import { SITE, SITE_ID } from "@/config/site";
import { allInstallServices } from "@/data/installServices";

import { ORDER_PATH } from "@/data/keyProducts";

const UK_ORIGIN = "https://ilocksmiths.uk";
const LONDON_ORIGIN = "https://ilocksmiths.london";

/** Pages whose main address is on ilocksmiths.london, whichever domain serves them. */
export const LONDON_PRIMARY_PATHS = new Set([ORDER_PATH]);

/** Pages that have their own wording on ilocksmiths.london. */
export const LONDON_UNIQUE_PATHS = new Set(allInstallServices.map((s) => `/services/${s.id}`));

/**
 * Canonical URL for a page. On ilocksmiths.london, pages that still share
 * their text with ilocksmiths.uk point Google at the .uk copy, so the two
 * domains don't compete. Pages with London-specific text keep their own.
 */
export function canonicalFor(path: string) {
  if (LONDON_PRIMARY_PATHS.has(path)) return `${LONDON_ORIGIN}${path}`;
  const origin = SITE_ID === "london" && !LONDON_UNIQUE_PATHS.has(path) ? UK_ORIGIN : SITE.origin;
  return `${origin}${path}`;
}
