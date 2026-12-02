import type { Metadata } from "next";
import { PageHero, ProductGrid, SectionHead, ServiceBand } from "@/components/sections/blocks";
import { BayBuilder } from "@/components/sections/BayBuilder";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Products — dock levellers, shelters, doors and loading-bay equipment",
  description:
    "Eight loading-bay product ranges for the UAE: dock levellers, dock shelters, dock houses, industrial doors, protection, lifting platforms, controls and accessories.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Products" }]}
        eyebrow="01 · Products"
        title={"Eight ranges.\nOne complete bay."}
        accent={["complete"]}
        intro={<p>Every part of the loading bay from one group — designed to interlock, installed as one system and serviced for its whole life.</p>}
      />
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <ProductGrid />
        </div>
      </section>
      <section className="border-t border-line bg-paper-2 py-20 lg:py-28">
        <div className="container-x">
          <SectionHead
            eyebrow="How it fits together"
            title={"Build your bay,\npart by part."}
            intro={<p>Switch each component on to see where it sits in the bay and what it does. Then send the combination with your enquiry.</p>}
          />
          <div className="mt-14">
            <BayBuilder />
          </div>
          <div className="mt-10">
            <Button href="/contact/#enquiry" arrow>
              Ask for a recommendation
            </Button>
          </div>
        </div>
      </section>
      <ServiceBand />
    </>
  );
}
