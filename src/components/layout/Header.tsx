"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type RefObject } from "react";
import { ArrowRight, ChevronDown, Clock, FileText, Globe, Menu, Phone, Search, UserRound, Wrench, X } from "lucide-react";
import { NAV, QUOTE_HREF, REGIONS, SERVICE_HREF, SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { openSearch } from "./SearchPalette";

/** Close a popup on Escape or outside click; Escape returns focus to the trigger. */
function useDismiss(open: boolean, close: () => void, refs: RefObject<HTMLElement | null>[], trigger?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        trigger?.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!refs.some((r) => r.current?.contains(e.target as Node))) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close, refs, trigger]);
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const megaBtn = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobile]);

  useDismiss(mega, () => setMega(false), [megaRef, megaBtn], megaBtn);

  const isActive = (href: string) => pathname.startsWith(href);

  // Hover intent for mouse users only; click/tap/keyboard always work.
  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMega(true), 120);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMega(false), 200);
  };

  return (
    <>
      <UtilityBar />
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-white transition-shadow duration-200 [--header-h:72px]",
          scrolled || mega || mobile ? "border-line shadow-[0_6px_20px_-12px_rgba(29,29,27,0.25)]" : "border-line",
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {NAV.map((item) =>
                item.key === "products" ? (
                  <li key={item.key} className="relative flex items-center" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={navLink(isActive(item.href))}
                    >
                      {item.label}
                    </Link>
                    <button
                      ref={megaBtn}
                      type="button"
                      aria-expanded={mega}
                      aria-controls="mega-products"
                      onClick={() => setMega((v) => !v)}
                      className="grid h-10 w-8 place-items-center rounded-[3px] text-ink/70 hover:bg-paper-2 hover:text-ink"
                    >
                      <ChevronDown className={cn("size-4 transition-transform", mega && "rotate-180")} aria-hidden />
                      <span className="sr-only">{mega ? "Hide" : "Show"} product categories</span>
                    </button>
                  </li>
                ) : (
                  <li key={item.key}>
                    <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={navLink(isActive(item.href))}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={openSearch}
              className="grid size-11 place-items-center rounded-[3px] text-ink/75 transition hover:bg-paper-2 hover:text-ink"
            >
              <Search className="size-[19px]" aria-hidden />
              <span className="sr-only">Search the site</span>
            </button>
            <a
              href={SITE.phone.href}
              className="grid size-11 place-items-center rounded-[3px] text-ink/75 hover:bg-paper-2 hover:text-ink lg:hidden"
            >
              <Phone className="size-[19px]" aria-hidden />
              <span className="sr-only">Call {SITE.phone.display}</span>
            </a>
            <Button href={QUOTE_HREF} size="sm" className="hidden sm:inline-flex">
              Request a quote
            </Button>
            <button
              type="button"
              onClick={() => setMobile((v) => !v)}
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-[3px] bg-ink text-white xl:hidden"
            >
              {mobile ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
              <span className="sr-only">{mobile ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>

        {/* Products mega menu (desktop) */}
        <div
          id="mega-products"
          ref={megaRef}
          hidden={!mega}
          onPointerEnter={hoverOpen}
          onPointerLeave={hoverClose}
          className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_18px_30px_-20px_rgba(29,29,27,0.35)] xl:block"
        >
          <div className="container-x grid grid-cols-[1fr_3.4fr] gap-10 py-7">
            <div className="flex flex-col justify-between gap-6 border-r border-line pr-8">
              <div>
                <p className="eyebrow">Products</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                  Eight ranges for the complete loading bay, from doors and levellers to controls and accessories.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3">
                <Link href="/products/" className="link inline-flex items-center gap-1.5 no-underline" onClick={() => setMega(false)}>
                  View the full catalogue <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Button href={QUOTE_HREF} size="sm" variant="outline">
                  Request a quote
                </Button>
              </div>
            </div>
            <ul className="grid grid-cols-4 gap-3">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}/`}
                    onClick={() => setMega(false)}
                    className="group flex h-full items-center gap-3 rounded-[3px] border border-transparent p-2 transition hover:border-line hover:bg-paper-2"
                  >
                    <Media img={p.image} ratio="1 / 1" alt="" sizes="64px" className="w-16 shrink-0 rounded-[2px]" />
                    <span>
                      <span className="block text-[14.5px] font-semibold group-hover:text-signal-ink">{p.name}</span>
                      <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-snug text-muted">{p.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <MobileMenu open={mobile} onClose={() => setMobile(false)} pathname={pathname} />
      </header>
      <MobileActionBar />
    </>
  );
}

const navLink = (active: boolean) =>
  cn(
    "relative flex h-10 items-center rounded-[3px] px-3 text-[14.5px] font-medium transition-colors hover:bg-paper-2 hover:text-ink",
    active ? "text-ink after:absolute after:inset-x-3 after:-bottom-[15px] after:h-[3px] after:bg-signal" : "text-ink/75",
  );

function UtilityBar() {
  return (
    <div className="on-dark hidden bg-ink text-[13px] text-white/80 lg:block">
      <div className="container-x flex h-10 items-center justify-between gap-6">
        <p className="flex items-center gap-5">
          <span>Loading Systems Middle East · Dubai South</span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden /> {SITE.hoursShort}
          </span>
        </p>
        <ul className="flex items-center gap-1">
          <li>
            <a href={SITE.phone.href} className="flex h-10 items-center gap-1.5 px-2.5 font-semibold text-white hover:underline">
              <Phone className="size-3.5" aria-hidden /> {SITE.phone.display}
            </a>
          </li>
          <li>
            <a href={SITE.group.portalUrl} target="_blank" rel="noopener noreferrer" className="flex h-10 items-center gap-1.5 px-2.5 hover:text-white hover:underline">
              <UserRound className="size-3.5" aria-hidden /> Customer portal<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <RegionSelector />
          </li>
        </ul>
      </div>
    </div>
  );
}

export function RegionSelector({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useDismiss(open, () => setOpen(false), [btn, panel], btn);
  return (
    <div className="relative">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="region-list"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-10 items-center gap-1.5 px-2.5",
          tone === "dark" ? "text-white/85 hover:text-white" : "text-ink hover:bg-paper-2",
        )}
      >
        <Globe className="size-3.5" aria-hidden />
        <span>
          <span className="sr-only">Region: </span>United Arab Emirates
        </span>
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      <div
        ref={panel}
        id="region-list"
        hidden={!open}
        className={cn(
          "absolute z-[60] mt-1 max-h-[60vh] w-64 overflow-auto rounded-[3px] border border-line bg-white py-2 text-ink shadow-xl",
          tone === "dark" ? "right-0" : "left-0 bottom-full mb-1",
        )}
      >
        <p className="px-4 pb-2 pt-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Choose your region</p>
        <ul>
          {REGIONS.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                hrefLang={r.lang}
                aria-current={"current" in r && r.current ? "true" : undefined}
                className="flex items-center justify-between px-4 py-2 text-[14px] hover:bg-paper-2 aria-[current=true]:font-semibold"
              >
                {r.label}
                {"current" in r && r.current && <span className="text-[12px] text-go">Current</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const [productsOpen, setProductsOpen] = useState(true);
  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-line bg-white xl:hidden"
    >
      <nav aria-label="Mobile" className="container-x pb-28 pt-4">
        <ul className="divide-y divide-line border-b border-line">
          {NAV.map((item) =>
            item.key === "products" ? (
              <li key={item.key}>
                <div className="flex items-center justify-between">
                  <Link href={item.href} onClick={onClose} className="flex-1 py-4 text-[18px] font-semibold" aria-current={pathname === item.href ? "page" : undefined}>
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={productsOpen}
                    aria-controls="mobile-products"
                    onClick={() => setProductsOpen((v) => !v)}
                    className="grid size-11 place-items-center rounded-[3px] hover:bg-paper-2"
                  >
                    <ChevronDown className={cn("size-5 transition-transform", productsOpen && "rotate-180")} aria-hidden />
                    <span className="sr-only">{productsOpen ? "Hide" : "Show"} product categories</span>
                  </button>
                </div>
                <ul id="mobile-products" hidden={!productsOpen} className="grid gap-1 pb-4 sm:grid-cols-2">
                  {PRODUCTS.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}/`} onClick={onClose} className="flex items-center gap-3 rounded-[3px] p-2 hover:bg-paper-2">
                        <Media img={p.image} ratio="1 / 1" alt="" sizes="48px" className="w-12 shrink-0" />
                        <span className="text-[15px] font-medium">{p.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.key}>
                <Link href={item.href} onClick={onClose} className="block py-4 text-[18px] font-semibold" aria-current={pathname.startsWith(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Button href={QUOTE_HREF} className="w-full" arrow>
            Request a quote
          </Button>
          <Button href={SERVICE_HREF} variant="outline" className="w-full" icon={<Wrench className="size-4" />}>
            Request service
          </Button>
          <a href={SITE.phone.href} className="flex items-center gap-3 rounded-[3px] border border-line p-4">
            <Phone className="size-5 text-signal-ink" aria-hidden />
            <span>
              <span className="block text-[13px] text-muted">Call the Dubai office</span>
              <span className="font-semibold">{SITE.phone.display}</span>
            </span>
          </a>
          <a href={SITE.group.portalUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-[3px] border border-line p-4">
            <UserRound className="size-5 text-signal-ink" aria-hidden />
            <span>
              <span className="block text-[13px] text-muted">Existing customers</span>
              <span className="font-semibold">Customer portal</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-[14px]">
          <RegionSelector tone="light" />
          <span className="text-muted">{SITE.hoursShort}</span>
        </div>
      </nav>
    </div>
  );
}

/** Mobile: Call · Service · Quote always one tap away. */
function MobileActionBar() {
  const items = [
    { href: SITE.phone.href, label: "Call", icon: Phone },
    { href: SERVICE_HREF, label: "Service", icon: Wrench },
    { href: QUOTE_HREF, label: "Quote", icon: FileText, primary: true },
  ];
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-px border-t border-line bg-line pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {items.map(({ href, label, icon: Icon, primary }) => {
        const cls = cn(
          "flex h-14 items-center justify-center gap-2 text-[14px] font-semibold",
          primary ? "bg-signal text-white" : "bg-white text-ink",
        );
        return href.startsWith("tel:") ? (
          <a key={label} href={href} className={cls}>
            <Icon className="size-4" aria-hidden /> {label}
          </a>
        ) : (
          <Link key={label} href={href} className={cls}>
            <Icon className="size-4" aria-hidden /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
