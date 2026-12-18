import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  HeartHandshake,
  MapPin,
  TrendingUp,
} from "lucide-react";
import { SITE, waHref } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { IMG } from "@/data/content";
import { PageHero, btn } from "@/components/site/kit";
import { FeatureGrid } from "@/components/site/blocks";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: pageMeta(
      "Careers at Bimal Auto Commercial Private Limited",
      "Build your career in commercial vehicles. Sales, service and parts roles at Bimal Auto Commercial Private Limited, the authorised Ashok Leyland dealer.",
      IMG.innovation,
    ),
  }),
  component: Career,
});

// ⚠ PLACEHOLDER openings — replace with the client's real vacancies.
const JOBS = [
  {
    title: "Sales Executive — Trucks & Buses",
    team: "Sales",
    type: "Full-time",
    exp: "2+ years in commercial vehicle or B2B sales",
  },
  {
    title: "Sales Executive — Tippers & Construction",
    team: "Sales",
    type: "Full-time",
    exp: "1+ year in vehicle sales",
  },
  {
    title: "Service Advisor",
    team: "Service",
    type: "Full-time",
    exp: "Diploma / ITI, 2+ years in a CV workshop",
  },
  {
    title: "Diesel Technician",
    team: "Service",
    type: "Full-time",
    exp: "ITI (Diesel Mechanic), heavy vehicle experience preferred",
  },
  {
    title: "Parts Executive",
    team: "Parts",
    type: "Full-time",
    exp: "Experience with automobile spare parts and billing",
  },
  {
    title: "Finance & Insurance Executive",
    team: "Finance",
    type: "Full-time",
    exp: "Experience with vehicle loans or insurance",
  },
];

function Career() {
  return (
    <main>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Drive your career <span className="text-sky">forward.</span>
          </>
        }
        sub={`Join the ${SITE.group.name} and help businesses across ${SITE.address.state} move with Ashok Leyland.`}
        image={IMG.innovation}
        crumbs={[{ label: "Careers" }]}
      />
      <FeatureGrid
        cols={4}
        eyebrow="Why join us"
        title="Grow with a trusted group."
        items={[
          {
            icon: GraduationCap,
            title: "Training",
            text: "Product and technical training with Ashok Leyland.",
          },
          {
            icon: TrendingUp,
            title: "Growth",
            text: "A new dealership — room to take on more, quickly.",
          },
          {
            icon: HeartHandshake,
            title: "People first",
            text: "A group known for looking after its team.",
          },
          {
            icon: Briefcase,
            title: "Real impact",
            text: "Help owners and fleets grow their business.",
          },
        ]}
      />
      <section className="bg-brand-50/60 py-20 md:py-28">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
              Open positions
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
              Current openings
            </h2>
          </Reveal>
          <div className="mt-10 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
            {JOBS.map((j) => (
              <a
                key={j.title}
                href={waHref(
                  `Hi ${SITE.name}, I'd like to apply for the role: ${j.title}. I will share my CV here.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-3 p-6 transition hover:bg-brand-50/60 md:flex-row md:items-center md:justify-between md:p-7"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold">{j.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{j.exp}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 whitespace-nowrap text-xs font-semibold sm:gap-3">
                  <span className="rounded-full bg-brand-50 px-3 py-1.5 text-primary">
                    {j.team}
                  </span>
                  <span className="rounded-full bg-muted px-3 py-1.5">{j.type}</span>
                  <span className="flex items-center gap-1 rounded-full bg-muted px-3 py-1.5">
                    <MapPin className="h-3 w-3" /> {SITE.address.city}
                  </span>
                  <span className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground text-white transition group-hover:bg-primary sm:ml-2">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Don't see your role?{" "}
            <a
              href={waHref(`Hi ${SITE.name}, I'd like to share my CV for future openings.`)}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              Send us your CV on WhatsApp
            </a>{" "}
            or email{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-primary hover:underline">
              {SITE.email}
            </a>
            .
          </p>
          <div className="mt-8">
            <a
              href={waHref(`Hi ${SITE.name}, I'd like to apply for a job.`)}
              target="_blank"
              rel="noreferrer"
              className={btn.primary}
            >
              Apply now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
