"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll-reveal wrapper.
 *
 * Deliberately does NOT emit an inline `opacity: 0` during SSR. The hidden
 * state lives in CSS and is scoped to `html.js`, so server-rendered content is
 * visible by default and a blocked or failed JS bundle can never leave the
 * page blank. See the `.reveal` rules in app/globals.css.
 *
 * Visibility is toggled directly on the DOM node rather than through React
 * state: the class is presentational only, and with ~48 instances on a page
 * this avoids an equal number of re-renders during scroll.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
  once = true,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Older browsers without IntersectionObserver: reveal immediately.
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("is-visible");
          }
        }
      },
      { rootMargin: "0px 0px -80px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      id={id}
      ref={ref}
      className={cn("reveal", className)}
      style={
        {
          "--reveal-y": `${y}px`,
          "--reveal-delay": `${delay}s`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
