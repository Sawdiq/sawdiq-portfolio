"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { impactStats, siteConfig } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pb-24 sm:pt-24 lg:pt-28"
    >
      <div className="max-w-4xl">
        {/* Identity Avatar & Calm Status Pill */}
        <FadeIn immediate delay={0} y={10}>
          <div className="flex flex-wrap items-center gap-3.5">
            {siteConfig.avatarImage && (
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-border bg-surface">
                <Image
                  src={siteConfig.avatarImage}
                  alt={siteConfig.name}
                  fill
                  sizes="44px"
                  quality={90}
                  preload
                  className="object-cover object-top"
                />
              </div>
            )}

            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span className="font-mono text-xs tracking-wide text-foreground-secondary">
                {siteConfig.statusPill}
              </span>
            </div>
          </div>
        </FadeIn>

        {/* Editorial Headline */}
        <FadeIn immediate delay={0.06} y={14}>
          <h1
            id="hero-heading"
            className="mt-7 text-4xl font-semibold tracking-[-0.03em] leading-[1.06] text-foreground sm:text-5xl md:text-6xl lg:text-[3.875rem]"
          >
            {siteConfig.headline}
          </h1>
        </FadeIn>

        {/* Subheadline */}
        <FadeIn immediate delay={0.12} y={14}>
          <p className="mt-6 max-w-2xl text-base leading-[1.7] text-foreground-secondary sm:text-lg sm:leading-[1.7]">
            {siteConfig.subheadline}
          </p>
        </FadeIn>

        {/* Primary & Secondary CTAs */}
        <FadeIn immediate delay={0.18} y={12}>
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              id="hero-explore-work-cta"
              href="#work"
              className="group inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <a
              id="hero-linkedin-cta"
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight
                className="h-4 w-4 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                aria-hidden="true"
              />
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Flush 3-Stat Impact Strip */}
      <div className="mt-16 border-t border-border pt-10 sm:mt-20 sm:pt-12">
        <StaggerContainer
          immediate
          delayChildren={0.22}
          staggerDelay={0.07}
          className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border"
        >
          {impactStats.map((stat) => {
            const content = (
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-mono text-3xl font-medium tracking-[-0.03em] text-foreground tabular-nums sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2.5 text-sm font-medium text-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">
                    {stat.detail}
                  </p>
                </div>

                {stat.caseStudySlug && (
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors duration-150 group-hover:text-accent-text">
                    <span>Read case study</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                )}
              </div>
            );

            return (
              <StaggerItem
                key={stat.id}
                y={12}
                className="md:px-8 md:first:pl-0 md:last:pr-0"
              >
                {stat.caseStudySlug ? (
                  <Link
                    href={`/work/${stat.caseStudySlug}`}
                    className="group -mx-3 block h-full rounded-xl p-3 transition-colors duration-150 hover:bg-surface"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="-mx-3 h-full rounded-xl p-3">{content}</div>
                )}
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
