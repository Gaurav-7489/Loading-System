import type { ProductSlug } from "./products";

/* ---------------------------------------------------------------- Markets */

export type Market = {
  slug: string;
  name: string;
  line: string;
  challenge: string;
  points: string[];
  products: ProductSlug[];
  /** "uae" = public UAE proof exists. "candidate" = needs Dubai approval (C4). */
  proof: "uae" | "candidate";
};

export const MARKETS: Market[] = [
  {
    slug: "logistics",
    name: "Logistics",
    line: "Distribution centres that never stop.",
    challenge:
      "Dubai's industrial and logistics market is growing fast, and every extra truck per hour depends on bays that turn around quickly and safely.",
    points: ["Fast, repeatable docking cycles", "Interlocked bays that reduce incidents", "Planned service to protect uptime"],
    products: ["dock-levellers", "dock-shelters", "controls", "protection"],
    proof: "uae",
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    line: "Peaks, returns and more trucks per hour.",
    challenge: "Fulfilment volumes spike around sales events. Bays must handle vans and trailers without slowing the yard.",
    points: ["Mixed fleets at one bay", "Lifting platforms for vans", "Fast internal doors between zones"],
    products: ["dock-levellers", "lifting-platforms", "industrial-doors", "accessories"],
    proof: "candidate",
  },
  {
    slug: "cold-storage",
    name: "Cold storage",
    line: "Hold the cold chain at the door.",
    challenge: "In a hot climate, the loading bay is where temperature control is won or lost.",
    points: ["Insulated levellers and doors", "Inflatable shelters for the tightest seal", "Dock houses so doors close to the floor"],
    products: ["dock-shelters", "dock-houses", "industrial-doors", "dock-levellers"],
    proof: "candidate",
  },
  {
    slug: "retail",
    name: "Retail",
    line: "From distribution centre to store.",
    challenge: "Retail distribution handles high volumes on tight schedules, with store deliveries that often lack a dock.",
    points: ["High-volume distribution bays", "Platforms for store deliveries", "Durable protection for busy yards"],
    products: ["dock-levellers", "dock-shelters", "lifting-platforms", "protection"],
    proof: "uae",
  },
  {
    slug: "food",
    name: "Food",
    line: "Hygiene and temperature, every delivery.",
    challenge: "Food logistics combines cold chain, hygiene and traceability at every handover.",
    points: ["Sealed, insulated bays", "High-speed doors between hygiene zones", "Easy-clean surfaces"],
    products: ["dock-shelters", "industrial-doors", "dock-levellers"],
    proof: "candidate",
  },
  {
    slug: "automotive",
    name: "Automotive",
    line: "Parts on time, every time.",
    challenge: "Just-in-time supply chains need bays that do not become the bottleneck.",
    points: ["Reliable, serviced equipment", "Controls with diagnostics", "Protection for heavy traffic"],
    products: ["dock-levellers", "controls", "protection"],
    proof: "candidate",
  },
];

/* --------------------------------------------------------------- Projects */

export type Project = {
  slug: string;
  name: string;
  client: string;
  location: string;
  country: "UAE" | "GCC";
  markets: string[];
  year: string;
  headline: { value: number; label: string };
  scope: string[];
  summary: string;
  source: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "ikea-dubai-south",
    name: "IKEA Dubai South distribution centre",
    client: "IKEA",
    location: "Dubai South, Dubai",
    country: "UAE",
    markets: ["retail", "logistics"],
    year: "2015", // CONFIRM year and local scope (D5)
    headline: { value: 134, label: "dock openings" },
    scope: ["Dock levellers", "Dock shelters", "Industrial doors"], // CONFIRM exact scope
    summary:
      "A regional distribution centre in Dubai South, equipped by the Loading Systems group with 134 dock openings to serve IKEA's stores across the region.",
    source: "Loading Systems group case study; opening reported by Gulf Times and RetailME.",
  },
];

/* -------------------------------------------------------------- Resources */

export type Resource = {
  title: string;
  type: "Brochure" | "Technical file" | "BIM object" | "Certificate";
  product?: ProductSlug;
  format: string;
  version: string;
  href: string;
};

// CONFIRM (B7/D2): group to supply current, dated files and canonical links.
export const RESOURCES: Resource[] = [
  { title: "Loading Systems product overview", type: "Brochure", format: "PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
  { title: "Dock levellers brochure", type: "Brochure", product: "dock-levellers", format: "PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
  { title: "Dock shelters brochure", type: "Brochure", product: "dock-shelters", format: "PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
  { title: "Industrial doors brochure", type: "Brochure", product: "industrial-doors", format: "PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
  { title: "Dock leveller datasheets", type: "Technical file", product: "dock-levellers", format: "PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
  { title: "Dock house drawings", type: "Technical file", product: "dock-houses", format: "DWG / PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
  { title: "Lifting platform datasheets", type: "Technical file", product: "lifting-platforms", format: "PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
  { title: "Control panel manuals", type: "Technical file", product: "controls", format: "PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
  { title: "BIM library — 52 products", type: "BIM object", format: "Revit / IFC", version: "Group library", href: "https://www.bimobject.com/en/loadingsystems" },
  { title: "Quality management certificate", type: "Certificate", format: "PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
  { title: "CE declarations of conformity", type: "Certificate", format: "PDF", version: "Awaiting current edition", href: "/contact/?type=documents" },
];

/* ---------------------------------------------------------- Journey / FAQ */

export const JOURNEY = [
  { no: "01", title: "Specify", text: "Consultants get approved drawings, BIM objects and datasheets — and a named contact in Dubai.", tag: "Resources" , href: "/resources/" },
  { no: "02", title: "Enquire", text: "Tell us the emirate, the products and the timeline. Your enquiry reaches the Dubai team first.", tag: "Contact", href: "/contact/" },
  { no: "03", title: "Install", text: "Equipment is fitted, commissioned and handed over as one interlocked bay.", tag: "Projects", href: "/projects/" },
  { no: "04", title: "Service", text: "Inspections, repairs and parts — with a clear route when something breaks.", tag: "Service", href: "/service/" },
  { no: "05", title: "Renew", text: "Service agreements and modernisation keep the bay working for years.", tag: "Service plans", href: "/service/#plans" },
] as const;

export const FAQ = [
  {
    q: "Which products do you supply in the UAE?",
    a: "The full Loading Systems range: dock levellers, dock shelters, dock houses, industrial doors, protection, lifting platforms, controls and accessories. Tell us about your building and we will recommend the right combination.",
  },
  {
    q: "Do you only work in Dubai?",
    a: "Our office is in Dubai South. Select your emirate on the enquiry form so we can route it correctly. For projects elsewhere in the GCC, contact us and we will confirm how we can support you.",
  },
  {
    q: "What should I do if a dock leveller or door breaks down?",
    a: "Call the office or send a service request marked urgent with the site, equipment and a photo of the fault. The more we know before we call back, the faster we can help.",
  },
  {
    q: "Can I get BIM objects and technical drawings?",
    a: "Yes. The group BIM library holds 52 products. Datasheets and drawings are available from the Resources section or on request.",
  },
  {
    q: "Do you offer service agreements?",
    a: "Loading Systems offers planned maintenance and inspection agreements. Ask us which plans are available for your site in the UAE.",
  },
];
