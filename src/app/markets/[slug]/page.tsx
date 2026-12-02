import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { MARKETS, PROJECTS } from "@/lib/content";
import { getProduct } from "@/lib/products";
import { PageHero, SectionHead, ServiceBand } from "@/components/sections/blocks";
import { Reveal, Stagger } from "@/components/ui/motion";
import { Button } from "@/components/ui/Button";
import { ProductArt } from "@/components/illustrations/ProductArt";

export const dynamicParams = false;
export const generateStaticParams = () => MARKETS.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = MARKETS.find((x) => x.slug === slug);
  if (!m) return {};
  return { title: `${m.name} loading bays in the UAE`, description: `${m.line} ${m.challenge}`, alternates: { canonical: `/markets/${m.slug}/` } };
}

export default async function MarketPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = MARKETS.find((x) => x.slug === slug);
  if (!m) notFound();
  const projects = PROJECTS.filter((p) => p.markets.includes(m.slug));
  return (
    <>
      <PageHero crumbs={[{ label: "Markets", href: "/markets/" }, { label: m.name }]} eyebrow={`Market · ${m.name}`} title={m.line} intro={<p>{m.challenge}</p>}>
        <Button href="/contact/#enquiry" arrow>
          Talk to the Dubai team
        </Button>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="What matters" title="What the bay needs to do" />
          </div>
          <ul className="grid gap-px border border-line bg-line lg:col-span-7">
            {m.points.map((pt, i) => (
              <Reveal as="li" key={pt} delay={i * 0.08} className="flex items-center gap-5 bg-paper p-6">
                <span className="grid size-10 shrink-0 place-items-center bg-signal text-white">
                  <Check className="size-5" aria-hidden />
                </span>
                <span className="text-[18px] font-semibold">{pt}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2 py-20 lg:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Recommended equipment" title={`For ${m.name.toLowerCase()}`} />
          <Stagger className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {m.products.map((slug) => {
              const p = getProduct(slug)!;
              return (
                <Link key={slug} href={`/products/${slug}/`} className="group/card flex h-full flex-col bg-paper-2 p-6 transition-colors hover:bg-card">
                  <ProductArt slug={slug} className="h-24 text-ink" />
                  <span className="mt-6 flex items-center justify-between text-[18px] font-semibold">
                    {p.name} <ArrowUpRight className="size-4 transition-transform group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" />
                  </span>
                  <span className="mt-1 text-[14px] text-muted">{p.short}</span>
                </Link>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHead eyebrow="Proof" title={projects.length ? "In the UAE" : "References"} />
          <div className="mt-10">
            {projects.length ? (
              projects.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}/`} className="group flex flex-col justify-between gap-6 border border-ink p-8 transition-colors hover:bg-ink hover:text-white md:flex-row md:items-center">
                  <span>
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-signal-ink group-hover:text-signal">{p.location}</span>
                    <span className="mt-2 block font-display text-3xl font-semibold tracking-[-0.03em]">{p.name}</span>
                  </span>
                  <span className="font-display text-5xl font-semibold tracking-[-0.05em]">
                    {p.headline.value} <span className="text-lg font-medium opacity-70">{p.headline.label}</span>
                  </span>
                </Link>
              ))
            ) : (
              <Reveal className="border border-dashed border-ink/30 p-8">
                <p className="max-w-2xl text-[16.5px] leading-relaxed text-ink-2">
                  Planning a {m.name.toLowerCase()} facility? Ask us for references that match your project — we share them with our customers’ permission.
                </p>
                <div className="mt-6">
                  <Button href="/contact/#enquiry" variant="ink" arrow>
                    Ask for references
                  </Button>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>
      <ServiceBand />
    </>
  );
}
