import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  Boxes,
  Droplets,
  PackageSearch,
  ShieldCheck,
  Truck,
  Wallet,
  Wrench,
} from "lucide-react";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { openEnquiry } from "@/lib/events";
import { IMG } from "@/data/content";
import { PageHero, btn } from "@/components/site/kit";
import { ContactBand, FeatureGrid, SplitFeature } from "@/components/site/blocks";
import { FaqSection } from "@/components/site/sections";
import { Reveal } from "@/components/site/Reveal";

const FAQS = [
  {
    q: "How do I know a part is genuine?",
    a: "Genuine Ashok Leyland LEYPARTS come in branded packaging with security labels and a part number. Buying from an authorised dealer like Bimal Auto Commercial Private Limited is the surest way to get the real part.",
  },
  {
    q: "Can I order parts without bringing the vehicle?",
    a: "Yes. Share the part number, or your vehicle model and chassis number, and we will check availability and price. Counter pick-up is available at our parts store.",
  },
  {
    q: "Do you supply fleet owners and retailers?",
    a: "Yes. We supply fleet operators, workshops and retailers. Ask us about bulk orders and regular supply.",
  },
  {
    q: "Does a non-genuine part affect my warranty?",
    a: "Using non-genuine parts can affect performance and may affect warranty claims for related components. We recommend genuine LEYPARTS for every repair.",
  },
];

export const Route = createFileRoute("/genuine-parts")({
  head: () => ({
    meta: pageMeta(
      "Genuine Ashok Leyland Spare Parts — LEYPARTS",
      "Buy genuine Ashok Leyland LEYPARTS, lubricants and accessories at Bimal Auto Commercial Private Limited. Engine, brake, clutch, suspension and filter parts for trucks, tippers and buses.",
      IMG.leyparts,
    ),
    scripts: [faqJsonLd(FAQS)],
  }),
  component: Parts,
});

const RANGE = [
  "Engine parts",
  "Filters",
  "Brakes",
  "Clutch",
  "Suspension",
  "Electricals",
  "Transmission",
  "Axle",
  "Body & cabin",
  "Lubricants",
  "Tyres & batteries",
  "Accessories",
];

function Parts() {
  return (
    <main>
      <PageHero
        eyebrow="Genuine parts"
        title={
          <>
            The right part. <span className="text-sky">The first time.</span>
          </>
        }
        sub="Genuine Ashok Leyland LEYPARTS are made to the same specification as the parts your vehicle left the factory with — so they fit right, last longer and keep your warranty safe."
        image={IMG.parts}
        crumbs={[{ label: "Genuine Parts" }]}
      >
        <button
          onClick={() => openEnquiry({ kind: "Genuine parts enquiry" })}
          className={btn.primary}
        >
          <PackageSearch className="h-4 w-4" /> Check a part
        </button>
      </PageHero>

      <SplitFeature
        eyebrow="LEYPARTS"
        title="Why genuine parts pay for themselves."
        image={IMG.leyparts}
        badge={
          <div>
            <p className="font-display text-3xl font-semibold text-primary">89,000+</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              parts in the AL range
            </p>
          </div>
        }
      >
        <p>
          A cheaper part that fails early costs more — in towing, repeat labour and days off the
          road. LEYPARTS are tested for the loads, heat and roads Ashok Leyland vehicles work on
          every day.
        </p>
        <p>
          We stock fast-moving parts for the vehicles most common in our region and can order the
          rest through the Ashok Leyland parts network.
        </p>
      </SplitFeature>

      <section className="bg-brand-50/60 py-20 md:py-28">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
              What we stock
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
              Every system, covered.
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {RANGE.map((r, i) => (
              <Reveal key={r} delay={(i % 6) * 50}>
                <button
                  onClick={() => openEnquiry({ kind: "Genuine parts enquiry", vehicle: r })}
                  className="group flex h-full w-full flex-col items-start rounded-2xl border border-border bg-white p-5 text-left shadow-soft transition hover:-translate-y-1 hover:border-primary"
                >
                  <span className="font-display text-xs font-semibold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-6 font-semibold">{r}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FeatureGrid
        cols={4}
        eyebrow="Our parts counter"
        title="Buying parts from us."
        items={[
          {
            icon: BadgeCheck,
            title: "100% genuine",
            text: "Sourced directly from Ashok Leyland. No grey-market stock.",
          },
          {
            icon: Boxes,
            title: "Ready stock",
            text: "Fast-moving parts on the shelf for quick repairs.",
          },
          {
            icon: Truck,
            title: "Fleet & retail supply",
            text: "Regular supply for fleets, workshops and retailers.",
          },
          {
            icon: Wallet,
            title: "Transparent pricing",
            text: "Prices as per Ashok Leyland's list, with a proper invoice.",
          },
          {
            icon: Droplets,
            title: "Approved lubricants",
            text: "Engine oil, gear oil and coolant approved for your engine.",
          },
          {
            icon: Wrench,
            title: "Fitment at the workshop",
            text: "Have it fitted by trained technicians in the same visit.",
          },
          {
            icon: ShieldCheck,
            title: "Warranty-safe",
            text: "Genuine parts protect your vehicle and parts warranty.",
          },
          {
            icon: PackageSearch,
            title: "Part finder",
            text: "Send a part number or chassis number on WhatsApp.",
          },
        ]}
      />

      <FaqSection faqs={FAQS} title="Parts questions" />
      <ContactBand
        title="Looking for a specific part?"
        sub="Send us the part number or your chassis number — we'll check stock and price."
        onEnquire={() => openEnquiry({ kind: "Genuine parts enquiry" })}
        enquireLabel="Send a parts enquiry"
      />
    </main>
  );
}
