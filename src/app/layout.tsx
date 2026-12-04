import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { BASE_PATH, SITE, abs, asset } from "@/lib/site";
import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SearchPalette } from "@/components/layout/SearchPalette";
import { CookieConsent } from "@/components/layout/CookieConsent";

// Self-hosted, preloaded Latin subsets with metric-matched fallbacks (faster text paint, no swap shift).
const inter = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});
const interTight = localFont({
  src: [{ path: "../../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE.url}${BASE_PATH}/`),
  title: {
    default: "Loading bay equipment and industrial doors in the UAE · Loading Systems Middle East",
    template: "%s · Loading Systems Middle East",
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: SITE.name,
    title: "Loading Systems Middle East",
    description: SITE.description,
    images: [{ url: abs("/og.png"), width: 1200, height: 630, alt: "Loading Systems Middle East — loading bay equipment in the UAE" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: asset("/favicon.svg") },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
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
      logo: `${SITE.url}${asset("/images/brand/ls-logo-dark.png")}`,
      parentOrganization: { "@type": "Organization", name: SITE.group.name, url: SITE.group.url, foundingDate: String(SITE.group.founded) },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#dubai`,
      name: SITE.name,
      url: SITE.url,
      telephone: "+97148879766",
      email: SITE.email.sales,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.street,
        postOfficeBoxNumber: "644312",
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

/**
 * Runs before paint. Marks JS as available and arms a failsafe: if the app has
 * not hydrated within 2.5 s (script blocked, network failure, runtime error),
 * reveal styles are switched off so every section stays visible.
 */
const bootScript = `(function(d){d.classList.add('js');setTimeout(function(){if(!d.dataset.hydrated){d.classList.remove('reveal-on');d.classList.add('no-reveal')}},2500)})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE" dir="ltr" className={`${inter.variable} ${interTight.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-[3px] bg-signal px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <SearchPalette />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}
