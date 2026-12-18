import type { ComponentType, ReactNode } from "react";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE, telHref, waHref } from "@/lib/site";
import { Reveal } from "./Reveal";
import { IconTile, SectionHeading, btn } from "./kit";
import { WhatsAppIcon } from "./icons";
import { Img } from "@/components/site/Img";

type Icon = ComponentType<{ className?: string }>;

/** A grid of icon + title + text cards. */
export function FeatureGrid({
  eyebrow,
  title,
  sub,
  items,
  cols = 3,
  dark = false,
  id,
}: {
  eyebrow?: string;
  title?: ReactNode;
  sub?: ReactNode;
  items: { icon: Icon; title: string; text: ReactNode }[];
  cols?: 2 | 3 | 4;
  dark?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-20 md:py-28",
        dark ? "bg-navy text-white" : "bg-background",
      )}
    >
      {dark && <div className="bg-grid-dark mask-radial absolute inset-0 opacity-50" />}
      <div className="container-x relative">
        {title && <SectionHeading eyebrow={eyebrow} title={title} sub={sub} light={dark} />}
        <div
          className={cn(
            "grid gap-4",
            title && "mt-12",
            cols === 2
              ? "md:grid-cols-2"
              : cols === 4
                ? "sm:grid-cols-2 lg:grid-cols-4"
                : "sm:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {items.map((it, i) => (
            <Reveal key={it.title} delay={(i % cols) * 70}>
              <div
                className={cn(
                  // phones: icon beside the text (compact); from sm: icon on top
                  "group flex h-full gap-4 rounded-3xl p-5 transition duration-300 hover:-translate-y-1 sm:block sm:p-7",
                  dark
                    ? "bg-white/[0.04] ring-1 ring-white/10 hover:bg-white/[0.07]"
                    : "border border-border bg-white shadow-soft hover:shadow-lift",
                )}
              >
                <IconTile icon={it.icon} light={dark} className="h-11 w-11 sm:h-12 sm:w-12" />
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold sm:mt-6 sm:text-lg">
                    {it.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-sm leading-relaxed sm:mt-2",
                      dark ? "text-white/65" : "text-muted-foreground",
                    )}
                  >
                    {it.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Image on one side, copy on the other. */
export function SplitFeature({
  eyebrow,
  title,
  children,
  image,
  reverse = false,
  tint = false,
  badge,
}: {
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  image: string;
  reverse?: boolean;
  tint?: boolean;
  badge?: ReactNode;
}) {
  return (
    <section className={cn("py-20 md:py-28", tint ? "bg-brand-50/60" : "bg-background")}>
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className={cn("relative", reverse && "lg:order-2")}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-navy shadow-lift">
            <Img
              src={image}
              alt=""
              loading="lazy"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
          </div>
          {badge && (
            <div
              className={cn(
                "absolute -bottom-6 rounded-2xl bg-white p-5 shadow-lift ring-1 ring-border",
                reverse ? "-left-4 md:-left-8" : "-right-4 md:-right-8",
              )}
            >
              {badge}
            </div>
          )}
        </Reveal>
        <Reveal delay={100}>
          <SectionHeading eyebrow={eyebrow} title={title} />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Numbered process steps. */
export function Steps({
  eyebrow,
  title,
  steps,
}: {
  eyebrow: string;
  title: ReactNode;
  steps: { title: string; text: string }[];
}) {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} center />
        <ol
          className={cn(
            "relative mt-14 grid gap-6",
            steps.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3",
          )}
        >
          <span
            aria-hidden
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent md:block"
          />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="relative text-center">
              <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient font-display text-lg font-semibold text-white shadow-glow">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {s.text}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Closing call / WhatsApp band used at the end of inner pages. */
export function ContactBand({
  title,
  sub,
  onEnquire,
  enquireLabel = "Send an enquiry",
}: {
  title: ReactNode;
  sub?: ReactNode;
  onEnquire?: () => void;
  enquireLabel?: string;
}) {
  return (
    <section className="bg-background pb-20 md:pb-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-7 py-12 text-white shadow-glow md:px-14 md:py-16">
            <div className="bg-grid-dark absolute inset-0 opacity-30" />
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky/40 blur-3xl" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-semibold leading-tight md:text-4xl">
                  {title}
                </h2>
                {sub && <p className="mt-3 text-white/80">{sub}</p>}
              </div>
              <div className="flex flex-wrap gap-3">
                {onEnquire && (
                  <button onClick={onEnquire} className={btn.white}>
                    {enquireLabel}
                  </button>
                )}
                <a href={waHref()} target="_blank" rel="noreferrer" className={btn.glass}>
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
                <a href={telHref()} className={btn.glass}>
                  <Phone className="h-4 w-4" /> {SITE.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Simple long-form text page body (privacy, terms). */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-x max-w-3xl space-y-5 text-[15px] leading-relaxed text-muted-foreground [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}
