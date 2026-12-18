// Page speed: writes src/data/vehicles-lite.json, a small summary of every vehicle (name, photo, price, headline
// specs) for the menu, cards and lists that appear on every page. The full specifications (vehicles.json) are only
// loaded on the pages that need them. Runs after `npm run data:refresh`.
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const { fetchedAt, vehicles } = JSON.parse(
  readFileSync(new URL("src/data/vehicles.json", root), "utf8"),
);

// same lookup as specValue() in src/lib/vehicle-data.ts
function spec(v, re) {
  const k = v.keySpecs.find((s) => re.test(s.label));
  if (k) return `${k.value}${k.unit ? " " + k.unit : ""}`.trim();
  for (const g of v.specs) {
    const r = g.rows.find((x) => re.test(x.label));
    if (r) return r.value;
  }
  return null;
}
const lite = vehicles.map((v) => ({
  slug: v.slug,
  name: v.name,
  category: v.category,
  categoryLabel: v.categoryLabel,
  segment: v.segment,
  thumb: v.thumb,
  card: v.hero[0]?.desktop || v.gallery[0] || v.thumb,
  priceFrom: v.priceFrom,
  keySpecs: v.keySpecs,
  variants: v.variants,
  // for the vehicle page's <head> (preload, structured data, FAQs) without loading the full file
  hero0: v.hero[0] || null,
  images: [v.hero[0]?.desktop, ...v.gallery].filter(Boolean).slice(0, 6),
  facts: {
    payload: spec(v, /payload/i),
    gvw: spec(v, /gvw/i),
    seats: spec(v, /seat|passenger/i),
    power: spec(v, /power/i),
    torque: spec(v, /torque/i),
  },
}));
writeFileSync(
  new URL("src/data/vehicles-lite.json", root),
  JSON.stringify({ fetchedAt, vehicles: lite }) + "\n",
);
console.log(`vehicles-lite.json: ${lite.length} vehicles`);
