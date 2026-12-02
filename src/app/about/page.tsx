import type { Metadata } from "next";
import { Building2, Factory, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";
import { PageHero, SectionHead } from "@/components/sections/blocks";
import { Timeline } from "@/components/sections/Timeline";
import { Reveal, Stagger } from "@/components/ui/motion";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About — Loading Systems Middle East",
  description: `The Middle East office of ${SITE.group.name}, a family-owned loading-bay manufacturer from ${SITE.group.hq}, founded in ${SITE.group.founded}.`,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const pieces = [
    { icon: Factory, k: "Group", t: SITE.group.name, d: `Family-owned since ${SITE.group.founded}, based in ${SITE.group.hq}. Designs, makes and services loading-bay equipment.` },
    { icon: Building2, k: "Dubai office", t: SITE.name, d: "The group’s representative office for the Middle East, in the Dubai South logistics district." },
    { icon: MapPin, k: "UAE project", t: "IKEA Dubai South", d: "A regional distribution centre with 134 dock openings." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="06 · About"
        title={"Group strength.\nLocal presence."}
        accent={["Local"]}
        intro={<p>A family-owned manufacturer with six decades of loading-bay experience, and an office in Dubai South to put it to work in the region.</p>}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHead eyebrow="How the pieces fit" title={"From Lelystad\nto Dubai South."} />
          <Stagger className="relative mt-14 grid gap-6 lg:grid-cols-3" stagger={0.15}>
            {pieces.map((p, i) => (
              <div key={p.k} className="relative h-full border border-ink bg-card p-8">
                {i < 2 && <span className="absolute -right-6 top-1/2 hidden h-px w-6 bg-signal lg:block" aria-hidden />}
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-signal-ink">{p.k}</span>
                  <p.icon className="size-6 text-ink/40" aria-hidden />
                </div>
                <h3 className="mt-10 font-display text-[26px] font-semibold leading-tight tracking-[-0.025em]">{p.t}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{p.d}</p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2 py-20 lg:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Milestones" title="Six decades of loading bays" />
          <div className="mt-14">
            <Timeline />
          </div>
        </div>
      </section>

      <section id="news" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="UAE news" title="News from the region" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15.5px] leading-relaxed text-muted">We post here when there is UAE news worth sharing — new projects, people and services.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal className="border border-dashed border-ink/30 p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">No recent updates</p>
              <p className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em]">Follow the group for the latest news.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={SITE.social.linkedin} variant="ink" size="sm" arrow>
                  LinkedIn
                </Button>
                <Button href={SITE.group.url} variant="outline" size="sm">
                  Group website
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="legal" className="scroll-mt-24 border-t border-line py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="Legal details" title="Company information" />
          </div>
          <dl className="grid gap-px border border-line bg-line lg:col-span-7">
            {[
              ["Trading name", SITE.name],
              ["Registered entity", SITE.legal.entity],
              ["Trade licence", SITE.legal.licence],
              ["Registered address", SITE.legal.registeredAddress],
              ["Office", SITE.address.lines.join(", ")],
              ["Group", `${SITE.group.name}, ${SITE.group.hq}`],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-1 bg-paper p-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="text-[14px] text-muted">{k}</dt>
                <dd className="text-[15.5px] font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
