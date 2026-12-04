"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CaseStudyVisual } from "@/components/CaseStudyVisual";
import {
  getArchiveCaseStudies,
  getFeaturedCaseStudies,
  vibeExperiments,
} from "@/data/portfolio";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function FeaturedWork() {
  const prefersReducedMotion = useReducedMotion();

  const featuredStudies = getFeaturedCaseStudies();
  const archiveStudies = getArchiveCaseStudies();

  const featuredCount = String(featuredStudies.length).padStart(2, "0");
  const archiveCount = String(archiveStudies.length).padStart(2, "0");

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-20 border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Editorial Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.48, ease: EASE_EDITORIAL }
          }
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
              01 / Selected Work
            </p>
            <h2
              id="work-heading"
              className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl md:text-[2rem]"
            >
              Product systems &amp; case studies
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground-secondary sm:text-base">
              Selected UX architecture, enterprise workflow design, and
              engineered prototypes shaped by real operational scale.
            </p>
          </div>

          <p className="font-mono text-xs tabular-nums text-muted md:pb-1">
            {featuredCount} Featured Case Studies
          </p>
        </motion.div>

        {/* Primary 2-Column Flagship Case Study Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {featuredStudies.map((study, index) => {
            const headlineMetric = study.metrics[0];

            return (
              <motion.article
                key={study.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.48,
                        delay: Math.min(index * 0.06, 0.18),
                        ease: EASE_EDITORIAL,
                      }
                }
                className="flex"
              >
                <Link
                  id={`case-study-card-${study.slug}`}
                  href={`/work/${study.slug}`}
                  className="group flex h-full w-full flex-col rounded-xl border border-border bg-surface p-4 transition-colors duration-200 hover:border-border-hover hover:bg-surface-hover/40 sm:p-5"
                >
                  {/* Bespoke Editorial Preview / Cover */}
                  <CaseStudyVisual study={study} variant="card" />

                  {/* Card Metadata & Copy */}
                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-3 font-mono text-xs">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="font-medium text-accent-text">
                          {study.number}
                        </span>
                        <span className="text-muted" aria-hidden="true">
                          /
                        </span>
                        <span className="truncate text-foreground-secondary">
                          {study.category}
                        </span>
                      </div>
                      <span className="shrink-0 tabular-nums text-muted">
                        {study.year}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.02em] text-foreground transition-colors duration-150 group-hover:text-accent-text sm:text-xl">
                      {study.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground-secondary">
                      {study.summary}
                    </p>

                    {/* Monospace Tags (max 3) */}
                    {study.tags.length > 0 && (
                      <ul
                        aria-label={`${study.title} disciplines`}
                        className="mt-4 flex flex-wrap gap-1.5"
                      >
                        {study.tags.slice(0, 3).map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Headline Metric + Hover Cue */}
                    <div className="mt-auto pt-5">
                      <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
                        {headlineMetric ? (
                          <div className="flex min-w-0 items-baseline gap-2">
                            <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-foreground">
                              {headlineMetric.value}
                            </span>
                            <span className="truncate text-xs text-muted">
                              {headlineMetric.label}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-muted">
                            {study.timeline}
                          </span>
                        )}

                        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-foreground transition-colors duration-150 group-hover:text-accent-text">
                          <span>Read Case Study</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        {/* Design Studies & Vibe-Coded Explorations (3-Column Archive Grid) */}
        {archiveStudies.length > 0 && (
          <div
            aria-labelledby="explorations-heading"
            className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-14"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: EASE_EDITORIAL }
              }
              className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
            >
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
                  Archive &amp; Craft
                </p>
                <h3
                  id="explorations-heading"
                  className="mt-2 text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl"
                >
                  Design Studies &amp; Vibe-Coded Explorations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                  Self-initiated product concepts, AI-assisted mobile workflows,
                  and high-fidelity Figma craft studies.
                </p>
              </div>

              <p className="font-mono text-xs tabular-nums text-muted sm:pb-0.5">
                {archiveCount} Case Studies
              </p>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {archiveStudies.map((study, index) => (
                <motion.article
                  key={study.slug}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.45,
                          delay: Math.min(index * 0.06, 0.16),
                          ease: EASE_EDITORIAL,
                        }
                  }
                  className="flex"
                >
                  <Link
                    id={`archive-case-study-card-${study.slug}`}
                    href={`/work/${study.slug}`}
                    className="group flex h-full w-full flex-col rounded-xl border border-border bg-surface p-4 transition-colors duration-200 hover:border-border-hover hover:bg-surface-hover/40"
                  >
                    <CaseStudyVisual study={study} variant="card" />

                    <div className="mt-4 flex flex-1 flex-col">
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className="font-medium text-accent-text">
                            {study.number}
                          </span>
                          <span className="text-muted" aria-hidden="true">
                            /
                          </span>
                          <span className="truncate text-foreground-secondary">
                            {study.category}
                          </span>
                        </div>
                        <span className="shrink-0 tabular-nums text-muted">
                          {study.year}
                        </span>
                      </div>

                      <h4 className="mt-2 text-base font-semibold tracking-[-0.015em] text-foreground transition-colors duration-150 group-hover:text-accent-text sm:text-lg">
                        {study.title}
                      </h4>

                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-foreground-secondary">
                        {study.summary}
                      </p>

                      <div className="mt-auto pt-4">
                        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                          {study.tags[0] ? (
                            <span className="truncate rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground-secondary">
                              {study.tags[0]}
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] text-muted">
                              {study.year}
                            </span>
                          )}

                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-foreground transition-colors duration-150 group-hover:text-accent-text">
                            <span>View Study</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transform-none"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Understated Vibe-Coded Experiments Micro-Row */}
        {vibeExperiments.length > 0 && (
          <motion.div
            aria-labelledby="experiments-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: EASE_EDITORIAL }
            }
            className="mt-12 border-t border-border pt-10"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3
                id="experiments-heading"
                className="text-base font-semibold tracking-[-0.015em] text-foreground"
              >
                Vibe-Coded Experiments
              </h3>
              <p className="font-mono text-xs text-muted">
                Rapid AI-assisted web &amp; utility prototypes
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {vibeExperiments.map((experiment) => (
                <div
                  key={experiment.id}
                  id={`vibe-experiment-${experiment.id}`}
                  className="flex items-center gap-3.5 rounded-xl border border-border bg-surface p-3.5 transition-colors duration-200 hover:border-border-hover"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border bg-background">
                    <Image
                      src={experiment.image}
                      alt={experiment.alt}
                      fill
                      quality={90}
                      sizes="56px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="truncate text-sm font-semibold tracking-[-0.01em] text-foreground">
                        {experiment.title}
                      </h4>
                      <span className="shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-foreground-secondary">
                        {experiment.category}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-foreground-secondary">
                      {experiment.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
