"use client";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Camera, ClipboardList, Minus, Phone, Plus, Wrench } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { FAQ, JOURNEY, MARKETS, PROJECTS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { EASE, cn } from "@/lib/utils";
import { Counter, Marquee, Reveal, SplitText, SpotlightCard, Stagger } from "@/components/ui/motion";
import { Button } from "@/components/ui/Button";
import { ProductArt } from "@/components/illustrations/ProductArt";

/* ------------------------------------------------------------ Heading */

export function SectionHead({
  eyebrow,
  title,
  accent,
  intro,
  action,
  dark,
  className,
}: {
  eyebrow: string;
  title: string;
  accent?: string[];
  intro?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-7">
        <Reveal>
          <p className={cn("eyebrow flex items-center gap-3", dark && "!text-signal")}>
            <span className="h-px w-8 bg-signal" />
            {eyebrow}
          </p>
        </Reveal>
        <SplitText
          text={title}
          accent={accent}
          className={cn(
            "mt-4 font-display text-[clamp(2.1rem,4.6vw,4rem)] font-semibold leading-[1] tracking-[-0.04em]",
            dark && "text-white",
          )}
        />
      </div>
      {(intro || action) && (
        <Reveal delay={0.15} className="flex flex-col items-start gap-6 lg:col-span-5 lg:pb-1">
          {intro && <div className={cn("text-[16.5px] leading-relaxed", dark ? "text-white/70" : "text-ink-2")}>{intro}</div>}
          {action}
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ Marquee */

export function ProductMarquee() {
  const words = ["Dock levellers", "Dock shelters", "Dock houses", "Sectional doors", "High-speed doors", "Bumpers", "Lifting platforms", "Controls", "Service"];
  return (
    <div className="border-y border-ink bg-ink py-5 text-white" aria-hidden>
      <Marquee duration={45}>
        {words.map((w) => (
          <span key={w} className="flex items-center font-display text-[clamp(1.5rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">
            <span className="px-8">{w}</span>
            <span className="size-3 rotate-45 bg-signal" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/* ------------------------------------------------------- Product grid */

export function ProductGrid({ compact = false }: { compact?: boolean }) {
  return (
    <Stagger className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
      {PRODUCTS.map((p) => (
        <SpotlightCard key={p.slug} className="h-full bg-paper">
          <Link
            href={`/products/${p.slug}/`}
            className="group/card relative flex h-full flex-col p-6 transition-colors duration-500 hover:bg-card lg:p-7"
          >
            <div className="flex items-start justify-between">
              <span className="text-[12px] font-semibold tracking-[0.12em] text-signal-ink">{p.no}</span>
              <span className="grid size-9 place-items-center border border-line transition-all duration-500 group-hover/card:rotate-45 group-hover/card:border-signal group-hover/card:bg-signal group-hover/card:text-white">
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover/card:-rotate-45" aria-hidden />
              </span>
            </div>
            <ProductArt slug={p.slug} className={cn("my-6 text-ink", compact ? "h-20" : "h-28")} />
            <h3 className="mt-auto font-display text-[22px] font-semibold tracking-[-0.025em]">{p.name}</h3>
            <p className="mt-1.5 text-[14.5px] leading-snug text-muted">{p.short}</p>
            <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-x-100" />
          </Link>
        </SpotlightCard>
      ))}
    </Stagger>
  );
}

/* --------------------------------------------------- IKEA proof block */

export function DockPlan({ total = 134 }: { total?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  // distribute docks along the two long sides of a distribution centre
  const perSide = Math.ceil(total / 2);
  const ticks = Array.from({ length: total }, (_, i) => {
    const side = i < perSide ? 0 : 1;
    const k = side === 0 ? i : i - perSide;
    const x = 30 + (k * 540) / (perSide - 1);
    return { x, y: side === 0 ? 62 : 238, side, i };
  });
  return (
    <svg ref={ref} viewBox="0 0 600 300" className="h-auto w-full" role="img" aria-label="Plan of a distribution centre with 134 dock openings along two façades">
      <rect x="20" y="70" width="560" height="160" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="1.5" />
      <rect x="20" y="70" width="560" height="160" fill="url(#ds-grid)" />
      <defs>
        <pattern id="ds-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,.05)" />
        </pattern>
      </defs>
      <text x="300" y="155" textAnchor="middle" fill="rgba(255,255,255,.35)" fontSize="12" letterSpacing="3" fontWeight="600">
        DISTRIBUTION CENTRE
      </text>
      {ticks.map((t) => (
        <motion.rect
          key={t.i}
          x={t.x - 1.5}
          y={t.side === 0 ? t.y - 10 : t.y}
          width="3"
          height="18"
          fill="#c8361a"
          initial={reduce ? false : { scaleY: 0, opacity: 0 }}
          animate={inView ? { scaleY: 1, opacity: 1 } : undefined}
          transition={{ delay: 0.3 + t.i * 0.012, duration: 0.4, ease: EASE }}
          style={{ transformBox: "fill-box", transformOrigin: t.side === 0 ? "50% 100%" : "50% 0%" }}
        />
      ))}
    </svg>
  );
}

export function ProjectSpotlight() {
  const p = PROJECTS[0];
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white lg:py-32">
      <div className="grid-lines-dark pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative">
        <SectionHead
          dark
          eyebrow="UAE project proof"
          title={"134 docks.\nOne regional hub."}
          accent={["134"]}
          intro={
            <p>
              The {p.name} — the region’s distribution hub for IKEA — runs on Loading Systems loading-bay equipment.
            </p>
          }
          action={
            <Button href={`/projects/${p.slug}/`} variant="light" arrow>
              Read the project
            </Button>
          }
        />
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <p className="font-display text-[clamp(6rem,14vw,11rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
              <Counter to={p.headline.value} duration={2.4} />
            </p>
            <p className="mt-3 text-lg text-white/70">{p.headline.label}</p>
            <dl className="mt-8 grid grid-cols-2 gap-px border border-white/10 bg-white/10 text-[14px]">
              {[
                ["Client", p.client],
                ["Location", p.location],
                ["Market", "Retail · Logistics"],
                ["Opened", p.year],
              ].map(([k, v]) => (
                <div key={k} className="bg-ink p-4">
                  <dt className="text-[11.5px] uppercase tracking-[0.14em] text-white/55">{k}</dt>
                  <dd className="mt-1 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="border border-white/10 bg-white/[0.02] p-4 sm:p-8">
              <DockPlan />
            </div>
            <p className="mt-3 text-[12.5px] text-white/55">Source: {p.source} Plan is schematic.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------- Journey (pinned) */

export function Journey() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const track = useRef<HTMLOListElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDist(Math.max(0, el.scrollWidth - el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist]);
  const line = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  return (
    <section ref={ref} className="relative lg:h-[230vh]" aria-labelledby="journey-title">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="container-x pb-10 pt-24 lg:pt-20">
          <SectionHead
            eyebrow="The life of a bay"
            title={"From first drawing\nto the tenth year."}
            intro={<p id="journey-title">Equipment stays in service long after it is installed. We stay with it at every step.</p>}
          />
        </div>
        <div className="container-x relative">
          <div className="relative mb-10 hidden h-px bg-line lg:block">
            <motion.div style={{ scaleX: line }} className="absolute inset-0 origin-left bg-signal" />
          </div>
          <motion.ol ref={track} style={{ x }} className="hidden gap-6 lg:flex">
            {JOURNEY.map((s) => (
              <li key={s.no} className="shrink-0">
                <JourneyCard step={s} />
              </li>
            ))}
          </motion.ol>
          <ol className="grid gap-4 pb-24 lg:hidden">
            {JOURNEY.map((s) => (
              <Reveal as="li" key={s.no}>
                <JourneyCard step={s} />
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function JourneyCard({ step }: { step: (typeof JOURNEY)[number] }) {
  return (
    <div className="group relative flex min-h-[340px] shrink-0 flex-col justify-between border border-line bg-card p-8 transition-colors duration-500 hover:bg-ink hover:text-white lg:w-[440px]">
      <div className="flex items-start justify-between">
        <span className="font-display text-[88px] font-semibold leading-none tracking-[-0.06em] text-ink/10 transition-colors duration-500 group-hover:text-signal">
          {step.no}
        </span>
        <span className="border border-current px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] opacity-60">{step.tag}</span>
      </div>
      <div>
        <h3 className="font-display text-[34px] font-semibold tracking-[-0.03em]">{step.title}</h3>
        <p className="mt-3 max-w-sm text-[15.5px] leading-relaxed opacity-75">{step.text}</p>
        <Link href={step.href} className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-signal-ink group-hover:text-signal">
          {step.tag} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Markets */

export function MarketsList() {
  const [active, setActive] = useState(0);
  const m = MARKETS[active];
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul className="lg:col-span-7" onMouseLeave={() => undefined}>
        {MARKETS.map((mk, i) => (
          <li key={mk.slug} className="border-b border-line first:border-t">
            <Link
              href={`/markets/${mk.slug}/`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative flex items-center justify-between gap-6 overflow-hidden py-6"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
              <span className="relative flex items-baseline gap-5 transition-all duration-500 group-hover:translate-x-5 group-hover:text-white">
                <span className="text-[12px] font-semibold text-signal-ink group-hover:text-signal">0{i + 1}</span>
                <span className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold tracking-[-0.035em]">{mk.name}</span>
              </span>
              <span className="relative hidden pr-5 text-[14.5px] text-muted transition-colors duration-500 group-hover:text-white/70 md:block">
                {mk.line}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 border border-line bg-card p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={m.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <p className="eyebrow">{m.name}</p>
              <p className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em]">{m.line}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{m.challenge}</p>
              <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Typical equipment</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {m.products.slice(0, 4).map((slug) => {
                  const p = PRODUCTS.find((x) => x.slug === slug)!;
                  return (
                    <div key={slug} className="group/card border border-line p-3">
                      <ProductArt slug={slug} className="h-12 w-auto text-ink/80" />
                      <p className="mt-2 text-[13px] font-semibold">{p.name}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- Service band */

export function ServiceBand() {
  const steps = [
    { icon: Phone, t: "Call or send a request", d: "Use the service form or call the Dubai office during opening hours." },
    { icon: ClipboardList, t: "Tell us the equipment", d: "Site, emirate, equipment type and the serial number from the type plate." },
    { icon: Camera, t: "Add a photo of the fault", d: "A photo lets the engineer arrive with the right parts." },
  ];
  return (
    <section className="relative overflow-hidden bg-signal py-20 text-white lg:py-28">
      <div className="hazard absolute inset-x-0 top-0 h-2 opacity-90" aria-hidden />
      <div className="container-x relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/85">
              <Wrench className="size-4" aria-hidden /> Service
            </p>
          </Reveal>
          <SplitText
            text={"Breakdown at the bay?\nHere’s the fastest route."}
            className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          />
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/service/#request" variant="ink" size="lg" arrow>
                Request service
              </Button>
              <Button href={SITE.phone.href} variant="ghost" size="lg" icon={<Phone className="size-4" />}>
                {SITE.phone.display}
              </Button>
            </div>
            <p className="mt-6 max-w-md text-[13.5px] leading-relaxed text-white/85">
              Office hours: Mon–Fri 09:00–17:00, Sat 09:00–13:00. Outside these hours, send a service request marked
              urgent and it will be picked up as soon as the team is available.
            </p>
          </Reveal>
        </div>
        <ol className="grid gap-px bg-white/20 lg:col-span-7">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.1} className="flex gap-6 bg-signal p-6 transition-colors hover:bg-signal-ink">
              <span className="font-display text-[44px] font-semibold leading-none tracking-[-0.05em] text-white/40">0{i + 1}</span>
              <div>
                <p className="flex items-center gap-2 text-[18px] font-semibold">
                  <s.icon className="size-5" aria-hidden /> {s.t}
                </p>
                <p className="mt-1.5 text-[15px] text-white/85">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- FAQ */

export function Faq({ items = FAQ }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t border-ink">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-[19px] font-semibold tracking-[-0.015em] transition-colors group-hover:text-signal-ink sm:text-[21px]">
                  {f.q}
                </span>
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center border transition-all duration-500",
                    isOpen ? "rotate-180 border-signal bg-signal text-white" : "border-line group-hover:border-ink",
                  )}
                >
                  {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-7 text-[16px] leading-relaxed text-ink-2">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------- Page hero */

export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  children,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  accent?: string[];
  intro?: ReactNode;
  children?: ReactNode;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-line pb-16 pt-[132px] lg:pb-20 lg:pt-[176px]">
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
      <div className="container-x relative">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="eyebrow mt-6 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-signal" /> {eyebrow}
        </motion.p>
        <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
          <SplitText
            as="h1"
            immediate
            delay={0.1}
            text={title}
            accent={accent}
            className="font-display text-[clamp(2.5rem,6.4vw,5.6rem)] font-semibold leading-[0.96] tracking-[-0.045em] lg:col-span-8"
          />
          {intro && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
              className="text-[17px] leading-relaxed text-ink-2 lg:col-span-4 lg:pb-2"
            >
              {intro}
            </motion.div>
          )}
        </div>
        {children && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} className="mt-10">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${SITE.url}${c.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <span className="h-px w-3 bg-line" aria-hidden />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="transition-colors hover:text-ink">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-ink">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------------------------------------------------------- Review date */

export function ReviewedNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-[12.5px] text-muted", className)}>
      Content reviewed {SITE.reviewed}. Specifications are confirmed against the current group datasheet at quotation.
    </p>
  );
}
