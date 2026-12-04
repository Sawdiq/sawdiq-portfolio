import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FooterContact } from "@/components/FooterContact";
import { Navbar } from "@/components/Navbar";

export default function CaseStudyNotFound() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to main content
      </a>

      <Navbar />

      <main
        id="main-content"
        className="mx-auto flex min-h-[60vh] max-w-6xl items-center px-6 py-24"
      >
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
            404 / Not Found
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            Case study not found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-foreground-secondary">
            The project you&apos;re looking for may have moved or isn&apos;t
            published under this URL. Browse the selected case studies below to
            continue exploring.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              id="not-found-back-work"
              href="/#work"
              className="group inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <span>Back to Selected Work</span>
            </Link>

            <Link
              id="not-found-home"
              href="/"
              className="inline-flex h-10 items-center rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover"
            >
              Return Home
            </Link>
          </div>
        </div>
      </main>

      <FooterContact />
    </>
  );
}
