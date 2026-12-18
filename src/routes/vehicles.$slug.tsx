import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  FileText,
  IndianRupee,
  MessageCircle,
  Quote,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { SITE, formatLakh, waHref } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, jsonLd, pageMeta } from "@/lib/seo";
import {
  VEHICLES,
  segmentOf,
  vehicleBySlug as vehicleSummary,
  vehiclePath,
  type Vehicle,
  type VehicleFacts,
} from "@/lib/vehicles";
// Full data is only used inside the page component, which loads as its own file. The loader and <head> use the
// small summary, so the full vehicle data never lands in the file every page downloads.
import { specValue, vehicleData as vehicleBySlug } from "@/lib/vehicle-data";
import { openEnquiry } from "@/lib/events";
import { Reveal } from "@/components/site/Reveal";
import { Breadcrumbs, Eyebrow, SectionHeading, VehicleCard, btn } from "@/components/site/kit";
import { EnquiryForm } from "@/components/site/Enquiry";
import { EmiCalculator } from "@/components/site/EmiCalculator";
import { FaqSection } from "@/components/site/sections";
import { Lightbox } from "@/components/site/Lightbox";
import { WhatsAppIcon } from "@/components/site/icons";
import { Img } from "@/components/site/Img";
import { imgSrc, imgSrcSet } from "@/lib/img";

export const Route = createFileRoute("/vehicles/$slug")({
  loader: ({ params }) => {
    const v = vehicleSummary(params.slug);
    if (!v) throw notFound();
    return { slug: v.slug };
  },
  head: ({ loaderData }) => {
    const v = loaderData ? vehicleSummary(loaderData.slug) : undefined;
    if (!v) return {};
    const desc = `Ashok Leyland ${v.name}${v.priceFrom != null ? ` from ${formatLakh(v.priceFrom)}* ex-showroom` : ""}. ${v.keySpecs
      .slice(0, 3)
      .map((s) => `${s.label.toLowerCase()} ${s.value}${s.unit ? " " + s.unit : ""}`)
      .join(", ")}. Variants, full specifications, finance and test drive at ${SITE.name}, Assam.`;
    const h = v.hero0;
    return {
      meta: pageMeta(`Ashok Leyland ${v.name} — Price, Specs & Variants`, desc, h?.desktop),
      // the first hero photo is the biggest thing on screen: fetch the right-size copy straight away
      links: h
        ? [
            {
              rel: "preload",
              as: "image",
              href: imgSrc(h.mobile),
              imageSrcSet: imgSrcSet(h.mobile),
              imageSizes: "100vw",
              media: "(max-width: 767px)",
              fetchPriority: "high",
            },
            {
              rel: "preload",
              as: "image",
              href: imgSrc(h.desktop, 1600),
              imageSrcSet: imgSrcSet(h.desktop),
              imageSizes: "100vw",
              media: "(min-width: 768px)",
              fetchPriority: "high",
            },
          ]
        : [],
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Product",
          name: `Ashok Leyland ${v.name}`,
          brand: { "@type": "Brand", name: "Ashok Leyland" },
          category: v.categoryLabel,
          image: v.images,
          description: desc,
          ...(v.priceFrom != null
            ? {
                offers: {
                  "@type": "Offer",
                  priceCurrency: "INR",
                  price: Math.round(v.priceFrom * 100000),
                  availability: "https://schema.org/InStock",
                  seller: { "@type": "AutoDealer", name: SITE.name },
                },
              }
            : {}),
        }),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: segmentOf(v.segment).label, path: segmentOf(v.segment).path },
          { name: v.name, path: vehiclePath(v) },
        ]),
        faqJsonLd(vehicleFaqs(v, v.facts)),
      ],
    };
  },
  component: VehiclePage,
});

function vehicleFaqs(v: Pick<Vehicle, "name" | "priceFrom" | "variants">, facts: VehicleFacts) {
  const faqs: { q: string; a: string }[] = [];
  const priced = v.variants.filter((x) => x.priceLakh != null);
  faqs.push({
    q: `What is the price of the Ashok Leyland ${v.name} in Assam?`,
    a:
      v.priceFrom != null
        ? `The ${v.name} starts at ${formatLakh(v.priceFrom)} (ex-showroom, as listed by Ashok Leyland)${priced.length > 1 ? `, with ${priced.length} priced variants up to ${formatLakh(Math.max(...priced.map((x) => x.priceLakh!)))}` : ""}. The on-road price in Assam adds registration, insurance and taxes — contact ${SITE.name} for an exact quote.`
        : `Ashok Leyland shares the ${v.name} price on request. Contact ${SITE.name} for the latest ex-showroom and on-road price in Assam.`,
  });
  const payload = facts.payload;
  if (payload)
    faqs.push({
      q: `What is the payload of the ${v.name}?`,
      a: `The ${v.name} has a payload capacity of ${payload}, as specified by Ashok Leyland. Actual payload depends on the variant and load body.`,
    });
  const gvw = facts.gvw;
  if (gvw)
    faqs.push({
      q: `What is the GVW of the ${v.name}?`,
      a: `The ${v.name} is offered with a gross vehicle weight of ${gvw}.`,
    });
  const seats = facts.seats;
  if (seats)
    faqs.push({
      q: `How many people can the ${v.name} seat?`,
      a: `The ${v.name} seating is ${seats}.`,
    });
  const power = facts.power;
  if (power)
    faqs.push({
      q: `How powerful is the ${v.name}?`,
      a: `The ${v.name} produces ${power}${facts.torque ? ` with ${facts.torque} of torque` : ""}.`,
    });
  if (v.variants.length)
    faqs.push({
      q: `Which variants of the ${v.name} are available?`,
      a: `${v.variants.map((x) => x.name).join(", ")}. Our product experts can help you choose the right one for your load and route.`,
    });
  faqs.push({
    q: `Can I get finance for the ${v.name}?`,
    a: `Yes. ${SITE.name} arranges commercial vehicle loans with leading banks and NBFCs, with flexible down payments and tenures. Use the EMI calculator on this page for an estimate.`,
  });
  faqs.push({
    q: `Where can I test drive the ${v.name}?`,
    a: `Book a test drive with ${SITE.name} in ${SITE.address.city}, ${SITE.address.state}. We'll have the vehicle ready at a time that suits you.`,
  });
  return faqs;
}

const SUBNAV = [
  { id: "overview", label: "Overview" },
  { id: "highlights", label: "Highlights" },
  { id: "variants", label: "Variants & Price" },
  { id: "specifications", label: "Specifications" },
  { id: "gallery", label: "Gallery" },
  { id: "applications", label: "Applications" },
  { id: "finance", label: "EMI & Enquiry" },
  { id: "faq", label: "FAQs" },
];

function VehiclePage() {
  const { slug } = Route.useLoaderData();
  const v = vehicleBySlug(slug)!;
  const seg = segmentOf(v.segment);
  const related = VEHICLES.filter((x) => x.category === v.category && x.slug !== v.slug).slice(
    0,
    3,
  );
  const more =
    related.length < 3
      ? VEHICLES.filter((x) => x.segment === v.segment && x.category !== v.category).slice(
          0,
          3 - related.length,
        )
      : [];
  const faqs = useMemo(() => vehicleFaqs(v, vehicleSummary(v.slug)!.facts), [v]);
  const subnav = SUBNAV.filter((s) => {
    if (s.id === "highlights") return v.highlights.length > 0;
    if (s.id === "variants") return v.variants.length > 0 || v.colors.length > 0;
    if (s.id === "specifications") return v.specs.length > 0;
    if (s.id === "gallery") return v.gallery.length > 0;
    if (s.id === "applications") return v.applications.items.length > 0;
    return true;
  });

  return (
    <main>
      <VehicleHero v={v} crumbs={[{ label: seg.label, to: seg.path }, { label: v.name }]} />
      <SubNav v={v} items={subnav} />
      <Overview v={v} />
      {v.highlights.length > 0 && <Highlights v={v} />}
      {(v.variants.length > 0 || v.colors.length > 0) && <Variants v={v} />}
      {v.specs.length > 0 && <Specifications v={v} />}
      {v.gallery.length > 0 && <Gallery v={v} />}
      {v.applications.items.length > 0 && <Applications v={v} />}
      {v.testimonials.length > 0 && <OwnerVoices v={v} />}
      <Finance v={v} />
      <FaqSection
        faqs={faqs}
        eyebrow={`${v.name} FAQs`}
        title={`Everything about the ${v.name}.`}
      />
      {related.length + more.length > 0 && (
        <section className="bg-background py-20 md:py-28">
          <div className="container-x">
            <SectionHeading
              eyebrow="You may also like"
              title={`More from ${v.categoryLabel}`}
              action={
                <Link to={seg.path} className={btn.outline}>
                  All {seg.label.toLowerCase()} <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />
            {/* phones: swipe sideways; desktop: 3 across */}
            <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
              {[...related, ...more].map((x, k) => (
                <Reveal
                  key={x.slug}
                  delay={k * 80}
                  className="w-[85%] shrink-0 snap-center md:w-auto"
                >
                  <VehicleCard v={x} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

/* ───────────── HERO ───────────── */
function VehicleHero({ v, crumbs }: { v: Vehicle; crumbs: { label: string; to?: string }[] }) {
  const slides = v.hero.length ? v.hero : v.gallery.map((g) => ({ desktop: g, mobile: g }));
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
  }, [v.slug]);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => window.clearTimeout(t);
  }, [i, slides.length]);

  return (
    <section className="relative isolate text-white">
      {/* the navy + photo area; the key-spec bar below overlaps its bottom edge */}
      <div className="relative isolate h-[78svh] min-h-[560px] max-h-[860px] overflow-hidden bg-navy">
        {slides.map((s, k) => (
          <picture key={s.desktop + k}>
            <source
              media="(max-width: 767px)"
              srcSet={imgSrcSet(s.mobile) ?? s.mobile}
              sizes="100vw"
            />
            <Img
              src={s.desktop}
              alt={k === 0 ? `Ashok Leyland ${v.name}` : ""}
              fetchPriority={k === 0 ? "high" : "low"}
              loading={k === 0 ? "eager" : "lazy"}
              className={cn(
                "absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1200ms]",
                k === i ? "ken-burns opacity-100" : "opacity-0",
              )}
            />
          </picture>
        ))}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/30 to-navy/60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/80 via-navy/20 to-transparent" />

        <div className="container-x relative flex h-full flex-col justify-end pb-32 pt-28">
          <Breadcrumbs items={crumbs} light />
          <div className="mt-6 max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-700">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-sky ring-1 ring-white/15 backdrop-blur">
              Ashok Leyland · {v.categoryLabel}
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1] md:text-7xl">
              {v.name}
            </h1>
            <p className="mt-5 text-lg text-white/80">
              {v.priceFrom != null ? (
                <>
                  Starting at{" "}
                  <span className="font-display text-2xl font-semibold text-white">
                    {formatLakh(v.priceFrom)}
                  </span>
                  <span className="text-sm text-white/60">* ex-showroom</span>
                </>
              ) : (
                "Price on request — ask for the latest quote"
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => openEnquiry({ kind: "Get a quote", vehicle: v.name })}
                className={btn.primary}
              >
                <IndianRupee className="h-4 w-4" /> Get on-road price
              </button>
              <button
                onClick={() => openEnquiry({ kind: "Book a test drive", vehicle: v.name })}
                className={btn.glass}
              >
                <Calendar className="h-4 w-4" /> Book a test drive
              </button>
              {v.brochure && (
                <a
                  href={v.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btn.glass}
                >
                  <Download className="h-4 w-4" /> Brochure
                </a>
              )}
            </div>
          </div>
          {slides.length > 1 && (
            <div className="absolute bottom-32 right-5 hidden gap-2 md:right-8 md:flex">
              <button
                onClick={() => setI((n) => (n - 1 + slides.length) % slides.length)}
                aria-label="Previous image"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur hover:bg-white/15"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setI((n) => (n + 1) % slides.length)}
                aria-label="Next image"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur hover:bg-white/15"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* key specs — overlapping glass bar */}
      {v.keySpecs.length > 0 && (
        <div className="container-x relative z-10 -mt-[4.5rem] md:-mt-20">
          <div
            className={cn(
              "grid overflow-hidden rounded-3xl bg-white text-foreground shadow-lift",
              v.keySpecs.length >= 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2 md:grid-cols-3",
            )}
          >
            {v.keySpecs.slice(0, 4).map((s, k) => (
              <div
                key={s.label}
                className={cn(
                  "px-5 py-6 md:px-8 md:py-7",
                  k > 0 && "md:border-l",
                  k % 2 === 1 && "border-l",
                  k >= 2 && "border-t md:border-t-0",
                  "border-border",
                )}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {s.label}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold leading-tight xl:text-3xl">
                  {s.value}
                  {s.unit && (
                    <span className="ml-1 text-sm font-medium text-muted-foreground">{s.unit}</span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ───────────── STICKY SUB-NAV ───────────── */
function SubNav({ v, items }: { v: Vehicle; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <div className="sticky top-[72px] z-40 mt-8 border-y border-border bg-white/90 backdrop-blur-xl">
      <div className="container-x flex items-center gap-4">
        <nav
          className="no-scrollbar -mx-2 flex flex-1 gap-1 overflow-x-auto py-2"
          aria-label={`${v.name} sections`}
        >
          {items.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={cn(
                "whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold transition",
                active === s.id
                  ? "bg-foreground text-white"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() => openEnquiry({ kind: "Get a quote", vehicle: v.name })}
          className="hidden whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white md:inline-flex"
        >
          Get on-road price
        </button>
      </div>
    </div>
  );
}

/* ───────────── OVERVIEW ───────────── */
function Overview({ v }: { v: Vehicle }) {
  const points = [
    ...v.highlights
      .slice(0, 4)
      .map((h) => h.text)
      .filter(Boolean),
    ...(v.highlights.length
      ? []
      : v.keySpecs.map((s) => `${s.label.toLowerCase()}: ${s.value}${s.unit ? " " + s.unit : ""}`)),
  ].slice(0, 4);
  return (
    <section id="overview" className="py-20 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Reveal>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight md:text-[2.6rem]">
              The Ashok Leyland {v.name},{" "}
              <span className="text-gradient">ready at {SITE.name}.</span>
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              Part of Ashok Leyland's {v.categoryLabel} line-up
              {v.variants.length > 1 ? `, available in ${v.variants.length} variants` : ""}. See it,
              drive it and finance it with us — our team will help you match the right configuration
              and body to your work.
            </p>
          </Reveal>
          {points.length > 0 && (
            <Reveal delay={100} as="ul" className="mt-8 grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex gap-3 rounded-2xl border border-border bg-white p-4 text-sm leading-relaxed shadow-soft"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {p}
                </li>
              ))}
            </Reveal>
          )}
        </div>
        <Reveal delay={150} className="relative">
          <div className="absolute -inset-3 -z-10 sm:-inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-100 via-white to-transparent" />
          <Img
            src={v.colors[0]?.image || v.gallery[0] || v.thumb}
            alt={`Ashok Leyland ${v.name}`}
            loading="lazy"
            className="w-full rounded-[2rem] object-cover shadow-lift"
          />
          <div className="absolute -bottom-6 left-6 right-6 flex items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-lift md:left-10 md:right-auto md:min-w-[320px]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Ex-showroom from
              </p>
              <p className="font-display text-xl font-semibold">{formatLakh(v.priceFrom)}</p>
            </div>
            <a
              href={waHref(
                `Hi ${SITE.name}, I'm interested in the Ashok Leyland ${v.name}. Please share the on-road price.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── HIGHLIGHTS ───────────── */
function Highlights({ v }: { v: Vehicle }) {
  const withImg = v.highlights.filter((h) => h.image);
  const heading = v.highlightsHeading || `Explore the ${v.name}.`;
  return (
    <section id="highlights" className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
      <div className="bg-grid-dark mask-radial absolute inset-0 opacity-60" />
      <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-primary/40 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading light eyebrow="Highlights" title={heading} />
        {withImg.length >= 2 ? (
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {v.highlights.map((h, k) => (
              <Reveal
                key={h.title + k}
                delay={(k % 2) * 90}
                className="group relative overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10"
              >
                {h.image ? (
                  <Img
                    src={h.image}
                    alt=""
                    loading="lazy"
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="bg-brand-gradient aspect-[16/9] w-full opacity-30" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-sky">
                    {String(k + 1).padStart(2, "0")} · {h.title}
                  </p>
                  <p className="mt-2 max-w-md font-display text-xl font-semibold leading-snug md:text-2xl">
                    {h.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {v.highlights.map((h, k) => (
              <Reveal
                key={h.title + k}
                delay={(k % 4) * 80}
                className="bg-navy/90 p-7 transition hover:bg-[#0a2150]"
              >
                <p className="font-display text-5xl font-semibold text-white/10">
                  {String(k + 1).padStart(2, "0")}
                </p>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-sky">
                  {h.title}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/80">{h.text}</p>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────── VARIANTS + COLOURS ───────────── */
function Variants({ v }: { v: Vehicle }) {
  const named = v.colors.filter((c) => c.name);
  const [ci, setCi] = useState(0);
  const color = named[ci] ?? v.colors[0];
  return (
    <section id="variants" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Know your vehicle"
          title="Variants & prices"
          sub="Ex-showroom prices as listed by Ashok Leyland. Ask us for the on-road price in Assam, including registration and insurance."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-brand-50 via-white to-white p-6 md:p-10">
            {color && (
              <Img
                key={color.image}
                src={color.image}
                alt={`${v.name}${color.name ? ` in ${color.name}` : ""}`}
                loading="lazy"
                sizes="(min-width: 1024px) 576px, 100vw"
                className="mx-auto w-full max-w-xl object-contain animate-in fade-in duration-500"
              />
            )}
            {named.length > 1 && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {named.map((c, k) => (
                  <button
                    key={c.name}
                    onClick={() => setCi(k)}
                    aria-label={c.name}
                    title={c.name}
                    className={cn(
                      "h-9 w-9 rounded-full ring-2 ring-offset-2 transition",
                      k === ci ? "ring-primary" : "ring-transparent hover:ring-border",
                    )}
                    style={{ background: c.hex || "#ccc" }}
                  />
                ))}
                <span className="ml-2 text-sm font-semibold">{named[ci]?.name}</span>
              </div>
            )}
          </Reveal>
          <Reveal delay={100}>
            {v.variants.length > 0 ? (
              <ul className="divide-y divide-border overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft">
                {v.variants.map((x) => (
                  <li key={x.name} className="flex items-center justify-between gap-4 px-6 py-5">
                    <div>
                      <p className="font-display font-semibold">{x.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {x.priceLakh != null ? (
                          <>
                            Ex-showroom from{" "}
                            <b className="text-foreground">{formatLakh(x.priceLakh)}</b>*
                          </>
                        ) : (
                          "Price on request"
                        )}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        openEnquiry({ kind: "Get a quote", vehicle: `${v.name} — ${x.name}` })
                      }
                      className="shrink-0 rounded-full border border-border px-4 py-2 text-xs font-bold text-foreground transition hover:border-primary hover:bg-primary hover:text-white"
                    >
                      Get quote
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-[2rem] border border-border bg-white p-8 shadow-soft">
                <p className="font-display text-xl font-semibold">Configured to your business</p>
                <p className="mt-3 text-muted-foreground">
                  The {v.name} comes in multiple wheelbase, cabin and body options. Tell us your
                  load and route and we'll share the right configuration and price.
                </p>
                <button
                  onClick={() => openEnquiry({ kind: "Get a quote", vehicle: v.name })}
                  className={cn(btn.primary, "mt-6")}
                >
                  Get a configured quote
                </button>
              </div>
            )}
            <p className="mt-4 text-xs text-muted-foreground">
              *Prices are indicative ex-showroom prices from Ashok Leyland and may change without
              notice.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── SPECIFICATIONS ───────────── */
function Specifications({ v }: { v: Vehicle }) {
  const [g, setG] = useState(0);
  const group = v.specs[g] ?? v.specs[0];
  return (
    <section id="specifications" className="bg-white py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Technical specifications"
          title={`${v.name} specifications`}
          action={
            v.brochure ? (
              <a href={v.brochure} target="_blank" rel="noopener noreferrer" className={btn.dark}>
                <FileText className="h-4 w-4" /> Download brochure
              </a>
            ) : undefined
          }
        />
        <Reveal className="mt-12 grid overflow-hidden rounded-[2rem] border border-border lg:grid-cols-[280px_1fr]">
          <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-border bg-background p-3 lg:flex-col lg:border-b-0 lg:border-r">
            {v.specs.map((s, k) => (
              <button
                key={s.group + k}
                onClick={() => setG(k)}
                className={cn(
                  "whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-semibold transition",
                  k === g
                    ? "bg-white text-primary shadow-soft"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {s.group}
              </button>
            ))}
          </div>
          <dl key={g} className="divide-y divide-border bg-white animate-in fade-in duration-300">
            {group.rows.map((r) => (
              <div
                key={r.label}
                className="grid gap-1 px-6 py-4 sm:grid-cols-[1fr_1.4fr] sm:gap-6 md:px-8"
              >
                <dt className="text-sm text-muted-foreground">{r.label}</dt>
                <dd className="text-sm font-semibold text-foreground">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── GALLERY ───────────── */
function Gallery({ v }: { v: Vehicle }) {
  const imgs = Array.from(new Set([...v.gallery, ...v.hero.map((h) => h.desktop)]));
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Gallery" title={`The ${v.name} up close.`} />
        {/* phones: 2 columns, first photo full width; desktop: bento */}
        <div className="mt-12 grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:auto-rows-[240px] md:gap-4">
          {imgs.slice(0, 5).map((src, k) => (
            <Reveal
              key={src}
              delay={(k % 3) * 70}
              className={cn(
                k === 0 && "col-span-2 row-span-2 md:row-span-2",
                k === 3 && "md:col-span-2",
                // phones: after the big photo they pair up; an odd one out spans the full width
                k > 0 &&
                  k === Math.min(imgs.length, 5) - 1 &&
                  (Math.min(imgs.length, 5) - 1) % 2 === 1 &&
                  "max-md:col-span-2",
              )}
            >
              <button
                onClick={() => setOpen(k)}
                className="group relative h-full w-full overflow-hidden rounded-3xl bg-muted"
              >
                <Img
                  src={src}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt={`Ashok Leyland ${v.name} — image ${k + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground opacity-0 transition group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox
        images={imgs}
        index={open}
        onClose={() => setOpen(null)}
        onIndex={setOpen}
        alt={`Ashok Leyland ${v.name}`}
      />
    </section>
  );
}

/* ───────────── APPLICATIONS ───────────── */
function Applications({ v }: { v: Vehicle }) {
  const imgs = v.applications.images.length ? v.applications.images : v.gallery;
  const [k, setK] = useState(0);
  useEffect(() => {
    if (imgs.length < 2) return;
    const t = window.setTimeout(() => setK((n) => (n + 1) % imgs.length), 4500);
    return () => window.clearTimeout(t);
  }, [k, imgs.length]);
  return (
    <section id="applications" className="bg-white py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Built for"
            title="Made for the work you do."
            sub={`The ${v.name} is built for a range of applications. Tell us yours and we'll recommend the right body and variant.`}
          />
          <Reveal className="mt-8 flex flex-wrap gap-2">
            {v.applications.items.map((a, n) => (
              <span
                key={a + n}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold"
              >
                {a}
              </span>
            ))}
          </Reveal>
        </div>
        <Reveal
          delay={100}
          className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-muted shadow-lift"
        >
          {imgs.map((src, n) => (
            <Img
              key={src + n}
              src={src}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt=""
              loading="lazy"
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
                n === k ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
          {imgs.length > 1 && (
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
              {imgs.map((_, n) => (
                <button
                  key={n}
                  onClick={() => setK(n)}
                  aria-label={`Show image ${n + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    n === k ? "w-8 bg-white" : "w-1.5 bg-white/60",
                  )}
                />
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── OWNER VOICES (Ashok Leyland's own testimonials for this model) ───────────── */
function OwnerVoices({ v }: { v: Vehicle }) {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Owners speak" title={`What ${v.name} owners say.`} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {v.testimonials.map((t, k) => (
            <Reveal key={t.author + k} delay={k * 90}>
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-white p-7 shadow-soft">
                <Quote className="h-8 w-8 text-primary/25" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  {t.image ? (
                    <Img
                      src={t.image}
                      alt=""
                      loading="lazy"
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : null}
                  <span>
                    <span className="block text-sm font-semibold">{t.author}</span>
                    <span className="block text-xs text-muted-foreground">{t.place}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Testimonials courtesy of Ashok Leyland.
        </p>
      </div>
    </section>
  );
}

/* ───────────── FINANCE + ENQUIRY ───────────── */
function Finance({ v }: { v: Vehicle }) {
  return (
    <section id="finance" className="bg-background py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Plan your purchase"
          title={<>Work out your EMI, then talk to us.</>}
        />
        <div className="mt-12 grid gap-8 xl:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <EmiCalculator priceLakh={v.priceFrom} vehicle={v.name} />
          </Reveal>
          <Reveal
            delay={100}
            className="rounded-[2rem] border border-border bg-white p-7 shadow-soft md:p-9"
          >
            <p className="font-display text-2xl font-semibold">Enquire about the {v.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Price, test drive or finance — one form, quick reply.
            </p>
            <div className="mt-6">
              <EnquiryForm defaultVehicle={v.name} compact />
            </div>
            <a
              href={waHref(`Hi ${SITE.name}, I'd like details of the Ashok Leyland ${v.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-[#128C7E]"
            >
              <MessageCircle className="h-4 w-4" /> Or just say hi on WhatsApp
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
