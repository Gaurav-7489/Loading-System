import type { Metadata } from "next";
import { Box } from "lucide-react";
import { SITE } from "@/lib/site";
import { PageHero, SectionHead } from "@/components/sections/blocks";
import { ResourceList } from "@/components/sections/ResourceList";
import { Button } from "@/components/ui/Button";
import { Counter, Reveal } from "@/components/ui/motion";

export const metadata: Metadata = {
  title: "Resources — brochures, technical files, BIM objects and certificates",
  description: "Download Loading Systems brochures, datasheets, drawings, certificates and BIM objects for loading-bay design in the UAE.",
  alternates: { canonical: "/resources/" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources" }]}
        eyebrow="05 · Resources"
        title={"Every file,\ndated and current."}
        accent={["dated"]}
        intro={<p>Brochures, datasheets, drawings, certificates and BIM objects for consultants, contractors and facility teams.</p>}
      />
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <ResourceList />
          <p className="mt-6 text-[13px] text-muted">
            Files marked “awaiting current edition” are sent on request so you always receive the latest approved version.
          </p>
        </div>
      </section>
      <section id="bim" className="scroll-mt-24 bg-ink py-20 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHead dark eyebrow="BIM objects" title={"Drop the bay\nstraight into your model."} />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-white/75">
                The Loading Systems BIM library covers levellers, shelters, doors and more — ready for Revit and IFC workflows.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={SITE.group.bimUrl} variant="signal" arrow>
                  Open the BIM library
                </Button>
                <Button href="/contact/?type=documents#enquiry" variant="ghost">
                  Request drawings
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <div className="relative border border-white/10 p-10 text-center">
              <Box className="mx-auto size-10 text-signal" aria-hidden />
              <p className="mt-6 font-display text-[clamp(5rem,12vw,9rem)] font-semibold leading-none tracking-[-0.06em]">
                <Counter to={SITE.group.bimCount} />
              </p>
              <p className="mt-2 text-white/60">products in the group BIM library</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
