// Refreshes src/data/vehicles.json from the official Ashok Leyland website (ashokleyland.com).
//   npm run data:refresh
// Every Ashok Leyland product page carries its content as JSON (window.__INITIAL_STATE__). This script reads that JSON
// (JSON.parse only -- nothing from the page is executed) for every Truck and Bus in their menu (HCV only -- see CATEGORY_MAP), plus each
// vehicle's /specification page, and writes one clean file the site reads. Defence and Power Solutions are skipped
// (not sold through a dealership). Images stay on Ashok Leyland's own server (their URLs are kept as-is).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src/data/vehicles.json");
const BASE = "https://www.ashokleyland.com/in/";
const UA = { "User-Agent": "Mozilla/5.0 (compatible; dealer-site-data-refresh)" };

/** The site's own grouping (what the navbar mega menu and category pages show). */
const CATEGORY = {
  "trucks/icv": { key: "icv-trucks", label: "ICV Trucks", segment: "trucks" },
  "trucks/haulage": { key: "haulage", label: "Haulage Trucks (MAV)", segment: "trucks" },
  "trucks/tippers": { key: "tippers", label: "Tippers & Transit Mixers", segment: "construction" },
  "trucks/tractors": { key: "tractors", label: "Tractor Trailers", segment: "trucks" },
  "buses/brands": { key: "buses", label: "Buses", segment: "buses" },
  // Light commercials (Dost, Bada Dost, Saathi, Partner 4/6 tyre, MiTR) are NOT sold by this dealership -- the client
  // only has HCV: ICV, tippers, transit mixers, multi-axle (MAV) haulage, tractors and buses. Don't add them back.
};

function stateOf(html) {
  const i = html.indexOf("window.__INITIAL_STATE__");
  if (i < 0) return null;
  let s = html.slice(i);
  s = s.slice(s.indexOf("=") + 1);
  let depth = 0,
    inStr = false,
    esc = false,
    end = -1;
  for (let k = 0; k < s.length; k++) {
    const c = s[k];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) {
        end = k;
        break;
      }
    }
  }
  try {
    return JSON.parse(s.slice(0, end + 1));
  } catch {
    return null;
  }
}
async function page(url) {
  const r = await fetch(url, { headers: UA });
  return r.ok ? stateOf(await r.text()) : null;
}
const clean = (t) =>
  String(t ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/[​‌‍]/g, "")
    .replace(/\s+/g, " ")
    .trim();
const slugify = (t) =>
  clean(t)
    .toLowerCase()
    .replace(/\+/g, " plus ")
    .replace(/[()]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
// AL lists some variants at "₹ 0.00" or a placeholder "₹ 5.00 L": no real AL vehicle costs ₹5 lakh or less, so those count as "price on request".
const lakh = (p) => {
  const n = parseFloat(String(p).replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 5 ? n : null;
};

// Small typos in AL's own data (e.g. torque given in "mm", "LENGHT").
function fixSpec(s) {
  if (/torque/i.test(s.label) && /^mm$/i.test(s.unit)) s.unit = "Nm";
  s.label = s.label
    .replace(/LENGHT/i, "LENGTH")
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

function displayName(title, catKey) {
  let t = clean(title)
    .replace(/\s*:\s*/g, " ")
    .replace(/\bx\b/gi, "X");
  t = t.replace(/(\d)x(\d)/gi, "$1X$2");
  if (/^\d/.test(t) && catKey === "haulage") t = `Haulage ${t}`;
  if (/^\d/.test(t) && catKey === "tractors") t = `Tractor ${t}`;
  return t;
}

function testimonialsOf(t) {
  const items = Array.isArray(t?.items) ? t.items : [];
  return items
    .map((x) => {
      const author = clean(x.author);
      let quote = clean(x.content);
      // AL appends "- Author Name" to the quote itself; drop it (the author is shown separately).
      if (author)
        quote = quote
          .replace(new RegExp(`\\s*[-–—]\\s*${author.split(" ")[0]}.*$`, "i"), "")
          .trim();
      return { quote, author, place: clean(x.address), image: x.image || "" };
    })
    .filter((x) => x.quote && x.author);
}

// Any vehicle page carries the full site menu; this one is only read for that menu.
const menuState = await page(`${BASE}lightvehicles/smallcommercialvechicles/bada-dost-i3`);
if (!menuState?.topMenus?.navbar) throw new Error("Could not read the Ashok Leyland menu");
// AL's homepage shows a "₹ xx L* onwards" price for its trending products: used when a vehicle's own page lists no price.
const home = await page(`${BASE}en`);
const homePrice = new Map();
for (const g of home?.trendingProducts?.items || [])
  for (const p of g.items || []) {
    const n = lakh(p.exshowroom_price);
    if (n) homePrice.set(String(p.url).trim(), n);
  }

const vehicles = [];
for (const top of menuState.topMenus.navbar) {
  for (const group of top.data || []) {
    const cat = CATEGORY[String(group.url).trim()];
    if (!cat) continue;
    for (const item of group.data || []) {
      const url = String(item.url).trim();
      const m = await page(BASE + url);
      const s = await page(`${BASE}${url}/specification`);
      if (!m) {
        console.warn("skipped (no data):", url);
        continue;
      }
      const name = displayName(item.title, cat.key);
      const variants = (m.variants || [])
        .map((v) => ({ name: clean(v.text || v.value), priceLakh: lakh(v.price) }))
        .filter((v) => v.name);
      const prices = variants.map((v) => v.priceLakh).filter((n) => n != null);
      if (!prices.length && homePrice.has(url)) prices.push(homePrice.get(url));
      const specData = s?.truckSpecs?.specificationData;
      const kyv = m.knowYourVehicle || {};
      vehicles.push({
        slug: slugify(name),
        name,
        category: cat.key,
        categoryLabel: cat.label,
        segment: cat.segment,
        sourceUrl: BASE + url,
        thumb: item.image || "",
        seoTitle: clean(m.seo?.title),
        seoDescription: clean(m.seo?.description),
        hero: (m.banner || [])
          .filter((b) => b.image)
          .map((b) => ({ desktop: b.image, mobile: b.mobileimage || b.image })),
        keySpecs: (m.truckSpecs?.specs?.tabs || []).map((t) =>
          fixSpec({ label: clean(t.text), value: clean(t.value), unit: clean(t.unit) }),
        ),
        brochure: m.truckSpecs?.downloadBroucher?.link || "",
        priceFrom: prices.length ? Math.min(...prices) : null,
        variants,
        highlightsHeading: clean(m.exploreExperienceData?.heading),
        highlights: (m.exploreExperienceData?.items || []).map((h) => ({
          title: clean(h.text),
          text: clean(h.description),
          image: h.image || "",
        })),
        colors: (kyv.colors || [])
          .filter((c) => c.image)
          .map((c) => ({ name: clean(c.name), hex: c.codeValue || "", image: c.image })),
        specs: (specData?.items || [])
          .map((g) => ({
            group: clean(g.title),
            rows: (g.items || [])
              .map((r) => ({ label: clean(r.text), value: clean(r.value) }))
              .filter((r) => r.label && r.value),
          }))
          .filter((g) => g.rows.length),
        gallery: (m.galleryData?.data || [])
          .filter((g) => g.image && g.gallerytype !== "video")
          .map((g) => g.image),
        applications: {
          images: (m.vehicleVariousUse?.imgdata || []).map((i) => i.image).filter(Boolean),
          items: (m.vehicleVariousUse?.data || []).map((d) => clean(d.title)).filter(Boolean),
        },
        testimonials: testimonialsOf(m.testimonials),
      });
      process.stdout.write(".");
      await new Promise((r) => setTimeout(r, 300));
    }
  }
}
// Same slug twice would make one page unreachable.
const seen = new Set();
for (const v of vehicles) {
  while (seen.has(v.slug)) v.slug += "-2";
  seen.add(v.slug);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(
  OUT,
  JSON.stringify(
    { fetchedAt: new Date().toISOString(), source: "https://www.ashokleyland.com/in/", vehicles },
    null,
    1,
  ) + "\n",
);
console.log(`\n${vehicles.length} vehicles -> ${path.relative(ROOT, OUT)}`);
