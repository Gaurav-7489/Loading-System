import type { Metadata } from "next";
import { Box } from "lucide-react";
import { abs } from "@/lib/site";
import { ContactStrip, InsightList, PageHero, SectionHead } from "@/components/sections/blocks";
import { ResourceList } from "@/components/sections/ResourceList";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Resources — brochures, BIM objects, documentation and insights",
  description: "Loading Systems brochures, BIM objects, whitepapers, product documentation and insight articles for loading bay design and operation.",
  alternates: { canonical: abs("/resources/") },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources" }]}
        eyebrow="Resources"
        title="Downloads, documentation and insights"
        intro={<p>Brochures, BIM objects, whitepapers and product documentation for consultants, contractors and facility teams.</p>}
      >
        <Button href="/bim/" icon={<Box className="size-4" />}>
          Architects & BIM
        </Button>
      </PageHero>

      <section className="py-12 lg:py-16" aria-labelledby="downloads">
        <div className="container-x">
          <SectionHead id="downloads" eyebrow="Downloads" title="Technical resources" />
          <div className="mt-8">
            <ResourceList />
          </div>
          <p className="mt-4 text-[13.5px] text-muted">
            Brochures and the whitepaper are sent by email after a short form. Need a datasheet, drawing or certificate that is not listed? Ask our
            specialists and we will send the current approved version.
          </p>
        </div>
      </section>

      <section id="insights" className="border-t border-line bg-paper-2 py-12 lg:py-16" aria-labelledby="insights-title">
        <div className="container-x">
          <SectionHead
            id="insights-title"
            eyebrow="Insights"
            title="Articles from our specialists"
            intro={<p>From the Loading Systems archive. Each article shows its original publication date.</p>}
          />
          <div className="mt-8">
            <InsightList />
          </div>
        </div>
      </section>
      <ContactStrip />
    </>
  );
}
