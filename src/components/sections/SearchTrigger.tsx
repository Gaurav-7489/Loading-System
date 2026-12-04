"use client";

import { Search } from "lucide-react";
import { openSearch } from "@/components/layout/SearchPalette";

export function SearchTrigger() {
  return (
    <button type="button" onClick={openSearch} className="inline-flex min-h-12 items-center gap-2 rounded-[3px] bg-ink px-5 text-[15px] font-semibold text-white hover:bg-ink-2">
      <Search className="size-4" aria-hidden /> Search the site
    </button>
  );
}
