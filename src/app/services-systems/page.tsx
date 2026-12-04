import type { Metadata } from "next";
import { ArrowUpRight, CalendarCheck, Phone, Smartphone, Sparkles, Wrench } from "lucide-react";
import { SITE, abs } from "@/lib/site";
import { ContactStrip, Faq, PageHero } from "@/components/sections/blocks";
import { ServiceForm } from "@/components/forms/Forms";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { IMG } from "@/lib/media";

export const metadata: Metadata = {
  title: "Service & maintenance — repairs, modernisation and upgrades in the UAE",
  description:
    "Maintenance, repairs, modernisation and upgrades for dock levellers, dock shelters and industrial doors in the UAE, plus the Loading Systems service app.",
  alternates: { canonical: abs("/services-systems/") },
};

const LIVE = "https://www.loading-systems.com/en-ae";

const SERVICES = [
  {
    id: "maintenance",
    icon: CalendarCheck,
    title: "Service & maintenance",
    text: "An extensive service programme carried out by factory-trained, skilled technicians. Planned maintenance and fast repairs reduce operational costs and keep the working environment safe.",
    live: `${LIVE}/systems-services/maintenance-repairs`,
    img: IMG.warehouse,
  },
  {
    id: "upgrades",
    icon: Sparkles,
    title: "Modernisation & upgrades",
    text: "When a logistics solution no longer meets your requirements, modernisation and upgrade options extend its lifespan and bring energy savings and other advantages.",
    live: `${LIVE}/services-systems/modernisation-upgrades`,
    img: IMG.dockRow,
  },
  {
    id: "app",
    icon: Smartphone,
    title: "Loading Systems app",
    text: "Installation and maintenance of your loading bay made easier with the Loading Systems app for service.",
    live: `${LIVE}/services-systems/loading-systems-app`,
    img: undefined,
  },
] as const;

const SERVICE_FAQ = [
  { q: "What information speeds up a repair?", a: "The site address, the equipment type, the serial or bay number from the type plate, and a short description of the fault and any error codes." },
  { q: "Do you service equipment you did not install?", a: "Ask us. Tell us the make and type of the equipment in your service request and we will confirm what we can do." },
  { q: "Can maintenance be planned in advance?", a: "Yes. Planned maintenance helps prevent breakdowns. Ask which service agreements are available for your site in the UAE." },
];

export default function ServicePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Service & maintenance" }]}
        eyebrow="Service & maintenance"
        title="Keep every loading bay working"
        intro={
          <p>
            Our service does not end with delivery or installation. Maintenance, repair and modernisation keep your doors and dock equipment safe,
            efficient and available.
          </p>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#request" variant="ink" icon={<Wrench className="size-4" />}>
            Request service
          </Button>
          <Button href={SITE.phone.href} variant="outline" icon={<Phone className="size-4" />}>
            {SITE.phone.display}
          </Button>
        </div>
      </PageHero>

      <section className="py-12 lg:py-16" aria-label="Services">
        <ul className="container-x grid gap-4 md:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.id} id={s.id} className="flex flex-col overflow-hidden rounded-[3px] border border-line bg-white">
              {s.img ? <Media img={s.img} ratio="16 / 10" alt="" /> : <div className="grid aspect-[16/10] place-items-center bg-paper-2"><s.icon className="size-12 text-ink/70" aria-hidden /></div>}
              <div className="flex flex-1 flex-col p-6">
                <h2 className="flex items-center gap-2 font-display text-[21px] font-semibold">
                  <s.icon className="size-5 text-signal-ink" aria-hidden /> {s.title}
                </h2>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{s.text}</p>
                <a href={s.live} target="_blank" rel="noopener noreferrer" className="link mt-auto inline-flex items-center gap-1 pt-4 text-[14.5px]">
                  More about {s.title.toLowerCase()} <ArrowUpRight className="size-3.5" aria-hidden />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="request" className="border-t border-line bg-paper-2 py-12 lg:py-16" aria-labelledby="request-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Service request</p>
            <h2 id="request-title" className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight">
              Tell us what needs attention
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-2">
              Service requests go to the service team, separate from sales enquiries. For a breakdown during office hours, calling is fastest.
            </p>
            <dl className="mt-6 space-y-1 text-[15px]">
              {SITE.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-line py-2">
                  <dt className="text-muted">{h.days}</dt>
                  <dd className="font-semibold tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <h3 className="text-[17px] font-semibold">Common questions</h3>
              <div className="mt-2">
                <Faq items={SERVICE_FAQ} />
              </div>
            </div>
          </div>
          <div className="rounded-[3px] border border-line bg-white p-5 sm:p-8 lg:col-span-8">
            <ServiceForm />
          </div>
        </div>
      </section>
      <ContactStrip />
    </>
  );
}
