import { env, FROM_EMAIL } from "./http.js";

export type Attachment = { filename: string; content: string /* base64 */ };

/** Send an email through Resend (https://resend.com). Returns false if not configured or failed. */
export async function sendEmail(opts: {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: Attachment[];
}): Promise<boolean> {
  const key = env("RESEND_API_KEY");
  if (!key) {
    console.warn("RESEND_API_KEY not set; email not sent:", opts.subject);
    return false;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: FROM_EMAIL(),
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      reply_to: opts.replyTo,
      attachments: opts.attachments,
    }),
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text());
  return res.ok;
}

/** Simple two-column HTML table for emails. */
export const table = (rows: [string, string | undefined][]) =>
  `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${k}</td><td><b>${v}</b></td></tr>`)
    .join("")}</table>`;
