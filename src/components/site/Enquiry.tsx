import { useEffect, useState, type FormEvent } from "react";
import { Phone, Send, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FEATURES, SITE, sendWhatsAppLead, telHref } from "@/lib/site";
import { VEHICLES, CATEGORIES } from "@/lib/vehicles";
import { ENQUIRY_EVENT, type EnquiryKind } from "@/lib/events";
import { btn } from "@/components/site/kit";
import { WhatsAppIcon } from "@/components/site/icons";

const ALL_KINDS: EnquiryKind[] = [
  "Get a quote",
  "Book a test drive",
  "Finance enquiry",
  "Book a service",
  "Pick-up & drop service",
  "Exchange / used vehicle",
  "Insurance enquiry",
  "Genuine parts enquiry",
  "General enquiry",
];
const KINDS = ALL_KINDS.filter((k) => FEATURES.preOwned || k !== "Exchange / used vehicle");

export const fieldCls =
  "w-full rounded-xl border border-input bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";

/** The site's one enquiry form. Until a lead inbox is connected, submitting opens WhatsApp with every field filled in. */
export function EnquiryForm({
  defaultKind = "Get a quote",
  defaultVehicle = "",
  compact = false,
  dark = false,
  onDone,
}: {
  defaultKind?: EnquiryKind;
  defaultVehicle?: string;
  compact?: boolean;
  dark?: boolean;
  onDone?: () => void;
}) {
  const [kind, setKind] = useState<EnquiryKind>(defaultKind);
  const [vehicle, setVehicle] = useState(defaultVehicle);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    setKind(defaultKind);
  }, [defaultKind]);
  useEffect(() => {
    setVehicle(defaultVehicle);
  }, [defaultVehicle]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    sendWhatsAppLead(kind, {
      Name: String(f.get("name") || ""),
      Mobile: String(f.get("phone") || ""),
      Location: String(f.get("city") || ""),
      Vehicle: vehicle,
      "Registration no.": String(f.get("reg") || ""),
      "Pick-up address": String(f.get("address") || ""),
      "Preferred date": String(f.get("date") || ""),
      Message: String(f.get("message") || ""),
    });
    setSent(true);
    onDone?.();
  }

  const label = cn(
    "mb-1.5 block text-xs font-semibold",
    dark ? "text-white/70" : "text-muted-foreground",
  );
  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <label className="block">
          <span className={label}>Full name *</span>
          <input
            name="name"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Your name"
            className={fieldCls}
          />
        </label>
        <label className="block">
          <span className={label}>Mobile number *</span>
          <input
            name="phone"
            required
            inputMode="tel"
            pattern="[0-9+\s-]{10,15}"
            autoComplete="tel"
            placeholder="10-digit mobile"
            className={fieldCls}
          />
        </label>
        <label className="block">
          <span className={label}>I'm looking to</span>
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as EnquiryKind)}
            className={fieldCls}
          >
            {KINDS.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>Vehicle</span>
          <select value={vehicle} onChange={(e) => setVehicle(e.target.value)} className={fieldCls}>
            <option value="">Not sure yet</option>
            {CATEGORIES.map((c) => (
              <optgroup key={c.key} label={c.label}>
                {VEHICLES.filter((v) => v.category === c.key).map((v) => (
                  <option key={v.slug} value={v.name}>
                    {v.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        {kind === "Pick-up & drop service" && (
          <>
            <label className={cn("block", !compact && "sm:col-span-2")}>
              <span className={label}>Pick-up address *</span>
              <input
                name="address"
                required
                autoComplete="street-address"
                placeholder="Yard, site or office address"
                className={fieldCls}
              />
            </label>
            <label className="block">
              <span className={label}>Registration no.</span>
              <input name="reg" placeholder="e.g. AS 01 AB 1234" className={fieldCls} />
            </label>
            <label className="block">
              <span className={label}>Preferred date</span>
              <input name="date" type="date" className={fieldCls} />
            </label>
          </>
        )}
        <label className={cn("block", !compact && "sm:col-span-2")}>
          <span className={label}>City / town</span>
          <input
            name="city"
            autoComplete="address-level2"
            placeholder="e.g. Guwahati"
            className={fieldCls}
          />
        </label>
        {!compact && (
          <label className="block sm:col-span-2">
            <span className={label}>Message</span>
            <textarea
              name="message"
              rows={3}
              placeholder="Tell us about your route, load or fleet (optional)"
              className={fieldCls}
            />
          </label>
        )}
      </div>
      <button type="submit" className={cn(btn.primary, "w-full py-3.5")}>
        <Send className="h-4 w-4" /> Send enquiry on WhatsApp
      </button>
      <p
        className={cn(
          "flex items-start gap-2 text-xs",
          dark ? "text-white/55" : "text-muted-foreground",
        )}
      >
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        {sent
          ? "WhatsApp opened with your details — just press send. Our team replies within working hours."
          : "Your details are used only to respond to this enquiry."}
      </p>
    </form>
  );
}

/** Global dialog, opened from anywhere with openEnquiry(). */
export function EnquiryDialog() {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<EnquiryKind>("Get a quote");
  const [vehicle, setVehicle] = useState("");
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent).detail || {};
      setKind(d.kind || "Get a quote");
      setVehicle(d.vehicle || "");
      setOpen(true);
    };
    window.addEventListener(ENQUIRY_EVENT, on);
    return () => window.removeEventListener(ENQUIRY_EVENT, on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Talk to Bimal Auto Commercial Private Limited"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl md:grid-cols-[0.85fr_1.15fr]"
          >
            <div className="relative hidden overflow-hidden bg-navy p-8 text-white md:block">
              <div className="bg-grid-dark absolute inset-0 opacity-60" />
              <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/50 blur-3xl" />
              <div className="relative">
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sky">
                  Talk to us
                </p>
                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight">
                  The right vehicle starts with one conversation.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  Tell us about your route and load. A Bimal Auto Commercial Private Limited product
                  expert will call you back with the right model, on-road price and finance options.
                </p>
                <div className="mt-8 space-y-3">
                  <a
                    href={telHref()}
                    className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold ring-1 ring-white/10 transition hover:bg-white/15"
                  >
                    <Phone className="h-4 w-4 text-sky" /> {SITE.phone}
                  </a>
                  <a
                    href={`https://wa.me/${SITE.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold ring-1 ring-white/10 transition hover:bg-white/15"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp us
                  </a>
                </div>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold">{kind}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    We usually respond within a few working hours.
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted transition hover:bg-border"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <EnquiryForm defaultKind={kind} defaultVehicle={vehicle} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
