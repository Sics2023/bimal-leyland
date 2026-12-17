import { createFileRoute } from "@tanstack/react-router";
import { Building2, FileText, Percent, Timer } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { openEnquiry } from "@/lib/events";
import { IMG } from "@/data/content";
import { VEHICLES, FEATURED, vehicleBySlug } from "@/lib/vehicles";
import { formatLakh } from "@/lib/site";
import { PageHero } from "@/components/site/kit";
import { ContactBand, FeatureGrid } from "@/components/site/blocks";
import { EmiCalculator } from "@/components/site/EmiCalculator";
import { FaqSection } from "@/components/site/sections";
import { Reveal } from "@/components/site/Reveal";

const FAQS = [
  {
    q: "How much down payment do I need?",
    a: "It depends on the lender, your profile and the vehicle. Many commercial vehicle loans finance a large share of the on-road price; our finance desk will show you the options from different lenders.",
  },
  {
    q: "What documents are needed for a commercial vehicle loan?",
    a: "Usually KYC (Aadhaar, PAN), address proof, bank statements, income proof or ITR, and for transporters, details of existing vehicles or contracts. First-time buyers can also apply — ask us what applies to you.",
  },
  {
    q: "Is the EMI shown here final?",
    a: "No — it's an estimate on the ex-showroom price. The final EMI depends on the on-road price, the lender's interest rate, tenure and any fees.",
  },
  {
    q: "Can I repay the loan early?",
    a: "Most lenders allow prepayment or foreclosure, sometimes with a charge. We'll explain the terms of each lender before you sign.",
  },
];

export const Route = createFileRoute("/emi-calculator")({
  head: () => ({
    meta: pageMeta(
      "EMI Calculator & Commercial Vehicle Finance",
      "Estimate the monthly EMI for any Ashok Leyland truck, tipper or bus and apply for commercial vehicle finance through Bimal Auto Commercial Private Limited's lending partners.",
      IMG.finance,
    ),
    scripts: [faqJsonLd(FAQS)],
  }),
  component: Emi,
});

const PRICED = VEHICLES.filter((v) => v.priceFrom != null).sort(
  (a, b) => (a.priceFrom ?? 0) - (b.priceFrom ?? 0),
);

function Emi() {
  const [slug, setSlug] = useState(
    FEATURED.find((f) => f.priceFrom != null)?.slug ?? PRICED[0]?.slug,
  );
  const v = slug ? vehicleBySlug(slug) : undefined;
  const quick = FEATURED.filter((x) => x.priceFrom != null).slice(0, 6);
  return (
    <main>
      <PageHero
        eyebrow="Finance"
        title={
          <>
            Plan your EMI. <span className="text-sky">Own it sooner.</span>
          </>
        }
        sub="Pick a vehicle, set your down payment and tenure, and see an estimated monthly instalment. Our finance desk then finds the best offer from our lending partners."
        image={IMG.finance}
        crumbs={[{ label: "EMI Calculator" }]}
      />

      <section className="bg-background py-14 md:py-20">
        <div className="container-x">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
                Choose a vehicle
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold md:text-3xl">
                {v ? v.name : "Your vehicle"}
              </h2>
              {v && (
                <p className="mt-1 text-sm text-muted-foreground">
                  Ex-showroom from {formatLakh(v.priceFrom)}
                </p>
              )}
            </div>
            <select
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="h-12 rounded-full border border-border bg-white px-5 text-sm font-semibold shadow-soft outline-none focus:border-primary md:w-80"
            >
              {PRICED.map((x) => (
                <option key={x.slug} value={x.slug}>
                  {x.name} — {formatLakh(x.priceFrom)}
                </option>
              ))}
            </select>
          </Reveal>
          <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">
            {quick.map((q) => (
              <button
                key={q.slug}
                onClick={() => setSlug(q.slug)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition",
                  slug === q.slug
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white hover:border-primary",
                )}
              >
                {q.name}
              </button>
            ))}
          </div>
          <div className="mt-8">
            <EmiCalculator key={slug} priceLakh={v?.priceFrom ?? 10} vehicle={v?.name} />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            EMI shown is indicative, on the ex-showroom price from Ashok Leyland. Final terms depend
            on the lender, on-road price and your profile.
          </p>
        </div>
      </section>

      <FeatureGrid
        cols={4}
        eyebrow="Finance desk"
        title="Finance that fits how you earn."
        items={[
          {
            icon: Building2,
            title: "Multiple lenders",
            text: "Banks and NBFCs, including Ashok Leyland's own finance partners.",
          },
          {
            icon: Percent,
            title: "Competitive rates",
            text: "We compare offers so you don't have to visit every lender.",
          },
          {
            icon: Timer,
            title: "Quick approval",
            text: "Fast processing for complete documents — often within days.",
          },
          {
            icon: FileText,
            title: "First-time buyers",
            text: "Schemes for new transporters and owner-drivers too.",
          },
        ]}
      />

      <FaqSection faqs={FAQS} title="Finance questions" />
      <ContactBand
        title="Get your loan offer"
        sub="Share a few details and our finance desk will call you back."
        onEnquire={() => openEnquiry({ kind: "Finance enquiry", vehicle: v?.name })}
        enquireLabel="Apply for finance"
      />
    </main>
  );
}
