import { createFileRoute } from "@tanstack/react-router";
import { BadgeIndianRupee, Fuel, Package, ShieldCheck } from "lucide-react";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { IMG } from "@/data/content";
import { SegmentPage, type SegmentContent } from "@/components/site/SegmentPage";

const C: SegmentContent = {
  segment: "lcv",
  heroImage: IMG.heroPickup,
  title: (
    <>
      Small vehicles. <span className="text-sky">Big earnings.</span>
    </>
  ),
  sub: "The Dost and Bada Dost pick-ups, Saathi, Partner trucks and MiTR passenger vehicles — light commercials that work as hard as you do.",
  introTitle: <>The last-mile range Assam's entrepreneurs rely on.</>,
  intro:
    "From kirana deliveries to vegetables, gas cylinders and building material — choose diesel, CNG or twin-fuel pick-ups, 4 and 6 tyre Partner trucks, or MiTR school, staff and ambulance vehicles.",
  sideImage: IMG.pickupSunset,
  features: [
    {
      icon: Package,
      title: "More payload, longer decks",
      text: "Carry more per trip with best-in-class payload and load-body options.",
    },
    {
      icon: Fuel,
      title: "Diesel, CNG & twin-fuel",
      text: "Pick the fuel that gives your route the lowest running cost.",
    },
    {
      icon: ShieldCheck,
      title: "Long warranty",
      text: "Superior warranty cover on the Dost and Bada Dost range — ask us for model details.",
    },
    {
      icon: BadgeIndianRupee,
      title: "Easy finance",
      text: "Low down payments and quick approvals through our partner lenders.",
    },
  ],
  faqs: [
    {
      q: "Which pick-up should I choose — Dost or Bada Dost?",
      a: "Dost-class vehicles suit loads around 1.1–1.6 tonnes; Bada Dost models carry up to around 2.1 tonnes depending on variant. Deck length and fuel type matter too — the Vehicle Advisor or our team can help.",
    },
    {
      q: "Are CNG pick-ups available?",
      a: "Yes — the Dost CNG, Dost+ XL CNG, Bada Dost CNG and twin-fuel Dost models. CNG suits routes with good refuelling access.",
    },
    {
      q: "What is the warranty on the Bada Dost?",
      a: "Ashok Leyland lists a superior warranty on the Bada Dost range (5 years or 2,00,000 km on many models). Confirm the exact cover for your variant with us.",
    },
  ],
};

export const Route = createFileRoute("/light-commercial-vehicles")({
  head: () => ({
    meta: pageMeta(
      "Ashok Leyland Light Commercial Vehicles — Dost, Bada Dost, Partner, MiTR",
      "Ashok Leyland pick-ups and light commercial vehicles at Bimal Leyland, Assam: Dost, Bada Dost, Saathi, Partner and MiTR. Prices, specs, CNG options and finance.",
      IMG.heroPickup,
    ),
    scripts: [faqJsonLd(C.faqs)],
  }),
  component: () => <SegmentPage {...C} />,
});
