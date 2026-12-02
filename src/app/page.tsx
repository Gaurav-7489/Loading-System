import type { Metadata } from "next";
import { Factory, MapPin, ShieldCheck, Boxes } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import {
  Faq,
  Journey,
  MarketsList,
  ProductGrid,
  ProductMarquee,
  ProjectSpotlight,
  SectionHead,
  ServiceBand,
} from "@/components/sections/blocks";
import { Button } from "@/components/ui/Button";
import { Counter, Reveal, SpotlightCard, Stagger } from "@/components/ui/motion";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const VALUES = [
  {
    icon: Factory,
    stat: <Counter to={SITE.group.founded} duration={2.2} />,
    label: "Family-owned since",
    text: "A group that makes its own equipment and has done for six decades.",
  },
  {
    icon: Boxes,
    stat: <Counter to={8} duration={1.4} />,
    label: "Product ranges",
    text: "Levellers to controls — every part of the bay from one supplier.",
  },
  {
    icon: ShieldCheck,
    stat: <Counter to={SITE.group.bimCount} duration={1.8} />,
    label: "BIM objects",
    text: "Products modelled for consultants and designers in the group BIM library.",
  },
  {
    icon: MapPin,
    stat: <span>DXB</span>,
    label: "Dubai South",
    text: "A local office in the logistics district, close to the projects it serves.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <ProductMarquee />

      {/* Products */}
      <section className="py-24 lg:py-32" aria-labelledby="products">
        <div className="container-x">
          <SectionHead
            eyebrow="01 · Products"
            title={"Eight ranges.\nOne complete bay."}
            intro={
              <p id="products">
                Every part of the loading bay, designed to work together — so doors, levellers and shelters move in the safe
                order, every time.
              </p>
            }
            action={
              <Button href="/products/" variant="outline" arrow>
                All products
              </Button>
            }
          />
          <div className="mt-14">
            <ProductGrid />
          </div>
        </div>
      </section>

      <ProjectSpotlight />

      <Journey />

      {/* Values */}
      <section className="border-t border-line bg-paper-2 py-24 lg:py-32">
        <div className="container-x">
          <SectionHead
            eyebrow="Group strength, local presence"
            title={"Built by a manufacturer.\nServed from Dubai."}
            accent={["Dubai."]}
          />
          <Stagger className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <SpotlightCard key={v.label} className="h-full bg-paper-2">
                <div className="flex h-full flex-col p-7">
                  <v.icon className="size-6 text-signal" aria-hidden />
                  <p className="mt-10 font-display text-[64px] font-semibold leading-none tracking-[-0.05em]">{v.stat}</p>
                  <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">{v.label}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{v.text}</p>
                </div>
              </SpotlightCard>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Markets */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHead
            eyebrow="02 · Markets"
            title={"Where the bay\nworks hardest."}
            intro={<p>Heat, dust and fast turnarounds make the UAE loading bay a demanding place. Each sector asks something different of it.</p>}
            action={
              <Button href="/markets/" variant="outline" arrow>
                All markets
              </Button>
            }
          />
          <div className="mt-14">
            <MarketsList />
          </div>
        </div>
      </section>

      <ServiceBand />

      {/* FAQ */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead eyebrow="Questions" title={"Good to\nknow."} />
            <Reveal delay={0.2}>
              <p className="mt-6 text-[15.5px] text-muted">Something else? Call {SITE.phone.display} or send us a message.</p>
              <div className="mt-6">
                <Button href="/contact/" variant="ink" arrow>
                  Contact the team
                </Button>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}
