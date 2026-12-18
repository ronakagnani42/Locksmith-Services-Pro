import { CONTACT } from "@/config/contact";
import { usePageTitle } from "@/hooks/use-page-title";

// NOTE: plain-English starting point. The business should review it (ideally with a solicitor).
const sections: { h: string; p: string[] }[] = [
  { h: "Who we are", p: [`iLocksmiths, London. Email ${CONTACT.email}, phone ${CONTACT.phoneDisplay}.`] },
  {
    h: "Online key orders",
    p: [
      "When you order a key, fob or cylinder online, you pay through Stripe. Your order is accepted once we've checked your details and photos. If we can't make the item from the information you've sent, we'll contact you, and if we still can't make it we'll refund you in full.",
      "Prices include VAT where it applies. Delivery is charged as shown at checkout.",
    ],
  },
  {
    h: "Proof of ownership and restricted keys",
    p: [
      "Restricted and registered keys, and all car keys, are only supplied to the owner or someone with the owner's written permission. We'll ask for proof such as a key security card, a V5C logbook and photo ID. We may refuse or cancel any order where we can't confirm ownership, and we'll refund you in full.",
      "We use these documents only to verify your order and delete them once the order is complete, unless the law requires us to keep them.",
    ],
  },
  {
    h: "Delivery",
    p: ["We send orders by tracked UK delivery once they're made. We'll tell you if there's a delay. Risk passes to you when the item is delivered."],
  },
  {
    h: "Cancellations and refunds",
    p: [
      "Keys, fobs and cylinders are cut, coded or programmed to your specification. Under the Consumer Contracts Regulations 2013, made-to-order items can't be returned just because you've changed your mind once we've started making them. You can cancel for a full refund until we start work on your order.",
      "If an item is faulty, doesn't work with the lock or vehicle details you gave us, or isn't as described, your rights under the Consumer Rights Act 2015 apply. Contact us within 30 days and we'll recut, reprogramme, replace or refund it. Please keep the item and its packaging and send us a photo or video showing the problem.",
      "We aren't responsible for keys that don't work because the code, photo or vehicle details supplied were wrong, but we'll always try to help put it right.",
      "Refunds go back to the card you paid with, usually within 5–10 working days.",
    ],
  },
  {
    h: "Call-outs and installations",
    p: ["For locksmith call-outs and gate or door installations, we agree a price with you before work starts. Any parts we fit come with the manufacturer's warranty and our workmanship guarantee."],
  },
  {
    h: "Your information",
    p: ["We use your details only to process your order or enquiry and to contact you about it. Card payments are handled by Stripe; we never see or store your full card number."],
  },
  { h: "Complaints", p: [`If something isn't right, contact us at ${CONTACT.email} or ${CONTACT.phoneDisplay} and we'll do our best to fix it quickly.`] },
];

export default function Terms() {
  usePageTitle("Terms & Refund Policy", "Terms of sale, refund policy and proof-of-ownership rules for iLocksmiths key orders and services.");
  return (
    <div className="w-full bg-zinc-950 min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-4">TERMS &amp; <span className="text-zinc-500">REFUNDS.</span></h1>
        <p className="text-zinc-500 mb-12">Last updated December 2026</p>
        {sections.map((s) => (
          <section key={s.h} className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-3">{s.h}</h2>
            {s.p.map((t, i) => <p key={i} className="text-zinc-400 leading-relaxed mb-3">{t}</p>)}
          </section>
        ))}
      </div>
    </div>
  );
}
