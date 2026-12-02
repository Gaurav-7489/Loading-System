"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FileText, Wrench } from "lucide-react";
import { EnquiryForm, ServiceForm } from "@/components/forms/Forms";
import { EASE, cn } from "@/lib/utils";

const TABS = [
  { key: "sales", label: "Sales enquiry", sub: "Quotes, projects, documents", icon: FileText },
  { key: "service", label: "Service request", sub: "Breakdowns, maintenance, parts", icon: Wrench },
] as const;

/** Two separate forms (E3) so a breakdown is never queued behind a quote. */
export function ContactTabs() {
  const params = useSearchParams();
  const [tab, setTab] = useState<"sales" | "service">(params.get("form") === "service" ? "service" : "sales");
  useEffect(() => {
    if (params.get("form") === "service") setTab("service");
  }, [params]);

  return (
    <div>
      <div role="tablist" aria-label="Choose a form" className="grid grid-cols-2 gap-px border border-ink bg-ink">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`panel-${t.key}`}
            onClick={() => setTab(t.key)}
            className={cn("relative flex items-center gap-3 p-4 text-left transition-colors sm:p-5", tab === t.key ? "text-white" : "bg-paper hover:bg-card")}
          >
            {tab === t.key && <motion.span layoutId="contact-tab" className={cn("absolute inset-0", t.key === "service" ? "bg-ink" : "bg-signal")} transition={{ type: "spring", stiffness: 380, damping: 36 }} />}
            <t.icon className="relative size-5 shrink-0" aria-hidden />
            <span className="relative">
              <span className="block text-[15.5px] font-semibold">{t.label}</span>
              <span className={cn("hidden text-[12.5px] sm:block", tab === t.key ? "text-white/75" : "text-muted")}>{t.sub}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            id={`panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {tab === "sales" ? <EnquiryForm /> : <ServiceForm />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
