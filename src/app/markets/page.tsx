import type { Metadata } from "next";
import { MarketsList, PageHero, SectionHead } from "@/components/sections/blocks";
import { Counter, Reveal } from "@/components/ui/motion";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Markets — logistics, cold storage, retail, e-commerce, food and automotive",
  description: "Loading-bay equipment for UAE logistics, e-commerce, cold storage, retail, food and automotive operations.",
  alternates: { canonical: "/markets/" },
};

export default function MarketsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Markets" }]}
        eyebrow="02 · Markets"
        title={"Where the bay\nworks hardest."}
        accent={["hardest."]}
        intro={<p>Heat, dust, peaks and cold chains. Each sector asks something different of the loading bay — here is how we answer.</p>}
      />
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <MarketsList />
        </div>
      </section>

      <section className="bg-ink py-20 text-white lg:py-28">
        <div className="container-x">
          <SectionHead
            dark
            eyebrow="Why it matters now"
            title={"Dubai’s logistics space\nis growing fast."}
            intro={<p>More warehouses mean more loading bays to specify, equip and keep running.</p>}
          />
          <div className="mt-14 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
            {[
              { v: <Counter to={12.3} decimals={1} suffix="M" />, l: "sq ft of new industrial and logistics space sought in Dubai, H1 2026", s: "up from 11.5M a year earlier" },
              { v: <Counter to={22} prefix="+" suffix="%" />, l: "year-on-year rise in Dubai South warehouse rents", s: "to AED 55 per sq ft" },
              { v: <span>H1 ’26</span>, l: "Reporting period", s: "Knight Frank UAE Industrial & Logistics Market Review" },
            ].map((x, i) => (
              <Reveal key={i} delay={i * 0.1} className="bg-ink p-8">
                <p className="font-display text-[64px] font-semibold leading-none tracking-[-0.05em] text-signal">{x.v}</p>
                <p className="mt-4 text-[15.5px] leading-snug">{x.l}</p>
                <p className="mt-1 text-[13px] text-white/55">{x.s}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-[12.5px] text-white/55">Source: Knight Frank, UAE Industrial and Logistics Market Review H1 2026 (July 2026). Property demand, not equipment demand.</p>
          <div className="mt-10">
            <Button href="/contact/#enquiry" variant="light" arrow>
              Discuss your facility
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
