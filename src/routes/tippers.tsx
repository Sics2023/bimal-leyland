import { createFileRoute } from "@tanstack/react-router";
import { Gauge, HardHat, ShieldCheck, Wrench } from "lucide-react";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { IMG } from "@/data/content";
import { SegmentPage, type SegmentContent } from "@/components/site/SegmentPage";

const C: SegmentContent = {
  segment: "construction",
  heroImage: IMG.heroTipper,
  title: (
    <>
      Tippers and mixers <span className="text-sky">built for tough sites.</span>
    </>
  ),
  sub: "Ashok Leyland tippers from 8x4 to 10x4, transit mixers and boom pumps — for quarries, mines, road projects and ready-mix concrete across the North East.",
  introTitle: <>Made for the heaviest jobs in construction.</>,
  intro:
    "Aggregates from a quarry, coal from a mine or concrete to a high-rise — these vehicles work long shifts on rough ground. Strong chassis, high-torque engines and our at-site service support keep them earning.",
  sideImage: IMG.segConstruction,
  features: [
    {
      icon: HardHat,
      title: "Built for rough sites",
      text: "Heavy-duty chassis, suspension and bodies made for quarry and mining work.",
    },
    {
      icon: Gauge,
      title: "Torque when loaded",
      text: "Engines tuned for steep, loaded climbs and slow, heavy work.",
    },
    {
      icon: Wrench,
      title: "At-site service",
      text: "Scheduled maintenance and technicians at your site to cut downtime.",
    },
    {
      icon: ShieldCheck,
      title: "Uptime support",
      text: `Genuine LEYPARTS, AMC plans and the 24×7 helpline ${SITE.alHelpline}.`,
    },
  ],
  faqs: [
    {
      q: "Which tipper is right for my work?",
      a: "It depends on the material, the site and the haul distance. 8x4 tippers suit heavy mining and quarry work, 10x2 and 10x4 models carry bigger payloads where the law allows it. Tell us your application and we'll recommend the configuration and body.",
    },
    {
      q: "Do you supply transit mixers and boom pumps?",
      a: "Yes. We supply Ashok Leyland transit mixer chassis and boom pump applications, with the mixer drum or pump arranged through approved body partners.",
    },
    {
      q: "Can you service tippers at our site?",
      a: "Yes. For contractors and fleets we arrange at-site service, scheduled maintenance and Annual Maintenance Contracts.",
    },
    {
      q: "Are the prices on-road?",
      a: "No — they are ex-showroom starting prices as listed by Ashok Leyland. Contact us for the on-road price with body, registration and insurance.",
    },
  ],
};

export const Route = createFileRoute("/tippers")({
  head: () => ({
    meta: pageMeta(
      "Ashok Leyland Tippers, Transit Mixers & Boom Pumps",
      `Ashok Leyland 8x4, 10x2 and 10x4 tippers, transit mixers and boom pumps at ${SITE.name}, Assam. Prices, specs, finance and at-site service.`,
      IMG.heroTipper,
    ),
    scripts: [faqJsonLd(C.faqs)],
  }),
  component: () => <SegmentPage {...C} />,
});
