import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { fmtDate } from "@/lib/site";
import { IMG, POSTS } from "@/data/content";
import { PageHero } from "@/components/site/kit";
import { Reveal } from "@/components/site/Reveal";
import { Img } from "@/components/site/Img";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: pageMeta(
      "Blog — Commercial Vehicle Guides & Tips",
      "Buying guides, finance explainers and maintenance tips for truck, tipper and bus owners, from Bimal Auto Commercial Private Limited.",
      IMG.heroTruckAlt,
    ),
  }),
  component: Blog,
});

function Blog() {
  const [lead, ...rest] = POSTS;
  return (
    <main>
      <PageHero
        eyebrow="Blog"
        title={
          <>
            Guides for people <span className="text-sky">who keep India moving.</span>
          </>
        }
        sub="Practical advice on buying, financing and running commercial vehicles."
        image={IMG.heroTruckAlt}
        crumbs={[{ label: "Blog" }]}
      />
      <section className="bg-background py-14 md:py-20">
        <div className="container-x">
          {lead && (
            <Reveal>
              <Link
                to="/blog/$slug"
                params={{ slug: lead.slug }}
                className="group grid overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft transition hover:shadow-lift lg:grid-cols-2"
              >
                <div className="aspect-[16/10] overflow-hidden bg-navy lg:aspect-auto">
                  <Img
                    src={lead.image}
                    alt=""
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                    {lead.category}
                  </p>
                  <h2 className="mt-4 font-display text-2xl font-semibold leading-tight md:text-4xl">
                    {lead.title}
                  </h2>
                  <p className="mt-4 text-muted-foreground">{lead.excerpt}</p>
                  <p className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
                    {fmtDate(lead.date)} <span className="h-1 w-1 rounded-full bg-border" />{" "}
                    <Clock className="h-3.5 w-3.5" /> {lead.minutes} min read
                  </p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Read article{" "}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-navy">
                    <Img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      {p.category}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug">
                      {p.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
                    <p className="mt-6 text-xs text-muted-foreground">
                      {fmtDate(p.date)} · {p.minutes} min read
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
