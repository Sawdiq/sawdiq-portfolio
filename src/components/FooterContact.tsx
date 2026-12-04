"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/portfolio";

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea fallback
    }
  }

  if (typeof document === "undefined") return false;

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function FooterContact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const success = await copyTextToClipboard(siteConfig.email);
    if (!success) return;

    setCopied(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2500);
  }, []);

  const hasTrailingDot = siteConfig.wordmark.endsWith(".");
  const wordmarkStem = hasTrailingDot
    ? siteConfig.wordmark.slice(0, -1)
    : siteConfig.wordmark;

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-border bg-background"
    >
      {/* Closing Contact Banner */}
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <FadeIn y={14}>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Callout */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.03em] leading-[1.12] text-foreground sm:text-4xl"
              >
                Let&apos;s build clear, resilient products together.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-foreground-secondary">
                Based in {siteConfig.location}. Always glad to connect on
                product design, enterprise UX architecture, design systems, or
                thoughtful engineering collaborations.
              </p>
            </div>

            {/* Direct Contact Panel */}
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-7 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Direct Email
              </p>
              <p className="mt-2 break-all font-mono text-sm text-foreground sm:text-[0.95rem]">
                {siteConfig.email}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  id="copy-email-button"
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    copied
                      ? "Email address copied"
                      : `Copy ${siteConfig.email} to clipboard`
                  }
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-emerald-400 dark:text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  id="mailto-email-link"
                  href={`mailto:${siteConfig.email}`}
                  className="group inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover"
                >
                  <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
                  <span>Send Email</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <span className="sr-only" role="status" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>

              <div className="my-6 border-t border-border" />

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  Elsewhere
                </span>
                <div className="flex items-center gap-5">
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm font-medium text-foreground-secondary transition-colors duration-150 hover:text-foreground"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm font-medium text-foreground-secondary transition-colors duration-150 hover:text-foreground"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Minimalist Bottom Bar */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link
              href="/"
              className="text-sm font-semibold tracking-[-0.03em] text-foreground transition-opacity duration-150 hover:opacity-85"
            >
              <span>{wordmarkStem}</span>
              {hasTrailingDot && (
                <span className="text-accent" aria-hidden="true">
                  .
                </span>
              )}
            </Link>
            <span aria-hidden="true" className="text-border-hover">
              /
            </span>
            <span>&copy; 2026 {siteConfig.name}</span>
          </div>

          <div className="flex items-center gap-4 font-mono">
            <span>{siteConfig.location}</span>
            <span aria-hidden="true" className="text-border-hover">
              &middot;
            </span>
            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: prefersReducedMotion ? "auto" : "smooth",
                })
              }
              className="group inline-flex cursor-pointer items-center gap-1 text-muted transition-colors duration-150 hover:text-foreground"
            >
              <span>Top</span>
              <ArrowUp
                className="h-3 w-3 transition-transform duration-150 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
