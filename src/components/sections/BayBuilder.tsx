"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Check } from "lucide-react";
import { EASE, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/motion";

type Part = { key: string; slug: string; name: string; does: string };
const PARTS: Part[] = [
  { key: "leveller", slug: "dock-levellers", name: "Dock leveller", does: "Bridges the height gap so forklifts cross into the trailer." },
  { key: "door", slug: "industrial-doors", name: "Sectional door", does: "Insulated door that rolls up onto a ceiling track." },
  { key: "shelter", slug: "dock-shelters", name: "Dock shelter", does: "Seals around the trailer to keep cool air in and dust out." },
  { key: "bumpers", slug: "protection", name: "Dock bumpers", does: "Absorb the impact of the reversing truck." },
  { key: "controls", slug: "controls", name: "Controls & lights", does: "Interlock the bay and signal the driver: red or green." },
  { key: "light", slug: "accessories", name: "Dock light", does: "Lights the inside of the trailer for safe loading." },
];

const show = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.5, ease: EASE } };

export function BayBuilder() {
  const [on, setOn] = useState<Record<string, boolean>>({ leveller: true, door: true, shelter: false, bumpers: false, controls: false, light: false });
  const [focus, setFocus] = useState<string>("leveller");
  const count = Object.values(on).filter(Boolean).length;
  const chosen = PARTS.filter((p) => on[p.key]);
  const query = encodeURIComponent(chosen.map((p) => p.name).join(", "));

  return (
    <div className="grid gap-px border border-ink bg-ink lg:grid-cols-12">
      {/* drawing */}
      <div className="relative bg-card p-4 sm:p-8 lg:col-span-8">
        <div className="mb-4 flex items-center justify-between text-[11.5px] font-semibold uppercase tracking-[0.14em] text-muted">
          <span>Section through a loading bay</span>
          <span>Yard · Building</span>
        </div>
        <svg viewBox="0 0 800 340" className="h-auto w-full" role="img" aria-label={`Section drawing of a loading bay showing: ${chosen.map((p) => p.name).join(", ") || "no components selected"}.`}>
          <defs>
            <pattern id="bb-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#bdb7ab" strokeWidth="1.2" />
            </pattern>
          </defs>
          {/* yard + building */}
          <line x1="0" y1="300" x2="420" y2="300" stroke="#111" strokeWidth="2" />
          <rect x="420" y="200" width="380" height="100" fill="url(#bb-hatch)" stroke="#111" strokeWidth="2" />
          <rect x="420" y="0" width="14" height="70" fill="#111" />
          <line x1="434" y1="200" x2="800" y2="200" stroke="#111" strokeWidth="2" />
          <text x="610" y="190" textAnchor="middle" fontSize="12" fill="#5c5a55" letterSpacing="2">WAREHOUSE FLOOR</text>

          {/* truck */}
          <g>
            <rect x="60" y="62" width="336" height="140" fill="#ebe8e1" stroke="#111" strokeWidth="2" />
            <line x1="60" y1="205" x2="396" y2="205" stroke="#111" strokeWidth="4" />
            <rect x="120" y="205" width="230" height="16" fill="#111" />
            {[150, 215, 330].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="272" r="27" fill="#111" />
                <circle cx={cx} cy="272" r="10" fill="#5c5a55" />
              </g>
            ))}
            <text x="228" y="140" textAnchor="middle" fontSize="12" fill="#5c5a55" letterSpacing="2">TRAILER</text>
            <rect x="250" y="150" width="56" height="50" fill="#c8361a" opacity=".85" />
            <rect x="314" y="164" width="40" height="36" fill="#c8361a" opacity=".55" />
          </g>

          <AnimatePresence>
            {on.leveller && (
              <motion.g key="leveller" {...show}>
                <motion.rect x="434" y="196" width="150" height="9" fill="#c8361a" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ transformBox: "fill-box", transformOrigin: "100% 50%" }} transition={{ duration: 0.6, ease: EASE }} />
                <motion.line x1="434" y1="200" x2="388" y2="203" stroke="#c8361a" strokeWidth="7" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.45, duration: 0.5, ease: EASE }} />
                <path d="M460 205l20 50m20-50l-20 50m60-50l-20 50" stroke="#111" strokeWidth="2" opacity=".5" />
              </motion.g>
            )}
            {on.door && (
              <motion.g key="door" {...show}>
                <path d="M436 70 Q 436 40 466 40 H 640" fill="none" stroke="#111" strokeWidth="2" strokeDasharray="5 4" />
                {[0, 1, 2, 3, 4].map((k) => (
                  <motion.rect key={k} x={470 + k * 34} y="32" width="32" height="10" fill="#d3cec4" stroke="#111" strokeWidth="1.5" initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: k * 0.07, duration: 0.5, ease: EASE }} />
                ))}
              </motion.g>
            )}
            {on.shelter && (
              <motion.g key="shelter" {...show}>
                <motion.rect x="396" y="40" width="24" height="30" fill="#2a2926" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ transformBox: "fill-box", transformOrigin: "100% 50%" }} transition={{ duration: 0.6, ease: EASE }} />
                <motion.path d="M396 62 v-4 M402 62 v-4 M408 62 v-4 M414 62 v-4" stroke="#5c5a55" strokeWidth="1.5" />
                <motion.rect x="398" y="62" width="22" height="138" fill="#2a2926" opacity=".2" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ transformBox: "fill-box", transformOrigin: "100% 50%" }} transition={{ delay: 0.15, duration: 0.6, ease: EASE }} />
              </motion.g>
            )}
            {on.bumpers && (
              <motion.g key="bumpers" {...show}>
                <motion.rect x="402" y="212" width="18" height="30" fill="#111" initial={{ x: 30 }} animate={{ x: 0 }} transition={{ duration: 0.5, ease: EASE }} />
                <rect x="406" y="216" width="10" height="22" fill="#5c5a55" />
              </motion.g>
            )}
            {on.controls && (
              <motion.g key="controls" {...show}>
                <rect x="400" y="2" width="16" height="34" rx="2" fill="#111" />
                <circle cx="408" cy="11" r="4.5" fill="#e0432a" opacity=".25" />
                <motion.circle cx="408" cy="27" r="4.5" fill="#2fbf6b" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.6, repeat: Infinity }} />
                <rect x="446" y="110" width="22" height="34" fill="#111" />
                <circle cx="457" cy="120" r="3" fill="#c8361a" />
                <circle cx="457" cy="132" r="3" fill="#2fbf6b" />
              </motion.g>
            )}
            {on.light && (
              <motion.g key="light" {...show}>
                <line x1="436" y1="96" x2="470" y2="86" stroke="#111" strokeWidth="3" />
                <rect x="466" y="78" width="14" height="14" fill="#111" />
                <motion.path d="M466 86 L 300 120 L 300 196 Z" fill="#ffd38a" initial={{ opacity: 0 }} animate={{ opacity: [0.25, 0.4, 0.25] }} transition={{ duration: 2.4, repeat: Infinity }} />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>
        <AnimatePresence mode="wait">
          <motion.p
            key={focus}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-4 min-h-[48px] border-l-2 border-signal pl-4 text-[14.5px] text-ink-2"
            aria-live="polite"
          >
            <strong>{PARTS.find((p) => p.key === focus)?.name}:</strong> {PARTS.find((p) => p.key === focus)?.does}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* toggles */}
      <div className="flex flex-col bg-paper lg:col-span-4">
        <div className="flex items-baseline justify-between border-b border-line p-6">
          <p className="font-display text-lg font-semibold">Components</p>
          <p className="text-[13px] text-muted">
            <span className="font-display text-2xl font-semibold text-ink">
              <Counter key={count} to={count} duration={0.4} />
            </span>{" "}
            / {PARTS.length} selected
          </p>
        </div>
        <ul className="flex-1">
          {PARTS.map((p) => (
            <li key={p.key} className="border-b border-line">
              <button
                type="button"
                aria-pressed={on[p.key]}
                onClick={() => {
                  setOn((s) => ({ ...s, [p.key]: !s[p.key] }));
                  setFocus(p.key);
                }}
                onMouseEnter={() => setFocus(p.key)}
                className="group flex w-full items-center gap-4 px-6 py-4 text-left transition-colors hover:bg-card"
              >
                <span className={cn("grid size-6 shrink-0 place-items-center border-2 transition-colors", on[p.key] ? "border-signal bg-signal text-white" : "border-ink/30 group-hover:border-ink")}>
                  <AnimatePresence>
                    {on[p.key] && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 500, damping: 25 }}>
                        <Check className="size-3.5" strokeWidth={3} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span className="text-[15px] font-semibold">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="p-6">
          <Button href={`/contact/?bay=${query}#enquiry`} variant="signal" arrow className="w-full">
            Enquire about this bay
          </Button>
        </div>
      </div>
    </div>
  );
}
