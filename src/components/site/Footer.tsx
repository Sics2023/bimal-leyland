import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { FEATURES, SITE, telHref } from "@/lib/site";
import { SEGMENTS } from "@/lib/vehicles";
import { openEnquiry } from "@/lib/events";
import { Logo } from "@/components/site/kit";

const COLS = [
  {
    title: "Vehicles",
    links: [
      ...SEGMENTS.map((s) => ({ label: s.label, to: s.path })),
      { label: "All vehicles", to: "/vehicles" },
      { label: "Vehicle Advisor", to: "/vehicle-advisor" },
      ...(FEATURES.preOwned ? [{ label: "Pre-owned & exchange", to: "/used-vehicles" }] : []),
    ],
  },
  {
    title: "Ownership",
    links: [
      { label: "Service & AL Total Care", to: "/service" },
      { label: "Genuine Parts", to: "/genuine-parts" },
      { label: "Insurance", to: "/insurance" },
      { label: "Finance & EMI Calculator", to: "/emi-calculator" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Testimonials", to: "/testimonials" },
      { label: "Gallery", to: "/gallery" },
      { label: "Blog", to: "/blog" },
      { label: "Careers", to: "/career" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="bg-grid-dark absolute inset-0 opacity-40" />
      <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-primary/30 blur-[140px]" />

      <div className="container-x relative">
        {/* CTA band */}
        <div className="relative -mb-px flex flex-col items-start justify-between gap-6 border-b border-white/10 py-14 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sky">
              Ready when you are
            </p>
            <h2 className="mt-3 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight md:text-4xl">
              Let's find the Ashok Leyland that grows your business.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => openEnquiry({ kind: "Book a test drive" })}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5"
            >
              Book a test drive <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={telHref()}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> {SITE.phone}
            </a>
          </div>
        </div>

        {/* phones: brand and "visit us" full width, link columns two across */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.3fr_repeat(3,1fr)_1.3fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Logo light />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              The authorised Ashok Leyland dealership from the {SITE.group.name}, serving Assam's
              businesses since {SITE.group.since}. Sales, service, genuine parts and finance — all
              under one roof.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { href: SITE.social.facebook, Icon: Facebook, l: "Facebook" },
                { href: SITE.social.instagram, Icon: Instagram, l: "Instagram" },
                { href: SITE.social.youtube, Icon: Youtube, l: "YouTube" },
                { href: SITE.social.linkedin, Icon: Linkedin, l: "LinkedIn" },
              ].map(({ href, Icon, l }) => (
                <a
                  key={l}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={l}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">
                {c.title}
              </p>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-white/75 transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Visit us</p>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                <span>
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}, {SITE.address.state} {SITE.address.pin}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                <a href={telHref()} className="hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                <span>
                  {SITE.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
              <li className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                  Ashok Leyland 24×7 helpline
                </span>
                <a
                  href={telHref(SITE.alHelpline)}
                  className="mt-1 block font-display text-lg font-semibold text-white"
                >
                  {SITE.alHelpline}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. Authorised dealer of Ashok Leyland Ltd.
            Vehicle names, images and specifications courtesy of Ashok Leyland.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
