import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MARKETS, PROJECTS } from "@/lib/content";
import { PRODUCTS } from "@/lib/products";
import { DockPlan, PageHero, SectionHead } from "@/components/sections/blocks";
import { Counter, Reveal } from "@/components/ui/motion";
import { Button } from "@/components/ui/Button";

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: p.summary, alternates: { canonical: `/projects/${p.slug}/` } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero crumbs={[{ label: "Projects", href: "/projects/" }, { label: p.client }]} eyebrow={`Project · ${p.location}`} title={p.name} intro={<p>{p.summary}</p>} />

      <section className="bg-ink py-20 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <p className="font-display text-[clamp(6rem,14vw,11rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
              <Counter to={p.headline.value} duration={2.4} />
            </p>
            <p className="mt-3 text-lg text-white/70">{p.headline.label}</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="border border-white/10 p-4 sm:p-8">
              <DockPlan total={p.headline.value} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="Project facts" title="At a glance" />
          </div>
          <dl className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:col-span-7">
            {[
              ["Client", p.client],
              ["Location", p.location],
              ["Opened", p.year],
              ["Dock openings", String(p.headline.value)],
              ["Markets", p.markets.map((m) => MARKETS.find((x) => x.slug === m)?.name).join(", ")],
              ["Country", p.country],
            ].map(([k, v], i) => (
              <Reveal key={k} delay={i * 0.05} className="bg-paper p-6">
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">{k}</dt>
                <dd className="mt-2 text-[20px] font-semibold">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="container-x mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="Scope" title="Equipment" />
          </div>
          <div className="flex flex-wrap content-start gap-2 lg:col-span-7">
            {p.scope.map((s) => {
              const prod = PRODUCTS.find((x) => x.name === s);
              return prod ? (
                <Link key={s} href={`/products/${prod.slug}/`} className="border border-ink px-4 py-2 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-white">
                  {s}
                </Link>
              ) : (
                <span key={s} className="border border-line px-4 py-2 text-[15px]">{s}</span>
              );
            })}
          </div>
        </div>
        <div className="container-x mt-16">
          <p className="border-t border-line pt-6 text-[13px] text-muted">Source: {p.source}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact/#enquiry" arrow>
              Plan a similar project
            </Button>
            <Button href="/projects/" variant="outline">
              All projects
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
