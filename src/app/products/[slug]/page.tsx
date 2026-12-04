import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Box, Check, FileDown, MessageSquare, Phone } from "lucide-react";
import { PRODUCTS, getProduct } from "@/lib/products";
import { INDUSTRIES, STORIES } from "@/lib/content";
import { ADVICE_HREF, PARDOT, SITE, abs, quoteFor } from "@/lib/site";
import { Breadcrumbs, ProductCard, ReviewedNote, StoryCard } from "@/components/sections/blocks";
import { Gallery } from "@/components/sections/Gallery";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/motion";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} — types, specifications and quotation`,
    description: p.summary,
    alternates: { canonical: abs(`/products/${p.slug}/`) },
    openGraph: { title: `${p.name} · Loading Systems Middle East`, description: p.short, images: [{ url: abs(`${p.image.base}-${p.image.widths.at(-1)}.webp`) }] },
  };
}

const SECTIONS = [
  ["overview", "Overview"],
  ["types", "Types"],
  ["specifications", "Specifications"],
  ["applications", "Applications"],
  ["downloads", "Downloads"],
] as const;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const industries = INDUSTRIES.filter((m) => p.applications.includes(m.slug));
  const related = p.related.map((s) => getProduct(s)!).filter(Boolean);
  const stories = STORIES.filter((s) => s.products.includes(p.slug)).slice(0, 2);
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    name: p.name,
    description: p.summary,
    brand: { "@type": "Brand", name: SITE.group.name },
    url: abs(`/products/${p.slug}/`),
    image: abs(`${p.image.base}-${p.image.widths.at(-1)}.webp`),
    hasVariant: p.types.map((t) => ({ "@type": "Product", name: t.name, description: t.text })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="border-b border-line bg-paper-2">
        <div className="container-x py-8 lg:py-12">
          <Breadcrumbs items={[{ label: "Products", href: "/products/" }, { label: p.name }]} />
          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="eyebrow">Product range</p>
              <h1 className="mt-2.5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.04]">{p.name}</h1>
              <p className="mt-4 max-w-xl text-[17.5px] leading-relaxed text-ink-2">{p.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.benefits.map((b) => (
                  <li key={b} className="inline-flex items-center gap-1.5 rounded-[2px] border border-line bg-white px-2.5 py-1 text-[13.5px] font-medium">
                    <Check className="size-3.5 text-signal-ink" aria-hidden /> {b}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={quoteFor(p.slug)} size="lg" arrow>
                  Request a quote for {p.name.toLowerCase()}
                </Button>
                <Button href={SITE.phone.href} variant="outline" size="lg" icon={<Phone className="size-4" />}>
                  {SITE.phone.display}
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Gallery images={p.gallery} name={p.name} />
            </div>
          </div>
        </div>
      </section>

      {/* In-page navigation */}
      <nav aria-label={`${p.name} sections`} className="border-b border-line bg-white">
        <ul className="container-x flex gap-1 overflow-x-auto py-2 text-[14.5px] font-medium [scrollbar-width:thin]">
          {SECTIONS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="block whitespace-nowrap rounded-[3px] px-3 py-2 text-ink-2 hover:bg-paper-2 hover:text-ink">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x grid gap-12 py-12 lg:grid-cols-12 lg:py-16">
        <div className="min-w-0 space-y-14 lg:col-span-8">
          <section id="overview" aria-labelledby="h-overview">
            <h2 id="h-overview" className="font-display text-[26px] font-semibold">
              Overview
            </h2>
            <div className="mt-4 space-y-4 text-[16.5px] leading-relaxed text-ink-2">
              {p.overview.map((t) => (
                <p key={t.slice(0, 24)}>{t}</p>
              ))}
            </div>
          </section>

          <section id="types" aria-labelledby="h-types">
            <h2 id="h-types" className="font-display text-[26px] font-semibold">
              Types
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {p.types.map((t) => (
                <li key={t.name} className="flex flex-col overflow-hidden rounded-[3px] border border-line bg-white">
                  {t.image && <Media img={t.image} ratio="16 / 10" alt="" sizes="(min-width: 640px) 33vw, 100vw" />}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[17px] font-semibold">{t.name}</h3>
                    <p className="mt-1.5 text-[15px] leading-snug text-ink-2">{t.text}</p>
                    {t.liveUrl && (
                      <a href={t.liveUrl} target="_blank" rel="noopener noreferrer" className="link mt-auto inline-flex items-center gap-1 pt-4 text-[14px]">
                        Full details <ArrowUpRight className="size-3.5" aria-hidden />
                        <span className="sr-only"> on {t.name} (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="specifications" aria-labelledby="h-specs">
            <h2 id="h-specs" className="font-display text-[26px] font-semibold">
              Specifications
            </h2>
            <div className="mt-5 overflow-x-auto rounded-[3px] border border-line" tabIndex={0} role="region" aria-label={`${p.name} specifications (scrollable)`}>
              <table className="w-full min-w-[480px] border-collapse text-left text-[15px]">
                <caption className="sr-only">Published specifications for {p.name}</caption>
                <tbody>
                  {p.facts.map(([k, v]) => (
                    <tr key={k} className="border-b border-line last:border-0">
                      <th scope="row" className="w-1/3 bg-paper-2 px-4 py-3 align-top font-semibold">
                        {k}
                      </th>
                      <td className="px-4 py-3 text-ink-2">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13.5px] text-muted">
              Only published values are listed. Dimensions, capacities and ratings depend on the configuration and are confirmed in the quotation
              and datasheet for your project.
            </p>
          </section>

          <section id="applications" aria-labelledby="h-apps">
            <h2 id="h-apps" className="font-display text-[26px] font-semibold">
              Applications
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {industries.map((m) => (
                <li key={m.slug}>
                  <Link href={`/markets-solutions/${m.slug}/`} className="inline-flex min-h-10 items-center rounded-[3px] border border-line bg-white px-3.5 text-[14.5px] font-medium hover:border-ink hover:text-signal-ink">
                    {m.name}
                  </Link>
                </li>
              ))}
            </ul>
            {stories.length > 0 && (
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {stories.map((s) => (
                  <li key={s.slug}>
                    <StoryCard s={s} />
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section id="downloads" aria-labelledby="h-downloads">
            <h2 id="h-downloads" className="font-display text-[26px] font-semibold">
              Downloads & technical resources
            </h2>
            <ul className="mt-5 divide-y divide-line rounded-[3px] border border-line">
              <DownloadRow icon={Box} title={`BIM objects — ${p.name.toLowerCase()}`} meta="Revit, IFC and more · BIMobject library" href="/bim/#library" />
              <DownloadRow icon={FileDown} title="Product brochure" meta="PDF · sent by email after a short form" href={PARDOT.brochure} external />
              <DownloadRow icon={MessageSquare} title="Datasheets, drawings or project advice" meta="Ask our specialists — non-binding" href={`${ADVICE_HREF.replace("#enquiry", "")}&product=${p.slug}#enquiry`} />
            </ul>
          </section>

          <ReviewedNote />
        </div>

        <aside className="lg:col-span-4">
          <Reveal className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-[3px] border border-ink bg-white p-6">
              <h2 className="font-display text-[20px] font-semibold">Get a quotation</h2>
              <p className="mt-2 text-[15px] text-ink-2">
                Tell us about the building, the number of bays and the vehicles you load. Your enquiry goes to the Dubai team with “{p.name}” already
                selected.
              </p>
              <Button href={quoteFor(p.slug)} className="mt-5 w-full" arrow>
                Request a quote
              </Button>
              <a href={SITE.phone.href} className="mt-3 flex items-center justify-center gap-2 text-[15px] font-semibold hover:underline">
                <Phone className="size-4 text-signal-ink" aria-hidden /> {SITE.phone.display}
              </a>
            </div>
            <div className="rounded-[3px] border border-line bg-paper-2 p-6">
              <h2 className="text-[16px] font-semibold">Already have this equipment?</h2>
              <p className="mt-1.5 text-[14.5px] text-ink-2">Maintenance, repairs and upgrades for existing installations.</p>
              <Link href="/contact-us/?enquiry=service#enquiry" className="link mt-3 inline-block text-[14.5px]">
                Request service
              </Link>
            </div>
          </Reveal>
        </aside>
      </div>

      <section className="border-t border-line bg-paper-2 py-14" aria-labelledby="related">
        <div className="container-x">
          <h2 id="related" className="font-display text-[26px] font-semibold">
            Related products
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ProductCard p={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function DownloadRow({ icon: Icon, title, meta, href, external }: { icon: typeof Box; title: string; meta: string; href: string; external?: boolean }) {
  const inner = (
    <>
      <Icon className="size-5 shrink-0 text-signal-ink" aria-hidden />
      <span className="flex-1">
        <span className="block font-semibold group-hover:underline">{title}</span>
        <span className="block text-[13.5px] text-muted">{meta}</span>
      </span>
      {external && <ArrowUpRight className="size-4 text-muted" aria-hidden />}
    </>
  );
  const cls = "group flex items-center gap-4 px-5 py-4 hover:bg-paper-2";
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      )}
    </li>
  );
}
