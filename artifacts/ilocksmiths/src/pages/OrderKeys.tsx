import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";
import { KeyRound, Camera, ShieldCheck, PhoneCall, Truck, CreditCard, X, Clock, IdCard, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  DELIVERY_PENCE, DELIVERY_TIMES, KEY_NET_PENCE, KEY_PRICE_PENCE, KEY_TYPES, MAX_KEYS, formatPence, orderTotalPence, type KeyTypeId,
} from "@/data/keyProducts";
import { CONTACT, whatsappLink } from "@/config/contact";
import { ABS_KEY_IMAGE } from "@/config/media";
import { compressImage } from "@/lib/compress-image";
import { usePageTitle } from "@/hooks/use-page-title";

type Photo = { name: string; kind: "card" | "id"; data: string };

const field = "bg-zinc-950 border-white/10 text-white placeholder:text-zinc-600 h-12";
const label = "text-sm text-zinc-400 mb-1 block";

const FAQS = [
  {
    q: "Which keys can I order here?",
    a: "Only keys for ABS master series systems that iLocksmiths installed. If your system was fitted by someone else, please contact the installer who holds its records.",
  },
  {
    q: "Why do you need my security card and photo ID?",
    a: "ABS master series keys are restricted. We check the key number on your security card and the keyholder's photo ID against our installation records before we cut anything, so keys only go to authorised people.",
  },
  {
    q: "Who can order keys?",
    a: "The registered keyholder for the system, or someone with their written permission. You'll be asked to confirm this when you order.",
  },
  {
    q: "How much does it cost?",
    a: `Each key is ${formatPence(KEY_NET_PENCE)} + VAT (${formatPence(KEY_PRICE_PENCE)}). Delivery is ${formatPence(DELIVERY_PENCE)} including VAT per order, however many keys you order. For example, 1 key is ${formatPence(orderTotalPence(1))} and 2 keys are ${formatPence(orderTotalPence(2))}.`,
  },
  { q: "How long will my keys take?", a: DELIVERY_TIMES },
  { q: "Can I collect my keys?", a: "No. Keys are delivery only, so we can send them securely to the address you give at checkout." },
  {
    q: "What if the details don't match our records?",
    a: "We'll contact you before cutting. If we can't confirm the order, we'll cancel it and refund you in full.",
  },
  {
    q: "Can I return a key?",
    a: "Keys are cut to order, so we can't take them back if you change your mind once we've started. If a key is faulty or doesn't work in your lock, we'll recut or refund it. See our terms for details.",
  },
];

export default function OrderKeys() {
  usePageTitle(
    "Order ABS Master Keys Online",
    `Order keys for ABS master series systems installed by iLocksmiths. ${formatPence(KEY_PRICE_PENCE)} per key inc. VAT, cut and checked, sent by next working day delivery.`,
  );

  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [keyNumber, setKeyNumber] = useState("");
  const [systemName, setSystemName] = useState("");
  const [keyType, setKeyType] = useState<KeyTypeId | "">("");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [keyholderConfirmed, setKeyholderConfirmed] = useState(false);
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/checkout")
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((d) => setEnabled(Boolean(d.enabled)))
      .catch(() => setEnabled(false));
    if (new URLSearchParams(window.location.search).has("cancelled")) toast("Payment cancelled. Your order hasn't been placed.");
  }, []);

  async function addPhotos(files: FileList | null, kind: Photo["kind"]) {
    if (!files) return;
    try {
      const added = await Promise.all(Array.from(files).slice(0, 2).map(async (f) => ({ name: f.name, kind, data: await compressImage(f) })));
      setPhotos((p) => [...p, ...added].slice(0, 6));
    } catch {
      toast.error("Couldn't read that photo. Please try a JPG or PNG.");
    }
  }

  const missing = useMemo(() => {
    const m: string[] = [];
    if (!keyNumber.trim()) m.push("the key number from your security card");
    if (!systemName.trim()) m.push("the system or site name");
    if (!keyType) m.push("the key type");
    if (!photos.some((p) => p.kind === "card")) m.push("a photo of your security card");
    if (!photos.some((p) => p.kind === "id")) m.push("the keyholder's photo ID");
    if (!keyholderConfirmed) m.push("the keyholder confirmation");
    if (contact.name.trim().length < 2) m.push("your name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) m.push("your email");
    if (contact.phone.replace(/\D/g, "").length < 10) m.push("your phone number");
    if (!acceptTerms) m.push("agreement to the terms");
    return m;
  }, [keyNumber, systemName, keyType, photos, keyholderConfirmed, contact, acceptTerms]);

  async function checkout(e: React.FormEvent) {
    e.preventDefault();
    if (missing.length) {
      toast.error(`Please add ${missing.join(", ")}.`);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ keyNumber, systemName, keyType, quantity, notes, keyholderConfirmed, acceptTerms, photos, ...contact }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || "Something went wrong");
      window.location.href = data.url;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please call us.");
      setBusy(false);
    }
  }

  const photoInput = (kind: Photo["kind"], text: string) => {
    const added = photos.filter((p) => p.kind === kind).length;
    return (
      <label className={`flex items-center gap-3 cursor-pointer rounded-lg border border-dashed p-4 transition-colors ${added ? "border-green-400/40 text-green-200" : "border-white/15 hover:border-white/30 text-zinc-400"}`}>
        {kind === "card" ? <Camera className="h-5 w-5 shrink-0" /> : <IdCard className="h-5 w-5 shrink-0" />}
        <span className="text-sm">{text}{added ? ` (${added} added)` : ""}</span>
        <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addPhotos(e.target.files, kind); e.target.value = ""; }} />
      </label>
    );
  };

  return (
    <div className="w-full bg-zinc-950 min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-4 md:px-6">
        {/* Hero */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-12">
          <div className="md:col-span-7">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-6">
              Order Keys for Your ABS Master Key System
            </h1>
            <p className="text-xl text-zinc-300 mb-4">We only supply keys for ABS master series systems installed by iLocksmiths.</p>
            <p className="text-zinc-400">
              {formatPence(KEY_NET_PENCE)} + VAT ({formatPence(KEY_PRICE_PENCE)}) per key. {formatPence(DELIVERY_PENCE)} delivery per order, including VAT.
            </p>
          </div>
          <div className="md:col-span-5">
            {ABS_KEY_IMAGE ? (
              <img src={ABS_KEY_IMAGE} alt="ABS master series key" width={921} height={1000} className="w-full h-72 md:h-96 object-contain rounded-2xl bg-[#444446]" />
            ) : (
              <div className="w-full h-56 rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-900 flex flex-col items-center justify-center gap-3" role="img" aria-label="ABS master series key">
                <KeyRound className="w-20 h-20 text-white" strokeWidth={1.25} />
                <span className="text-sm text-zinc-400 tracking-wide uppercase">ABS master series key</span>
              </div>
            )}
          </div>
        </div>

        <div className="mb-10 flex gap-3 rounded-2xl border border-white/10 bg-zinc-900/40 p-5 text-zinc-300">
          <Clock className="w-5 h-5 shrink-0 mt-0.5 text-white" />
          <p>{DELIVERY_TIMES}</p>
        </div>

        {enabled === false && (
          <div className="mb-10 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6 text-amber-100">
            <p className="font-semibold mb-2">Online ordering is coming soon.</p>
            <p className="text-sm mb-4">For now, call or WhatsApp us and we'll take your order over the phone.</p>
            <div className="flex flex-wrap gap-3">
              <a href={CONTACT.tel}><Button className="bg-white text-zinc-950 hover:bg-zinc-200"><PhoneCall className="mr-2 h-4 w-4" />Call {CONTACT.phoneDisplay}</Button></a>
              <a href={whatsappLink("Hi, I'd like to order ABS master keys")} target="_blank" rel="noopener noreferrer"><Button className="bg-[#25D366] hover:bg-[#1fb857] text-white">WhatsApp us</Button></a>
            </div>
          </div>
        )}

        <form onSubmit={checkout} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            {/* 1. Key details */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white">1. Your key</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className={label} htmlFor="key-number">Key number (from your security card) *</label>
                  <Input id="key-number" required value={keyNumber} onChange={(e) => setKeyNumber(e.target.value)} className={field} />
                </div>
                <div>
                  <label className={label} htmlFor="system">System or site name *</label>
                  <Input id="system" required value={systemName} onChange={(e) => setSystemName(e.target.value)} placeholder="e.g. 12 High Street offices" className={field} />
                </div>
              </div>
              <fieldset>
                <legend className={label}>Key type *</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup">
                  {KEY_TYPES.map((t) => {
                    const active = t.id === keyType;
                    return (
                      <button
                        type="button"
                        role="radio"
                        aria-checked={active}
                        key={t.id}
                        onClick={() => setKeyType(t.id)}
                        className={`text-left rounded-2xl border p-4 transition-colors ${active ? "border-white bg-white/10" : "border-white/10 bg-zinc-900/40 hover:border-white/30"}`}
                      >
                        <div className="font-bold text-white">{t.name}</div>
                        <div className="text-sm text-zinc-400 mt-1">{t.hint}</div>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div className="w-40">
                <label className={label} htmlFor="qty">Number of keys *</label>
                <Input id="qty" type="number" min={1} max={MAX_KEYS} value={quantity} onChange={(e) => setQuantity(Math.max(1, Math.min(MAX_KEYS, Number(e.target.value) || 1)))} className={field} />
              </div>
            </section>

            {/* 2. Verification */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white">2. Keyholder check</h2>
              <p className="flex gap-2 text-sm text-zinc-300">
                <ShieldCheck className="w-5 h-5 shrink-0 text-white" />
                All ABS master series keys are restricted. We check these against our records before cutting.
              </p>
              {photoInput("card", "Add a photo of your security card *")}
              {photoInput("id", "Add the keyholder's photo ID (passport or driving licence) *")}
              {photos.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {photos.map((p, i) => (
                    <li key={i} className="relative">
                      <img src={`data:image/jpeg;base64,${p.data}`} alt={p.name} className="w-20 h-20 object-cover rounded-lg border border-white/10" />
                      <span className="absolute bottom-1 left-1 text-[10px] bg-zinc-950/80 text-white px-1 rounded">{p.kind === "card" ? "card" : "ID"}</span>
                      <button type="button" aria-label="Remove photo" onClick={() => setPhotos(photos.filter((_, j) => j !== i))} className="absolute -top-2 -right-2 bg-zinc-800 rounded-full p-1"><X className="w-3 h-3 text-white" /></button>
                    </li>
                  ))}
                </ul>
              )}
              <label className="flex items-start gap-3 text-sm text-zinc-300">
                <input type="checkbox" required checked={keyholderConfirmed} onChange={(e) => setKeyholderConfirmed(e.target.checked)} className="mt-1 h-4 w-4" />
                <span>I confirm I am the registered keyholder for this system, or I have the keyholder's written permission to order these keys. *</span>
              </label>
              <p className="text-xs text-zinc-500">
                We use your photo ID only to check this order. See our <Link href="/privacy" className="underline">privacy policy</Link>.
              </p>
            </section>

            {/* 3. Contact */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white">3. Your details</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div><label className={label} htmlFor="c-name">Name *</label><Input id="c-name" autoComplete="name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className={field} /></div>
                <div><label className={label} htmlFor="c-email">Email *</label><Input id="c-email" type="email" autoComplete="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={field} /></div>
                <div><label className={label} htmlFor="c-phone">Phone *</label><Input id="c-phone" type="tel" autoComplete="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={field} /></div>
              </div>
              <div>
                <label className={label} htmlFor="notes">Anything else we should know? (optional)</label>
                <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="bg-zinc-950 border-white/10 text-white" />
              </div>
              <p className="text-sm text-zinc-500">You'll enter your delivery address on the secure payment page. Delivery only, no collection.</p>
            </section>
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4">
            <div className="bg-zinc-900/80 border border-white/10 rounded-2xl p-6 lg:sticky lg:top-32 space-y-4">
              <h2 className="text-xl font-bold text-white">Order summary</h2>
              <div className="flex justify-between text-zinc-300">
                <span>{KEY_TYPES.find((t) => t.id === keyType)?.name ?? "ABS master key"} × {quantity}</span>
                <span>{formatPence(KEY_PRICE_PENCE * quantity)}</span>
              </div>
              <p className="text-xs text-zinc-500 -mt-2">{formatPence(KEY_NET_PENCE)} + VAT each</p>
              <div className="flex justify-between text-zinc-300"><span className="flex items-center gap-2"><Truck className="w-4 h-4" />Delivery</span><span>{formatPence(DELIVERY_PENCE)}</span></div>
              <div className="flex justify-between text-white font-bold text-lg border-t border-white/10 pt-4"><span>Total inc. VAT</span><span>{formatPence(orderTotalPence(quantity))}</span></div>
              <label className="flex items-start gap-3 text-sm text-zinc-300">
                <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="mt-1 h-4 w-4" />
                <span>I agree to the <Link href="/terms" className="underline">terms and refund policy</Link> and <Link href="/privacy" className="underline">privacy policy</Link>. Keys are cut to order.</span>
              </label>
              <Button type="submit" disabled={busy || enabled !== true} className="w-full h-12 bg-white text-zinc-950 hover:bg-zinc-200 font-bold">
                <CreditCard className="mr-2 h-4 w-4" />
                {busy ? "Opening secure payment..." : "Continue to payment"}
              </Button>
              <p className="text-xs text-zinc-500">Payments are handled securely by Stripe. We check every order against our records before cutting and will contact you if anything doesn't match.</p>
            </div>
          </aside>
        </form>

        {/* Lost security card */}
        <section className="mt-20 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-3"><AlertTriangle className="w-6 h-6 text-amber-300" />Lost your security card?</h2>
          <p className="text-zinc-300 mb-2">We can't cut keys online without your security card. It's what proves you're entitled to keys for the system.</p>
          <p className="text-zinc-300 mb-5">Call or WhatsApp us instead. We'll check the keyholder's identity against our installation records and explain how to get a replacement card.</p>
          <div className="flex flex-wrap gap-3">
            <a href={CONTACT.tel}><Button className="bg-white text-zinc-950 hover:bg-zinc-200"><PhoneCall className="mr-2 h-4 w-4" />Call {CONTACT.phoneDisplay}</Button></a>
            <a href={whatsappLink("Hi, I've lost the security card for my ABS master key system")} target="_blank" rel="noopener noreferrer"><Button className="bg-[#25D366] hover:bg-[#1fb857] text-white">WhatsApp us</Button></a>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-20 max-w-4xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-white mb-6">Questions</h2>
          <Accordion type="single" collapsible>
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`} className="border-white/10">
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-zinc-300 py-5">{f.q}</AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-base pb-5">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </div>
  );
}
