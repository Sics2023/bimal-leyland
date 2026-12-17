// Writes public/sitemap.xml and public/robots.txt from the route list and vehicle data.
// Run: node scripts/build-sitemap.mjs   (also runs after `npm run data:refresh`)
// The domain comes from src/lib/site.ts (SITE.url) -- update it there before launch.
import { readFileSync, writeFileSync } from "node:fs";

const site = readFileSync(new URL("../src/lib/site.ts", import.meta.url), "utf8");
const BASE = (site.match(/url:\s*"([^"]+)"/) || [])[1]?.replace(/\/$/, "");
if (!BASE) throw new Error("SITE.url not found in src/lib/site.ts");

const vehicles = JSON.parse(
  readFileSync(new URL("../src/data/vehicles.json", import.meta.url), "utf8"),
).vehicles;
const content = readFileSync(new URL("../src/data/content.ts", import.meta.url), "utf8");
const posts = [...content.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);

const pages = [
  ["/", "1.0"],
  ["/vehicles", "0.9"],
  ["/trucks", "0.9"],
  ["/buses", "0.9"],
  ["/tippers", "0.9"],
  ["/vehicle-advisor", "0.7"],
  ["/emi-calculator", "0.7"],
  ["/service", "0.8"],
  ["/genuine-parts", "0.7"],
  ["/insurance", "0.6"],
  ...(/preOwned:\s*true/.test(site) ? [["/used-vehicles", "0.6"]] : []),
  ["/testimonials", "0.5"],
  ["/about", "0.6"],
  ["/contact", "0.8"],
  ["/gallery", "0.5"],
  ["/career", "0.4"],
  ["/blog", "0.6"],
  ...vehicles.map((v) => [`/vehicles/${v.slug}`, "0.8"]),
  ...posts.map((s) => [`/blog/${s}`, "0.5"]),
  ["/privacy-policy", "0.2"],
  ["/terms", "0.2"],
];

const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p, pr]) => `  <url><loc>${BASE}${p}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`;
writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
writeFileSync(
  new URL("../public/robots.txt", import.meta.url),
  `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`,
);
console.log(`sitemap.xml: ${pages.length} URLs on ${BASE}`);
