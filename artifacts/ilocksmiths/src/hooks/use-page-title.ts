import { useEffect } from "react";

const SUFFIX = "iLocksmiths London";

export function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | ${SUFFIX}`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    canonical?.setAttribute("href", `https://ilocksmiths.uk${window.location.pathname}`);
  }, [title, description]);
}
