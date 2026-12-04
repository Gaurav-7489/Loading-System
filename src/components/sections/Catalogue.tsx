"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { AlertTriangle, RotateCcw, Search } from "lucide-react";
import { PRODUCTS, type Product } from "@/lib/products";
import { INDUSTRIES } from "@/lib/content";
import { QUOTE_HREF, SITE } from "@/lib/site";
import { ProductCard } from "./blocks";
import { Button } from "@/components/ui/Button";

/**
 * Products overview catalogue (brief §6). The full grid is in the server HTML,
 * so it is visible before — and without — JavaScript. Filtering is an
 * enhancement: industry + keyword, URL-synced (?industry=…&q=…), with a live
 * result count, an empty state and an error state if no catalogue data loads.
 */
export function Catalogue({ items = PRODUCTS }: { items?: Product[] }) {
  const [industry, setIndustry] = useState("");
  const [q, setQ] = useState("");
  const ids = { industry: useId(), q: useId(), count: useId() };

  // Read initial filters from the URL (shareable, survives reload / Back).
  useEffect(() => {
    const read = () => {
      const p = new URLSearchParams(location.search);
      setIndustry(p.get("industry") ?? "");
      setQ(p.get("q") ?? "");
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const update = (next: { industry?: string; q?: string }) => {
    const i = next.industry ?? industry;
    const k = next.q ?? q;
    setIndustry(i);
    setQ(k);
    const p = new URLSearchParams();
    if (i) p.set("industry", i);
    if (k) p.set("q", k);
    const url = `${location.pathname}${p.toString() ? `?${p}` : ""}`;
    // Keyword typing replaces the entry; a deliberate industry choice is a history step.
    if (next.industry !== undefined) history.pushState(null, "", url);
    else history.replaceState(null, "", url);
  };

  const results = useMemo(() => {
    const k = q.trim().toLowerCase();
    return items.filter((p) => {
      if (industry && !p.applications.includes(industry)) return false;
      if (!k) return true;
      return [p.name, p.short, p.summary, ...p.keywords, ...p.types.map((t) => t.name)].join(" ").toLowerCase().includes(k);
    });
  }, [items, industry, q]);

  if (!items.length) {
    return (
      <div role="alert" className="flex flex-col items-start gap-4 rounded-[3px] border border-signal/40 bg-signal-soft p-6">
        <p className="flex items-center gap-2 text-[16px] font-semibold">
          <AlertTriangle className="size-5 text-signal-ink" aria-hidden /> The product catalogue could not be loaded.
        </p>
        <p className="text-[15px] text-ink-2">
          Please reload the page, or call <a className="link" href={SITE.phone.href}>{SITE.phone.display}</a> and we will send you the information.
        </p>
        <Button href={QUOTE_HREF} size="sm">
          Request a quote
        </Button>
      </div>
    );
  }

  const filtered = industry !== "" || q !== "";
  const industryName = INDUSTRIES.find((m) => m.slug === industry)?.name;

  return (
    <div>
      <form role="search" aria-label="Filter products" onSubmit={(e) => e.preventDefault()} className="grid gap-4 rounded-[3px] border border-line bg-paper-2 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <label htmlFor={ids.industry} className="label">
            Industry
          </label>
          <select id={ids.industry} value={industry} onChange={(e) => update({ industry: e.target.value })} className="field appearance-auto">
            <option value="">All industries</option>
            {INDUSTRIES.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={ids.q} className="label">
            Keyword
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input id={ids.q} type="search" value={q} onChange={(e) => update({ q: e.target.value })} placeholder="e.g. telescopic, high-speed" className="field pl-9" aria-describedby={ids.count} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => update({ industry: "", q: "" })}
          disabled={!filtered}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] border border-ink/70 px-4 text-[14.5px] font-semibold hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:border-line disabled:text-muted disabled:hover:bg-transparent"
        >
          <RotateCcw className="size-4" aria-hidden /> Reset
        </button>
      </form>

      <p id={ids.count} aria-live="polite" className="mt-5 text-[14.5px] text-ink-2">
        {filtered ? (
          <>
            <strong>{results.length}</strong> of {items.length} ranges{industryName ? ` for ${industryName}` : ""}
            {q ? ` matching “${q}”` : ""}
          </>
        ) : (
          <>
            <strong>{items.length}</strong> product ranges
          </>
        )}
      </p>

      {results.length ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p) => (
            <li key={p.slug}>
              <ProductCard p={p} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-[3px] border border-dashed border-line-strong p-8 text-center">
          <p className="text-[17px] font-semibold">No product ranges match these filters.</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-muted">
            Try another keyword or industry — or tell us about your loading bay and we will recommend the right equipment.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => update({ industry: "", q: "" })} className="inline-flex min-h-12 items-center gap-2 rounded-[3px] border border-ink/70 px-5 text-[15px] font-semibold hover:bg-ink hover:text-white">
              <RotateCcw className="size-4" aria-hidden /> Show all ranges
            </button>
            <Button href={QUOTE_HREF}>Ask for a recommendation</Button>
          </div>
        </div>
      )}
    </div>
  );
}
