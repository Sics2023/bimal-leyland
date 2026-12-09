import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { SITE, formatLakh, telHref } from "@/lib/site";
import {
  CATEGORIES,
  SEGMENTS,
  VEHICLES,
  cardImage,
  vehiclePath,
  type CategoryKey,
} from "@/lib/vehicles";
import { openEnquiry } from "@/lib/events";
import { Logo } from "@/components/site/kit";

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Vehicles", to: "/vehicles", mega: true },
  { label: "Service", to: "/service" },
  { label: "Pre-owned", to: "/used-vehicles" },
  { label: "Insurance", to: "/insurance" },
  { label: "Vehicle Advisor", to: "/vehicle-advisor" },
  { label: "EMI Calculator", to: "/emi-calculator" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Blog", to: "/blog" },
] as const;

export const MORE = [
  { label: "About Us", to: "/about", note: "Our story & the Bimal group" },
  { label: "Genuine Parts", to: "/genuine-parts", note: "LEYPARTS & accessories" },
  { label: "Gallery", to: "/gallery", note: "Deliveries, workshop, events" },
  { label: "Careers", to: "/career", note: "Join our team" },
  { label: "Contact Us", to: "/contact", note: "Visit, call or WhatsApp" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [more, setMore] = useState(false);
  const [mobile, setMobile] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setMega(false);
    setMore(false);
    setMobile(false);
  }, [pathname]);

  const solid = scrolled || mega || more;
  const hover = (set: (b: boolean) => void, v: boolean) => {
    window.clearTimeout(closeTimer.current);
    if (v) {
      setMega(false);
      setMore(false);
      set(true);
    } else closeTimer.current = window.setTimeout(() => set(false), 140);
  };
  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      <div
        className={cn(
          "transition-all duration-500",
          solid
            ? "border-b border-border/70 bg-white/85 shadow-[0_8px_30px_-18px_rgb(11_21_48/0.35)] backdrop-blur-xl"
            : "border-b border-white/10 bg-gradient-to-b from-navy/70 to-transparent",
        )}
      >
        <div className="container-x flex h-[72px] max-w-[1440px] items-center gap-4">
          <Link to="/" aria-label={`${SITE.name} home`} className="shrink-0">
            <Logo light={!solid} />
          </Link>

          <nav className="ml-auto hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {NAV.map((item) =>
              "mega" in item ? (
                <div
                  key={item.label}
                  onMouseEnter={() => hover(setMega, true)}
                  onMouseLeave={() => hover(setMega, false)}
                >
                  <Link
                    to={item.to}
                    aria-expanded={mega}
                    className={cn(navCls(solid, isActive(item.to) || mega), "gap-1")}
                    onFocus={() => hover(setMega, true)}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn("h-3.5 w-3.5 transition-transform", mega && "rotate-180")}
                    />
                  </Link>
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className={cn(
                    navCls(solid, isActive(item.to)),
                    item.to === "/" && "hidden 2xl:inline-flex",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
            <div
              className="relative"
              onMouseEnter={() => hover(setMore, true)}
              onMouseLeave={() => hover(setMore, false)}
            >
              <button
                type="button"
                aria-expanded={more}
                onClick={() => setMore((m) => !m)}
                className={cn(navCls(solid, more || MORE.some((m) => isActive(m.to))), "gap-1")}
              >
                More
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform", more && "rotate-180")}
                />
              </button>
              <AnimatePresence>
                {more && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-full mt-3 w-72 overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-lift"
                  >
                    {MORE.map((m) => (
                      <Link
                        key={m.to}
                        to={m.to}
                        className="group flex items-center justify-between rounded-xl px-4 py-3 transition hover:bg-brand-50"
                      >
                        <span>
                          <span className="block text-sm font-semibold text-foreground">
                            {m.label}
                          </span>
                          <span className="block text-xs text-muted-foreground">{m.note}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 -translate-x-1 text-primary opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="ml-auto flex items-center gap-2 xl:ml-2">
            <a
              href={telHref()}
              aria-label="Call us"
              className={cn(
                "hidden h-11 w-11 items-center justify-center rounded-full transition sm:flex xl:hidden",
                solid ? "bg-muted text-foreground" : "bg-white/10 text-white",
              )}
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => openEnquiry({ kind: "General enquiry" })}
              className="hidden whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-[#0047c2] sm:inline-flex"
            >
              Talk to us
            </button>
            <button
              type="button"
              onClick={() => setMobile(true)}
              aria-label="Open menu"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full transition xl:hidden",
                solid ? "bg-muted text-foreground" : "bg-white/10 text-white",
              )}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mega && (
          <MegaMenu onEnter={() => hover(setMega, true)} onLeave={() => hover(setMega, false)} />
        )}
      </AnimatePresence>
      <MobileMenu open={mobile} onClose={() => setMobile(false)} isActive={isActive} />
    </header>
  );
}

const navCls = (solid: boolean, active: boolean) =>
  cn(
    "relative inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors 2xl:px-3.5",
    solid
      ? active
        ? "text-primary"
        : "text-foreground/80 hover:text-primary"
      : active
        ? "text-white"
        : "text-white/80 hover:text-white",
    active &&
      "after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-current",
  );

function MegaMenu({ onEnter, onLeave }: { onEnter: () => void; onLeave: () => void }) {
  const [cat, setCat] = useState<CategoryKey>("small-commercial");
  const list = VEHICLES.filter((v) => v.category === cat);
  const c = CATEGORIES.find((x) => x.key === cat)!;
  const seg = SEGMENTS.find((s) => s.key === c.segment)!;
  return (
    <motion.div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-x-0 top-full border-b border-border bg-white shadow-[0_40px_80px_-40px_rgb(11_21_48/0.45)]"
    >
      <div className="container-x grid grid-cols-[280px_1fr] gap-10 py-8">
        <div>
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.28em] text-primary">
            Browse by category
          </p>
          <ul className="space-y-0.5">
            {CATEGORIES.map((x) => {
              const n = VEHICLES.filter((v) => v.category === x.key).length;
              return (
                <li key={x.key}>
                  <button
                    type="button"
                    onMouseEnter={() => setCat(x.key)}
                    onFocus={() => setCat(x.key)}
                    onClick={() => setCat(x.key)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition",
                      cat === x.key
                        ? "bg-brand-50 text-primary"
                        : "text-foreground/80 hover:bg-muted",
                    )}
                  >
                    {x.label}
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold",
                        cat === x.key ? "bg-primary text-white" : "bg-muted text-muted-foreground",
                      )}
                    >
                      {n}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-5">
            {SEGMENTS.map((s) => (
              <Link
                key={s.key}
                to={s.path}
                className="rounded-xl bg-muted px-2 py-2 text-center text-[11px] font-bold text-foreground transition hover:bg-primary hover:text-white"
              >
                All {s.label === "Light Commercial" ? "LCV" : s.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="font-display text-xl font-semibold">{c.label}</p>
              <p className="text-sm text-muted-foreground">{c.blurb}</p>
            </div>
            <Link
              to={seg.path}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              View all {seg.label.toLowerCase()}{" "}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid max-h-[52vh] grid-cols-4 gap-3 overflow-y-auto pr-1">
            {list.map((v) => (
              <Link
                key={v.slug}
                to={vehiclePath(v)}
                className="group overflow-hidden rounded-2xl border border-border bg-white transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-soft"
              >
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={v.thumb || cardImage(v)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="px-3 py-2.5">
                  <p className="truncate text-sm font-semibold text-foreground">{v.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {v.priceFrom != null ? `From ${formatLakh(v.priceFrom)}*` : "Price on request"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MobileMenu({
  open,
  onClose,
  isActive,
}: {
  open: boolean;
  onClose: () => void;
  isActive: (to: string) => boolean;
}) {
  const [openCat, setOpenCat] = useState<string | null>(null);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white"
          >
            <div className="flex h-[72px] items-center justify-between border-b border-border px-5">
              <Logo />
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile">
              {NAV.map((item) =>
                "mega" in item ? (
                  <div key={item.label} className="border-b border-border/60 pb-2">
                    <Link to={item.to} className={mobCls(isActive(item.to))}>
                      All vehicles
                    </Link>
                    {CATEGORIES.map((c) => (
                      <div key={c.key}>
                        <button
                          type="button"
                          onClick={() => setOpenCat((o) => (o === c.key ? null : c.key))}
                          className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-semibold text-foreground/80"
                        >
                          {c.label}
                          <ChevronDown
                            className={cn("h-4 w-4 transition", openCat === c.key && "rotate-180")}
                          />
                        </button>
                        {openCat === c.key && (
                          <div className="mb-2 ml-4 grid gap-0.5 border-l border-border pl-3">
                            {VEHICLES.filter((v) => v.category === c.key).map((v) => (
                              <Link
                                key={v.slug}
                                to={vehiclePath(v)}
                                className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                              >
                                {v.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <Link key={item.label} to={item.to} className={mobCls(isActive(item.to))}>
                    {item.label}
                  </Link>
                ),
              )}
              <div className="mt-2 border-t border-border/60 pt-2">
                {MORE.map((m) => (
                  <Link key={m.to} to={m.to} className={mobCls(isActive(m.to))}>
                    {m.label}
                  </Link>
                ))}
              </div>
            </nav>
            <div className="grid grid-cols-2 gap-2 border-t border-border p-4">
              <a
                href={telHref()}
                className="flex items-center justify-center gap-2 rounded-full bg-muted py-3 text-sm font-semibold"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <button
                onClick={() => {
                  onClose();
                  openEnquiry({ kind: "General enquiry" });
                }}
                className="rounded-full bg-primary py-3 text-sm font-semibold text-white"
              >
                Talk to us
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const mobCls = (active: boolean) =>
  cn(
    "block rounded-xl px-4 py-3 text-[15px] font-semibold transition",
    active ? "bg-brand-50 text-primary" : "text-foreground hover:bg-muted",
  );
