import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SearchPalette } from "@/components/layout/SearchPalette";
import { CookieConsent } from "@/components/layout/CookieConsent";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Loading Systems Middle East — Dock levellers, shelters & loading-bay service in the UAE",
    template: "%s · Loading Systems Middle East",
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: "/", languages: { "en-AE": "/" } },
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: SITE.name,
    title: "Loading Systems Middle East",
    description: SITE.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Loading Systems Middle East — loading-bay equipment in the UAE" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/favicon.svg`,
      parentOrganization: { "@type": "Organization", name: SITE.group.name, url: SITE.group.url, foundingDate: String(SITE.group.founded) },
      sameAs: [SITE.social.linkedin, SITE.social.youtube],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#dubai`,
      name: SITE.name,
      url: SITE.url,
      telephone: SITE.phone.display.replace(/\s/g, ""),
      email: SITE.email.sales,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.lines[0],
        addressLocality: SITE.address.locality,
        addressRegion: SITE.address.region,
        addressCountry: SITE.address.country,
      },
      openingHoursSpecification: SITE.hoursSchema.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
      parentOrganization: { "@id": `${SITE.url}/#org` },
    },
  ],
};

// Skip the intro on repeat visits (runs before paint, so there is no flash).
const introScript = `try{if(sessionStorage.getItem('lsme-intro'))document.documentElement.dataset.intro='seen'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <style>{`html[data-intro=seen] .preloader{display:none}@media (prefers-reduced-motion:reduce){.preloader{display:none}}`}</style>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-[100] bg-signal px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Providers>
          <Preloader />
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <SearchPalette />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}
