// "Ask us anything" -- the answer engine. It runs in the browser on the site's own data (the Ashok Leyland catalogue in
// src/data/vehicles.json + the dealership details in site.ts), so it never invents a number, price or contact.
// When a server-side AI is connected later, replace answer() with a call to it and keep this as the offline fallback.
import { FEATURES, SITE, formatLakh } from "@/lib/site";
import { CATEGORIES, type CategoryKey, type Vehicle } from "@/lib/vehicles";
import { VEHICLE_DATA as VEHICLES, specValue } from "@/lib/vehicle-data";

export type AssistantAction = {
  label: string;
  kind: "enquiry" | "link" | "whatsapp" | "call" | "ask";
  value?: string;
};
export type AssistantReply = { text: string; vehicles?: Vehicle[]; actions?: AssistantAction[] };

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/\+/g, " plus ")
    .replace(/[^a-z0-9.]+/g, " ")
    .trim();
const squash = (s: string) => norm(s).replace(/\s+/g, "");

/** Vehicles named in the question, most specific (longest name) first. */
export function findVehicles(q: string): Vehicle[] {
  const sq = squash(q);
  const hits = VEHICLES.filter((v) => {
    const n = squash(v.name);
    return n.length >= 3 && sq.includes(n);
  }).sort((a, b) => squash(b.name).length - squash(a.name).length);
  // "bada dost i4" also contains "bada dost"... keep only names not contained in a longer hit
  const out: Vehicle[] = [];
  for (const h of hits) if (!out.some((o) => squash(o.name).includes(squash(h.name)))) out.push(h);
  if (out.length) return out;
  // looser: every word of a short model name appears (e.g. "ecomet star", "garud 12")
  return VEHICLES.filter((v) => {
    const words = norm(v.name)
      .split(" ")
      .filter((w) => w.length > 1);
    return words.length > 0 && words.every((w) => norm(q).split(" ").includes(w));
  });
}

const CATEGORY_WORDS: [RegExp, CategoryKey][] = [
  [/\bbus|coach|sleeper|tourist|route|school|staff/, "buses"],
  [/tipper|construction|mining|sand|stone|transit mixer|rmc|concrete|boom pump/, "tippers"],
  [/tractor|trailer|container|semi/, "tractors"],
  [/haulage|long haul|multi axle|10x2|8x2|6x2|6x4|interstate/, "haulage"],
  [/icv|intermediate|boss|ecomet|partner super|9 ton|10 ton|12 ton|16 ton/, "icv-trucks"],
];

function budgetLakh(q: string): number | null {
  const m = q.match(
    /(?:under|below|less than|upto|up to|within|budget(?: of)?)\s*(?:rs\.?|₹)?\s*(\d+(?:\.\d+)?)\s*(?:l|lakh|lakhs|lac)?/i,
  );
  return m ? parseFloat(m[1]) : null;
}

function describe(v: Vehicle) {
  const specs = v.keySpecs
    .map((s) => `${s.label.toLowerCase()} ${s.value}${s.unit ? " " + s.unit : ""}`)
    .join(" · ");
  return `**${v.name}** (${v.categoryLabel}) — ${v.priceFrom != null ? `from ${formatLakh(v.priceFrom)}* ex-showroom` : "price on request"}.${specs ? `\n${specs}` : ""}`;
}

const SPEC_ASKS: [RegExp, RegExp, string][] = [
  [/payload|load capacity|carry|carrying/, /payload|load capacity/i, "Payload"],
  [/mileage|average|kmpl|fuel efficiency/, /mileage|kmpl/i, "Mileage"],
  [/power|hp|bhp|kw/, /power/i, "Power"],
  [/torque/, /torque/i, "Torque"],
  [/gvw|gross/, /gvw|gross vehicle/i, "GVW"],
  [/seat|seating|capacity/, /seat|passenger|capacity/i, "Seating"],
  [/engine/, /engine/i, "Engine"],
  [/gear|transmission/, /gear|transmission/i, "Gearbox"],
  [/warranty/, /warranty/i, "Warranty"],
  [/length|loading span|deck|body length/, /length|span/i, "Length"],
];

export function answer(raw: string): AssistantReply {
  const q = norm(raw);
  const cta: AssistantAction[] = [
    { label: "Get the on-road price", kind: "enquiry", value: "Get a quote" },
    { label: "WhatsApp us", kind: "whatsapp" },
  ];

  if (!q)
    return {
      text: "Ask me about any Ashok Leyland truck, tipper or bus — prices, payload, mileage, comparisons — or about service and finance.",
    };

  // This dealership sells HCV only (ICV, MAV haulage, tippers, transit mixers, tractors, buses) -- no light commercials.
  if (
    !/drop/.test(q) &&
    /\b(dost|bada dost|saathi|mitr|pick ?ups?|pickups?|scv|lcv|light commercial|small commercial|cng)\b|partner (4|6|four|six)/.test(
      q,
    )
  )
    return {
      text: `${SITE.name} deals in Ashok Leyland's heavy and intermediate commercial vehicles — ICV trucks, multi-axle (MAV) haulage trucks, tippers, transit mixers, tractor-trailers and buses. Light commercials such as the Dost, Bada Dost, Saathi, Partner 4/6 tyre and MiTR are not available at our dealership.`,
      actions: [
        { label: "See our trucks", kind: "link", value: "/trucks" },
        { label: "Tippers & mixers", kind: "link", value: "/tippers" },
        ...cta,
      ],
    };

  if (
    /^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(q) &&
    q.split(" ").length <= 3
  )
    return {
      text: `Hello! I'm the ${SITE.name} assistant. I can help you pick the right Ashok Leyland vehicle, check prices and specs, or connect you with our team.`,
      actions: [
        { label: "ICV trucks under ₹25 lakh", kind: "ask", value: "ICV truck under 25 lakh" },
        { label: "Compare BOSS vs ecomet STAR", kind: "ask", value: "Compare BOSS vs ecomet STAR" },
        { label: "Book a service", kind: "ask", value: "How do I book a service?" },
      ],
    };

  // dealership details
  if (
    /address|location|where are you|showroom|directions|visit|timing|hours|open|contact|phone number|call you|email/.test(
      q,
    ) &&
    !findVehicles(raw).length
  )
    return {
      text: `You'll find us at **${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.state}**.\nPhone: ${SITE.phone} · Email: ${SITE.email}\nHours: ${SITE.hours.map((h) => `${h.days} ${h.time}`).join("; ")}.`,
      actions: [
        { label: "Open contact page", kind: "link", value: "/contact" },
        { label: "Call now", kind: "call" },
        { label: "WhatsApp us", kind: "whatsapp" },
      ],
    };

  if (/breakdown|helpline|roadside|toll free|emergency|stuck|accident/.test(q))
    return {
      text: `For breakdowns, call the **Ashok Leyland 24×7 helpline ${SITE.alHelpline}** — AL Quick Response aims to reach you within 4 hours. You can also call our workshop on ${SITE.phone}.`,
      actions: [
        { label: `Call ${SITE.alHelpline}`, kind: "call", value: SITE.alHelpline },
        { label: "Service page", kind: "link", value: "/service" },
      ],
    };

  if (/service|servicing|maintenance|workshop|repair|amc|annual maintenance/.test(q))
    return {
      text: `Our authorised workshop services every Ashok Leyland truck, tipper and bus with trained technicians and genuine LEYPARTS. We also offer pick-up & drop from your yard or site, Annual Maintenance Contracts, AL Recon aggregates and at-site support for tippers.`,
      actions: [
        { label: "Book a service", kind: "enquiry", value: "Book a service" },
        { label: "Service & AL Total Care", kind: "link", value: "/service" },
      ],
    };

  if (/part|spare|leyparts|accessor/.test(q))
    return {
      text: "We stock genuine Ashok Leyland LEYPARTS and VALUEPARTS for BS-IV and BS-VI trucks and buses.",
      actions: [
        { label: "Genuine parts", kind: "link", value: "/genuine-parts" },
        { label: "Ask for a part", kind: "enquiry", value: "Genuine parts enquiry" },
      ],
    };

  if (/insurance|insure|claim/.test(q))
    return {
      text: "We arrange commercial vehicle insurance and help with claims, including cashless repairs at our workshop.",
      actions: [
        { label: "Insurance", kind: "link", value: "/insurance" },
        { label: "Get an insurance quote", kind: "enquiry", value: "Insurance enquiry" },
      ],
    };

  if (/used|old vehicle|second hand|pre owned|exchange|resale|sell my/.test(q))
    return {
      text: FEATURES.preOwned
        ? "Yes — bring your current vehicle for a fair evaluation. You can exchange it against a new Ashok Leyland or buy a checked pre-owned one."
        : "We don't offer pre-owned vehicles or exchange at the moment. Our team can help you with a new Ashok Leyland and finance.",
      actions: FEATURES.preOwned
        ? [
            { label: "Pre-owned & exchange", kind: "link", value: "/used-vehicles" },
            { label: "Get my vehicle valued", kind: "enquiry", value: "Exchange / used vehicle" },
          ]
        : [
            { label: "Get the on-road price", kind: "enquiry", value: "Get a quote" },
            { label: "WhatsApp us", kind: "whatsapp" },
          ],
    };

  const vs = findVehicles(raw);

  if (/emi|loan|finance|down ?payment|installment|instalment/.test(q)) {
    const v = vs[0];
    return {
      text: v
        ? `${v.name} starts at ${formatLakh(v.priceFrom)}*. With 20% down and a 5-year loan at about 11%, the EMI is roughly **₹${Math.round(emi((v.priceFrom ?? 0) * 100000 * 0.8, 11, 60)).toLocaleString("en-IN")}/month** — use the calculator for your own numbers.`
        : "We work with leading banks and NBFCs for truck, tipper and bus loans — up to 90% funding on many models, subject to approval. Try the EMI calculator for an estimate.",
      actions: [
        { label: "EMI calculator", kind: "link", value: "/emi-calculator" },
        { label: "Finance enquiry", kind: "enquiry", value: "Finance enquiry" },
      ],
    };
  }

  // comparisons
  if (vs.length >= 2 && /compare|vs|versus|difference|better|or /.test(q)) {
    const [a, b] = vs;
    const labels = Array.from(
      new Set([...a.keySpecs, ...b.keySpecs].map((s) => s.label.toUpperCase())),
    ).slice(0, 5);
    const row = (v: Vehicle, l: string) => {
      const s = v.keySpecs.find((x) => x.label.toUpperCase() === l);
      return s ? `${s.value}${s.unit ? " " + s.unit : ""}` : "—";
    };
    const lines = labels.map(
      (l) => `• ${l.toLowerCase()}: ${a.name} ${row(a, l)} | ${b.name} ${row(b, l)}`,
    );
    return {
      text: `Here's ${a.name} vs ${b.name}:\n• price: ${formatLakh(a.priceFrom)} | ${formatLakh(b.priceFrom)}\n${lines.join("\n")}\n\nThe better pick depends on your load and route — our team can advise.`,
      vehicles: [a, b],
      actions: cta,
    };
  }

  if (vs.length) {
    const v = vs[0];
    for (const [ask, re, label] of SPEC_ASKS) {
      if (ask.test(q)) {
        const val = specValue(v, re);
        if (val)
          return { text: `${label} of the **${v.name}**: ${val}.`, vehicles: [v], actions: cta };
      }
    }
    if (/price|cost|rate|on road|ex showroom|quotation|quote/.test(q)) {
      const vars = v.variants.filter((x) => x.priceLakh != null);
      return {
        text: `**${v.name}** — ${v.priceFrom != null ? `from ${formatLakh(v.priceFrom)}* ex-showroom` : "price on request"}.${vars.length ? "\n" + vars.map((x) => `• ${x.name}: ${formatLakh(x.priceLakh)}`).join("\n") : ""}\nOn-road price in Assam includes registration, insurance and taxes — ask us for an exact quote.`,
        vehicles: [v],
        actions: cta,
      };
    }
    if (/test drive|demo/.test(q))
      return {
        text: `Happy to arrange a test drive of the ${v.name}.`,
        vehicles: [v],
        actions: [{ label: "Book a test drive", kind: "enquiry", value: "Book a test drive" }],
      };
    return { text: describe(v), vehicles: vs.slice(0, 3), actions: cta };
  }

  if (/test drive|demo/.test(q))
    return {
      text: "Tell us which vehicle you'd like to drive and we'll set it up.",
      actions: [{ label: "Book a test drive", kind: "enquiry", value: "Book a test drive" }],
    };

  // recommendations by use / budget
  const cat = CATEGORY_WORDS.find(([re]) => re.test(q))?.[1];
  const budget = budgetLakh(raw);
  if (cat || budget) {
    let list = VEHICLES.filter((v) => !cat || v.category === cat);
    if (budget) list = list.filter((v) => v.priceFrom != null && v.priceFrom <= budget);
    list = list.sort((a, b) => (a.priceFrom ?? 999) - (b.priceFrom ?? 999)).slice(0, 4);
    if (list.length) {
      const label = cat ? CATEGORIES.find((c) => c.key === cat)!.label : "vehicles";
      return {
        text: `Good options${budget ? ` under ₹${budget} lakh` : ""} in ${label}:\n${list.map((v) => `• ${v.name} — ${formatLakh(v.priceFrom)}`).join("\n")}\n\nFor a tailored pick, try the Vehicle Advisor.`,
        vehicles: list,
        actions: [{ label: "Vehicle Advisor", kind: "link", value: "/vehicle-advisor" }, ...cta],
      };
    }
    return {
      text: `I couldn't find a model matching that${budget ? ` under ₹${budget} lakh` : ""}. Our team can suggest the closest fit.`,
      actions: cta,
    };
  }

  return {
    text: "I'm not sure about that one yet. I can answer questions on Ashok Leyland models, prices, specs, service, finance and our showroom — or our team can help directly.",
    actions: [
      { label: "Tippers for construction", kind: "ask", value: "Which tipper for construction?" },
      { label: "Buses for schools", kind: "ask", value: "Which bus is good for a school?" },
      { label: "WhatsApp our team", kind: "whatsapp" },
    ],
  };
}

export function emi(principal: number, ratePct: number, months: number) {
  const r = ratePct / 12 / 100;
  if (!r) return principal / months;
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}
