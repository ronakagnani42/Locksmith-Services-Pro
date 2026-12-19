import { json, env, escapeHtml, SHOP_EMAIL } from "./_lib/http.js";
import { verifyStripeSignature } from "./_lib/stripe.js";
import { sendEmail, table } from "./_lib/email.js";
import { findKeyType, formatPence, DELIVERY_TIMES } from "../src/data/keyProducts.js";
import { COMPANY } from "../src/config/company.js";

/** Stripe webhook: emails the shop and the customer when a key order is paid. */
export async function POST(request: Request) {
  const secret = env("STRIPE_WEBHOOK_SECRET");
  if (!secret) return json({ error: "Webhook not configured" }, 503);

  const payload = await request.text();
  if (!verifyStripeSignature(payload, request.headers.get("stripe-signature"), secret)) {
    return json({ error: "Invalid signature" }, 400);
  }

  const event = JSON.parse(payload);
  if (event.type !== "checkout.session.completed" || event.data?.object?.payment_status !== "paid") {
    return json({ received: true });
  }

  const s = event.data.object;
  const m = s.metadata ?? {};
  const keyType = findKeyType(m.key_type ?? "");
  const customer = s.customer_details ?? {};
  const shipping = s.collected_information?.shipping_details ?? s.shipping_details ?? {};
  const a = shipping.address ?? customer.address ?? {};
  const address = [shipping.name, a.line1, a.line2, a.city, a.postal_code].filter(Boolean).map(escapeHtml).join("<br>");
  const total = formatPence(s.amount_total ?? 0);
  const ref = escapeHtml(m.order_ref ?? s.client_reference_id ?? s.id);
  const item = `ABS master series ${escapeHtml((keyType?.name ?? "key").toLowerCase())} x${escapeHtml(m.quantity ?? "1")}`;
  const testMode = s.livemode === false ? " [TEST MODE]" : "";

  const rows = table([
    ["Order", ref],
    ["Item", item],
    ["Key number", escapeHtml(m.key_number ?? "")],
    ["System or site", escapeHtml(m.system_name ?? "")],
    ["Notes", escapeHtml(m.notes ?? "")],
    ["Total paid", `${total} (inc. VAT and delivery)`],
    ["Name", escapeHtml(customer.name ?? "")],
    ["Email", escapeHtml(customer.email ?? "")],
    ["Phone", escapeHtml(customer.phone ?? m.customer_phone ?? "")],
    ["Deliver to", address],
  ]);

  await sendEmail({
    to: SHOP_EMAIL(),
    replyTo: customer.email,
    subject: `PAID ABS key order ${m.order_ref ?? ""}: ${keyType?.name ?? ""} x${m.quantity ?? 1} (${total})${testMode}`,
    html: `<p>New paid order. The security card photo and photo ID were sent in the earlier "order started" email for ${ref}. Check them before cutting.</p>${rows}`,
  });

  if (customer.email) {
    await sendEmail({
      to: customer.email,
      replyTo: SHOP_EMAIL(),
      subject: `Your iLocksmiths ABS key order ${m.order_ref ?? ""} is confirmed`,
      html:
        `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">` +
        `<p>Hi ${escapeHtml(customer.name ?? "")},</p>` +
        `<p>Thanks for your order. We've received your payment of <b>${total}</b>. ` +
        `We'll check your security card and photo ID against our records before we cut your keys, and contact you if anything doesn't match.</p>` +
        `<p>${escapeHtml(DELIVERY_TIMES)}</p>` +
        rows +
        `<p>Questions? Reply to this email or call 0330 054 5911.</p><p>${escapeHtml(COMPANY.legalName)}</p></div>`,
    });
  }

  return json({ received: true });
}
