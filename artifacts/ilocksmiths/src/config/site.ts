// The same build is served on two domains. Each gets its own wording,
// canonical URL and sitemap so the two sites don't compete on Google.
export type SiteId = "uk" | "london";

const host = typeof window !== "undefined" ? window.location.hostname : "";

export const SITE_ID: SiteId = host.endsWith("ilocksmiths.london") ? "london" : "uk";

export const SITE = {
  uk: { origin: "https://ilocksmiths.uk", name: "iLocksmiths" },
  london: { origin: "https://ilocksmiths.london", name: "iLocksmiths London" },
}[SITE_ID];

/** Pick the wording for the current domain. */
export const bySite = <T,>(v: { uk: T; london: T }): T => v[SITE_ID];
