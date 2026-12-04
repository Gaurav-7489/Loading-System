"use client";

import { useState } from "react";
import { ArrowUpRight, Box } from "lucide-react";
import { SITE } from "@/lib/site";
import { buttonClass } from "@/components/ui/Button";

/**
 * BIMobject library. The existing embed (same URL as the live Architect zone)
 * is loaded only on request: it is heavy and sets third-party cookies. A direct
 * link to the library is always available as a reliable fallback.
 */
export function BimLibrary() {
  const [load, setLoad] = useState(false);
  return (
    <div className="overflow-hidden rounded-[3px] border border-line bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <p className="flex items-center gap-2 font-semibold">
          <Box className="size-5 text-signal-ink" aria-hidden /> Loading Systems BIM object library
        </p>
        <a href={SITE.group.bimUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-[14.5px]">
          Open the library directly <ArrowUpRight className="size-3.5" aria-hidden />
          <span className="sr-only"> (opens BIMobject in a new tab)</span>
        </a>
      </div>
      {load ? (
        <iframe
          title="Loading Systems BIM object library (BIMobject)"
          src={SITE.group.bimEmbed}
          className="block h-[80vh] min-h-[560px] w-full"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="grid min-h-[320px] place-items-center bg-paper-2 p-8 text-center">
          <div className="max-w-md">
            <p className="text-[17px] font-semibold">Browse BIM objects without leaving this page</p>
            <p className="mt-2 text-[14.5px] text-muted">
              Loads the BIMobject library, which may set its own cookies. If it does not load, use the direct link above.
            </p>
            <button type="button" onClick={() => setLoad(true)} className={buttonClass("signal", "md", "mt-5")}>
              Load the BIM library
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
