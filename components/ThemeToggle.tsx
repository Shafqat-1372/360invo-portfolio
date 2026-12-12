"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "dark" | "light";

/** Kept in sync with the inline bootstrap script in app/layout.tsx. */
const STORAGE_KEY = "360invo-theme";

const THEME_COLOR: Record<Theme, string> = {
  dark: "#080b12",
  light: "#f5f7fa",
};

/**
 * The active theme lives on <html data-theme>, written before first paint by
 * the bootstrap script. That makes it external state, so it is read with
 * useSyncExternalStore rather than mirrored into React state — which would
 * both duplicate the source of truth and cause a cascading render on mount.
 */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

// The server cannot know the visitor's theme; dark is the brand default.
const getServerSnapshot = (): Theme => "dark";

export default function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback(() => {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLOR[next]);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode or blocked storage: the choice just won't persist.
    }
  }, [theme]);

  const label = `Switch to ${theme === "light" ? "dark" : "light"} theme`;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-emerald/50 hover:text-ink",
        className,
      )}
    >
      {/* Both icons are rendered and CSS picks one, so the correct glyph shows
          on first paint even before hydration. */}
      <Sun
        className="hidden h-4 w-4 [:root[data-theme='light']_&]:block"
        aria-hidden="true"
      />
      <Moon
        className="h-4 w-4 [:root[data-theme='light']_&]:hidden"
        aria-hidden="true"
      />
    </button>
  );
}
