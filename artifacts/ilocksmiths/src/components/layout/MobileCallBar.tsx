import { Phone, MessageSquare } from "lucide-react";
import { CONTACT, whatsappLink } from "@/config/contact";

// Always-visible call/WhatsApp bar on phones: most locksmith visitors are
// on mobile and in a hurry, so the call button should never be a scroll away.
export function MobileCallBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 grid grid-cols-2 gap-2 p-3 bg-zinc-950/95 backdrop-blur-xl border-t border-white/10 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <a
        href={CONTACT.tel}
        className="flex items-center justify-center gap-2 h-12 rounded-lg bg-white text-zinc-950 font-bold"
      >
        <Phone className="h-5 w-5" />
        Call Now
      </a>
      <a
        href={whatsappLink("Hi, I need a locksmith")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 h-12 rounded-lg bg-[#25D366] text-white font-bold"
      >
        <MessageSquare className="h-5 w-5" />
        WhatsApp
      </a>
    </div>
  );
}
