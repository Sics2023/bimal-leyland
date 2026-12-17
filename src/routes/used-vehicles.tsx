import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  BadgeIndianRupee,
  CalendarCheck,
  ClipboardCheck,
  FileCheck2,
  Handshake,
  Repeat,
  Search,
  Truck,
} from "lucide-react";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { FEATURES } from "@/lib/site";
import { openEnquiry } from "@/lib/events";
import { IMG } from "@/data/content";
import { PageHero, btn } from "@/components/site/kit";
import { ContactBand, FeatureGrid, SplitFeature, Steps } from "@/components/site/blocks";
import { FaqSection } from "@/components/site/sections";
import { EnquiryForm } from "@/components/site/Enquiry";
import { Reveal } from "@/components/site/Reveal";

const FAQS = [
  {
    q: "Can I exchange my old vehicle for a new Ashok Leyland?",
    a: "Yes. We evaluate your current vehicle (any brand) and adjust its value against your new Ashok Leyland. Bring the RC, insurance and loan papers if any.",
  },
  {
    q: "How is my vehicle's price decided?",
    a: "The value depends on the model, year, kilometres, condition, tyres, body and paperwork. Our evaluator inspects the vehicle and gives you a clear offer.",
  },
  {
    q: "Do you sell used commercial vehicles?",
    a: "Yes, from time to time. Tell us what you're looking for — type, budget and year — and we'll let you know when a matching vehicle is available.",
  },
  {
    q: "What about the RC transfer and loan closure?",
    a: "We help with the RC transfer, NOC and closing any existing loan as part of the exchange.",
  },
];

export const Route = createFileRoute("/used-vehicles")({
  // Hidden while FEATURES.preOwned is off: the page answers "not found".
  beforeLoad: () => {
    if (!FEATURES.preOwned) throw notFound();
  },
  head: () => ({
    meta: pageMeta(
      "Exchange & Pre-owned Commercial Vehicles",
      "Exchange your old truck, tipper or bus for a new Ashok Leyland at Bimal Auto Commercial Private Limited. Fair evaluation, quick payment and help with RC transfer and loan closure.",
      IMG.used,
    ),
    scripts: [faqJsonLd(FAQS)],
  }),
  component: Used,
});

function Used() {
  return (
    <main>
      <PageHero
        eyebrow="Exchange & pre-owned"
        title={
          <>
            Your old vehicle is your <span className="text-sky">down payment.</span>
          </>
        }
        sub="Upgrade to a new Ashok Leyland with a fair value for your current vehicle — any brand, any age. Or tell us what you need and we'll find a pre-owned match."
        image={IMG.used}
        crumbs={[{ label: "Pre-owned" }]}
      >
        <button
          onClick={() => openEnquiry({ kind: "Exchange / used vehicle" })}
          className={btn.primary}
        >
          <Repeat className="h-4 w-4" /> Value my vehicle
        </button>
        <a href="#buy" className={btn.glass}>
          <Search className="h-4 w-4" /> I want to buy used
        </a>
      </PageHero>

      <FeatureGrid
        cols={4}
        eyebrow="Why exchange with us"
        title="An upgrade without the hassle."
        items={[
          {
            icon: ClipboardCheck,
            title: "Transparent evaluation",
            text: "A detailed inspection and a clear, written offer.",
          },
          {
            icon: BadgeIndianRupee,
            title: "Fair value",
            text: "Priced on condition and the current market — not guesswork.",
          },
          {
            icon: FileCheck2,
            title: "Paperwork handled",
            text: "RC transfer, NOC and loan closure support.",
          },
          {
            icon: Handshake,
            title: "One visit",
            text: "Exchange, finance and delivery of the new vehicle together.",
          },
        ]}
      />

      <Steps
        eyebrow="How exchange works"
        title="Four steps to your new vehicle."
        steps={[
          { title: "Share details", text: "Model, year, kilometres and a few photos on WhatsApp." },
          { title: "Inspection", text: "Our evaluator checks the vehicle at your place or ours." },
          {
            title: "Get your offer",
            text: "A clear value adjusted against your new Ashok Leyland.",
          },
          { title: "Drive the new one", text: "We complete the paperwork and hand over the keys." },
        ]}
      />

      <SplitFeature
        eyebrow="Buying used"
        title="Looking for a pre-owned commercial vehicle?"
        image={IMG.heroTruckAlt}
        tint
      >
        <p>
          Our pre-owned stock changes often. Tell us the type of vehicle, the year range and your
          budget, and we'll contact you when a matching, inspected vehicle comes in.
        </p>
        <p>
          Every vehicle we offer is checked for documents, chassis and engine numbers, and its
          mechanical condition.
        </p>
      </SplitFeature>

      <section id="buy" className="scroll-mt-24 bg-background py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
              Sell, exchange or buy
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
              Tell us what you have — or what you need.
            </h2>
            <ul className="mt-6 space-y-3 text-muted-foreground">
              {[
                { icon: Truck, t: "Exchange: mention your current vehicle in the message." },
                { icon: Search, t: "Buying used: mention the type, year and budget." },
                { icon: CalendarCheck, t: "We reply on WhatsApp, usually the same working day." },
              ].map((x) => (
                <li key={x.t} className="flex gap-3">
                  <x.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> {x.t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-lift md:p-8">
              <EnquiryForm defaultKind="Exchange / used vehicle" />
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Exchange questions" />
      <ContactBand
        title="Ready to upgrade?"
        sub="Get a value for your vehicle today."
        onEnquire={() => openEnquiry({ kind: "Exchange / used vehicle" })}
        enquireLabel="Value my vehicle"
      />
    </main>
  );
}
