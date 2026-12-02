"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { EASE_IN_OUT } from "@/lib/utils";

const SLATS = 6;

/**
 * First-visit intro: a counter runs to 100 ("Loading…") and the screen lifts
 * away like a sectional door. Shown once per session; skipped entirely for
 * reduced-motion users and on repeat visits (see the inline script in layout).
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  const [lift, setLift] = useState(false);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => String(Math.round(v)).padStart(3, "0"));
  const bar = useTransform(count, (v) => `${v}%`);

  useEffect(() => {
    const seen = document.documentElement.dataset.intro === "seen";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setDone(true);
      return;
    }
    sessionStorage.setItem("lsme-intro", "1");
    document.documentElement.style.overflow = "hidden";
    const c = animate(count, 100, {
      duration: 1.3,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => setLift(true),
    });
    return () => c.stop();
  }, [count]);

  if (done) return null;

  return (
    <div className="preloader fixed inset-0 z-[100] flex flex-col" aria-hidden>
      {Array.from({ length: SLATS }).map((_, i) => (
        <motion.div
          key={i}
          className="relative flex-1 border-b border-white/[0.04] bg-ink"
          initial={{ y: 0 }}
          animate={lift ? { y: "-100vh" } : { y: 0 }}
          transition={{ duration: 0.9, ease: EASE_IN_OUT, delay: (SLATS - 1 - i) * 0.05 }}
          onAnimationComplete={() => {
            if (lift && i === 0) {
              document.documentElement.style.overflow = "";
              setDone(true);
            }
          }}
        />
      ))}
      <motion.div
        className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 text-white sm:p-10"
        animate={lift ? { opacity: 0, y: -40 } : { opacity: 1 }}
        transition={{ duration: 0.4, ease: EASE_IN_OUT }}
      >
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
          <span>Loading Systems · Middle East</span>
          <span>Dubai South</span>
        </div>
        <div>
          <div className="flex items-end justify-between gap-6">
            <p className="font-display text-[clamp(2.5rem,8vw,7rem)] font-semibold leading-none tracking-[-0.04em]">
              Loading<span className="text-signal">…</span>
            </p>
            <motion.span className="font-display text-[clamp(2.5rem,8vw,7rem)] font-semibold leading-none tabular-nums tracking-[-0.04em] text-white/90">
              {rounded}
            </motion.span>
          </div>
          <div className="mt-6 h-[3px] w-full bg-white/10">
            <motion.div className="h-full bg-signal" style={{ width: bar }} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
