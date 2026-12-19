import { CONTACT, whatsappLink } from "@/config/contact";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Phone, MessageSquare, ChevronDown } from "lucide-react";
import { services } from "@/data/services";
import { allInstallServices, findInstallService } from "@/data/installServices";

const NAV = ["Home", "Services", "Order ABS Master Keys", "Areas", "Pricing", "About", "Contact"];
const navHref = (item: string) => (item === "Home" ? "/" : `/${item.toLowerCase().replace(/ /g, "-")}`);
const menuGroups = [
  { title: "Locksmith", items: services },
  { title: "Gates & barriers", items: ["gate-automation", "sliding-gates", "swing-gates", "arm-barriers", "intercom-access-control"].map((id) => findInstallService(id)!) },
  { title: "Doors & servicing", items: ["automatic-doors", "automatic-door-arms", "gate-door-repair", "maintenance-contracts"].map((id) => findInstallService(id)!) },
];
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-zinc-950/90 backdrop-blur-xl border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center group">
          <img
            src="/ilocksmithswhite.png"
            alt="iLocksmiths"
            className="h-12 w-auto group-hover:opacity-80 transition-opacity duration-200"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((item) =>
            item === "Services" ? (
              <div key={item} className="relative group/menu">
                <Link
                  href="/services"
                  className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200 inline-flex items-center gap-1"
                >
                  Services <ChevronDown className="w-3.5 h-3.5 group-hover/menu:rotate-180 transition-transform" />
                </Link>
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 invisible opacity-0 group-hover/menu:visible group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100 transition-all duration-200">
                  <div className="grid grid-cols-3 gap-6 w-[56rem] bg-zinc-950/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
                    {menuGroups.map((g) => (
                      <div key={g.title}>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-3">{g.title}</p>
                        <ul className="space-y-1">
                          {g.items.map((s) => (
                            <li key={s.id}>
                              <Link href={`/services/${s.id}`} className="flex items-start gap-3 rounded-lg p-2 hover:bg-white/5 transition-colors">
                                <s.icon className="w-5 h-5 text-white shrink-0 mt-0.5" strokeWidth={1.5} />
                                <span>
                                  <span className="block text-sm font-semibold text-white">{s.title}</span>
                                  <span className="block text-xs text-zinc-500">{s.shortDesc}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item}
                href={navHref(item)}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200 relative group"
              >
                {item}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={CONTACT.tel}>
            <Button
              variant="ghost"
              className="text-zinc-300 hover:text-white hover:bg-white/5 border border-white/10 hidden xl:flex"
            >
              <Phone className="mr-2 h-4 w-4" />
              {CONTACT.phoneDisplay}
            </Button>
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Button className="bg-white text-zinc-950 hover:bg-zinc-100 font-semibold">
              <MessageSquare className="mr-2 h-4 w-4" />
              WhatsApp
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-zinc-950/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="p-4 flex flex-col gap-1">
              {NAV.map((item) => (
                <div key={item}>
                  <Link
                    href={navHref(item)}
                    className="block text-sm font-medium text-zinc-300 p-3 rounded-lg hover:bg-white/5 hover:text-white transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </Link>
                  {item === "Services" && (
                    <div className="pl-4 border-l border-white/10 ml-3 mb-1">
                      {[...services, ...allInstallServices].map((s) => (
                        <Link
                          key={s.id}
                          href={`/services/${s.id}`}
                          className="block text-sm text-zinc-400 px-3 py-2 rounded-lg hover:bg-white/5 hover:text-white"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-white/10">
                <a href={CONTACT.tel} className="w-full">
                  <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/5">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Us Now
                  </Button>
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="w-full">
                  <Button className="w-full bg-white text-zinc-950 font-semibold">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
