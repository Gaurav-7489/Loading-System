"use client";

import { openCookieSettings } from "@/components/layout/CookieConsent";

export function CookieSettingsButton() {
  return (
    <button type="button" onClick={openCookieSettings} className="h-12 bg-ink px-6 text-[14px] font-semibold text-white transition hover:bg-signal">
      Open cookie settings
    </button>
  );
}
