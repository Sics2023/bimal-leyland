import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarCheck,
  Camera,
  Clock,
  Cog,
  Gauge,
  Handshake,
  LifeBuoy,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Timer,
  Truck,
  Warehouse,
  Wrench,
} from "lucide-react";
import { SITE, telHref } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { faqJsonLd } from "@/lib/seo";
import { openEnquiry } from "@/lib/events";
import { IMG, WORKSHOP_PHOTO } from "@/data/content";
import { PageHero, btn } from "@/components/site/kit";
import { ContactBand, FeatureGrid, SplitFeature, Steps } from "@/components/site/blocks";
import { FaqSection } from "@/components/site/sections";
import { EnquiryForm } from "@/components/site/Enquiry";
import { Reveal } from "@/components/site/Reveal";
import { Img } from "@/components/site/Img";

const FAQS = [
  {
    q: "How do I book a service at Bimal Auto Commercial Private Limited?",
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
    q: "Do you offer pick-up and drop for service?",
    a: "Yes. Request a pick-up with your vehicle number and address — our driver collects the vehicle from your yard or site, and we return it after the service. Ask our service desk about the coverage area and any charges for your location.",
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
      "Authorised Ashok Leyland service at Bimal Auto Commercial Private Limited: trained technicians, genuine LEYPARTS, AMC plans, at-site fleet support and the 24×7 AL helpline.",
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
        <PickupBanner />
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
        sub="From an ICV to a 55-tonne tractor-trailer, our workshop is equipped for the full range."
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

      <PickupDrop />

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

const PICKUP_TRUST = [
  { icon: ShieldCheck, label: "Safe & insured handling" },
  { icon: Clock, label: "Saves your time" },
  { icon: Warehouse, label: "From your yard or site" },
  { icon: Handshake, label: "Trusted Bimal service care" },
];

/** Pick-up & drop call-out in the hero (same idea as the Bimal Maruti service page). */
function PickupBanner() {
  return (
    <div className="mt-6 basis-full">
      <button
        type="button"
        onClick={() => openEnquiry({ kind: "Pick-up & drop service" })}
        className="group flex w-full max-w-xl items-center gap-4 rounded-2xl bg-white/10 p-4 text-left ring-1 ring-white/20 backdrop-blur-xl transition hover:bg-white/15 hover:ring-sky/50"
      >
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-sky text-white shadow-glow">
          <Truck className="h-6 w-6" />
        </span>
        <span className="flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-sky">
            Now available
          </span>
          <span className="mt-0.5 block font-display text-lg font-semibold text-white">
            Pick-up &amp; drop for your vehicle
          </span>
          <span className="block text-sm text-white/65">
            We collect it, service it and bring it back.
          </span>
        </span>
        <span className="hidden rounded-full bg-white px-4 py-2 text-xs font-semibold text-foreground transition group-hover:bg-sky group-hover:text-white sm:inline">
          Request
        </span>
      </button>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        {PICKUP_TRUST.map((t, i) => (
          <span
            key={t.label}
            className={
              "flex items-center gap-2.5 text-[13px] font-semibold leading-tight text-white/85" +
              (i > 0 ? " sm:border-l sm:border-white/20 sm:pl-6" : "")
            }
          >
            <t.icon className="h-6 w-6 shrink-0 text-sky" strokeWidth={1.5} />
            {t.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Full pick-up & drop section: how it works + request button. */
function PickupDrop() {
  const steps = [
    {
      icon: CalendarCheck,
      title: "Request a pick-up",
      text: "Share your vehicle number, address and a convenient date.",
    },
    {
      icon: Camera,
      title: "We collect the vehicle",
      text: "Our licensed driver records km, fuel and photos at hand-over.",
    },
    {
      icon: Wrench,
      title: "Serviced at our workshop",
      text: "You approve the estimate first, and get updates on WhatsApp.",
    },
    {
      icon: Truck,
      title: "Delivered back to you",
      text: "Returned to your yard or site with the invoice and service record.",
    },
  ];
  return (
    <section id="pickup-drop" className="scroll-mt-24 bg-brand-50/60 py-20 md:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-navy shadow-lift">
            <Img
              src={WORKSHOP_PHOTO}
              alt="Technician servicing a vehicle (demo photo)"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-3 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lift ring-1 ring-border md:-right-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-primary">
              <Truck className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Pick-up &amp; drop
              </span>
              <span className="font-display text-lg font-semibold">From your doorstep</span>
            </span>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
              Pick-up &amp; drop
            </p>
            <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
              Your vehicle serviced — <span className="text-gradient">without the trip.</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Your driver stays on the job while we take care of the service. We collect the vehicle
              from your yard, site or office and bring it back ready to work.
            </p>
          </Reveal>
          <ol className="mt-8 space-y-3">
            {steps.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 70}>
                <div className="flex gap-4 rounded-2xl border border-border bg-white p-4 shadow-soft">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient font-display text-sm font-semibold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="flex items-center gap-2 font-display font-semibold">
                      <st.icon className="h-4 w-4 text-primary" /> {st.title}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{st.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => openEnquiry({ kind: "Pick-up & drop service" })}
              className={btn.primary}
            >
              <Truck className="h-4 w-4" /> Request a pick-up
            </button>
            <p className="text-xs text-muted-foreground">
              Ask our service desk about coverage and any charges for your area.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
