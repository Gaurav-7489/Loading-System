"use client";

import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { INDUSTRIES, STORIES } from "@/lib/content";
import { PRODUCTS } from "@/lib/products";
import { QUOTE_HREF } from "@/lib/site";
import { StoryCard } from "./blocks";
import { Button } from "@/components/ui/Button";

type F = { industry: string; customer: string; product: string };
const EMPTY: F = { industry: "", customer: "", product: "" };

const fromUrl = (): F => {
  const p = new URLSearchParams(location.search);
  return { industry: p.get("industry") ?? "", customer: p.get("customer") ?? "", product: p.get("product") ?? "" };
};

/**
 * Customer-story filter (brief §8): visibly labelled Industry / Customer /
 * Product controls, reset, live result count, helpful empty state, and URL
 * state so the browser Back button steps through filter changes.
 * Without JavaScript every story is listed.
 */
export function StoriesFilter() {
  const [f, setF] = useState<F>(EMPTY);
  const id = useId();

  useEffect(() => {
    const read = () => setF(fromUrl());
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const apply = useCallback((next: F) => {
    setF(next);
    const p = new URLSearchParams();
    (Object.keys(next) as (keyof F)[]).forEach((k) => next[k] && p.set(k, next[k]));
    const qs = p.toString();
    history.pushState(null, "", `${location.pathname}${qs ? `?${qs}` : ""}#stories`);
  }, []);

  const results = useMemo(
    () =>
      STORIES.filter(
        (s) => (!f.industry || s.industry === f.industry) && (!f.customer || s.slug === f.customer) && (!f.product || s.products.includes(f.product as never)),
      ),
    [f],
  );

  const active = f.industry || f.customer || f.product;
  const usedIndustries = INDUSTRIES.filter((m) => STORIES.some((s) => s.industry === m.slug));
  const usedProducts = PRODUCTS.filter((p) => STORIES.some((s) => s.products.includes(p.slug)));

  return (
    <div>
      <form aria-label="Filter customer stories" onSubmit={(e) => e.preventDefault()} className="grid gap-4 rounded-[3px] border border-line bg-paper-2 p-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
        <FilterSelect id={`${id}-industry`} label="Industry" value={f.industry} onChange={(v) => apply({ ...f, industry: v })} all="All industries" options={usedIndustries.map((m) => [m.slug, m.name])} />
        <FilterSelect id={`${id}-customer`} label="Customer" value={f.customer} onChange={(v) => apply({ ...f, customer: v })} all="All customers" options={STORIES.map((s) => [s.slug, `${s.customer}${s.scope === "uae" ? " (UAE)" : ""}`])} />
        <FilterSelect id={`${id}-product`} label="Product" value={f.product} onChange={(v) => apply({ ...f, product: v })} all="All products" options={usedProducts.map((p) => [p.slug, p.name])} />
        <button
          type="button"
          onClick={() => apply(EMPTY)}
          disabled={!active}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] border border-ink/70 px-4 text-[14.5px] font-semibold hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:border-line disabled:text-muted disabled:hover:bg-transparent"
        >
          <RotateCcw className="size-4" aria-hidden /> Reset filters
        </button>
      </form>

      <p aria-live="polite" className="mt-5 text-[14.5px] text-ink-2">
        <strong>{results.length}</strong> {results.length === 1 ? "customer story" : "customer stories"}
        {active ? ` of ${STORIES.length}` : ""}
      </p>

      {results.length ? (
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((s) => (
            <li key={s.slug}>
              <StoryCard s={s} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-[3px] border border-dashed border-line-strong p-8 text-center">
          <p className="text-[17px] font-semibold">No customer stories match this combination.</p>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-muted">
            Remove a filter to see more projects, or ask us for references in your sector — we can share more examples on request.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => apply(EMPTY)} className="inline-flex min-h-12 items-center gap-2 rounded-[3px] border border-ink/70 px-5 text-[15px] font-semibold hover:bg-ink hover:text-white">
              <RotateCcw className="size-4" aria-hidden /> Show all stories
            </button>
            <Button href={QUOTE_HREF}>Ask for references</Button>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterSelect({ id, label, value, onChange, all, options }: { id: string; label: string; value: string; onChange: (v: string) => void; all: string; options: [string, string][] }) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field">
        <option value="">{all}</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </div>
  );
}
