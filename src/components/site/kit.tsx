import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { formatLakh } from "@/lib/site";
import { cardImage, vehiclePath, type VehicleSummary } from "@/lib/vehicles";
import { Reveal } from "@/components/site/Reveal";
import { Img } from "@/components/site/Img";

/* ───────────── Brand ───────────── */
/**
 * The Bimal group logo (same mark as the Bimal Maruti website) + the company name. Two versions of the logo: white
 * "BIMAL" lettering for dark backgrounds, navy lettering for light ones -- the gold mark is the same.
 */
export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <img
        src={light ? "/brand/bimal-logo-light.png" : "/brand/bimal-logo-dark.png"}
        alt="Bimal"
        width={140}
        height={250}
        className="h-12 w-auto shrink-0"
      />
      <span
        className={cn(
          "border-l pl-3 leading-none",
          light ? "border-white/20" : "border-foreground/15",
        )}
      >
        <span
          className={cn(
            "block whitespace-nowrap font-display text-[15px] font-semibold tracking-tight",
            light ? "text-white" : "text-foreground",
          )}
        >
          Bimal <span className={light ? "text-sky" : "text-primary"}>Auto Commercial</span>
        </span>
        <span
          className={cn(
            "mt-1.5 block whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em]",
            light ? "text-white/60" : "text-muted-foreground",
          )}
        >
          Private Limited
        </span>
      </span>
    </span>
  );
}

/* ───────────── Headings ───────────── */
export function Eyebrow({
  children,
  light = false,
  className,
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em]",
        light ? "text-sky" : "text-primary",
        className,
      )}
    >
      <span className={cn("h-px w-8", light ? "bg-sky/70" : "bg-primary/60")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  light = false,
  center = false,
  className,
  action,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  light?: boolean;
  center?: boolean;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        center && "md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
        {eyebrow && (
          <Eyebrow light={light} className={cn(center && "justify-center")}>
            {eyebrow}
          </Eyebrow>
        )}
        <h2
          className={cn(
            "mt-4 text-balance text-3xl font-semibold leading-[1.08] md:text-[2.75rem]",
            light ? "text-white" : "text-foreground",
          )}
        >
          {title}
        </h2>
        {sub && (
          <p
            className={cn(
              "mt-4 text-pretty text-base leading-relaxed md:text-lg",
              light ? "text-white/70" : "text-muted-foreground",
            )}
          >
            {sub}
          </p>
        )}
      </div>
      {action}
    </Reveal>
  );
}

/* ───────────── Buttons ───────────── */
const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50";
export const btn = {
  primary: cn(
    btnBase,
    "bg-primary text-primary-foreground shadow-glow hover:-translate-y-0.5 hover:bg-[#0047c2]",
  ),
  dark: cn(btnBase, "bg-foreground text-white hover:-translate-y-0.5 hover:bg-[#13224a]"),
  outline: cn(
    btnBase,
    "border border-foreground/15 bg-white text-foreground hover:-translate-y-0.5 hover:border-primary hover:text-primary",
  ),
  glass: cn(
    btnBase,
    "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
  ),
  white: cn(btnBase, "bg-white text-foreground shadow-soft hover:-translate-y-0.5"),
};

export function ArrowLink({
  to,
  children,
  light = false,
  className,
}: {
  to: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-semibold",
        light ? "text-white" : "text-primary",
        className,
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/* ───────────── Vehicle card ───────────── */
export function VehicleCard({
  v,
  className,
  compact = false,
}: {
  v: VehicleSummary;
  className?: string;
  compact?: boolean;
}) {
  const specs = v.keySpecs.slice(0, compact ? 2 : 3);
  return (
    <Link
      to={vehiclePath(v)}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lift",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-50 to-white">
        <Img
          src={cardImage(v)}
          alt={`Ashok Leyland ${v.name}`}
          loading="lazy"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-foreground backdrop-blur">
          {v.categoryLabel}
        </span>
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-foreground opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-display text-lg font-semibold tracking-tight text-foreground md:text-xl">
          {v.name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {v.priceFrom != null ? (
            <>
              From <span className="font-semibold text-foreground">{formatLakh(v.priceFrom)}</span>
              <span className="text-xs">*</span>
            </>
          ) : (
            "Price on request"
          )}
        </p>
        {specs.length > 0 && (
          // columns at least ~96px wide: 3 across on wide cards, wraps on narrow phones so labels never break
          <dl className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(6rem,1fr))] gap-3 border-t border-border pt-4">
            {specs.map((s) => (
              <div key={s.label} className="min-w-0">
                <dt className="break-words text-[11px] font-semibold uppercase leading-tight tracking-[0.04em] text-muted-foreground">
                  {s.label.toLowerCase()}
                </dt>
                <dd className="mt-1 break-words font-display text-sm font-semibold leading-snug text-foreground">
                  {s.value}
                  {s.unit && (
                    <span className="ml-0.5 text-xs font-medium text-muted-foreground">
                      {s.unit}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <span className="mt-auto pt-5 text-sm font-semibold text-primary">
          Explore {v.name}{" "}
          <ArrowRight className="ml-1 inline h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/* ───────────── Inner-page hero ───────────── */
export function PageHero({
  eyebrow,
  title,
  sub,
  image,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  image?: string;
  crumbs: { label: string; to?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pb-16 pt-32 text-white md:pb-24 md:pt-40">
      {image && (
        <Img
          src={image}
          alt=""
          className="ken-burns absolute inset-0 -z-20 h-full w-full object-cover opacity-55"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
      <div className="bg-grid-dark mask-radial absolute inset-0 -z-10 opacity-60" />
      <div className="absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-primary/40 blur-[120px]" />
      <div className="container-x">
        <Breadcrumbs items={crumbs} light />
        <Reveal className="mt-8 max-w-3xl">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.04] md:text-6xl">
            {title}
          </h1>
          {sub && (
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/75 md:text-lg">
              {sub}
            </p>
          )}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: { label: string; to?: string }[];
  light?: boolean;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-xs font-medium",
        light ? "text-white/60" : "text-muted-foreground",
      )}
    >
      <Link
        to="/"
        className={cn(
          "-mx-1.5 inline-block px-1.5 py-2 transition-colors",
          light ? "hover:text-white" : "hover:text-foreground",
        )}
      >
        Home
      </Link>
      {items.map((it) => (
        <span key={it.label} className="flex items-center gap-1.5">
          <ChevronRight className="h-3 w-3 opacity-60" />
          {it.to ? (
            <Link
              to={it.to}
              className={cn(
                "-mx-1.5 inline-block px-1.5 py-2 transition-colors",
                light ? "hover:text-white" : "hover:text-foreground",
              )}
            >
              {it.label}
            </Link>
          ) : (
            <span className={light ? "text-white" : "text-foreground"}>{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/* ───────────── Icon tile ───────────── */
export function IconTile({
  icon: Icon,
  light = false,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
        light
          ? "bg-white/10 text-sky ring-1 ring-white/15"
          : "bg-brand-50 text-primary ring-1 ring-primary/10",
        className,
      )}
    >
      <Icon className="h-5 w-5" />
    </span>
  );
}
