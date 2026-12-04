import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * One button system (brief §3):
 * - signal  — primary action (red). One per view where possible.
 * - outline — secondary action on light surfaces.
 * - ghost   — secondary action on dark surfaces.
 * - light   — primary-weight action on red/dark surfaces.
 * - ink     — neutral strong action (e.g. service submit), never competing with red.
 */
export type Variant = "signal" | "outline" | "ghost" | "light" | "ink";

const base =
  "group/btn inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-[3px] font-semibold tracking-[-0.005em] transition-[background-color,border-color,color,box-shadow] duration-200 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-offset-2";

const sizes = {
  sm: "min-h-10 px-4 text-[14px]",
  md: "min-h-12 px-5 text-[15px]",
  lg: "min-h-[52px] px-6 text-[15.5px]",
};

const variants: Record<Variant, string> = {
  signal: "bg-signal text-white hover:bg-signal-ink active:bg-signal-ink",
  outline: "border border-ink/70 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white",
  ghost: "border border-white/50 bg-transparent text-white hover:border-white hover:bg-white hover:text-ink",
  light: "bg-white text-ink hover:bg-paper-3",
  ink: "bg-ink text-white hover:bg-ink-2",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  /** @deprecated no-op, kept for call-site compatibility */
  magnetic?: boolean;
};

function Inner({ children, arrow, icon }: Pick<CommonProps, "children" | "arrow" | "icon">) {
  return (
    <>
      {icon && <span className="shrink-0" aria-hidden>{icon}</span>}
      <span>{children}</span>
      {arrow && <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5" aria-hidden />}
    </>
  );
}

export const buttonClass = (variant: Variant = "signal", size: keyof typeof sizes = "md", className?: string) =>
  cn(base, sizes[size], variants[variant], className);

export function Button({
  href,
  variant = "signal",
  size = "md",
  arrow,
  icon,
  className,
  children,
  magnetic: _magnetic,
  ...rest
}: CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">) {
  const cls = buttonClass(variant, size, className);
  const external = /^(https?:|tel:|mailto:)/.test(href);
  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <Inner arrow={arrow} icon={icon}>
          {children}
          {newTab && <span className="sr-only"> (opens in a new tab)</span>}
        </Inner>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

export function SubmitButton({
  variant = "signal",
  size = "lg",
  arrow = true,
  className,
  children,
  loading,
  loadingText = "Sending…",
}: CommonProps & { loading?: boolean; loadingText?: string }) {
  return (
    <button type="submit" disabled={loading} aria-disabled={loading} className={buttonClass(variant, size, className)}>
      {loading ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden />
          <span>{loadingText}</span>
        </>
      ) : (
        <Inner arrow={arrow}>{children}</Inner>
      )}
    </button>
  );
}
