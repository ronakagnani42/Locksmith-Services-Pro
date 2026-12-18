import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";
import { KeyRound, Car, Radio, Lock, Camera, ShieldAlert, PhoneCall, Truck, CreditCard, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { KEY_PRODUCTS, DELIVERY_PENCE, formatPence, type KeyProductId } from "@/data/keyProducts";
import { CONTACT, whatsappLink } from "@/config/contact";
import { compressImage } from "@/lib/compress-image";
import { usePageTitle } from "@/hooks/use-page-title";

const ICONS: Record<KeyProductId, typeof KeyRound> = { "house-key": KeyRound, "car-key": Car, fob: Radio, cylinder: Lock };

type Photo = { name: string; kind: "key" | "proof"; data: string };

const field = "bg-zinc-950 border-white/10 text-white placeholder:text-zinc-600 h-12";
const label = "text-sm text-zinc-400 mb-1 block";

export default function OrderKeys() {
  usePageTitle("Order Replacement Keys Online", "Order house keys, car keys, fobs and lock cylinders online. Cut to code or from a photo, delivered across the UK.");

  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [productId, setProductId] = useState<KeyProductId>("house-key");
  const [quantity, setQuantity] = useState(1);
  const [keyCode, setKeyCode] = useState("");
  const [vehicle, setVehicle] = useState({ make: "", model: "", year: "", reg: "" });
  const [lockDetails, setLockDetails] = useState("");
  const [notes, setNotes] = useState("");
  const [restricted, setRestricted] = useState(false);
  const [ownershipConfirmed, setOwnershipConfirmed] = useState(false);
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState(false);

  const product = KEY_PRODUCTS.find((p) => p.id === productId)!;
  const needsProof = restricted || product.vehicle;
  const subtotal = product.pricePence * quantity;

  useEffect(() => {
    fetch("/api/checkout")
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((d) => setEnabled(Boolean(d.enabled)))
      .catch(() => setEnabled(false));
    if (new URLSearchParams(window.location.search).has("cancelled")) toast("Payment cancelled. Your order hasn't been placed.");
  }, []);

  useEffect(() => setQuantity((q) => Math.min(q, product.maxQty)), [product.maxQty]);

  async function addPhotos(files: FileList | null, kind: Photo["kind"]) {
    if (!files) return;
    try {
      const added = await Promise.all(Array.from(files).slice(0, 3).map(async (f) => ({ name: f.name, kind, data: await compressImage(f) })));
      setPhotos((p) => [...p, ...added].slice(0, 6));
    } catch {
      toast.error("Couldn't read that photo. Please try a JPG or PNG.");
    }
  }

  const missing = useMemo(() => {
    const m: string[] = [];
    if (product.vehicle && (!vehicle.make || !vehicle.model || !vehicle.year || !vehicle.reg)) m.push("vehicle make, model, year and registration");
    if (!product.vehicle && !keyCode.trim() && !photos.some((p) => p.kind === "key")) m.push("the key code or a photo of the key");
    if (needsProof && !photos.some((p) => p.kind === "proof")) m.push("proof of ownership");
    if (restricted && !ownershipConfirmed) m.push("the ownership declaration");
    if (contact.name.trim().length < 2) m.push("your name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) m.push("your email");
    if (contact.phone.replace(/\D/g, "").length < 10) m.push("your phone number");
    if (!acceptTerms) m.push("agreement to the terms");
    return m;
  }, [product, vehicle, keyCode, photos, needsProof, restricted, ownershipConfirmed, contact, acceptTerms]);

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
        body: JSON.stringify({
          productId, quantity, keyCode, lockDetails, notes, restricted, ownershipConfirmed, acceptTerms, photos,
          vehicleMake: vehicle.make, vehicleModel: vehicle.model, vehicleYear: vehicle.year, vehicleReg: vehicle.reg,
          ...contact,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || "Something went wrong");
      window.location.href = data.url;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please call us.");
      setBusy(false);
    }
  }

  const photoInput = (kind: Photo["kind"], text: string) => (
    <label className="flex items-center gap-3 cursor-pointer rounded-lg border border-dashed border-white/15 hover:border-white/30 p-4 text-zinc-400 transition-colors">
      <Camera className="h-5 w-5 shrink-0" />
      <span className="text-sm">{text}</span>
      <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addPhotos(e.target.files, kind); e.target.value = ""; }} />
    </label>
  );

  return (
    <div className="w-full bg-zinc-950 min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-6">
            ORDER <span className="text-zinc-500">KEYS.</span>
          </h1>
          <p className="text-xl text-zinc-400 font-light">
            House keys, car keys, fobs and lock cylinders. Cut to code or from a photo, checked by a locksmith, and sent by tracked delivery.
          </p>
        </div>

        {enabled === false && (
          <div className="mb-10 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6 text-amber-100">
            <p className="font-semibold mb-2">Online ordering is coming soon.</p>
            <p className="text-sm mb-4">For now, call or WhatsApp us and we'll take your order over the phone.</p>
            <div className="flex flex-wrap gap-3">
              <a href={CONTACT.tel}><Button className="bg-white text-zinc-950 hover:bg-zinc-200"><PhoneCall className="mr-2 h-4 w-4" />Call {CONTACT.phoneDisplay}</Button></a>
              <a href={whatsappLink("Hi, I'd like to order a key")} target="_blank" rel="noopener noreferrer"><Button className="bg-[#25D366] hover:bg-[#1fb857] text-white">WhatsApp us</Button></a>
            </div>
          </div>
        )}

        <form onSubmit={checkout} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            {/* 1. Product */}
            <section>
              <h2 className="text-xl font-bold text-white mb-4">1. What do you need?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup">
                {KEY_PRODUCTS.map((p) => {
                  const Icon = ICONS[p.id];
                  const active = p.id === productId;
                  return (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={active}
                      key={p.id}
                      onClick={() => setProductId(p.id)}
                      className={`text-left rounded-2xl border p-5 transition-colors ${active ? "border-white bg-white/10" : "border-white/10 bg-zinc-900/40 hover:border-white/30"}`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                        <span className="text-sm font-bold text-white">{formatPence(p.pricePence)}</span>
                      </div>
                      <div className="font-bold text-white">{p.name}</div>
                      <div className="text-sm text-zinc-400 mt-1">{p.description}</div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 w-40">
                <label className={label} htmlFor="qty">Quantity</label>
                <Input id="qty" type="number" min={1} max={product.maxQty} value={quantity} onChange={(e) => setQuantity(Math.max(1, Math.min(product.maxQty, Number(e.target.value) || 1)))} className={field} />
              </div>
            </section>

            {/* 2. Key details */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white">2. Key details</h2>
              {product.vehicle && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {(["make", "model", "year", "reg"] as const).map((k) => (
                    <div key={k}>
                      <label className={label} htmlFor={`v-${k}`}>{{ make: "Make", model: "Model", year: "Year", reg: "Registration" }[k]}</label>
                      <Input id={`v-${k}`} value={vehicle[k]} onChange={(e) => setVehicle({ ...vehicle, [k]: e.target.value })} placeholder={{ make: "Ford", model: "Focus", year: "2018", reg: "AB18 CDE" }[k]} className={field} />
                    </div>
                  ))}
                </div>
              )}
              {!product.vehicle && (
                <div>
                  <label className={label} htmlFor="code">Key code (stamped on the key or on your key card)</label>
                  <Input id="code" value={keyCode} onChange={(e) => setKeyCode(e.target.value)} placeholder="e.g. 4LX 123" className={field} />
                </div>
              )}
              {product.lockDetails && (
                <div>
                  <label className={label} htmlFor="lock">Cylinder size or door type</label>
                  <Input id="lock" value={lockDetails} onChange={(e) => setLockDetails(e.target.value)} placeholder="e.g. 35/45, uPVC front door" className={field} />
                </div>
              )}
              {photoInput("key", product.vehicle ? "Add a photo of your current key (optional)" : "No code? Add a clear photo of both sides of the key, on a plain background")}
              <div>
                <label className={label} htmlFor="notes">Anything else we should know?</label>
                <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="bg-zinc-950 border-white/10 text-white" />
              </div>
            </section>

            {/* 3. Proof of ownership */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white">3. Proof of ownership</h2>
              {!product.vehicle && (
                <label className="flex items-start gap-3 text-zinc-300">
                  <input type="checkbox" checked={restricted} onChange={(e) => setRestricted(e.target.checked)} className="mt-1 h-4 w-4" />
                  <span>This is a <b>restricted or registered key</b> (it has a security card, or says "do not copy").</span>
                </label>
              )}
              {needsProof ? (
                <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5 space-y-4">
                  <p className="flex gap-2 text-sm text-zinc-300">
                    <ShieldAlert className="w-5 h-5 shrink-0 text-amber-300" />
                    {product.vehicle
                      ? "For car keys we need a photo of the V5C logbook and photo ID with the same name and address."
                      : "For restricted keys we need a photo of the key's security card and photo ID of the registered keyholder."}
                  </p>
                  {photoInput("proof", "Add proof of ownership photos")}
                  {restricted && (
                    <label className="flex items-start gap-3 text-sm text-zinc-300">
                      <input type="checkbox" checked={ownershipConfirmed} onChange={(e) => setOwnershipConfirmed(e.target.checked)} className="mt-1 h-4 w-4" />
                      <span>I confirm I am the registered keyholder or have their written permission to order this key.</span>
                    </label>
                  )}
                </div>
              ) : (
                <p className="text-sm text-zinc-500">Not needed for standard keys.</p>
              )}
              {photos.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {photos.map((p, i) => (
                    <li key={i} className="relative">
                      <img src={`data:image/jpeg;base64,${p.data}`} alt={p.name} className="w-20 h-20 object-cover rounded-lg border border-white/10" />
                      <span className="absolute bottom-1 left-1 text-[10px] bg-zinc-950/80 text-white px-1 rounded">{p.kind === "proof" ? "proof" : "key"}</span>
                      <button type="button" aria-label="Remove photo" onClick={() => setPhotos(photos.filter((_, j) => j !== i))} className="absolute -top-2 -right-2 bg-zinc-800 rounded-full p-1"><X className="w-3 h-3 text-white" /></button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* 4. Contact */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white">4. Your details</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div><label className={label} htmlFor="c-name">Name</label><Input id="c-name" autoComplete="name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className={field} /></div>
                <div><label className={label} htmlFor="c-email">Email</label><Input id="c-email" type="email" autoComplete="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={field} /></div>
                <div><label className={label} htmlFor="c-phone">Phone</label><Input id="c-phone" type="tel" autoComplete="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={field} /></div>
              </div>
              <p className="text-sm text-zinc-500">You'll enter your delivery address on the secure payment page.</p>
            </section>
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4">
            <div className="bg-zinc-900/80 border border-white/10 rounded-2xl p-6 lg:sticky lg:top-32 space-y-4">
              <h2 className="text-xl font-bold text-white">Order summary</h2>
              <div className="flex justify-between text-zinc-300"><span>{product.name} × {quantity}</span><span>{formatPence(subtotal)}</span></div>
              <div className="flex justify-between text-zinc-300"><span className="flex items-center gap-2"><Truck className="w-4 h-4" />Tracked delivery</span><span>{formatPence(DELIVERY_PENCE)}</span></div>
              <div className="flex justify-between text-white font-bold text-lg border-t border-white/10 pt-4"><span>Total</span><span>{formatPence(subtotal + DELIVERY_PENCE)}</span></div>
              <label className="flex items-start gap-3 text-sm text-zinc-300">
                <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="mt-1 h-4 w-4" />
                <span>I agree to the <Link href="/terms" className="underline">terms and refund policy</Link>. Keys are made to order.</span>
              </label>
              <Button type="submit" disabled={busy || enabled !== true} className="w-full h-12 bg-white text-zinc-950 hover:bg-zinc-200 font-bold">
                <CreditCard className="mr-2 h-4 w-4" />
                {busy ? "Opening secure payment..." : "Continue to payment"}
              </Button>
              <p className="text-xs text-zinc-500">Payments are handled securely by Stripe. We check every order before cutting and will contact you if anything is unclear.</p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
