"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight, Clock, MessageCircle, Phone, Search, Wrench, FileText, X } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { EASE, EASE_IN_OUT, cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { RollText } from "@/components/ui/motion";
import { ProductArt } from "@/components/illustrations/ProductArt";
import { openSearch } from "./SearchPalette";
import { useLenis } from "./Providers";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 240 && y > prev && !mega && !mobile);
  });

  useEffect(() => {
    setMobile(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    if (mobile) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile, lenis]);

  const active = (href: string) => pathname?.startsWith(href);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
        onMouseLeave={() => setMega(false)}
      >
        {/* Utility bar */}
        <div
          className={cn(
            "hidden overflow-hidden bg-ink text-white/75 transition-[height] duration-500 lg:block",
            scrolled ? "h-0" : "h-9",
          )}
        >
          <div className="container-x flex h-9 items-center justify-between text-[12.5px]">
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-go opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-go" />
                </span>
                Dubai South office
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden /> Mon–Fri 09:00–17:00 · Sat 09:00–13:00
              </span>
            </div>
            <div className="flex items-center gap-5">
              <a href={SITE.phone.href} className="flex items-center gap-1.5 hover:text-white">
                <Phone className="size-3.5" aria-hidden /> {SITE.phone.display}
              </a>
              {SITE.whatsapp && (
                <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white">
                  <MessageCircle className="size-3.5" aria-hidden /> WhatsApp
                </a>
              )}
              <LanguageSwitch />
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={cn(
            "border-b transition-colors duration-500",
            mobile ? "border-transparent bg-transparent" : scrolled || mega ? "border-line bg-paper/85 backdrop-blur-xl" : "border-transparent bg-paper/0",
          )}
        >
          <div className="container-x flex h-[72px] items-center justify-between gap-6">
            <Logo dark={mobile} />

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center" onMouseLeave={() => setHovered(null)}>
                {NAV.map((item) => (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      onMouseEnter={() => {
                        setHovered(item.href);
                        setMega(item.label === "Products");
                      }}
                      onFocus={() => setMega(false)}
                      aria-current={active(item.href) ? "page" : undefined}
                      className={cn(
                        "relative z-10 flex h-10 items-center px-3.5 text-[14px] font-medium transition-colors",
                        active(item.href) ? "text-ink" : "text-ink/70 hover:text-ink",
                      )}
                    >
                      <RollText text={item.label} />
                      {active(item.href) && (
                        <motion.span layoutId="nav-active" className="absolute inset-x-3.5 bottom-1 h-[2px] bg-signal" />
                      )}
                    </Link>
                    {hovered === item.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 bg-ink/[0.06]"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search the site"
                className="hidden size-10 place-items-center text-ink/70 transition hover:bg-ink/[0.06] hover:text-ink sm:grid"
              >
                <Search className="size-[18px]" />
              </button>
              <div className="hidden md:block">
                <Button href="/service/#request" variant="outline" size="sm" icon={<Wrench className="size-4" />} magnetic={false}>
                  Service
                </Button>
              </div>
              <div className="hidden sm:block">
                <Button href="/contact/#enquiry" variant="signal" size="sm" arrow>
                  Get a quote
                </Button>
              </div>
              <a
                href={SITE.phone.href}
                aria-label={`Call ${SITE.phone.display}`}
                className="grid size-10 place-items-center bg-ink/[0.06] text-ink sm:hidden"
              >
                <Phone className="size-[18px]" />
              </a>
              <button
                type="button"
                onClick={() => setMobile((v) => !v)}
                aria-expanded={mobile}
                aria-controls="mobile-menu"
                aria-label={mobile ? "Close menu" : "Open menu"}
                className={cn("relative grid size-10 place-items-center xl:hidden", mobile ? "bg-white text-ink" : "bg-ink text-white")}
              >
                <span className="relative block h-3 w-[18px]">
                  <motion.span
                    className="absolute left-0 top-0 h-[2px] w-full bg-current"
                    animate={mobile ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                  <motion.span
                    className="absolute bottom-0 left-0 h-[2px] w-full bg-current"
                    animate={mobile ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Products mega menu */}
          <AnimatePresence>
            {mega && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="hidden overflow-hidden border-t border-line xl:block"
              >
                <div className="container-x grid grid-cols-[1fr_3fr] gap-10 py-8">
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="eyebrow">01 · Products</p>
                      <p className="mt-3 font-display text-2xl font-semibold leading-tight">
                        Eight ranges.
                        <br />
                        One complete bay.
                      </p>
                    </div>
                    <Link href="/products/" className="group flex items-center gap-2 text-sm font-semibold">
                      All products
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                  <motion.ul
                    className="grid grid-cols-4 gap-px bg-line"
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.035 } } }}
                  >
                    {PRODUCTS.map((p) => (
                      <motion.li
                        key={p.slug}
                        variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
                        className="bg-paper"
                      >
                        <Link href={`/products/${p.slug}/`} className="group/card flex h-full flex-col gap-3 p-4 transition-colors hover:bg-card">
                          <ProductArt slug={p.slug} className="h-14 w-auto self-start text-ink/80" />
                          <span>
                            <span className="block text-[11px] font-semibold text-signal-ink">{p.no}</span>
                            <span className="block text-[14.5px] font-semibold">{p.name}</span>
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      <MobileMenu open={mobile} onClose={() => setMobile(false)} />
      <MobileActionBar />
    </>
  );
}

function LanguageSwitch() {
  // Decision D3 (Arabic scope) is open. The switch is in place so Arabic can be
  // enabled without redesigning the header.
  return (
    <div className="flex items-center gap-1 text-[12px] font-semibold" role="group" aria-label="Language">
      <span aria-current="true" className="bg-white/10 px-1.5 py-0.5 text-white">
        EN
      </span>
      <span className="cursor-not-allowed px-1.5 py-0.5 text-white/40" title="Arabic version coming soon" lang="ar">
        عربي
      </span>
    </div>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col bg-ink text-white xl:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE_IN_OUT }}
        >
          <div className="h-[72px] shrink-0" />
          <nav aria-label="Mobile" className="container-x flex flex-1 flex-col overflow-y-auto pb-8 pt-6">
            <ul className="flex flex-col">
              {NAV.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-white/10">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}
                  >
                    <Link href={item.href} onClick={onClose} className="group flex items-baseline justify-between py-4">
                      <span className="flex items-baseline gap-4">
                        <span className="text-[11px] font-semibold text-signal">0{i + 1}</span>
                        <span className="font-display text-[clamp(1.75rem,7vw,2.75rem)] font-semibold tracking-[-0.03em] transition-colors group-hover:text-signal">
                          {item.label}
                        </span>
                      </span>
                      <span className="hidden text-sm text-white/50 sm:block">{item.blurb}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6, ease: EASE }}
              className="mt-8 grid gap-3 sm:grid-cols-2"
            >
              <a href={SITE.phone.href} className="flex items-center gap-3 border border-white/15 p-4">
                <Phone className="size-5 text-signal" aria-hidden />
                <span>
                  <span className="block text-xs text-white/50">Call the Dubai office</span>
                  <span className="font-semibold">{SITE.phone.display}</span>
                </span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openSearch();
                }}
                className="flex items-center gap-3 border border-white/15 p-4 text-left"
              >
                <Search className="size-5 text-signal" aria-hidden />
                <span>
                  <span className="block text-xs text-white/50">Find a product or page</span>
                  <span className="font-semibold">Search</span>
                </span>
              </button>
              <p className="text-xs text-white/40 sm:col-span-2">
                Mon–Fri 09:00–17:00 · Sat 09:00–13:00 · {SITE.address.lines[0]}
              </p>
            </motion.div>
          </nav>
          <button type="button" onClick={onClose} className="sr-only focus:not-sr-only">
            <X /> Close menu
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Mobile: Call · Service · Quote always one tap away (C2, "two taps to Contact"). */
function MobileActionBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 400));
  const items = [
    { href: SITE.phone.href, label: "Call", icon: Phone },
    { href: "/service/#request", label: "Service", icon: Wrench },
    { href: "/contact/#enquiry", label: "Quote", icon: FileText, primary: true },
  ];
  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Quick actions"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1 bg-ink p-1 shadow-2xl shadow-ink/30 md:hidden"
        >
          {items.map(({ href, label, icon: Icon, primary }) => {
            const cls = cn(
              "flex h-12 items-center justify-center gap-2 text-[13px] font-semibold active:scale-95 transition-transform",
              primary ? "bg-signal text-white" : "text-white",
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
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
