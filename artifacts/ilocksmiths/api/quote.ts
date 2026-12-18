import { json, escapeHtml, SHOP_EMAIL } from "./_lib/http.js";
import { sendEmail, table, type Attachment } from "./_lib/email.js";

/** POST /api/quote (multipart) → emails a gate/door quote request with photos to the shop. */
export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  const get = (k: string) => escapeHtml(String(form.get(k) ?? "").trim().slice(0, 200));
  if (get("name").length < 2 || get("phone").replace(/\D/g, "").length < 10) return json({ error: "Name and phone are required" }, 400);

  const attachments: Attachment[] = [];
  for (const [i, f] of form.getAll("photos").slice(0, 5).entries()) {
    if (typeof f === "string") continue;
    attachments.push({ filename: f.name || `photo-${i + 1}.jpg`, content: Buffer.from(await f.arrayBuffer()).toString("base64") });
  }

  const ok = await sendEmail({
    to: SHOP_EMAIL(),
    subject: `Quote request: ${get("service")} – ${get("postcode")}`,
    html: table([
      ["Service", get("service")],
      ["Name", get("name")],
      ["Phone", get("phone")],
      ["Postcode", get("postcode")],
      ["Site", get("site")],
      ["Photos", attachments.length ? `${attachments.length} attached` : "none"],
    ]),
    attachments,
  });
  if (!ok) return json({ error: "Email not configured" }, 503);
  return json({ ok: true });
}
