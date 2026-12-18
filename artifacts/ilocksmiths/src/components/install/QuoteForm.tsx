import { useState } from "react";
import { toast } from "sonner";
import { Camera, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { whatsappLink } from "@/config/contact";
import { compressImage } from "@/lib/compress-image";

// Quote requests (with photos) are emailed to the shop by /api/quote.
// If that isn't available, the form opens WhatsApp with the details filled in.
const QUOTE_ENDPOINT = "/api/quote";

const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const MAX_PHOTO_MB = 10;

export function QuoteForm({ service }: { service: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [postcode, setPostcode] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Please enter your name";
    if (phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a valid phone number";
    if (!UK_POSTCODE.test(postcode.trim())) e.postcode = "Please enter a full UK postcode";
    if (photos.some((p) => p.size > MAX_PHOTO_MB * 1024 * 1024)) e.photos = `Each photo must be under ${MAX_PHOTO_MB}MB`;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;

    const openWhatsApp = () => {
      const text = `Hi, I'd like a free quote for ${service}.\nName: ${name}\nPhone: ${phone}\nPostcode: ${postcode.toUpperCase()}${photos.length ? "\n(I'll attach my photos here)" : ""}`;
      window.open(whatsappLink(text), "_blank", "noopener");
    };

    setSending(true);
    try {
      const body = new FormData();
      body.append("service", service);
      body.append("name", name);
      body.append("phone", phone);
      body.append("postcode", postcode.toUpperCase());
      for (const p of photos) {
        const b64 = await compressImage(p);
        body.append("photos", new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/jpeg" }), p.name.replace(/\.\w+$/, "") + ".jpg");
      }
      const res = await fetch(QUOTE_ENDPOINT, { method: "POST", body });
      if (!res.ok) throw new Error(String(res.status));
      toast.success("Thanks! We'll call you shortly to book your free survey.");
      setName(""); setPhone(""); setPostcode(""); setPhotos([]);
    } catch {
      toast("Opening WhatsApp so you can send your request to us directly.");
      openWhatsApp();
    } finally {
      setSending(false);
    }
  }

  const field = "bg-zinc-950 border-white/10 text-white placeholder:text-zinc-600 h-12";
  const err = (k: string) => errors[k] && <p className="text-sm text-red-400 mt-1">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="bg-zinc-900/80 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-white">Get a free quote</h2>
        <p className="text-sm text-zinc-400 mt-1">Includes a free site survey. No obligation.</p>
      </div>
      <div>
        <label htmlFor="q-name" className="text-sm text-zinc-400">Name</label>
        <Input id="q-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={field} />
        {err("name")}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-phone" className="text-sm text-zinc-400">Phone</label>
          <Input id="q-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07123 456789" className={field} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="q-postcode" className="text-sm text-zinc-400">Postcode</label>
          <Input id="q-postcode" autoComplete="postal-code" value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="SW1A 1AA" className={`${field} uppercase`} />
          {err("postcode")}
        </div>
      </div>
      <div>
        <label htmlFor="q-photos" className="flex items-center gap-3 cursor-pointer rounded-lg border border-dashed border-white/15 hover:border-white/30 p-4 text-zinc-400 transition-colors">
          <Camera className="h-5 w-5 shrink-0" />
          <span className="text-sm">
            {photos.length ? `${photos.length} photo${photos.length > 1 ? "s" : ""} selected` : "Add photos of your gate or door (optional)"}
          </span>
        </label>
        <input
          id="q-photos"
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={(e) => setPhotos(Array.from(e.target.files ?? []).slice(0, 5))}
        />
        {err("photos")}
      </div>
      <Button type="submit" disabled={sending} className="w-full h-12 bg-white text-zinc-950 hover:bg-zinc-200 font-bold">
        <Send className="mr-2 h-4 w-4" />
        {sending ? "Sending..." : "Request my free quote"}
      </Button>
    </form>
  );
}
