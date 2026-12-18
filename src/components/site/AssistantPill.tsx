import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/** The launcher pill. Also shown by AssistantLoader while the assistant code is loading. */
export function AssistantPill({
  onClick,
  hidden = false,
}: {
  onClick: () => void;
  hidden?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Ask us anything"
      className={cn(
        // phones: a round icon button so it covers less of the page; the label shows from sm up
        "fixed bottom-20 right-3 z-[120] flex items-center gap-2.5 rounded-full bg-foreground p-1.5 text-sm font-semibold text-white shadow-[0_20px_40px_-12px_rgb(11_21_48/0.6)] ring-1 ring-white/10 transition hover:-translate-y-0.5 sm:bottom-24 sm:right-4 sm:py-2 sm:pl-2 sm:pr-5 md:bottom-6 md:right-6",
        hidden && "pointer-events-none opacity-0",
      )}
    >
      <span className="bg-brand-gradient flex h-10 w-10 items-center justify-center rounded-full sm:h-9 sm:w-9">
        <Sparkles className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">Ask us anything</span>
    </button>
  );
}
