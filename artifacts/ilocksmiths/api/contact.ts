import { json, escapeHtml, SHOP_EMAIL } from "./_lib/http.js";
import { sendEmail, table } from "./_lib/email.js";

const s = (v: unknown, max = 1000) => (typeof v === "string" ? escapeHtml(v.trim().slice(0, max)) : "");

/** POST /api/contact → emails the contact form to the shop. */
export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  if (s(b.name).length < 2 || String(b.phone ?? "").replace(/\D/g, "").length < 10) {
    return json({ error: "Name and phone are required" }, 400);
  }
  const ok = await sendEmail({
    to: SHOP_EMAIL(),
    replyTo: typeof b.email === "string" && b.email ? b.email : undefined,
    subject: `Website enquiry: ${s(b.service, 60)} from ${s(b.name, 80)}`,
    html: table([
      ["Service", s(b.service)],
      ["Name", s(b.name)],
      ["Phone", s(b.phone)],
      ["Email", s(b.email)],
      ["Contact by", s(b.contactPreference)],
      ["Message", s(b.message, 3000)],
    ]),
  });
  if (!ok) return json({ error: "Email not configured" }, 503);
  return json({ id: Date.now(), message: "Thank you for your inquiry. We'll be in touch shortly.", createdAt: new Date().toISOString() }, 201);
}
