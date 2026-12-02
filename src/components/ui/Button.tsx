"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "signal" | "ink" | "outline" | "light" | "ghost";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-3 overflow-hidden whitespace-nowrap font-semibold tracking-[-0.01em] transition-colors duration-300 disabled:pointer-events-none disabled:opacity-60";

const sizes = {
  sm: "h-10 px-4 text-[13px]",
  md: "h-12 px-6 text-[14px]",
  lg: "h-14 px-7 text-[15px]",
};

const variants: Record<Variant, { root: string; fill: string; hoverText: string }> = {
  signal: { root: "bg-signal text-white", fill: "bg-ink", hoverText: "group-hover/btn:text-white" },
  ink: { root: "bg-ink text-white", fill: "bg-signal", hoverText: "group-hover/btn:text-white" },
  outline: { root: "border border-ink/80 text-ink", fill: "bg-ink", hoverText: "group-hover/btn:text-white" },
  light: { root: "bg-white text-ink", fill: "bg-signal", hoverText: "group-hover/btn:text-white" },
  ghost: { root: "border border-white/30 text-white", fill: "bg-white", hoverText: "group-hover/btn:text-ink" },
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  arrow?: boolean;
  icon?: ReactNode;
  magnetic?: boolean;
  className?: string;
};

/** Inner content: sweeping fill + label + arrow that slides through. */
function Inner({ children, variant = "signal", arrow, icon }: CommonProps) {
  const v = variants[variant];
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-y-100",
          v.fill,
        )}
      />
      {icon && <span className={cn("relative z-10 transition-colors duration-300", v.hoverText)}>{icon}</span>}
      <span className={cn("relative z-10 transition-colors duration-300", v.hoverText)}>{children}</span>
      {arrow && (
        <span className={cn("relative z-10 -mr-1 flex size-4 overflow-hidden transition-colors duration-300", v.hoverText)} aria-hidden>
          <ArrowRight className="size-4 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-full" />
          <ArrowRight className="absolute size-4 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0" />
        </span>
      )}
    </>
  );
}

function useMagnet(strength = 0.25) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return { ref, x, y, onMove, reset };
}

export function Button({
  href,
  variant = "signal",
  size = "md",
  arrow,
  icon,
  magnetic = true,
  className,
  children,
  ...rest
}: CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">) {
  const m = useMagnet();
  const external = /^(https?:|tel:|mailto:)/.test(href);
  const cls = cn(base, sizes[size], variants[variant].root, className);
  const inner = (
    <Inner variant={variant} arrow={arrow} icon={icon}>
      {children}
    </Inner>
  );
  return (
    <motion.div
      ref={m.ref}
      style={magnetic ? { x: m.x, y: m.y } : undefined}
      onPointerMove={magnetic ? m.onMove : undefined}
      onPointerLeave={m.reset}
      className={cn("inline-flex", className?.includes("w-full") && "w-full")}
      whileTap={{ scale: 0.97 }}
    >
      {external ? (
        <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls} {...rest}>
          {inner}
        </Link>
      )}
    </motion.div>
  );
}

export function SubmitButton({
  variant = "signal",
  size = "lg",
  arrow = true,
  className,
  children,
  loading,
}: CommonProps & { loading?: boolean }) {
  return (
    <motion.button
      type="submit"
      whileTap={{ scale: 0.97 }}
      disabled={loading}
      aria-busy={loading}
      className={cn(base, sizes[size], variants[variant].root, className)}
    >
      <Inner variant={variant} arrow={!loading && arrow}>
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Sending…
          </span>
        ) : (
          children
        )}
      </Inner>
    </motion.button>
  );
}
