import { createFileRoute } from "@tanstack/react-router";
import { Maximize2 } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { IMG } from "@/data/content";
import { SEGMENTS, type SegmentKey } from "@/lib/vehicles";
import { VEHICLE_DATA as VEHICLES } from "@/lib/vehicle-data";
import { PageHero } from "@/components/site/kit";
import { Lightbox } from "@/components/site/Lightbox";
import { Img } from "@/components/site/Img";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: pageMeta(
      "Gallery — Ashok Leyland Trucks, Tippers & Buses",
      "Photos of Ashok Leyland trucks, tippers, transit mixers and buses available at Bimal Auto Commercial Private Limited.",
      IMG.segTrucks,
    ),
  }),
  component: Gallery,
});

type Item = { src: string; name: string; segment: SegmentKey };

// Up to 3 photos per model, from Ashok Leyland's official galleries.
const seen = new Set<string>();
const ALL: Item[] = VEHICLES.flatMap((v) =>
  v.gallery.slice(0, 3).map((src) => ({ src, name: v.name, segment: v.segment })),
).filter((i) => !seen.has(i.src) && seen.add(i.src));

function Gallery() {
  const [seg, setSeg] = useState<SegmentKey | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const items = useMemo(() => (seg === "all" ? ALL : ALL.filter((i) => i.segment === seg)), [seg]);
  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Built to work. <span className="text-sky">Made to impress.</span>
          </>
        }
        sub="A closer look at the Ashok Leyland range — on highways, sites and city streets."
        image={IMG.segTrucks}
        crumbs={[{ label: "Gallery" }]}
      />
      <section className="bg-background py-14 md:py-20">
        <div className="container-x">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {[{ key: "all" as const, label: "All" }, ...SEGMENTS].map((s) => (
              <button
                key={s.key}
                onClick={() => setSeg(s.key)}
                className={cn(
                  "shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition",
                  seg === s.key
                    ? "border-foreground bg-foreground text-white"
                    : "border-border bg-white hover:border-primary",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          {/* 2 columns even on phones, so the page isn't one very long strip */}
          <div className="mt-8 columns-2 gap-2 sm:gap-4 lg:columns-3 [&>*]:mb-2 sm:[&>*]:mb-4">
            {items.map((it, i) => (
              <button
                key={it.src}
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-navy"
              >
                <Img
                  src={it.src}
                  alt={`Ashok Leyland ${it.name}`}
                  loading="lazy"
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-navy/80 via-transparent to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                  <span className="text-sm font-semibold text-white">{it.name}</span>
                  <Maximize2 className="h-4 w-4 text-white" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <Lightbox
        images={items.map((i) => i.src)}
        index={open}
        onClose={() => setOpen(null)}
        onIndex={setOpen}
        alt="Gallery"
      />
    </main>
  );
}
