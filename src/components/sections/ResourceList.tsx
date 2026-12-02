"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight, Award, Box, FileText, BookOpen } from "lucide-react";
import { RESOURCES, type Resource } from "@/lib/content";
import { PRODUCTS } from "@/lib/products";
import { EASE, cn } from "@/lib/utils";

const TYPES = ["All", "Brochure", "Technical file", "BIM object", "Certificate"] as const;
const ICON: Record<Resource["type"], typeof FileText> = { Brochure: BookOpen, "Technical file": FileText, "BIM object": Box, Certificate: Award };

export function ResourceList() {
  const [t, setT] = useState<(typeof TYPES)[number]>("All");
  const list = RESOURCES.filter((r) => t === "All" || r.type === t);
  return (
    <div>
      <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
        {TYPES.map((x) => {
          const n = x === "All" ? RESOURCES.length : RESOURCES.filter((r) => r.type === x).length;
          return (
            <button key={x} type="button" aria-pressed={t === x} onClick={() => setT(x)} className={cn("relative h-10 border px-4 text-[14px] font-semibold transition-colors", t === x ? "border-ink text-white" : "border-line hover:border-ink")}>
              {t === x && <motion.span layoutId="rf" className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              <span className="relative">
                {x === "All" ? "All files" : `${x}s`} <span className="opacity-50">{n}</span>
              </span>
            </button>
          );
        })}
      </div>
      <motion.ul layout className="mt-8 border-t border-ink">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((r) => {
            const Icon = ICON[r.type];
            const ext = r.href.startsWith("http");
            return (
              <motion.li key={r.title} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: EASE }} className="border-b border-line">
                <Link href={r.href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-5 transition-colors hover:bg-card sm:grid-cols-[auto_2fr_1fr_1fr_auto] sm:px-3">
                  <span className="grid size-11 place-items-center bg-paper-2 text-signal transition-colors group-hover:bg-signal group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[16px] font-semibold">{r.title}</span>
                    <span className="block text-[13px] text-muted sm:hidden">{r.type} · {r.format}</span>
                  </span>
                  <span className="hidden text-[14px] text-muted sm:block">{r.product ? PRODUCTS.find((p) => p.slug === r.product)?.name : "All ranges"}</span>
                  <span className="hidden text-[13px] sm:block">
                    <span className="block font-semibold">{r.format}</span>
                    <span className="text-muted">{r.version}</span>
                  </span>
                  <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
