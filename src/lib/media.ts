/**
 * Image registry. Files in /public/images are optimised WebP derivatives of
 * imagery published on the live Loading Systems site (cdn.loading-systems.com).
 * CONFIRM: supply high-resolution originals and UAE installation photography.
 */
export type Img = {
  /** Path without width suffix, e.g. "/images/products/dock-levellers-swing". */
  base: string;
  /** Available widths (files are `${base}-${w}.webp`). */
  widths: number[];
  /** Intrinsic ratio of the largest file. */
  w: number;
  h: number;
  alt: string;
  /** "contain" for product renders on white, "cover" for photography. */
  fit: "contain" | "cover";
};

const img = (base: string, widths: number[], w: number, h: number, alt: string, fit: Img["fit"] = "cover"): Img => ({
  base: `/images/${base}`,
  widths,
  w,
  h,
  alt,
  fit,
});

export const IMG = {
  hero: img("site/hero", [768, 1280], 1280, 705, "Row of loading bays with sectional doors and dock shelters at a distribution centre"),
  heroPortrait: img("site/hero-portrait", [420, 750], 750, 1334, "Loading bays at a distribution centre"),
  dockRow: img("site/dock-row", [295], 295, 350, "Loading bays with dock shelters and sectional overhead doors"),
  warehouse: img("site/warehouse-interior", [319], 319, 386, "Warehouse interior with sectional overhead doors along the loading wall"),
  coldStorage: img("site/cold-storage", [350], 350, 234, "Cold-storage loading area with high-speed doors"),
  logistics1: img("site/logistics-1", [350], 350, 263, "Curtain dock shelter and traffic light at a logistics loading bay"),
  logistics2: img("site/logistics-2", [350], 350, 197, "Trucks docked at a logistics distribution centre"),

  levSwing: img("products/dock-levellers-swing", [480, 960], 960, 960, "Swing lip dock leveller", "contain"),
  levTele: img("products/dock-levellers-telescopic", [480, 960], 960, 960, "Telescopic lip dock leveller", "contain"),
  levCombi: img("products/dock-levellers-combi", [480, 960], 960, 960, "Combi dock leveller for trailers and delivery vans", "contain"),
  levManual: img("products/dock-levellers-manual", [480, 960], 960, 960, "Manual dock leveller", "contain"),
  sheInflatable: img("products/dock-shelters-inflatable", [480, 960], 960, 780, "Inflatable dock shelter", "contain"),
  sheCushion: img("products/dock-shelters-cushion", [431], 431, 350, "Cushion dock shelter", "contain"),
  sheCurtain: img("products/dock-shelters-curtain", [431], 431, 350, "Curtain dock shelter", "contain"),
  sheFoam: img("products/dock-shelters-foam", [431], 431, 350, "Curtain dock shelter with special foam core", "contain"),
  dhIso: img("products/dock-houses-iso", [350], 350, 350, "ISO dock house with sectional overhead door", "contain"),
  dh1: img("products/dock-houses-1", [350], 350, 350, "Dock house with docked trailer"),
  dh2: img("products/dock-houses-2", [350], 350, 350, "Dock house structure in front of the building"),
  dhStepped: img("products/dock-houses-stepped", [350], 350, 350, "Stepped frame dock house"),
  doorsHighSpeed: img("products/industrial-doors-high-speed", [480, 793], 793, 704, "High-speed door in a temperature-controlled warehouse"),
  doorsFire: img("products/industrial-doors-fire", [480, 912], 912, 810, "Fire door installation"),
  doorsOverhead: img("products/industrial-doors-overhead", [480, 500], 500, 470, "Sectional overhead doors along a loading wall"),
  protChock: img("products/protection-wheel-chock", [350], 350, 280, "Steel wheel chock", "contain"),
  ctlVrs: img("products/controls-vehicle-restraint", [350], 350, 504, "Vehicle restraint control panel with built-in traffic light"),
  lp1: img("products/lifting-platforms-1", [480, 960], 960, 960, "Lifting platform raising a pallet to trailer height", "contain"),
  lp2: img("products/lifting-platforms-2", [480, 960], 960, 960, "Lifting platform with safety fence", "contain"),
  lp3: img("products/lifting-platforms-3", [480, 960], 960, 960, "Lifting platform in front of a loading door", "contain"),
  ctlCombi: img("products/controls-combicontrol", [350], 350, 350, "CombiControl panel for door, leveller and shelter"),
  ctlSequence: img("products/controls-sequence", [350], 350, 350, "Control panel with automatic sequence control"),
  accLights: img("products/accessories-traffic-lights", [349], 349, 262, "Loading bay traffic lights", "contain"),
  accBumpers: img("products/accessories-bumpers", [480, 539], 539, 404, "Dock bumpers", "contain"),
  accFan: img("products/accessories-fan-light", [349], 349, 262, "Hurricane Fan Light for trailers", "contain"),
  accFence: img("products/accessories-fence", [349], 349, 262, "Safety fence", "contain"),

  insightHsd: img("insights/high-speed-doors", [255], 255, 346, "High-speed door"),
  insightFault: img("insights/door-fault", [350], 350, 450, "Industrial door at a loading bay"),
  insightPowder: img("insights/powder-coating", [255], 255, 346, "Powder-coated dock leveller"),
} satisfies Record<string, Img>;
