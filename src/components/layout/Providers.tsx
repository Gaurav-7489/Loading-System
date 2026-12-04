"use client";

import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { captureAttribution } from "@/lib/crm";

/**
 * App-wide client behaviour:
 * - marks the document as hydrated (cancels the no-JS failsafe in layout.tsx),
 * - runs the progressive reveal observer,
 * - keeps first-touch attribution for enquiries.
 * Native scrolling is used (no scroll hijacking), so anchors, keyboard
 * scrolling and the browser Back button behave normally.
 */
export function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.hydrated = "1";
    captureAttribution();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const all = () => Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])"));
    if (reduce || !("IntersectionObserver" in window)) {
      all().forEach((el) => (el.dataset.shown = ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.shown = "";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const track = () => {
      for (const el of all()) {
        // Anything already on screen (or above it) is shown immediately: no flash.
        if (el.getBoundingClientRect().top < window.innerHeight) el.dataset.shown = "";
        else io.observe(el);
      }
    };
    track();
    root.classList.add("reveal-on");
    const mo = new MutationObserver(track);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
