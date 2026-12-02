"use client";

import { useEffect, useState } from "react";
import { MapPin, ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { getConsent } from "@/components/layout/CookieConsent";

/**
 * Google Maps sets third-party cookies, so the map only loads after the visitor
 * clicks or has accepted marketing cookies (G2). A direct link is always shown.
 */
export function MapEmbed() {
  const [load, setLoad] = useState(false);
  useEffect(() => {
    if (getConsent()?.marketing) setLoad(true);
    const on = (e: Event) => (e as CustomEvent).detail?.marketing && setLoad(true);
    window.addEventListener("lsme:consent", on);
    return () => window.removeEventListener("lsme:consent", on);
  }, []);
  return (
    <div className="border border-line">
      <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
        {load ? (
          <iframe title="Map: Loading Systems Middle East, Dubai South" src={SITE.address.mapEmbed} className="absolute inset-0 size-full grayscale" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <button type="button" onClick={() => setLoad(true)} className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
            <span className="grid-lines absolute inset-0" aria-hidden />
            <span className="relative grid size-14 place-items-center bg-signal text-white transition-transform duration-500 group-hover:-translate-y-1">
              <MapPin className="size-6" aria-hidden />
            </span>
            <span className="relative font-semibold">Show map</span>
            <span className="relative max-w-[260px] text-[12.5px] text-muted">Loads Google Maps, which may set cookies.</span>
          </button>
        )}
      </div>
      <a href={SITE.address.mapUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-t border-line px-5 py-3.5 text-[14px] font-semibold hover:bg-paper-2">
        Open in Google Maps <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </div>
  );
}
