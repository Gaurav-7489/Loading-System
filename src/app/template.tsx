"use client";

import { motion } from "motion/react";
import { useEffect } from "react";
import { EASE, EASE_IN_OUT } from "@/lib/utils";

/**
 * Route transition. On client-side navigation, five dark slats lift away like
 * a door opening onto the new page, and the content rises in. The first
 * server render is not covered, so the page is readable before JS loads.
 */
let navigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = navigated;
  useEffect(() => {
    navigated = true;
  }, []);

  return (
    <>
      {animateIn && (
        <div className="pointer-events-none fixed inset-0 z-[90] flex flex-col" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className="flex-1 origin-top bg-ink"
              initial={{ scaleY: 1 }}
              animate={{ scaleY: 0 }}
              transition={{ duration: 0.65, ease: EASE_IN_OUT, delay: 0.05 + (4 - i) * 0.05 }}
            />
          ))}
        </div>
      )}
      <motion.div
        initial={animateIn ? { opacity: 0, y: 40 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
      >
        {children}
      </motion.div>
    </>
  );
}
