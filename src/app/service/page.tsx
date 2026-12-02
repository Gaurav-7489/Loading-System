import type { Metadata } from "next";
import { Suspense } from "react";
import { Bluetooth, CalendarCheck, ClipboardCheck, Cog, Hash, Phone, ScanLine, Smartphone, Wrench } from "lucide-react";
import { SITE } from "@/lib/site";
import { Faq, PageHero, SectionHead } from "@/components/sections/blocks";
import { ServiceForm } from "@/components/forms/Forms";
import { Reveal, SpotlightCard, Stagger } from "@/components/ui/motion";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = {
  title: "Service — loading-bay repairs, maintenance and spare parts in the UAE",
  description: "Request service for dock levellers, shelters and industrial doors in the UAE. Breakdown route, service plans, spare parts and the Loading Systems service app.",
  alternates: { canonical: "/service/" },
};

const QUICK = [
  { icon: Wrench, t: "Request service", d: "Breakdown, fault or maintenance", href: "#request" },
  { icon: Phone, t: "Call the office", d: SITE.phone.display, href: SITE.phone.href },
  { icon: Cog, t: "Spare parts", d: "Identify and order a part", href: "#parts" },
];

const PLANS = [
  { icon: ClipboardCheck, t: "Inspection", d: "A periodic safety and condition check of every bay, with a written report." },
  { icon: CalendarCheck, t: "Planned maintenance", d: "Scheduled servicing to catch wear before it becomes a breakdown." },
  { icon: Wrench, t: "Repair & modernisation", d: "Repairs, upgrades and replacements that extend the life of existing bays." },
];

export default function ServicePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Service" }]}
        eyebrow="04 · Service"
        title={"Keep every bay\nworking."}
        accent={["working."]}
        intro={<p>Repairs, inspections, planned maintenance and spare parts for loading-bay equipment across the UAE.</p>}
      >
        <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
          {QUICK.map((q) => (
            <a key={q.t} href={q.href} className="group flex items-center gap-4 bg-paper p-5 transition-colors hover:bg-ink hover:text-white">
              <span className="grid size-11 shrink-0 place-items-center bg-signal text-white transition-transform duration-500 group-hover:rotate-12">
                <q.icon className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-[16px] font-semibold">{q.t}</span>
                <span className="block text-[13.5px] opacity-60">{q.d}</span>
              </span>
            </a>
          ))}
        </div>
      </PageHero>

      {/* Request + hours */}
      <section id="request" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead eyebrow="Service request" title="Tell us what’s wrong" />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-2">
                The more we know before we call you back, the faster we can help. This form goes to the service team, separate from sales.
              </p>
            </Reveal>
            <div className="mt-10">
              <Suspense>
                <ServiceForm />
              </Suspense>
            </div>
          </div>

          <aside id="emergency" className="scroll-mt-28 lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-28">
              <Reveal className="bg-ink p-8 text-white">
                <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-signal">
                  <span className="size-2 animate-pulse rounded-full bg-signal" /> Breakdown line
                </p>
                <a href={SITE.phone.href} className="mt-4 block font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold tracking-[-0.03em] hover:text-signal">
                  {SITE.phone.display}
                </a>
                <dl className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[14.5px]">
                  {SITE.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4">
                      <dt className="text-white/60">{h.days}</dt>
                      <dd className="tabular-nums">{h.time}</dd>
                    </div>
                  ))}
                </dl>
                {SITE.afterHoursLine ? (
                  <p className="mt-5 text-[14px] text-white/80">
                    After hours: <a href={SITE.afterHoursLine.href} className="font-semibold underline">{SITE.afterHoursLine.display}</a>
                  </p>
                ) : (
                  <p className="mt-5 border-l-2 border-signal pl-4 text-[13.5px] leading-relaxed text-white/75">
                    Outside office hours, send a service request marked <strong className="text-white">Breakdown</strong>. It will be the first thing the team picks up.
                  </p>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={SITE.phone.href} variant="signal" icon={<Phone className="size-4" />}>
                    Call now
                  </Button>
                  {SITE.whatsapp && (
                    <Button href={SITE.whatsapp.href} variant="ghost" icon={<WhatsAppIcon className="size-4" />}>
                      WhatsApp
                    </Button>
                  )}
                </div>
              </Reveal>
              <Reveal delay={0.1} className="border border-line p-6 text-[14.5px]">
                <p className="font-semibold">Service email</p>
                <a href={`mailto:${SITE.email.service}`} className="mt-1 block text-signal-ink underline underline-offset-2">
                  {SITE.email.service}
                </a>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="scroll-mt-24 border-t border-line bg-paper-2 py-20 lg:py-28">
        <div className="container-x">
          <SectionHead
            eyebrow="Service plans"
            title={"Planned care beats\nemergency repair."}
            intro={<p>Loading Systems offers inspection and maintenance agreements. Ask which plans are available for your site in the UAE.</p>}
            action={
              <Button href="/contact/#enquiry" variant="ink" arrow>
                Ask about a plan
              </Button>
            }
          />
          <Stagger className="mt-14 grid gap-px border border-line bg-line md:grid-cols-3">
            {PLANS.map((p, i) => (
              <SpotlightCard key={p.t} className="h-full bg-paper-2">
                <div className="flex h-full flex-col p-8">
                  <div className="flex items-start justify-between">
                    <p.icon className="size-7 text-signal" aria-hidden />
                    <span className="font-display text-5xl font-semibold tracking-[-0.05em] text-ink/10">0{i + 1}</span>
                  </div>
                  <h3 className="mt-12 font-display text-2xl font-semibold tracking-[-0.02em]">{p.t}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{p.d}</p>
                </div>
              </SpotlightCard>
            ))}
          </Stagger>
        </div>
      </section>

      {/* App + parts */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal id="app" className="relative scroll-mt-28 overflow-hidden bg-ink p-8 text-white sm:p-12">
            <div className="grid-lines-dark absolute inset-0" aria-hidden />
            <div className="relative">
              <Smartphone className="size-8 text-signal" aria-hidden />
              <h2 className="mt-8 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">The Loading Systems service app</h2>
              <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-white/75">
                Connect to compatible control panels from your phone to see the status of a bay and share diagnostics with the service team.
              </p>
              <ol className="mt-8 space-y-4">
                {[
                  { icon: Bluetooth, t: "Your control panel needs a Bluetooth module." },
                  { icon: Smartphone, t: "Install the app on your phone." },
                  { icon: ScanLine, t: "Pair with the panel and follow the steps." },
                ].map((s, i) => (
                  <li key={s.t} className="flex items-center gap-4 text-[15px]">
                    <span className="grid size-9 shrink-0 place-items-center border border-white/20 font-display text-sm font-semibold">{i + 1}</span>
                    {s.t}
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-[13px] text-white/55">Not sure if your panel is compatible? Ask the service team.</p>
              <div className="mt-6">
                <Button href="/contact/#enquiry" variant="light" size="sm" arrow>
                  Check compatibility
                </Button>
              </div>
            </div>
          </Reveal>
          <Reveal id="parts" delay={0.1} className="scroll-mt-28 border border-ink p-8 sm:p-12">
            <Cog className="size-8 text-signal" aria-hidden />
            <h2 className="mt-8 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">Spare parts</h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-ink-2">To get the right part first time, send us:</p>
            <ul className="mt-6 grid gap-3">
              {[
                { icon: Hash, t: "Model and serial number", d: "From the type plate on the equipment." },
                { icon: Wrench, t: "Equipment type", d: "Leveller, door, shelter, control panel…" },
                { icon: ScanLine, t: "A photo of the part", d: "And of the type plate, if you can." },
              ].map((s) => (
                <li key={s.t} className="flex gap-4 border border-line bg-card p-4">
                  <s.icon className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden />
                  <span>
                    <span className="block font-semibold">{s.t}</span>
                    <span className="block text-[14px] text-muted">{s.d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="#request" variant="ink" arrow>
                Request a part
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead eyebrow="Service FAQ" title="Before you call" />
          </div>
          <div className="lg:col-span-8">
            <Faq
              items={[
                { q: "What information speeds up a repair?", a: "The site and emirate, the equipment type, the serial number from the type plate, a short description of the fault and a photo. Use the service request form — it asks for all of these." },
                { q: "Do you service equipment you did not install?", a: "Contact us with the make, model and a photo of the type plate and we will tell you how we can help." },
                { q: "Is the bay safe to use with a fault?", a: "If a leveller, door or restraint is not behaving normally, take the bay out of use and mark it clearly until it has been checked." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
