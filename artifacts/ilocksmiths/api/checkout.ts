import {
  DELIVERY_PENCE, KEY_PRICE_PENCE, KEY_NET_PENCE, MAX_KEYS, ORDER_PATH, findKeyType, formatPence, orderTotalPence,
} from "../src/data/keyProducts.js";
import { json, env, escapeHtml, siteOrigin, SHOP_EMAIL } from "./_lib/http.js";
import { stripe } from "./_lib/stripe.js";
import { sendEmail, table, type Attachment } from "./_lib/email.js";

type Photo = { name: string; kind: "card" | "id"; data: string /* base64 jpeg */ };
type OrderBody = {
  keyNumber: string;
  systemName: string;
  keyType: string;
  quantity: number;
  notes?: string;
  keyholderConfirmed: boolean;
  name: string;
  email: string;
  phone: string;
  acceptTerms: boolean;
  photos?: Photo[];
};

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** GET /api/checkout → whether online ordering is switched on. */
export function GET() {
  return json({ enabled: Boolean(env("STRIPE_SECRET_KEY")) });
}

/** POST /api/checkout → validates the order, emails the shop, returns a Stripe Checkout URL. */
export async function POST(request: Request) {
  if (!env("STRIPE_SECRET_KEY")) return json({ error: "Online ordering is not available yet." }, 503);

  let body: OrderBody;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  const keyNumber = str(body.keyNumber, 40);
  const systemName = str(body.systemName, 120);
  const keyType = findKeyType(str(body.keyType));
  const quantity = Math.floor(Number(body.quantity));
  const name = str(body.name, 100);
  const email = str(body.email, 200);
  const phone = str(body.phone, 30);
  const notes = str(body.notes, 500);
  const photos = (Array.isArray(body.photos) ? body.photos : []).slice(0, 6);
  const errors: string[] = [];

  if (!keyNumber) errors.push("Enter the key number from your security card");
  if (!systemName) errors.push("Enter the system or site name");
  if (!keyType) errors.push("Choose the key type");
  if (!quantity || quantity < 1 || quantity > MAX_KEYS) errors.push("Choose a valid quantity");
  if (!photos.some((p) => p.kind === "card")) errors.push("Add a photo of your security card");
  if (!photos.some((p) => p.kind === "id")) errors.push("Add the keyholder's photo ID");
  if (!body.keyholderConfirmed) errors.push("Confirm you are the registered keyholder or have their permission");
  if (name.length < 2) errors.push("Enter your name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Enter a valid email");
  if (phone.replace(/\D/g, "").length < 10) errors.push("Enter a valid phone number");
  if (!body.acceptTerms) errors.push("Accept the terms, refund and privacy policy");
  if (photos.some((p) => typeof p.data !== "string" || p.data.length > 1_500_000)) errors.push("A photo is too large");
  if (errors.length || !keyType) return json({ error: errors.join(". ") }, 400);

  const orderRef = `IL-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const origin = siteOrigin(request);
  const itemName = `ABS master series ${keyType.name.toLowerCase()}`;
  const details = `Key no. ${keyNumber} | System: ${systemName}${notes ? ` | Notes: ${notes}` : ""}`.slice(0, 490);
  const metadata = {
    order_ref: orderRef, key_type: keyType.id, key_number: keyNumber, system_name: systemName.slice(0, 120),
    quantity: String(quantity), notes: notes.slice(0, 490), customer_phone: phone,
  };

  let session: { id: string; url: string };
  try {
    session = await stripe("POST", "checkout/sessions", {
      mode: "payment",
      client_reference_id: orderRef,
      customer_email: email,
      line_items: [
        {
          quantity,
          price_data: {
            currency: "gbp",
            unit_amount: KEY_PRICE_PENCE,
            product_data: {
              name: itemName,
              description: `${formatPence(KEY_NET_PENCE)} + VAT each. Key no. ${keyNumber}, ${systemName}`.slice(0, 490),
            },
          },
        },
      ],
      shipping_address_collection: { allowed_countries: ["GB"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: "Next working day delivery (inc. VAT)",
            fixed_amount: { amount: DELIVERY_PENCE, currency: "gbp" },
          },
        },
      ],
      phone_number_collection: { enabled: true },
      adaptive_pricing: { enabled: false },
      custom_text: {
        submit: { message: `Order ${orderRef}. All prices include VAT. By paying you agree to our terms, refund and privacy policy: ${origin}/terms` },
      },
      metadata,
      payment_intent_data: { metadata, description: `${orderRef} ${itemName} x${quantity}` },
      success_url: `${origin}${ORDER_PATH}/thank-you?ref=${orderRef}`,
      cancel_url: `${origin}${ORDER_PATH}?cancelled=1`,
    });
  } catch (e) {
    console.error(e);
    return json({ error: "We couldn't start the payment. Please call us to order." }, 502);
  }

  // Photos can't be stored in Stripe, so send them to the shop now, before payment.
  const attachments: Attachment[] = photos.map((p, i) => ({
    filename: `${orderRef}-${p.kind === "card" ? "security-card" : "photo-id"}-${i + 1}.jpg`,
    content: p.data,
  }));
  await sendEmail({
    to: SHOP_EMAIL(),
    replyTo: email,
    subject: `ABS key order ${orderRef} started (awaiting payment): ${keyType.name} x${quantity}`,
    html:
      `<p>A customer has started an ABS master key order. You'll get a second email when it's <b>paid</b>. ` +
      `The security card photo and photo ID are attached. Delete the photo ID once the order is complete (see the privacy policy).</p>` +
      table([
        ["Order", orderRef],
        ["Key type", `${escapeHtml(keyType.name)} x${quantity}`],
        ["Key number", escapeHtml(keyNumber)],
        ["System or site", escapeHtml(systemName)],
        ["Total", `${formatPence(orderTotalPence(quantity))} inc. VAT and delivery`],
        ["Keyholder confirmation", "Ticked"],
        ["Notes", escapeHtml(notes)],
        ["Name", escapeHtml(name)],
        ["Email", escapeHtml(email)],
        ["Phone", escapeHtml(phone)],
        ["Stripe session", session.id],
      ]),
    attachments,
  });

  return json({ url: session.url, orderRef });
}
