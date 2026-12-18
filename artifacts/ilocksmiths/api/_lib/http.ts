export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export const env = (name: string) => process.env[name]?.trim() || undefined;

export const SHOP_EMAIL = () => env("ORDERS_EMAIL") ?? "sales@ilocksmiths.uk";
export const FROM_EMAIL = () => env("FROM_EMAIL") ?? "iLocksmiths <orders@ilocksmiths.uk>";

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Origin of the site the request came from (ilocksmiths.uk or .london). */
export function siteOrigin(request: Request) {
  const host = request.headers.get("x-forwarded-host") ?? new URL(request.url).host;
  return `https://${host}`;
}
