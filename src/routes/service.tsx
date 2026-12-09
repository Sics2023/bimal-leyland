import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarCheck,
  Cog,
  Gauge,
  LifeBuoy,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Timer,
  Wrench,
} from "lucide-react";
import { SITE, telHref } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { faqJsonLd } from "@/lib/seo";
import { openEnquiry } from "@/lib/events";
import { IMG } from "@/data/content";
import { PageHero, btn } from "@/components/site/kit";
import { ContactBand, FeatureGrid, SplitFeature, Steps } from "@/components/site/blocks";
import { FaqSection } from "@/components/site/sections";
import { EnquiryForm } from "@/components/site/Enquiry";
import { Reveal } from "@/components/site/Reveal";

const FAQS = [
  {
    q: "How do I book a service at Bimal Leyland?",
    a: "Use the booking form on this page, WhatsApp us or call the service desk. Share your vehicle model, registration number and preferred date — we confirm the slot and an estimate.",
  },
  {
    q: "What do I do if my vehicle breaks down on the highway?",
    a: `Call the Ashok Leyland 24×7 helpline on ${SITE.alHelpline}. Share your location and vehicle number — the nearest authorised workshop or mobile van is dispatched. You can also call us directly.`,
  },
  {
    q: "Do you use genuine parts?",
    a: "Yes. We fit only genuine Ashok Leyland LEYPARTS and AL-approved lubricants, which keeps your warranty valid and your vehicle running as designed.",
  },
  {
    q: "What is an Annual Maintenance Contract (AMC)?",
    a: "An AMC covers scheduled maintenance for a fixed, pre-agreed cost, so you can plan your running expenses. Talk to our service advisor for the plan that suits your fleet size and routes.",
  },
  {
    q: "Can you service a fleet at our site?",
    a: "Yes. For fleets we can arrange at-site support and scheduled visits so your vehicles spend less time off the road.",
  },
];

export const Route = createFileRoute("/service")({
  head: () => ({
    meta: pageMeta(
      "Ashok Leyland Service Centre — Book a Service",
      "Authorised Ashok Leyland service at Bimal Leyland: trained technicians, genuine LEYPARTS, AMC plans, at-site fleet support and the 24×7 AL helpline.",
      IMG.service,
    ),
    scripts: [faqJsonLd(FAQS)],
  }),
  component: Service,
});

function Service() {
  return (
    <main>
      <PageHero
        eyebrow="Service & support"
        title={
          <>
            Built to keep you <span className="text-sky">on the road.</span>
          </>
        }
        sub="Every hour off the road costs you money. Our authorised workshop, trained technicians and genuine parts are there to get you back to earning — fast."
        image={IMG.service}
        crumbs={[{ label: "Service" }]}
      >
        <button onClick={() => openEnquiry({ kind: "Book a service" })} className={btn.primary}>
          <CalendarCheck className="h-4 w-4" /> Book a service
        </button>
        <a href={`tel:${SITE.alHelpline.replace(/\s/g, "")}`} className={btn.glass}>
          <LifeBuoy className="h-4 w-4" /> 24×7 helpline {SITE.alHelpline}
        </a>
      </PageHero>

      {/* helpline strip */}
      <section className="relative z-10 -mt-10">
        <div className="container-x">
          <Reveal>
            <div className="grid gap-px overflow-hidden rounded-3xl bg-border shadow-lift sm:grid-cols-3">
              {[
                { icon: Phone, k: "Service desk", v: SITE.phone, href: telHref() },
                {
                  icon: LifeBuoy,
                  k: "AL 24×7 roadside",
                  v: SITE.alHelpline,
                  href: `tel:${SITE.alHelpline.replace(/\s/g, "")}`,
                },
                {
                  icon: MapPin,
                  k: "Workshop",
                  v: `${SITE.address.line2}, ${SITE.address.state}`,
                  href: "/contact",
                },
              ].map((x) => (
                <a
                  key={x.k}
                  href={x.href}
                  className="flex items-center gap-4 bg-white p-6 transition hover:bg-brand-50"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-primary">
                    <x.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {x.k}
                    </span>
                    <span className="font-display text-lg font-semibold">{x.v}</span>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <FeatureGrid
        eyebrow="What we do"
        title="Complete care for every Ashok Leyland."
        sub="From a pick-up to a 49-tonne tractor-trailer, our workshop is equipped for the full range."
        items={[
          {
            icon: Wrench,
            title: "Periodic maintenance",
            text: "Service at AL-specified intervals with checklists built for your model and duty cycle.",
          },
          {
            icon: Gauge,
            title: "Diagnostics",
            text: "Computerised diagnostics to find electrical and engine faults quickly and accurately.",
          },
          {
            icon: Cog,
            title: "Aggregate repair & AL Recon",
            text: "Engine, gearbox and axle repair — or factory-reconditioned aggregates to cut downtime and cost.",
          },
          {
            icon: ShieldCheck,
            title: "Warranty & AMC",
            text: "Warranty work handled in-house, plus Annual Maintenance Contracts for predictable running costs.",
          },
          {
            icon: Timer,
            title: "Express service",
            text: "Quick turnaround for routine jobs so the vehicle is back on its route the same day where possible.",
          },
          {
            icon: BadgeCheck,
            title: "Genuine LEYPARTS",
            text: "Original-spec parts and lubricants that protect performance, mileage and your warranty.",
          },
        ]}
      />

      <SplitFeature
        eyebrow="On the highway"
        title="Breakdown? Help is one call away."
        image={IMG.avtrSunset}
        tint
        badge={
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              AL helpline · 24×7
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-primary">
              {SITE.alHelpline}
            </p>
          </div>
        }
      >
        <p>
          Ashok Leyland runs a 24×7 roadside assistance network across India. Call the toll-free
          helpline with your location and vehicle number and the nearest authorised workshop or
          service van is sent to you.
        </p>
        <p>
          Within our area, our own team responds too — call our service desk and we will coordinate
          the repair, parts and towing if needed.
        </p>
      </SplitFeature>

      <SplitFeature
        eyebrow="For fleets"
        title="At-site support and AMC for your fleet."
        image={IMG.atSite}
        reverse
      >
        <p>
          Running ten vehicles or a hundred? We can schedule maintenance around your operations,
          bring technicians to your yard and keep service records for every vehicle.
        </p>
        <p>
          Pair this with an AMC and connected-vehicle tools (iAlert telematics and the AL Care app,
          where available on your model) to track health, location and service due dates.
        </p>
      </SplitFeature>

      <FeatureGrid
        dark
        cols={4}
        eyebrow="Ashok Leyland Total Care"
        title="Backed by the manufacturer's network."
        items={[
          {
            icon: LifeBuoy,
            title: "24×7 roadside help",
            text: `Toll-free ${SITE.alHelpline}, anywhere in India.`,
          },
          {
            icon: Cog,
            title: "AL Recon",
            text: "Reconditioned aggregates with factory quality checks.",
          },
          {
            icon: Smartphone,
            title: "AL Care app & iAlert",
            text: "Service booking, alerts and vehicle tracking on supported models.",
          },
          {
            icon: ShieldCheck,
            title: "Warranty",
            text: "Manufacturer warranty honoured at every authorised workshop.",
          },
        ]}
      />

      <Steps
        eyebrow="How it works"
        title="Booking a service takes a minute."
        steps={[
          {
            title: "Tell us the vehicle",
            text: "Model, registration number and what needs attention.",
          },
          { title: "Pick a slot", text: "We confirm the date and give you an estimate up-front." },
          {
            title: "Drive back to work",
            text: "Get a clear invoice, service record and next due date.",
          },
        ]}
      />

      <section id="book" className="bg-brand-50/60 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
              Book a service
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
              Request a service slot.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Fill in the form and we'll confirm your booking on WhatsApp. For a breakdown, please
              call the helpline instead.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-lift md:p-8">
              <EnquiryForm defaultKind="Book a service" />
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Service questions" />
      <ContactBand
        title="Need help right now?"
        sub="Call our service desk or message us on WhatsApp."
        onEnquire={() => openEnquiry({ kind: "Book a service" })}
        enquireLabel="Book a service"
      />
    </main>
  );
}
