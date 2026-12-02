/**
 * Product ranges (C3). Copy is descriptive only: no numeric specifications
 * are published until they can be traced to a current, dated group datasheet
 * (D2). Standards are listed only once confirmed per product and market (D3).
 */

export type ProductSlug =
  | "dock-levellers"
  | "dock-shelters"
  | "dock-houses"
  | "industrial-doors"
  | "protection"
  | "lifting-platforms"
  | "controls"
  | "accessories";

export type Product = {
  slug: ProductSlug;
  no: string;
  name: string;
  short: string;
  summary: string;
  intro: string;
  variants: { name: string; text: string }[];
  features: string[];
  specs: { label: string; value: string }[];
  uae: string;
  related: ProductSlug[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "dock-levellers",
    no: "01",
    name: "Dock levellers",
    short: "Bridge the gap between dock and trailer.",
    summary:
      "Electro-hydraulic platforms that close the height and distance gap between the warehouse floor and the truck bed, so forklifts and pallet trucks cross safely in one movement.",
    intro:
      "The leveller is the working heart of the bay. Every pallet crosses it, so it is built for repetition: a steel deck, a lip that rests on the trailer bed and hydraulics that follow the truck as it is loaded.",
    variants: [
      { name: "Hinged lip", text: "A lip that swings out onto the trailer. Robust and simple for standard trailer fleets." },
      { name: "Telescopic lip", text: "A lip that slides out to the exact distance needed, for precise placement and mixed fleets." },
      { name: "Pit or front-of-dock", text: "Installed in a concrete pit, or mounted in front of the building where a pit is not possible." },
    ],
    features: [
      "Electro-hydraulic operation from a single control panel",
      "Self-levelling deck follows the trailer as weight changes",
      "Toe guards and emergency stop for operator safety",
      "Insulation options for temperature-controlled buildings",
      "Pairs with shelters, doors and controls into one interlocked bay",
    ],
    specs: [
      { label: "Lip type", value: "Hinged or telescopic" },
      { label: "Operation", value: "Electro-hydraulic" },
      { label: "Installation", value: "Pit-mounted or front-of-dock" },
      { label: "Capacity & sizes", value: "Selected per project from the current datasheet" },
    ],
    uae: "High-volume distribution in Dubai South runs on fast, repeatable turnarounds. Levellers are specified to the fleet that actually calls at the building.",
    related: ["dock-shelters", "controls", "protection"],
  },
  {
    slug: "dock-shelters",
    no: "02",
    name: "Dock shelters",
    short: "Seal the bay against heat, dust and air loss.",
    summary:
      "Flexible curtains and cushions that close around the back of the trailer, keeping conditioned air in and heat, dust and sand out while the door is open.",
    intro:
      "When the door opens, the building is exposed. A shelter seals the gap around the trailer so the cold chain holds and the climate inside stays stable.",
    variants: [
      { name: "Curtain shelter", text: "Flexible side and top curtains that close around a wide range of trailer sizes." },
      { name: "Cushion seal", text: "Compressible foam cushions for a tight seal on a consistent fleet." },
      { name: "Inflatable shelter", text: "Air-filled bags that inflate around the trailer for the highest sealing performance." },
    ],
    features: [
      "Reduces energy loss through an open door",
      "Keeps out dust, sand and insects",
      "Protects goods and staff from direct sun",
      "Durable fabrics for frequent docking",
      "Guidelines to help drivers align",
    ],
    specs: [
      { label: "Types", value: "Curtain, cushion or inflatable" },
      { label: "Frame", value: "Rigid or retractable" },
      { label: "Colour & sizes", value: "Selected per project from the current datasheet" },
    ],
    uae: "In UAE summers the gap around a trailer is where cooling is lost. Shelters are the simplest lever on energy and product temperature at the bay.",
    related: ["dock-houses", "dock-levellers", "industrial-doors"],
  },
  {
    slug: "dock-houses",
    no: "03",
    name: "Dock houses",
    short: "A complete loading bay, built outside the wall.",
    summary:
      "A self-contained steel structure that holds the leveller outside the building, so the door can close directly to the floor and the internal space stays free.",
    intro:
      "Where there is no pit, or the floor space inside is too valuable, a dock house moves the loading bay outside the building envelope. Door, leveller and shelter become one unit.",
    variants: [
      { name: "Straight dock house", text: "Square to the facade for standard bay layouts." },
      { name: "Angled dock house", text: "Set at an angle to fit tight yards and improve truck manoeuvring." },
    ],
    features: [
      "No pit required — ideal for existing buildings",
      "Door closes to the floor for a better seal",
      "Frees up internal floor space",
      "Cladding and insulation to match the building",
    ],
    specs: [
      { label: "Layouts", value: "Straight or angled" },
      { label: "Integration", value: "Leveller, shelter and door as one unit" },
      { label: "Dimensions", value: "Selected per project from the current datasheet" },
    ],
    uae: "Useful when converting or extending existing warehouses where breaking the floor for pits is not practical.",
    related: ["dock-levellers", "dock-shelters", "industrial-doors"],
  },
  {
    slug: "industrial-doors",
    no: "04",
    name: "Industrial doors",
    short: "Sectional and high-speed doors for every opening.",
    summary:
      "Insulated sectional doors for loading bays and high-speed doors for internal traffic, keeping temperature zones separate and traffic moving.",
    intro:
      "Doors decide how much of the building's climate leaves with every truck. Sectional doors seal the bay; high-speed doors open and close in moments between zones.",
    variants: [
      { name: "Sectional doors", text: "Insulated panels that lift vertically, with windows and wicket options." },
      { name: "High-speed doors", text: "Fast-acting fabric doors for frequent internal traffic and climate separation." },
    ],
    features: [
      "Insulated panels for temperature-controlled buildings",
      "Safety edges and photocells",
      "Manual or electric operation",
      "Interlocks with leveller and controls",
    ],
    specs: [
      { label: "Types", value: "Sectional and high-speed" },
      { label: "Operation", value: "Manual or electric" },
      { label: "Sizes & insulation", value: "Selected per project from the current datasheet" },
    ],
    uae: "In cold storage and food logistics, every second a door is open costs cooling. High-speed doors keep internal zones separated.",
    related: ["dock-shelters", "controls", "dock-houses"],
  },
  {
    slug: "protection",
    no: "05",
    name: "Protection",
    short: "Bumpers and fences that absorb the knocks.",
    summary:
      "Dock bumpers, wheel guides and protective fencing that absorb impacts from reversing trucks and forklifts, protecting the building and the equipment.",
    intro:
      "Every docking is a small collision. Protection takes the energy so the building, the leveller and the door do not.",
    variants: [
      { name: "Dock bumpers", text: "Rubber or steel-faced bumpers that absorb trailer impact." },
      { name: "Wheel guides", text: "Guide the truck straight into the bay." },
      { name: "Protective fencing", text: "Barriers and fences to protect doors, racking and people inside." },
    ],
    features: [
      "Protects walls, doors and levellers",
      "Reduces repair costs and downtime",
      "Improves driver alignment",
      "Replaceable wear parts",
    ],
    specs: [
      { label: "Types", value: "Bumpers, wheel guides, fencing" },
      { label: "Materials", value: "Rubber, steel-faced and steel" },
      { label: "Sizes", value: "Selected per project from the current datasheet" },
    ],
    uae: "Busy yards with mixed fleets mean more impacts. Protection is the low-cost part that saves the high-cost ones.",
    related: ["dock-levellers", "industrial-doors", "accessories"],
  },
  {
    slug: "lifting-platforms",
    no: "06",
    name: "Lifting platforms",
    short: "Load at any height, without a dock.",
    summary:
      "Scissor lift tables and loading platforms that raise goods to the truck bed where there is no dock, or handle vehicles of different heights at one position.",
    intro:
      "Not every building has a dock, and not every vehicle is a trailer. A lifting platform brings the floor to the vehicle.",
    variants: [
      { name: "Scissor lift tables", text: "Raise and lower loads between ground level and truck bed." },
      { name: "Loading platforms", text: "For vans, small trucks and buildings without a dock." },
    ],
    features: [
      "Serves vehicles of different heights",
      "Ideal for retail and urban delivery",
      "Safety rails and controls",
      "Indoor or outdoor installation",
    ],
    specs: [
      { label: "Types", value: "Scissor lift tables, loading platforms" },
      { label: "Installation", value: "Indoor or outdoor" },
      { label: "Capacity & heights", value: "Selected per project from the current datasheet" },
    ],
    uae: "Retail and last-mile operations in the UAE mix vans with trucks. A platform handles both at one point.",
    related: ["dock-levellers", "controls", "protection"],
  },
  {
    slug: "controls",
    no: "07",
    name: "Controls",
    short: "One panel. Every movement interlocked.",
    summary:
      "Control panels and traffic lights that interlock door, leveller and shelter, so the bay can only move in the safe sequence.",
    intro:
      "Most loading-bay accidents happen when something moves at the wrong time. Controls make the safe order the only order.",
    variants: [
      { name: "Combined control panels", text: "Door, leveller and shelter operated from one panel." },
      { name: "Traffic lights", text: "Red and green signals for the driver and the dock team." },
      { name: "Service app connection", text: "Panels prepared for the group Bluetooth service app." },
    ],
    features: [
      "Safe interlocked sequence",
      "Clear signals for drivers outside and staff inside",
      "Diagnostics to speed up service",
      "Prepared for the Loading Systems service app",
    ],
    specs: [
      { label: "Functions", value: "Door, leveller, shelter, lights" },
      { label: "Connectivity", value: "Bluetooth module for the service app" },
      { label: "Configurations", value: "Selected per project from the current datasheet" },
    ],
    uae: "Mixed-language teams and drivers benefit from signals everyone reads the same way.",
    related: ["dock-levellers", "industrial-doors", "accessories"],
  },
  {
    slug: "accessories",
    no: "08",
    name: "Accessories",
    short: "The details that complete the bay.",
    summary:
      "Dock lights, wheel chocks, guide lines, sensors and safety accessories that make every bay easier and safer to use.",
    intro:
      "Small parts, used thousands of times. Accessories finish the bay so it works in the dark, in the rain and at the end of a long shift.",
    variants: [
      { name: "Dock lights", text: "Light the inside of the trailer for safe loading." },
      { name: "Wheel chocks & restraints", text: "Stop the truck moving away during loading." },
      { name: "Sensors & guides", text: "Help drivers position and confirm the truck is in place." },
    ],
    features: [
      "Better visibility inside the trailer",
      "Prevents early drive-away",
      "Simple retrofits to existing bays",
      "Compatible with group controls",
    ],
    specs: [
      { label: "Range", value: "Lights, chocks, sensors, guides" },
      { label: "Fit", value: "New bays or retrofit" },
      { label: "Models", value: "Selected per project from the current datasheet" },
    ],
    uae: "Retrofit accessories are the fastest way to raise safety at an existing UAE bay.",
    related: ["controls", "protection", "dock-levellers"],
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
