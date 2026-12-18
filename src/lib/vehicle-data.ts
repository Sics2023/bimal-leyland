// Full vehicle data (specifications, galleries, variants, colours...). Larger than the summary in "@/lib/vehicles",
// so only import this from pages that need it -- they get it as a separate file, not on every page.
import data from "@/data/vehicles.json";
import type { Vehicle } from "@/lib/vehicles";

export const VEHICLE_DATA = (data as { vehicles: Vehicle[] }).vehicles;
export const vehicleData = (slug: string) => VEHICLE_DATA.find((v) => v.slug === slug);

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
