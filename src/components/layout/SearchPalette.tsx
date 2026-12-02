"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CornerDownLeft, Search } from "lucide-react";
import { NAV } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { MARKETS, PROJECTS } from "@/lib/content";
import { EASE, cn } from "@/lib/utils";

const EVENT = "lsme:search";
export const openSearch = () => window.dispatchEvent(new Event(EVENT));

type Item = { title: string; group: string; href: string; keywords?: string };

const INDEX: Item[] = [
  ...NAV.map((n) => ({ title: n.label, group: "Pages", href: n.href, keywords: n.blurb })),
  ...PRODUCTS.map((p) => ({ title: p.name, group: "Products", href: `/products/${p.slug}/`, keywords: `${p.short} ${p.variants.map((v) => v.name).join(" ")}` })),
  ...MARKETS.map((m) => ({ title: m.name, group: "Markets", href: `/markets/${m.slug}/`, keywords: m.line })),
  ...PROJECTS.map((p) => ({ title: p.name, group: "Projects", href: `/projects/${p.slug}/`, keywords: p.location })),
  { title: "Request service", group: "Service", href: "/service/#request", keywords: "breakdown repair fault emergency" },
  { title: "Spare parts", group: "Service", href: "/service/#parts", keywords: "parts serial model" },
  { title: "Service app", group: "Service", href: "/service/#app", keywords: "bluetooth app" },
  { title: "BIM objects", group: "Resources", href: "/resources/#bim", keywords: "revit ifc bim library" },
  { title: "Get a quote", group: "Contact", href: "/contact/#enquiry", keywords: "price quotation enquiry sales" },
  { title: "Privacy notice", group: "Legal", href: "/privacy/" },
  { title: "Cookie policy", group: "Legal", href: "/cookies/" },
  { title: "Terms of use", group: "Legal", href: "/terms/" },
];

export function SearchPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpen = () => {
      lastFocus.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpen();
      }
    };
    window.addEventListener(EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setTimeout(() => input.current?.focus(), 30);
    } else lastFocus.current?.focus?.();
  }, [open]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return INDEX.filter((i) => i.group === "Pages" || i.group === "Products").slice(0, 10);
    return INDEX.filter((i) => `${i.title} ${i.group} ${i.keywords ?? ""}`.toLowerCase().includes(s)).slice(0, 12);
  }, [q]);

  const go = (item?: Item) => {
    if (!item) return;
    setOpen(false);
    router.push(item.href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-ink/50 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          data-lenis-prevent
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the site"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="w-full max-w-xl overflow-hidden bg-card shadow-2xl shadow-ink/30"
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIdx((i) => Math.min(i + 1, results.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setIdx((i) => Math.max(i - 1, 0));
              }
              if (e.key === "Enter") {
                e.preventDefault();
                go(results[idx]);
              }
              if (e.key === "Tab") e.preventDefault();
            }}
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search className="size-5 text-muted" aria-hidden />
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setIdx(0);
                }}
                placeholder="Search products, services, pages…"
                aria-label="Search"
                aria-controls="search-results"
                aria-activedescendant={results[idx] ? `sr-${idx}` : undefined}
                className="h-16 flex-1 bg-transparent text-[16px] outline-none placeholder:text-muted/70"
              />
              <kbd className="hidden border border-line px-1.5 py-0.5 text-[11px] text-muted sm:block">ESC</kbd>
            </div>
            <ul id="search-results" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-4 py-10 text-center text-sm text-muted">
                  No results for “{q}”. Try “leveller”, “door” or “service”.
                </li>
              )}
              {results.map((r, i) => (
                <li key={r.href + r.title} id={`sr-${i}`} role="option" aria-selected={i === idx}>
                  <button
                    type="button"
                    onMouseEnter={() => setIdx(i)}
                    onClick={() => go(r)}
                    className={cn(
                      "relative flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors",
                      i === idx ? "text-white" : "text-ink",
                    )}
                  >
                    {i === idx && <motion.span layoutId="search-hi" className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                    <span className="relative flex items-center gap-3">
                      <span className={cn("w-20 text-[11px] font-semibold uppercase tracking-wider", i === idx ? "text-signal" : "text-muted")}>
                        {r.group}
                      </span>
                      <span className="text-[15px] font-medium">{r.title}</span>
                    </span>
                    <span className="relative">{i === idx ? <CornerDownLeft className="size-4" /> : <ArrowRight className="size-4 opacity-30" />}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 border-t border-line px-5 py-3 text-[11.5px] text-muted">
              <span>↑↓ to move</span>
              <span>↵ to open</span>
              <span className="ml-auto">⌘K / Ctrl K anywhere</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
