"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Clock, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { EASE } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/ui/motion";
import { DockScene } from "@/components/illustrations/DockScene";

const CALLOUTS = [
  { n: "01", t: "Signal turns green", d: "Truck docked and secured", x: "8%", y: "8%" },
  { n: "02", t: "Door rolls up", d: "Insulated sectional door", x: "40%", y: "8%" },
  { n: "03", t: "Leveller lip deploys", d: "Floor meets trailer", x: "70%", y: "8%" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-[128px] lg:pt-[168px]">
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" aria-hidden />

      <motion.div style={{ y: textY, opacity: fade }} className="container-x relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="eyebrow flex items-center gap-3"
        >
          <span className="h-px w-8 bg-signal" />
          Loading-bay equipment & service · UAE
        </motion.p>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
          <SplitText
            as="h1"
            immediate
            delay={0.15}
            text={"Loading bays that keep\nthe UAE moving."}
            accent={["moving."]}
            className="font-display text-[clamp(2.6rem,7.2vw,6.4rem)] font-semibold leading-[0.95] tracking-[-0.045em] lg:col-span-8"
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.6 }}
            className="lg:col-span-4 lg:pb-3"
          >
            <p className="text-[17px] leading-relaxed text-ink-2">
              Dock levellers, shelters, industrial doors and service — from the Dubai South office of Loading Systems, a
              family-owned manufacturer since {SITE.group.founded}.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/contact/#enquiry" size="lg" arrow>
                Get a quote
              </Button>
              <Button href="/products/" variant="outline" size="lg">
                Explore products
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-5 text-[14px] text-muted"
        >
          <a href={SITE.phone.href} className="flex items-center gap-2 font-semibold text-ink hover:text-signal-ink">
            <Phone className="size-4 text-signal" aria-hidden /> {SITE.phone.display}
          </a>
          <span className="flex items-center gap-2">
            <Clock className="size-4" aria-hidden /> Mon–Fri 09:00–17:00 · Sat 09:00–13:00
          </span>
          <span>{SITE.address.lines[0]}</span>
        </motion.div>
      </motion.div>

      {/* Scene */}
      <motion.div
        initial={{ opacity: 0, y: 60, clipPath: "inset(12% 6% 0% 6%)" }}
        animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
        className="container-x relative mt-12"
      >
        <motion.div style={{ y: sceneY, scale: sceneScale }} className="relative origin-top bg-ink">
          <DockScene className="block h-auto w-full" />
          {/* callouts */}
          <div className="pointer-events-none absolute inset-0 hidden md:block">
            {CALLOUTS.map((c, i) => (
              <motion.div
                key={c.n}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 1.6 + i * 0.15 }}
                className="absolute max-w-[180px] border-l-2 border-signal bg-ink/70 px-3 py-2 backdrop-blur"
                style={{ left: c.x, top: c.y }}
              >
                <p className="text-[10.5px] font-semibold tracking-[0.15em] text-signal">{c.n}</p>
                <p className="text-[13px] font-semibold text-white">{c.t}</p>
                <p className="text-[11.5px] text-white/60">{c.d}</p>
              </motion.div>
            ))}
          </div>
          <div className="absolute bottom-3 right-3 hidden items-center sm:flex gap-2 bg-ink/70 px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-white/60 backdrop-blur">
            <span className="size-1.5 animate-pulse rounded-full bg-signal" /> Live bay cycle · illustration
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
