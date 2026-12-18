// Single source of truth for contact details used across the site.
// Change a number here and every button, link and footer updates.
export const CONTACT = {
  phoneDisplay: "0330 054 5911",
  tel: "tel:+443300545911",
  // wa.me only works if this number is registered on WhatsApp (Business).
  whatsappNumber: "443300545911",
  email: "sales@ilocksmiths.uk",
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
