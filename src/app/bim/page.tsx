import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Box, FileDown, MessageSquare, Palette, ShieldCheck } from "lucide-react";
import { ADVICE_HREF, PARDOT, SITE, abs } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { RESOURCES } from "@/lib/content";
import { ContactStrip, PageHero, SectionHead } from "@/components/sections/blocks";
import { BimLibrary } from "@/components/sections/BimLibrary";
import { ResourceList } from "@/components/sections/ResourceList";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";

export const metadata: Metadata = {
  title: "Architects & BIM — BIM objects, documentation and technical advice",
  description:
    "BIM objects for Loading Systems dock levellers, dock shelters, dock houses, industrial doors and more, plus documentation and non-binding technical advice for architects and consultants.",
  alternates: { canonical: abs("/bim/") },
};

export default function BimPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Architects & BIM" }]}
        eyebrow="Architects & BIM"
        title="Design the loading bay with Loading Systems"
        intro={
          <p>
            Our BIM objects show the options of each product, so you can design an efficient, safe loading bay quickly. Download objects, request
            documentation, or ask our experts for non-binding advice on your project.
          </p>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#library" icon={<Box className="size-4" />}>
            Go to the BIM library
          </Button>
          <Button href={ADVICE_HREF} variant="outline" icon={<MessageSquare className="size-4" />}>
            Ask for technical advice
          </Button>
        </div>
      </PageHero>

      <section className="py-12 lg:py-16" aria-label="Quick access">
        <ul className="container-x grid gap-4 md:grid-cols-3">
          <Tile icon={Box} title="BIM object library" text="Revit, IFC and other formats for every product range, via BIMobject." href={SITE.group.bimUrl} cta="Open BIMobject" external />
          <Tile icon={ShieldCheck} title="Loading bay safety whitepaper" text="Free whitepaper on designing safe, sustainable loading bays. Sent by email after a short form." href={PARDOT.whitepaper} cta="Get the whitepaper" external />
          <Tile icon={MessageSquare} title="Non-binding expert advice" text="Our specialists know the features and options of every product. Get advice on the ideal loading bay for your client." href={ADVICE_HREF} cta="Ask an expert" />
        </ul>
      </section>

      <section id="library" className="border-t border-line bg-paper-2 py-12 lg:py-16" aria-labelledby="library-title">
        <div className="container-x">
          <SectionHead id="library-title" eyebrow="BIM library" title="BIM objects by product" intro={<p>Open the library directly, or load it here.</p>} />
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Product ranges in the BIM library">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}/`} className="inline-flex min-h-10 items-center gap-2 rounded-[3px] border border-line bg-white px-3 text-[14px] font-medium hover:border-ink">
                  <Media img={p.image} ratio="1 / 1" alt="" sizes="28px" className="w-7" />
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <BimLibrary />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16" aria-labelledby="design">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <SectionHead id="design" eyebrow="Why Loading Systems" title="Safe, durable and aesthetic loading bays" />
            <ul className="mt-6 space-y-5 text-[16px] leading-relaxed text-ink-2">
              <li>
                <strong className="text-ink">Safe.</strong> Safety is at the top of the list — products are developed to make loading and unloading
                safer for people and goods.
              </li>
              <li>
                <strong className="text-ink">Durable.</strong> Good insulation, natural light, faster loading and more environmentally friendly
                materials and processes.
              </li>
              <li className="flex gap-2">
                <span>
                  <strong className="text-ink">Aesthetic.</strong> Choose RAL colours for shelters and doors to match the client’s branding.
                </span>
                <Palette className="mt-1 size-5 shrink-0 text-signal-ink" aria-hidden />
              </li>
            </ul>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <h2 className="font-display text-[22px] font-semibold">Documentation</h2>
            <div className="mt-4">
              <ResourceList items={RESOURCES.filter((r) => r.type !== "Product information")} caption="Documentation for architects" />
            </div>
            <a href={PARDOT.brochure} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex items-center gap-1.5 text-[15px]">
              <FileDown className="size-4" aria-hidden /> Request the product brochure <ArrowUpRight className="size-3.5" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
      <ContactStrip />
    </>
  );
}

function Tile({ icon: Icon, title, text, href, cta, external }: { icon: typeof Box; title: string; text: string; href: string; cta: string; external?: boolean }) {
  const linkCls = "link mt-auto inline-flex items-center gap-1 pt-4 text-[15px] after:absolute after:inset-0";
  return (
    <li className="relative flex flex-col rounded-[3px] border border-line bg-white p-6 hover:border-ink/40">
      <Icon className="size-7 text-signal-ink" aria-hidden />
      <h2 className="mt-4 font-display text-[20px] font-semibold">{title}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{text}</p>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>
          {cta} <ArrowUpRight className="size-3.5" aria-hidden />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <Link href={href} className={linkCls}>
          {cta}
        </Link>
      )}
    </li>
  );
}
