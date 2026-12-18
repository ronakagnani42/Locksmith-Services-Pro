import { KEY_PRODUCTS, DELIVERY_PENCE, findKeyProduct, formatPence } from "../src/data/keyProducts.js";
import { json, env, escapeHtml, siteOrigin, SHOP_EMAIL } from "./_lib/http.js";
import { stripe } from "./_lib/stripe.js";
import { sendEmail, table, type Attachment } from "./_lib/email.js";

type Photo = { name: string; kind: "key" | "proof"; data: string /* base64 jpeg */ };
type OrderBody = {
  productId: string;
  quantity: number;
  keyCode?: string;
  vehicleMake?: string;
  vehicleModel?: string;
  vehicleYear?: string;
  vehicleReg?: string;
  lockDetails?: string;
  notes?: string;
  restricted?: boolean;
  ownershipConfirmed?: boolean;
  name: string;
  email: string;
  phone: string;
  acceptTerms: boolean;
  photos?: Photo[];
};

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** GET /api/checkout → whether online ordering is switched on. */
export function GET() {
  return json({ enabled: Boolean(env("STRIPE_SECRET_KEY")), products: KEY_PRODUCTS.map((p) => p.id) });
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

  const product = findKeyProduct(str(body.productId));
  const quantity = Math.floor(Number(body.quantity));
  const name = str(body.name, 100);
  const email = str(body.email, 200);
  const phone = str(body.phone, 30);
  const photos = (Array.isArray(body.photos) ? body.photos : []).slice(0, 6);
  const keyCode = str(body.keyCode, 40);
  const errors: string[] = [];

  if (!product) errors.push("Choose a product");
  if (product && (!quantity || quantity < 1 || quantity > product.maxQty)) errors.push("Choose a valid quantity");
  if (name.length < 2) errors.push("Enter your name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Enter a valid email");
  if (phone.replace(/\D/g, "").length < 10) errors.push("Enter a valid phone number");
  if (!body.acceptTerms) errors.push("Accept the terms and refund policy");
  if (product?.vehicle && (!str(body.vehicleMake) || !str(body.vehicleModel) || !str(body.vehicleYear) || !str(body.vehicleReg)))
    errors.push("Enter the vehicle make, model, year and registration");
  if (!keyCode && !photos.some((p) => p.kind === "key") && !product?.vehicle)
    errors.push("Enter the key code or add a photo of the key");
  if (body.restricted && (!body.ownershipConfirmed || !photos.some((p) => p.kind === "proof")))
    errors.push("Restricted keys need proof of ownership");
  if (product?.vehicle && !photos.some((p) => p.kind === "proof"))
    errors.push("Car keys need proof of ownership (V5C and photo ID)");
  if (photos.some((p) => typeof p.data !== "string" || p.data.length > 1_500_000)) errors.push("A photo is too large");
  if (errors.length || !product) return json({ error: errors.join(". ") }, 400);

  const orderRef = `IL-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const origin = siteOrigin(request);

  const vehicle = product.vehicle
    ? `${str(body.vehicleMake)} ${str(body.vehicleModel)} (${str(body.vehicleYear)}), reg ${str(body.vehicleReg, 10).toUpperCase()}`
    : "";
  const details = [
    keyCode && `Key code: ${keyCode}`,
    vehicle && `Vehicle: ${vehicle}`,
    str(body.lockDetails) && `Lock: ${str(body.lockDetails)}`,
    body.restricted && "Restricted key (proof supplied)",
    str(body.notes, 300) && `Notes: ${str(body.notes, 300)}`,
  ]
    .filter(Boolean)
    .join(" | ")
    .slice(0, 490);

  const metadata = { order_ref: orderRef, product: product.id, quantity: String(quantity), details, customer_phone: phone };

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
            unit_amount: product.pricePence,
            product_data: { name: product.name, description: details || product.description },
          },
        },
      ],
      shipping_address_collection: { allowed_countries: ["GB"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: "Tracked UK delivery",
            fixed_amount: { amount: DELIVERY_PENCE, currency: "gbp" },
          },
        },
      ],
      phone_number_collection: { enabled: true },
      adaptive_pricing: { enabled: false },
      custom_text: {
        submit: { message: `Order ${orderRef}. By paying you agree to our terms and refund policy: ${origin}/terms` },
      },
      metadata,
      payment_intent_data: { metadata, description: `${orderRef} ${product.name} x${quantity}` },
      success_url: `${origin}/order-keys/thank-you?ref=${orderRef}`,
      cancel_url: `${origin}/order-keys?cancelled=1`,
    });
  } catch (e) {
    console.error(e);
    return json({ error: "We couldn't start the payment. Please call us to order." }, 502);
  }

  // Photos can't be stored in Stripe, so send them to the shop now, before payment.
  const attachments: Attachment[] = photos.map((p, i) => ({
    filename: `${orderRef}-${p.kind}-${i + 1}.jpg`,
    content: p.data,
  }));
  await sendEmail({
    to: SHOP_EMAIL(),
    replyTo: email,
    subject: `Key order ${orderRef} started (awaiting payment): ${product.name} x${quantity}`,
    html:
      `<p>A customer has started a key order. You'll get a second email when it's <b>paid</b>. Photos are attached.</p>` +
      table([
        ["Order", orderRef],
        ["Product", `${escapeHtml(product.name)} x${quantity} (${formatPence(product.pricePence * quantity)} + delivery)`],
        ["Key code", escapeHtml(keyCode)],
        ["Vehicle", escapeHtml(vehicle)],
        ["Lock details", escapeHtml(str(body.lockDetails))],
        ["Restricted key", body.restricted ? "Yes, owner declaration ticked and proof attached" : undefined],
        ["Notes", escapeHtml(str(body.notes, 1000))],
        ["Name", escapeHtml(name)],
        ["Email", escapeHtml(email)],
        ["Phone", escapeHtml(phone)],
        ["Stripe session", session.id],
      ]),
    attachments,
  });

  return json({ url: session.url, orderRef });
}
