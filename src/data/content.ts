// Site copy that is ours (not Ashok Leyland's). ⚠ Testimonials and the team are PLACEHOLDERS until the client sends real
// ones. The YouTube videos are official Ashok Leyland customer/product videos used as stand-ins.
import { FEATURES } from "@/lib/site";

const AL = "https://www.ashokleyland.com/backend/wp-content/uploads/";

export const IMG = {
  heroTruck: `${AL}2024/02/2620-6x2-Truck-1_Banner-Desktop-1440x620px.jpg`,
  heroTruckAlt: `${AL}2024/02/2620-6x2-Truck-1.jpg`,
  heroTipper: `${AL}2025/04/01_10x2.jpg`,
  heroBus: `${AL}2024/02/02_Viking_Banner-Desktop-1440x620px.jpg`,
  segTrucks: `${AL}2026/06/AVTR-4925H-DTLA-2.jpg`,
  segBuses: `${AL}2024/10/Oyster-Wide-8-Various.jpg`,
  segConstruction: `${AL}2025/11/backend_wp-content_uploads_2024_03_02_RMC-Cargo-Cabin-1_Banner-Desktop-1440x620px.jpg`,
  tipper: `${AL}2024/02/02_8x4.jpg`,
  tipperAlt: `${AL}2024/04/01_10x4.jpg`,
  schoolBus: `${AL}2024/02/Sunshine-Desktop-1440x620px.jpg`,
  haulage: `${AL}2024/02/1920-HU_HSD-2.jpg`,
  avtrSunset: `${AL}2026/06/AVTR-4625H-LA-2.jpg`,
  service: `${AL}2024/03/1.-AL-total-care_shutterstock_2039485622.jpg`,
  parts: `${AL}2026/09/backend_wp-content_uploads_2024_03_37.-Sales-service-and-spare-parts_shutterstock_1693977088-1.jpg`,
  leyparts: `${AL}2026/09/AL_Leyparts_Box-Creative-_1x1_v3-1.jpg`,
  amc: `${AL}2024/03/Untitled-design-35.png`,
  recon: `${AL}2024/03/Untitled-design-36.png`,
  atSite: `${AL}2024/03/Untitled-design-37.png`,
  finance: `${AL}2024/01/financHome.jpg`,
  used: `${AL}2024/01/40_Re-AL-banner-image_shutterstock_2151193513.jpeg`,
  telematics: `${AL}2024/02/Picture7.png`,
  alCare: `${AL}2024/03/ALCARE-1.jpg`,
  plant: `${AL}2024/02/ennore.jpg`,
  innovation: `${AL}2024/01/innovationHome.jpg`,
  enquiry: `${AL}2024/01/enquiryhome.png`,
};

/** Official Ashok Leyland YouTube videos, used until the dealership has its own. */
export const VIDEOS = [
  { id: "N6WnfB1WHdo", title: "Customer story — Indore", tag: "Customer testimonial" },
  { id: "VkbBg71dIqw", title: "Customer story — ecomet, Indore", tag: "Customer testimonial" },
  { id: "V354uzfzD68", title: "Customer story — U 2518 tipper, Pune", tag: "Customer testimonial" },
  { id: "cUF5s3cMzKc", title: "AVTR — the modular truck platform", tag: "Product film" },
];

/** ⚠ PLACEHOLDER testimonials -- replace with real Bimal Auto Commercial Private Limited customers. */
export const TESTIMONIALS = [
  {
    name: "Rajib Kalita",
    role: "Transporter, Guwahati",
    vehicle: "ecomet STAR",
    rating: 5,
    quote:
      "The team explained every variant honestly and had the truck registered and on the road within the week. Mileage has been exactly what they promised.",
  },
  {
    name: "Ankita Sharma",
    role: "School administrator, Jorhat",
    vehicle: "Sunshine School Bus",
    rating: 5,
    quote:
      "Safety was our only concern. They walked us through every feature, arranged finance and delivered on the date they committed. Service reminders come on time.",
  },
  {
    name: "Mohammed Ashraf",
    role: "Fleet owner, Nagaon",
    vehicle: "BOSS 1415",
    rating: 5,
    quote:
      "We added three BOSS trucks this year. Fast paperwork, flexible finance and a workshop that actually picks up the phone.",
  },
  {
    name: "Pranjal Bora",
    role: "Construction contractor, Tezpur",
    vehicle: "AVTR Tipper",
    rating: 4,
    quote:
      "Our tippers work long shifts on rough sites. The at-site service support has kept downtime low. Genuine parts are always in stock.",
  },
  {
    name: "Deepak Agarwal",
    role: "Ready-mix supplier, Silchar",
    vehicle: "Transit Mixer",
    rating: 5,
    quote:
      "Our transit mixers run every day of the week. The finance desk got us a good rate with a small down payment, and the workshop turns jobs around fast.",
  },
  {
    name: "Rituraj Das",
    role: "Tour operator, Dibrugarh",
    vehicle: "Oyster",
    rating: 5,
    quote:
      "Comfortable for long routes and the passengers notice the difference. The Bimal name gave us confidence from day one.",
  },
];

export const HOME_FAQS = [
  {
    q: "Is Bimal Auto Commercial Private Limited an authorised Ashok Leyland dealer?",
    a: "Yes. Bimal Auto Commercial Private Limited is an authorised Ashok Leyland dealership from the Bimal group, offering new vehicle sales, authorised service, genuine LEYPARTS and finance assistance.",
  },
  {
    q: "Which Ashok Leyland vehicles can I buy here?",
    a: "Ashok Leyland's heavy and intermediate commercial vehicles: ICV trucks like BOSS, ecomet STAR and Partner Super, multi-axle (MAV) AVTR haulage trucks, tippers, transit mixers, tractor-trailers, and buses including Sunshine, Oyster, Lynx, Viking, Cheetah and Garud.",
  },
  {
    q: "Are the prices on the website on-road prices?",
    a: "No. Prices shown are ex-showroom starting prices as listed by Ashok Leyland. The on-road price in Assam adds registration, insurance and applicable taxes — ask us for an exact quotation for your variant and body.",
  },
  {
    q: "Do you help with vehicle finance?",
    a: "Yes. We work with leading banks and NBFCs for commercial vehicle loans, with flexible tenures and down payments. Funding depends on the lender's approval of your profile.",
  },
  ...(FEATURES.preOwned
    ? [
        {
          q: "Can I exchange my old commercial vehicle?",
          a: "Yes. Bring your current vehicle for a free evaluation; we'll adjust its value against your new Ashok Leyland.",
        },
      ]
    : []),
  {
    q: "What if my vehicle breaks down on the road?",
    a: "Call the Ashok Leyland 24×7 toll-free helpline 1800 266 3340. AL Quick Response aims to reach the breakdown location within 4 hours. You can also call our workshop directly.",
  },
  {
    q: "Do you build or arrange load bodies?",
    a: "We can help you choose and arrange the right load body — high-side deck, container, tipper body or passenger body — through approved body builders.",
  },
];

/** Blog -- our articles (short, helpful, editable later). */
export const POSTS = [
  {
    slug: "how-to-choose-the-right-truck",
    title: "How to choose the right truck for your business",
    excerpt:
      "GVW, axles, body, route and running cost — a simple checklist before you buy an ICV, haulage truck or tipper.",
    image: `${AL}2024/02/2620-6x2-Truck-1.jpg`,
    date: "2026-12-01",
    minutes: 5,
    category: "Buying guide",
    body: [
      "A truck earns money every day it is on the road, so the right choice is the one that matches the job — not the biggest one in the yard.",
      "## 1. Start with your typical load",
      "Write down what you carry on an average trip, not the busiest one. Regular loads of 9–19 tonnes usually point to an ICV like the BOSS or ecomet STAR. Heavier loads call for a multi-axle (MAV) haulage truck from the AVTR range.",
      "## 2. Pick the axle configuration",
      "More axles mean a higher legal GVW and more payload, but also more tyres to maintain. Compare 6x2, 8x2 and 10x2 options against the loads and roads you actually run.",
      "## 3. Choose the right body",
      "High-side decks, containers, tipper bodies and transit mixers each suit different cargo. The body changes the usable payload, so decide it together with the chassis.",
      "## 4. Think about the route and the driver",
      "Hilly routes need torque and good brakes; city routes need a tight turning radius. A comfortable cabin reduces driver fatigue on long hauls. Take a test drive on roads like your daily route.",
      "## 5. Count the total cost",
      "Look beyond the price: mileage, service intervals, warranty and resale value decide what the truck really costs you. Ask us for a cost-per-kilometre comparison of two shortlisted models.",
    ],
  },
  {
    slug: "commercial-vehicle-finance-explained",
    title: "Commercial vehicle finance, explained simply",
    excerpt:
      "Down payment, tenure, interest and documents — what lenders look for and how to get a better EMI.",
    image: `${AL}2024/01/financHome.jpg`,
    date: "2026-11-20",
    minutes: 4,
    category: "Finance",
    body: [
      "Most commercial vehicles are bought on finance. Understanding how a loan is priced helps you choose an EMI that your earnings can comfortably carry.",
      "## Down payment",
      "A higher down payment lowers both your EMI and the total interest. Many lenders fund a large share of the on-road price for established operators.",
      "## Tenure",
      "Longer tenures reduce the EMI but increase the total interest. Match the tenure to how long you plan to keep the vehicle.",
      "## Documents you'll usually need",
      "KYC (Aadhaar, PAN), address proof, bank statements, and for existing operators, proof of current vehicles and income. First-time buyers may need a guarantor.",
      "## Plan the EMI against earnings",
      "A simple rule: your monthly EMI should leave room for fuel, driver salary, maintenance and insurance from what the vehicle earns. Use our EMI calculator and talk to our finance desk before you decide.",
    ],
  },
  {
    slug: "keep-your-truck-earning-maintenance",
    title: "Keep your truck earning: 7 maintenance habits that cut downtime",
    excerpt:
      "Small daily checks and on-time servicing are the cheapest way to protect your income.",
    image: `${AL}2024/03/1.-AL-total-care_shutterstock_2039485622.jpg`,
    date: "2026-11-08",
    minutes: 6,
    category: "Ownership",
    body: [
      "A truck only makes money when it moves. These habits keep it moving.",
      "## 1. Daily walk-around",
      "Tyres, lights, leaks and loose parts — two minutes every morning catches most problems early.",
      "## 2. Service on schedule",
      "Follow the service interval for your model. Skipped services are the most common cause of expensive breakdowns.",
      "## 3. Use genuine parts",
      "Genuine LEYPARTS are made to the same specification as the original. Cheaper parts often wear faster and can damage other components.",
      "## 4. Watch the tyres",
      "Correct pressure improves mileage and tyre life. Rotate tyres as recommended.",
      "## 5. Don't overload",
      "Overloading damages suspension, brakes and tyres, and is unsafe. Choose a vehicle with the payload your work needs.",
      "## 6. Train your drivers",
      "Smooth acceleration, correct gear use and steady speeds can noticeably improve fuel economy.",
      "## 7. Keep the helpline handy",
      "Save the Ashok Leyland 24×7 helpline, 1800 266 3340, in every driver's phone.",
    ],
  },
];

/**
 * ⚠ DEMO PHOTOS (free Unsplash stock) for the homepage team section and the service sections.
 * Replace with real photos of the Bimal Auto Commercial Private Limited team, showroom and workshop when the client sends them.
 */
const DEMO = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=75&auto=format&fit=crop`;
export const TEAM_PHOTOS = [
  { src: DEMO("photo-1600880292203-757bb62b4baf"), caption: "Sales consultants" },
  { src: DEMO("photo-1625047509248-ec889cbff17f"), caption: "Workshop technicians" },
  { src: DEMO("photo-1521737604893-d14cc237f11d"), caption: "Customer care" },
  { src: DEMO("photo-1552664730-d307ca884978"), caption: "Finance & parts desk" },
];
export const WORKSHOP_PHOTO = DEMO("photo-1530046339160-ce3e530c7d2f");
