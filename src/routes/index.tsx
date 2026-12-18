import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Bus,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Factory,
  Globe2,
  Handshake,
  HardHat,
  Headphones,
  Landmark,
  LifeBuoy,
  Package,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Timer,
  Truck,
  Users,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { SITE, formatLakh } from "@/lib/site";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import {
  CATEGORIES,
  FEATURED,
  SEGMENTS,
  VEHICLES,
  priceRange,
  vehiclesInSegment,
  type SegmentKey,
} from "@/lib/vehicles";
import { openEnquiry, openAssistant } from "@/lib/events";
import { HOME_FAQS, IMG, TEAM_PHOTOS, WORKSHOP_PHOTO } from "@/data/content";
import { Lightbox } from "@/components/site/Lightbox";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, IconTile, SectionHeading, VehicleCard, btn } from "@/components/site/kit";
import { AfterSales, FaqSection, FindUs, Reviews, VideoStories } from "@/components/site/sections";
import { Img } from "@/components/site/Img";
import { imgSrc, imgSrcSet } from "@/lib/img";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      `${SITE.name} — Authorised Ashok Leyland Dealer in Guwahati, Assam`,
      SITE.description,
      IMG.heroTruck,
    ),
    links: [
      {
        rel: "preload",
        as: "image",
        href: imgSrc(IMG.heroTruck),
        imageSrcSet: imgSrcSet(IMG.heroTruck),
        imageSizes: "100vw",
        fetchPriority: "high",
      },
    ],
    scripts: [faqJsonLd(HOME_FAQS)],
  }),
  component: Home,
});

function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <RangeBySegment />
      <WhyBimal />
      <Team />
      <Featured />
      <ServiceEdge />
      <Legacy />
      <AdvisorTeaser />
      <VideoStories />
      <Reviews />
      <AfterSales />
      <FaqSection faqs={HOME_FAQS} title="No question is too small — we're here to help." />
      <FindUs />
    </main>
  );
}

/* ───────────────────────── HERO ───────────────────────── */
const SLIDES = [
  {
    img: IMG.heroTruck,
    eyebrow: "Ashok Leyland trucks",
    title: (
      <>
        Power that keeps
        <br />
        <span className="text-gradient">Assam moving.</span>
      </>
    ),
    sub: "From 9-tonne ICVs to 55-tonne tractor-trailers — the trucks India's businesses trust, now with the Bimal promise of service.",
    cta: { label: "Explore trucks", to: "/trucks" },
  },
  {
    img: IMG.heroTipper,
    eyebrow: "Tippers & transit mixers",
    title: (
      <>
        Built for the
        <br />
        <span className="text-gradient">toughest sites.</span>
      </>
    ),
    sub: "8x4, 10x2 and 10x4 tippers, transit mixers and boom pumps — for quarries, mines and construction projects across the North East.",
    cta: { label: "Explore tippers", to: "/tippers" },
  },
  {
    img: IMG.heroBus,
    eyebrow: "Ashok Leyland buses",
    title: (
      <>
        Every route.
        <br />
        <span className="text-gradient">Every rider.</span>
      </>
    ),
    sub: "School, staff, city and intercity — buses built for comfort, safety and the lowest cost per kilometre.",
    cta: { label: "Explore buses", to: "/buses" },
  },
];
const SLIDE_MS = 7000;

function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [i, paused]);
  const s = SLIDES[i];
  const go = (d: number) => setI((n) => (n + d + SLIDES.length) % SLIDES.length);

  // Plain CSS transitions/animations only (no JS animation loop), so the hero text can never stay invisible.
  return (
    <section
      className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-navy text-white md:h-[min(100svh,900px)] md:min-h-[680px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {SLIDES.map((sl, k) => (
        <Img
          key={sl.img}
          src={sl.img}
          alt=""
          aria-hidden={k !== i}
          fetchPriority={k === 0 ? "high" : "low"}
          loading={k === 0 ? "eager" : "lazy"}
          className={cn(
            "absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center] transition-opacity duration-[1200ms]",
            k === i ? "ken-burns opacity-100" : "opacity-0",
          )}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/0" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/20 to-navy/40" />

      <div className="container-x relative pb-28 pt-36 md:pb-36">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div key={i} className="max-w-2xl animate-in fade-in slide-in-from-bottom-6 duration-700">
            <Eyebrow light>{s.eyebrow}</Eyebrow>
            <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl md:text-7xl">
              {s.title}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/75 md:text-lg">
              {s.sub}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={s.cta.to} className={btn.primary}>
                {s.cta.label} <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                onClick={() => openEnquiry({ kind: "Book a test drive" })}
                className={btn.glass}
              >
                Book a test drive
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-display text-sm tabular-nums text-white/60">
              <span className="text-2xl font-semibold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>{" "}
              / {String(SLIDES.length).padStart(2, "0")}
            </span>
            <div className="flex gap-1.5">
              {SLIDES.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  aria-label={`Show slide ${k + 1}`}
                  className="relative h-1 w-10 overflow-hidden rounded-full bg-white/25"
                >
                  <span
                    key={k === i ? `on-${i}` : "off"}
                    className={cn(
                      "hero-progress absolute inset-y-0 left-0 bg-white",
                      k < i && "w-full opacity-70",
                      k > i && "w-0",
                      k === i && (paused ? "w-full" : "is-running"),
                    )}
                    style={k === i && !paused ? { animationDuration: `${SLIDE_MS}ms` } : undefined}
                  />
                </button>
              ))}
            </div>
            <div className="ml-2 hidden gap-2 sm:flex">
              <button
                onClick={() => go(-1)}
                aria-label="Previous slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur transition hover:bg-white/15"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur transition hover:bg-white/15"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── TRUST STRIP ───────────────────────── */
function TrustStrip() {
  const items = [
    { icon: BadgeCheck, value: "Authorised", label: "Ashok Leyland dealer" },
    { icon: Truck, value: `${VEHICLES.length}+`, label: "Trucks, tippers & buses" },
    { icon: Landmark, value: `Since ${SITE.group.since}`, label: `The ${SITE.group.name} legacy` },
    { icon: Package, value: "89,000+", label: "Genuine parts range" },
    { icon: Headphones, value: "24×7", label: "AL roadside helpline" },
  ];
  return (
    <section className="relative z-10 -mt-14 pb-6">
      <div className="container-x">
        <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-lift md:grid-cols-3 lg:grid-cols-5">
          {items.map(({ icon: Icon, value, label }, k) => (
            <div
              key={label}
              className={cn(
                // phones: icon above the text so nothing gets cut; wider screens: icon beside it
                "flex flex-col items-start gap-3 bg-white px-4 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-5 md:px-6 md:py-6",
                k === 4 && "col-span-2 lg:col-span-1",
              )}
            >
              <IconTile icon={Icon} className="h-10 w-10 sm:h-12 sm:w-12" />
              <div className="min-w-0">
                <p className="font-display text-base font-semibold leading-tight sm:text-lg">
                  {value}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── RANGE ───────────────────────── */
function RangeBySegment() {
  const img: Record<SegmentKey, string> = {
    trucks: IMG.segTrucks,
    construction: IMG.segConstruction,
    buses: IMG.segBuses,
  };
  const icon: Record<SegmentKey, typeof Truck> = {
    trucks: Truck,
    construction: HardHat,
    buses: Bus,
  };
  return (
    <section id="range" className="relative py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="The Ashok Leyland range"
          title={
            <>
              A vehicle for every load, <span className="text-gradient">every route.</span>
            </>
          }
          sub="Three families, one promise: vehicles engineered for Indian roads, backed by a dealership that answers the phone."
          action={
            <Link to="/vehicles" className={btn.outline}>
              View all {VEHICLES.length} vehicles <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {SEGMENTS.map((s, k) => {
            const list = vehiclesInSegment(s.key);
            const pr = priceRange(list);
            const Icon = icon[s.key];
            return (
              <Reveal key={s.key} delay={k * 100}>
                <Link
                  to={s.path}
                  className="group relative flex h-[520px] flex-col justify-end overflow-hidden rounded-[2rem] bg-navy p-7 text-white"
                >
                  <Img
                    src={img[s.key]}
                    alt={`Ashok Leyland ${s.label}`}
                    loading="lazy"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="absolute inset-0 h-full w-full object-cover transition duration-[1.2s] group-hover:scale-110"
                  />
                  {/* darker behind the text so the small label stays readable over bright skies */}
                  <span className="absolute inset-0 bg-gradient-to-t from-navy from-15% via-navy/80 via-55% to-navy/0" />
                  <span className="absolute left-7 top-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md ring-1 ring-white/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="absolute right-7 top-7 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md ring-1 ring-white/20">
                    {list.length} models
                  </span>
                  <span className="relative">
                    <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-sky [text-shadow:0_1px_8px_rgb(6_22_52/0.8)]">
                      {s.tagline}
                    </span>
                    <span className="mt-2 block font-display text-3xl font-semibold">
                      {s.label}
                    </span>
                    <span className="mt-3 block text-sm leading-relaxed text-white/75">
                      {s.blurb}
                    </span>
                    <span className="mt-6 flex items-center justify-between border-t border-white/15 pt-5">
                      <span className="text-sm text-white/70">
                        {pr ? (
                          <>
                            From <b className="text-white">{formatLakh(pr.min)}</b>*
                          </>
                        ) : (
                          "Price on request"
                        )}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-foreground transition group-hover:bg-primary group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c.key}
              to={SEGMENTS.find((s) => s.key === c.segment)!.path}
              hash={c.key}
              className="rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-foreground/80 transition hover:border-primary hover:text-primary"
            >
              {c.label}
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── FEATURED ───────────────────────── */
function Featured() {
  const [tab, setTab] = useState<"popular" | SegmentKey>("popular");
  const list = tab === "popular" ? FEATURED : vehiclesInSegment(tab).slice(0, 10);
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (d: number) =>
    rail.current?.scrollBy({ left: d * (rail.current.clientWidth * 0.8), behavior: "smooth" });
  useEffect(() => {
    rail.current?.scrollTo({ left: 0 });
  }, [tab]);
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="bg-grid mask-fade-b absolute inset-x-0 top-0 h-80 opacity-60" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Popular in Assam"
          title="Find your next workhorse."
          sub="Hand-picked models our customers ask about most — tap any vehicle for prices, specs and variants."
        />
        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
          {/* scrolls sideways on small phones instead of running off the screen */}
          <div className="no-scrollbar -mx-1 flex max-w-full gap-1 overflow-x-auto rounded-full bg-muted p-1">
            {[
              { key: "popular" as const, label: "Popular" },
              ...SEGMENTS.map((s) => ({ key: s.key, label: s.label })),
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition",
                  tab === t.key
                    ? "bg-white text-foreground shadow-soft"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              aria-label="Scroll left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white transition hover:border-primary hover:text-primary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label="Scroll right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white transition hover:border-primary hover:text-primary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>
        <div
          ref={rail}
          className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:-mx-8 md:px-8"
        >
          {list.map((v) => (
            <div key={v.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
              <VehicleCard v={v} />
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          *Ex-showroom starting prices as listed by Ashok Leyland. On-road price varies by variant,
          body and location.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── WHY BIMAL ───────────────────────── */
function WhyBimal() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: "Honest, upfront pricing",
      text: "A clear quotation with every charge explained — no surprises at delivery.",
    },
    {
      icon: Handshake,
      title: "Advice, not pressure",
      text: "We match the vehicle to your load and route, even if it's the smaller one.",
    },
    {
      icon: Clock3,
      title: "Committed delivery dates",
      text: "Realistic timelines and regular updates from booking to handover.",
    },
    {
      icon: Banknote,
      title: "Finance in a day",
      text: "Our finance desk works with leading banks and NBFCs to get you on the road.",
    },
    {
      icon: Wrench,
      title: "Uptime-first service",
      text: "Trained technicians, genuine parts and quick turnaround on every job.",
    },
    {
      icon: Users,
      title: "A local team you know",
      text: "People from Assam who understand Assam's roads, seasons and businesses.",
    },
  ];
  return (
    <section id="why" className="relative overflow-hidden py-20 md:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Img
              src={IMG.avtrSunset}
              alt="Ashok Leyland AVTR truck on the highway"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/12 p-5 text-white backdrop-blur-xl ring-1 ring-white/20">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-sky">
                The Bimal promise
              </p>
              <p className="mt-2 font-display text-lg font-semibold leading-snug">
                “We don't just sell vehicles. We look after the businesses that run on them.”
              </p>
            </div>
          </div>
          <div className="absolute -right-4 -top-6 hidden w-48 overflow-hidden rounded-3xl border-4 border-background shadow-lift md:block lg:-right-10">
            <Img
              src={IMG.schoolBus}
              alt=""
              loading="lazy"
              className="aspect-square w-full object-cover"
            />
          </div>
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="Why Bimal Auto Commercial Private Limited"
            title={
              <>
                Why businesses choose{" "}
                <span className="text-gradient">Bimal Auto Commercial Private Limited.</span>
              </>
            }
            sub={`Four decades of the ${SITE.group.name}'s customer-first way of working, now for trucks, tippers, transit mixers and buses.`}
          />
          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {reasons.map((r, k) => (
              <Reveal key={r.title} delay={(k % 2) * 80} className="flex gap-4">
                <IconTile icon={r.icon} />
                <div>
                  <p className="font-display font-semibold">{r.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── LEGACY ───────────────────────── */
function Legacy() {
  const al = [
    { icon: Factory, value: "10", label: "Manufacturing plants" },
    { icon: Globe2, value: "5", label: "Countries with Ashok Leyland plants" },
    { icon: Truck, value: "500+", label: "Vehicles produced a day" },
    { icon: Building2, value: "75+", label: "Years of Ashok Leyland" },
  ];
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
      <Img
        src={IMG.plant}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/90 to-[#0a2a6b]/90" />
      <div className="bg-grid-dark mask-radial absolute inset-0 opacity-60" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <SectionHeading
            light
            eyebrow="Two legacies, one promise"
            title={
              <>
                The trust of the Bimal group.
                <br />
                The strength of <span className="text-sky">Ashok Leyland.</span>
              </>
            }
            sub={`Since ${SITE.group.since}, the ${SITE.group.name} has served families and businesses across Assam. Ashok Leyland — the flagship of the Hinduja Group — is one of India's leading commercial vehicle makers and the largest supplier of logistics vehicles to the Indian Army.`}
          />
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <Link to="/about" className={btn.white}>
              Our story <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {al.map(({ icon: Icon, value, label }, k) => (
            <Reveal
              key={label}
              delay={k * 90}
              className="rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur md:p-8"
            >
              <Icon className="h-6 w-6 text-sky" />
              <p className="mt-6 font-display text-4xl font-semibold md:text-5xl">{value}</p>
              <p className="mt-2 text-sm text-white/65">{label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── ADVISOR ───────────────────────── */
function AdvisorTeaser() {
  const steps = ["What you carry", "How much", "Where you drive", "Your budget"];
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-brand-gradient p-8 text-white shadow-glow md:p-14">
          <div className="bg-grid-dark absolute inset-0 opacity-50" />
          <Img
            src={IMG.tipper}
            alt=""
            loading="lazy"
            className="absolute -bottom-6 right-0 hidden w-[52%] max-w-[640px] object-contain drop-shadow-2xl lg:block"
            style={{ maskImage: "linear-gradient(to left, black 70%, transparent)" }}
          />
          <div className="relative max-w-xl">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-white/80">
              <Sparkles className="h-4 w-4" /> Vehicle Advisor
            </p>
            <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight md:text-5xl">
              Not sure which model fits your business?
            </h2>
            <p className="mt-4 text-white/80 md:text-lg">
              Answer four quick questions and we'll recommend the Ashok Leyland vehicles that match
              your load, route and budget.
            </p>
            <ol className="mt-7 flex flex-wrap gap-2">
              {steps.map((s, k) => (
                <li
                  key={s}
                  className="flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold ring-1 ring-white/20"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-primary">
                    {k + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/vehicle-advisor" className={btn.white}>
                Help me choose <ArrowRight className="h-4 w-4" />
              </Link>
              <button onClick={() => openAssistant()} className={btn.glass}>
                <Sparkles className="h-4 w-4" /> Ask the assistant
              </button>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
              4 steps · under 2 minutes
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Team() {
  const [open, setOpen] = useState<number | null>(null);
  const desks = [
    {
      icon: Truck,
      title: "Product experts",
      text: "The right model, body and variant for your work.",
    },
    {
      icon: Banknote,
      title: "Finance desk",
      text: "Loan options and quick approvals with partner lenders.",
    },
    {
      icon: Wrench,
      title: "Service advisors",
      text: "One point of contact for every service and repair.",
    },
    {
      icon: Package,
      title: "Parts counter",
      text: "Genuine LEYPARTS in stock, fast ordering for the rest.",
    },
  ];
  return (
    <section id="team" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand-100/70 blur-3xl" />
      <div className="container-x relative">
        <Reveal className="max-w-3xl">
          <Eyebrow>Our people</Eyebrow>
          <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.08] md:text-[2.75rem]">
            The people behind <span className="text-gradient">every delivery.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <TeamPhotoStack onOpen={setOpen} />
          </Reveal>

          <Reveal delay={100}>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Since {SITE.group.since}, the {SITE.group.name} has grown by keeping good people and
              looking after customers the same way, year after year. At {SITE.name}, that same
              family of{" "}
              <span className="font-semibold text-foreground">
                sales consultants, Ashok Leyland-trained technicians, finance and parts specialists
              </span>{" "}
              works as one team around your business.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              It's not just a showroom staff — it's the people who pick up the phone at 10 pm when a
              truck is stuck on the highway, and who still know your name at your next purchase.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {desks.map((d) => (
                <div
                  key={d.title}
                  className="group flex gap-4 rounded-2xl border border-border bg-background p-4 transition hover:border-primary/40 hover:bg-white hover:shadow-soft"
                >
                  <IconTile
                    icon={d.icon}
                    className="h-11 w-11 transition group-hover:bg-primary group-hover:text-white"
                  />
                  <div>
                    <p className="font-display text-sm font-semibold">{d.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{d.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <Lightbox
        images={TEAM_PHOTOS.map((p) => p.src)}
        index={open}
        onClose={() => setOpen(null)}
        onIndex={setOpen}
        alt={`${SITE.name} team`}
      />
    </section>
  );
}

/**
 * Card-swap photo stack (same idea as the Bimal Maruti team section). Pure CSS transitions -- no animation library --
 * so the photos can never get stuck invisible. The front card lifts away every few seconds and goes to the back.
 */
function TeamPhotoStack({ onOpen }: { onOpen: (i: number) => void }) {
  const n = TEAM_PHOTOS.length;
  const [top, setTop] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);

  const goTo = (target: number) => {
    if (busy.current || target === top) return;
    busy.current = true;
    setLeaving(top);
    window.setTimeout(() => {
      setTop(target);
      setLeaving(null);
      busy.current = false;
    }, 550);
  };

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => goTo((top + 1) % n), 3800);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [top, paused, n]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div
        className="relative mx-auto h-[250px] w-full max-w-[560px] sm:h-[340px] md:h-[400px] lg:h-[440px]"
        style={{ perspective: "1400px" }}
      >
        {TEAM_PHOTOS.map((p, i) => {
          const pos = (i - top + n) % n; // 0 = front
          const isLeaving = leaving === i;
          const isTop = pos === 0 && !isLeaving;
          return (
            <button
              key={p.src}
              type="button"
              disabled={!isTop}
              aria-label={isTop ? `View photo: ${p.caption}` : undefined}
              aria-hidden={!isTop}
              onClick={() => isTop && onOpen(i)}
              className="absolute inset-x-0 top-0 mx-auto block aspect-[4/3] w-[88%] origin-bottom overflow-hidden rounded-[1.75rem] border-4 border-white bg-navy shadow-lift transition-[transform,opacity] duration-[550ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
              style={{
                zIndex: isLeaving ? 40 : 30 - pos,
                opacity: isLeaving ? 0 : 1 - pos * 0.18,
                transform: isLeaving
                  ? "translateY(-38%) rotateX(22deg) scale(0.94)"
                  : `translateY(${pos * 16}px) scale(${1 - pos * 0.05})`,
              }}
            >
              <Img
                src={p.src}
                alt={`${SITE.name} — ${p.caption} (demo photo)`}
                loading="lazy"
                sizes="(min-width: 1024px) 560px, 90vw"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
              {pos === 0 && (
                <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-3 rounded-xl bg-white/95 px-4 py-2.5 text-left shadow-lift">
                    <span className="font-display text-lg font-semibold text-primary">
                      {p.caption}
                    </span>
                  </span>
                  <span className="hidden rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white ring-1 ring-white/30 backdrop-blur sm:inline">
                    Trained by Ashok Leyland
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-8 flex items-center justify-center gap-2">
        {TEAM_PHOTOS.map((p, i) => (
          <button
            key={p.src}
            type="button"
            aria-label={`Show ${p.caption}`}
            onClick={() => goTo(i)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === top ? "w-8 bg-primary" : "w-3 bg-border hover:bg-primary/40",
            )}
          />
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── SERVICE EDGE ───────────────────────── */
function ServiceEdge() {
  const usps = [
    {
      icon: LifeBuoy,
      title: "24×7 roadside help",
      text: `Ashok Leyland helpline ${SITE.alHelpline}, day or night.`,
    },
    {
      icon: Truck,
      title: "Pick-up & drop",
      text: "We collect the vehicle from your yard and bring it back serviced.",
    },
    {
      icon: Timer,
      title: "Express service",
      text: "Quick turnaround on routine jobs — back on the route sooner.",
    },
    {
      icon: BadgeCheck,
      title: "AL-trained technicians",
      text: "Diagnostics and repairs done the way the manufacturer intends.",
    },
    {
      icon: ShieldCheck,
      title: "Genuine LEYPARTS",
      text: "Original parts and approved oils that protect your warranty.",
    },
    {
      icon: ReceiptText,
      title: "Estimate before work",
      text: "Every job and charge explained and approved by you first.",
    },
    {
      icon: Building2,
      title: "Fleet & at-site support",
      text: "AMC plans and technicians at your site for larger fleets.",
    },
    {
      icon: Headphones,
      title: "One service advisor",
      text: "A single person who tracks your vehicle from entry to delivery.",
    },
  ];
  return (
    <section
      id="service-edge"
      className="relative isolate overflow-hidden bg-navy py-20 text-white md:py-28"
    >
      <Img
        src={WORKSHOP_PHOTO}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy via-navy/95 to-[#0a2a6b]/90" />
      <div className="bg-grid-dark mask-radial absolute inset-0 -z-10 opacity-50" />
      <div className="absolute -right-32 top-10 -z-10 h-[460px] w-[460px] rounded-full bg-primary/40 blur-[120px]" />
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <Eyebrow light>Service that keeps you earning</Eyebrow>
          <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.08] md:text-[2.75rem]">
            Every hour off the road costs you. <span className="text-sky">We cut it short.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70 md:text-lg">
            An authorised Ashok Leyland workshop built around one goal — your uptime. From a quick
            oil change to a full aggregate overhaul, we get your vehicle back to work fast.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => openEnquiry({ kind: "Book a service" })} className={btn.primary}>
              <Wrench className="h-4 w-4" /> Book a service
            </button>
            <button
              onClick={() => openEnquiry({ kind: "Pick-up & drop service" })}
              className={btn.glass}
            >
              <Truck className="h-4 w-4" /> Request pick-up
            </button>
          </div>
          <a
            href={`tel:${SITE.alHelpline.replace(/\s/g, "")}`}
            className="mt-8 flex max-w-sm items-center gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/15 transition hover:bg-white/10"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky/15 text-sky">
              <LifeBuoy className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
                Breakdown? Call 24×7
              </span>
              <span className="font-display text-xl font-semibold">{SITE.alHelpline}</span>
            </span>
          </a>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {usps.map((u, k) => (
            <Reveal key={u.title} delay={(k % 2) * 80}>
              <div className="group flex h-full gap-4 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.08] hover:ring-sky/40">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-sky text-white shadow-glow">
                  <u.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display font-semibold">{u.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">{u.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="container-x mt-12">
        <Link
          to="/service"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky hover:text-white"
        >
          Explore our service centre <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
