import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Download, FileText, Box, CheckCircle2 } from "lucide-react";
import { PRODUCTS, getProduct } from "@/lib/products";
import { MARKETS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { Breadcrumbs, ReviewedNote, SectionHead } from "@/components/sections/blocks";
import { Button } from "@/components/ui/Button";
import { Reveal, SplitText, Stagger } from "@/components/ui/motion";
import { ProductArt } from "@/components/illustrations/ProductArt";
import { VariantTabs } from "@/components/sections/VariantTabs";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} in the UAE`,
    description: p.summary,
    alternates: { canonical: `/products/${p.slug}/` },
    openGraph: { title: `${p.name} · Loading Systems Middle East`, description: p.short },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const idx = PRODUCTS.findIndex((x) => x.slug === p.slug);
  const next = PRODUCTS[(idx + 1) % PRODUCTS.length];
  const markets = MARKETS.filter((m) => m.products.includes(p.slug));
  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.summary,
    category: "Loading bay equipment",
    brand: { "@type": "Brand", name: SITE.group.name },
    url: `${SITE.url}/products/${p.slug}/`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line pt-[132px] lg:pt-[176px]">
        <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
        <div className="container-x relative">
          <Breadcrumbs items={[{ label: "Products", href: "/products/" }, { label: p.name }]} />
          <div className="mt-8 grid gap-12 pb-16 lg:grid-cols-12 lg:items-end lg:pb-20">
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-8 bg-signal" /> Product range {p.no} / 08
              </p>
              <SplitText
                as="h1"
                immediate
                text={p.name}
                className="mt-5 font-display text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.05em]"
              />
              <Reveal delay={0.3}>
                <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-ink-2">{p.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={`/contact/?product=${p.slug}#enquiry`} size="lg" arrow>
                    Request a quote
                  </Button>
                  <Button href="#downloads" variant="outline" size="lg" icon={<Download className="size-4" />} magnetic={false}>
                    Downloads
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="lg:col-span-5">
              <div className="group/card relative border border-ink bg-card p-8 sm:p-12">
                <span className="absolute left-0 top-0 h-1 w-full bg-signal" aria-hidden />
                <ProductArt slug={p.slug} className="text-ink" />
                <p className="mt-6 text-center text-[12px] font-medium text-muted">Schematic illustration · hover to see it move</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Overview + specs */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead eyebrow="Overview" title="What it does" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-[18px] leading-relaxed text-ink-2">{p.intro}</p>
            </Reveal>
            <Stagger className="mt-10 grid gap-3 sm:grid-cols-2" stagger={0.05}>
              {p.features.map((f) => (
                <div key={f} className="flex h-full items-start gap-3 border border-line bg-card p-4 text-[15px]">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden />
                  {f}
                </div>
              ))}
            </Stagger>
            <Reveal className="mt-10 border-l-4 border-signal bg-paper-2 p-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-signal-ink">In the UAE</p>
              <p className="mt-2 text-[16px] leading-relaxed">{p.uae}</p>
            </Reveal>
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="border border-ink">
                  <div className="flex items-center justify-between bg-ink px-6 py-4 text-white">
                    <h2 className="font-display text-lg font-semibold">Key specifications</h2>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-white/60">Summary</span>
                  </div>
                  <dl>
                    {p.specs.map((s) => (
                      <div key={s.label} className="grid grid-cols-[1fr_1.3fr] gap-4 border-b border-line px-6 py-4 last:border-0">
                        <dt className="text-[14px] text-muted">{s.label}</dt>
                        <dd className="text-[14.5px] font-semibold">{s.value}</dd>
                      </div>
                    ))}
                    <div className="grid grid-cols-[1fr_1.3fr] gap-4 px-6 py-4">
                      <dt className="text-[14px] text-muted">Standards</dt>
                      <dd className="text-[14.5px] font-semibold">Confirmed per product and market with your quotation</dd>
                    </div>
                  </dl>
                </div>
                <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
                  Exact dimensions, capacities and certifications come from the current group datasheet and are confirmed in writing with every quotation.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <Button href={`/contact/?product=${p.slug}#enquiry`} arrow className="w-full">
                    Get a quote
                  </Button>
                  <Button href={SITE.phone.href} variant="outline" className="w-full" magnetic={false}>
                    {SITE.phone.display}
                  </Button>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {/* Variants */}
      <section className="border-t border-line bg-paper-2 py-20 lg:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Options" title={`Types of ${p.name.toLowerCase()}`} />
          <div className="mt-12">
            <VariantTabs variants={p.variants} slug={p.slug} />
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="scroll-mt-28 py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead eyebrow="Downloads" title="Files for this range" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15.5px] leading-relaxed text-muted">
                Every file is dated. If you need a drawing, a datasheet or a certificate that is not listed, ask and we will send the current version.
              </p>
            </Reveal>
          </div>
          <ul className="grid gap-px border border-line bg-line lg:col-span-8">
            {[
              { icon: FileText, t: `${p.name} brochure`, m: "PDF · current edition on request", href: `/contact/?product=${p.slug}&type=documents#enquiry` },
              { icon: FileText, t: `${p.name} datasheet`, m: "PDF · current edition on request", href: `/contact/?product=${p.slug}&type=documents#enquiry` },
              { icon: Box, t: "BIM objects", m: `Group library · ${SITE.group.bimCount} products`, href: SITE.group.bimUrl },
            ].map((d, i) => (
              <Reveal as="li" key={d.t} delay={i * 0.06} className="bg-paper">
                <Link href={d.href} {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center justify-between gap-6 p-6 transition-colors hover:bg-ink hover:text-white">
                  <span className="flex items-center gap-4">
                    <span className="grid size-12 place-items-center bg-paper-2 text-signal transition-colors group-hover:bg-signal group-hover:text-white">
                      <d.icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[16px] font-semibold">{d.t}</span>
                      <span className="block text-[13px] opacity-60">{d.m}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-line py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHead eyebrow="Works with" title="Complete the bay" />
              {markets.length > 0 && (
                <Reveal delay={0.1} className="mt-8">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Used in</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {markets.map((m) => (
                      <Link key={m.slug} href={`/markets/${m.slug}/`} className="border border-line px-3 py-1.5 text-[13.5px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-white">
                        {m.name}
                      </Link>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
            <Stagger className="grid gap-px border border-line bg-line sm:grid-cols-3 lg:col-span-7">
              {p.related.map((slug) => {
                const r = getProduct(slug)!;
                return (
                  <Link key={slug} href={`/products/${slug}/`} className="group/card flex h-full flex-col bg-paper p-6 transition-colors hover:bg-card">
                    <ProductArt slug={slug} className="h-20 text-ink" />
                    <span className="mt-6 text-[17px] font-semibold">{r.name}</span>
                    <span className="mt-1 text-[13.5px] text-muted">{r.short}</span>
                  </Link>
                );
              })}
            </Stagger>
          </div>
          <ReviewedNote className="mt-14" />
        </div>
      </section>

      {/* Next product */}
      <Link href={`/products/${next.slug}/`} className="group/card relative block overflow-hidden bg-ink text-white">
        <span className="absolute inset-0 origin-left scale-x-0 bg-signal transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-x-100" aria-hidden />
        <div className="container-x relative flex items-center justify-between gap-8 py-14 lg:py-20">
          <span>
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/60">Next range · {next.no}</span>
            <span className="mt-2 block font-display text-[clamp(2.25rem,6vw,5rem)] font-semibold leading-none tracking-[-0.045em]">{next.name}</span>
          </span>
          <ProductArt slug={next.slug} className="hidden h-28 w-auto text-white sm:block" />
        </div>
      </Link>
    </>
  );
}
