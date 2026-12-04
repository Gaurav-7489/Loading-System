import type { Metadata } from "next";
import { abs } from "@/lib/site";
import { LegalPage } from "@/components/sections/LegalPage";
import { CookieSettingsButton } from "@/components/sections/CookieSettingsButton";

export const metadata: Metadata = { title: "Cookie policy", alternates: { canonical: abs("/cookies/") } };

export default function Cookies() {
  return (
    <LegalPage crumb="Cookies" title="Cookie policy" intro="Which cookies this site uses, and how to change your choice at any time.">
      <h2>Necessary</h2>
      <p>Needed for the site to work and to remember your cookie choice. These cannot be switched off.</p>
      <h2>Analytics</h2>
      <p>Help us understand how visitors use the site so we can improve it. Only set if you accept them.</p>
      <h2>Marketing and embedded content</h2>
      <p>Embedded services such as Google Maps may set their own cookies. The map on the contact page only loads after you choose to show it.</p>
      <h2>Change your choice</h2>
      <p>You can change your preferences at any time.</p>
      <CookieSettingsButton />
    </LegalPage>
  );
}
