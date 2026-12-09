import { Link, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { SITE, formatLakh, telHref, waHref } from "@/lib/site";
import { cardImage, vehiclePath } from "@/lib/vehicles";
import { ASSISTANT_EVENT, openEnquiry, type EnquiryKind } from "@/lib/events";
import { answer, type AssistantAction, type AssistantReply } from "@/lib/assistant";

type Msg = { role: "user" | "bot"; reply?: AssistantReply; text?: string };

const STARTERS = [
  "Best pick-up under 10 lakh",
  "Compare Bada Dost i4 vs Bada Dost i5",
  "Payload of Partner 6 Tyre",
  "Which bus is good for a school?",
];

/** Renders **bold** and line breaks -- the only formatting the engine uses. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line
            .split(/(\*\*[^*]+\*\*)/)
            .map((part, j) =>
              part.startsWith("**") ? (
                <strong key={j}>{part.slice(2, -2)}</strong>
              ) : (
                <Fragment key={j}>{part}</Fragment>
              ),
            )}
        </Fragment>
      ))}
    </>
  );
}

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { role: "bot", reply: answer(text) }]);
      setTyping(false);
    }, 450);
  };

  useEffect(() => {
    const on = (e: Event) => {
      setOpen(true);
      const p = (e as CustomEvent).detail?.prompt;
      if (p) ask(p);
    };
    window.addEventListener(ASSISTANT_EVENT, on);
    return () => window.removeEventListener(ASSISTANT_EVENT, on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const act = (a: AssistantAction) => {
    if (a.kind === "ask" && a.value) return ask(a.value);
    if (a.kind === "enquiry")
      return openEnquiry({ kind: (a.value as EnquiryKind) || "General enquiry" });
    if (a.kind === "whatsapp") return window.open(waHref(), "_blank", "noopener,noreferrer");
    if (a.kind === "call") return (window.location.href = telHref(a.value));
    if (a.kind === "link" && a.value) {
      setOpen(false);
      navigate({ to: a.value });
    }
  };

  function submit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  return (
    <>
      {/* launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Ask us anything"
        className={cn(
          "fixed bottom-24 right-4 z-[120] flex items-center gap-2.5 rounded-full bg-foreground py-2 pl-2 pr-5 text-sm font-semibold text-white shadow-[0_20px_40px_-12px_rgb(11_21_48/0.6)] ring-1 ring-white/10 transition hover:-translate-y-0.5 md:bottom-6 md:right-6",
          open && "pointer-events-none opacity-0",
        )}
      >
        <span className="bg-brand-gradient flex h-9 w-9 items-center justify-center rounded-full">
          <Sparkles className="h-4 w-4" />
        </span>
        Ask us anything
      </button>

      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={`${SITE.name} assistant`}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed inset-x-3 bottom-3 top-20 z-[160] flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-[0_40px_100px_-30px_rgb(11_21_48/0.6)] sm:inset-x-auto sm:right-6 sm:top-auto sm:h-[640px] sm:max-h-[calc(100vh-7rem)] sm:w-[400px]"
          >
            <header className="relative overflow-hidden bg-navy px-5 py-4 text-white">
              <div className="bg-grid-dark absolute inset-0 opacity-50" />
              <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-primary/60 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="bg-brand-gradient flex h-10 w-10 items-center justify-center rounded-2xl">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="font-display text-[15px] font-semibold">Ask {SITE.name}</p>
                  <p className="flex items-center gap-1.5 text-xs text-white/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Answers from the
                    official Ashok Leyland range
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            <div
              ref={scroller}
              className="flex-1 space-y-4 overflow-y-auto bg-background px-4 py-5"
            >
              <BotBubble>
                Hi! I can help you choose a truck, bus or pick-up, check prices and specs, compare
                models, or book a test drive or service. What are you looking for?
              </BotBubble>
              {msgs.length === 0 && (
                <div className="flex flex-wrap gap-2 pl-10">
                  {STARTERS.map((s) => (
                    <button
                      key={s}
                      onClick={() => ask(s)}
                      className="rounded-full border border-primary/20 bg-white px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {msgs.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="flex justify-end">
                    <p className="max-w-[80%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-white">
                      {m.text}
                    </p>
                  </div>
                ) : (
                  <div key={i} className="space-y-2.5">
                    <BotBubble>
                      <Rich text={m.reply!.text} />
                    </BotBubble>
                    {m.reply!.vehicles && m.reply!.vehicles.length > 0 && (
                      <div className="no-scrollbar ml-10 flex gap-2 overflow-x-auto pb-1">
                        {m.reply!.vehicles.map((v) => (
                          <Link
                            key={v.slug}
                            to={vehiclePath(v)}
                            onClick={() => setOpen(false)}
                            className="w-40 shrink-0 overflow-hidden rounded-2xl border border-border bg-white transition hover:border-primary/40"
                          >
                            <img
                              src={v.thumb || cardImage(v)}
                              alt=""
                              className="aspect-[16/10] w-full object-cover"
                              loading="lazy"
                            />
                            <span className="block px-3 py-2">
                              <span className="block truncate text-xs font-semibold">{v.name}</span>
                              <span className="block text-[11px] text-muted-foreground">
                                {v.priceFrom != null
                                  ? `From ${formatLakh(v.priceFrom)}*`
                                  : "Price on request"}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                    {m.reply!.actions && (
                      <div className="ml-10 flex flex-wrap gap-2">
                        {m.reply!.actions.map((a) => (
                          <button
                            key={a.label}
                            onClick={() => act(a)}
                            className="rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-primary hover:text-primary"
                          >
                            {a.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ),
              )}
              {typing && (
                <BotBubble>
                  <span className="flex gap-1 py-1">
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                        style={{ animationDelay: `${d * 120}ms` }}
                      />
                    ))}
                  </span>
                </BotBubble>
              )}
            </div>

            <form onSubmit={submit} className="border-t border-border bg-white p-3">
              <div className="flex items-center gap-2 rounded-2xl bg-muted px-3 py-1.5 ring-primary/30 focus-within:ring-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about price, payload, mileage…"
                  aria-label="Your question"
                  className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  disabled={!input.trim()}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white transition disabled:opacity-40"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-muted-foreground">
                Prices are ex-showroom as listed by Ashok Leyland. Confirm the on-road price with
                our team.
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

function BotBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-2">
      <span className="bg-brand-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white">
        <Sparkles className="h-3.5 w-3.5" />
      </span>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-sm leading-relaxed text-foreground shadow-soft ring-1 ring-border">
        {children}
      </div>
    </div>
  );
}
