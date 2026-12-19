// Generates vercel.json (and the copy at the repo root) from the page list.
// Run `node scripts/gen-vercel.mjs` after adding pages; the build runs it
// with --check and warns if vercel.json is out of date.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const { routes, londonUniqueRoutes, ukSitemapRoutes } = await import(pathToFileURL(resolve(here, "../dist/server/entry-server.js")).href);
const london = [{ type: "host", value: "(.*)ilocksmiths\\.london" }];
const file = (site, p) => `/_p/${site}${p === "/" ? "" : p}/index.html`;

const config = {
  redirects: [
    { source: "/order-keys", destination: "/order-abs-master-keys", permanent: true },
    { source: "/order-keys/:path*", destination: "/order-abs-master-keys/:path*", permanent: true },
  ],
  rewrites: [
    { source: "/sitemap.xml", has: london, destination: "/sitemap-london.xml" },
    { source: "/robots.txt", has: london, destination: "/robots-london.txt" },
    { source: "/sitemap.xml", destination: "/sitemap-uk.xml" },
    { source: "/robots.txt", destination: "/robots-uk.txt" },
    ...routes.map((p) => ({ source: p, has: london, destination: file("london", p) })),
    ...routes.map((p) => ({ source: p, destination: file("uk", p) })),
    { source: "/((?!api/).*)", destination: "/_p/shell.html" },
  ],
};
const json = JSON.stringify(config, null, 2) + "\n";
// Vercel builds from artifacts/ilocksmiths (the project's Root Directory).
const targets = [resolve(here, "../vercel.json")];

if (process.argv.includes("--check")) {
  for (const t of targets) {
    if (readFileSync(t, "utf8") !== json) console.warn(`WARNING: ${t} is out of date. Run node scripts/gen-vercel.mjs and commit.`);
  }
} else {
  for (const t of targets) writeFileSync(t, json);
  console.log(`wrote ${routes.length * 2} page rewrites`);
}

// Sitemaps for each domain.
for (const [site, origin] of [["uk", "https://ilocksmiths.uk"], ["london", "https://ilocksmiths.london"]]) {
  // The .london sitemap lists only pages with London-specific text; the rest canonicalise to .uk.
  const list = site === "london" ? londonUniqueRoutes : ukSitemapRoutes();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list
    .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
  const t = resolve(here, `../public/sitemap-${site}.xml`);
  if (process.argv.includes("--check")) { if (readFileSync(t, "utf8") !== xml) console.warn(`WARNING: sitemap-${site}.xml is out of date.`); }
  else writeFileSync(t, xml);
}
