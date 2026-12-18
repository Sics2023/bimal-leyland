// One place for the dealership's own details. Everything the site shows about Bimal Auto Commercial Private Limited (name, numbers, address,
// hours, social links) comes from here.
//
// ⚠ PLACEHOLDERS: the sales phone, WhatsApp number, email, street address and map pin below are NOT final -- the client
// has not shared them yet. Replace them here before launch; every page picks the change up automatically.
// The Ashok Leyland 24x7 helpline (1800 266 3340) is Ashok Leyland's real toll-free number.

export const SITE = {
  name: "Bimal Auto Commercial Private Limited",
  legalName: "Bimal Auto Commercial Private Limited",
  tagline: "Authorised Ashok Leyland Dealer",
  region: "Guwahati · Assam",
  url: "https://www.bimalautocommercial.com", // placeholder domain
  description:
    "Bimal Auto Commercial Private Limited is the authorised Ashok Leyland dealership in Assam, from the Bimal group. Trucks, tippers, transit mixers and buses — sales, service, genuine parts and finance under one roof.",
  /** PLACEHOLDER — client to confirm */
  phone: "+91 90000 00000",
  /** PLACEHOLDER — digits only, with country code */
  whatsapp: "919000000000",
  /** PLACEHOLDER — client to confirm */
  email: "sales@bimalautocommercial.com",
  /** PLACEHOLDER — client to confirm */
  address: {
    line1: "Bimal Auto Commercial Private Limited Showroom & Workshop",
    line2: "NH-27, Guwahati",
    city: "Guwahati",
    state: "Assam",
    pin: "781000",
  },
  /** PLACEHOLDER — map search used by the "Find us" map until the exact pin is known */
  mapQuery: "Guwahati, Assam",
  hours: [
    { days: "Monday – Saturday", time: "9:30 AM – 7:00 PM" },
    { days: "Sunday", time: "Workshop on call" },
  ],
  alHelpline: "1800 266 3340",
  group: { name: "Bimal group", since: 1984 },
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

/**
 * Site sections that can be switched off until the dealership offers them. Switching one back on (true) brings back
 * its page, menu/footer links, homepage tile, FAQ, form option and assistant answer -- nothing else to change.
 */
export const FEATURES: { preOwned: boolean } = {
  /** Pre-owned vehicles & exchange (/used-vehicles) -- OFF until the client offers this service (2026-12-17). */
  preOwned: false,
};

export const telHref = (n: string = SITE.phone) => `tel:${n.replace(/[^\d+]/g, "")}`;

export function waHref(
  message = `Hi ${SITE.name}, I'd like to know more about Ashok Leyland vehicles.`,
) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Opens WhatsApp with a filled-in enquiry. Every form on the site ends here until a lead inbox is connected. */
export function sendWhatsAppLead(title: string, fields: Record<string, string | undefined>) {
  const lines = Object.entries(fields)
    .filter(([, v]) => v && String(v).trim())
    .map(([k, v]) => `${k}: ${String(v).trim()}`);
  const msg = [`*${title}* — via ${SITE.name} website`, ...lines].join("\n");
  if (typeof window !== "undefined") window.open(waHref(msg), "_blank", "noopener,noreferrer");
}

/** Lakh -> "₹ 9.81 L" */
export const formatLakh = (n: number | null | undefined) =>
  n == null
    ? "Price on request"
    : // non-breaking spaces: "₹ 25.50 L" never splits across two lines
      `₹\u00a0${n.toLocaleString("en-IN", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}\u00a0L`;

export const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
