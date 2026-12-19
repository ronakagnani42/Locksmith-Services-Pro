import { CONTACT, whatsappLink } from "@/config/contact";
import { Link } from "wouter";
import { Phone, Mail, MessageSquare, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1 */}
          <div>
            <Link href="/" className="flex justify-center mb-6">
              <img
                src="/ilocksmithswhite.png"
                alt="iLocksmiths"
                className="h-10 w-auto opacity-90 hover:opacity-100 transition-opacity duration-200"
              />
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Premium 24/7 emergency locksmith services across London. Fast, reliable, and professional security solutions when you need them most.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/areas" className="hover:text-white transition-colors">Areas We Cover</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/order-abs-master-keys" className="hover:text-white transition-colors">Order ABS Master Keys</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Refunds</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/services/emergency-lockout" className="hover:text-white transition-colors">Emergency Lockout</Link></li>
              <li><Link href="/services/lock-repair" className="hover:text-white transition-colors">Lock Repairs</Link></li>
              <li><Link href="/services/upvc-door" className="hover:text-white transition-colors">UPVC Doors</Link></li>
              <li><Link href="/services/security-upgrade" className="hover:text-white transition-colors">Security Upgrades</Link></li>
              <li><Link href="/services/gate-automation" className="hover:text-white transition-colors">Automatic Gates &amp; Barriers</Link></li>
              <li><Link href="/services/automatic-door-arms" className="hover:text-white transition-colors">Automatic Door Arms</Link></li>
              <li><Link href="/services/automatic-doors" className="hover:text-white transition-colors">Automatic Doors</Link></li>
              <li><Link href="/services/gate-door-repair" className="hover:text-white transition-colors">Gate &amp; Door Repair</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-zinc-300 shrink-0" />
                <a href={CONTACT.tel} className="hover:text-white transition-colors">{CONTACT.phoneDisplay}</a>
              </li>
              <li className="flex items-start gap-3">
                <MessageSquare className="h-5 w-5 text-zinc-300 shrink-0" />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp Us</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-zinc-300 shrink-0" />
                <a href="mailto:sales@ilocksmiths.uk" className="hover:text-white transition-colors">sales@ilocksmiths.uk</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-zinc-300 shrink-0" />
                <span>Greater London, UK<br/>24/7 Service</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} iLocksmiths. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
