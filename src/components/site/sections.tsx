import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Play,
  Plus,
  Quote,
  Star,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { FEATURES, SITE, telHref } from "@/lib/site";
import { openAssistant, openEnquiry } from "@/lib/events";
import { IMG, TESTIMONIALS, VIDEOS } from "@/data/content";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, btn } from "@/components/site/kit";
import { Img } from "@/components/site/Img";

/* ───────────── FAQ ───────────── */
export function FaqSection({
  faqs,
  title = "Questions, answered.",
  eyebrow = "FAQs",
}: {
  faqs: { q: string; a: string }[];
  title?: string;
  eyebrow?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            sub="Can't find what you're looking for? Ask our assistant or talk to the team — no question is too small."
          />
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => openAssistant()} className={btn.dark}>
              Ask the assistant
            </button>
            <button
              onClick={() => openEnquiry({ kind: "General enquiry" })}
              className={btn.outline}
            >
              Talk to us
            </button>
          </Reveal>
        </div>
        <Reveal className="divide-y divide-border border-y border-border">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-base font-semibold text-foreground md:text-lg">
                  {f.q}
                </span>
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition",
                    open === i ? "bg-primary text-white" : "bg-muted text-foreground",
                  )}
                >
                  {open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              <div
                className={cn(
                  "grid transition-all duration-500",
                  open === i ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]",
                )}
              >
                <p className="overflow-hidden pr-14 text-[15px] leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── YouTube (click-to-load, so no YouTube weight until asked) ───────────── */
export function YouTube({
  id,
  title,
  className,
}: {
  id: string;
  title: string;
  className?: string;
}) {
  const [play, setPlay] = useState(false);
  return (
    <div
      className={cn("group relative aspect-video overflow-hidden rounded-3xl bg-navy", className)}
    >
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          aria-label={`Play video: ${title}`}
          className="absolute inset-0"
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-primary shadow-lift transition group-hover:scale-110">
            <Play className="ml-1 h-6 w-6 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}

export function VideoStories() {
  const [main, ...rest] = VIDEOS;
  const [active, setActive] = useState(main);
  return (
    <section
      id="customer-stories"
      className="relative overflow-hidden bg-navy py-20 text-white md:py-28"
    >
      <div className="bg-grid-dark mask-radial absolute inset-0 opacity-70" />
      <div className="absolute -right-32 top-10 h-[480px] w-[480px] rounded-full bg-primary/40 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="Stories from the road"
          title={<>Hear it from the people who drive them.</>}
          sub="Real operators, real routes. Watch how Ashok Leyland vehicles keep businesses moving."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <YouTube
              key={active.id}
              id={active.id}
              title={active.title}
              className="ring-1 ring-white/10"
            />
            <div className="mt-4 flex items-center justify-between">
              <p className="font-display text-lg font-semibold">{active.title}</p>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                {active.tag}
              </span>
            </div>
          </Reveal>
          <Reveal delay={120} className="grid content-start gap-3">
            {[main, ...rest].map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setActive(v)}
                className={cn(
                  "flex items-center gap-4 rounded-2xl p-3 text-left transition",
                  active.id === v.id ? "bg-white/12 ring-1 ring-white/20" : "hover:bg-white/5",
                )}
              >
                <span className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="h-5 w-5 fill-white text-white" />
                  </span>
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-sky">
                    {v.tag}
                  </span>
                  <span className="mt-1 block text-sm font-semibold leading-snug">{v.title}</span>
                </span>
              </button>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Reviews ───────────── */
export function Reviews({ limit }: { limit?: number }) {
  const list = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  return (
    <section id="reviews" className="relative overflow-hidden bg-background py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Customer voices"
          title={<>Trusted by the businesses that keep Assam moving.</>}
          action={
            <Link to="/testimonials" className={btn.outline}>
              All testimonials <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        {/* phones: swipe sideways through the reviews instead of a very long stack */}
        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {list.map((t, i) => (
            <Reveal
              key={t.name}
              delay={(i % 3) * 90}
              className="w-[85%] shrink-0 snap-center md:w-auto"
            >
              <figure className="relative flex h-full flex-col rounded-3xl border border-border bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                <Quote className="absolute right-6 top-6 h-10 w-10 text-brand-100" />
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star
                      key={k}
                      className={cn("h-4 w-4", k < t.rating ? "fill-current" : "text-border")}
                    />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-foreground/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span className="bg-brand-gradient flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-semibold text-white">
                    {t.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      {t.role} · {t.vehicle}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Find us ───────────── */
export function FindUs() {
  return (
    <section id="find-us" className="relative bg-white py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Visit us"
          title={<>Come see the range in person.</>}
          sub="Walk through the vehicles, talk to a product expert and take a test drive on real roads."
        />
        <Reveal className="mt-12 grid overflow-hidden rounded-[2rem] border border-border shadow-soft lg:grid-cols-[1fr_1.4fr]">
          <div className="bg-navy p-8 text-white md:p-10">
            <p className="font-display text-2xl font-semibold">{SITE.name}</p>
            <p className="mt-1 text-sm text-white/60">{SITE.tagline}</p>
            <ul className="mt-8 space-y-5 text-sm">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                <span className="text-white/80">
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}, {SITE.address.state} {SITE.address.pin}
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                <a href={telHref()} className="text-white/80 hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                <a href={`mailto:${SITE.email}`} className="text-white/80 hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                <span className="text-white/80">
                  {SITE.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={btn.white}
              >
                <Navigation className="h-4 w-4" /> Get directions
              </a>
              <button
                onClick={() => openEnquiry({ kind: "Book a test drive" })}
                className={btn.glass}
              >
                Book a test drive
              </button>
            </div>
          </div>
          <iframe
            title="Map to Bimal Auto Commercial Private Limited"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=12&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[380px] w-full border-0 grayscale-[35%] lg:h-full lg:min-h-[460px]"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── After-sales bento ───────────── */
const ALL_AFTERSALES = [
  {
    title: "Authorised service",
    text: "Trained technicians, the right tools and AL-specified service schedules.",
    to: "/service",
    img: IMG.service,
  },
  {
    title: "Genuine LEYPARTS",
    text: "Original-spec parts that last longer and protect your warranty.",
    to: "/genuine-parts",
    img: IMG.leyparts,
  },
  {
    title: "Finance made simple",
    text: "Loans from leading banks and NBFCs with flexible tenures.",
    to: "/emi-calculator",
    img: IMG.finance,
  },
  {
    title: "Insurance & claims",
    text: "Commercial vehicle cover and hands-on claim support.",
    to: "/insurance",
    img: IMG.haulage,
  },
  {
    title: "Exchange & pre-owned",
    text: "A fair value for your old vehicle against a new one.",
    to: "/used-vehicles",
    img: IMG.used,
  },
  {
    title: "24×7 roadside help",
    text: `AL helpline ${SITE.alHelpline} — a technician on the way, fast.`,
    to: "/service",
    img: IMG.avtrSunset,
  },
];
export const AFTERSALES = ALL_AFTERSALES.filter(
  (a) => FEATURES.preOwned || a.to !== "/used-vehicles",
);
// Bento widths (out of 6 columns) for 6 tiles, or 5 while pre-owned is hidden.
const SPANS =
  AFTERSALES.length === 6
    ? [
        "md:col-span-4",
        "md:col-span-2",
        "md:col-span-2",
        "md:col-span-4",
        "md:col-span-3",
        "md:col-span-3",
      ]
    : ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4", "md:col-span-6"];

export function AfterSales() {
  return (
    <section id="aftersales" className="relative overflow-hidden bg-background py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Beyond the sale"
          title={<>We stay with you long after you drive away.</>}
          sub="Uptime is income. Everything you need to keep your vehicle earning — under one roof."
        />
        <div className="mt-12 grid auto-rows-[260px] gap-4 md:grid-cols-6">
          {AFTERSALES.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 80} className={SPANS[i]}>
              <Link
                to={a.to}
                className="group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-navy p-6 text-white"
              >
                <Img
                  src={a.img}
                  alt=""
                  loading="lazy"
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-80"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
                <span className="relative">
                  <span className="font-display text-xl font-semibold">{a.title}</span>
                  <span className="mt-1.5 block max-w-sm text-sm text-white/75">{a.text}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky">
                    Learn more{" "}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
