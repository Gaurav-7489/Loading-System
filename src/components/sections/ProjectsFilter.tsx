"use client";

import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { MARKETS, PROJECTS } from "@/lib/content";
import { EASE, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "UAE", label: "UAE" },
  { key: "GCC", label: "GCC" },
  ...MARKETS.map((m) => ({ key: m.slug, label: m.name })),
];

export function ProjectsFilter() {
  const [f, setF] = useState("all");
  const list = PROJECTS.filter((p) => f === "all" || p.country === f || p.markets.includes(f));
  return (
    <LayoutGroup>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button
            key={x.key}
            type="button"
            aria-pressed={f === x.key}
            onClick={() => setF(x.key)}
            className={cn("relative h-10 border px-4 text-[14px] font-semibold transition-colors", f === x.key ? "border-ink text-white" : "border-line hover:border-ink")}
          >
            {f === x.key && <motion.span layoutId="pf" className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
            <span className="relative">{x.label}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-[13px] text-muted" aria-live="polite">
        {list.length} {list.length === 1 ? "project" : "projects"}
      </p>

      <motion.div layout className="mt-8 grid gap-6 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, ease: EASE }} className="lg:col-span-2">
              <Link href={`/projects/${p.slug}/`} className="group relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden bg-ink p-8 text-white sm:p-10">
                <div className="grid-lines-dark absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" aria-hidden />
                <div className="absolute -right-10 -top-10 font-display text-[16rem] font-bold leading-none tracking-[-0.08em] text-white/[0.05] transition-transform duration-700 group-hover:-translate-x-6" aria-hidden>
                  {p.headline.value}
                </div>
                <div className="relative flex items-start justify-between">
                  <span className="bg-signal px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]">{p.country} · {p.year}</span>
                  <span className="grid size-12 place-items-center border border-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal">
                    <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:-rotate-45" />
                  </span>
                </div>
                <div className="relative">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/60">{p.location}</p>
                  <h2 className="mt-2 max-w-lg font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{p.name}</h2>
                  <p className="mt-4 font-display text-xl font-semibold text-signal">
                    {p.headline.value} {p.headline.label}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
          <motion.div key="cta" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: EASE }} className={cn(list.length === 0 && "lg:col-span-3")}>
            <div className="flex h-full min-h-[420px] flex-col justify-between border border-dashed border-ink/30 p-8">
              <Plus className="size-8 text-signal" aria-hidden />
              <div>
                <p className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em]">
                  {list.length === 0 ? "No published references in this category yet." : "More references on request."}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  We publish UAE and GCC projects only with customer permission. Ask us for references that match your sector and scale.
                </p>
                <div className="mt-6">
                  <Button href="/contact/#enquiry" variant="ink" size="sm" arrow>
                    Ask for references
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
}
