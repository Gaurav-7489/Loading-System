import type { ProductSlug } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Line drawings of each product range. They animate when an ancestor with
 * the `group/card` class is hovered or focused. Purely decorative.
 */
const t = "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transform-box:fill-box]";

export function ProductArt({ slug, className }: { slug: ProductSlug; className?: string }) {
  return (
    <svg
      viewBox="0 0 160 110"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("h-auto w-full", className)}
    >
      {art[slug]}
    </svg>
  );
}

const art: Record<ProductSlug, React.ReactNode> = {
  "dock-levellers": (
    <>
      {/* building floor */}
      <path d="M8 62h70v40H8z" />
      <path d="M8 102h144" opacity=".35" />
      {/* truck bed */}
      <g className={cn(t, "group-hover/card:-translate-y-1")}>
        <path d="M112 58h40v8h-40z" />
        <circle cx="128" cy="80" r="8" />
        <circle cx="146" cy="80" r="8" />
        <path d="M112 66v6" />
      </g>
      {/* deck with lip */}
      <g className={cn(t, "origin-left", "group-hover/card:-rotate-[3deg]")}>
        <path d="M78 62h30" strokeWidth={4} className="text-signal" stroke="currentColor" />
        <path
          d="M108 62l10 0"
          strokeWidth={4}
          stroke="currentColor"
          className={cn(t, "origin-left text-signal -rotate-[70deg]", "group-hover/card:rotate-[-6deg]")}
        />
      </g>
      <path d="M84 66l8 20m8-20l-8 20" opacity=".5" />
    </>
  ),
  "dock-shelters": (
    <>
      <path d="M30 10h100v92H30z" />
      <path d="M48 28h64v74H48z" opacity=".35" />
      <g className={cn(t, "origin-left", "group-hover/card:scale-x-[1.6]")}>
        <path d="M30 10h18v92H30z" fill="currentColor" className="text-signal" fillOpacity=".15" stroke="currentColor" />
        <path d="M36 16v80M42 16v80" opacity=".5" />
      </g>
      <g className={cn(t, "origin-right", "group-hover/card:scale-x-[1.6]")}>
        <path d="M112 10h18v92h-18z" fill="currentColor" className="text-signal" fillOpacity=".15" stroke="currentColor" />
        <path d="M118 16v80M124 16v80" opacity=".5" />
      </g>
      <g className={cn(t, "origin-top", "group-hover/card:scale-y-[1.4]")}>
        <path d="M30 10h100v18H30z" fill="currentColor" className="text-signal" fillOpacity=".15" stroke="currentColor" />
      </g>
    </>
  ),
  "dock-houses": (
    <>
      <path d="M10 20h40v82H10z" opacity=".5" />
      <path d="M50 30l70 -8v80H50z" />
      <path d="M120 22l20 6v74h-20" />
      <path d="M60 40h50v62H60z" opacity=".35" />
      <g className={cn(t, "group-hover/card:-translate-y-[58%]")}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M60 ${42 + i * 12}h50v12H60z`} className="text-signal" stroke="currentColor" />
        ))}
      </g>
      <path d="M50 102h90" />
    </>
  ),
  "industrial-doors": (
    <>
      <path d="M20 8h120v94" />
      <path d="M20 8v94" />
      <path d="M8 102h144" opacity=".35" />
      <g className={cn(t, "group-hover/card:-translate-y-[64%]")}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <path d={`M26 ${14 + i * 14.5}h108v14.5H26z`} />
            {i === 2 && <path d="M40 46h20v6H40zM70 46h20v6H70zM100 46h20v6h-20z" className="text-signal" stroke="currentColor" />}
          </g>
        ))}
      </g>
    </>
  ),
  protection: (
    <>
      <path d="M8 102h144" opacity=".35" />
      <path d="M8 14h40v88H8z" />
      <path d="M48 60h12v24H48z" strokeWidth={3} className="text-signal" stroke="currentColor" />
      <path d="M48 30h12v14H48z" opacity=".5" />
      <g className={cn(t, "group-hover/card:-translate-x-[52px]")}>
        <path d="M112 34h46v52h-46z" />
        <path d="M112 86h46" />
        <circle cx="124" cy="94" r="7" />
        <circle cx="144" cy="94" r="7" />
      </g>
      <path d="M70 102v-26h6v26M86 102v-26h6v26" opacity=".6" />
    </>
  ),
  "lifting-platforms": (
    <>
      <path d="M8 102h144" opacity=".35" />
      <path d="M36 96h88v6H36z" />
      <g className={cn(t, "group-hover/card:-translate-y-[34px]")}>
        <path d="M36 58h88v6H36z" strokeWidth={3} className="text-signal" stroke="currentColor" />
        <path d="M54 46h30v12H54z" opacity=".6" />
      </g>
      <g className={cn(t, "origin-bottom", "group-hover/card:scale-y-[2.05]")}>
        <path d="M46 64l68 32M46 96l68-32" />
        <circle cx="80" cy="80" r="2.5" fill="currentColor" />
      </g>
    </>
  ),
  controls: (
    <>
      <path d="M50 8h60v94H50z" />
      <path d="M58 18h44v22H58z" opacity=".5" />
      <circle cx="70" cy="56" r="6" />
      <circle cx="90" cy="56" r="6" />
      <circle cx="70" cy="76" r="6" />
      <circle cx="90" cy="76" r="6" className="text-signal" stroke="currentColor" fill="currentColor" fillOpacity=".25" />
      <path d="M62 92h36" opacity=".5" />
      {/* traffic light */}
      <path d="M124 20h16v40h-16z" />
      <circle cx="132" cy="31" r="5" className="fill-signal text-signal transition-opacity duration-500 group-hover/card:opacity-15" stroke="currentColor" />
      <circle cx="132" cy="49" r="5" className="fill-go text-go opacity-15 transition-opacity duration-500 group-hover/card:opacity-100" stroke="currentColor" />
      <path d="M132 60v42" />
    </>
  ),
  accessories: (
    <>
      <path d="M8 102h144" opacity=".35" />
      <path d="M14 10h18v92H14z" />
      <g className={cn(t, "origin-left", "group-hover/card:rotate-[18deg]")}>
        <path d="M32 30h44" strokeWidth={3} />
        <path d="M76 24h12v14H76z" className="text-signal" stroke="currentColor" />
        <path
          d="M88 26l60 -12v42l-60 -16z"
          className="fill-signal/20 text-signal opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
          stroke="currentColor"
          strokeDasharray="3 4"
        />
      </g>
      <path d="M96 102l10-16h20l10 16z" />
    </>
  ),
};
