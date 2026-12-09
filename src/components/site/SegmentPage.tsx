import { Link } from "@tanstack/react-router";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { formatLakh } from "@/lib/site";
import {
  CATEGORIES,
  priceRange,
  segmentOf,
  vehiclesIn,
  vehiclesInSegment,
  type SegmentKey,
} from "@/lib/vehicles";
import { openEnquiry } from "@/lib/events";
import { Reveal } from "@/components/site/Reveal";
import { IconTile, PageHero, SectionHeading, VehicleCard, btn } from "@/components/site/kit";
import { FaqSection, AfterSales } from "@/components/site/sections";

export type SegmentContent = {
  segment: SegmentKey;
  heroImage: string;
  title: React.ReactNode;
  sub: string;
  introTitle: React.ReactNode;
  intro: string;
  sideImage: string;
  features: { icon: LucideIcon; title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

/** Shared layout for /trucks, /buses and /light-commercial-vehicles. */
export function SegmentPage(c: SegmentContent) {
  const seg = segmentOf(c.segment);
  const cats = CATEGORIES.filter((x) => x.segment === c.segment);
  const all = vehiclesInSegment(c.segment);
  const pr = priceRange(all);
  return (
    <main>
      <PageHero
        eyebrow={`Ashok Leyland ${seg.label}`}
        title={c.title}
        sub={c.sub}
        image={c.heroImage}
        crumbs={[{ label: "Vehicles", to: "/vehicles" }, { label: seg.label }]}
      >
        <a href="#range" className={btn.primary}>
          See all {all.length} models <ArrowRight className="h-4 w-4" />
        </a>
        <button onClick={() => openEnquiry({ kind: "Get a quote" })} className={btn.glass}>
          Talk to a product expert
        </button>
      </PageHero>

      {/* category jump bar */}
      <div className="sticky top-[72px] z-40 border-b border-border bg-white/90 backdrop-blur-xl">
        <div className="container-x no-scrollbar flex gap-1 overflow-x-auto py-2">
          {cats.map((x) => (
            <a
              key={x.key}
              href={`#${x.key}`}
              className="whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              {x.label}{" "}
              <span className="ml-1 text-xs text-primary">{vehiclesIn(x.key).length}</span>
            </a>
          ))}
        </div>
      </div>

      <section className="py-20 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow={seg.tagline} title={c.introTitle} sub={c.intro} />
            <Reveal className="mt-8 grid grid-cols-3 gap-4">
              <Stat value={String(all.length)} label="Models" />
              <Stat
                value={String(cats.length)}
                label={cats.length === 1 ? "Category" : "Categories"}
              />
              <Stat
                value={pr ? formatLakh(pr.min).replace("₹ ", "₹") : "—"}
                label="Starting price*"
              />
            </Reveal>
          </div>
          <Reveal delay={120}>
            <img
              src={c.sideImage}
              alt=""
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
            />
          </Reveal>
        </div>
      </section>

      <div id="range">
        {cats.map((x, k) => {
          const list = vehiclesIn(x.key);
          return (
            <section
              key={x.key}
              id={x.key}
              className={k % 2 === 0 ? "bg-white py-20 md:py-24" : "py-20 md:py-24"}
            >
              <div className="container-x">
                <SectionHeading eyebrow={`${list.length} models`} title={x.label} sub={x.blurb} />
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((v, n) => (
                    <Reveal key={v.slug} delay={(n % 3) * 70}>
                      <VehicleCard v={v} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div className="bg-grid-dark mask-radial absolute inset-0 opacity-60" />
        <div className="container-x relative">
          <SectionHeading
            light
            eyebrow="Why Ashok Leyland"
            title={`Engineered for the way India works.`}
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {c.features.map((f, k) => (
              <Reveal key={f.title} delay={k * 70} className="bg-navy/95 p-7">
                <IconTile icon={f.icon} light />
                <p className="mt-6 font-display text-lg font-semibold">{f.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{f.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap gap-3">
            <Link to="/vehicle-advisor" className={btn.white}>
              Help me choose <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/emi-calculator" className={btn.glass}>
              Calculate EMI
            </Link>
          </Reveal>
        </div>
      </section>

      <AfterSales />
      <FaqSection faqs={c.faqs} eyebrow={`${seg.label} FAQs`} />
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-soft">
      <p className="font-display text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
