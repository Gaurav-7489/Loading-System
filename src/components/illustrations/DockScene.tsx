"use client";

import { motion, useReducedMotion, type Transition } from "motion/react";

const CYCLE = 9;
const BAYS = [
  { x: 70, delay: 0.2, label: "01" },
  { x: 280, delay: 3.2, label: "02" },
  { x: 490, delay: 6.2, label: "03" },
];
const W = 160; // door width
const TOP = 120;
const FLOOR = 350;
const H = FLOOR - TOP;
const SLATS = 7;

function loop(delay: number, times: number[]): Transition {
  return { duration: CYCLE, times, repeat: Infinity, ease: "easeInOut", delay };
}

function Bay({ x, delay, label, still }: { x: number; delay: number; label: string; still: boolean }) {
  const doorT = [0, 0.16, 0.3, 0.74, 0.86, 1];
  const lightT = [0, 0.1, 0.12, 0.86, 0.88, 1];
  const a = (prop: "opacity" | "y" | "scaleY", values: number[], times: number[]) =>
    still ? {} : { animate: { [prop]: values }, transition: loop(delay, times) };

  const cx = x + W / 2;
  return (
    <g>
      {/* clip for the opening */}
      <defs>
        <clipPath id={`open-${label}`}>
          <rect x={x} y={TOP} width={W} height={H} />
        </clipPath>
      </defs>

      {/* bay label + frame */}
      <text x={x} y={TOP - 34} fill="#8f8a80" fontSize="11" fontWeight={600} letterSpacing="2.5">
        BAY {label}
      </text>
      <rect x={x - 10} y={TOP - 10} width={W + 20} height={H + 10} fill="none" stroke="#3a3935" strokeWidth={2} />

      {/* trailer interior (seen when door is open) */}
      <g clipPath={`url(#open-${label})`}>
        <rect x={x} y={TOP} width={W} height={H} fill="#0b0b0a" />
        <path
          d={`M${x} ${TOP} L${x + 38} ${TOP + 40} L${x + W - 38} ${TOP + 40} L${x + W} ${TOP} M${x} ${FLOOR} L${x + 38} ${FLOOR - 70} L${x + W - 38} ${FLOOR - 70} L${x + W} ${FLOOR}`}
          stroke="#2b2a27"
          strokeWidth={1.5}
          fill="none"
        />
        <rect x={x + 38} y={TOP + 40} width={W - 76} height={H - 110} fill="#171614" stroke="#2b2a27" />
        {/* dock light glow */}
        <motion.ellipse
          cx={cx}
          cy={FLOOR - 50}
          rx={70}
          ry={60}
          fill="url(#glow)"
          initial={{ opacity: still ? 1 : 0 }}
          {...a("opacity", [0, 0, 1, 1, 0, 0], doorT)}
        />
        {/* pallet travelling out of the trailer */}
        {!still && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0, 1, 1, 0, 0],
              y: [0, 0, 0, 90, 110, 110],
              scale: [0.5, 0.5, 0.5, 1.25, 1.3, 1.3],
            }}
            transition={loop(delay, [0, 0.36, 0.4, 0.6, 0.66, 1])}
            style={{ transformOrigin: `${cx}px ${FLOOR - 80}px` }}
          >
            <rect x={cx - 26} y={FLOOR - 118} width={52} height={36} fill="#c8361a" />
            <path d={`M${cx - 26} ${FLOOR - 106}h52M${cx} ${FLOOR - 118}v36`} stroke="#8e2510" strokeWidth={2} />
            <rect x={cx - 28} y={FLOOR - 82} width={56} height={7} fill="#a37c4f" />
          </motion.g>
        )}
        {/* leveller lip extending into the trailer */}
        <motion.rect
          x={x + 34}
          y={FLOOR - 10}
          width={W - 68}
          height={10}
          fill="#c8361a"
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
          initial={{ scaleY: still ? 1 : 0 }}
          {...a("scaleY", [0, 0, 1, 1, 0, 0], [0, 0.3, 0.35, 0.68, 0.72, 1])}
        />

        {/* sectional door */}
        <motion.g initial={{ y: still ? -H * 0.62 : 0 }} {...a("y", [0, 0, -H + 18, -H + 18, 0, 0], doorT)}>
          {Array.from({ length: SLATS }).map((_, i) => {
            const sh = H / SLATS;
            return (
              <g key={i}>
                <rect x={x} y={TOP + i * sh} width={W} height={sh} fill={i % 2 ? "#d3cec4" : "#dcd8cf"} />
                <line x1={x} x2={x + W} y1={TOP + i * sh} y2={TOP + i * sh} stroke="#b0aa9e" strokeWidth={1} />
                {i === 2 &&
                  [0, 1, 2].map((k) => (
                    <rect key={k} x={x + 18 + k * 44} y={TOP + i * sh + 9} width={36} height={sh - 18} fill="#9aa3a8" opacity={0.65} />
                  ))}
              </g>
            );
          })}
          <rect x={x} y={FLOOR - 8} width={W} height={8} fill="#2a2926" />
          <rect x={cx - 14} y={FLOOR - 30} width={28} height={6} rx={3} fill="#77726a" />
        </motion.g>
      </g>

      {/* leveller deck in front of the door */}
      <path d={`M${x - 4} ${FLOOR} L${x + W + 4} ${FLOOR} L${x + W + 20} ${FLOOR + 40} L${x - 20} ${FLOOR + 40} Z`} fill="#2a2926" />
      <path
        d={`M${x + 8} ${FLOOR + 8} L${x + W - 8} ${FLOOR + 8} M${x + 2} ${FLOOR + 18} L${x + W - 2} ${FLOOR + 18} M${x - 4} ${FLOOR + 28} L${x + W + 4} ${FLOOR + 28}`}
        stroke="#3d3b37"
        strokeWidth={1.5}
      />
      <rect x={x - 20} y={FLOOR + 40} width={W + 40} height={8} fill="url(#hazard)" />

      {/* traffic light + control panel */}
      <rect x={x + W + 22} y={TOP + 6} width={22} height={52} rx={3} fill="#1d1c1a" stroke="#3a3935" />
      <motion.circle
        cx={x + W + 33}
        cy={TOP + 20}
        r={6.5}
        fill="#e0432a"
        initial={{ opacity: still ? 0.15 : 1 }}
        {...a("opacity", [1, 1, 0.15, 0.15, 1, 1], lightT)}
      />
      <motion.circle
        cx={x + W + 33}
        cy={TOP + 43}
        r={6.5}
        fill="#2fbf6b"
        initial={{ opacity: still ? 1 : 0.15 }}
        {...a("opacity", [0.15, 0.15, 1, 1, 0.15, 0.15], lightT)}
      />
      <rect x={x + W + 20} y={TOP + 120} width={26} height={44} fill="#1d1c1a" stroke="#3a3935" />
      <circle cx={x + W + 33} cy={TOP + 134} r={3.5} fill="#c8361a" />
      <circle cx={x + W + 33} cy={TOP + 150} r={3.5} fill="#55524c" />

      {/* status caption */}
      <g fontSize="10.5" fontWeight={600} letterSpacing="1.5">
        <motion.text x={x} y={FLOOR + 70} fill="#8f8a80" initial={{ opacity: still ? 0 : 1 }} {...a("opacity", [1, 1, 0, 0, 1, 1], lightT)}>
          ● WAITING
        </motion.text>
        <motion.text x={x} y={FLOOR + 70} fill="#2fbf6b" initial={{ opacity: still ? 1 : 0 }} {...a("opacity", [0, 0, 1, 1, 0, 0], lightT)}>
          ● DOCKED · LOADING
        </motion.text>
      </g>
    </g>
  );
}

export function DockScene({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const still = !!reduce;
  return (
    <svg
      viewBox="0 0 720 450"
      className={className}
      role="img"
      aria-label="Illustration: inside a warehouse, three loading bays. Signal lights turn green as trucks dock, sectional doors roll up, dock leveller lips extend and pallets are unloaded."
    >
      <defs>
        <radialGradient id="glow">
          <stop offset="0%" stopColor="#ffd9a8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffd9a8" stopOpacity="0" />
        </radialGradient>
        <pattern id="hazard" width="14" height="8" patternUnits="userSpaceOnUse" patternTransform="skewX(-45)">
          <rect width="7" height="8" fill="#c8361a" />
          <rect x="7" width="7" height="8" fill="#111" />
        </pattern>
        <linearGradient id="wall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1f1e1c" />
          <stop offset="1" stopColor="#151513" />
        </linearGradient>
        <linearGradient id="floor" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1a1917" />
          <stop offset="1" stopColor="#0f0f0e" />
        </linearGradient>
      </defs>

      <rect width="720" height="450" fill="url(#wall)" />
      {/* wall panels */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={i * 60 + 30} x2={i * 60 + 30} y1="0" y2={FLOOR} stroke="#262522" strokeWidth={1} />
      ))}
      {/* ceiling lights */}
      {[140, 360, 580].map((cx, i) => (
        <g key={cx}>
          <rect x={cx - 40} y="18" width="80" height="6" fill="#3a3935" />
          <motion.rect
            x={cx - 36}
            y="24"
            width="72"
            height="3"
            fill="#f5efe2"
            animate={still ? undefined : { opacity: [0.9, 0.9, 0.4, 0.9, 0.9] }}
            transition={{ duration: 7, times: [0, 0.6, 0.62, 0.64, 1], repeat: Infinity, delay: i * 2.3 }}
          />
        </g>
      ))}
      <rect y={FLOOR} width="720" height={450 - FLOOR} fill="url(#floor)" />
      {/* floor perspective lines */}
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={360 + (i - 4) * 40} y1={FLOOR} x2={360 + (i - 4) * 160} y2={450} stroke="#22211e" />
      ))}

      {BAYS.map((b) => (
        <Bay key={b.label} {...b} still={still} />
      ))}
    </svg>
  );
}
