import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Interim wordmark. Replace with the approved group logo files once supplied
 * (input 8: group brand guide, logos and fonts).
 */
export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Loading Systems Middle East — home"
      className={cn("group/logo flex items-center gap-3", className)}
    >
      <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden bg-signal" aria-hidden>
        <span className="flex w-5 flex-col gap-[3px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/logo:-translate-y-[7px]">
          <span className="h-[3px] bg-white" />
          <span className="h-[3px] bg-white" />
          <span className="h-[3px] bg-white" />
          <span className="h-[3px] bg-white/60" />
        </span>
        <span className="absolute inset-x-0 bottom-0 h-[5px] bg-ink/80" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[15px] font-bold tracking-[-0.02em]", dark ? "text-white" : "text-ink")}>
          Loading Systems
        </span>
        <span className={cn("mt-1 text-[10.5px] font-semibold uppercase tracking-[0.2em]", dark ? "text-white/60" : "text-muted")}>
          Middle East
        </span>
      </span>
    </Link>
  );
}
