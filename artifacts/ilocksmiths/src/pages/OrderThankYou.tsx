import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/config/contact";
import { usePageTitle } from "@/hooks/use-page-title";
import { DELIVERY_TIMES } from "@/data/keyProducts";

export default function OrderThankYou() {
  usePageTitle("Order Confirmed");
  const ref = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("ref");
  return (
    <div className="w-full bg-zinc-950 min-h-[70vh] flex items-center">
      <div className="container mx-auto px-4 md:px-6 max-w-2xl text-center py-20">
        <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Thank you for your order</h1>
        {ref && <p className="text-zinc-300 mb-2">Your order reference is <b className="text-white">{ref}</b>.</p>}
        <p className="text-zinc-400 mb-4">We've emailed you a confirmation. We'll check your security card and photo ID against our records before cutting, and contact you if anything doesn't match.</p>
        <p className="text-zinc-400 mb-8">{DELIVERY_TIMES} Questions? Call {CONTACT.phoneDisplay}.</p>
        <Link href="/"><Button className="bg-white text-zinc-950 hover:bg-zinc-200">Back to home</Button></Link>
      </div>
    </div>
  );
}
