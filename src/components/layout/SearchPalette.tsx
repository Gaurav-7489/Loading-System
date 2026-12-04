"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import { ADVICE_HREF, NAV, QUOTE_HREF, SERVICE_HREF } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { INDUSTRIES, STORIES } from "@/lib/content";
import { cn } from "@/lib/utils";

const EVENT = "lsme:search";
export const openSearch = () => window.dispatchEvent(new Event(EVENT));

type Item = { title: string; group: string; href: string; keywords?: string };

const INDEX: Item[] = [
  ...NAV.map((n) => ({ title: n.label, group: "Pages", href: n.href, keywords: n.blurb })),
  ...PRODUCTS.map((p) => ({ title: p.name, group: "Products", href: `/products/${p.slug}/`, keywords: `${p.short} ${p.types.map((t) => t.name).join(" ")} ${p.keywords.join(" ")}` })),
  ...INDUSTRIES.map((m) => ({ title: m.name, group: "Industries", href: `/markets-solutions/${m.slug}/` })),
  ...STORIES.map((s) => ({ title: s.customer, group: "Stories", href: `/markets-solutions/${s.industry}/${s.slug}/`, keywords: s.location })),
  { title: "Request a quote", group: "Contact", href: QUOTE_HREF, keywords: "price quotation enquiry sales" },
  { title: "Request service or repair", group: "Service", href: SERVICE_HREF, keywords: "breakdown repair fault emergency maintenance" },
  { title: "Architect / technical advice", group: "Contact", href: ADVICE_HREF, keywords: "architect drawing specification consultant" },
  { title: "BIM objects and CAD", group: "Architects", href: "/bim/", keywords: "revit ifc bim cad library" },
  { title: "Brochures and downloads", group: "Resources", href: "/resources/", keywords: "pdf brochure download" },
  { title: "About Loading Systems", group: "Pages", href: "/about/" },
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

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-ink/50 px-4 pt-[10vh]" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        className="w-full max-w-xl overflow-hidden rounded-[4px] bg-white shadow-2xl shadow-ink/30"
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
          if (e.key === "Enter" && e.target === input.current) {
            e.preventDefault();
            go(results[idx]);
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-5 text-muted" aria-hidden />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
            }}
            placeholder="Search products, services, pages…"
            aria-label="Search the site"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[idx] ? `sr-${idx}` : undefined}
            className="h-14 flex-1 bg-transparent text-[16px] outline-none placeholder:text-muted"
          />
          <button type="button" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-[3px] hover:bg-paper-2" aria-label="Close search">
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <ul id="search-results" role="listbox" aria-label="Results" className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-10 text-center text-[15px] text-muted">No results for “{q}”. Try “leveller”, “door” or “service”.</li>
          )}
          {results.map((r, i) => (
            <li key={r.href + r.title} id={`sr-${i}`} role="option" aria-selected={i === idx}>
              <button
                type="button"
                tabIndex={-1}
                onMouseEnter={() => setIdx(i)}
                onClick={() => go(r)}
                className={cn("flex w-full items-center justify-between gap-4 rounded-[3px] px-3 py-3 text-left", i === idx ? "bg-ink text-white" : "text-ink")}
              >
                <span className="flex items-center gap-3">
                  <span className={cn("w-24 text-[12px] font-semibold uppercase tracking-wider", i === idx ? "text-white/75" : "text-muted")}>{r.group}</span>
                  <span className="text-[15px] font-medium">{r.title}</span>
                </span>
                {i === idx ? <CornerDownLeft className="size-4" aria-hidden /> : <ArrowRight className="size-4 opacity-30" aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-4 border-t border-line px-5 py-3 text-[12.5px] text-muted">
          <span>↑↓ to move · Enter to open · Esc to close</span>
          <span className="ml-auto hidden sm:inline">Ctrl K / ⌘K</span>
        </p>
      </div>
    </div>
  );
}
