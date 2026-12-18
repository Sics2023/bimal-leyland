// Optimised photos: scripts/optimize-images.mjs stores small WebP copies of every photo in /img and lists them in
// image-manifest.json. These helpers swap an original photo URL for those copies. Unknown URLs pass through.
import manifest from "@/data/image-manifest.json";

type Entry = { id: string; f: number[]; w: number[] };
const M = manifest as Record<string, Entry>;

/** The stored copy closest to (and at least) `want` px wide, else the largest; the original URL if not optimised. */
export function imgSrc(url: string, want = 800): string {
  const e = M[url];
  if (!e) return url;
  const i = e.w.findIndex((w) => w >= want);
  return `/img/${e.id}-${e.f[i === -1 ? e.f.length - 1 : i]}.webp`;
}

/** srcset with every stored width, or undefined for photos that weren't optimised. */
export function imgSrcSet(url: string): string | undefined {
  const e = M[url];
  return e ? e.f.map((f, i) => `/img/${e.id}-${f}.webp ${e.w[i]}w`).join(", ") : undefined;
}
