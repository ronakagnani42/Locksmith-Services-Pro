import { useEffect } from "react";
import { SITE } from "@/config/site";
import { canonicalFor } from "@/lib/canonical";

function setMeta(selector: string, attr: string, value: string, create: () => HTMLElement) {
  let el = document.head.querySelector(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}

export function usePageTitle(title: string, description?: string) {
  // During prerendering there is no document: record the head for the HTML file.
  if (typeof document === "undefined") {
    (globalThis as { __HEAD__?: unknown }).__HEAD__ = { title: `${title} | ${SITE.name}`, description };
  }
  useEffect(() => {
    document.title = `${title} | ${SITE.name}`;
    const url = canonicalFor(window.location.pathname);
    setMeta('link[rel="canonical"]', "href", url, () => Object.assign(document.createElement("link"), { rel: "canonical" }));
    setMeta('meta[property="og:url"]', "content", url, () => { const m = document.createElement("meta"); m.setAttribute("property", "og:url"); return m; });
    setMeta('meta[property="og:title"]', "content", document.title, () => { const m = document.createElement("meta"); m.setAttribute("property", "og:title"); return m; });
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
      document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    }
  }, [title, description]);
}
