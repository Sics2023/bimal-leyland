// Vehicle catalogue. The data comes from the official Ashok Leyland website (see scripts/fetch-ashok-leyland.mjs,
// `npm run data:refresh`). Categories, ordering and the short copy below are ours.
import data from "@/data/vehicles.json";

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

export type SegmentKey = "trucks" | "buses" | "lcv";
export type CategoryKey =
  | "icv-trucks"
  | "haulage"
  | "tippers"
  | "tractors"
  | "buses"
  | "small-commercial"
  | "lcv-goods"
  | "lcv-passenger";

export const VEHICLES = (data as { vehicles: Vehicle[] }).vehicles;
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
      "ICV, haulage, tippers and tractor-trailers — from 9 to 55 tonnes, on the modular AVTR platform and the proven H-series engines.",
  },
  {
    key: "buses",
    label: "Buses",
    path: "/buses",
    tagline: "Every route, every rider",
    blurb:
      "School, staff, city and intercity coaches — Sunshine, Oyster, Lynx, Viking, Cheetah and the Garud range.",
  },
  {
    key: "lcv",
    label: "Light Commercial",
    path: "/light-commercial-vehicles",
    tagline: "Small vehicles, big earnings",
    blurb:
      "The Dost and Bada Dost family, Saathi, Partner and MiTR — pick-ups, goods carriers and passenger vehicles for every last-mile job.",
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
    key: "small-commercial",
    label: "Small Commercial Vehicles",
    short: "SCV / Pick-ups",
    segment: "lcv",
    blurb: "Dost, Bada Dost and Saathi pick-ups",
  },
  {
    key: "lcv-goods",
    label: "LCV Goods Carriers",
    short: "LCV Goods",
    segment: "lcv",
    blurb: "Partner 4 and 6 tyre trucks",
  },
  {
    key: "lcv-passenger",
    label: "LCV Passenger",
    short: "LCV Passenger",
    segment: "lcv",
    blurb: "MiTR school, staff and ambulance",
  },
  {
    key: "icv-trucks",
    label: "ICV Trucks",
    short: "ICV Trucks",
    segment: "trucks",
    blurb: "Partner Super, ecomet STAR, BOSS",
  },
  {
    key: "haulage",
    label: "Haulage Trucks",
    short: "Haulage",
    segment: "trucks",
    blurb: "AVTR multi-axle haulage, 19 – 49 T",
  },
  {
    key: "tippers",
    label: "Tippers & Construction",
    short: "Tippers",
    segment: "trucks",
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

/** Best picture for cards: first hero banner (wide, high quality), else the menu thumbnail. */
export const cardImage = (v: Vehicle) => v.hero[0]?.desktop || v.gallery[0] || v.thumb;

/** Featured on the home page. */
export const FEATURED_SLUGS = [
  "bada-dost-i4",
  "dost-plus-xl-cng",
  "boss",
  "avtr-4525h-dtla",
  "10x2-tipper",
  "oyster",
  "partner-6-tyre",
  "mitr-school-bus",
];
export const FEATURED = FEATURED_SLUGS.map(vehicleBySlug).filter(Boolean) as Vehicle[];

export function priceRange(vs: Vehicle[]) {
  const p = vs.map((v) => v.priceFrom).filter((n): n is number => n != null);
  return p.length ? { min: Math.min(...p), max: Math.max(...p) } : null;
}

/** Plain-language spec lookup used by the advisor and the assistant ("payload", "power", "gvw"...). */
export function specValue(v: Vehicle, re: RegExp): string | null {
  const k = v.keySpecs.find((s) => re.test(s.label));
  if (k) return `${k.value}${k.unit ? " " + k.unit : ""}`.trim();
  for (const g of v.specs) {
    const r = g.rows.find((x) => re.test(x.label));
    if (r) return r.value;
  }
  return null;
}
