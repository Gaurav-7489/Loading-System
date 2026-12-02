/**
 * Single source of truth for company details.
 *
 * Everything marked `CONFIRM` comes from public sources in the VandLabs
 * Strategic Brief (24 Oct 2026) and must be verified by Loading Systems
 * Middle East before launch. See CONTENT-TODO.md for the full list.
 */

export const SITE = {
  name: "Loading Systems Middle East",
  shortName: "Loading Systems ME",
  url: "https://www.loading-systems.ae", // CONFIRM — decision D1 (canonical domain)
  description:
    "Dock levellers, dock shelters, dock houses, industrial doors and loading-bay service for the UAE. The Middle East office of Loading Systems, family-owned since 1965.",
  locale: "en-AE",

  // CONFIRM (B5/B6): the company page prints +971 4 887 97 66, Waze lists 055 552 4237.
  phone: { display: "+971 4 887 97 66", href: "tel:+97148879766" },
  // CONFIRM (E8): only publish WhatsApp if the team monitors it. Set to null to hide everywhere.
  whatsapp: { display: "+971 55 552 4237", href: "https://wa.me/971555524237" } as
    | { display: string; href: string }
    | null,
  // CONFIRM (E3): separate inboxes for sales and service.
  email: {
    sales: "sales@loading-systems.ae",
    service: "service@loading-systems.ae",
  },
  // CONFIRM (F1/F2): after-hours route. Set a number here only once it is staffed.
  afterHoursLine: null as null | { display: string; href: string },

  address: {
    lines: ["Dubai South, Logistics District", "Dubai, United Arab Emirates"], // CONFIRM exact address
    locality: "Dubai",
    region: "Dubai",
    country: "AE",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Loading+Systems+Middle+East+Dubai+South",
    mapEmbed:
      "https://www.google.com/maps?q=Dubai+South+Logistics+District&output=embed",
  },

  // Source: Dubai listing (Waze). Shown as the real hours per F1.
  hours: [
    { days: "Monday – Friday", time: "09:00 – 17:00" },
    { days: "Saturday", time: "09:00 – 13:00" },
  ],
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
    url: "https://www.loadingsystems.com", // CONFIRM canonical group link (M1)
    bimUrl: "https://www.bimobject.com/en/loadingsystems", // CONFIRM (B7/M1)
    bimCount: 52,
  },

  social: {
    linkedin: "https://www.linkedin.com/company/loading-systems/", // CONFIRM (M2)
    youtube: "https://www.youtube.com/@loadingsystems", // CONFIRM (M2)
  },

  reviewed: "December 2026",
} as const;

export const NAV = [
  {
    label: "Products",
    href: "/products/",
    blurb: "Eight ranges for the complete loading bay.",
  },
  { label: "Markets", href: "/markets/", blurb: "Where our equipment works hardest." },
  { label: "Projects", href: "/projects/", blurb: "UAE and GCC references." },
  { label: "Service", href: "/service/", blurb: "Repairs, plans, parts and the app." },
  { label: "Resources", href: "/resources/", blurb: "Brochures, technical files and BIM." },
  { label: "About", href: "/about/", blurb: "Group strength, local presence." },
  { label: "Contact", href: "/contact/", blurb: "Quote, service request or a call." },
] as const;

export const EMIRATES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Umm Al Quwain",
  "Ras Al Khaimah",
  "Fujairah",
  "Outside the UAE (GCC)",
] as const;
