/**
 * Product taxonomy — mirrors the live UAE catalogue (www.loading-systems.com/en-ae/products,
 * checked 4 Dec 2026): same eight categories, same order, same slugs.
 *
 * Copy is condensed from the live category pages. `facts` holds only statements
 * that are published on those pages; numeric ratings, sizes and capacities are
 * NOT published there, so they are not shown here (D2). `liveUrl` links each
 * type to its existing detail page so no information is lost.
 */
import { IMG, type Img } from "./media";

export type ProductSlug =
  | "industrial-doors"
  | "dock-levellers"
  | "dock-shelters"
  | "dock-houses"
  | "protection-systems"
  | "lifting-platforms"
  | "controls"
  | "accessories";

export type ProductType = { name: string; text: string; liveUrl?: string; image?: Img };

export type Product = {
  slug: ProductSlug;
  name: string;
  /** One line for cards. */
  short: string;
  /** 1–2 sentence overview. */
  summary: string;
  /** Longer overview paragraphs (from the live page). */
  overview: string[];
  benefits: string[];
  types: ProductType[];
  /** Published statements, shown as a specification table: [label, value]. */
  facts: [string, string][];
  /** Industry slugs (see content.ts) where this range is typically applied. */
  applications: string[];
  image: Img;
  gallery: Img[];
  related: ProductSlug[];
  /** Available through the Dubai office. CONFIRM per range with Loading Systems ME. */
  uaeAvailability: "confirm";
  /** Search keywords for the catalogue filter. */
  keywords: string[];
};

const LIVE = "https://www.loading-systems.com/en-ae/products";

export const PRODUCTS: Product[] = [
  {
    slug: "industrial-doors",
    name: "Industrial doors",
    short: "Overhead, high-speed and fire doors, and industrial curtains.",
    summary:
      "Sectional overhead doors, high-speed doors, fire doors and industrial curtains, configured to the building and the process behind them.",
    overview: [
      "No two situations are the same and every operation is different. Loading Systems industrial doors are modular and configured for the building, so each opening gets the right design and options.",
      "Overhead doors seal the loading bay, high-speed doors separate internal zones without slowing traffic, and fire doors form a fire-resistant barrier between areas where hazardous materials are handled.",
    ],
    benefits: ["Completely modular", "Suitable for any building or process", "Durable and low maintenance", "Energy saving"],
    types: [
      { name: "Sectional overhead doors", text: "Panels follow the walls and roof as the door opens, freeing the space in front of and behind the door. Insulated barrier to the outdoor environment.", liveUrl: `${LIVE}/industrial-doors/overhead-doors`, image: IMG.doorsOverhead },
      { name: "High-speed doors", text: "Divide spaces into separate areas without slowing logistics. Flexible material; opens, closes and stops by detection.", liveUrl: `${LIVE}/industrial-doors/high-speed-doors`, image: IMG.doorsHighSpeed },
      { name: "High-speed sectional doors", text: "Sectional construction with high-speed operation for frequently used openings.", liveUrl: `${LIVE}/industrial-doors/high-speed-sectional-doors` },
      { name: "Fire doors", text: "A safe, fire-resistant barrier between two areas, helping to comply with fire regulations and insurance requirements.", liveUrl: `${LIVE}/industrial-doors/fire-doors`, image: IMG.doorsFire },
      { name: "Industrial curtains", text: "Flexible curtains to divide spaces inside the building.", liveUrl: `${LIVE}/industrial-doors/industrial-curtains` },
    ],
    facts: [
      ["Types", "Sectional overhead, high-speed, high-speed sectional, fire doors, industrial curtains"],
      ["High-speed door leaf thickness", "Between 1.3 and 30 mm (published)"],
      ["High-speed door use", "Internal; also suitable as an exterior door"],
      ["Construction", "Modular, configured per opening"],
    ],
    applications: ["cold-storage", "food-industry", "logistics", "pharmaceuticals", "manufacturers"],
    image: IMG.doorsHighSpeed,
    gallery: [IMG.doorsHighSpeed, IMG.doorsOverhead, IMG.doorsFire],
    related: ["dock-shelters", "controls", "dock-houses"],
    uaeAvailability: "confirm",
    keywords: ["sectional", "overhead", "high speed", "fire", "curtain", "door"],
  },
  {
    slug: "dock-levellers",
    name: "Dock levellers",
    short: "Swing lip, telescopic lip, combi and manual levellers.",
    summary:
      "Modular, durable dock levellers that bridge the height and distance between the warehouse floor and the vehicle, built to the site's requirements.",
    overview: [
      "Loading Systems has manufactured dock equipment for more than 50 years. That experience produced modular, durable dock levellers that can be built to specific requirements — from a single bay to large distribution centres, double-deck trailers or standard vehicles.",
      "All Loading Systems dock levellers are powder coated as standard. The hard top layer protects better against factors that affect coating quality than traditional spray painting.",
    ],
    benefits: ["Durable, long lifespan", "Low maintenance", "Optimum safety", "User-friendly", "Energy efficient"],
    types: [
      { name: "Swing lip dock leveller", text: "Appropriate for most warehousing sites where standard-size vehicles operate.", liveUrl: `${LIVE}/dock-levellers/swing-lip`, image: IMG.levSwing },
      { name: "Telescopic lip dock leveller", text: "Best suited where bigger reach and range are required.", liveUrl: `${LIVE}/dock-levellers/telescopic-lip`, image: IMG.levTele },
      { name: "Combi dock leveller", text: "For sites where both trailers and delivery vans are loaded and unloaded.", liveUrl: `${LIVE}/dock-levellers/trucks-and-vans`, image: IMG.levCombi },
      { name: "Manual dock leveller", text: "For situations that do not allow a traditional dock leveller.", liveUrl: `${LIVE}/dock-levellers/manual`, image: IMG.levManual },
      { name: "Stepped dock", text: "Leveller layout for stepped-frame loading bays.", liveUrl: `${LIVE}/dock-levellers/stepped-dock` },
    ],
    facts: [
      ["Types", "Swing lip, telescopic lip, combi (trucks and vans), manual, stepped dock"],
      ["Finish", "Powder coated as standard (since 2021)"],
      ["Build", "Modular; manufactured to project requirements"],
      ["Projects", "New build and refurbishment"],
    ],
    applications: ["logistics", "e-commerce", "retail", "food-industry", "automotive", "manufacturers"],
    image: IMG.levSwing,
    gallery: [IMG.levSwing, IMG.levTele, IMG.levCombi, IMG.levManual],
    related: ["dock-shelters", "controls", "protection-systems"],
    uaeAvailability: "confirm",
    keywords: ["leveller", "leveler", "swing lip", "telescopic", "ramp", "bridge"],
  },
  {
    slug: "dock-shelters",
    name: "Dock shelters",
    short: "Cushion, curtain, foam-core and inflatable shelters.",
    summary:
      "Shelters that seal the gap between vehicle and building, reducing energy loss and protecting goods and staff while the door is open.",
    overview: [
      "Each dock shelter has its own characteristics and is developed for a specific market. Using high-quality materials, Loading Systems offers durable, reliable and aesthetically attractive shelters.",
      "A dock shelter seals between the internal and external environment and helps reduce energy consumption. It protects goods and contributes to a better working atmosphere at the bay.",
    ],
    benefits: ["Durable, long lifespan", "Aesthetic design", "Reduced energy consumption", "Protects goods"],
    types: [
      { name: "Cushion dock shelter", text: "Best for vehicles with minimal differences in size, for example a dedicated fleet.", liveUrl: `${LIVE}/dock-shelters/cushion`, image: IMG.sheCushion },
      { name: "Curtain dock shelter", text: "For a wide variety of purposes and a wide variety of vehicle sizes.", liveUrl: `${LIVE}/dock-shelters/curtain`, image: IMG.sheCurtain },
      { name: "Curtain shelter with special foam core", text: "For container vehicles or vehicles that rise and lower over extreme distances.", liveUrl: `${LIVE}/dock-shelters/special-foam-core`, image: IMG.sheFoam },
      { name: "Inflatable dock shelter", text: "The most effective seal between vehicle and warehouse, especially where vehicle sizes vary significantly.", liveUrl: `${LIVE}/dock-shelters/inflatable`, image: IMG.sheInflatable },
      { name: "Van-Dock shelter", text: "Developed for the parcel industry's delivery vans.", liveUrl: `${LIVE}/dock-shelters/van-dock-shelter` },
    ],
    facts: [
      ["Types", "Cushion, curtain, curtain with special foam core, inflatable, Van-Dock"],
      ["Colours", "RAL colours selectable to match company branding (published on the Architect zone)"],
    ],
    applications: ["cold-storage", "food-industry", "logistics", "e-commerce", "pharmaceuticals"],
    image: IMG.sheInflatable,
    gallery: [IMG.sheInflatable, IMG.sheCurtain, IMG.sheCushion, IMG.sheFoam],
    related: ["dock-levellers", "dock-houses", "industrial-doors"],
    uaeAvailability: "confirm",
    keywords: ["shelter", "seal", "curtain", "cushion", "inflatable", "van dock"],
  },
  {
    slug: "dock-houses",
    name: "Dock houses",
    short: "The loading bay positioned in front of the building.",
    summary:
      "A dock house places the loading bay in front of the warehouse floor, keeping the floor free from obstacles. Any Loading Systems product can be installed in or around it.",
    overview: [
      "Dock houses are used to expand existing buildings, where internal space is limited, and in leased properties with building restrictions. They can be supplied at an angle, connected to each other, with extra insulating cladding and in a stepped layout.",
      "Separating the building from the dock equipment improves thermal insulation — important in temperature-controlled environments and where HACCP is a requirement.",
    ],
    benefits: ["Modular design", "Efficient use of internal space", "Easy to relocate", "HACCP solution", "Energy efficient", "For new, existing and leased buildings"],
    types: [
      { name: "ISO dock house", text: "ISO dock leveller with a sectional door that closes in front of the leveller — preferably with a stepped frame — for optimal insulation in cold stores.", image: IMG.dhIso },
      { name: "Stepped frame dock house", text: "Trailer doors are opened only after docking, preventing theft and contamination; allows docking at night.", image: IMG.dhStepped },
      { name: "Angled and connected layouts", text: "Dock houses set at an angle or connected to each other to suit the yard.", image: IMG.dh1 },
    ],
    facts: [
      ["Layouts", "Straight, angled, connected, stepped frame"],
      ["Options", "Extra insulating cladding"],
      ["Relocation", "Can be moved to another building or site"],
    ],
    applications: ["cold-storage", "food-industry", "pharmaceuticals", "logistics"],
    image: IMG.dhIso,
    gallery: [IMG.dhIso, IMG.dh1, IMG.dh2, IMG.dhStepped],
    related: ["dock-levellers", "dock-shelters", "industrial-doors"],
    uaeAvailability: "confirm",
    keywords: ["dock house", "pod", "external", "iso", "stepped"],
  },
  {
    slug: "protection-systems",
    name: "Protection systems",
    short: "Vehicle restraints, dock management and wheel chocks.",
    summary:
      "Systems that stop vehicles driving off or creeping away from the bay while loading is in progress — one of the main causes of serious loading-bay injuries.",
    overview: [
      "The area around the loading bay can be a dangerous working zone. Vehicles have been known to drive off or creep away from the bay while still being loaded, with serious consequences.",
      "Loading Systems protection systems range from fully automatic vehicle restraints to manual wheel chocks, for new installations and retrofits.",
    ],
    benefits: ["Safe loading and unloading", "Protects co-workers and goods", "Retrofit to existing bays"],
    types: [
      { name: "Vehicle restraint system", text: "Fully automatic restraint that prevents both drive-off and creeping, with its own control and built-in traffic light.", image: IMG.ctlVrs },
      { name: "Dock management system", text: "Developed with Traka to stop vehicles leaving before the dock doors are safely closed. Retrofits to existing controls; recognised by RoSPA as an effective accident-prevention solution." },
      { name: "Wheel chocks", text: "A manual alternative, in several models with or without sensors.", liveUrl: `${LIVE}/protection-systems/wheel-chocks`, image: IMG.protChock },
    ],
    facts: [
      ["Types", "Vehicle restraint system, dock management system, wheel chocks"],
      ["Vehicle restraint control", "Restrain/release, mutable alarm, built-in traffic light"],
      ["Dock management system", "Developed with Traka; recognised by RoSPA"],
    ],
    applications: ["logistics", "retail", "pharmaceuticals", "manufacturers", "aviation"],
    image: IMG.ctlVrs,
    gallery: [IMG.ctlVrs, IMG.protChock],
    related: ["controls", "accessories", "dock-levellers"],
    uaeAvailability: "confirm",
    keywords: ["vehicle restraint", "safety", "wheel chock", "drive-off", "traka"],
  },
  {
    slug: "lifting-platforms",
    name: "Lifting platforms",
    short: "Lifting tables, including double-deck trailer models.",
    summary:
      "Lifting platforms placed inside or in front of the warehouse floor — also in a dock house — to load vehicles where a dock leveller is not suitable.",
    overview: [
      "High-quality materials give platform stability and robustness. The hydraulic PowerPack is fully enclosed and protected, and maintenance-free roller bearings support a long lifespan.",
      "The modular design adapts to the site and can be fitted with segmented loading lips, safety fences and other options. Double-deck lifting tables reach both the vehicle bed and the upper deck of double-deck trailers.",
    ],
    benefits: ["Durable, long lifespan", "Optimum safety", "User-friendly", "Easy operation", "For double-deck trailers"],
    types: [
      { name: "Lifting platform", text: "Inside or in front of the building, with an intuitive control unit.", image: IMG.lp1 },
      { name: "Double-deck lifting table", text: "Reaches both decks of a double-deck trailer.", image: IMG.lp2 },
    ],
    facts: [
      ["Safety", "Complies with EN 1570 safety requirements (published)"],
      ["Drive", "Enclosed hydraulic PowerPack"],
      ["Options", "Segmented loading lips, safety fences"],
      ["Placement", "Inside, in front of the building, or in a dock house"],
    ],
    applications: ["retail", "logistics", "food-industry"],
    image: IMG.lp1,
    gallery: [IMG.lp1, IMG.lp2, IMG.lp3],
    related: ["dock-houses", "controls", "accessories"],
    uaeAvailability: "confirm",
    keywords: ["lifting table", "scissor", "platform", "double deck"],
  },
  {
    slug: "controls",
    name: "Controls",
    short: "CombiControl, door, leveller, shelter and restraint controls.",
    summary:
      "One panel for door, leveller and shelter: integrated controls save on installation and maintenance and enforce a safe operating sequence.",
    overview: [
      "Combining product operation into one control has aesthetic benefits and saves installation and maintenance costs, because only one power supply is required.",
      "Automatic sequence control programmes the optimum operating sequence to prevent damage. All controls include the Loading Systems Docking Assistant as standard, which indicates the distance between the vehicle and the bay.",
    ],
    benefits: ["Integrated operation", "Automatic sequence control", "Docking Assistant as standard", "One power supply"],
    types: [
      { name: "CombiControl", text: "Dock leveller, door and shelter control in one panel; vertical or horizontal.", image: IMG.ctlCombi },
      { name: "Industrial door controls", text: "Open, close and stop the door; modular, so operating options can be added.", image: IMG.ctlSequence },
      { name: "Dock leveller controls", text: "Each control is designed for one specific leveller: swing lip, telescopic lip or combi." },
      { name: "Dock shelter control", text: "Start/stop for the inflatable shelter blower; can be integrated into leveller controls and CombiControl." },
      { name: "Vehicle restraint control", text: "Restrain and release, mutable alarm and built-in traffic light.", image: IMG.ctlVrs },
    ],
    facts: [
      ["Panels", "CombiControl, door, leveller, shelter, vehicle restraint"],
      ["Standard", "Docking Assistant on all controls"],
      ["Sequence", "Programmable automatic sequence control"],
    ],
    applications: ["logistics", "e-commerce", "retail", "automotive", "food-industry"],
    image: IMG.ctlCombi,
    gallery: [IMG.ctlCombi, IMG.ctlSequence, IMG.ctlVrs],
    related: ["dock-levellers", "industrial-doors", "protection-systems"],
    uaeAvailability: "confirm",
    keywords: ["control panel", "combicontrol", "sequence", "docking assistant"],
  },
  {
    slug: "accessories",
    name: "Accessories",
    short: "Bumpers, guides, lights, bollards and seals.",
    summary:
      "Accessories inside and outside the building that prevent damage and accidents, raising safety and productivity at the bay.",
    overview: [
      "Dock levellers, shelters and doors make up the loading system. A complete range of accessories prevents damage and accidents during loading and unloading — increasing safety and productivity and saving money.",
    ],
    benefits: ["Prevents damage", "Prevents accidents", "Retrofit to existing bays"],
    types: [
      { name: "Dock bumpers", text: "Protect the building and the vehicle from damage.", image: IMG.accBumpers },
      { name: "Wheel guides", text: "Help vehicles dock exactly in the middle of the bay." },
      { name: "Traffic lights", text: "Increase safety on and around the loading bay.", image: IMG.accLights },
      { name: "Hurricane Fan Light", text: "Illuminates and ventilates truck trailers.", image: IMG.accFan },
      { name: "Dock lights", text: "Illuminate the inside of the trailer for safer loading." },
      { name: "Safety bollards and fences", text: "Protect walls, doors, machines and people around the bay.", image: IMG.accFence },
      { name: "Seals, plates, stairs and markings", text: "Tail lift seals, corner seals, dock number plates, dock stairs and road markings." },
    ],
    facts: [["Range", "Bumpers, wheel guides, safety bollards, traffic lights, Hurricane Fan Light, dock number plates, dock stairs, road markings, tail lift seal, corner seals, safety fences, dock lights"]],
    applications: ["logistics", "retail", "e-commerce", "manufacturers"],
    image: IMG.accLights,
    gallery: [IMG.accLights, IMG.accBumpers, IMG.accFan, IMG.accFence],
    related: ["protection-systems", "controls", "dock-levellers"],
    uaeAvailability: "confirm",
    keywords: ["bumper", "light", "guide", "bollard", "fan", "seal"],
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
