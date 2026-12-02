"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { EASE, cn } from "@/lib/utils";

/**
 * Consent (G2). Non-essential analytics/marketing scripts must only load after
 * `getConsent().analytics === true`. Listen for the `lsme:consent` event to
 * react to changes. Reopen from anywhere with `openCookieSettings()`.
 */
const KEY = "lsme-consent-v1";
const OPEN = "lsme:cookie-settings";
export type Consent = { necessary: true; analytics: boolean; marketing: boolean; at: string };

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN));
export function getConsent(): Consent | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const c = getConsent();
    if (!c) {
      const t = setTimeout(() => setOpen(true), 2200);
      return () => clearTimeout(t);
    }
    setAnalytics(c.analytics);
    setMarketing(c.marketing);
  }, []);

  useEffect(() => {
    const onOpen = () => {
      const c = getConsent();
      setAnalytics(!!c?.analytics);
      setMarketing(!!c?.marketing);
      setDetail(true);
      setOpen(true);
    };
    window.addEventListener(OPEN, onOpen);
    return () => window.removeEventListener(OPEN, onOpen);
  }, []);

  const save = (a: boolean, m: boolean) => {
    const c: Consent = { necessary: true, analytics: a, marketing: m, at: new Date().toISOString() };
    localStorage.setItem(KEY, JSON.stringify(c));
    window.dispatchEvent(new CustomEvent("lsme:consent", { detail: c }));
    setOpen(false);
    setDetail(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          role="dialog"
          aria-label="Cookie preferences"
          aria-live="polite"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed bottom-20 left-3 right-3 z-[60] max-w-md bg-ink p-5 text-white shadow-2xl shadow-ink/40 sm:bottom-5 sm:left-5 sm:right-auto"
        >
          <div className="flex items-start gap-3">
            <Cookie className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden />
            <div>
              <p className="font-semibold">Cookies, only with your choice</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/70">
                We use necessary cookies to run this site. With your permission we would also measure visits to improve it.{" "}
                <Link href="/cookies/" className="underline underline-offset-2 hover:text-white">
                  Cookie policy
                </Link>
              </p>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {detail && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  <Toggle label="Necessary" desc="Security, consent and basic site functions." checked disabled />
                  <Toggle label="Analytics" desc="Anonymous visit measurement." checked={analytics} onChange={setAnalytics} />
                  <Toggle label="Marketing" desc="Embedded media and campaign tracking." checked={marketing} onChange={setMarketing} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap gap-2">
            {detail ? (
              <button type="button" onClick={() => save(analytics, marketing)} className="h-10 flex-1 bg-signal px-4 text-[13px] font-semibold transition hover:bg-white hover:text-ink">
                Save choices
              </button>
            ) : (
              <>
                <button type="button" onClick={() => save(true, true)} className="h-10 flex-1 bg-signal px-4 text-[13px] font-semibold transition hover:bg-white hover:text-ink">
                  Accept all
                </button>
                <button type="button" onClick={() => save(false, false)} className="h-10 flex-1 border border-white/25 px-4 text-[13px] font-semibold transition hover:bg-white hover:text-ink">
                  Necessary only
                </button>
                <button type="button" onClick={() => setDetail(true)} className="h-10 px-3 text-[13px] font-semibold text-white/70 underline underline-offset-4 hover:text-white">
                  Choose
                </button>
              </>
            )}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

function Toggle({
  label,
  desc,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label className={cn("flex items-center justify-between gap-4 py-1.5", disabled ? "opacity-60" : "cursor-pointer")}>
      <span>
        <span className="block text-[13.5px] font-semibold">{label}</span>
        <span className="block text-[12px] text-white/55">{desc}</span>
      </span>
      <input type="checkbox" className="peer sr-only" checked={checked} disabled={disabled} onChange={(e) => onChange?.(e.target.checked)} />
      <span
        aria-hidden
        className="relative h-6 w-11 shrink-0 bg-white/15 transition-colors peer-checked:bg-signal peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-signal"
      >
        <motion.span
          className="absolute top-1 size-4 bg-white"
          animate={{ left: checked ? 24 : 4 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </span>
    </label>
  );
}
