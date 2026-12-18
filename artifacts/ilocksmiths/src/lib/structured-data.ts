import { SITE } from "@/config/site";
import { CONTACT } from "@/config/contact";

// LocalBusiness data for Google, using the current domain.
export function injectLocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Locksmith",
    name: SITE.name,
    url: `${SITE.origin}/`,
    logo: `${SITE.origin}/logo.png`,
    image: `${SITE.origin}/opengraph.jpg`,
    telephone: CONTACT.tel.replace("tel:", ""),
    email: CONTACT.email,
    priceRange: "££",
    areaServed: { "@type": "City", name: "London" },
    address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  };
  const el = document.createElement("script");
  el.type = "application/ld+json";
  el.text = JSON.stringify(data);
  document.head.appendChild(el);
}
