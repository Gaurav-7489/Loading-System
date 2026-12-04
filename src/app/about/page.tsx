import type { Metadata } from "next";
import { Building2, Factory, MapPin } from "lucide-react";
import { QUOTE_HREF, SITE, abs } from "@/lib/site";
import { ContactStrip, PageHero, SectionHead } from "@/components/sections/blocks";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About — Loading Systems Middle East",
  description: `The Middle East office of ${SITE.group.name}, a family-owned loading-bay manufacturer from ${SITE.group.hq}, founded in ${SITE.group.founded}.`,
  alternates: { canonical: abs("/about/") },
};

const MILESTONES = [
  { y: String(SITE.group.founded), t: "A family business begins", d: "Loading Systems is founded in the Netherlands as a family-owned company." },
  { y: "Group", t: "Own production, complete range", d: "Levellers, shelters, doors and controls are designed and made by the group." },
  { y: "Dubai", t: "A base in the Middle East", d: "Loading Systems Middle East opens in Dubai South as the group’s office for the region." },
  { y: "UAE", t: "IKEA Dubai South", d: "A regional distribution centre equipped by the group (see the customer story)." },
];

export default function AboutPage() {
  const pieces = [
    { icon: Factory, k: "Group", t: SITE.group.name, d: `Family-owned since ${SITE.group.founded}, based in ${SITE.group.hq}. Designs, makes and services loading-bay equipment.` },
    { icon: Building2, k: "UAE office", t: SITE.name, d: "The group’s office for the Middle East, in the Dubai South logistics district." },
    { icon: MapPin, k: "UAE project", t: "IKEA Dubai South", d: "A regional distribution centre in Dubai South." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="About"
        title="Group manufacturing, local presence in Dubai South"
        intro={<p>A family-owned manufacturer with decades of loading-bay experience, and an office in Dubai South serving the UAE.</p>}
      />

      <section className="py-14 lg:py-20">
        <div className="container-x">
          <SectionHead eyebrow="How it fits together" title="From Lelystad to Dubai South" />
          <ul className="mt-8 grid gap-4 lg:grid-cols-3">
            {pieces.map((p) => (
              <li key={p.k} className="rounded-[3px] border border-line bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">{p.k}</span>
                  <p.icon className="size-5 text-muted" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-[22px] font-semibold leading-tight">{p.t}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2 py-14 lg:py-20">
        <div className="container-x">
          <SectionHead eyebrow="Milestones" title="Background" />
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m) => (
              <li key={m.t} className="rounded-[3px] border border-line bg-white p-5">
                <span className="font-display text-[20px] font-semibold text-signal-ink">{m.y}</span>
                <h3 className="mt-2 text-[17px] font-semibold">{m.t}</h3>
                <p className="mt-1.5 text-[15px] text-ink-2">{m.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={QUOTE_HREF} arrow>
              Request a quote
            </Button>
            <Button href={SITE.group.url} variant="outline">
              Group website
            </Button>
          </div>
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
