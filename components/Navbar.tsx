"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/data/nav";
import Button from "@/components/Button";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  const dialogRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Where focus was before the dialog opened, so it can be restored on close.
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    // One passive listener drives both the condensed header and the reading
    // progress rule. Progress is written to a CSS custom property rather than
    // React state so scrolling never triggers a re-render.
    const root = document.documentElement;

    // Cached: reading scrollHeight/clientHeight forces a synchronous layout,
    // so doing it inside the scroll handler thrashes layout on every frame.
    // It is only remeasured when the document can actually have changed size.
    let scrollable = 0;
    const measure = () => {
      scrollable = root.scrollHeight - root.clientHeight;
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        setScrolled(y > 24);
        root.style.setProperty(
          "--scroll-progress",
          scrollable > 0 ? String(Math.min(1, y / scrollable)) : "0",
        );
      });
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      root.style.removeProperty("--scroll-progress");
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /**
   * Modal dialog behaviour for the mobile menu (WCAG 2.2 AA):
   *  - SC 2.1.2 No Keyboard Trap  -> Escape closes; Tab cycles inside only
   *  - SC 2.4.3 Focus Order       -> focus enters the dialog, returns to the
   *                                  toggle on close
   *  - SC 4.1.2 Name, Role, Value -> role="dialog" + aria-modal on the overlay
   */
  useEffect(() => {
    if (!open) return;

    restoreFocusRef.current = document.activeElement as HTMLElement | null;

    const dialog = dialogRef.current;
    // Captured for the cleanup closure; the ref itself may have changed by then.
    const toggle = toggleRef.current;
    const FOCUSABLE =
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

    // Move focus into the dialog so assistive tech follows the context change.
    const first = dialog?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? dialog)?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      // Trap: the toggle stays reachable so the menu can always be closed.
      const nodes = [
        ...(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
        ...(toggle ? [toggle] : []),
      ].filter((el) => el.offsetParent !== null || el === toggle);

      if (nodes.length === 0) return;

      const firstNode = nodes[0];
      const lastNode = nodes[nodes.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === firstNode) {
        event.preventDefault();
        lastNode.focus();
      } else if (!event.shiftKey && active === lastNode) {
        event.preventDefault();
        firstNode.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      // Restore focus to whatever opened the dialog.
      const target = restoreFocusRef.current ?? toggle;
      if (target?.isConnected) target.focus();
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "relative z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between rounded-2xl border px-4 transition-all duration-500",
              scrolled
                ? "border-line-strong bg-navy/85 py-2 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
                : "border-transparent bg-transparent py-2",
            )}
          >
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="360Invo home"
            >
              <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-line-strong">
                <Image
                  src="/logo.jpg"
                  alt="360Invo logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                  priority
                />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-ink">
                360<span className="text-emerald-bright">Invo</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "nav-link relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      active ? "text-ink" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.06]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <ThemeToggle />
              <Button href="/contact" size="md">
                Discuss Your Project
              </Button>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reading progress. Decorative and JS-driven: with no JS it stays at
          zero width, so nothing is lost. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        aria-hidden="true"
      >
        <div className="scroll-progress h-full bg-gradient-to-r from-emerald/0 via-emerald to-emerald-bright" />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-0 z-40 bg-abyss/98 backdrop-blur-xl focus:outline-none lg:hidden"
          >
            <div className="flex h-full flex-col px-6 pb-10 pt-28">
              <nav className="flex flex-1 flex-col justify-center gap-2" aria-label="Mobile">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="font-display flex items-center justify-between border-b border-line py-4 text-3xl font-semibold text-ink"
                    >
                      {link.label}
                      <ArrowUpRight className="h-6 w-6 text-ink-faint" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Button href="/contact" className="w-full py-4 text-base">
                  Discuss Your Project
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
