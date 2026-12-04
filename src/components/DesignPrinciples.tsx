"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, Layers, Sparkles, type LucideIcon } from "lucide-react";
import {
  designPrinciples,
  siteConfig,
  type DesignPrinciple,
} from "@/data/portfolio";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
} as const;

const PRINCIPLE_ICONS: Record<
  NonNullable<DesignPrinciple["icon"]>,
  LucideIcon
> = {
  layers: Layers,
  activity: Activity,
  sparkles: Sparkles,
};

const FALLBACK_ICONS: LucideIcon[] = [Layers, Activity, Sparkles];

const DEFAULT_ABOUT_BIO = [
  "I work at the intersection of enterprise infrastructure and human-centered product design — turning complex operational constraints, telemetry, and multi-role workflows into calm, self-evident interfaces.",
  "Operating inside Google's global corporate systems taught me that great UX isn't polish applied at the finish line; it's structural clarity engineered from the first wireframe.",
];

export function DesignPrinciples() {
  const prefersReducedMotion = useReducedMotion();

  const bioParagraphs =
    siteConfig.aboutBio && siteConfig.aboutBio.length > 0
      ? siteConfig.aboutBio.filter((paragraph) => paragraph.trim().length > 0)
      : DEFAULT_ABOUT_BIO;

  const hasPortrait = Boolean(siteConfig.aboutPortrait);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Editorial About & Portrait Intro */}
        {hasPortrait && siteConfig.aboutPortrait ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, ease: EASE_EDITORIAL }
            }
            className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                02 / About &amp; Philosophy
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-4xl"
              >
                Systems rigor meets human-centered craft.
              </h2>

              {bioParagraphs.length > 0 && (
                <div className="mt-6 space-y-4">
                  {bioParagraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 0
                          ? "text-base leading-relaxed text-foreground sm:text-[1.0625rem]"
                          : "text-sm leading-relaxed text-foreground-secondary sm:text-base"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 lg:pt-2">
              <figure className="mx-auto w-full max-w-[360px] lg:ml-auto lg:mr-0 lg:max-w-[380px]">
                <div className="overflow-hidden rounded-2xl border border-border bg-surface p-1.5 shadow-card">
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface-hover">
                    <Image
                      src={siteConfig.aboutPortrait}
                      alt={`${siteConfig.name} — ${siteConfig.role ?? "Corporate Operations Engineer & UX/Product Designer"}`}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 360px, 380px"
                      quality={90}
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 px-2.5 pb-1.5 pt-2.5 font-mono text-xs text-muted">
                    <span>{siteConfig.name}</span>
                    <span>{siteConfig.location} · Systems &amp; UX</span>
                  </figcaption>
                </div>
              </figure>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, ease: EASE_EDITORIAL }
            }
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                02 / Philosophy
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-4xl"
              >
                Systems rigor meets human-centered craft.
              </h2>
            </div>

            {bioParagraphs.length > 0 && (
              <div className="space-y-4 lg:col-span-7 lg:pt-7">
                {bioParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? "text-base leading-relaxed text-foreground sm:text-[1.0625rem]"
                        : "text-sm leading-relaxed text-foreground-secondary sm:text-base"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* 3-Column Hairline-Divided Principles Strip */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {designPrinciples.map((principle, index) => {
              const Icon = principle.icon
                ? (PRINCIPLE_ICONS[principle.icon] ??
                  FALLBACK_ICONS[index % FALLBACK_ICONS.length])
                : FALLBACK_ICONS[index % FALLBACK_ICONS.length];

              return (
                <motion.article
                  key={principle.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.48,
                          delay: index * 0.08,
                          ease: EASE_EDITORIAL,
                        }
                  }
                  className="group flex flex-col justify-between p-7 transition-colors duration-200 hover:bg-surface-hover sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-accent-text">
                      {principle.number}
                    </span>
                    <Icon
                      className="h-4 w-4 text-muted transition-colors duration-200 group-hover:text-foreground"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-8">
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-foreground">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground-secondary">
                      {principle.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
