import { Link } from "wouter";
import { motion } from "framer-motion";
import { PhoneCall, MessageSquare, ClipboardCheck, Ruler, Wrench, ShieldCheck, Star, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { QuoteForm } from "@/components/install/QuoteForm";
import { CONTACT, whatsappLink } from "@/config/contact";
import { areas } from "@/data/areas";
import { googleReviews, GOOGLE_REVIEWS_URL } from "@/data/reviews";
import { forSite, allInstallServices, type InstallService } from "@/data/installServices";
import { SITE_ID, bySite } from "@/config/site";
import { usePageTitle } from "@/hooks/use-page-title";

const steps = [
  { icon: ClipboardCheck, title: "Free site survey", desc: "We visit, measure up and check power, ground and access." },
  { icon: Ruler, title: "Fixed quote", desc: "A clear written price with no hidden extras." },
  { icon: Wrench, title: "Installation", desc: "Fitted, set up and safety-tested by our own engineers." },
  { icon: ShieldCheck, title: "Aftercare", desc: "Handover, warranty support, servicing and repairs." },
];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-3">{kicker}</p>
      <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">{title}</h2>
    </div>
  );
}

export default function InstallServicePage({ service: base }: { service: InstallService }) {
  const service = forSite(base, SITE_ID);
  usePageTitle(`${service.title} London | Supply & Install`, `${service.tagline} Free site survey and fixed quote. Call ${CONTACT.phoneDisplay}.`);
  const priceLabel = service.priceFrom ? `From ${service.priceFrom}` : "Free quote";

  return (
    <div className="w-full bg-zinc-950">
      {/* HERO + QUOTE FORM */}
      <section className="relative overflow-hidden border-b border-white/5">
        {service.heroImage && (
          <>
            <img src={service.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-zinc-950/40" />
          </>
        )}
        {!service.heroImage && <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.06)_0%,transparent_70%)]" />}
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-20 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <service.icon className="w-14 h-14 text-white mb-6" strokeWidth={1.25} />
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-3">Supply &amp; install</p>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-5">{service.title.toUpperCase()}.</h1>
            <p className="text-xl text-zinc-300 font-light mb-6">{service.tagline}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-200 text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Free site survey, anywhere in London
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={CONTACT.tel}>
                <Button size="lg" className="w-full h-14 px-8 bg-white text-zinc-950 hover:bg-zinc-200 font-bold">
                  <PhoneCall className="mr-2 h-5 w-5" /> Call {CONTACT.phoneDisplay}
                </Button>
              </a>
              <a href={whatsappLink(`Hi, I'm interested in ${service.title.toLowerCase()}`)} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full h-14 px-8 bg-[#25D366] hover:bg-[#1fb857] text-white font-bold">
                  <MessageSquare className="mr-2 h-5 w-5" /> WhatsApp us
                </Button>
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <QuoteForm service={service.title} />
          </motion.div>
        </div>
      </section>

      {/* INTRO + FREE SURVEY */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div {...fade} className="lg:col-span-7 space-y-6 text-lg text-zinc-400 font-light leading-relaxed">
            {service.intro.map((p, i) => <p key={i}>{p}</p>)}
          </motion.div>
          <motion.div {...fade} className="lg:col-span-5 bg-white text-zinc-950 rounded-2xl p-8">
            <ClipboardCheck className="w-10 h-10 mb-4" strokeWidth={1.5} />
            <h3 className="text-2xl font-black mb-3">Free site survey</h3>
            <p className="text-zinc-600 mb-6">An engineer visits, checks your {/gate|barrier|intercom/.test(service.id) ? "gate, posts and power supply" : "door, frame and power supply"}, and gives you a fixed written quote. No charge and no obligation.</p>
            <a href={CONTACT.tel}>
              <Button className="w-full h-12 bg-zinc-950 text-white hover:bg-zinc-800 font-bold">Book my free survey</Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* GOOGLE REVIEWS (hidden until real reviews are added) */}
      {(googleReviews.length > 0 || GOOGLE_REVIEWS_URL) && (
        <section className="py-20 border-t border-white/5">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeading kicker="Google reviews" title="WHAT CUSTOMERS SAY." />
            {googleReviews.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {googleReviews.slice(0, 6).map((r, i) => (
                  <motion.div key={i} {...fade} className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6">
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                    </div>
                    <p className="text-zinc-200 mb-4">"{r.text}"</p>
                    <p className="text-sm font-bold text-white">{r.name}</p>
                  </motion.div>
                ))}
              </div>
            )}
            {GOOGLE_REVIEWS_URL && (
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">Read all our Google reviews</Button>
              </a>
            )}
          </div>
        </section>
      )}

      {/* BEFORE & AFTER (hidden until photos are added) */}
      {service.beforeAfter.length > 0 && (
        <section className="py-20 border-t border-white/5">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeading kicker="Our work" title="BEFORE & AFTER." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.beforeAfter.map((ba, i) => (
                <motion.figure key={i} {...fade}>
                  <div className="grid grid-cols-2 gap-2 rounded-2xl overflow-hidden">
                    <div className="relative"><img src={ba.before} alt={`Before: ${ba.caption}`} loading="lazy" className="w-full aspect-[4/3] object-cover" /><span className="absolute top-2 left-2 text-xs font-bold bg-zinc-950/80 text-white px-2 py-1 rounded">BEFORE</span></div>
                    <div className="relative"><img src={ba.after} alt={`After: ${ba.caption}`} loading="lazy" className="w-full aspect-[4/3] object-cover" /><span className="absolute top-2 left-2 text-xs font-bold bg-white text-zinc-950 px-2 py-1 rounded">AFTER</span></div>
                  </div>
                  <figcaption className="text-sm text-zinc-400 mt-3">{ba.caption}</figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* HOW IT WORKS */}
      <section className="py-20 border-t border-white/5 bg-zinc-900/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading kicker="How it works" title={bySite({ uk: "FOUR SIMPLE STEPS.", london: "FROM SURVEY TO AFTERCARE." })} />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <motion.li key={s.title} {...fade} transition={{ duration: 0.5, delay: i * 0.08 }} className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6">
                <span className="text-xs font-mono text-zinc-600">{String(i + 1).padStart(2, "0")}</span>
                <s.icon className="w-8 h-8 text-white my-4" strokeWidth={1.5} />
                <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-zinc-400">{s.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHAT WE FIT + PRICE */}
      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <SectionHeading kicker="What we install" title={bySite({ uk: "OPTIONS FOR EVERY SITE.", london: "WHAT WE CAN FIT." })} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.types.map((t) => (
                <div key={t.title} className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-white shrink-0" />
                  <div>
                    <h3 className="font-bold text-white">{t.title}</h3>
                    <p className="text-sm text-zinc-400">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="bg-zinc-900/80 border border-white/10 rounded-2xl p-8 lg:sticky lg:top-32">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-2">Prices</p>
              <div className="text-4xl font-black text-white mb-4">{priceLabel}</div>
              <p className="text-sm text-zinc-400 mb-6">{service.priceNote}</p>
              <a href={CONTACT.tel} className="block">
                <Button className="w-full h-12 bg-white text-zinc-950 hover:bg-zinc-200 font-bold"><PhoneCall className="mr-2 h-4 w-4" />Call for a price</Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="py-16 border-t border-white/5 bg-zinc-900/20">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-6 text-center">Brands we fit</p>
          <div className="flex flex-wrap justify-center gap-3">
            {service.brands.map((b) => (
              <span key={b} className="px-6 py-3 rounded-full border border-white/10 text-zinc-200 font-semibold">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <SectionHeading kicker="Questions" title={bySite({ uk: "FAQS.", london: "YOUR QUESTIONS ANSWERED." })} />
          <Accordion type="single" collapsible>
            {service.faqs.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`} className="border-white/10">
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-zinc-300 py-5">{f.q}</AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base pb-5">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading kicker="Related services" title={bySite({ uk: "MORE GATE & DOOR SERVICES.", london: "WE CAN ALSO HELP WITH." })} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {allInstallServices.filter((s) => s.id !== service.id).map((s) => (
              <Link key={s.id} href={`/services/${s.id}`} className="flex items-start gap-3 bg-zinc-900/40 border border-white/5 hover:border-white/20 rounded-xl p-4 transition-colors">
                <s.icon className="w-6 h-6 text-white shrink-0" strokeWidth={1.5} />
                <span>
                  <span className="block font-semibold text-white text-sm">{s.title}</span>
                  <span className="block text-xs text-zinc-500">{s.shortDesc}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="py-20 border-t border-white/5 bg-zinc-900/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading kicker="Areas we cover" title={bySite({ uk: `${service.title.toUpperCase()} ACROSS LONDON.`, london: "WHERE WE WORK." })} />
          <div className="flex flex-wrap gap-3">
            {areas.map((a) => (
              <Link key={a.slug} href={`/areas/${a.slug}`} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-zinc-950 text-zinc-300 hover:text-white hover:border-white/30 text-sm transition-colors">
                <MapPin className="w-4 h-4" />{a.name}
              </Link>
            ))}
            <Link href="/areas" className="px-5 py-2.5 text-sm text-zinc-500 italic hover:text-white">+ all London areas</Link>
          </div>
        </div>
      </section>

      {/* FAQ structured data for Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: service.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </div>
  );
}
