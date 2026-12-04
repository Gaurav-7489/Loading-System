"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { ADVICE_HREF, QUOTE_HREF, SERVICE_HREF, SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { INDUSTRIES } from "@/lib/content";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { openCookieSettings } from "./CookieConsent";

export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-14 text-white md:pb-0">
      {/* Next step */}
      <div className="border-b border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-8 py-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="max-w-2xl font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight">
              Planning a new loading bay, or need one serviced?
            </h2>
            <p className="mt-2 text-[15.5px] text-white/70">The Dubai South team handles quotations, service and technical advice for the UAE.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={QUOTE_HREF} size="lg" arrow>
              Request a quote
            </Button>
            <Button href={SERVICE_HREF} variant="ghost" size="lg">
              Request service
            </Button>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo variant="light" />
          <ul className="mt-6 space-y-3.5 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-white/60" aria-hidden />
              <address className="not-italic text-white/85">
                {SITE.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="block text-white/60">{SITE.address.poBox}</span>
              </address>
            </li>
            <li>
              <a href={SITE.phone.href} className="flex gap-3 font-semibold text-white hover:underline">
                <Phone className="mt-1 size-4 shrink-0 text-white/60" aria-hidden />
                {SITE.phone.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email.sales}`} className="flex gap-3 text-white/85 hover:text-white hover:underline">
                <Mail className="mt-1 size-4 shrink-0 text-white/60" aria-hidden />
                {SITE.email.sales}
              </a>
            </li>
            <li className="pl-7 text-[13.5px] text-white/65">{SITE.hoursShort} (GST)</li>
          </ul>
        </div>

        <FooterCol title="Products" className="lg:col-span-2" links={PRODUCTS.map((p) => ({ label: p.name, href: `/products/${p.slug}/` }))} />
        <FooterCol
          title="Industries"
          className="lg:col-span-2"
          links={[...INDUSTRIES.slice(0, 6).map((m) => ({ label: m.name, href: `/markets-solutions/${m.slug}/` })), { label: "All industries & stories", href: "/markets-solutions/" }]}
        />
        <div className="space-y-10 lg:col-span-2">
          <FooterCol
            title="Service"
            links={[
              { label: "Service & maintenance", href: "/services-systems/" },
              { label: "Modernisation & upgrades", href: "/services-systems/#upgrades" },
              { label: "Loading Systems app", href: "/services-systems/#app" },
              { label: "Request service", href: SERVICE_HREF },
            ]}
          />
        </div>
        <div className="space-y-10 lg:col-span-2">
          <FooterCol
            title="Architects & resources"
            links={[
              { label: "BIM library", href: "/bim/" },
              { label: "Technical advice", href: ADVICE_HREF },
              { label: "Downloads", href: "/resources/" },
              { label: "Insights", href: "/resources/#insights" },
              { label: "About us", href: "/about/" },
              { label: "Contact", href: "/contact-us/" },
            ]}
          />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-[13.5px] text-white/70 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Part of {SITE.group.name}, {SITE.group.hq}.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <a href={SITE.group.portalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white hover:underline">
                <UserRound className="size-3.5" aria-hidden /> Customer portal<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={SITE.group.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white hover:underline">
                Other regions <ArrowUpRight className="size-3.5" aria-hidden />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li><Link href="/privacy/" className="hover:text-white hover:underline">Privacy</Link></li>
            <li><Link href="/terms/" className="hover:text-white hover:underline">Terms</Link></li>
            <li><Link href="/cookies/" className="hover:text-white hover:underline">Cookies</Link></li>
            <li>
              <button type="button" onClick={openCookieSettings} className="hover:text-white hover:underline">
                Cookie settings
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/60">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[14.5px] text-white/85 transition-colors hover:text-white hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
