"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/motion";

const ITEMS = [
  { y: "1965", t: "A family business begins", d: "Loading Systems is founded in the Netherlands as a family-owned company." },
  { y: "Group", t: "Own production, complete range", d: "The group grows to design and manufacture levellers, shelters, doors and controls under one roof in Lelystad." },
  { y: "Dubai", t: "A base in the Middle East", d: "Loading Systems Middle East opens in Dubai South’s logistics district as the group’s office for the region." },
  { y: "2015", t: "IKEA Dubai South", d: "A regional distribution centre opens with 134 dock openings equipped by the group." },
  { y: "Today", t: "Service for the life of the bay", d: "A service app, BIM library and local team support specifiers, operators and facility managers." },
];

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <ol ref={ref} className="relative ml-2 border-l border-line pl-10 sm:ml-[140px]">
      <motion.span style={{ height: h }} className="absolute -left-px top-0 w-[2px] bg-signal" aria-hidden />
      {ITEMS.map((it, i) => (
        <Reveal as="li" key={it.y} delay={0.05} className="relative pb-14 last:pb-0">
          <span className="absolute -left-[46px] top-1.5 size-3 rotate-45 border-2 border-signal bg-paper-2" aria-hidden />
          <span className="block font-display text-[15px] font-semibold text-signal-ink sm:absolute sm:-left-[190px] sm:top-0 sm:w-[120px] sm:text-right sm:text-[28px] sm:tracking-[-0.03em]">
            {it.y}
          </span>
          <h3 className="mt-1 font-display text-[24px] font-semibold tracking-[-0.02em] sm:mt-0">{it.t}</h3>
          <p className="mt-2 max-w-xl text-[15.5px] leading-relaxed text-ink-2">{it.d}</p>
          {i === ITEMS.length - 1 && null}
        </Reveal>
      ))}
    </ol>
  );
}
