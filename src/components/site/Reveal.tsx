import { useEffect, useRef, type ReactNode, type ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * Fades content up as it scrolls into view. Safe by design: the hidden state only applies once the root has added
 * `js-reveal` to <html>, the server render is always visible, and RevealSafety (in __root) force-shows anything still
 * hidden after a moment. So content can never get stuck invisible.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={cn(className)}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}

/** Mounted once in the root: turns the reveal effect on, and is the safety net that shows everything after 2.5 s. */
export function RevealSafety() {
  useEffect(() => {
    document.documentElement.classList.add("js-reveal");
    const showAll = () =>
      document
        .querySelectorAll("[data-reveal]:not(.is-in)")
        .forEach((n) => n.classList.add("is-in"));
    let t = window.setTimeout(showAll, 2500);
    // anything added later (route changes) gets the same guarantee
    const mo = new MutationObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(showAll, 2500);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(t);
      mo.disconnect();
    };
  }, []);
  return null;
}
