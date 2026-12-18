// Page speed: makes small WebP copies of every photo the site shows (Ashok Leyland vehicle photos and our own
// site images) in public/img/, and writes src/data/image-manifest.json so <Img> can serve them with srcset.
// A 450 KB Ashok Leyland JPEG becomes ~20 KB (800 px) / ~50 KB (1600 px).
//
// Run: npm run images   (also runs after `npm run data:refresh`). Incremental: files that already exist are skipped.
// Any image not in the manifest still works -- <Img> falls back to the original URL.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const OUT = new URL("public/img/", root);
const MANIFEST = new URL("src/data/image-manifest.json", root);
const WIDTHS = [800, 1600];
mkdirSync(OUT, { recursive: true });

// ── collect every image URL ──
const urls = new Set();
const vehicles = JSON.parse(readFileSync(new URL("src/data/vehicles.json", root), "utf8")).vehicles;
for (const v of vehicles) {
  [v.thumb, ...v.gallery, ...v.applications.images].forEach((u) => u && urls.add(u));
  for (const h of v.hero) [h.desktop, h.mobile].forEach((u) => u && urls.add(u));
  for (const h of v.highlights) h.image && urls.add(h.image);
  for (const c of v.colors) c.image && urls.add(c.image);
  for (const t of v.testimonials) t.image && urls.add(t.image);
}
// site images in content.ts: `${AL}path` entries plus full https URLs
const content = readFileSync(new URL("src/data/content.ts", root), "utf8");
const AL = content.match(/const AL = "([^"]+)"/)[1];
for (const m of content.matchAll(/`\$\{AL\}([^`]+)`/g)) urls.add(AL + m[1]);
// demo photos: DEMO("photo-id") -> the same URL content.ts builds
const demo = content.match(/const DEMO = \(id: string\) =>\s*`([^`]+)`/)[1];
for (const m of content.matchAll(/DEMO\("([^"]+)"\)/g)) urls.add(demo.replace("${id}", m[1]));

// ── convert ──
const old = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const manifest = {};
let made = 0,
  failed = 0;
const list = [...urls];
const name = (u) => createHash("sha1").update(u).digest("hex").slice(0, 12);

async function one(u) {
  const id = name(u);
  if (old[u] && old[u].f.every((w) => existsSync(new URL(`${id}-${w}.webp`, OUT)))) {
    manifest[u] = old[u];
    return;
  }
  try {
    const res = await fetch(u);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const { width = 0 } = await sharp(buf).metadata();
    // only make sizes the source can fill (a 900 px source gets just the 800 px copy)
    const ws = WIDTHS.filter((w, i) => i === 0 || width >= w * 0.9);
    for (const w of ws) {
      await sharp(buf)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 68, effort: 5 })
        .toFile(fileURLToPath(new URL(`${id}-${w}.webp`, OUT)));
    }
    // f = width in the file name, w = the image's real width (for srcset)
    manifest[u] = { id, f: ws, w: ws.map((w) => Math.min(w, width)) };
    made++;
  } catch (e) {
    failed++;
    console.warn("skip", u, e.message);
  }
}

const POOL = 6;
for (let i = 0; i < list.length; i += POOL) await Promise.all(list.slice(i, i + POOL).map(one));

// remove files no longer referenced (e.g. a vehicle removed from the data)
const keep = new Set(Object.values(manifest).flatMap((m) => m.f.map((w) => `${m.id}-${w}.webp`)));
let removed = 0;
for (const f of readdirSync(OUT))
  if (f.endsWith(".webp") && !keep.has(f)) (rmSync(new URL(f, OUT)), removed++);
if (removed) console.log(`removed ${removed} unused files`);

const sorted = Object.fromEntries(
  Object.keys(manifest)
    .sort()
    .map((k) => [k, manifest[k]]),
);
writeFileSync(MANIFEST, JSON.stringify(sorted) + "\n");
console.log(
  `images: ${list.length} found, ${made} converted, ${failed} failed, ${Object.keys(sorted).length} in manifest`,
);
