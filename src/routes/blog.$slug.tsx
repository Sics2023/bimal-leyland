import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";
import { SITE, fmtDate } from "@/lib/site";
import { jsonLd, pageMeta } from "@/lib/seo";
import { POSTS } from "@/data/content";
import { Breadcrumbs } from "@/components/site/kit";
import { ContactBand } from "@/components/site/blocks";
import { openEnquiry } from "@/lib/events";
import { Img } from "@/components/site/Img";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = POSTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: p }) =>
    p
      ? {
          meta: [
            ...pageMeta(p.title, p.excerpt, p.image),
            { property: "og:type", content: "article" },
          ],
          scripts: [
            jsonLd({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: p.title,
              description: p.excerpt,
              image: p.image,
              datePublished: p.date,
              author: { "@type": "Organization", name: SITE.name },
              publisher: { "@type": "Organization", name: SITE.name },
            }),
          ],
        }
      : {},
  component: Post,
});

function Post() {
  const p = Route.useLoaderData();
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 2);
  return (
    <main>
      <header className="bg-navy pb-12 pt-32 text-white md:pt-40">
        <div className="container-x max-w-3xl">
          <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: p.category }]} light />
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-sky">{p.category}</p>
          <h1 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight md:text-5xl">
            {p.title}
          </h1>
          <p className="mt-6 flex items-center gap-3 text-sm text-white/60">
            {fmtDate(p.date)} <span className="h-1 w-1 rounded-full bg-white/30" />{" "}
            <Clock className="h-4 w-4" /> {p.minutes} min read
          </p>
        </div>
      </header>
      <div className="bg-navy">
        <div className="container-x max-w-4xl">
          <Img
            src={p.image}
            alt=""
            className="relative top-10 aspect-[16/8] w-full rounded-[2rem] object-cover shadow-lift"
          />
        </div>
      </div>
      <article className="bg-background pb-16 pt-24">
        <div className="container-x max-w-3xl space-y-5 text-[17px] leading-relaxed text-foreground/80">
          <p className="text-xl leading-relaxed text-foreground">{p.excerpt}</p>
          {p.body.map((b, i) =>
            b.startsWith("## ") ? (
              <h2 key={i} className="pt-6 font-display text-2xl font-semibold text-foreground">
                {b.slice(3)}
              </h2>
            ) : (
              <p key={i}>{b}</p>
            ),
          )}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 pt-8 text-sm font-semibold text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> All articles
          </Link>
        </div>
      </article>
      {more.length > 0 && (
        <section className="bg-brand-50/60 py-16">
          <div className="container-x">
            <h2 className="font-display text-2xl font-semibold">Keep reading</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {more.map((m) => (
                <Link
                  key={m.slug}
                  to="/blog/$slug"
                  params={{ slug: m.slug }}
                  className="group flex gap-5 rounded-3xl border border-border bg-white p-4 shadow-soft transition hover:shadow-lift"
                >
                  <Img
                    src={m.image}
                    alt=""
                    loading="lazy"
                    sizes="128px"
                    className="h-24 w-32 shrink-0 rounded-2xl object-cover"
                  />
                  <span>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      {m.category}
                    </span>
                    <span className="mt-1 block font-display font-semibold leading-snug group-hover:text-primary">
                      {m.title}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <div className="pt-16">
        <ContactBand
          title="Have a question about your next vehicle?"
          sub="Our team is happy to help — no obligation."
          onEnquire={() => openEnquiry({ kind: "General enquiry" })}
        />
      </div>
    </main>
  );
}
