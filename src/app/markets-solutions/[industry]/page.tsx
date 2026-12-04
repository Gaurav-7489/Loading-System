import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { INDUSTRIES, STORIES, getIndustry } from "@/lib/content";
import { getProduct } from "@/lib/products";
import { ADVICE_HREF, QUOTE_HREF, abs } from "@/lib/site";
import { ContactStrip, PageHero, ProductCard, StoryCard } from "@/components/sections/blocks";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";

export const dynamicParams = false;
export function generateStaticParams() {
  return INDUSTRIES.map((m) => ({ industry: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const m = getIndustry((await params).industry);
  if (!m) return {};
  return {
    title: `${m.name} — loading bay solutions`,
    description: `${m.line} ${m.challenge}`.slice(0, 160),
    alternates: { canonical: abs(`/markets-solutions/${m.slug}/`) },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ industry: string }> }) {
  const m = getIndustry((await params).industry);
  if (!m) notFound();
  const products = m.products.map((s) => getProduct(s)!).filter(Boolean);
  const stories = STORIES.filter((s) => s.industry === m.slug);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries & solutions", href: "/markets-solutions/" }, { label: m.name }]}
        eyebrow="Industry"
        title={m.name}
        intro={<p>{m.line}</p>}
        aside={m.image ? <Media img={m.image} ratio="4 / 3" priority sizes="(min-width: 1024px) 40vw, 100vw" className="rounded-[3px]" /> : undefined}
      >
        <div className="flex flex-wrap gap-3">
          <Button href={QUOTE_HREF} arrow>
            Request a quote
          </Button>
          <Button href={ADVICE_HREF} variant="outline">
            Ask an expert
          </Button>
        </div>
      </PageHero>

      <section className="py-12 lg:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[26px] font-semibold">The challenge</h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-ink-2">{m.challenge}</p>
            <a href={m.liveUrl} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex items-center gap-1 text-[14.5px]">
              Read the full {m.name.toLowerCase()} article <ArrowUpRight className="size-3.5" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-[22px] font-semibold">How we help</h2>
            <ul className="mt-3 space-y-2.5">
              {m.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[16px]">
                  <Check className="mt-1 size-4 shrink-0 text-signal-ink" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2 py-12 lg:py-16" aria-labelledby="typical">
        <div className="container-x">
          <h2 id="typical" className="font-display text-[26px] font-semibold">
            Typical equipment for {m.name.toLowerCase()}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.slug}>
                <ProductCard p={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {stories.length > 0 && (
        <section className="py-12 lg:py-16" aria-labelledby="stories">
          <div className="container-x">
            <h2 id="stories" className="font-display text-[26px] font-semibold">
              Customer stories
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stories.map((s) => (
                <li key={s.slug}>
                  <StoryCard s={s} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ContactStrip />
    </>
  );
}
