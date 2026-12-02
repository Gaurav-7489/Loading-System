"use client";

import { Search } from "lucide-react";
import { openSearch } from "@/components/layout/SearchPalette";

export function SearchTrigger() {
  return (
    <button type="button" onClick={openSearch} className="flex h-12 items-center gap-3 bg-ink px-6 text-[14px] font-semibold text-white transition hover:bg-signal">
      <Search className="size-4" aria-hidden /> Search the site
    </button>
  );
}
