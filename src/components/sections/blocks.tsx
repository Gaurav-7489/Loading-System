import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Clock, Mail, MapPin, Phone, Wrench } from "lucide-react";
import { PRODUCTS, type Product } from "@/lib/products";
import { FAQ, INDUSTRIES, INSIGHTS, formatDate, getIndustry, type Industry, type Insight, type Story } from "@/lib/content";
import { QUOTE_HREF, SERVICE_HREF, SITE, abs } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal, Stagger } from "@/components/ui/motion";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";

/* ------------------------------------------------------------ Heading */

export function SectionHead({
  eyebrow,
  title,
  intro,
  action,
  dark,
  className,
  id,
  as: H = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  className?: string;
  id?: string;
  as?: "h1" | "h2";
  /** @deprecated accent colouring removed for consistency */
  accent?: string[];
}) {
  return (
    <div className={cn("grid gap-5 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-7">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <H id={id} className={cn("mt-2.5 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.08]", dark && "text-white")}>
          {title.split("\n").map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </H>
      </div>
      {(intro || action) && (
        <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
          {intro && <div className={cn("max-w-xl text-[16.5px] leading-relaxed", dark ? "text-white/75" : "text-ink-2")}>{intro}</div>}
          {action}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------- Page hero */

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  crumbs,
  aside,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  aside?: ReactNode;
  /** @deprecated */
  accent?: string[];
}) {
  return (
    <section className="border-b border-line bg-paper-2">
      <div className="container-x py-10 lg:py-14">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className={cn("mt-6 grid gap-8", aside ? "lg:grid-cols-12 lg:items-center" : "lg:grid-cols-12 lg:items-end")}>
          <div className={aside ? "lg:col-span-7" : "lg:col-span-8"}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="mt-2.5 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.04]">
              {title.split("\n").map((l, i) => (
                <span key={i} className="block">
                  {l}
                </span>
              ))}
            </h1>
            {intro && <div className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-2">{intro}</div>}
            {children && <div className="mt-7">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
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
      ...(c.href ? { item: abs(c.href) } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-muted">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="underline-offset-2 hover:text-ink hover:underline">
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

/* --------------------------------------------------- Product cards */

export function ProductCard({ p, headingLevel = "h3" }: { p: Product; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[3px] border border-line bg-white transition-shadow duration-200 hover:shadow-[0_14px_30px_-18px_rgba(29,29,27,0.45)] focus-within:shadow-[0_14px_30px_-18px_rgba(29,29,27,0.45)]">
      <Media img={p.image} ratio="4 / 3" alt="" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col p-5">
        <H className="font-display text-[19px] font-semibold leading-tight">
          <Link href={`/products/${p.slug}/`} className="after:absolute after:inset-0 group-hover:text-signal-ink">
            {p.name}
          </Link>
        </H>
        <p className="mt-1.5 text-[14.5px] leading-snug text-muted">{p.short}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-semibold text-signal-ink" aria-hidden>
          View range <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}

export function ProductGrid({ items = PRODUCTS, headingLevel }: { items?: Product[]; headingLevel?: "h2" | "h3" }) {
  return (
    <Stagger as="ul" itemAs="li" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.04}>
      {items.map((p) => (
        <ProductCard key={p.slug} p={p} headingLevel={headingLevel} />
      ))}
    </Stagger>
  );
}

/* -------------------------------------------------- Industry cards */

export function IndustryCard({ m }: { m: Industry }) {
  return (
    <article className="group relative flex h-full flex-col rounded-[3px] border border-line bg-white p-5 transition-colors hover:border-ink/40">
      <h3 className="font-display text-[18px] font-semibold">
        <Link href={`/markets-solutions/${m.slug}/`} className="after:absolute after:inset-0 group-hover:text-signal-ink">
          {m.name}
        </Link>
      </h3>
      <p className="mt-1.5 text-[14.5px] leading-snug text-muted">{m.line}</p>
      <p className="mt-4 text-[13px] text-ink-2">
        <span className="font-semibold">Typical equipment: </span>
        {m.products
          .slice(0, 3)
          .map((s) => PRODUCTS.find((p) => p.slug === s)?.name)
          .join(", ")}
      </p>
    </article>
  );
}

export function IndustryGrid({ items = INDUSTRIES }: { items?: Industry[] }) {
  return (
    <Stagger as="ul" itemAs="li" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.03}>
      {items.map((m) => (
        <IndustryCard key={m.slug} m={m} />
      ))}
    </Stagger>
  );
}

/* ---------------------------------------------------- Story cards */

export function ScopeBadge({ scope }: { scope: Story["scope"] }) {
  return scope === "uae" ? (
    <span className="inline-flex items-center rounded-[2px] bg-signal px-2 py-0.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white">UAE project</span>
  ) : (
    <span className="inline-flex items-center rounded-[2px] border border-line-strong px-2 py-0.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-ink-2">
      International reference
    </span>
  );
}

export function StoryCard({ s, headingLevel = "h3" }: { s: Story; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const industry = getIndustry(s.industry);
  return (
    <article className="group relative flex h-full flex-col rounded-[3px] border border-line bg-white p-6 transition-colors hover:border-ink/40">
      <div className="flex flex-wrap items-center gap-2">
        <ScopeBadge scope={s.scope} />
        {industry && <span className="text-[13px] font-medium text-muted">{industry.name}</span>}
      </div>
      <H className="mt-4 font-display text-[22px] font-semibold leading-tight">
        <Link href={`/markets-solutions/${s.industry}/${s.slug}/`} className="after:absolute after:inset-0 group-hover:text-signal-ink">
          {s.customer}
        </Link>
      </H>
      <p className="mt-1 text-[14px] text-muted">{s.location}</p>
      <p className="mt-3 text-[15px] leading-snug text-ink-2">{s.headline}</p>
      <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-2 border-t border-line pt-4 text-[13px]">
        {s.facts.slice(0, 2).map(([k, v]) => (
          <div key={k}>
            <dt className="text-muted">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

/* --------------------------------------------------------- Service band */

export function ServiceBand() {
  return (
    <section className="on-dark bg-ink py-16 text-white lg:py-20" aria-labelledby="service-band">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-2">
            <Wrench className="size-4" aria-hidden /> Service & maintenance
          </p>
          <h2 id="service-band" className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.6rem)] font-semibold leading-[1.1]">
            Keep every bay working — repairs, maintenance and upgrades.
          </h2>
          <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-white/75">
            Factory-trained technicians maintain, repair and modernise loading bay equipment. Send a service request with the site and
            equipment details, or call the Dubai office.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={SERVICE_HREF} variant="light" size="lg" icon={<Wrench className="size-4" />}>
              Request service
            </Button>
            <Button href={SITE.phone.href} variant="ghost" size="lg" icon={<Phone className="size-4" />}>
              {SITE.phone.display}
            </Button>
          </div>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-[3px] bg-white/15 sm:grid-cols-3 lg:col-span-6">
          {[
            { t: "Maintenance & repairs", d: "Planned maintenance and repairs to reduce downtime.", href: "/services-systems/#maintenance" },
            { t: "Modernisation & upgrades", d: "Longer lifespan, energy savings and added safety.", href: "/services-systems/#upgrades" },
            { t: "Loading Systems app", d: "Service and maintenance support from your phone.", href: "/services-systems/#app" },
          ].map((s) => (
            <li key={s.t} className="bg-ink">
              <Link href={s.href} className="group flex h-full flex-col p-6 hover:bg-ink-2">
                <span className="text-[16px] font-semibold group-hover:underline">{s.t}</span>
                <span className="mt-2 text-[14px] leading-snug text-white/70">{s.d}</span>
                <ArrowRight className="mt-auto size-4 pt-0 text-white/70" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Insights */

export function InsightCard({ i }: { i: Insight }) {
  return (
    <article className="group relative flex h-full gap-4 rounded-[3px] border border-line bg-white p-4">
      {i.image && <Media img={i.image} ratio="3 / 4" alt="" sizes="96px" className="w-20 shrink-0 rounded-[2px] sm:w-24" />}
      <div className="flex flex-col">
        <p className="text-[13px] text-muted">
          {i.kind} · <time dateTime={i.date}>{formatDate(i.date)}</time>
        </p>
        <h3 className="mt-1.5 text-[16px] font-semibold leading-snug">
          <a href={i.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 group-hover:text-signal-ink group-hover:underline">
            {i.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </h3>
        <p className="mt-1.5 text-[14px] leading-snug text-muted">{i.excerpt}</p>
      </div>
    </article>
  );
}

export function InsightList({ items = INSIGHTS }: { items?: Insight[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((i) => (
        <li key={i.href}>
          <InsightCard i={i} />
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------------------------------------- FAQ */

/** Native disclosure: works without JavaScript and with keyboard by default. */
export function Faq({ items = FAQ }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="text-[17px] font-semibold leading-snug group-hover:text-signal-ink">{f.q}</h3>
            <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="max-w-3xl pb-6 text-[16px] leading-relaxed text-ink-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* --------------------------------------------------------- Contact strip */

export function ContactStrip() {
  return (
    <section className="border-t border-line bg-paper-2 py-14 lg:py-16" aria-labelledby="contact-strip">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow">UAE office</p>
          <h2 id="contact-strip" className="mt-2.5 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight">
            Talk to the team in Dubai South
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={QUOTE_HREF} arrow>
              Request a quote
            </Button>
            <Button href="/contact-us/" variant="outline">
              All contact options
            </Button>
          </div>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2 lg:col-span-7">
          <ContactTile icon={Phone} label="Phone" value={SITE.phone.display} href={SITE.phone.href} />
          <ContactTile icon={Mail} label="Email" value={SITE.email.sales} href={`mailto:${SITE.email.sales}`} />
          <ContactTile icon={MapPin} label="Office" value={`${SITE.address.lines[0]}, ${SITE.address.lines[1]}`} href={SITE.address.mapUrl} external />
          <ContactTile icon={Clock} label="Hours (GST)" value={SITE.hoursShort} />
        </ul>
      </div>
    </section>
  );
}

function ContactTile({ icon: Icon, label, value, href, external }: { icon: typeof Phone; label: string; value: string; href?: string; external?: boolean }) {
  const inner = (
    <>
      <Icon className="mt-0.5 size-5 shrink-0 text-signal-ink" aria-hidden />
      <span>
        <span className="block text-[13px] font-medium text-muted">{label}</span>
        <span className="block text-[15.5px] font-semibold">{value}</span>
      </span>
      {external && <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted" aria-hidden />}
    </>
  );
  return (
    <li className="bg-white">
      {href ? (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex h-full gap-3 p-5 hover:bg-paper-2">
          {inner}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      ) : (
        <div className="flex h-full gap-3 p-5">{inner}</div>
      )}
    </li>
  );
}

/* ---------------------------------------------------------- Review date */

export function ReviewedNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-[13px] text-muted", className)}>
      Content reviewed {SITE.reviewed}. Specifications and availability are confirmed with your quotation.
    </p>
  );
}

export { Reveal };
