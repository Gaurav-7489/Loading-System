import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { STORIES, getIndustry, getStory } from "@/lib/content";
import { getProduct } from "@/lib/products";
import { QUOTE_HREF, abs } from "@/lib/site";
import { ContactStrip, PageHero, ProductCard, ScopeBadge } from "@/components/sections/blocks";
import { Button } from "@/components/ui/Button";

export const dynamicParams = false;
export function generateStaticParams() {
  return STORIES.map((s) => ({ industry: s.industry, story: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string; story: string }> }): Promise<Metadata> {
  const s = getStory((await params).story);
  if (!s) return {};
  return {
    title: `${s.customer} — ${s.headline}`,
    description: s.summary.slice(0, 160),
    alternates: { canonical: abs(`/markets-solutions/${s.industry}/${s.slug}/`) },
  };
}

export default async function StoryPage({ params }: { params: Promise<{ industry: string; story: string }> }) {
  const { industry, story } = await params;
  const s = getStory(story);
  if (!s || s.industry !== industry) notFound();
  const m = getIndustry(s.industry)!;
  const products = s.products.map((p) => getProduct(p)!).filter(Boolean);
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Industries & solutions", href: "/markets-solutions/" },
          { label: m.name, href: `/markets-solutions/${m.slug}/` },
          { label: s.customer },
        ]}
        eyebrow={`Customer story · ${m.name}`}
        title={s.customer}
        intro={<p>{s.headline}</p>}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ScopeBadge scope={s.scope} />
          <span className="text-[15px] text-ink-2">{s.location}</span>
        </div>
      </PageHero>

      <section className="py-12 lg:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[26px] font-semibold">The project</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{s.summary}</p>
            {s.scope === "international" && (
              <p className="mt-4 rounded-[3px] border border-line bg-paper-2 p-4 text-[14.5px] text-ink-2">
                This is an international reference of the Loading Systems group, not a UAE installation. Ask us for regional references in your sector.
              </p>
            )}
            <p className="mt-4 text-[13.5px] text-muted">Source: {s.source}</p>
            {s.liveUrl && (
              <a href={s.liveUrl} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-flex items-center gap-1 text-[14.5px]">
                Original customer story <ArrowUpRight className="size-3.5" aria-hidden />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-[22px] font-semibold">Key facts</h2>
            <dl className="mt-3 divide-y divide-line rounded-[3px] border border-line">
              {[["Customer", s.customer], ["Location", s.location], ["Industry", m.name], ...s.facts].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[40%_1fr] gap-3 px-4 py-3 text-[15px]">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <Button href={QUOTE_HREF} className="mt-5" arrow>
              Discuss a similar project
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2 py-12 lg:py-16" aria-labelledby="equipment">
        <div className="container-x">
          <h2 id="equipment" className="font-display text-[26px] font-semibold">
            Equipment in this project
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
      <ContactStrip />
    </>
  );
}
