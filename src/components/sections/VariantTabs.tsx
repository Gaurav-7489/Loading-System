"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { ProductSlug } from "@/lib/products";
import { EASE, cn } from "@/lib/utils";
import { ProductArt } from "@/components/illustrations/ProductArt";
import { Button } from "@/components/ui/Button";

export function VariantTabs({ variants, slug }: { variants: { name: string; text: string }[]; slug: ProductSlug }) {
  const [i, setI] = useState(0);
  const v = variants[i];
  return (
    <div className="grid gap-px border border-line bg-line lg:grid-cols-12">
      <div role="tablist" aria-label="Variants" aria-orientation="vertical" className="flex flex-col bg-paper-2 lg:col-span-5">
        {variants.map((x, k) => (
          <button
            key={x.name}
            role="tab"
            id={`vt-${k}`}
            aria-selected={i === k}
            aria-controls="vt-panel"
            tabIndex={i === k ? 0 : -1}
            onClick={() => setI(k)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") setI((k + 1) % variants.length);
              if (e.key === "ArrowUp" || e.key === "ArrowLeft") setI((k - 1 + variants.length) % variants.length);
            }}
            className={cn(
              "relative flex items-center justify-between gap-4 border-b border-line px-6 py-6 text-left transition-colors last:border-0",
              i === k ? "text-white" : "hover:bg-paper",
            )}
          >
            {i === k && <motion.span layoutId={`vt-bg-${slug}`} className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 380, damping: 36 }} />}
            <span className="relative flex items-baseline gap-4">
              <span className={cn("text-[12px] font-semibold", i === k ? "text-signal" : "text-signal-ink")}>0{k + 1}</span>
              <span className="font-display text-[22px] font-semibold tracking-[-0.02em]">{x.name}</span>
            </span>
            <span className={cn("relative size-2 rotate-45 transition-colors", i === k ? "bg-signal" : "bg-line")} />
          </button>
        ))}
      </div>
      <div id="vt-panel" role="tabpanel" aria-labelledby={`vt-${i}`} className="group/card relative min-h-[320px] overflow-hidden bg-card p-8 lg:col-span-7 lg:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={v.name}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="grid h-full gap-8 sm:grid-cols-2 sm:items-center"
          >
            <div>
              <h3 className="font-display text-[32px] font-semibold leading-tight tracking-[-0.03em]">{v.name}</h3>
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink-2">{v.text}</p>
              <div className="mt-8">
                <Button href={`/contact/?product=${slug}#enquiry`} variant="ink" size="sm" arrow>
                  Ask about this option
                </Button>
              </div>
            </div>
            <ProductArt slug={slug} className="text-ink" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
