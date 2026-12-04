import Image from "next/image";
import {
  ArrowRight,
  Check,
  Download,
  Info,
  Pin,
  Sparkles,
} from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";

export interface CaseStudyVisualProps {
  study: CaseStudy;
  variant?: "card" | "hero";
}

function HaycePreview({ isHero }: { isHero: boolean }) {
  const roles = ["Poster", "Provider", "Admin", "Volunteer"] as const;
  const contracts = [
    { endpoint: "jobs.create", scope: "Poster", state: "Parity OK" },
    { endpoint: "bids.submit", scope: "Provider", state: "Parity OK" },
    { endpoint: "roles.guard", scope: "4 Portals", state: "Verified" },
  ];
  const scores = [
    { label: "Perf", value: 96 },
    { label: "A11y", value: 98 },
    { label: "SEO", value: 100 },
  ];

  return (
    <div
      className={`flex h-full w-full flex-col justify-between bg-background ${
        isHero ? "p-3.5 sm:p-7 lg:p-9" : "p-2.5 sm:p-4"
      }`}
    >
      <div
        className={`flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
          isHero ? "" : "group-hover:-translate-y-0.5"
        }`}
      >
        {/* Top bar */}
        <div
          className={`flex items-center justify-between gap-2 border-b border-border ${
            isHero ? "px-3.5 py-2 sm:px-5 sm:py-2.5" : "px-2.5 py-1.5 sm:px-3.5"
          }`}
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
            <span
              className={`truncate font-mono text-foreground-secondary ${
                isHero ? "text-[11px] sm:text-xs" : "text-[10px]"
              }`}
            >
              hayce.app / role-portal
            </span>
          </div>
          <span
            className={`shrink-0 rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 font-mono font-medium tracking-wide text-accent-text ${
              isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
            }`}
          >
            INVITE ALPHA
          </span>
        </div>

        {/* 4 Role Tabs */}
        <div
          className={`grid grid-cols-4 gap-1 border-b border-border bg-background/50 ${
            isHero ? "px-3.5 py-1.5 sm:px-5 sm:py-2" : "px-2.5 py-1 sm:px-3.5 sm:py-1.5"
          }`}
        >
          {roles.map((role, index) => (
            <div
              key={role}
              className={`truncate rounded px-1.5 py-0.5 text-center font-mono ${
                isHero ? "text-[10px] sm:py-1 sm:text-xs" : "text-[9px] sm:py-1 sm:text-[10px]"
              } ${
                index === 0
                  ? "border border-border-hover bg-surface font-medium text-foreground"
                  : "text-foreground-secondary"
              }`}
            >
              {role}
            </div>
          ))}
        </div>

        {/* Alpha Honesty microcopy strip */}
        <div
          className={`flex items-center gap-1.5 border-b border-border bg-accent-soft/60 ${
            isHero ? "px-3.5 py-1.5 sm:px-5 sm:py-2" : "px-2.5 py-1 sm:px-3.5 sm:py-1.5"
          }`}
        >
          <Info
            className={`shrink-0 text-accent ${
              isHero ? "h-3.5 w-3.5" : "h-3 w-3"
            }`}
          />
          <p
            className={`truncate text-foreground-secondary ${
              isHero ? "text-[11px] sm:text-xs" : "text-[9px] sm:text-[10px]"
            }`}
          >
            <span className="font-medium text-foreground">Alpha Honesty:</span>{" "}
            Escrow payouts simulated while invite-only v1 verifies contracts.
          </p>
        </div>

        {/* Lower Architecture Split */}
        <div className="grid min-h-0 flex-1 grid-cols-12 divide-x divide-border">
          {/* Contract Parity */}
          <div
            className={`col-span-7 flex min-h-0 flex-col justify-between ${
              isHero ? "p-3 sm:p-5" : "p-2.5 sm:p-3"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`truncate font-mono uppercase tracking-wider text-muted ${
                  isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
                }`}
              >
                Mobile ↔ Web Contract
              </span>
              <span
                className={`inline-flex shrink-0 items-center gap-1 font-mono text-status-positive ${
                  isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-status-positive" />
                Parity
              </span>
            </div>

            <div className="mt-1.5 divide-y divide-border">
              {contracts.map((item, idx) => (
                <div
                  key={item.endpoint}
                  className={`items-center justify-between gap-2 ${
                    !isHero && idx === 2 ? "hidden sm:flex" : "flex"
                  } ${isHero ? "py-1.5 sm:py-2" : "py-1 sm:py-1.5"}`}
                >
                  <span
                    className={`truncate font-mono text-foreground ${
                      isHero ? "text-[11px] sm:text-xs" : "text-[9px] sm:text-[10px]"
                    }`}
                  >
                    {item.endpoint}
                  </span>
                  <span
                    className={`shrink-0 font-mono text-foreground-secondary ${
                      isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
                    }`}
                  >
                    {isHero ? `${item.scope} · ${item.state}` : item.state}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Lighthouse Strip */}
          <div
            className={`col-span-5 flex min-h-0 flex-col justify-between ${
              isHero ? "p-3 sm:p-5" : "p-2.5 sm:p-3"
            }`}
          >
            <div className="flex items-baseline justify-between gap-1">
              <span
                className={`truncate font-mono uppercase tracking-wider text-muted ${
                  isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
                }`}
              >
                Lighthouse
              </span>
              <span
                className={`shrink-0 font-mono font-semibold tabular-nums text-foreground ${
                  isHero ? "text-xs sm:text-sm" : "text-[10px] sm:text-[11px]"
                }`}
              >
                96/100
              </span>
            </div>

            <div
              className={`mt-1.5 flex flex-col ${
                isHero ? "gap-1.5 sm:gap-2.5" : "gap-1.5"
              }`}
            >
              {scores.map((score, idx) => (
                <div
                  key={score.label}
                  className={`space-y-0.5 sm:space-y-1 ${
                    !isHero && idx === 2 ? "hidden sm:block" : "block"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono">
                    <span
                      className={`text-foreground-secondary ${
                        isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
                      }`}
                    >
                      {score.label}
                    </span>
                    <span
                      className={`tabular-nums text-foreground ${
                        isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
                      }`}
                    >
                      {score.value}
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-status-positive"
                      style={{ width: `${score.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BiodiversityPreview({ isHero }: { isHero: boolean }) {
  const filters = ["Neotropics", "Watershed", "2025 Q1–Q4"];
  const gradientId = isHero
    ? "bio-area-gradient-hero"
    : "bio-area-gradient-card";

  return (
    <div
      className={`flex h-full w-full flex-col justify-between bg-background ${
        isHero ? "p-3.5 sm:p-7 lg:p-9" : "p-2.5 sm:p-4"
      }`}
    >
      <div
        className={`flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
          isHero ? "" : "group-hover:-translate-y-0.5"
        }`}
      >
        {/* Ecosystem Filter Bar */}
        <div
          className={`flex items-center justify-between gap-2 border-b border-border ${
            isHero ? "px-3.5 py-2 sm:px-5 sm:py-2.5" : "px-2.5 py-1.5 sm:px-3.5"
          }`}
        >
          <div className="flex min-w-0 items-center gap-1.5 overflow-hidden">
            {filters.map((filter, idx) => (
              <span
                key={filter}
                className={`shrink-0 truncate rounded border px-1.5 py-0.5 font-mono ${
                  isHero ? "text-[10px] sm:px-2 sm:text-[11px]" : "text-[8px] sm:px-2 sm:text-[9px]"
                } ${
                  idx === 0
                    ? "border-accent-border bg-accent-soft text-accent-text"
                    : "border-border bg-background text-foreground-secondary"
                }`}
              >
                {filter}
              </span>
            ))}
          </div>
          <span
            className={`hidden shrink-0 font-mono text-muted sm:inline ${
              isHero ? "text-[11px]" : "text-[9px]"
            }`}
          >
            Partner Portal
          </span>
        </div>

        {/* Trend Header + SVG Chart */}
        <div
          className={`flex min-h-0 flex-1 flex-col justify-between ${
            isHero ? "px-3.5 py-3 sm:px-5 sm:py-4" : "px-2.5 py-2 sm:px-3.5 sm:py-2.5"
          }`}
        >
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p
                className={`font-mono uppercase tracking-wider text-muted ${
                  isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
                }`}
              >
                Species Richness Index
              </p>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span
                  className={`font-mono font-semibold tabular-nums text-foreground ${
                    isHero ? "text-lg sm:text-2xl" : "text-sm sm:text-base"
                  }`}
                >
                  1,842
                </span>
                <span
                  className={`font-mono text-foreground-secondary ${
                    isHero ? "text-[11px] sm:text-xs" : "text-[9px] sm:text-[10px]"
                  }`}
                >
                  verified taxa
                </span>
              </div>
            </div>
            <span
              className={`shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono tabular-nums text-status-positive ${
                isHero ? "text-[11px] sm:px-2 sm:text-xs" : "text-[9px] sm:text-[10px]"
              }`}
            >
              +14.2% YoY
            </span>
          </div>

          {/* Crisp SVG Sparkline / Area Biodiversity Curve */}
          <div className="my-1 min-h-0 flex-1">
            <svg
              viewBox="0 0 420 110"
              className="h-full w-full overflow-visible"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--accent)"
                    stopOpacity="0.24"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--accent)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              {/* Subtle horizontal reference lines */}
              <line
                x1="0"
                y1="26"
                x2="420"
                y2="26"
                stroke="var(--border)"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="62"
                x2="420"
                y2="62"
                stroke="var(--border)"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="98"
                x2="420"
                y2="98"
                stroke="var(--border)"
                strokeWidth="1"
              />

              {/* Prior-year dashed baseline */}
              <path
                d="M 0 88 C 70 84, 125 76, 195 72 C 265 68, 330 62, 420 56"
                fill="none"
                stroke="var(--muted)"
                strokeOpacity="0.55"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />

              {/* Area fill */}
              <path
                d="M 0 82 C 55 78, 95 62, 150 56 C 210 50, 255 34, 315 28 C 360 24, 390 18, 420 14 L 420 98 L 0 98 Z"
                fill={`url(#${gradientId})`}
              />

              {/* Primary biodiversity trajectory */}
              <path
                d="M 0 82 C 55 78, 95 62, 150 56 C 210 50, 255 34, 315 28 C 360 24, 390 18, 420 14"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Highlighted sampling nodes */}
              <circle
                cx="150"
                cy="56"
                r="3.2"
                fill="var(--surface)"
                stroke="var(--accent)"
                strokeWidth="1.75"
              />
              <circle
                cx="315"
                cy="28"
                r="3.2"
                fill="var(--surface)"
                stroke="var(--accent)"
                strokeWidth="1.75"
              />
              <circle
                cx="416"
                cy="14.5"
                r="3.8"
                fill="var(--accent)"
                stroke="var(--surface)"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div
            className={`flex items-center justify-between font-mono text-muted ${
              isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
            }`}
          >
            <span>Q1</span>
            <span>Q2</span>
            <span>Q3</span>
            <span>Q4</span>
          </div>
        </div>

        {/* Dataset Export Row */}
        <div
          className={`flex items-center justify-between gap-2 border-t border-border bg-background/50 ${
            isHero ? "px-3.5 py-2 sm:px-5 sm:py-2.5" : "px-2.5 py-1.5 sm:px-3.5"
          }`}
        >
          <div className="flex min-w-0 items-center gap-1.5">
            <Download
              className={`shrink-0 text-foreground-secondary ${
                isHero ? "h-3.5 w-3.5" : "h-3 w-3"
              }`}
            />
            <span
              className={`truncate font-mono text-foreground-secondary ${
                isHero ? "text-[11px] sm:text-xs" : "text-[9px] sm:text-[10px]"
              }`}
            >
              neotropics_transect_v4.2
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={`rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-foreground ${
                isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
              }`}
            >
              CSV
            </span>
            <span
              className={`rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-foreground ${
                isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
              }`}
            >
              GeoJSON
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CannedResponsesPreview({ isHero }: { isHero: boolean }) {
  return (
    <div
      className={`flex h-full w-full flex-col justify-between bg-background ${
        isHero ? "p-3.5 sm:p-7 lg:p-9" : "p-2.5 sm:p-4"
      }`}
    >
      <div
        className={`flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
          isHero ? "" : "group-hover:-translate-y-0.5"
        }`}
      >
        {/* Top ITSM Header */}
        <div
          className={`flex items-center justify-between gap-2 border-b border-border ${
            isHero ? "px-3.5 py-2 sm:px-5 sm:py-2.5" : "px-2.5 py-1.5 sm:px-3.5"
          }`}
        >
          <span
            className={`truncate font-mono text-foreground-secondary ${
              isHero ? "text-[11px] sm:text-xs" : "text-[9px] sm:text-[10px]"
            }`}
          >
            ServiceNow AWA · Queue #419
          </span>
          <span
            className={`shrink-0 font-mono tabular-nums text-muted ${
              isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
            }`}
          >
            140ms telemetry
          </span>
        </div>

        {/* Incoming AWA Queue Item */}
        <div
          className={`border-b border-border ${
            isHero ? "px-3.5 py-2.5 sm:px-5 sm:py-3" : "px-2.5 py-1.5 sm:px-3.5 sm:py-2"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
              <span
                className={`shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-foreground ${
                  isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
                }`}
              >
                INC-849201
              </span>
              <span
                className={`truncate font-medium text-foreground ${
                  isHero ? "text-xs sm:text-sm" : "text-[10px] sm:text-xs"
                }`}
              >
                ChromeOS Enrollment · Wi-Fi Cert Sync
              </span>
            </div>
            <span
              className={`hidden shrink-0 font-mono text-muted sm:inline ${
                isHero ? "text-[11px]" : "text-[9px]"
              }`}
            >
              Corp-T2
            </span>
          </div>
        </div>

        {/* Routing Connector Strip */}
        <div
          className={`flex items-center justify-between gap-2 border-b border-border bg-background/60 ${
            isHero ? "px-3.5 py-1.5 sm:px-5 sm:py-2" : "px-2.5 py-1 sm:px-3.5 sm:py-1.5"
          }`}
        >
          <div className="flex min-w-0 items-center gap-1.5">
            <Sparkles
              className={`shrink-0 text-accent ${
                isHero ? "h-3.5 w-3.5" : "h-3 w-3"
              }`}
            />
            <span
              className={`truncate font-mono text-foreground-secondary ${
                isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
              }`}
            >
              AWA Routing
            </span>
            <ArrowRight
              className={`shrink-0 text-muted ${
                isHero ? "h-3 w-3" : "h-2.5 w-2.5"
              }`}
            />
            <span
              className={`truncate font-mono text-foreground ${
                isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
              }`}
            >
              Ranked Response
            </span>
          </div>
          <span
            className={`shrink-0 rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 font-mono font-medium tabular-nums text-accent-text ${
              isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
            }`}
          >
            94% match
          </span>
        </div>

        {/* Telemetry-Ranked Suggestion Body */}
        <div
          className={`flex min-h-0 flex-1 flex-col justify-between ${
            isHero ? "px-3.5 py-2.5 sm:px-5 sm:py-3.5" : "px-2.5 py-2 sm:px-3.5 sm:py-2.5"
          }`}
        >
          <div className="space-y-1">
            <p
              className={`font-mono uppercase tracking-wider text-muted ${
                isHero ? "text-[10px]" : "text-[8px] sm:text-[9px]"
              }`}
            >
              Suggested Resolution #1
            </p>
            <p
              className={`leading-snug text-foreground-secondary ${
                isHero
                  ? "line-clamp-2 text-xs sm:text-sm sm:leading-relaxed"
                  : "line-clamp-1 text-[10px] sm:line-clamp-2 sm:text-[11px] sm:leading-relaxed"
              }`}
            >
              Verify managed enrollment token, trigger enterprise Wi-Fi profile
              re-sync, and confirm device posture before closing escalation.
            </p>
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-border pt-1.5 sm:mt-2 sm:pt-2">
            <span
              className={`truncate font-mono text-muted ${
                isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
              }`}
            >
              179K+ AWA signals
            </span>
            <span
              className={`shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono font-medium tabular-nums text-status-positive ${
                isHero ? "text-[11px] sm:px-2 sm:text-xs" : "text-[9px] sm:text-[10px]"
              }`}
            >
              -25% repeat tickets
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DesktopPinsPreview({ isHero }: { isHero: boolean }) {
  const keepNotes = [
    "Audit role-gate microcopy",
    "Verify WCAG AA contrast",
    "Finalize v1 widget sync",
  ];
  const tasks = [
    { text: "OAuth token local refresh", done: true },
    { text: "Pin Keep + Tasks layout", done: false },
    { text: "Ship Übersicht bundle", done: false },
  ];

  return (
    <div className="flex h-full w-full flex-col bg-background">
      {/* Minimalist macOS menu bar */}
      <div
        className={`flex items-center justify-between border-b border-border bg-surface/80 ${
          isHero ? "px-4 py-1.5 sm:px-5 sm:py-2" : "px-3 py-1 sm:py-1.5"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className={`font-mono font-semibold text-foreground ${
              isHero ? "text-xs" : "text-[10px]"
            }`}
          >
            ⌘
          </span>
          <span
            className={`font-medium text-foreground ${
              isHero ? "text-xs" : "text-[10px]"
            }`}
          >
            Desktop Pins
          </span>
          <span
            className={`hidden text-muted sm:inline ${
              isHero ? "text-xs" : "text-[10px]"
            }`}
          >
            Wallpaper Layer
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono">
          <span className="h-1.5 w-1.5 rounded-full bg-status-positive" />
          <span
            className={`text-foreground-secondary ${
              isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
            }`}
          >
            Python sync
          </span>
        </div>
      </div>

      {/* macOS Wallpaper Stage with Translucent Push-Pin Widget */}
      <div
        className={`relative flex min-h-0 flex-1 items-center justify-center ${
          isHero ? "p-3.5 sm:p-7 lg:p-9" : "p-2.5 sm:p-4"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 0%, var(--accent-soft), transparent 72%)",
        }}
      >
        <div
          className={`flex h-full w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-border-hover bg-surface/90 shadow-card backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none ${
            isHero ? "" : "group-hover:-translate-y-0.5"
          }`}
        >
          {/* Widget Header */}
          <div
            className={`flex items-center justify-between border-b border-border ${
              isHero ? "px-3.5 py-1.5 sm:px-5 sm:py-2" : "px-2.5 py-1 sm:px-3 sm:py-1.5"
            }`}
          >
            <div className="flex items-center gap-1.5">
              <Pin
                className={`text-accent ${
                  isHero ? "h-3.5 w-3.5" : "h-3 w-3"
                }`}
              />
              <span
                className={`font-mono font-medium text-foreground ${
                  isHero ? "text-[11px] sm:text-xs" : "text-[9px] sm:text-[10px]"
                }`}
              >
                Pinned Workspace
              </span>
            </div>
            <span
              className={`font-mono text-muted ${
                isHero ? "text-[10px] sm:text-[11px]" : "text-[8px] sm:text-[9px]"
              }`}
            >
              Übersicht
            </span>
          </div>

          {/* Keep Note + Tasks Split */}
          <div className="grid min-h-0 flex-1 grid-cols-2 divide-x divide-border">
            {/* Google Keep Note */}
            <div
              className={`flex min-h-0 flex-col justify-between ${
                isHero ? "p-3 sm:p-5" : "p-2 sm:p-3"
              }`}
            >
              <div>
                <p
                  className={`font-mono uppercase tracking-wider text-muted ${
                    isHero ? "text-[10px]" : "text-[8px] sm:text-[9px]"
                  }`}
                >
                  Google Keep
                </p>
                <p
                  className={`mt-0.5 truncate font-medium text-foreground ${
                    isHero ? "text-xs sm:text-sm" : "text-[10px] sm:text-[11px]"
                  }`}
                >
                  Sprint Crit Notes
                </p>
                <ul
                  className={`mt-1.5 space-y-1 text-foreground-secondary ${
                    isHero ? "text-[11px] sm:text-xs" : "text-[9px] sm:text-[10px]"
                  }`}
                >
                  {keepNotes.map((note, idx) => (
                    <li
                      key={note}
                      className={`items-start gap-1.5 ${
                        !isHero && idx === 2 ? "hidden sm:flex" : "flex"
                      }`}
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span className="truncate">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Google Tasks Checklist */}
            <div
              className={`flex min-h-0 flex-col justify-between ${
                isHero ? "p-3 sm:p-5" : "p-2 sm:p-3"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <p
                    className={`font-mono uppercase tracking-wider text-muted ${
                      isHero ? "text-[10px]" : "text-[8px] sm:text-[9px]"
                    }`}
                  >
                    Google Tasks
                  </p>
                  <span
                    className={`font-mono tabular-nums text-muted ${
                      isHero ? "text-[10px]" : "text-[8px] sm:text-[9px]"
                    }`}
                  >
                    1/3
                  </span>
                </div>
                <ul
                  className={`mt-1.5 space-y-1 sm:space-y-1.5 ${
                    isHero ? "text-[11px] sm:text-xs" : "text-[9px] sm:text-[10px]"
                  }`}
                >
                  {tasks.map((task, idx) => (
                    <li
                      key={task.text}
                      className={`items-center gap-1.5 ${
                        !isHero && idx === 2 ? "hidden sm:flex" : "flex"
                      }`}
                    >
                      <span
                        className={`flex shrink-0 items-center justify-center rounded-full border ${
                          isHero ? "h-3.5 w-3.5" : "h-3 w-3"
                        } ${
                          task.done
                            ? "border-status-positive bg-status-positive/15 text-status-positive"
                            : "border-border-hover"
                        }`}
                      >
                        {task.done && <Check className="h-2 w-2" />}
                      </span>
                      <span
                        className={`truncate ${
                          task.done
                            ? "text-muted line-through"
                            : "text-foreground-secondary"
                        }`}
                      >
                        {task.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Local Sync Status Footer */}
          <div
            className={`flex items-center justify-between border-t border-border bg-background/50 font-mono ${
              isHero
                ? "px-3.5 py-1.5 text-[10px] sm:px-5 sm:text-[11px]"
                : "px-2.5 py-1 text-[8px] sm:px-3 sm:text-[9px]"
            }`}
          >
            <span className="truncate text-muted">localhost:8765 · daemon</span>
            <span className="shrink-0 text-status-positive">Synced 4s ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EditorialFallbackPreview({
  study,
  isHero,
}: {
  study: CaseStudy;
  isHero: boolean;
}) {
  const headlineMetric = study.metrics[0];

  return (
    <div
      className={`flex h-full w-full flex-col justify-between bg-background ${
        isHero ? "p-6 sm:p-10" : "p-5 sm:p-6"
      }`}
    >
      <div className="flex items-center justify-between border-b border-border pb-3 font-mono">
        <span
          className={`text-accent-text ${isHero ? "text-xs" : "text-[11px]"}`}
        >
          {study.number} / {study.category}
        </span>
        <span className={`text-muted ${isHero ? "text-xs" : "text-[11px]"}`}>
          {study.year}
        </span>
      </div>

      <div className="my-auto py-4">
        <p
          className={`font-semibold tracking-tight text-foreground ${
            isHero ? "text-2xl sm:text-4xl" : "text-lg sm:text-xl"
          }`}
        >
          {study.title}
        </p>
        <p
          className={`mt-2 line-clamp-2 max-w-xl text-foreground-secondary ${
            isHero ? "text-sm sm:text-base" : "text-xs"
          }`}
        >
          {study.subtitle}
        </p>
      </div>

      {headlineMetric && (
        <div className="flex items-baseline justify-between border-t border-border pt-3">
          <span
            className={`font-mono font-semibold tabular-nums text-foreground ${
              isHero ? "text-xl" : "text-base"
            }`}
          >
            {headlineMetric.value}
          </span>
          <span
            className={`truncate text-foreground-secondary ${
              isHero ? "text-xs" : "text-[11px]"
            }`}
          >
            {headlineMetric.label}
          </span>
        </div>
      )}
    </div>
  );
}

export function CaseStudyVisual({
  study,
  variant = "card",
}: CaseStudyVisualProps) {
  const isHero = variant === "hero";

  if (study.coverImage) {
    const isWideStudioCanvas = study.slug === "fan-club";
    const aspectClass =
      isHero && !isWideStudioCanvas ? "aspect-[4/3]" : "aspect-[16/10]";

    return (
      <div
        className={`relative w-full overflow-hidden border border-border bg-surface ${aspectClass} ${
          isHero ? "rounded-xl shadow-card" : "rounded-lg"
        }`}
      >
        <Image
          src={study.coverImage}
          alt={study.coverAlt || study.title}
          fill
          quality={90}
          preload={isHero}
          sizes={
            isHero
              ? "(max-width: 1024px) 100vw, 1152px"
              : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 560px"
          }
          className={`object-cover object-center ${
            isHero
              ? ""
              : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] motion-reduce:transform-none"
          }`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${study.title} interface preview`}
      className={`relative aspect-[16/10] w-full overflow-hidden border border-border bg-background ${
        isHero ? "rounded-xl" : "rounded-lg"
      }`}
    >
      <div aria-hidden="true" className="h-full w-full">
        {study.slug === "hayce-unified-webapp" ? (
          <HaycePreview isHero={isHero} />
        ) : study.slug === "biodiversity-client-portal" ? (
          <BiodiversityPreview isHero={isHero} />
        ) : study.slug === "intelligent-canned-responses" ? (
          <CannedResponsesPreview isHero={isHero} />
        ) : study.slug === "desktop-pins-for-google" ? (
          <DesktopPinsPreview isHero={isHero} />
        ) : (
          <EditorialFallbackPreview study={study} isHero={isHero} />
        )}
      </div>
    </div>
  );
}
