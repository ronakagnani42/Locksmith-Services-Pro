// Writes a static HTML file for every page and both domains into
// dist/public/_p/<site>/<path>/index.html. vercel.json rewrites each
// page URL to its file (by domain). The React app still takes over in the
// browser as before.
import { readFileSync, writeFileSync, mkdirSync, renameSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pub = resolve(here, "../dist/public");
const serverEntry = pathToFileURL(resolve(here, "../dist/server/entry-server.js")).href;
const template = readFileSync(join(pub, "index.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

let count = 0;
for (const siteId of ["uk", "london"]) {
  globalThis.__SITE_ID__ = siteId;
  // A fresh module instance per site, so SITE_ID is re-evaluated.
  const mod = await import(`${serverEntry}?site=${siteId}`);
  for (const path of mod.routes) {
    const { html, head, site, telephone, email } = mod.render(path);
    if (!head?.title) throw new Error(`No title for ${path}`);
    const url = `${site.origin}${path === "/" ? "/" : path}`;
    const schema = {
      "@context": "https://schema.org", "@type": "Locksmith", name: site.name, url: `${site.origin}/`,
      logo: `${site.origin}/logo.png`, image: `${site.origin}/opengraph.jpg`, telephone, email, priceRange: "££",
      areaServed: { "@type": "City", name: "London" },
      address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
    };
    let out = template
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(head.title)}</title>`)
      .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(head.title)}" />`)
      .replace("</head>", `  <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n    <script type="application/ld+json" data-prerendered>${JSON.stringify(schema)}</script>\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    if (head.description) {
      out = out
        .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(head.description)}" />`)
        .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(head.description)}" />`);
    }
    const file = join(pub, "_p", siteId, path, "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, out);
    count++;
  }
}
// Move the plain SPA shell out of the web root: if /index.html existed,
// Vercel would serve it for "/" before our per-domain rewrites run.
mkdirSync(join(pub, "_p"), { recursive: true });
renameSync(join(pub, "index.html"), join(pub, "_p", "shell.html"));
console.log(`prerendered ${count} pages`);
