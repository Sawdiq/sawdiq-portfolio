"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
} as const;

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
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
            04 / Toolkit
          </p>
          <h2
            id="skills-heading"
            className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-4xl"
          >
            Skills &amp; technical fluency.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground-secondary">
            End-to-end range from Figma systems and usability testing to
            production frontend prototyping and enterprise automation.
          </p>
        </motion.div>

        {/* 3-Column Editorial Layout with Hairline Headers */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-10">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.id}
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
              className="flex flex-col"
            >
              <div className="border-b border-border pb-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.14em] text-accent-text">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {group.skills.length} skills
                  </span>
                </div>
                <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.015em] text-foreground">
                  {group.title}
                </h3>
                {group.description && (
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">
                    {group.description}
                  </p>
                )}
              </div>

              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label={group.title}
              >
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground-secondary transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
