import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { MapPin, PhoneCall, MessageSquare, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { areas } from "@/data/areas";
import { services } from "@/data/services";
import { allInstallServices } from "@/data/installServices";
import { CONTACT, whatsappLink } from "@/config/contact";
import { usePageTitle } from "@/hooks/use-page-title";
import NotFound from "@/pages/not-found";

const allServices = [...services, ...allInstallServices];

export function AreasIndex() {
  usePageTitle("Areas We Cover", "iLocksmiths covers every Greater London borough, 24/7, for locksmith services, gate automation and automatic doors.");
  return (
    <div className="w-full bg-zinc-950 min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-6">
          AREAS WE <span className="text-zinc-500">COVER.</span>
        </h1>
        <p className="text-xl text-zinc-400 font-light max-w-2xl mb-16">Locally based engineers across all Greater London boroughs. Pick your area to see what we do near you.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {areas.map((a) => (
            <Link key={a.slug} href={`/areas/${a.slug}`} className="group bg-zinc-900/40 border border-white/5 hover:border-white/15 rounded-2xl p-6 transition-colors">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2"><MapPin className="w-5 h-5" />{a.name}</h2>
                <ChevronRight className="w-5 h-5 text-zinc-500 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-sm text-zinc-500 mt-2">{a.postcodes}</p>
            </Link>
          ))}
        </div>
        <p className="text-zinc-500 mt-10">Not listed? We cover every London borough. <a href={CONTACT.tel} className="text-white underline">Call {CONTACT.phoneDisplay}</a>.</p>
      </div>
    </div>
  );
}

export function AreaPage() {
  const { slug } = useParams<{ slug: string }>();
  const area = areas.find((a) => a.slug === slug);
  usePageTitle(area ? `Locksmith in ${area.name}` : "Area Not Found", area ? `24/7 locksmith, gate automation and automatic doors in ${area.name} (${area.postcodes}). Call ${CONTACT.phoneDisplay}.` : undefined);
  if (!area) return <NotFound />;

  return (
    <div className="w-full bg-zinc-950 min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-4 md:px-6">
        <Link href="/areas" className="text-sm text-zinc-400 hover:text-white">← All areas</Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mt-8 mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-3">{area.postcodes}</p>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-6">
            LOCKSMITH IN <span className="text-zinc-500">{area.name.toUpperCase()}.</span>
          </h1>
          <p className="text-xl text-zinc-400 font-light leading-relaxed mb-8">{area.intro}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={CONTACT.tel}><Button size="lg" className="w-full h-14 px-8 bg-white text-zinc-950 hover:bg-zinc-200 font-bold"><PhoneCall className="mr-2 h-5 w-5" />Call {CONTACT.phoneDisplay}</Button></a>
            <a href={whatsappLink(`Hi, I need a locksmith in ${area.name}`)} target="_blank" rel="noopener noreferrer"><Button size="lg" className="w-full h-14 px-8 bg-[#25D366] hover:bg-[#1fb857] text-white font-bold"><MessageSquare className="mr-2 h-5 w-5" />WhatsApp us</Button></a>
          </div>
        </motion.div>
        <h2 className="text-2xl font-bold text-white mb-6">Our services in {area.name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allServices.map((s) => (
            <Link key={s.id} href={`/services/${s.id}`} className="group bg-zinc-900/40 border border-white/5 hover:border-white/15 rounded-2xl p-6 transition-colors">
              <s.icon className="w-8 h-8 text-white mb-4" strokeWidth={1.5} />
              <h3 className="text-lg font-bold text-white mb-1">{s.title}</h3>
              <p className="text-sm text-zinc-500">{s.shortDesc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
