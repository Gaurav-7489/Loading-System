import type { Metadata } from "next";
import { ContactStrip, IndustryGrid, PageHero, SectionHead } from "@/components/sections/blocks";
import { StoriesFilter } from "@/components/sections/StoriesFilter";
import { Button } from "@/components/ui/Button";
import { ADVICE_HREF, QUOTE_HREF, abs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries & solutions — loading bay solutions by sector and customer stories",
  description:
    "Loading bay solutions for logistics, e-commerce, cold storage, food, pharmaceuticals, retail, manufacturing, automotive and aviation, with customer stories from the UAE and worldwide.",
  alternates: { canonical: abs("/markets-solutions/") },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries & solutions" }]}
        eyebrow="Industries & solutions"
        title="A solution for every industry"
        intro={
          <p>
            Each industry has its own priorities, requirements and regulations. With experience across sectors and a broad product range, we help
            you find the right solution — such as the Van-Dock shelter for the parcel industry or high-speed doors for controlled environments.
          </p>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button href={QUOTE_HREF} arrow>
            Request a quote
          </Button>
          <Button href={ADVICE_HREF} variant="outline">
            Free advice from an expert
          </Button>
        </div>
      </PageHero>

      <section className="py-12 lg:py-16" aria-labelledby="industries">
        <div className="container-x">
          <SectionHead id="industries" eyebrow="Industries" title="Choose your sector" />
          <div className="mt-8">
            <IndustryGrid />
          </div>
        </div>
      </section>

      <section id="stories" className="border-t border-line bg-white py-12 lg:py-16" aria-labelledby="stories-title">
        <div className="container-x">
          <SectionHead
            id="stories-title"
            eyebrow="Customer stories"
            title="Customer stories"
            intro={<p>Projects are labelled as UAE projects or international references from the Loading Systems group.</p>}
          />
          <div className="mt-8">
            <StoriesFilter />
          </div>
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
