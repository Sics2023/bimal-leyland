import { ArrowUp, MessageSquareText, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { telHref, waHref } from "@/lib/site";
import { openEnquiry } from "@/lib/events";
import { WhatsAppIcon } from "@/components/site/icons";

/** Desktop: WhatsApp + Call stacked above the assistant, back-to-top on the left. Phone: a bottom action bar. */
export function FloatingCTAs() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <div className="fixed bottom-24 right-6 z-[110] hidden flex-col gap-3 md:flex">
        <a
          href={waHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_32px_-10px_rgb(37_211_102/0.7)] transition hover:scale-110"
        >
          <WhatsAppIcon className="h-7 w-7" />
          <Tip>WhatsApp us</Tip>
        </a>
        <a
          href={telHref()}
          aria-label="Call us"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-glow transition hover:scale-110"
        >
          <Phone className="h-5 w-5" />
          <Tip>Call now</Tip>
        </a>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={cn(
          "fixed bottom-6 left-6 z-[110] hidden h-12 w-12 items-center justify-center rounded-full bg-white text-foreground shadow-lift ring-1 ring-border transition-all duration-300 hover:bg-primary hover:text-white md:flex",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-[110] grid grid-cols-3 border-t border-border bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      >
        <a
          href={telHref()}
          className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-foreground"
        >
          <Phone className="h-5 w-5 text-primary" /> Call
        </a>
        <a
          href={waHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-foreground"
        >
          <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openEnquiry({ kind: "Get a quote" })}
          className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-foreground"
        >
          <MessageSquareText className="h-5 w-5 text-primary" /> Enquire
        </button>
      </nav>
    </>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute right-[4.25rem] whitespace-nowrap rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-soft transition group-hover:opacity-100">
      {children}
    </span>
  );
}
