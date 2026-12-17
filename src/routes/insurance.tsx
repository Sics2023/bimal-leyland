import { createFileRoute } from "@tanstack/react-router";
import {
  ClipboardCheck,
  FileText,
  Headphones,
  RefreshCcw,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { openEnquiry } from "@/lib/events";
import { IMG } from "@/data/content";
import { PageHero, btn } from "@/components/site/kit";
import { ContactBand, FeatureGrid, SplitFeature, Steps } from "@/components/site/blocks";
import { FaqSection } from "@/components/site/sections";
import { EnquiryForm } from "@/components/site/Enquiry";
import { Reveal } from "@/components/site/Reveal";

const FAQS = [
  {
    q: "Which insurance does a commercial vehicle need?",
    a: "Third-party cover is mandatory by law. A comprehensive (package) policy adds own-damage cover for your vehicle against accidents, fire, theft and natural calamities — recommended for any working vehicle.",
  },
  {
    q: "Can I renew my existing policy through you?",
    a: "Yes. Share your current policy and RC, and we will get renewal quotes from our partner insurers, including no-claim bonus where it applies.",
  },
  {
    q: "What add-ons are worth considering?",
    a: "Common add-ons include zero depreciation, engine protection, roadside assistance and cover for the driver and cleaner. We'll explain which ones make sense for your vehicle's age and use.",
  },
  {
    q: "How do you help with a claim?",
    a: "Inform us and the insurer as soon as possible. We help with the claim intimation, survey at our workshop, cashless repair where available and the paperwork.",
  },
];

export const Route = createFileRoute("/insurance")({
  head: () => ({
    meta: pageMeta(
      "Commercial Vehicle Insurance & Claims",
      "Insurance for Ashok Leyland trucks, tippers and buses — new policies, renewals, add-ons and hands-on claim support at the Bimal Auto Commercial Private Limited workshop.",
      IMG.haulage,
    ),
    scripts: [faqJsonLd(FAQS)],
  }),
  component: Insurance,
});

function Insurance() {
  return (
    <main>
      <PageHero
        eyebrow="Insurance"
        title={
          <>
            Cover that works <span className="text-sky">as hard as you do.</span>
          </>
        }
        sub="New policies, renewals and claims for your commercial vehicle — arranged at the dealership, with repairs at our authorised workshop."
        image={IMG.haulage}
        crumbs={[{ label: "Insurance" }]}
      >
        <button onClick={() => openEnquiry({ kind: "Insurance enquiry" })} className={btn.primary}>
          <ShieldCheck className="h-4 w-4" /> Get an insurance quote
        </button>
      </PageHero>

      <FeatureGrid
        cols={4}
        eyebrow="What we arrange"
        title="Everything insurance, in one place."
        items={[
          {
            icon: ShieldCheck,
            title: "New vehicle cover",
            text: "Comprehensive insurance ready on the day of delivery.",
          },
          {
            icon: RefreshCcw,
            title: "Renewals",
            text: "Compare renewal quotes and keep your no-claim bonus.",
          },
          {
            icon: Zap,
            title: "Useful add-ons",
            text: "Zero depreciation, engine protect, RSA and more.",
          },
          {
            icon: Users,
            title: "Driver & cleaner cover",
            text: "Personal accident cover for the people on board.",
          },
        ]}
      />

      <SplitFeature
        eyebrow="Claims"
        title="When something goes wrong, we handle the running around."
        image={IMG.service}
        tint
      >
        <p>
          An accident already costs you trips. We help you inform the insurer, get the survey done
          at our workshop and repair the vehicle with genuine parts — cashless where the insurer
          allows it.
        </p>
        <p>Our team tracks the claim and the paperwork so you can focus on your business.</p>
      </SplitFeature>

      <Steps
        eyebrow="Claim support"
        title="A clear four-step claim process."
        steps={[
          { title: "Inform us", text: "Call or WhatsApp us with photos and the policy number." },
          { title: "Survey", text: "The insurer's surveyor inspects the vehicle at our workshop." },
          {
            title: "Repair",
            text: "Genuine parts and trained technicians, cashless where possible.",
          },
          { title: "Back on the road", text: "We close the paperwork and hand the vehicle back." },
        ]}
      />

      <FeatureGrid
        dark
        cols={4}
        title="Why insure through the dealership?"
        items={[
          {
            icon: Wrench,
            title: "Repairs done right",
            text: "Authorised workshop and genuine LEYPARTS.",
          },
          {
            icon: Headphones,
            title: "One point of contact",
            text: "We talk to the insurer for you.",
          },
          {
            icon: FileText,
            title: "Less paperwork",
            text: "We help with forms, documents and follow-ups.",
          },
          {
            icon: ClipboardCheck,
            title: "Honest advice",
            text: "Only the cover that fits your vehicle and use.",
          },
        ]}
      />

      <section className="bg-background py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
              Get a quote
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
              Request an insurance quote.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Tell us the vehicle and whether it's a new policy or a renewal. Keep your RC and
              current policy handy.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-lift md:p-8">
              <EnquiryForm defaultKind="Insurance enquiry" />
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Insurance questions" />
      <ContactBand
        title="Had an accident?"
        sub="Call or WhatsApp us — we'll guide you through the claim."
      />
    </main>
  );
}
