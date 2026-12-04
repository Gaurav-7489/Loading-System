/**
 * Single source of truth for company details and navigation.
 *
 * VERIFIED = published on the live UAE site (www.loading-systems.com/en-ae,
 * checked 4 Dec 2026). CONFIRM = still to be confirmed by Loading Systems
 * Middle East before launch. See CONTENT-TODO.md.
 */

/** Optional deploy prefix, e.g. "/en-ae" when served inside loading-systems.com. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public asset path (images, files) with the deploy base path. */
export const asset = (p: string) => `${BASE_PATH}${p}`;

export const SITE = {
  name: "Loading Systems Middle East",
  shortName: "Loading Systems ME",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.loading-systems.ae", // CONFIRM — decision D1 (canonical domain)
  description:
    "Loading bay equipment and industrial doors for UAE businesses: dock levellers, dock shelters, dock houses, industrial doors, protection systems, lifting platforms, controls, and service from Dubai South.",
  locale: "en-AE",

  // VERIFIED: printed in the live UAE header, footer and contact page.
  phone: { display: "+971 4 887 97 66", href: "tel:+97148879766" },
  // CONFIRM (E8): only publish WhatsApp if the team monitors it. Set to null to hide everywhere.
  // UNVERIFIED: the earlier build listed +971 55 552 4237; it is not published on the live site, so it stays hidden until confirmed.
  whatsapp: null as
    | { display: string; href: string }
    | null,
  // VERIFIED: info@loading-systems.ae is the only UAE inbox published on the live site.
  // CONFIRM (E3): separate sales/service inboxes, if any. Until then both use info@.
  email: {
    sales: "info@loading-systems.ae",
    service: "info@loading-systems.ae",
  },
  // CONFIRM (F1/F2): after-hours route. Set a number here only once it is staffed.
  afterHoursLine: null as null | { display: string; href: string },

  // VERIFIED: live UAE footer.
  address: {
    lines: ["DLC-FC-5 / Office M-29", "Dubai South – Dubai World Central", "Dubai, United Arab Emirates"],
    poBox: "P.O. Box 644312",
    street: "DLC-FC-5 / Office M-29, Dubai South – Dubai World Central",
    locality: "Dubai",
    region: "Dubai",
    country: "AE",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Dubai+South+Dubai+World+Central+DLC",
    mapEmbed: "https://www.google.com/maps?q=Dubai+World+Central+Dubai+South&output=embed",
  },

  // CONFIRM: from the Dubai listing (Waze); not published on the live site.
  hours: [
    { days: "Monday – Friday", time: "09:00 – 17:00" },
    { days: "Saturday", time: "09:00 – 13:00" },
  ],
  hoursShort: "Mon–Fri 09:00–17:00 · Sat 09:00–13:00",
  hoursSchema: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
    { days: ["Saturday"], opens: "09:00", closes: "13:00" },
  ],

  legal: {
    // CONFIRM (D4): Dubai/legal counsel to supply.
    entity: "Pending confirmation by counsel",
    licence: "Pending confirmation by counsel",
    registeredAddress: "Pending confirmation by counsel",
  },

  group: {
    name: "Loading Systems",
    founded: 1965,
    hq: "Lelystad, Netherlands",
    url: "https://www.loading-systems.com/",
    // VERIFIED: embedded on the live Architect zone page (/en-ae/bim).
    bimEmbed: "https://productsite.bimobject.com/embed/loading-systems/privatecloud/bim-object-library",
    bimUrl: "https://www.bimobject.com/en/loadingsystems", // CONFIRM direct (non-embed) BIM library URL (M1)
    // VERIFIED: "Customer portal" in the live header user menu.
    portalUrl: "https://my.loading-systems.com/",
  },

  social: {
    linkedin: "https://www.linkedin.com/company/loading-systems/", // CONFIRM (M2)
    youtube: "https://www.youtube.com/@loadingsystems", // CONFIRM (M2)
  },

  reviewed: "December 2026",
} as const;

/**
 * Live Pardot (Account Engagement) forms used by the UAE pages today. Kept as
 * working fallbacks so no enquiry route is lost; see src/lib/crm.ts for the
 * field contract used by the on-site forms.
 */
export const PARDOT = {
  quote: "https://go.loading-systems.com/l/709633/2022-11-01/pw75b", // "Request quotation" (products, services, contact)
  contact: "https://go.loading-systems.com/l/709633/2023-04-25/td3ly", // "Contact us" (contact page)
  consultation: "https://go.loading-systems.com/l/709633/2022-10-03/p57rg", // "Free consultation" (homepage hero)
  brochure: "https://go.loading-systems.com/l/709633/2022-11-30/qm5jt", // "Download brochure" (products)
  architectAdvice: "https://go.loading-systems.com/l/709633/2021-10-29/hdl82", // "Free and non-binding advice" (BIM)
  whitepaper: "https://go.loading-systems.com/l/709633/2021-06-21/g7gy7", // "Whitepaper download" (BIM)
} as const;

export type NavItem = { label: string; href: string; blurb: string; key: string };

/** Primary navigation (brief §4). Paths mirror the live /en-ae/ URL structure. */
export const NAV: NavItem[] = [
  { key: "products", label: "Products", href: "/products/", blurb: "Eight ranges for the complete loading bay." },
  { key: "industries", label: "Industries & Solutions", href: "/markets-solutions/", blurb: "Sector solutions and customer stories." },
  { key: "service", label: "Service & Maintenance", href: "/services-systems/", blurb: "Repairs, maintenance, upgrades and the app." },
  { key: "bim", label: "Architects & BIM", href: "/bim/", blurb: "BIM objects, CAD and technical advice." },
  { key: "resources", label: "Resources", href: "/resources/", blurb: "Brochures, downloads and insights." },
  { key: "contact", label: "Contact", href: "/contact-us/", blurb: "UAE office, quotation and service." },
];

export const QUOTE_HREF = "/contact-us/?enquiry=quote#enquiry";
export const SERVICE_HREF = "/contact-us/?enquiry=service#enquiry";
export const ADVICE_HREF = "/contact-us/?enquiry=advice#enquiry";
export const quoteFor = (productSlug: string) => `/contact-us/?enquiry=quote&product=${productSlug}#enquiry`;

/** Region selector — VERIFIED from the live language dropdown. External links keep other countries' content untouched. */
export const REGIONS = [
  { label: "United Arab Emirates", lang: "en-AE", href: "https://www.loading-systems.com/en-ae", current: true },
  { label: "International", lang: "en", href: "https://www.loading-systems.com/" },
  { label: "United Kingdom", lang: "en-GB", href: "https://www.loading-systems.com/en-gb" },
  { label: "Ireland", lang: "en-IE", href: "https://www.loading-systems.com/en-ie" },
  { label: "Nederland", lang: "nl-NL", href: "https://www.loading-systems.com/nl-nl" },
  { label: "België", lang: "nl-BE", href: "https://www.loading-systems.com/nl-be" },
  { label: "Belgique", lang: "fr-BE", href: "https://www.loading-systems.com/fr-be" },
  { label: "Deutschland", lang: "de-DE", href: "https://www.loading-systems.com/de-de" },
  { label: "Österreich", lang: "de-AT", href: "https://www.loading-systems.com/de-at" },
  { label: "Schweiz", lang: "de-CH", href: "https://www.loading-systems.com/de-ch" },
  { label: "France", lang: "fr-FR", href: "https://www.loading-systems.com/fr-fr" },
  { label: "Luxembourg", lang: "fr-LU", href: "https://www.loading-systems.com/fr-lu" },
  { label: "Luxemburg", lang: "de-LU", href: "https://www.loading-systems.com/de-lu" },
  { label: "Česká republika", lang: "cs-CZ", href: "https://www.loading-systems.com/cs-cz" },
  { label: "Slovensko", lang: "cs-SK", href: "https://www.loading-systems.com/cs-sk" },
  { label: "Polska", lang: "pl-PL", href: "https://www.loading-systems.com/pl-pl" },
  { label: "România", lang: "ro-RO", href: "https://www.loading-systems.com/ro-ro" },
] as const;

export const EMIRATES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Umm Al Quwain",
  "Ras Al Khaimah",
  "Fujairah",
] as const;

/** Absolute URL for canonical/hreflang/structured data, including the deploy base path. */
export const abs = (p: string) => `${SITE.url}${BASE_PATH}${p}`;
