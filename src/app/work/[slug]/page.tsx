import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Lock,
} from "lucide-react";
import { CaseStudyVisual } from "@/components/CaseStudyVisual";
import { FooterContact } from "@/components/FooterContact";
import { Navbar } from "@/components/Navbar";
import {
  getAdjacentCaseStudies,
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
  siteConfig,
} from "@/data/portfolio";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Case Study Not Found",
      description: "The requested portfolio case study could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const pageUrl = `${siteConfig.url}/work/${study.slug}`;
  const fullTitle = `${study.title} — ${study.subtitle}`;

  return {
    title: fullTitle,
    description: study.summary,
    keywords: [
      ...study.tags,
      ...study.tools,
      study.category,
      siteConfig.name,
      "Case Study",
    ],
    alternates: {
      canonical: `/work/${study.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: pageUrl,
      siteName: siteConfig.name,
      title: `${fullTitle} · ${siteConfig.name}`,
      description: study.summary,
      ...(study.coverImage
        ? {
            images: [
              {
                url: study.coverImage,
                alt: study.coverAlt || study.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${fullTitle} · ${siteConfig.name}`,
      description: study.summary,
      ...(study.coverImage ? { images: [study.coverImage] } : {}),
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const { prev, next } = getAdjacentCaseStudies(study.slug);
  const hasAdjacentNavigation =
    prev.slug !== study.slug || next.slug !== study.slug;
  const hasActionLinks = Boolean(
    study.liveUrl || study.repoUrl || study.figmaUrl
  );

  const metricsGridClass =
    study.metrics.length === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : study.metrics.length === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-3";

  return (
    <>
      <a
        href="#case-study-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to case study content
      </a>

      <Navbar />

      <main
        id="case-study-content"
        className="pb-20 pt-10 sm:pb-28 sm:pt-14"
      >
        <article className="mx-auto max-w-6xl px-6">
          {/* Back Link */}
          <div>
            <Link
              id="back-to-selected-work"
              href="/#work"
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground-secondary transition-colors duration-150 hover:text-foreground"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <span>Back to Selected Work</span>
            </Link>
          </div>

          {/* Editorial Header */}
          <header className="mt-8 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
                {study.number} / {study.category}
              </p>

              {study.confidential && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-foreground-secondary">
                  <Lock className="h-3 w-3 text-muted" aria-hidden="true" />
                  <span>Internal / NDA</span>
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.25rem]">
              {study.title}
            </h1>

            <p className="mt-3 text-lg font-medium tracking-[-0.01em] text-foreground-secondary sm:text-xl">
              {study.subtitle}
            </p>

            <p className="mt-4 max-w-3xl text-base leading-[1.75] text-foreground-secondary">
              {study.summary}
            </p>

            {/* Optional Action Links */}
            {hasActionLinks && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {study.liveUrl && (
                  <a
                    id="case-study-live-link"
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90"
                  >
                    <span>View Live Product</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}

                {study.repoUrl && (
                  <a
                    id="case-study-repo-link"
                    href={study.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover"
                  >
                    <span>Source Repository</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </a>
                )}

                {study.figmaUrl && (
                  <a
                    id="case-study-figma-link"
                    href={study.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover"
                  >
                    <span>Figma Prototype</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            )}
          </header>

          {/* 4-Column Hairline Metadata Strip */}
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-border py-6 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Role
              </dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-foreground">
                {study.role}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Timeline
              </dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-foreground">
                {study.timeline}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Year
              </dt>
              <dd className="mt-1.5 font-mono text-sm font-medium tabular-nums text-foreground">
                {study.year}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Tools
              </dt>
              <dd className="mt-1.5 text-sm leading-snug text-foreground-secondary">
                {study.tools.join(" · ")}
              </dd>
            </div>
          </dl>

          {/* Full-Width Hero Visual */}
          <figure className="mt-10 sm:mt-12">
            <CaseStudyVisual study={study} variant="hero" />
            {study.confidential && !study.coverImage && (
              <figcaption className="mt-3 font-mono text-xs text-muted">
                Architectural interface representation — internal product
                screens generalized for confidentiality.
              </figcaption>
            )}
          </figure>

          {/* Key Metrics Strip */}
          {study.metrics.length > 0 && (
            <section
              aria-label="Key project metrics"
              className={`mt-10 grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface sm:mt-12 sm:divide-x sm:divide-y-0 ${metricsGridClass}`}
            >
              {study.metrics.map((metric) => (
                <div key={metric.label} className="p-6">
                  <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-foreground sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-foreground">
                    {metric.label}
                  </p>
                  {metric.context && (
                    <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
                      {metric.context}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Editorial Reading Column */}
          <div className="mx-auto mt-16 max-w-3xl space-y-16 sm:mt-20 sm:space-y-20">
            {/* Overview */}
            <section aria-labelledby="overview-heading">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
                01 / Context
              </p>
              <h2
                id="overview-heading"
                className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]"
              >
                Overview
              </h2>
              <p className="mt-4 text-base leading-[1.8] text-foreground-secondary sm:text-[1.0625rem]">
                {study.overview}
              </p>

              {study.tags.length > 0 && (
                <ul
                  aria-label="Project focus areas"
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {study.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground-secondary"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* The Challenge */}
            <section
              aria-labelledby="challenge-heading"
              className="border-t border-border pt-12 sm:pt-14"
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
                02 / Problem Space
              </p>
              <h2
                id="challenge-heading"
                className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]"
              >
                The Challenge
              </h2>
              <p className="mt-4 text-base leading-[1.8] text-foreground-secondary sm:text-[1.0625rem]">
                {study.problem}
              </p>
            </section>

            {/* Architecture & Process */}
            {study.process.length > 0 && (
              <section
                aria-labelledby="process-heading"
                className="border-t border-border pt-12 sm:pt-14"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
                  03 / Execution
                </p>
                <h2
                  id="process-heading"
                  className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]"
                >
                  Architecture &amp; Process
                </h2>

                <ol className="mt-8 space-y-6">
                  {study.process.map((step) => (
                    <li
                      key={step.step}
                      className="rounded-xl border border-border bg-surface p-6 sm:p-7"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-medium text-accent-text">
                          {step.step}
                        </span>
                        <h3 className="text-lg font-semibold tracking-[-0.015em] text-foreground">
                          {step.title}
                        </h3>
                      </div>

                      <p className="mt-3 text-sm leading-[1.75] text-foreground-secondary sm:text-base">
                        {step.description}
                      </p>

                      {step.deliverables && step.deliverables.length > 0 && (
                        <div className="mt-5 border-t border-border pt-4">
                          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                            Deliverables
                          </p>
                          <ul className="mt-2.5 flex flex-wrap gap-2">
                            {step.deliverables.map((deliverable) => (
                              <li
                                key={deliverable}
                                className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground-secondary"
                              >
                                {deliverable}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {step.image && (
                        <figure className="mt-6">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background">
                            <Image
                              src={step.image.src}
                              alt={step.image.alt}
                              fill
                              quality={90}
                              sizes="(max-width: 768px) 100vw, 720px"
                              className="object-cover"
                            />
                          </div>
                          {step.image.caption && (
                            <figcaption className="mt-2.5 font-mono text-xs text-muted">
                              {step.image.caption}
                            </figcaption>
                          )}
                        </figure>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Key UX & Engineering Decisions */}
            {study.highlights.length > 0 && (
              <section
                aria-labelledby="decisions-heading"
                className="border-t border-border pt-12 sm:pt-14"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
                  04 / Craft &amp; Systems
                </p>
                <h2
                  id="decisions-heading"
                  className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]"
                >
                  Key UX &amp; Engineering Decisions
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {study.highlights.map((highlight) => (
                    <div
                      key={highlight.title}
                      className="flex flex-col rounded-xl border border-border bg-surface p-5 sm:p-6"
                    >
                      {highlight.category && (
                        <span className="self-start rounded border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent-text">
                          {highlight.category}
                        </span>
                      )}
                      <h3 className="mt-3 text-base font-semibold tracking-[-0.015em] text-foreground">
                        {highlight.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                        {highlight.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Outcomes & Impact */}
            {study.outcomes.length > 0 && (
              <section
                aria-labelledby="outcomes-heading"
                className="border-t border-border pt-12 sm:pt-14"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
                  05 / Results
                </p>
                <h2
                  id="outcomes-heading"
                  className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]"
                >
                  Outcomes &amp; Impact
                </h2>

                <ul className="mt-6 divide-y divide-border border-y border-border">
                  {study.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-3.5 py-4 text-sm leading-relaxed text-foreground sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-status-positive"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Optional Gallery Section */}
          {study.galleryImages && study.galleryImages.length > 0 && (
            <section
              aria-labelledby="gallery-heading"
              className="mt-20 border-t border-border pt-12 sm:mt-24 sm:pt-14"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
                    Artifacts
                  </p>
                  <h2
                    id="gallery-heading"
                    className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-foreground"
                  >
                    Selected Screens &amp; Flows
                  </h2>
                </div>
                <p className="font-mono text-xs tabular-nums text-muted">
                  {String(study.galleryImages.length).padStart(2, "0")} Screens
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                {study.galleryImages.map((media) => {
                  const isSplit = media.layout === "split";
                  const isWideStudioCanvas = study.slug === "fan-club";
                  const spanClass = isSplit ? "md:col-span-1" : "md:col-span-2";
                  const aspectClass = isWideStudioCanvas
                    ? "aspect-[16/10]"
                    : isSplit
                      ? "aspect-[5/4]"
                      : "aspect-[4/3]";

                  return (
                    <figure
                      key={media.src}
                      className={`flex flex-col ${spanClass}`}
                    >
                      <div
                        className={`relative w-full overflow-hidden rounded-xl border border-border bg-surface shadow-card ${aspectClass}`}
                      >
                        <Image
                          src={media.src}
                          alt={media.alt}
                          fill
                          quality={90}
                          sizes={
                            isSplit
                              ? "(max-width: 768px) 100vw, 560px"
                              : "(max-width: 1024px) 100vw, 1152px"
                          }
                          className="object-cover object-center"
                        />
                      </div>
                      {media.caption && (
                        <figcaption className="mt-3 text-xs leading-relaxed text-muted">
                          {media.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            </section>
          )}

          {/* Previous / Next Case Study Navigation */}
          {hasAdjacentNavigation && (
            <nav
              aria-label="Adjacent case studies"
              className="mt-20 border-t border-border pt-10 sm:mt-24"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Link
                  id="prev-case-study-link"
                  href={`/work/${prev.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-border-hover hover:bg-surface-hover/40 sm:p-6"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors group-hover:text-accent-text">
                    <ArrowLeft
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                    <span>Previous · {prev.number}</span>
                  </span>
                  <div className="mt-3">
                    <p className="text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent-text sm:text-lg">
                      {prev.title}
                    </p>
                    <p className="mt-1 text-xs text-foreground-secondary sm:text-sm">
                      {prev.subtitle}
                    </p>
                  </div>
                </Link>

                <Link
                  id="next-case-study-link"
                  href={`/work/${next.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-5 text-left transition-colors duration-200 hover:border-border-hover hover:bg-surface-hover/40 sm:p-6 sm:text-right"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors group-hover:text-accent-text sm:justify-end">
                    <span>Next · {next.number}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="mt-3">
                    <p className="text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent-text sm:text-lg">
                      {next.title}
                    </p>
                    <p className="mt-1 text-xs text-foreground-secondary sm:text-sm">
                      {next.subtitle}
                    </p>
                  </div>
                </Link>
              </div>
            </nav>
          )}
        </article>
      </main>

      <FooterContact />
    </>
  );
}
