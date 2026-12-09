import { createFileRoute } from "@tanstack/react-router";
import { Armchair, Fuel, ShieldCheck, Wrench } from "lucide-react";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { IMG } from "@/data/content";
import { SegmentPage, type SegmentContent } from "@/components/site/SegmentPage";

const C: SegmentContent = {
  segment: "buses",
  heroImage: IMG.heroBus,
  title: (
    <>
      Buses for every route, <span className="text-sky">every rider.</span>
    </>
  ),
  sub: "School, staff, city and intercity — from the Sunshine school bus to the Garud coach, Ashok Leyland buses carry India every day.",
  introTitle: <>Safe, comfortable and built to earn on every trip.</>,
  intro:
    "Ashok Leyland is one of the world's largest bus makers. Choose a factory-built bus or a chassis for your preferred body builder — for schools, institutions, tour operators and stage carriers across Assam.",
  sideImage: IMG.schoolBus,
  features: [
    {
      icon: ShieldCheck,
      title: "Safety first",
      text: "Robust chassis and safety features designed around passengers — especially children.",
    },
    {
      icon: Armchair,
      title: "Passenger comfort",
      text: "Smooth suspension options and spacious layouts for long and short routes.",
    },
    {
      icon: Fuel,
      title: "Efficient operation",
      text: "Proven engines tuned for the lowest cost per kilometre.",
    },
    {
      icon: Wrench,
      title: "Fleet support",
      text: "Service, AMC options and genuine parts to keep schedules on time.",
    },
  ],
  faqs: [
    {
      q: "Do you sell bus chassis as well as fully built buses?",
      a: "Yes. Depending on the model, you can buy a fully built bus or a chassis for an approved body builder. We'll guide you on the right option.",
    },
    {
      q: "Which Ashok Leyland bus is best for schools?",
      a: "The Sunshine is purpose-built for school transport, and the MiTR school bus suits smaller routes. We'll match seating and features to your requirement.",
    },
    {
      q: "Can institutions and fleet owners get special support?",
      a: "Yes — talk to us about fleet pricing, finance and Annual Maintenance Contracts.",
    },
  ],
};

export const Route = createFileRoute("/buses")({
  head: () => ({
    meta: pageMeta(
      "Ashok Leyland Buses — School, Staff, City & Coach",
      "Ashok Leyland buses at Bimal Leyland, Assam: Sunshine, Oyster, Lynx, Viking, Cheetah and Garud. Specifications, prices and finance.",
      IMG.heroBus,
    ),
    scripts: [faqJsonLd(C.faqs)],
  }),
  component: () => <SegmentPage {...C} />,
});
