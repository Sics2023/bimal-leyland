import { createFileRoute } from "@tanstack/react-router";
import { Clock, LifeBuoy, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE, telHref, waHref } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { IMG } from "@/data/content";
import { PageHero } from "@/components/site/kit";
import { EnquiryForm } from "@/components/site/Enquiry";
import { FindUs } from "@/components/site/sections";
import { WhatsAppIcon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: pageMeta(
      "Contact Bimal Auto Commercial Private Limited",
      `Call, WhatsApp or visit Bimal Auto Commercial Private Limited, the authorised Ashok Leyland dealer in ${SITE.address.city}, ${SITE.address.state}. Sales, service, parts and finance enquiries.`,
      IMG.enquiry,
    ),
  }),
  component: Contact,
});

function Contact() {
  const cards = [
    { icon: Phone, k: "Call sales", v: SITE.phone, href: telHref() },
    { icon: WhatsAppIcon, k: "WhatsApp", v: "Chat with us", href: waHref(), ext: true },
    { icon: Mail, k: "Email", v: SITE.email, href: `mailto:${SITE.email}` },
    {
      icon: LifeBuoy,
      k: "AL 24×7 roadside",
      v: SITE.alHelpline,
      href: `tel:${SITE.alHelpline.replace(/\s/g, "")}`,
    },
  ];
  return (
    <main>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Let's get you <span className="text-sky">moving.</span>
          </>
        }
        sub="Sales, service, parts or finance — reach the right person in one message."
        image={IMG.enquiry}
        crumbs={[{ label: "Contact Us" }]}
      />
      <section className="relative z-10 -mt-10">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.k} delay={i * 60}>
              <a
                href={c.href}
                target={c.ext ? "_blank" : undefined}
                rel={c.ext ? "noreferrer" : undefined}
                className="group flex h-full items-center gap-4 rounded-3xl border border-border bg-white p-6 shadow-lift transition hover:-translate-y-1 hover:border-primary"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-primary transition group-hover:bg-primary group-hover:text-white">
                  <c.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {c.k}
                  </span>
                  <span
                    className={cn(
                      "block font-display font-semibold [overflow-wrap:anywhere]",
                      c.v.includes("@") ? "text-[13px] sm:text-[15px]" : "text-[15px]",
                    )}
                  >
                    {c.v}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">
              Visit the showroom
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.75rem]">
              Our showroom &amp; workshop
            </h2>
            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <p className="text-muted-foreground">
                  {SITE.address.line2}
                  <br />
                  {SITE.address.city}, {SITE.address.state} {SITE.address.pin}
                </p>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div className="space-y-1 text-muted-foreground">
                  {SITE.hours.map((h) => (
                    <p key={h.days}>
                      <span className="font-semibold text-foreground">{h.days}</span> · {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-lift md:p-8">
              <h3 className="font-display text-xl font-semibold">Send us a message</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                We'll reply on WhatsApp, usually the same working day.
              </p>
              <div className="mt-6">
                <EnquiryForm defaultKind="General enquiry" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <FindUs />
    </main>
  );
}
