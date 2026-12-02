"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LinkedInIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { NAV, SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { openCookieSettings } from "./CookieConsent";
import { useLenis } from "./Providers";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["35%", "0%"]);
  const lenis = useLenis();

  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink text-white">
      <div className="grid-lines-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      {/* CTA band */}
      <div className="container-x relative border-b border-white/10 py-16 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow !text-signal">Always a next step</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Planning a new bay, or need one fixed?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact/#enquiry" variant="signal" size="lg" arrow>
              Request a quote
            </Button>
            <Button href="/service/#request" variant="ghost" size="lg">
              Request service
            </Button>
          </div>
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo dark />
          <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-white/60">
            The Middle East office of {SITE.group.name}, a family-owned group making and servicing loading-bay equipment since{" "}
            {SITE.group.founded}.
          </p>
          <ul className="mt-6 space-y-3 text-[14.5px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
              <address className="not-italic text-white/80">{SITE.address.lines.join(", ")}</address>
            </li>
            <li>
              <a href={SITE.phone.href} className="flex gap-3 text-white/80 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                {SITE.phone.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email.sales}`} className="flex gap-3 text-white/80 hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                {SITE.email.sales}
              </a>
            </li>
          </ul>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-[13px] text-white/55">
            {SITE.hours.map((h) => (
              <div key={h.days} className="contents">
                <dt>{h.days}</dt>
                <dd className="tabular-nums text-white/80">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <FooterCol title="Explore" className="lg:col-span-2" links={NAV.map((n) => ({ label: n.label, href: n.href }))} />
        <FooterCol
          title="Products"
          className="lg:col-span-3"
          links={PRODUCTS.map((p) => ({ label: p.name, href: `/products/${p.slug}/` }))}
        />
        <div className="lg:col-span-3">
          <FooterCol
            title="Service"
            links={[
              { label: "Request service", href: "/service/#request" },
              { label: "Service plans", href: "/service/#plans" },
              { label: "Spare parts", href: "/service/#parts" },
              { label: "Service app", href: "/service/#app" },
            ]}
          />
          <div className="mt-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/55">Group</p>
            <a
              href={SITE.group.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 inline-flex items-center gap-1.5 text-[14.5px] text-white/80 hover:text-white"
            >
              {SITE.group.name} worldwide
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <div className="mt-4 flex gap-2">
              <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center border border-white/15 transition hover:border-signal hover:bg-signal">
                <LinkedInIcon className="size-4" />
              </a>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="grid size-10 place-items-center border border-white/15 transition hover:border-signal hover:bg-signal">
                <YouTubeIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="relative overflow-hidden" aria-hidden>
        <motion.p
          style={{ y }}
          className="select-none whitespace-nowrap pb-[2vw] text-center font-display text-[12.6vw] font-bold leading-none tracking-[-0.06em] text-white/[0.06]"
        >
          Loading Systems
        </motion.p>
      </div>

      <div className="container-x relative flex flex-col gap-4 border-t border-white/10 py-6 text-[12.5px] text-white/50 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name}. Part of the {SITE.group.name} group, {SITE.group.hq}.
        </p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <li><Link href="/privacy/" className="hover:text-white">Privacy</Link></li>
          <li><Link href="/terms/" className="hover:text-white">Terms</Link></li>
          <li><Link href="/cookies/" className="hover:text-white">Cookies</Link></li>
          <li>
            <button type="button" onClick={openCookieSettings} className="hover:text-white">
              Cookie settings
            </button>
          </li>
          <li><Link href="/about/#legal" className="hover:text-white">Legal details</Link></li>
          <li>
            <button
              type="button"
              onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
              className="group flex items-center gap-1.5 text-white/80 hover:text-white"
            >
              Back to top <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/55">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group inline-flex items-center gap-2 text-[14.5px] text-white/75 transition-colors hover:text-white">
              <span className="h-px w-0 bg-signal transition-all duration-300 group-hover:w-3" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
