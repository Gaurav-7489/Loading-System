import type { ProductSlug } from "./products";
import { IMG, type Img } from "./media";
import { PARDOT, SITE } from "./site";

/* ------------------------------------------------------------- Industries */

export type Industry = {
  slug: string;
  name: string;
  line: string;
  challenge: string;
  points: string[];
  products: ProductSlug[];
  image?: Img;
  /** Existing live page (kept as the reference while content migrates). */
  liveUrl: string;
};

const MS = "https://www.loading-systems.com/en-ae/markets-solutions";

/** Same nine industries and slugs as the live /en-ae/markets-solutions filter. */
export const INDUSTRIES: Industry[] = [
  {
    slug: "logistics",
    name: "Logistics",
    line: "Fast, safe and energy-efficient distribution.",
    challenge:
      "Goods must move from A to B quickly and safely. For new distribution centres, regulations and the people using the building shape the design; for existing buildings, equipment must keep the process moving.",
    points: ["Throughput-focused bay design", "Vehicle restraints and interlocked controls", "Planned maintenance to protect uptime"],
    products: ["dock-levellers", "dock-shelters", "industrial-doors", "protection-systems", "controls"],
    image: IMG.logistics2,
    liveUrl: `${MS}/logistics`,
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    line: "Vans and trailers at the same fulfilment centre.",
    challenge: "Fulfilment and parcel operations mix delivery vans with trailers and handle peaks without slowing the yard.",
    points: ["Combi levellers for trucks and vans", "Van-Dock shelter for the parcel industry", "High-speed doors between zones"],
    products: ["dock-levellers", "dock-shelters", "industrial-doors", "accessories"],
    liveUrl: `${MS}/e-commerce`,
  },
  {
    slug: "cold-storage",
    name: "Cold storage",
    line: "Climate control from −35 to +35 °C.",
    challenge:
      "Refrigeration and freezer units depend on climate control across zones. Equipment has to cope with large temperature differences without interrupting logistics.",
    points: ["ISO dock houses and stepped frames", "Inflatable shelters for the tightest seal", "High-speed doors between temperature zones"],
    products: ["industrial-doors", "dock-houses", "dock-shelters", "dock-levellers"],
    image: IMG.coldStorage,
    liveUrl: `${MS}/cold-storage`,
  },
  {
    slug: "food-industry",
    name: "Food industry",
    line: "Hygiene and temperature at every handover.",
    challenge: "Food logistics combines cold chain, hygiene requirements and HACCP at the loading bay.",
    points: ["Dock houses as a HACCP solution", "Sealed, insulated bays", "High-speed doors between hygiene zones"],
    products: ["dock-houses", "dock-shelters", "industrial-doors", "dock-levellers"],
    liveUrl: `${MS}/food-industry`,
  },
  {
    slug: "pharmaceuticals",
    name: "Pharmaceuticals",
    line: "Controlled environments and safe loading.",
    challenge: "Pharmaceutical distribution needs controlled environments and strict safety at every bay.",
    points: ["Vehicle restraints at every bay", "Sealed shelters and insulated doors", "Dock houses for controlled zones"],
    products: ["dock-levellers", "dock-shelters", "industrial-doors", "protection-systems"],
    liveUrl: `${MS}/pharmaceuticals`,
  },
  {
    slug: "retail",
    name: "Retail",
    line: "From distribution centre to store.",
    challenge: "Retail groups depend on their loading bays across large operations, project after project.",
    points: ["High-volume distribution bays", "Lifting platforms where there is no dock", "Protection for busy yards"],
    products: ["dock-levellers", "dock-shelters", "industrial-doors", "lifting-platforms", "accessories"],
    image: IMG.dockRow,
    liveUrl: `${MS}/retail`,
  },
  {
    slug: "manufacturers",
    name: "Manufacturers",
    line: "Bays that keep production supplied.",
    challenge: "Manufacturing plants need reliable bays for inbound parts and outbound finished goods.",
    points: ["Complete bays from one supplier", "Vehicle restraints for added safety", "Fire doors where materials require it"],
    products: ["dock-levellers", "industrial-doors", "dock-shelters", "protection-systems"],
    liveUrl: `${MS}/manufacturers`,
  },
  {
    slug: "automotive",
    name: "Automotive",
    line: "Parts on time, every time.",
    challenge: "Just-in-time supply chains need bays that never become the bottleneck.",
    points: ["Reliable, serviced equipment", "Controls with sequence logic", "Protection for heavy traffic"],
    products: ["dock-levellers", "controls", "protection-systems", "industrial-doors"],
    liveUrl: `${MS}/automotive`,
  },
  {
    slug: "aviation",
    name: "Aviation",
    line: "Air freight hubs and hangars.",
    challenge: "Air freight hubs handle high volumes under time pressure, with safety at every bay.",
    points: ["Vehicle restraint systems", "Large industrial doors", "Bays for vans and trucks"],
    products: ["protection-systems", "industrial-doors", "dock-levellers"],
    liveUrl: `${MS}/aviation`,
  },
];

export const getIndustry = (slug: string) => INDUSTRIES.find((m) => m.slug === slug);

/* --------------------------------------------------------- Customer stories */

export type Story = {
  slug: string;
  customer: string;
  industry: string; // Industry slug
  /** "uae" = project in the UAE. "international" = group reference outside the region. */
  scope: "uae" | "international";
  location: string;
  headline: string;
  summary: string;
  products: ProductSlug[];
  facts: [string, string][];
  source: string;
  liveUrl?: string;
};

export const STORIES: Story[] = [
  {
    slug: "ikea-dubai-south",
    customer: "IKEA",
    industry: "retail",
    scope: "uae",
    location: "Dubai South, UAE",
    headline: "134 dock openings for a regional distribution centre",
    summary:
      "A regional distribution centre in Dubai South, equipped by the Loading Systems group with 134 dock openings to serve IKEA stores across the region.",
    products: ["dock-levellers", "dock-shelters", "industrial-doors"], // CONFIRM exact scope (D5)
    facts: [
      ["Dock openings", "134"],
      ["Location", "Dubai South"],
      ["Opened", "2015 — CONFIRM"],
    ],
    source: "Loading Systems group case study; opening reported by Gulf Times and RetailME. CONFIRM permission to name (D6).",
  },
  {
    slug: "dhl",
    customer: "DHL",
    industry: "logistics",
    scope: "international",
    location: "Belgium · Czech Republic · Germany · Vietnam",
    headline: "Logistics centres on three continents",
    summary:
      "Over 60 vehicle restraint systems at DHL's European air freight hub near Brussels; more than 200 bays for vans and trucks in the Czech Republic; complete bays near Chemnitz, Germany; and 21 complete bays in Vietnam.",
    products: ["protection-systems", "dock-levellers", "industrial-doors", "dock-shelters"],
    facts: [
      ["Belgium", "60+ vehicle restraint systems"],
      ["Czech Republic", "200+ loading bays"],
      ["Germany", "8 complete bays + 35 van bays"],
      ["Vietnam", "21 complete bays"],
    ],
    source: "Live customer story",
    liveUrl: `${MS}/logistics/dhl`,
  },
  {
    slug: "bolcom",
    customer: "Bol.com",
    industry: "e-commerce",
    scope: "international",
    location: "Waalwijk, Netherlands",
    headline: "ISO docks for a BREEAM-NL “Excellent” fulfilment centre",
    summary:
      "A 50,000 m² fulfilment centre fitted with ISO docks: curtain shelters with special foam core, telescopic lip levellers and sectional doors closing in front of the leveller, supporting BREEAM-NL “Excellent” certification.",
    products: ["dock-shelters", "dock-levellers", "industrial-doors", "dock-houses"],
    facts: [
      ["Building", "50,000 m²"],
      ["Certification", "BREEAM-NL Excellent"],
    ],
    source: "Live customer story",
    liveUrl: `${MS}/e-commerce/bolcom`,
  },
  {
    slug: "alcon",
    customer: "Alcon",
    industry: "pharmaceuticals",
    scope: "international",
    location: "Bornem, Belgium",
    headline: "Vehicle restraints at every bay",
    summary:
      "Eye-care medicines shipped across western and central Europe are loaded with swing lip levellers, sectional doors and curtain shelters, with vehicle restraint systems at all bays.",
    products: ["dock-levellers", "industrial-doors", "dock-shelters", "protection-systems"],
    facts: [["Safety", "Vehicle restraints at all bays"]],
    source: "Live customer story",
    liveUrl: `${MS}/pharmaceuticals/alcon`,
  },
  {
    slug: "tigar-tyres",
    customer: "Tigar Tyres",
    industry: "manufacturers",
    scope: "international",
    location: "Serbia",
    headline: "A tyre plant fully equipped with Loading Systems bays",
    summary:
      "Michelin's Tigar Tyres plant, employing over 2,200 people, uses swing lip levellers, sectional doors and curtain shelters at every bay, with vehicle restraints at two bays.",
    products: ["dock-levellers", "industrial-doors", "dock-shelters", "protection-systems"],
    facts: [["Employees", "2,200+"]],
    source: "Live customer story",
    liveUrl: `${MS}/manufacturers/tigar-tyres`,
  },
  {
    slug: "ici-paris-xl",
    customer: "ICI Paris XL",
    industry: "retail",
    scope: "international",
    location: "Vilvoorde, Belgium",
    headline: "Ten bays and six added vehicle restraints",
    summary:
      "The headquarters and distribution centre has ten bays with swing lip levellers, curtain shelters and sectional doors, dock number plates, and six vehicle restraint systems added later.",
    products: ["dock-levellers", "dock-shelters", "industrial-doors", "protection-systems", "accessories"],
    facts: [
      ["Loading bays", "10"],
      ["Vehicle restraints", "6 (retrofit)"],
    ],
    source: "Live customer story",
    liveUrl: `${MS}/retail/ici-paris-xl`,
  },
];

export const getStory = (slug: string) => STORIES.find((s) => s.slug === slug);

/* ----------------------------------------------------------------- Insights */

export type Insight = { title: string; date: string; kind: "News" | "Blog"; href: string; excerpt: string; image?: Img };

/**
 * Articles published on the live UAE site, with their original dates (DD/MM/YYYY
 * on the live site). They are presented as Insights, never as "latest news".
 * The 02/12/2025 Easilift (UK) item is excluded: it concerns the UK business.
 */
export const INSIGHTS: Insight[] = [
  {
    title: "Help, a fault on your industrial door. This is how you prevent downtime!",
    date: "2022-04-13",
    kind: "Blog",
    href: "https://www.loading-systems.com/en-ae/blog/help-a-fault-on-your-industrial-door-this-is-how-you-prevent-downtime",
    excerpt: "A door that does not work provides no benefit. How to prevent breakdowns and keep the bay running.",
    image: IMG.insightFault,
  },
  {
    title: "Just how efficient and complete a solution can our high speed doors be for your business?",
    date: "2021-10-29",
    kind: "News",
    href: "https://www.loading-systems.com/en-ae/news/just-how-efficient-and-complete-a-solution-can-our-high-speed-doors-be-for-your-business",
    excerpt: "What to weigh when specifying industrial doors: lifespan, speed, insulation and safety.",
    image: IMG.insightHsd,
  },
  {
    title: "Our innovations in industrial doors that could greatly bolster loading bay efficiency",
    date: "2021-08-31",
    kind: "News",
    href: "https://www.loading-systems.com/en-ae/news/our-innovations-in-industrial-doors-that-could-greatly-bolster-loading-bay-efficiency",
    excerpt: "Operational priorities to consider when investing in new industrial doors.",
  },
  {
    title: "Introduction of powder coating for dock levellers",
    date: "2021-01-29",
    kind: "News",
    href: "https://www.loading-systems.com/en-ae/news/introduction-of-powder-coating-for-dock-levellers",
    excerpt: "From 2021, all Loading Systems dock levellers are supplied powder coated.",
    image: IMG.insightPowder,
  },
];

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/* ---------------------------------------------------------------- Resources */

export type Resource = {
  title: string;
  type: "Brochure" | "BIM / CAD" | "Whitepaper" | "Product information" | "Advice";
  product?: ProductSlug;
  format: string;
  access: "Direct" | "Form" | "External";
  href: string;
  note?: string;
};

/**
 * Only resources that exist on the live site today. No PDF datasheets are
 * published on the live UAE pages; CONFIRM (B7/D2): group to supply current,
 * dated brochures, datasheets, CAD drawings and certificates as direct files.
 */
export const RESOURCES: Resource[] = [
  { title: "BIM object library", type: "BIM / CAD", format: "Revit, IFC and more via BIMobject", access: "External", href: SITE.group.bimUrl, note: "All product ranges" },
  { title: "Product brochure", type: "Brochure", format: "PDF (sent after a short form)", access: "Form", href: PARDOT.brochure },
  { title: "Loading bay safety whitepaper", type: "Whitepaper", format: "PDF (sent after a short form)", access: "Form", href: PARDOT.whitepaper },
  { title: "Non-binding expert advice for architects", type: "Advice", format: "Contact form", access: "Form", href: "/contact-us/?enquiry=advice#enquiry" },
  ...(["industrial-doors", "dock-levellers", "dock-shelters", "dock-houses", "protection-systems", "lifting-platforms", "controls", "accessories"] as ProductSlug[]).map(
    (slug): Resource => ({
      title: `${slug.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase())} — product information`,
      type: "Product information",
      product: slug,
      format: "Web page",
      access: "Direct",
      href: `/products/${slug}/`,
    }),
  ),
];

/* ---------------------------------------------------------------------- FAQ */

export const FAQ = [
  {
    q: "Which products do you supply in the UAE?",
    a: "The Loading Systems catalogue: industrial doors, dock levellers, dock shelters, dock houses, protection systems, lifting platforms, controls and accessories. Tell us about your building and we will recommend the right combination and confirm availability.",
  },
  {
    q: "Do you only work in Dubai?",
    a: "Our office is in Dubai South. Choose your country and emirate on the enquiry form so it is routed correctly. For projects elsewhere in the region, contact us and we will confirm how we can support you.",
  },
  {
    q: "What should I do if a dock leveller or door breaks down?",
    a: "Call the Dubai office or send a service request with the site, equipment and a description of the fault. The more we know before we call back, the faster we can help.",
  },
  {
    q: "Can I get BIM objects and technical drawings?",
    a: "Yes. The Loading Systems BIM library is available from the Architects & BIM page. For drawings or advice on a specific project, use the architect enquiry.",
  },
  {
    q: "Do you offer maintenance and modernisation?",
    a: "Loading Systems offers maintenance, repairs and modernisation & upgrades. Ask us which service agreements are available for your site in the UAE.",
  },
];
