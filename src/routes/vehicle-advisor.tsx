import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  Check,
  Factory,
  HardHat,
  Mountain,
  RotateCcw,
  Route as RouteIcon,
  Sparkles,
  Truck,
  Warehouse,
} from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { vehicleBySlug, type Vehicle } from "@/lib/vehicles";
import { VEHICLE_DATA as VEHICLES, specValue } from "@/lib/vehicle-data";
import { openAssistant, openEnquiry } from "@/lib/events";
import { IMG } from "@/data/content";
import { PageHero, VehicleCard, btn } from "@/components/site/kit";

export const Route = createFileRoute("/vehicle-advisor")({
  head: () => ({
    meta: pageMeta(
      "Vehicle Advisor — Find the Right Ashok Leyland",
      "Answer four quick questions and get Ashok Leyland truck, tipper or bus recommendations matched to your load, route and budget.",
      IMG.segTrucks,
    ),
  }),
  component: Advisor,
});

type Use = "regional" | "longhaul" | "construction" | "passengers";
type Size = "s" | "m" | "l";
type Terrain = "city" | "highway" | "hilly" | "mixed";

const USES: { key: Use; label: string; text: string; icon: typeof Truck }[] = [
  {
    key: "regional",
    label: "City & regional goods",
    text: "Distribution between towns, depots and warehouses",
    icon: Warehouse,
  },
  {
    key: "longhaul",
    label: "Long-haul cargo",
    text: "Interstate, heavy loads, containers, trailers",
    icon: RouteIcon,
  },
  {
    key: "construction",
    label: "Construction & mining",
    text: "Sand, aggregates, coal, ready-mix concrete",
    icon: HardHat,
  },
  {
    key: "passengers",
    label: "Passengers",
    text: "School, staff, tourist, stage carriage",
    icon: Bus,
  },
];

const SIZES: Record<Use, { key: Size; label: string; text: string }[]> = {
  regional: [
    { key: "s", label: "Up to 19 tonnes GVW", text: "Intermediate truck (ICV)" },
    { key: "m", label: "20 – 35 tonnes GVW", text: "Multi-axle (MAV)" },
    { key: "l", label: "Above 35 tonnes GVW", text: "Heavy multi-axle (MAV)" },
  ],
  longhaul: [
    { key: "s", label: "Up to 19 tonnes GVW", text: "Intermediate truck (ICV)" },
    { key: "m", label: "20 – 35 tonnes GVW", text: "Multi-axle (MAV)" },
    { key: "l", label: "Above 35 tonnes or trailer", text: "Heavy MAV / tractor-trailer" },
  ],
  construction: [
    { key: "s", label: "Smaller sites, up to 19 T", text: "ICV tipper" },
    { key: "m", label: "Heavy tipping work", text: "8x4, 10x2 and 10x4 tippers" },
    { key: "l", label: "Concrete work", text: "Transit mixer / boom pump" },
  ],
  passengers: [
    { key: "s", label: "Up to 45 seats", text: "School, staff and city bus" },
    { key: "m", label: "45+ seats", text: "Intercity coach" },
    { key: "l", label: "Sleeper or long route", text: "Garud and large coaches" },
  ],
};

const TERRAINS: { key: Terrain; label: string; icon: typeof Truck }[] = [
  { key: "city", label: "Mostly city", icon: Factory },
  { key: "highway", label: "Mostly highway", icon: RouteIcon },
  { key: "hilly", label: "Hilly / rough roads", icon: Mountain },
  { key: "mixed", label: "A bit of everything", icon: Truck },
];

const bySlugs = (slugs: string[]) => VEHICLES.filter((v) => slugs.includes(v.slug));

function recommend(use: Use, size: Size, terrain: Terrain, budget: number | null) {
  let pool: Vehicle[] = [];
  const why = new Map<string, string[]>();
  const add = (v: Vehicle, r: string) => why.set(v.slug, [...(why.get(v.slug) ?? []), r]);
  const gvw = (v: Vehicle) => specValue(v, /gvw|gcw/i);

  if (use === "passengers") {
    // Sunshine/Oyster/Lynx/Cheetah are 8-11 m buses; Viking/Garud/Oyster Wide & MAX are larger coaches.
    pool =
      size === "s"
        ? bySlugs(["sunshine", "lynx-smart", "lynx-strong", "oyster", "cheetah"])
        : size === "m"
          ? bySlugs(["viking", "oyster-wide", "oyster-max", "garud-12m"])
          : bySlugs(["garud-12m", "garud-13-5m", "15m-garud"]);
    pool.forEach((v) => {
      const seats = specValue(v, /seat|passenger/i);
      add(v, seats ? `Seating: ${seats}` : `${v.categoryLabel} for your route`);
    });
  } else if (use === "construction") {
    pool =
      size === "s"
        ? bySlugs(["icv-tippers"])
        : size === "m"
          ? bySlugs(["8x4-tipper", "10x2-tipper", "10x4-tipper"])
          : bySlugs(["transit-mixers", "boom-pump"]);
    pool.forEach((v) => add(v, gvw(v) ? `GVW ${gvw(v)}` : "Built for construction sites"));
  } else {
    pool =
      size === "s"
        ? VEHICLES.filter((v) => v.category === "icv-trucks" && v.slug !== "icv-tippers").concat(
            bySlugs(["haulage-4x2-gvw-19t"]),
          )
        : size === "m"
          ? bySlugs(["haulage-6x4", "haulage-6x2-gvw-26t-31t", "haulage-8x2-gvw-35t"])
          : bySlugs([
              "haulage-10x2-gvw-48t",
              "avtr-4525h-dtla",
              "avtr-4625h-la",
              "avtr-4925h-dtla",
            ]).concat(use === "longhaul" ? VEHICLES.filter((v) => v.category === "tractors") : []);
    pool.forEach((v) => add(v, gvw(v) ? `GVW ${gvw(v)}` : v.categoryLabel));
  }

  if (terrain === "hilly")
    pool.forEach(
      (v) => specValue(v, /torque/i) && add(v, `Torque ${specValue(v, /torque/i)} for climbs`),
    );
  if (terrain === "city")
    pool.forEach(
      (v) => specValue(v, /turning/i) && add(v, `Turning radius ${specValue(v, /turning/i)}`),
    );

  if (budget) {
    const within = pool.filter((v) => v.priceFrom == null || v.priceFrom <= budget);
    if (within.length) pool = within;
    pool.forEach(
      (v) =>
        v.priceFrom != null && v.priceFrom <= budget && add(v, `Within your ₹${budget} L budget`),
    );
  }
  pool = [...pool].sort((a, b) => (a.priceFrom ?? 999) - (b.priceFrom ?? 999));
  return pool
    .slice(0, 6)
    .map((v) => ({ v, why: Array.from(new Set(why.get(v.slug) ?? [])).slice(0, 3) }));
}

function Advisor() {
  const [step, setStep] = useState(0);
  const [use, setUse] = useState<Use | null>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [terrain, setTerrain] = useState<Terrain | null>(null);
  const [budget, setBudget] = useState<number>(0);
  const sizes = use ? SIZES[use] : [];
  const result = useMemo(
    () =>
      step === 4 && use && size && terrain ? recommend(use, size, terrain, budget || null) : [],
    [step, use, size, terrain, budget],
  );
  const steps = ["Use", "Size", "Roads", "Budget"];
  const reset = () => {
    setStep(0);
    setUse(null);
    setSize(null);
    setTerrain(null);
    setBudget(0);
  };

  return (
    <main>
      <PageHero
        eyebrow="Vehicle Advisor"
        title={
          <>
            Find the right Ashok Leyland <span className="text-sky">in 4 steps.</span>
          </>
        }
        sub="Tell us what you carry and where you drive. We'll match you with models from the official Ashok Leyland range — then our experts fine-tune the variant and body."
        image={IMG.segTrucks}
        crumbs={[{ label: "Vehicle Advisor" }]}
      />
      <section className="py-14 md:py-20">
        <div className="container-x max-w-5xl">
          {/* progress */}
          <ol className="flex items-center gap-2">
            {steps.map((s, k) => (
              <li key={s} className="flex flex-1 items-center gap-2">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition",
                    k < step || step === 4
                      ? "bg-primary text-white"
                      : k === step
                        ? "bg-foreground text-white"
                        : "bg-muted text-muted-foreground",
                  )}
                >
                  {k < step || step === 4 ? <Check className="h-4 w-4" /> : k + 1}
                </span>
                <span className="hidden text-sm font-semibold sm:block">{s}</span>
                {k < steps.length - 1 && (
                  <span className={cn("h-px flex-1", k < step ? "bg-primary" : "bg-border")} />
                )}
              </li>
            ))}
          </ol>

          <div
            key={step}
            className="mt-10 rounded-[2rem] border border-border bg-white p-6 shadow-soft animate-in fade-in slide-in-from-bottom-4 duration-500 md:p-10"
          >
            {step === 0 && (
              <Q title="What will the vehicle mostly do?">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {USES.map((u) => (
                    <Choice
                      key={u.key}
                      active={use === u.key}
                      onClick={() => {
                        setUse(u.key);
                        setSize(null);
                        setStep(1);
                      }}
                      icon={u.icon}
                      title={u.label}
                      text={u.text}
                    />
                  ))}
                </div>
              </Q>
            )}
            {step === 1 && (
              <Q
                title={
                  use === "passengers"
                    ? "How many passengers?"
                    : use === "construction"
                      ? "What kind of construction work?"
                      : "How heavy is a typical load (GVW)?"
                }
              >
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {sizes.map((s) => (
                    <Choice
                      key={s.key}
                      active={size === s.key}
                      onClick={() => {
                        setSize(s.key);
                        setStep(2);
                      }}
                      title={s.label}
                      text={s.text}
                    />
                  ))}
                </div>
              </Q>
            )}
            {step === 2 && (
              <Q title="What roads will it run on?">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {TERRAINS.map((t) => (
                    <Choice
                      key={t.key}
                      active={terrain === t.key}
                      icon={t.icon}
                      onClick={() => {
                        setTerrain(t.key);
                        setStep(3);
                      }}
                      title={t.label}
                    />
                  ))}
                </div>
              </Q>
            )}
            {step === 3 && (
              <Q title="What's your budget?">
                <label className="block">
                  <span className="flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-muted-foreground">
                      Maximum budget (ex-showroom)
                    </span>
                    <span className="font-display text-xl font-semibold">
                      {budget ? `₹${budget} lakh` : "No limit"}
                    </span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={80}
                    step={1}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="mt-4 w-full accent-[#0052d9]"
                  />
                </label>
                <button onClick={() => setStep(4)} className={cn(btn.primary, "mt-8")}>
                  <Sparkles className="h-4 w-4" /> Show my matches
                </button>
              </Q>
            )}
            {step === 4 && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
                      Your matches
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-semibold md:text-3xl">
                      {result.length
                        ? `${result.length} vehicles fit your business`
                        : "Let's find it together"}
                    </h2>
                  </div>
                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  >
                    <RotateCcw className="h-4 w-4" /> Start over
                  </button>
                </div>
                {result.length ? (
                  <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {result.map(({ v, why }) => (
                      <div key={v.slug} className="flex flex-col">
                        <VehicleCard v={vehicleBySlug(v.slug)!} compact />
                        <ul className="mt-3 space-y-1.5 px-1">
                          {why.map((w) => (
                            <li key={w} className="flex gap-2 text-xs text-muted-foreground">
                              <Check className="h-3.5 w-3.5 shrink-0 text-primary" /> {w}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-6 text-muted-foreground">
                    No model in the list matches every answer exactly — usually a budget choice. Our
                    product experts can suggest the closest configuration.
                  </p>
                )}
                <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-8">
                  <button
                    onClick={() => openEnquiry({ kind: "Get a quote", vehicle: result[0]?.v.name })}
                    className={btn.primary}
                  >
                    Get quotes for these
                  </button>
                  <button
                    onClick={() =>
                      openAssistant(
                        result[0] && result[1]
                          ? `Compare ${result[0].v.name} vs ${result[1].v.name}`
                          : undefined,
                      )
                    }
                    className={btn.outline}
                  >
                    <Sparkles className="h-4 w-4" /> Compare with the assistant
                  </button>
                  <Link to="/vehicles" className={btn.outline}>
                    Browse all vehicles
                  </Link>
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                  Prices are ex-showroom from Ashok Leyland
                  {result.some((r) => r.v.priceFrom == null)
                    ? "; some models are price on request"
                    : ""}
                  .
                </p>
              </div>
            )}
          </div>
          {step > 0 && step < 4 && (
            <button
              onClick={() => setStep(step - 1)}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          )}
        </div>
      </section>
    </main>
  );
}

function Q({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold md:text-3xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function Choice({
  active,
  onClick,
  title,
  text,
  icon: Icon,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  text?: string;
  icon?: typeof Truck;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group flex items-start gap-4 rounded-2xl border p-5 text-left transition hover:-translate-y-0.5 hover:border-primary hover:shadow-soft",
        active ? "border-primary bg-brand-50 ring-2 ring-primary/20" : "border-border bg-white",
      )}
    >
      {Icon && (
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition",
            active
              ? "bg-primary text-white"
              : "bg-brand-50 text-primary group-hover:bg-primary group-hover:text-white",
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
      )}
      <span className="flex-1">
        <span className="block font-semibold">{title}</span>
        {text && <span className="mt-1 block text-sm text-muted-foreground">{text}</span>}
      </span>
      <ArrowRight className="mt-1 h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
    </button>
  );
}
