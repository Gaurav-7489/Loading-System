import type { Metadata } from "next";
import { FileDown, Phone } from "lucide-react";
import { ContactStrip, PageHero, ServiceBand } from "@/components/sections/blocks";
import { Catalogue } from "@/components/sections/Catalogue";
import { Button } from "@/components/ui/Button";
import { PARDOT, QUOTE_HREF, SITE, abs } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products — industrial doors, dock levellers, dock shelters and loading bay equipment",
  description:
    "The Loading Systems catalogue for the UAE: industrial doors, dock levellers, dock shelters, dock houses, protection systems, lifting platforms, controls and accessories.",
  alternates: { canonical: abs("/products/") },
};

export default function ProductsPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Loading Systems product ranges",
    itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(`/products/${p.slug}/`) })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        crumbs={[{ label: "Products" }]}
        eyebrow="Products"
        title="Products for the complete loading bay"
        intro={
          <p>
            A complete programme of products, options and accessories for your logistics operation. Choose a range to see types, published
            specifications, applications and downloads.
          </p>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button href={QUOTE_HREF} arrow>
            Request a quote
          </Button>
          <Button href={PARDOT.brochure} variant="outline" icon={<FileDown className="size-4" />}>
            Download brochure
          </Button>
          <Button href={SITE.phone.href} variant="outline" icon={<Phone className="size-4" />}>
            {SITE.phone.display}
          </Button>
        </div>
      </PageHero>

      <section className="py-12 lg:py-16" aria-label="Product catalogue">
        <div className="container-x">
          <Catalogue />
          <p className="mt-6 text-[13.5px] text-muted">
            All ranges are part of the Loading Systems group catalogue. Availability, lead times and configurations for UAE projects are confirmed
            with your quotation.
          </p>
        </div>
      </section>

      <ServiceBand />
      <ContactStrip />
    </>
  );
}
