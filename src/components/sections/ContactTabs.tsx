"use client";

import { useEffect, useState } from "react";
import { DraftingCompass, FileText, Wrench } from "lucide-react";
import { AdviceForm, QuoteForm, ServiceForm } from "@/components/forms/Forms";
import type { EnquiryKind } from "@/lib/crm";
import { PARDOT, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const JOURNEYS: { key: EnquiryKind; label: string; sub: string; icon: typeof FileText }[] = [
  { key: "quote", label: "Equipment quotation", sub: "New bays, replacements, projects", icon: FileText },
  { key: "service", label: "Service or repair", sub: "Breakdowns, faults, maintenance", icon: Wrench },
  { key: "advice", label: "Architect or technical advice", sub: "BIM, drawings, specifications", icon: DraftingCompass },
];

const isKind = (v: string | null): v is EnquiryKind => v === "quote" || v === "service" || v === "advice";

/**
 * Three clearly separated enquiry journeys (brief §7). The choice is kept in
 * the URL (?enquiry=…) together with any product context (?product=…), so
 * links from product pages arrive with the right form and product selected.
 */
export function ContactTabs() {
  const [kind, setKind] = useState<EnquiryKind>("quote");
  const [product, setProduct] = useState<string | undefined>();

  useEffect(() => {
    const read = () => {
      const p = new URLSearchParams(location.search);
      const e = p.get("enquiry") ?? (p.get("form") === "service" ? "service" : null);
      if (isKind(e)) setKind(e);
      setProduct(p.get("product") ?? undefined);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const choose = (k: EnquiryKind) => {
    setKind(k);
    const p = new URLSearchParams(location.search);
    p.set("enquiry", k);
    history.replaceState(null, "", `${location.pathname}?${p}${location.hash}`);
  };

  return (
    <div>
      <fieldset>
        <legend className="font-display text-[22px] font-semibold">What do you need?</legend>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {JOURNEYS.map((j) => (
            <label
              key={j.key}
              className={cn(
                "relative flex cursor-pointer flex-col gap-1 rounded-[3px] border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal",
                kind === j.key ? "border-ink bg-ink text-white" : "border-line-strong bg-white hover:border-ink",
              )}
            >
              <input type="radio" name="enquiry-type" value={j.key} checked={kind === j.key} onChange={() => choose(j.key)} className="sr-only" />
              <j.icon className={cn("size-5", kind === j.key ? "text-white" : "text-signal-ink")} aria-hidden />
              <span className="text-[15.5px] font-semibold">{j.label}</span>
              <span className={cn("text-[13.5px]", kind === j.key ? "text-white/75" : "text-muted")}>{j.sub}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <noscript>
        <p className="mt-6 rounded-[3px] border border-line bg-paper-2 p-4 text-[15px]">
          The enquiry forms need JavaScript. Call <a href={SITE.phone.href}>{SITE.phone.display}</a>, email{" "}
          <a href={`mailto:${SITE.email.sales}`}>{SITE.email.sales}</a> or use our{" "}
          <a href={PARDOT.quote}>online quotation form</a>.
        </p>
      </noscript>

      <div className="mt-8" key={`${kind}-${product ?? ""}`}>
        <h2 className="sr-only">{JOURNEYS.find((j) => j.key === kind)?.label}</h2>
        {kind === "quote" && <QuoteForm product={product} />}
        {kind === "service" && <ServiceForm product={product} />}
        {kind === "advice" && <AdviceForm product={product} />}
      </div>
    </div>
  );
}
