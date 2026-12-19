// Server entry used only by scripts/prerender.mjs to write static HTML
// for every page, so Google can read the content without running JavaScript.
import { renderToString } from "react-dom/server";
import App from "./App";
import { services } from "@/data/services";
import { allInstallServices } from "@/data/installServices";
import { areas } from "@/data/areas";
import { SITE, SITE_ID } from "@/config/site";
import { CONTACT } from "@/config/contact";
import { canonicalFor, LONDON_UNIQUE_PATHS, LONDON_PRIMARY_PATHS } from "@/lib/canonical";

/** Pages listed in the .london sitemap. */
export const londonUniqueRoutes = [...LONDON_PRIMARY_PATHS, ...LONDON_UNIQUE_PATHS];

export const routes = [
  "/", "/services", "/pricing", "/about", "/contact", "/order-abs-master-keys", "/terms", "/privacy", "/areas",
  ...services.map((s) => `/services/${s.id}`),
  ...allInstallServices.map((s) => `/services/${s.id}`),
  ...areas.map((a) => `/areas/${a.slug}`),
];

/** Pages listed in the .uk sitemap (everything except pages whose main address is .london). */
export const ukSitemapRoutes = () => routes.filter((p) => !LONDON_PRIMARY_PATHS.has(p));

export function render(path: string) {
  (globalThis as { __HEAD__?: unknown }).__HEAD__ = undefined;
  const html = renderToString(<App ssrPath={path} />);
  const head = (globalThis as { __HEAD__?: { title: string; description?: string } }).__HEAD__;
  return { html, head, canonical: canonicalFor(path), site: { id: SITE_ID, ...SITE }, telephone: CONTACT.tel.replace("tel:", ""), email: CONTACT.email };
}
