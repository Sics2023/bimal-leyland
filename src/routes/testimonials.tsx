import { createFileRoute } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { IMG } from "@/data/content";
import { vehiclePath } from "@/lib/vehicles";
import { VEHICLE_DATA as VEHICLES } from "@/lib/vehicle-data";
import { Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/kit";
import { Reviews, VideoStories } from "@/components/site/sections";
import { ContactBand } from "@/components/site/blocks";
import { Reveal } from "@/components/site/Reveal";
import { openEnquiry } from "@/lib/events";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: pageMeta(
      "Customer Stories & Testimonials",
      "What transporters, fleet owners and drivers say about Ashok Leyland vehicles and Bimal Auto Commercial Private Limited's sales and service.",
      IMG.avtrSunset,
    ),
  }),
  component: Testimonials,
});

/** Owner quotes published by Ashok Leyland on its own vehicle pages. */
const OWNER_QUOTES = VEHICLES.flatMap((v) => v.testimonials.map((t) => ({ ...t, vehicle: v })))
  .filter((t) => t.quote && t.quote.length > 40)
  .slice(0, 6);

function Testimonials() {
  return (
    <main>
      <PageHero
        eyebrow="Customer stories"
        title={
          <>
            Real businesses. <span className="text-sky">Real results.</span>
          </>
        }
        sub="Hear from the people who run Ashok Leyland vehicles every day — on highways, construction sites, city routes and school runs."
        image={IMG.avtrSunset}
        crumbs={[{ label: "Testimonials" }]}
      />
      <VideoStories />
      <Reviews />
      {OWNER_QUOTES.length > 0 && (
        <section className="bg-brand-50/60 py-20 md:py-28">
          <div className="container-x">
            <Reveal className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
                Across India
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
                Ashok Leyland owners, in their words.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {OWNER_QUOTES.map((t, i) => (
                <Reveal key={`${t.vehicle.slug}-${i}`} delay={(i % 3) * 70}>
                  <figure className="flex h-full flex-col rounded-3xl border border-border bg-white p-7 shadow-soft">
                    <Quote className="h-7 w-7 text-primary/30" />
                    <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">
                      {t.quote}
                    </blockquote>
                    <figcaption className="mt-6 border-t border-border pt-5">
                      <p className="font-semibold">{t.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.place ? `${t.place} · ` : ""}
                        <Link
                          to={vehiclePath(t.vehicle)}
                          className="font-semibold text-primary hover:underline"
                        >
                          {t.vehicle.name}
                        </Link>
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              Quotes as published by Ashok Leyland.
            </p>
          </div>
        </section>
      )}
      <div className="pt-20 md:pt-28">
        <ContactBand
          title="Join them on the road."
          sub="Find the Ashok Leyland that fits your business."
          onEnquire={() => openEnquiry({ kind: "Get a quote" })}
          enquireLabel="Get a quote"
        />
      </div>
    </main>
  );
}
