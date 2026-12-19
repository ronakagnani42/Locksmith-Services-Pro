import { CONTACT } from "@/config/contact";
import { COMPANY } from "@/config/company";
import { usePageTitle } from "@/hooks/use-page-title";
import { CompanyDetails, LegalPage, type LegalSection } from "@/components/legal/LegalPage";

// NOTE: plain-English starting point. The business should review it (ideally with a solicitor)
// and make sure the retention periods below match what it actually does.
const sections: LegalSection[] = [
  {
    h: "Who we are",
    p: [`${COMPANY.legalName} ("iLocksmiths", "we", "us") is the data controller for the personal information described here.`, <CompanyDetails />],
  },
  {
    h: "What we collect",
    p: [
      "When you order ABS master keys: your name, email, phone number and delivery address; the key number, system or site name and key type; a photo of your security card; a photo ID of the keyholder (such as a passport or driving licence); and your confirmation that you are the keyholder or have their permission.",
      "When you send an enquiry or ask for a quote: your name, phone number, email, postcode, message and any photos you add.",
      "We don't see or store your card details. Payments are handled by Stripe.",
    ],
  },
  {
    h: "Why we use it",
    p: [
      "To check that keys for a restricted system only go to authorised people, to cut and deliver your order, to contact you about it, and to deal with any refund or problem.",
      "Our lawful bases are performing our contract with you, and our legitimate interest in keeping our customers' buildings secure by preventing keys being supplied to the wrong person. We keep order and payment records because the law requires it.",
    ],
  },
  {
    h: "Photo ID",
    p: [
      "We use photo ID only to confirm who is ordering keys. We don't use it for anything else and never share it for marketing.",
      "We delete photo ID images within 30 days of your order being delivered or cancelled, unless we need them to deal with a dispute or suspected fraud, or the law requires us to keep them.",
    ],
  },
  {
    h: "Who we share it with",
    p: [
      "Stripe (payments), our email provider (to send order emails), our website host, and the delivery company (your name and address only). They only use it to provide their service to us.",
      "We may share information with the police or other authorities if the law requires it or to prevent crime.",
    ],
  },
  {
    h: "How long we keep it",
    p: [
      "Photo ID: as above. Security card photos and order details: for as long as we maintain your system's records. Payment and accounting records: 6 years, as required by law. Enquiries that don't lead to an order: up to 12 months.",
    ],
  },
  {
    h: "Your rights",
    p: [
      `You can ask to see, correct or delete your information, or object to how we use it. Email ${CONTACT.email} or call ${CONTACT.phoneDisplay}.`,
      "If you're unhappy with how we've handled your information, you can complain to the Information Commissioner's Office (ico.org.uk).",
    ],
  },
];

export default function Privacy() {
  usePageTitle("Privacy Policy", "How iLocksmiths collects, uses and protects your information, including photo ID for ABS master key orders.");
  return <LegalPage title="PRIVACY" accent="POLICY." sections={sections} other={{ href: "/terms", label: "Terms & refunds" }} />;
}
