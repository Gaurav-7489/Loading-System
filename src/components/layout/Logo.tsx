import Link from "next/link";
import { asset } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Official Loading Systems logo. The live site serves one file with white
 * lettering (ls_logo_0.png), which disappears on white headers. Two variants
 * are used here:
 *  - "dark"  (charcoal lettering) on white/light surfaces — derived from the official file;
 *  - "light" (white lettering, the original file) on charcoal surfaces.
 * CONFIRM: replace both with the approved vector (SVG) logo files (input 8).
 */
export function Logo({ className, variant = "dark", region = true }: { className?: string; variant?: "dark" | "light"; region?: boolean }) {
  return (
    <Link href="/" aria-label="Loading Systems Middle East — home" className={cn("flex shrink-0 items-center gap-3", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(variant === "dark" ? "/images/brand/ls-logo-dark.png" : "/images/brand/ls-logo-light.png")}
        alt=""
        width={240}
        height={85}
        className="h-10 w-auto sm:h-11"
      />
      {region && (
        <span
          className={cn(
            "hidden border-l pl-3 text-[11px] font-semibold uppercase leading-tight tracking-[0.14em] sm:block",
            variant === "dark" ? "border-line text-muted" : "border-white/25 text-white/70",
          )}
        >
          Middle
          <br />
          East
        </span>
      )}
    </Link>
  );
}
