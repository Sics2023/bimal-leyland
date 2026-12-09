import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { CATEGORIES, SEGMENTS, VEHICLES, type CategoryKey, type SegmentKey } from "@/lib/vehicles";
import { IMG } from "@/data/content";
import { PageHero, VehicleCard, btn } from "@/components/site/kit";
import { Reveal } from "@/components/site/Reveal";

type Search = { segment?: SegmentKey; category?: CategoryKey };

export const Route = createFileRoute("/vehicles/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    segment: SEGMENTS.some((x) => x.key === s.segment) ? (s.segment as SegmentKey) : undefined,
    category: CATEGORIES.some((x) => x.key === s.category)
      ? (s.category as CategoryKey)
      : undefined,
  }),
  head: () => ({
    meta: pageMeta(
      "All Ashok Leyland Vehicles — Trucks, Buses & LCVs",
      `Browse all ${VEHICLES.length} Ashok Leyland trucks, buses and light commercial vehicles at Bimal Leyland, Assam. Compare prices and specifications.`,
      IMG.segTrucks,
    ),
  }),
  component: AllVehicles,
});

const SORTS = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Name A–Z",
} as const;

function AllVehicles() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState("");
  const [fuel, setFuel] = useState<"all" | "cng">("all");
  const [sort, setSort] = useState<keyof typeof SORTS>("featured");
  const seg = search.segment;
  const cat = search.category;

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let l = VEHICLES.filter(
      (v) =>
        (!seg || v.segment === seg) &&
        (!cat || v.category === cat) &&
        (fuel === "all" || /cng|twin fuel/i.test(v.name)) &&
        (!needle ||
          `${v.name} ${v.categoryLabel} ${v.variants.map((x) => x.name).join(" ")}`
            .toLowerCase()
            .includes(needle)),
    );
    if (sort === "price-asc")
      l = [...l].sort((a, b) => (a.priceFrom ?? 1e9) - (b.priceFrom ?? 1e9));
    if (sort === "price-desc") l = [...l].sort((a, b) => (b.priceFrom ?? -1) - (a.priceFrom ?? -1));
    if (sort === "name") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [q, seg, cat, fuel, sort]);

  const setSeg = (s?: SegmentKey) =>
    navigate({ search: { segment: s, category: undefined }, replace: true, resetScroll: false });
  const setCat = (c?: CategoryKey) =>
    navigate({ search: { segment: seg, category: c }, replace: true, resetScroll: false });
  const cats = CATEGORIES.filter((c) => !seg || c.segment === seg);
  const filtered = !!(seg || cat || q || fuel !== "all");

  return (
    <main>
      <PageHero
        eyebrow="The complete range"
        title={
          <>
            Every Ashok Leyland, <span className="text-sky">in one place.</span>
          </>
        }
        sub={`${VEHICLES.length} trucks, buses and light commercial vehicles — filter by type, compare prices and open any model for full specifications.`}
        image={IMG.avtrSunset}
        crumbs={[{ label: "Vehicles" }]}
      />

      <section className="py-14 md:py-20">
        <div className="container-x">
          <Reveal className="rounded-3xl border border-border bg-white p-4 shadow-soft md:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="flex gap-1 overflow-x-auto rounded-full bg-muted p-1">
                <Seg active={!seg} onClick={() => setSeg(undefined)}>
                  All
                </Seg>
                {SEGMENTS.map((s) => (
                  <Seg key={s.key} active={seg === s.key} onClick={() => setSeg(s.key)}>
                    {s.label}
                  </Seg>
                ))}
              </div>
              <label className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search a model, e.g. Bada Dost, BOSS, Garud"
                  className="w-full rounded-full border border-input bg-background py-3 pl-11 pr-4 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setFuel(fuel === "cng" ? "all" : "cng")}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-4 py-3 text-sm font-semibold transition",
                    fuel === "cng"
                      ? "border-primary bg-primary text-white"
                      : "border-border hover:border-primary",
                  )}
                >
                  CNG only
                </button>
                <label className="relative flex items-center">
                  <SlidersHorizontal className="pointer-events-none absolute left-4 h-4 w-4 text-muted-foreground" />
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as keyof typeof SORTS)}
                    className="appearance-none rounded-full border border-border bg-white py-3 pl-10 pr-5 text-sm font-semibold outline-none focus:border-primary"
                  >
                    {Object.entries(SORTS).map(([k, l]) => (
                      <option key={k} value={k}>
                        {l}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
              {cats.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setCat(cat === c.key ? undefined : c.key)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                    cat === c.key
                      ? "bg-foreground text-white"
                      : "bg-muted text-foreground/80 hover:bg-border",
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-8 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing <b className="text-foreground">{list.length}</b> of {VEHICLES.length} vehicles
            </p>
            {filtered && (
              <button
                onClick={() => {
                  setQ("");
                  setFuel("all");
                  navigate({ search: {}, replace: true, resetScroll: false });
                }}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
              >
                <X className="h-4 w-4" /> Clear filters
              </button>
            )}
          </div>

          {list.length ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((v) => (
                <VehicleCard key={v.slug} v={v} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-dashed border-border bg-white p-14 text-center">
              <p className="font-display text-xl font-semibold">No vehicles match those filters.</p>
              <p className="mt-2 text-muted-foreground">
                Try a different search, or ask us — we'll find the right fit.
              </p>
              <button
                onClick={() => navigate({ search: {}, replace: true })}
                className={cn(btn.outline, "mt-6")}
              >
                Show all vehicles
              </button>
            </div>
          )}
          <p className="mt-8 text-xs text-muted-foreground">
            *Ex-showroom starting prices as listed by Ashok Leyland. Specifications and images
            courtesy of Ashok Leyland.
          </p>
        </div>
      </section>
    </main>
  );
}

function Seg({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition",
        active
          ? "bg-white text-foreground shadow-soft"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
