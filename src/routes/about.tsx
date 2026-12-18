import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  Globe2,
  HeartHandshake,
  Leaf,
  MapPin,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { IMG } from "@/data/content";
import { PageHero, btn } from "@/components/site/kit";
import { ContactBand, FeatureGrid, SplitFeature } from "@/components/site/blocks";
import { Reveal } from "@/components/site/Reveal";
import { openEnquiry } from "@/lib/events";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About Bimal Auto Commercial Private Limited",
      `Bimal Auto Commercial Private Limited is the authorised Ashok Leyland dealership from the ${SITE.group.name}, serving businesses in ${SITE.address.state} since ${SITE.group.since}.`,
      IMG.plant,
    ),
  }),
  component: About,
});

const MILESTONES = [
  {
    year: String(SITE.group.since),
    text: `The ${SITE.group.name} begins its automobile journey in ${SITE.address.state}.`,
  },
  {
    year: "Decades",
    text: "Grows into a trusted name for vehicle sales, service and customer care across the region.",
  },
  {
    year: "Today",
    text: "Brings Ashok Leyland's heavy and intermediate commercial vehicles — trucks, tippers and buses — to our customers.",
  },
  {
    year: "Next",
    text: "Building a dedicated sales, service and parts network for commercial vehicle owners and fleets.",
  },
];

function About() {
  const years = new Date().getFullYear() - SITE.group.since;
  return (
    <main>
      <PageHero
        eyebrow="About us"
        title={
          <>
            A trusted name, <span className="text-sky">now moving India's goods and people.</span>
          </>
        }
        sub={`Bimal Auto Commercial Private Limited brings together the ${SITE.group.name}'s ${years}+ years of customer trust and Ashok Leyland's 75+ years of engineering commercial vehicles.`}
        image={IMG.plant}
        crumbs={[{ label: "About Us" }]}
      />

      <SplitFeature
        eyebrow="Who we are"
        title="Your business partner — not just a showroom."
        image={IMG.heroTruckAlt}
        badge={
          <div>
            <p className="font-display text-3xl font-semibold text-primary">{years}+ yrs</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              of the {SITE.group.name}
            </p>
          </div>
        }
      >
        <p>
          Bimal Auto Commercial Private Limited is the authorised Ashok Leyland dealership from the{" "}
          {SITE.group.name}. For decades, families and businesses in {SITE.address.state} have
          trusted the group for honest advice and dependable service.
        </p>
        <p>
          We bring that same promise to commercial vehicles. A truck, tipper or bus is a working
          asset — so we help you choose the right one, finance it, keep it running and grow your
          fleet when the time comes.
        </p>
      </SplitFeature>

      <section className="bg-navy py-20 text-white md:py-28">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sky">
              Ashok Leyland
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
              The flagship of the Hinduja Group, and one of the world's largest bus makers.
            </h2>
            <p className="mt-5 text-white/70">
              Ashok Leyland makes trucks, buses, light commercial vehicles, defence vehicles and
              engines, and serves customers in India and around the world. Its vehicles carry people
              and goods across the country every day.
            </p>
          </Reveal>
          {/* phones: three short stats in a row, the helpline number on its own full-width row */}
          <div className="mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-4">
            {[
              { k: "75+", v: "years of engineering" },
              { k: "10", v: "manufacturing plants" },
              { k: "500+", v: "vehicles made a day" },
              { k: "1800 266 3340", v: "24×7 helpline" },
            ].map((s) => (
              <div
                key={s.v}
                className={cn(
                  "bg-navy p-4 sm:p-6 md:p-8",
                  s.k.length > 8 && "col-span-3 md:col-span-1",
                )}
              >
                <p className="whitespace-nowrap font-display text-xl font-semibold min-[360px]:text-2xl md:text-4xl">
                  {s.k}
                </p>
                <p className="mt-2 text-sm text-white/60">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
              Our journey
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
              Built on trust, one customer at a time.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {MILESTONES.map((m, i) => (
              <Reveal
                as="li"
                key={m.year}
                delay={i * 80}
                className="relative rounded-3xl border border-border bg-white p-7 shadow-soft"
              >
                <span className="font-display text-2xl font-semibold text-gradient">{m.year}</span>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <FeatureGrid
        cols={4}
        eyebrow="What we stand for"
        title="Our promise to every customer."
        items={[
          {
            icon: HeartHandshake,
            title: "Honest advice",
            text: "The right vehicle for your work — even if it's the smaller one.",
          },
          {
            icon: Wrench,
            title: "Uptime first",
            text: "Fast service, genuine parts and support on the road.",
          },
          {
            icon: ShieldCheck,
            title: "Transparency",
            text: "Clear prices, clear paperwork, no surprises.",
          },
          { icon: Users, title: "Long relationships", text: "We grow when your business grows." },
        ]}
      />

      <FeatureGrid
        dark
        cols={4}
        title="Why Ashok Leyland?"
        items={[
          {
            icon: Award,
            title: "Proven on Indian roads",
            text: "Decades of trucks and buses built for local conditions.",
          },
          {
            icon: Globe2,
            title: "Global presence",
            text: "Vehicles sold and serviced across many countries.",
          },
          {
            icon: Leaf,
            title: "Cleaner technology",
            text: "Electric and alternative-fuel technology across the wider Ashok Leyland range.",
          },
          {
            icon: MapPin,
            title: "Nationwide network",
            text: "Service and parts support wherever your route goes.",
          },
        ]}
      />

      <section className="bg-background pt-20 md:pt-28">
        <div className="container-x flex flex-wrap justify-center gap-3">
          <Link to="/vehicles" className={btn.primary}>
            Explore the range
          </Link>
          <Link to="/contact" className={btn.outline}>
            Visit us
          </Link>
        </div>
      </section>
      <div className="pt-20">
        <ContactBand
          title="Let's talk about your business."
          sub="Tell us what you carry and where — we'll recommend the right vehicle."
          onEnquire={() => openEnquiry({ kind: "General enquiry" })}
        />
      </div>
    </main>
  );
}
