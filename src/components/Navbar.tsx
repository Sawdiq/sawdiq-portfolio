"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Work", href: "/#work", matchPrefix: "/work" },
  { label: "About", href: "/#about", matchPrefix: null },
  { label: "Experience", href: "/#experience", matchPrefix: null },
  { label: "Contact", href: "/#contact", matchPrefix: null },
] as const;

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const hasTrailingDot = siteConfig.wordmark.endsWith(".");
  const wordmarkStem = hasTrailingDot
    ? siteConfig.wordmark.slice(0, -1)
    : siteConfig.wordmark;

  const isDark = theme === "dark";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-glass backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          {/* Left: Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            aria-label={`${siteConfig.name} — Home`}
            className="inline-flex items-baseline text-[1.125rem] font-semibold tracking-[-0.03em] text-foreground transition-opacity duration-150 hover:opacity-85"
          >
            <span>{wordmarkStem}</span>
            {hasTrailingDot && (
              <span className="text-accent" aria-hidden="true">
                .
              </span>
            )}
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.matchPrefix !== null &&
                pathname.startsWith(item.matchPrefix);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-surface-hover text-foreground"
                      : "text-foreground-secondary hover:bg-surface-hover hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Theme Toggle, CTA, Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <button
              id="theme-toggle-button"
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? isDark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                  : "Toggle color theme"
              }
              title={
                mounted
                  ? isDark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                  : "Toggle color theme"
              }
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground-secondary transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover hover:text-foreground"
            >
              {mounted ? (
                isDark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )
              ) : (
                <span className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/#contact"
              className="group hidden h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover sm:inline-flex"
            >
              <span>Get in Touch</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </Link>

            <button
              ref={menuButtonRef}
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground-secondary transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover hover:text-foreground md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            {/* Backdrop */}
            <motion.div
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="fixed inset-0 top-16 bg-black/50 backdrop-blur-xs"
            />

            {/* Drawer Panel */}
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.22,
                ease: EASE_EDITORIAL,
              }}
              className="fixed inset-x-0 top-16 border-b border-border bg-background px-6 pb-7 pt-5 shadow-card"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.matchPrefix !== null &&
                    pathname.startsWith(item.matchPrefix);

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium transition-colors duration-150 ${
                          isActive
                            ? "bg-surface text-foreground"
                            : "text-foreground-secondary hover:bg-surface hover:text-foreground"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-muted"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 border-t border-border pt-5">
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center font-mono text-xs text-muted">
                  {siteConfig.statusPill}
                </p>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
