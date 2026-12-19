import { CONTACT } from "@/config/contact";
import { COMPANY } from "@/config/company";
import { DELIVERY_PENCE, DELIVERY_TIMES, KEY_NET_PENCE, KEY_PRICE_PENCE, formatPence } from "@/data/keyProducts";
import { usePageTitle } from "@/hooks/use-page-title";
import { CompanyDetails, LegalPage, type LegalSection } from "@/components/legal/LegalPage";

// NOTE: plain-English starting point. The business should review it (ideally with a solicitor).
const sections: LegalSection[] = [
  { h: "Who we are", p: [`These terms are between you and ${COMPANY.legalName} ("iLocksmiths", "we", "us").`, <CompanyDetails />] },
  {
    h: "ABS master key orders",
    p: [
      "We only supply keys online for ABS master series systems installed by iLocksmiths. We don't sell other keys online.",
      `Each key costs ${formatPence(KEY_NET_PENCE)} + VAT (${formatPence(KEY_PRICE_PENCE)}). Delivery is ${formatPence(DELIVERY_PENCE)} including VAT per order. The total you pay is shown before you pay.`,
      "You pay through Stripe when you order. Your order is accepted once we've checked it against our records.",
    ],
  },
  {
    h: "Restricted keys and keyholder checks",
    p: [
      "All ABS master series keys are restricted. We only supply them to the registered keyholder for the system, or to someone with the keyholder's written permission.",
      "To order, you must give the key number from the security card, the system or site name, the key type, a photo of the security card and the keyholder's photo ID, and confirm you are the keyholder or have their permission.",
      "If the details don't match our records, or we can't confirm you are entitled to the keys, we'll contact you. If we still can't confirm it, we'll cancel the order and refund you in full.",
      "If you've lost your security card, you can't order online. Please contact us.",
    ],
  },
  {
    h: "Delivery",
    p: [DELIVERY_TIMES, "Keys are delivery only, to a UK address. We don't offer collection. Risk passes to you when the keys are delivered."],
  },
  {
    h: "Cancellations and refunds",
    p: [
      "Keys are cut to order for your system. Under the Consumer Contracts Regulations 2013, made-to-order items can't be returned just because you've changed your mind once we've started cutting them. You can cancel for a full refund until we start work on your order.",
      "If a key is faulty or doesn't work in your lock, your rights under the Consumer Rights Act 2015 apply. Contact us within 30 days and we'll recut, replace or refund it. Please keep the key and send us a photo or video showing the problem.",
      "Refunds go back to the card you paid with, usually within 5–10 working days.",
    ],
  },
  {
    h: "Call-outs and installations",
    p: ["For locksmith call-outs and gate or door installations, we agree a price with you before work starts. Any parts we fit come with the manufacturer's warranty and our workmanship guarantee."],
  },
  { h: "Your information", p: ["How we use your details, including photo ID, is explained in our privacy policy."] },
  { h: "Complaints", p: [`If something isn't right, contact us at ${CONTACT.email} or ${CONTACT.phoneDisplay} and we'll do our best to fix it quickly.`] },
];

export default function Terms() {
  usePageTitle("Terms & Refund Policy", "Terms of sale, refund policy and keyholder checks for iLocksmiths ABS master key orders and services.");
  return <LegalPage title="TERMS &" accent="REFUNDS." sections={sections} other={{ href: "/privacy", label: "Privacy policy" }} />;
}
