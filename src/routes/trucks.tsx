import { createFileRoute } from "@tanstack/react-router";
import { Cog, Fuel, Gauge, ShieldCheck } from "lucide-react";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { IMG } from "@/data/content";
import { SegmentPage, type SegmentContent } from "@/components/site/SegmentPage";

const C: SegmentContent = {
  segment: "trucks",
  heroImage: IMG.heroTruckAlt,
  title: (
    <>
      Trucks that move <span className="text-sky">more, for less.</span>
    </>
  ),
  sub: "ICV trucks, multi-axle (MAV) haulage and tractor-trailers from 9 to 55 tonnes — Ashok Leyland's truck range for every load and every road in the North East.",
  introTitle: <>From city distribution to long-haul.</>,
  intro:
    "Whether it's goods across Guwahati, cement to Arunachal or containers across the country, there's an Ashok Leyland truck built for the job — from the BOSS and ecomet STAR ICVs to the modular AVTR multi-axle haulage and tractor range.",
  sideImage: IMG.tipper,
  features: [
    {
      icon: Cog,
      title: "Modular AVTR platform",
      text: "Configurations engineered for your application — axles, cabins, wheelbases and bodies.",
    },
    {
      icon: Gauge,
      title: "Proven H-series engines",
      text: "Strong low-end torque for loaded climbs and highway cruising alike.",
    },
    {
      icon: Fuel,
      title: "Lower cost per km",
      text: "Fuel-efficient engines and long service intervals that protect your margins.",
    },
    {
      icon: ShieldCheck,
      title: "Uptime support",
      text: `Authorised service, genuine parts and the 24×7 helpline ${SITE.alHelpline}.`,
    },
  ],
  faqs: [
    {
      q: "Which Ashok Leyland truck is right for me?",
      a: "It depends on your typical load, route and body. ICV trucks like the BOSS and ecomet STAR suit 9–19 tonne distribution; multi-axle (MAV) AVTR haulage covers 19–49 tonnes; tractors pull 40–55 tonne trailers. For construction, see our tippers and transit mixers. Try our Vehicle Advisor or talk to us.",
    },
    {
      q: "Do you arrange load bodies for trucks?",
      a: "Yes. We help you choose high-side decks, containers, tipper bodies and more through approved body builders, and include them in your quotation.",
    },
    {
      q: "Can I finance a truck through Bimal Auto Commercial Private Limited?",
      a: "Yes. We work with leading banks and NBFCs for truck loans with flexible tenures and down payments, subject to lender approval.",
    },
    {
      q: "Are truck prices on the website on-road?",
      a: "No — they are ex-showroom starting prices as listed by Ashok Leyland. Contact us for the on-road price with body, registration and insurance.",
    },
  ],
};

export const Route = createFileRoute("/trucks")({
  head: () => ({
    meta: pageMeta(
      "Ashok Leyland Trucks — ICV, Multi-Axle Haulage & Tractors",
      "Explore Ashok Leyland trucks at Bimal Auto Commercial Private Limited, Assam: BOSS, ecomet STAR, Partner Super, AVTR multi-axle haulage and tractor-trailers. Prices, specs and finance.",
      IMG.heroTruckAlt,
    ),
    scripts: [faqJsonLd(C.faqs)],
  }),
  component: () => <SegmentPage {...C} />,
});
