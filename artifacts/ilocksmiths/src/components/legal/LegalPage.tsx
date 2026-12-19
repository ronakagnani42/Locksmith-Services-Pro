import { Link } from "wouter";
import { COMPANY } from "@/config/company";
import { CONTACT } from "@/config/contact";

export type LegalSection = { h: string; p: React.ReactNode[] };

/** Company details block, showing only the fields that have been filled in. */
export function CompanyDetails() {
  const rows: [string, string][] = [
    ["Company name", COMPANY.legalName],
    ["Company number", COMPANY.companyNumber ? `${COMPANY.companyNumber} (registered in ${COMPANY.registeredIn})` : ""],
    ["Registered address", COMPANY.registeredAddress],
    ["VAT number", COMPANY.vatNumber],
    ["Email", CONTACT.email],
    ["Phone", CONTACT.phoneDisplay],
  ];
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-x-6 gap-y-2 text-zinc-400 mb-3">
      {rows.filter(([, v]) => v).map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-zinc-500">{k}</dt>
          <dd className="text-zinc-300">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LegalPage({ title, accent, sections, other }: { title: string; accent: string; sections: LegalSection[]; other: { href: string; label: string } }) {
  return (
    <div className="w-full bg-zinc-950 min-h-screen pt-12 pb-32">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-4">{title} <span className="text-zinc-500">{accent}</span></h1>
        <p className="text-zinc-500 mb-12">Last updated December 2026 · <Link href={other.href} className="underline">{other.label}</Link></p>
        {sections.map((s) => (
          <section key={s.h} className="mb-10">
            <h2 className="text-2xl font-bold text-white mb-3">{s.h}</h2>
            {s.p.map((t, i) => (typeof t === "string" ? <p key={i} className="text-zinc-400 leading-relaxed mb-3">{t}</p> : <div key={i}>{t}</div>))}
          </section>
        ))}
      </div>
    </div>
  );
}
