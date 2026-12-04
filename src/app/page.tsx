import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Box, Clock, FileDown, Phone, ShieldCheck } from "lucide-react";
import {
  ContactStrip,
  Faq,
  IndustryGrid,
  InsightList,
  ProductGrid,
  SectionHead,
  ServiceBand,
  StoryCard,
} from "@/components/sections/blocks";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal, Stagger } from "@/components/ui/motion";
import { ADVICE_HREF, PARDOT, QUOTE_HREF, SITE, abs } from "@/lib/site";
import { INDUSTRIES, INSIGHTS, STORIES } from "@/lib/content";
import { IMG } from "@/lib/media";

export const metadata: Metadata = {
  title: { absolute: "Loading bay equipment and industrial doors in the UAE · Loading Systems Middle East" },
  alternates: { canonical: abs("/") },
};

const uaeStory = STORIES.find((s) => s.scope === "uae")!;
const intlStories = STORIES.filter((s) => s.scope === "international");

export default function Home() {
  return (
    <>
      {/* A. Hero */}
      <section className="relative border-b border-line bg-paper-2">
        <div className="container-x grid gap-10 py-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16">
          <div className="lg:col-span-6">
            <p className="eyebrow">Loading Systems Middle East · Dubai South</p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.9rem)] font-semibold leading-[1.03]">
              Loading bay equipment and industrial doors for UAE businesses.
            </h1>
            <p className="mt-5 max-w-xl text-[17.5px] leading-relaxed text-ink-2">
              Dock levellers, dock shelters, dock houses, industrial doors and safety systems — advised, supplied, installed and serviced
              from Dubai South, backed by a family-owned manufacturer founded in {SITE.group.founded}.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={QUOTE_HREF} size="lg" arrow>
                Request a quote
              </Button>
              <Button href="/products/" variant="outline" size="lg">
                Explore products
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] text-ink-2">
              <li>
                <a href={SITE.phone.href} className="inline-flex items-center gap-2 font-semibold text-ink hover:underline">
                  <Phone className="size-4 text-signal-ink" aria-hidden /> {SITE.phone.display}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <Clock className="size-4 text-muted" aria-hidden /> {SITE.hoursShort}
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <Media
              img={IMG.hero}
              ratio="16 / 10"
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="rounded-[3px] shadow-[0_24px_50px_-30px_rgba(29,29,27,0.6)]"
            />
          </div>
        </div>
      </section>

      {/* B. Customer proof */}
      <section aria-labelledby="proof" className="border-b border-line">
        <h2 id="proof" className="sr-only">
          Customer proof
        </h2>
        <div className="container-x grid gap-px py-0 sm:grid-cols-2 lg:grid-cols-4">
          <ProofItem value="134" label="dock openings" detail={`${uaeStory.customer} distribution centre, Dubai South`} tag="UAE project" href={`/markets-solutions/${uaeStory.industry}/${uaeStory.slug}/`} />
          <ProofItem value="50+" label="years of dock equipment" detail="Manufacturing experience of the Loading Systems group" tag="Group" />
          <ProofItem value="8" label="product ranges" detail="Every part of the loading bay from one supplier" tag="Catalogue" href="/products/" />
          <div className="flex flex-col justify-center gap-2 py-6 sm:px-6">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-muted">International references</p>
            <p className="text-[15px] font-semibold leading-snug">{intlStories.map((s) => s.customer).join(" · ")}</p>
            <Link href="/markets-solutions/#stories" className="link text-[14px]">
              Customer stories
            </Link>
          </div>
        </div>
      </section>

      {/* C. Products */}
      <section className="py-16 lg:py-24" aria-labelledby="products-title">
        <div className="container-x">
          <SectionHead
            id="products-title"
            eyebrow="Products"
            title="Everything for the complete loading bay"
            intro={<p>Eight product ranges designed to work together — so doors, levellers, shelters and controls operate as one safe system.</p>}
            action={
              <Button href="/products/" variant="outline" arrow>
                View the catalogue
              </Button>
            }
          />
          <div className="mt-10">
            <ProductGrid />
          </div>
          {/* Vehicle-restraint safety campaign, kept inside the product story */}
          <Reveal className="mt-6">
            <Link
              href="/products/protection-systems/"
              className="group flex flex-col gap-4 rounded-[3px] border border-line bg-paper-2 p-5 transition-colors hover:border-ink/40 sm:flex-row sm:items-center"
            >
              <ShieldCheck className="size-8 shrink-0 text-signal-ink" aria-hidden />
              <span className="flex-1">
                <span className="block text-[16.5px] font-semibold group-hover:text-signal-ink">Loading bay safety: stop drive-off and vehicle creep</span>
                <span className="mt-1 block text-[14.5px] text-muted">
                  Vehicle restraint systems, dock management and wheel chocks keep the trailer at the bay until loading is finished.
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-signal-ink">
                Protection systems <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* D. Industries */}
      <section className="border-t border-line bg-paper-2 py-16 lg:py-24" aria-labelledby="industries-title">
        <div className="container-x">
          <SectionHead
            id="industries-title"
            eyebrow="Industries & solutions"
            title="Solutions for your sector"
            intro={<p>Each industry has its own requirements — from cold-chain temperature control to vans and trailers at the same fulfilment centre.</p>}
            action={
              <Button href="/markets-solutions/" variant="outline" arrow>
                All industries
              </Button>
            }
          />
          <div className="mt-10">
            <IndustryGrid items={INDUSTRIES.slice(0, 6)} />
          </div>
        </div>
      </section>

      {/* E. Service */}
      <ServiceBand />

      {/* F. Customer stories */}
      <section className="py-16 lg:py-24" aria-labelledby="stories-title">
        <div className="container-x">
          <SectionHead
            id="stories-title"
            eyebrow="Customer stories"
            title="Projects that depend on their loading bays"
            intro={<p>A UAE project and international references from the Loading Systems group, each clearly labelled.</p>}
            action={
              <Button href="/markets-solutions/#stories" variant="outline" arrow>
                All customer stories
              </Button>
            }
          />
          <Stagger as="ul" itemAs="li" className="mt-10 grid gap-4 md:grid-cols-3">
            {[uaeStory, ...intlStories.slice(0, 2)].map((s) => (
              <StoryCard key={s.slug} s={s} />
            ))}
          </Stagger>
        </div>
      </section>

      {/* G. Architects & technical resources */}
      <section className="border-t border-line bg-paper-2 py-16 lg:py-24" aria-labelledby="architects-title">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow">Architects & consultants</p>
            <h2 id="architects-title" className="mt-2.5 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-[1.1]">
              BIM objects, documentation and technical advice
            </h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-ink-2">
              Design the loading bay with Loading Systems BIM objects, download documentation, or ask our specialists for non-binding advice on
              your project.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/bim/" arrow>
                Architects & BIM
              </Button>
              <Button href={ADVICE_HREF} variant="outline">
                Ask for technical advice
              </Button>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            <ResourceTile icon={Box} title="BIM object library" meta="Revit, IFC and more · via BIMobject" href="/bim/#library" />
            <ResourceTile icon={FileDown} title="Product brochure" meta="PDF · sent after a short form" href={PARDOT.brochure} external />
            <ResourceTile icon={FileDown} title="Loading bay safety whitepaper" meta="PDF · sent after a short form" href={PARDOT.whitepaper} external />
            <ResourceTile icon={ArrowRight} title="All downloads" meta="By product and format" href="/resources/" />
          </ul>
        </div>
      </section>

      {/* Insights — older articles, dated, never "latest" */}
      <section className="py-16 lg:py-20" aria-labelledby="insights-title">
        <div className="container-x">
          <SectionHead
            id="insights-title"
            eyebrow="Insights"
            title="Guidance from our specialists"
            intro={<p>Practical articles from the Loading Systems archive. Publication dates are shown so you can judge how current each one is.</p>}
            action={
              <Button href="/resources/#insights" variant="outline" arrow>
                All insights
              </Button>
            }
          />
          <div className="mt-10">
            <InsightList items={INSIGHTS.slice(0, 2)} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line py-16 lg:py-20" aria-labelledby="faq-title">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title" className="mt-2.5 font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-[1.1]">
              Good to know
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </section>

      {/* H. Contact */}
      <ContactStrip />
    </>
  );
}

function ProofItem({ value, label, detail, tag, href }: { value: string; label: string; detail: string; tag: string; href?: string }) {
  const body = (
    <>
      <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">{tag}</span>
      <span className="mt-1 flex items-baseline gap-2">
        <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em]">{value}</span>
        <span className="text-[15px] font-semibold">{label}</span>
      </span>
      <span className="mt-1.5 text-[14px] leading-snug text-muted">{detail}</span>
    </>
  );
  return href ? (
    <Link href={href} className="group flex flex-col border-line py-6 hover:bg-paper-2 sm:border-r sm:px-6 [&:hover_.font-display]:text-signal-ink">
      {body}
    </Link>
  ) : (
    <div className="flex flex-col border-line py-6 sm:border-r sm:px-6">{body}</div>
  );
}

function ResourceTile({ icon: Icon, title, meta, href, external }: { icon: typeof Box; title: string; meta: string; href: string; external?: boolean }) {
  const cls = "group flex h-full items-start gap-4 rounded-[3px] border border-line bg-white p-5 transition-colors hover:border-ink/40";
  const inner = (
    <>
      <Icon className="mt-0.5 size-6 shrink-0 text-signal-ink" aria-hidden />
      <span>
        <span className="block text-[16px] font-semibold group-hover:text-signal-ink group-hover:underline">{title}</span>
        <span className="mt-1 block text-[13.5px] text-muted">{meta}</span>
      </span>
    </>
  );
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
