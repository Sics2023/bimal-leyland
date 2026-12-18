// Vehicle catalogue. The data comes from the official Ashok Leyland website (see scripts/fetch-ashok-leyland.mjs,
// `npm run data:refresh`). Categories, ordering and the short copy below are ours.
//
// Page speed: this module is used on every page (menu, cards), so it only loads the small summary file
// (vehicles-lite.json). Full specifications live in "@/lib/vehicle-data" -- import that only from pages that need it.
import data from "@/data/vehicles-lite.json";

export type KeySpec = { label: string; value: string; unit: string };
export type Vehicle = {
  slug: string;
  name: string;
  category: CategoryKey;
  categoryLabel: string;
  segment: SegmentKey;
  sourceUrl: string;
  thumb: string;
  seoTitle: string;
  seoDescription: string;
  hero: { desktop: string; mobile: string }[];
  keySpecs: KeySpec[];
  brochure: string;
  priceFrom: number | null;
  variants: { name: string; priceLakh: number | null }[];
  highlightsHeading: string;
  highlights: { title: string; text: string; image: string }[];
  colors: { name: string; hex: string; image: string }[];
  specs: { group: string; rows: { label: string; value: string }[] }[];
  gallery: string[];
  applications: { images: string[]; items: string[] };
  testimonials: { quote: string; author: string; place: string; image: string }[];
};

export type SegmentKey = "trucks" | "construction" | "buses";
export type CategoryKey = "icv-trucks" | "haulage" | "tippers" | "tractors" | "buses";

/** What every page knows about a vehicle (see scripts/build-vehicle-index.mjs). */
export type VehicleFacts = Record<"payload" | "gvw" | "seats" | "power" | "torque", string | null>;
export type VehicleSummary = Pick<
  Vehicle,
  | "slug"
  | "name"
  | "category"
  | "categoryLabel"
  | "segment"
  | "thumb"
  | "priceFrom"
  | "keySpecs"
  | "variants"
> & {
  card: string;
  hero0: Vehicle["hero"][number] | null;
  images: string[];
  facts: VehicleFacts;
};

export const VEHICLES = (data as { vehicles: VehicleSummary[] }).vehicles;
export const DATA_FETCHED_AT = (data as { fetchedAt: string }).fetchedAt;

export const SEGMENTS: {
  key: SegmentKey;
  label: string;
  path: string;
  blurb: string;
  tagline: string;
}[] = [
  {
    key: "trucks",
    label: "Trucks",
    path: "/trucks",
    tagline: "Built to move the economy",
    blurb:
      "ICV trucks, multi-axle haulage (MAV) and tractor-trailers — from 9 to 55 tonnes, on the modular AVTR platform and the proven H-series engines.",
  },
  {
    key: "construction",
    label: "Tippers & Construction",
    path: "/tippers",
    tagline: "Built for the toughest sites",
    blurb:
      "Tippers from 6x4 to 10x4, transit mixers and boom pumps — built for quarries, mines and construction sites.",
  },
  {
    key: "buses",
    label: "Buses",
    path: "/buses",
    tagline: "Every route, every rider",
    blurb:
      "School, staff, city and intercity coaches — Sunshine, Oyster, Lynx, Viking, Cheetah and the Garud range.",
  },
];

export const CATEGORIES: {
  key: CategoryKey;
  label: string;
  short: string;
  segment: SegmentKey;
  blurb: string;
}[] = [
  {
    key: "icv-trucks",
    label: "ICV Trucks",
    short: "ICV Trucks",
    segment: "trucks",
    blurb: "Partner Super, ecomet STAR, BOSS, ICV tippers",
  },
  {
    key: "haulage",
    label: "Haulage Trucks (MAV)",
    short: "Haulage / MAV",
    segment: "trucks",
    blurb: "AVTR multi-axle haulage, 19 – 49 T",
  },
  {
    key: "tippers",
    label: "Tippers & Transit Mixers",
    short: "Tippers & Mixers",
    segment: "construction",
    blurb: "Tippers, transit mixers, boom pumps",
  },
  {
    key: "tractors",
    label: "Tractor Trailers",
    short: "Tractors",
    segment: "trucks",
    blurb: "AVTR tractors, 40 – 55 T GCW",
  },
  {
    key: "buses",
    label: "Buses",
    short: "Buses",
    segment: "buses",
    blurb: "School, staff, city and coach",
  },
];

export const vehicleBySlug = (slug: string) => VEHICLES.find((v) => v.slug === slug);
export const vehiclesIn = (category: CategoryKey) =>
  VEHICLES.filter((v) => v.category === category);
export const vehiclesInSegment = (segment: SegmentKey) =>
  VEHICLES.filter((v) => v.segment === segment);
export const categoryOf = (key: CategoryKey) => CATEGORIES.find((c) => c.key === key)!;
export const segmentOf = (key: SegmentKey) => SEGMENTS.find((s) => s.key === key)!;
export const vehiclePath = (v: Pick<Vehicle, "slug">) => `/vehicles/${v.slug}`;

/** Best picture for cards: first hero banner (wide, high quality), else a gallery photo, else the menu thumbnail. */
export const cardImage = (v: VehicleSummary | Vehicle) =>
  "card" in v ? v.card : v.hero[0]?.desktop || v.gallery[0] || v.thumb;

/** Featured on the home page. */
export const FEATURED_SLUGS = [
  "boss",
  "avtr-4525h-dtla",
  "10x2-tipper",
  "transit-mixers",
  "oyster",
  "ecomet-star",
  "tractor-6x4-with-3-axle-trailer",
  "viking",
];
export const FEATURED = FEATURED_SLUGS.map(vehicleBySlug).filter(Boolean) as VehicleSummary[];

export function priceRange(vs: Pick<Vehicle, "priceFrom">[]) {
  const p = vs.map((v) => v.priceFrom).filter((n): n is number => n != null);
  return p.length ? { min: Math.min(...p), max: Math.max(...p) } : null;
}
