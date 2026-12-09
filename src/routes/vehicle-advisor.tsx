import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  Check,
  Factory,
  HardHat,
  Mountain,
  Package,
  RotateCcw,
  Route as RouteIcon,
  Sparkles,
  Truck,
  Warehouse,
} from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { VEHICLES, specValue, type Vehicle } from "@/lib/vehicles";
import { openAssistant, openEnquiry } from "@/lib/events";
import { IMG } from "@/data/content";
import { PageHero, VehicleCard, btn } from "@/components/site/kit";

export const Route = createFileRoute("/vehicle-advisor")({
  head: () => ({
    meta: pageMeta(
      "Vehicle Advisor — Find the Right Ashok Leyland",
      "Answer four quick questions and get Ashok Leyland truck, bus or pick-up recommendations matched to your load, route, fuel and budget.",
      IMG.pickupSunset,
    ),
  }),
  component: Advisor,
});

type Use = "lastmile" | "regional" | "longhaul" | "construction" | "passengers";
type Size = "xs" | "s" | "m" | "l" | "xl";
type Terrain = "city" | "highway" | "hilly" | "mixed";
type Fuel = "any" | "diesel" | "cng";

const USES: { key: Use; label: string; text: string; icon: typeof Truck }[] = [
  {
    key: "lastmile",
    label: "Last-mile delivery",
    text: "Kirana, FMCG, vegetables, parcels, cylinders",
    icon: Package,
  },
  {
    key: "regional",
    label: "City & regional goods",
    text: "Distribution between towns and warehouses",
    icon: Warehouse,
  },
  {
    key: "longhaul",
    label: "Long-haul cargo",
    text: "Interstate, heavy loads, containers",
    icon: RouteIcon,
  },
  {
    key: "construction",
    label: "Construction & mining",
    text: "Sand, aggregates, concrete, boom pumps",
    icon: HardHat,
  },
  {
    key: "passengers",
    label: "Passengers",
    text: "School, staff, tourist, stage carriage",
    icon: Bus,
  },
];

const SIZES: Record<"goods" | "passengers", { key: Size; label: string; text: string }[]> = {
  goods: [
    { key: "xs", label: "Up to 1.5 tonnes", text: "Small pick-up" },
    { key: "s", label: "1.5 – 2.5 tonnes", text: "Large pick-up" },
    { key: "m", label: "3 – 8 tonnes", text: "Light truck" },
    { key: "l", label: "9 – 19 tonnes", text: "Intermediate truck" },
    { key: "xl", label: "20 tonnes and above", text: "Heavy, multi-axle" },
  ],
  passengers: [
    { key: "s", label: "Up to 25 seats", text: "Mini bus / van" },
    { key: "m", label: "26 – 45 seats", text: "Standard bus" },
    { key: "l", label: "45+ seats or sleeper", text: "Coach / long route" },
  ],
};

const TERRAINS: { key: Terrain; label: string; icon: typeof Truck }[] = [
  { key: "city", label: "Mostly city", icon: Factory },
  { key: "highway", label: "Mostly highway", icon: RouteIcon },
  { key: "hilly", label: "Hilly / rough roads", icon: Mountain },
  { key: "mixed", label: "A bit of everything", icon: Truck },
];

const num = (s: string | null) => {
  if (!s) return null;
  const m = s.replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
};

/** Payload in tonnes, from the spec sheet (kg or T). */
function payloadT(v: Vehicle) {
  const p = specValue(v, /payload/i);
  const n = num(p);
  if (n == null) return null;
  return n > 100 ? n / 1000 : n;
}

function recommend(use: Use, size: Size, terrain: Terrain, fuel: Fuel, budget: number | null) {
  let pool: Vehicle[] = [];
  const why = new Map<string, string[]>();
  const add = (v: Vehicle, r: string) => why.set(v.slug, [...(why.get(v.slug) ?? []), r]);

  if (use === "passengers") {
    // MiTR seats 22-23; Sunshine/Oyster/Lynx/Cheetah are 8-11 m buses; Viking/Garud are full-size coaches.
    if (size === "s")
      pool = VEHICLES.filter((v) => v.category === "lcv-passenger" && v.slug !== "mitr-ambulance");
    else if (size === "m")
      pool = VEHICLES.filter((v) =>
        ["sunshine", "lynx-smart", "lynx-strong", "oyster", "cheetah"].includes(v.slug),
      );
    else
      pool = VEHICLES.filter((v) =>
        ["viking", "garud-12m", "garud-13-5m", "15m-garud", "oyster-wide", "oyster-max"].includes(
          v.slug,
        ),
      );
    pool.forEach((v) =>
      add(
        v,
        specValue(v, /seat|passenger/i)
          ? `Seating: ${specValue(v, /seat|passenger/i)}`
          : `${v.categoryLabel} for your route`,
      ),
    );
  } else if (use === "construction") {
    pool =
      size === "xl"
        ? VEHICLES.filter((v) => v.category === "tippers")
        : VEHICLES.filter((v) => v.category === "tippers" || v.slug === "icv-tippers");
    pool.forEach((v) => add(v, `Built for ${v.categoryLabel.toLowerCase()}`));
  } else {
    const ranges: Record<Size, [number, number]> = {
      xs: [0, 1.5],
      s: [1.5, 2.6],
      m: [2.6, 9],
      l: [9, 19.5],
      xl: [19.5, 99],
    };
    const [lo, hi] = ranges[size];
    if (size === "xs" || size === "s") {
      pool = VEHICLES.filter((v) => v.category === "small-commercial").filter((v) => {
        const p = payloadT(v);
        return p == null ? false : p > lo - 0.1 && p <= hi;
      });
      pool.forEach((v) => add(v, `Payload ${specValue(v, /payload/i)} fits your load`));
    } else if (size === "m") {
      pool = VEHICLES.filter((v) => v.category === "lcv-goods" || v.slug === "partner-super");
      pool.forEach((v) =>
        add(
          v,
          v.category === "lcv-goods"
            ? "Light truck for 3–8 tonne loads"
            : `GVW ${specValue(v, /gvw/i)}`,
        ),
      );
    } else if (size === "l") {
      pool = VEHICLES.filter((v) => v.category === "icv-trucks" && v.slug !== "icv-tippers").concat(
        VEHICLES.filter((v) => v.slug === "haulage-4x2-gvw-19t"),
      );
      pool.forEach((v) => add(v, `GVW ${specValue(v, /gvw/i) ?? "9–19 T"}`));
    } else {
      pool = VEHICLES.filter(
        (v) =>
          (v.category === "haulage" && v.slug !== "haulage-4x2-gvw-19t") ||
          (use === "longhaul" && v.category === "tractors"),
      );
      pool.forEach((v) => add(v, `GVW ${specValue(v, /gvw|gcw/i) ?? "20 T+"}`));
    }
  }

  if (fuel === "cng") {
    const cng = pool.filter((v) => /cng|twin fuel/i.test(v.name));
    if (cng.length) {
      pool = cng;
      pool.forEach((v) => add(v, "Runs on CNG — lower running cost"));
    }
  } else if (fuel === "diesel")
    pool = pool.filter((v) => !/cng/i.test(v.name) || /twin fuel/i.test(v.name));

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
  const [fuel, setFuel] = useState<Fuel>("any");
  const [budget, setBudget] = useState<number>(0);
  const sizes = SIZES[use === "passengers" ? "passengers" : "goods"];
  const result = useMemo(
    () =>
      step === 4 && use && size && terrain
        ? recommend(use, size, terrain, fuel, budget || null)
        : [],
    [step, use, size, terrain, fuel, budget],
  );
  const steps = ["Use", "Size", "Roads", "Fuel & budget"];
  const reset = () => {
    setStep(0);
    setUse(null);
    setSize(null);
    setTerrain(null);
    setFuel("any");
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
        image={IMG.pickupSunset}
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
              <Q title="What will the vehicle mostly carry?">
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
                    : "How much do you carry on a typical trip?"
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
              <Q title="Fuel preference and budget">
                <div className="flex flex-wrap gap-2">
                  {(["any", "diesel", "cng"] as Fuel[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFuel(f)}
                      className={cn(
                        "rounded-full border px-5 py-2.5 text-sm font-semibold transition",
                        fuel === f
                          ? "border-primary bg-primary text-white"
                          : "border-border hover:border-primary",
                      )}
                    >
                      {f === "any" ? "No preference" : f === "cng" ? "CNG" : "Diesel"}
                    </button>
                  ))}
                </div>
                <label className="mt-8 block">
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
                    max={70}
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
                        <VehicleCard v={v} compact />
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
                    No model in the list matches every answer exactly — usually a budget or fuel
                    choice. Our product experts can suggest the closest configuration.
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
