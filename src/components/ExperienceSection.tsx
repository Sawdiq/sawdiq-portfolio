"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { certifications, education, experience } from "@/data/portfolio";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
} as const;

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.5, ease: EASE_EDITORIAL }
          }
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
            03 / Background
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-4xl"
          >
            Experience, education &amp; credentials.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground-secondary">
            Enterprise systems engineering at Google scale, paired with formal
            UX design specialization and executive analytics leadership.
          </p>
        </motion.div>

        {/* Editorial 2-Column Sticky-Label Bands */}
        <div className="mt-14 divide-y divide-border border-t border-border">
          {/* Band 1: Experience */}
          <div className="grid grid-cols-1 gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <p className="font-mono text-xs tracking-[0.14em] text-muted">
                  01
                </p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.015em] text-foreground">
                  Experience
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-foreground-secondary">
                  Production infrastructure, internal UX workflows, and
                  technical mentorship.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="divide-y divide-border">
                {experience.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 14 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.48,
                            delay: Math.min(index * 0.06, 0.18),
                            ease: EASE_EDITORIAL,
                          }
                    }
                    className="py-8 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs tracking-wide text-foreground-secondary">
                          {item.period}
                        </span>
                        {(item.type || item.current) && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary">
                            {item.current && (
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-status-positive"
                                aria-hidden="true"
                              />
                            )}
                            <span>{item.type ?? "Current"}</span>
                          </span>
                        )}
                      </div>

                      {item.location && (
                        <span className="font-mono text-xs text-muted">
                          {item.location}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-foreground">
                      {item.role}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-accent-text">
                      {item.organization}
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-foreground-secondary sm:text-[15px]">
                      {item.summary}
                    </p>

                    {item.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-sm leading-relaxed text-foreground-secondary"
                          >
                            <span
                              className="mt-2.5 h-px w-3 shrink-0 bg-accent"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.tags && item.tags.length > 0 && (
                      <ul
                        className="mt-5 flex flex-wrap gap-1.5"
                        aria-label={`${item.role} focus areas`}
                      >
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground-secondary"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>

          {/* Band 2: Education */}
          <div className="grid grid-cols-1 gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <p className="font-mono text-xs tracking-[0.14em] text-muted">
                  02
                </p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.015em] text-foreground">
                  Education
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-foreground-secondary">
                  Executive analytics leadership and computer networking
                  foundations.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {education.map((item, index) => {
                  const hasSeparateField =
                    Boolean(item.field) &&
                    !item.degree
                      .toLowerCase()
                      .includes(item.field.toLowerCase());
                  const degreeLine = hasSeparateField
                    ? `${item.degree} in ${item.field}`
                    : item.degree;
                  const displayPeriod =
                    item.status === "Incoming"
                      ? item.period.replace(/^Incoming\s+/i, "") || item.period
                      : item.period;

                  return (
                    <motion.article
                      key={item.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 14 }
                      }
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
                      className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-hover hover:bg-surface-hover"
                    >
                      <div>
                        <div className="flex min-h-6 flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs text-foreground-secondary">
                            {displayPeriod}
                          </span>
                          {item.status === "Incoming" && (
                            <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-text">
                              {item.status}
                            </span>
                          )}
                          {item.status === "In Progress" && (
                            <span className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary">
                              {item.status}
                            </span>
                          )}
                        </div>

                        <h4 className="mt-4 text-base font-semibold tracking-[-0.01em] text-foreground">
                          {item.institution}
                        </h4>

                        <p className="mt-1.5 text-sm font-medium leading-snug text-foreground-secondary">
                          {degreeLine}
                        </p>

                        {item.details && (
                          <p className="mt-3 text-[13px] leading-relaxed text-foreground-secondary">
                            {item.details}
                          </p>
                        )}
                      </div>

                      {item.location && (
                        <p className="mt-5 border-t border-border pt-3 font-mono text-[11px] text-muted">
                          {item.location}
                        </p>
                      )}
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Band 3: Certifications */}
          <div className="grid grid-cols-1 gap-8 pt-12 sm:pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <p className="font-mono text-xs tracking-[0.14em] text-muted">
                  03
                </p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.015em] text-foreground">
                  Certifications
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-foreground-secondary">
                  Focused credentials across UX prototyping, web interfaces, and
                  applied AI.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <motion.ul
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.48, ease: EASE_EDITORIAL }
                }
                className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface"
              >
                {certifications.map((cert) => {
                  const rowContent = (
                    <>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {cert.title}
                        </p>
                        {cert.track && (
                          <p className="mt-0.5 text-xs text-foreground-secondary">
                            {cert.track}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="font-mono text-xs text-foreground-secondary">
                          {cert.issuer}
                        </span>
                        {cert.year && (
                          <span className="font-mono text-xs text-muted">
                            {cert.year}
                          </span>
                        )}
                        {cert.credentialUrl && (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </>
                  );

                  return (
                    <li key={cert.id}>
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-col gap-1.5 px-5 py-4 transition-colors duration-150 hover:bg-surface-hover sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                        >
                          {rowContent}
                        </a>
                      ) : (
                        <div className="flex flex-col gap-1.5 px-5 py-4 transition-colors duration-150 hover:bg-surface-hover sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          {rowContent}
                        </div>
                      )}
                    </li>
                  );
                })}
              </motion.ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
