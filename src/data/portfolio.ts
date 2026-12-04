export interface SiteConfig {
  name: string;
  wordmark: string;
  headline: string;
  subheadline: string;
  location: string;
  statusPill: string;
  email: string;
  linkedin: string;
  github: string;
  url: string;
  role?: string;
  resumeUrl?: string;
  avatarImage?: string;
  aboutPortrait?: string;
  aboutBio?: string[];
}

export interface ImpactStat {
  id: string;
  value: string;
  label: string;
  detail: string;
  caseStudySlug?: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
  context?: string;
}

export interface CaseStudyMedia {
  src: string;
  alt: string;
  caption?: string;
  layout?: "full" | "wide" | "split";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverables?: string[];
  image?: CaseStudyMedia;
}

export interface CaseStudyHighlight {
  title: string;
  description: string;
  category?: "UX" | "Engineering" | "Systems" | "AI" | "Research";
}

export interface CaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  tags: string[];
  summary: string;
  metrics: CaseStudyMetric[];
  coverImage?: string;
  coverAlt?: string;
  galleryImages?: CaseStudyMedia[];
  repoUrl?: string;
  liveUrl?: string;
  figmaUrl?: string;
  featured?: boolean;
  confidential?: boolean;
  accentColor?: string;
  overview: string;
  problem: string;
  process: ProcessStep[];
  highlights: CaseStudyHighlight[];
  outcomes: string[];
  tools: string[];
}

export interface VibeExperiment {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  alt: string;
}

export interface DesignPrinciple {
  id: string;
  number: string;
  title: string;
  description: string;
  icon?: "layers" | "activity" | "sparkles";
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  current?: boolean;
  type?: "Full-time" | "Mentorship" | "20% Project" | "Internship" | "Contract";
  summary: string;
  highlights: string[];
  tags?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  status?: "Incoming" | "Completed" | "In Progress";
  location?: string;
  details?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  track?: string;
  year?: string;
  credentialUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description?: string;
  skills: string[];
}

export const siteConfig: SiteConfig = {
  name: "Sawdiq Jinad",
  wordmark: "sawdiq.",
  headline: "Designing intuitive interfaces backed by enterprise systems thinking.",
  subheadline:
    "Corporate Operations Engineer at Google (Austin, TX) & UX/Product Designer crafting user-centered web apps, internal productivity tools, and scalable workflows.",
  location: "Austin, TX",
  statusPill: "Systems & UX · Austin, TX",
  email: "sawdiqjinad11@gmail.com",
  linkedin: "https://linkedin.com/in/sawdiqjinad",
  github: "https://github.com/Sawdiq",
  url: "https://www.sawdiq.com",
  role: "Corporate Operations Engineer & UX/Product Designer",
  avatarImage: "/images/sawdiq-avatar.png",
  aboutPortrait: "/images/sawdiq-portrait.png",
  aboutBio: [
    "I am an engineer and designer driven by understanding how complex systems work—and how to make them work better for people. Rooted in technical operations as a Corporate Operations Engineer at Google in Austin, TX, I see daily how fragmented permissions, noisy routing queues, and rigid internal tooling surface as real human friction.",
    "That analytical foundation shapes my multidisciplinary approach to UX and Product Design. Whether architecting multi-role web marketplaces, environmental telemetry portals, telemetry-backed internal tools, or mobile community apps, I combine systems rigor with empathetic interaction design so interfaces stay calm and intuitive under real-world scale.",
    "Driven by continuous intellectual growth—from mentoring Google IT apprentices and prototyping rapidly with AI to beginning an Executive MBA in Data Science & Analytics Leadership—I love working at the intersection of engineering clarity and creative craft.",
  ],
};

export const impactStats: ImpactStat[] = [
  {
    id: "chromeos-onboarding-tickets",
    value: "25%",
    label: "Recurring Ticket Reduction",
    detail:
      "Cut repeat endpoint escalations by redesigning ChromeOS enterprise onboarding flows and self-service guidance.",
    caseStudySlug: "intelligent-canned-responses",
  },
  {
    id: "global-escalation-csat",
    value: "96%",
    label: "Global Escalation CSAT",
    detail:
      "Sustained satisfaction across 1,000+ global Tier-2 and Tier-3 infrastructure, identity, and endpoint escalations.",
  },
  {
    id: "servicenow-routing-requests",
    value: "179K+",
    label: "ITSM Requests Improved",
    detail:
      "Streamlined Automated Work Assignment routing and queue classification across Google's ServiceNow MVP launch.",
    caseStudySlug: "intelligent-canned-responses",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "hayce-unified-webapp",
    number: "01",
    title: "Hayce Unified Webapp",
    subtitle: "Multi-Role Marketplace UX",
    category: "Marketplace UX",
    year: "2025",
    role: "Lead UX Architect & Product Engineer",
    timeline: "Alpha Architecture & Build",
    tags: ["UX Architecture", "Design Systems", "Next.js + Firebase"],
    summary:
      "Unified four distinct marketplace roles—Poster, Provider, Admin, and Volunteer—into a single role-gated Next.js and Firebase web platform engineered for an invite-only Alpha.",
    metrics: [
      {
        value: "4",
        label: "Role-gated portals",
        context: "Poster, Provider, Admin & Volunteer inside one unified shell",
      },
      {
        value: "≥90",
        label: "Lighthouse budgets",
        context: "Performance, accessibility, and best-practices engineering targets",
      },
      {
        value: "1:1",
        label: "Data contract parity",
        context: "Shared Firestore schemas across mobile and web clients",
      },
    ],
    featured: true,
    confidential: true,
    accentColor: "#6366F1",
    overview:
      "Hayce needed a desktop-class web companion for its invite-only Alpha marketplace without fracturing into separate codebases or overwhelming early adopters with cross-role clutter. I architected the end-to-end UX, design system tokens, and Next.js + Firebase portal structure so Posters, Providers, Admins, and Volunteers each land in a focused workspace backed by shared real-time data.",
    problem:
      "Multi-sided marketplaces routinely break down at the navigation layer: exposing every capability in one bloated dashboard confuses first-time users, while splitting into four standalone apps multiplies maintenance cost and creates data drift against mobile clients. Because Hayce was entering an invite-only Alpha, the UI also had to set transparent expectations around evolving features rather than eroding trust with brittle, over-promised flows.",
    process: [
      {
        step: "01",
        title: "Role & Capability Matrix",
        description:
          "Mapped every core job-to-be-done, permission boundary, and shared entity across Poster, Provider, Admin, and Volunteer personas to establish clean route guards and zero-leakage navigation.",
        deliverables: [
          "4-role permission & state matrix",
          "Unified information architecture",
          "Invite-only Alpha onboarding map",
        ],
      },
      {
        step: "02",
        title: "Alpha Honesty Microcopy & Trust Patterns",
        description:
          "Established an 'Alpha Honesty' content pattern—explicitly labeling invite-only boundaries, lightweight guardrails, and clear recovery paths so early testers understood system state at every step.",
        deliverables: [
          "Microcopy & empty-state guidelines",
          "Role-scoped onboarding checklists",
          "Status & trust indicator system",
        ],
      },
      {
        step: "03",
        title: "Contract-Parity Component System",
        description:
          "Designed modular cards, request lifecycles, and responsive layouts aligned 1:1 with existing mobile Firestore collections—preventing schema divergence while elevating desktop scanability.",
        deliverables: [
          "Figma design tokens & component library",
          "Shared TypeScript Firestore contracts",
          "Responsive desktop & tablet layouts",
        ],
      },
      {
        step: "04",
        title: "Next.js + Firebase Build & Quality Budgets",
        description:
          "Implemented role-gated App Router views with strict semantic HTML, keyboard navigation, and bundle discipline to hit ≥90 Lighthouse performance and accessibility targets.",
        deliverables: [
          "Next.js App Router portal architecture",
          "Firebase Auth & Firestore role gating",
          "Lighthouse performance & WCAG audit",
        ],
      },
    ],
    highlights: [
      {
        title: "Role-Gated Clarity Without Codebase Fragmentation",
        description:
          "A single application shell dynamically scopes navigation, actions, and dashboards per verified role—keeping the experience tailored for Posters, Providers, Volunteers, and Admins while reusing core primitives.",
        category: "UX",
      },
      {
        title: "Alpha Honesty Microcopy Framework",
        description:
          "Replaced generic marketing copy with candid, context-aware Alpha messaging on invite gates, feature readiness, and feedback hooks, turning early adopters into collaborative testers.",
        category: "UX",
      },
      {
        title: "Mobile-to-Web Firestore Contract Parity",
        description:
          "Mirrored mobile status enums, listing lifecycles, and validation rules directly in web TypeScript models so bookings and role actions stayed synchronized across platforms.",
        category: "Systems",
      },
      {
        title: "≥90 Performance & Accessibility Guardrails",
        description:
          "Enforced accessible focus management, contrast ratios, lean client hydration, and predictable loading skeletons from day one so the Alpha felt fast and intentional.",
        category: "Engineering",
      },
    ],
    outcomes: [
      "Delivered a cohesive four-role web platform ready for invite-only Alpha cohorts without duplicating frontend infrastructure.",
      "Eliminated role-switching ambiguity through strict permission-aware navigation and focused workspace views.",
      "Preserved 1:1 mobile-to-web Firestore schema compatibility, preventing cross-platform state bugs during rapid iteration.",
      "Established repeatable ≥90 Lighthouse performance and WCAG accessibility baselines for post-Alpha scaling.",
    ],
    tools: [
      "Figma",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase Auth & Firestore",
      "Lighthouse",
    ],
  },
  {
    slug: "biodiversity-client-portal",
    number: "02",
    title: "DNAir — Biodiversity Client Portal",
    subtitle: "Google 20% Project · Environmental DNA (eDNA) Monitoring Platform",
    category: "Data Product Design",
    year: "2024",
    role: "Product Designer & PRD Lead (Google 20%)",
    timeline: "Google 20% Project · 6–12 Mo MVP Roadmap",
    tags: ["Product Design", "PRD & Wireframing", "Data Visualization"],
    summary:
      "Authored the PRD, wireframes, and interactive Figma portal for DNAir—an airborne environmental DNA (aeDNA) sensor platform helping ecologists, consultants, and researchers map sampler telemetry and track Species Richness.",
    metrics: [
      {
        value: "2,050",
        label: "Species tracked",
        context: "Project Summary biodiversity telemetry & 20 invasive alerts",
      },
      {
        value: "12,960",
        label: "Hours sampled",
        context: "18 airborne eDNA sensors across 8 campaigns & 540 samples",
      },
      {
        value: "6–12 mo",
        label: "MVP roadmap",
        context: "Scoped PRD-to-prototype path from prototype to client portal",
      },
    ],
    coverImage: "/images/dnair-samplers-map.png",
    coverAlt:
      "DNAir satellite map view displaying environmental DNA sampler locations and invasive species warning alert",
    galleryImages: [
      {
        src: "/images/dnair-projects.png",
        alt: "DNAir projects workspace showing regional biodiversity deployments across Texas, California, and Italy",
        caption:
          "Multi-site Projects workspace organizing regional aeDNA deployments (Global Forest, Eco system, North West) with quick search and project creation.",
        layout: "wide",
      },
      {
        src: "/images/dnair-project-summary.png",
        alt: "DNAir project summary dashboard displaying biodiversity index, species counts, sensors, and sampling hours",
        caption:
          "Project Summary KPI dashboard surfacing Species Richness (2,050 species), invasive species alerts (20), habitat ratios, and effort across 18 sensors and 12,960 sampled hours.",
        layout: "split",
      },
      {
        src: "/images/dnair-species-list.png",
        alt: "DNAir searchable list of species table grouped by Birds and Mammals with detection counts per sampler location",
        caption:
          "Searchable List of Species catalog grouped by Birds and Mammals with status tags, category filters, and per-sampler detection badges.",
        layout: "split",
      },
    ],
    featured: true,
    confidential: true,
    accentColor: "#10B981",
    overview:
      "Through a Google 20% engagement, I led product definition, PRD authoring, wireframing, and interactive Figma prototyping for DNAir—an environmental monitoring initiative pairing a prototype airborne environmental DNA (aeDNA) sensor system with a full-stack customer portal. Designed for ecologists, environmental consultants, and researchers, the platform turns raw field samples into interactive Map Views, Sampling Events, Species Richness tables, and downloadable partner reports.",
    problem:
      "Airborne eDNA telemetry spans spatial coordinates, multi-sensor sampling campaigns, nocturnal vs. daytime collection hours, and thousands of taxonomic detections. Ecologists and environmental consultants lacked a unified, secure workspace to inspect sensor health, spot urgent anomalies like invasive species detections, and turn complex species lists into credible stakeholder reports without manual spreadsheet wrangling.",
    process: [
      {
        step: "01",
        title: "Stakeholder Alignment & PRD Authoring",
        description:
          "Partnered with domain stakeholders to define core user needs for ecologists, environmental consultants, and researchers—scoping secure project management, data access, and report downloads into a 6–12 month post-prototype MVP roadmap.",
        deliverables: [
          "End-to-end Product Requirements Document",
          "Ecologist, consultant & researcher personas",
          "6–12 month MVP milestone roadmap",
        ],
      },
      {
        step: "02",
        title: "Spatial & Taxonomic Information Architecture",
        description:
          "Structured navigation around multi-region Projects (Global Forest, Eco system, North West), Sensors, Team Invites, and Settings—pairing satellite Map View and Data View toggles with collapsible Project Summary and Species Richness panels.",
        deliverables: [
          "Portal navigation & project hierarchy",
          "Map View / Data View interaction model",
          "Category & status filter taxonomy",
        ],
      },
      {
        step: "03",
        title: "High-Signal Telemetry & Alert Visualization",
        description:
          "Designed scannable KPI cards (2,050 species found, Biodiversity Index, 20 invasive species, 8 sampling campaigns, 18 sensors, 540 samples, 12,960 sampled hours) alongside high-visibility invasive species warning banners pinned above sampler maps.",
        deliverables: [
          "Sampler map pins & quick-info hover states",
          "Invasive species alert banner pattern",
          "Species detection matrix (Birds & Mammals)",
        ],
      },
      {
        step: "04",
        title: "Interactive Figma Prototype & Handoff",
        description:
          "Assembled high-fidelity Figma screens covering authentication, multi-site project selection, satellite sampler inspection, summary metrics, and searchable species tables ready for partner demos and full-stack buildout.",
        deliverables: [
          "High-fidelity interactive Figma prototype",
          "Component & status badge specifications",
          "Engineering handoff & review notes",
        ],
      },
    ],
    highlights: [
      {
        title: "Spatial-First Sampler Map With Actionable Invasive Alerts",
        description:
          "Elevated urgent ecological findings—such as 'WARNING: INVASIVE SPECIES DETECTED NEAR SAMPLER 2'—directly above an interactive satellite Map View / Data View toggle so field teams notice anomalies immediately.",
        category: "UX",
      },
      {
        title: "Progressive Disclosure From Biodiversity KPIs to Species Tables",
        description:
          "Balanced high-level Project Summary telemetry (species richness, habitat mix, total and nocturnal hours sampled) with a searchable, filterable List of Species grouped cleanly by taxonomic class.",
        category: "Systems",
      },
      {
        title: "Per-Location Detection Density at a Glance",
        description:
          "Encoded sampler-level detection counts into compact color-weighted badges next to each species row so researchers can compare spatial distribution across sensors without opening separate spreadsheets.",
        category: "UX",
      },
      {
        title: "PRD-Anchored 6–12 Month MVP Scoping",
        description:
          "Tied every interactive prototype screen directly back to documented client-portal goals—secure authentication, project management, Sampling Events exploration, and self-service report exports.",
        category: "Research",
      },
    ],
    outcomes: [
      "Delivered a complete 0-to-1 PRD, wireframe system, and interactive Figma portal blueprint tailored to ecologists, environmental consultants, and researchers.",
      "Unified satellite Map View, Sampling Events telemetry, invasive species alerts, and searchable Species Richness tables inside one cohesive customer portal.",
      "Mapped a clear 6–12 month post-prototype MVP roadmap connecting airborne eDNA hardware telemetry to partner-ready report downloads.",
      "Validated visual hierarchy across dense scientific datasets (2,050 species, 18 sensors, 540 samples, 12,960 hours) without sacrificing clarity.",
    ],
    tools: [
      "Figma",
      "PRD Authoring",
      "Wireframing",
      "Interactive Prototyping",
      "Data Visualization",
      "Information Architecture",
    ],
  },
  {
    slug: "intelligent-canned-responses",
    number: "03",
    title: "Intelligent Canned Responses & Enterprise Workflow UX",
    subtitle: "Google Enterprise Productivity & ITSM",
    category: "Enterprise Workflow UX",
    year: "2023–2025",
    role: "Corporate Operations Engineer & UX Prototyper",
    timeline: "Multi-Initiative Enterprise Program",
    tags: ["Internal Tools", "ServiceNow ITSM", "UX Prototyping"],
    summary:
      "Designed and prototyped a telemetry-backed internal response assistant alongside ChromeOS enterprise onboarding and ServiceNow AWA routing improvements—driving 25% fewer recurring tickets across 179K+ ITSM requests.",
    metrics: [
      {
        value: "25%",
        label: "Fewer recurring tickets",
        context: "Post-redesign drop in repeat ChromeOS endpoint escalations",
      },
      {
        value: "179K+",
        label: "ITSM requests improved",
        context: "ServiceNow AWA routing & classification across MVP launch",
      },
      {
        value: "96%",
        label: "Global CSAT",
        context: "Sustained across 1,000+ Tier-2/3 technical escalations",
      },
    ],
    featured: true,
    confidential: true,
    accentColor: "#818CF8",
    overview:
      "Inside Google Corporate Operations Engineering, every workflow bottleneck compounds at global scale. Across three tightly linked initiatives—an Intelligent Canned Responses tool powered by historical telemetry, a ChromeOS enterprise onboarding UX redesign, and ServiceNow Automated Work Assignment (AWA) queue architecture—I applied user research, telemetry analysis, and rapid UX prototyping to improve both employee self-service and engineer velocity.",
    problem:
      "Frontline and Tier-2/3 operations engineers navigated high-volume global queues while repeatedly hunting across disconnected knowledge bases to assemble technical replies. Meanwhile, unclear ChromeOS enterprise onboarding checkpoints generated predictable waves of repeat endpoint tickets, and imprecise ServiceNow queue routing caused unnecessary ticket hops across 179K+ requests.",
    process: [
      {
        step: "01",
        title: "Telemetry & Escalation Pattern Audit",
        description:
          "Analyzed recurring ticket clusters, resolution paths, and bounce patterns across Tier-2/3 queues to pinpoint the highest-leverage friction points for both end users and support engineers.",
        deliverables: [
          "Escalation frequency & root-cause taxonomy",
          "ChromeOS onboarding drop-off audit",
          "ServiceNow AWA misroute analysis",
        ],
      },
      {
        step: "02",
        title: "Intelligent Canned Responses Prototyping",
        description:
          "Designed, prototyped, and tested an internal productivity interface connected to telemetry databases—surfacing contextually relevant, verified resolution templates directly inside technician workflows.",
        deliverables: [
          "Interactive internal tool UX prototype",
          "Telemetry-backed response ranking logic",
          "Peer usability testing & iteration notes",
        ],
      },
      {
        step: "03",
        title: "ChromeOS Onboarding UX Redesign",
        description:
          "Reworked confusing enterprise setup steps and self-service troubleshooting touchpoints into clear, sequential guidance—preventing recurring configuration issues before tickets were ever filed.",
        deliverables: [
          "Streamlined ChromeOS onboarding journey",
          "Self-service remediation prompts",
          "Before/after ticket deflection tracking",
        ],
      },
      {
        step: "04",
        title: "ServiceNow AWA Routing & MVP Launch",
        description:
          "Partnered across operations and platform teams during Google's ServiceNow MVP rollout to refine intake categorization and Automated Work Assignment rules across 179K+ requests.",
        deliverables: [
          "AWA routing & queue taxonomy refinements",
          "MVP launch readiness & triage playbooks",
          "Post-launch CSAT & deflection telemetry",
        ],
      },
    ],
    highlights: [
      {
        title: "Telemetry-Backed Contextual Response Surfacing",
        description:
          "Connected canned response recommendations to live resolution telemetry so engineers saw proven, up-to-date guidance ranked by issue signature instead of digging through stale wiki folders.",
        category: "AI",
      },
      {
        title: "Low-Friction Technician Workflow Integration",
        description:
          "Prioritized fast search, transparent variable preview, and minimal context-switching so engineers stayed focused on diagnosis while maintaining warm, accurate communication.",
        category: "UX",
      },
      {
        title: "Upstream Deflection via ChromeOS Onboarding UX",
        description:
          "Treated recurring endpoint tickets as a UX signal rather than a support staffing problem—eliminating onboarding ambiguity at the source to cut repeat tickets by 25%.",
        category: "Systems",
      },
      {
        title: "Enterprise-Scale ServiceNow AWA Queue Clarity",
        description:
          "Aligned intake metadata with engineer skill groups during the ServiceNow MVP launch, streamlining routing accuracy across 179K+ ITSM requests and earning an Executive Spot Bonus.",
        category: "Engineering",
      },
    ],
    outcomes: [
      "Reduced recurring endpoint support tickets by 25% following the ChromeOS enterprise onboarding UX redesign.",
      "Improved ITSM queue classification and AWA routing across 179K+ requests during Google's ServiceNow MVP launch, earning an Executive Spot Bonus.",
      "Sustained 96% CSAT across 1,000+ global Tier-2/3 escalations by pairing technical depth with structured communication tooling.",
      "Validated a telemetry-backed Intelligent Canned Responses prototype with internal operators to shorten repetitive response drafting.",
    ],
    tools: [
      "Figma",
      "ServiceNow ITSM & AWA",
      "ChromeOS Enterprise",
      "Telemetry Databases",
      "UX Prototyping",
      "Usability Testing",
    ],
  },
  {
    slug: "desktop-pins-for-google",
    number: "04",
    title: "Desktop Pins for Google",
    subtitle: "macOS Ambient Productivity Utility",
    category: "macOS Utility",
    year: "2025",
    role: "Creator, Interaction Designer & Engineer",
    timeline: "Personal Product Build",
    tags: ["Interaction Design", "macOS", "Python + Web UI"],
    summary:
      "A frosted-glass push-pin desktop widget that unites Google Keep notes and Google Tasks directly on the macOS wallpaper via Übersicht and a local Python sync backend.",
    metrics: [
      {
        value: "2 → 1",
        label: "Unified Workspace feeds",
        context: "Google Keep notes & Google Tasks merged into one visual system",
      },
      {
        value: "0",
        label: "Browser tabs required",
        context: "Always-on ambient wallpaper layer powered by Übersicht",
      },
      {
        value: "Local",
        label: "Python sync daemon",
        context: "Lightweight local backend isolating auth & polling from UI",
      },
    ],
    featured: true,
    confidential: false,
    accentColor: "#38BDF8",
    overview:
      "Power users in Google Workspace constantly juggle quick thoughts in Google Keep and structured action items in Google Tasks—both trapped inside cluttered browser tabs. Desktop Pins for Google reimagines those two surfaces as tactile, frosted-glass push-pin cards pinned right to the macOS wallpaper, combining refined macOS visual materiality with Übersicht and a local Python backend.",
    problem:
      "Built-in macOS Stickies never sync with Google Workspace, while dedicated browser windows compete for screen space and disappear under Mission Control. Creating a truly glanceable desktop layer meant solving two problems together: unifying Keep's freeform notes and Tasks' structured checklists into one cohesive visual grammar, and keeping translucent glass cards crisp and legible across bright, dark, and busy wallpapers.",
    process: [
      {
        step: "01",
        title: "Ambient Ergonomics & Wallpaper Legibility",
        description:
          "Tested frosted-glass translucency, hairline borders, and typographic contrast across diverse light and dark macOS wallpapers to ensure notes remained effortless to scan without visually shouting.",
        deliverables: [
          "Glassmorphism surface & contrast tests",
          "Pin card anatomy & typography scale",
          "Ambient density & spacing rules",
        ],
      },
      {
        step: "02",
        title: "Unified Keep + Tasks Visual Grammar",
        description:
          "Harmonized unstructured Keep notes, color accents, and Google Tasks due dates/checkboxes into a consistent push-pin card system that feels calm rather than fragmented.",
        deliverables: [
          "Unified note & task card components",
          "Priority & completion micro-states",
          "Compact multi-column pin layout",
        ],
      },
      {
        step: "03",
        title: "Local Python Sync Backend",
        description:
          "Built a lightweight local Python service to handle Google data syncing, payload normalization, and resilient local caching—keeping credentials and API orchestration cleanly separated from the renderer.",
        deliverables: [
          "Local Python sync & caching layer",
          "Normalized JSON schema for Keep & Tasks",
          "Graceful offline fallback handling",
        ],
      },
      {
        step: "04",
        title: "Übersicht Desktop Widget Engineering",
        description:
          "Wired the frosted-glass web UI into macOS via Übersicht with tuned refresh cadence and minimal CPU/memory overhead so desktop pins stayed responsive all day.",
        deliverables: [
          "Übersicht macOS widget bundle",
          "CSS backdrop-filter glass renderer",
          "Low-overhead refresh & state sync",
        ],
      },
    ],
    highlights: [
      {
        title: "Native-Grade Frosted-Glass Materiality",
        description:
          "Layered subtle backdrop blur, hairline inner highlights, and adaptive elevation so pinned cards feel like a first-class extension of macOS rather than an embedded web page.",
        category: "UX",
      },
      {
        title: "One Cohesive Surface for Keep & Tasks",
        description:
          "Normalized notes and checklists into a single visual hierarchy—preserving quick color cues and due-date scannability while eliminating context switches between two Google apps.",
        category: "UX",
      },
      {
        title: "Clean Separation of Local Python Backend & Web UI",
        description:
          "Decoupled sync logic and payload caching into a local Python service so the Übersicht frontend remains declarative, fast to render, and easy to restyle.",
        category: "Engineering",
      },
      {
        title: "Calm, Always-Available Ambient Utility",
        description:
          "Anchored high-signal reminders directly to the wallpaper layer with conservative refresh intervals, keeping daily priorities visible without adding another window to manage.",
        category: "Systems",
      },
    ],
    outcomes: [
      "Unified Google Keep and Google Tasks into one ambient macOS desktop canvas with zero browser tabs required.",
      "Achieved crisp, wallpaper-resilient typography and native-feeling frosted-glass visual polish via Übersicht.",
      "Validated a modular local Python + Web UI architecture that cleanly decouples data synchronization from desktop rendering.",
      "Demonstrated end-to-end ownership from interaction concept and visual polish to local systems integration.",
    ],
    tools: [
      "Python",
      "Übersicht",
      "Web UI / CSS Backdrop Filters",
      "macOS",
      "Google Keep & Tasks",
      "Interaction Design",
    ],
  },
  {
    slug: "fan-club",
    number: "05",
    title: "Fan Club",
    subtitle: "Community-First Mobile Platform for Local Soccer Supporters",
    category: "Vibe Coding · Mobile UX",
    year: "2025",
    role: "Product Designer & AI-Assisted Prototyper",
    timeline: "Concept-to-Prototype Sprint",
    tags: ["Vibe Coding", "Mobile UX", "Community Platform"],
    summary:
      "A community-first mobile app centralizing how local soccer supporter groups discover chapters, coordinate matchday watch parties, and capture reliable RSVP headcounts—eliminating 'communication spaghetti.'",
    metrics: [
      {
        value: "2",
        label: "Core personas solved",
        context: "'Newcomer Maria' (discovery) & 'Organizer Dave' (RSVPs)",
      },
      {
        value: "1",
        label: "Verified source of truth",
        context: "Replaces stale group chats, social bios & ad-hoc polls",
      },
      {
        value: "5",
        label: "End-to-end mobile flows",
        context: "Team onboarding, club discovery, creation, profile & schedule",
      },
    ],
    coverImage: "/images/fan-club-screens-top.png",
    coverAlt:
      "Fan Club mobile screens showing Find a Club discovery feed for Chicago Gooners and NYC Reds alongside the Create Club form for Austin FC Armadillos",
    galleryImages: [
      {
        src: "/images/fan-club-screens-bottom.png",
        alt: "Fan Club My Schedule watch-party view and Red Devils Boston club profile with member count and upcoming events",
        caption:
          "My Schedule matchday timeline (Chicago Gooners watch party at The Globe Pub) alongside a verified chapter profile for Red Devils Boston (157 members, The Banshee).",
        layout: "split",
      },
      {
        src: "/images/fan-club-hero-iphone.png",
        alt: "Fan Club iPhone onboarding screen letting fans choose Premier League and La Liga teams to personalize local club discovery",
        caption:
          "Team-affiliation onboarding flow letting supporters select clubs across leagues (Premier League, La Liga) to surface nearby local supporter groups.",
        layout: "split",
      },
    ],
    featured: false,
    confidential: false,
    accentColor: "#16A34A",
    overview:
      "Local soccer supporter chapters thrive on matchday energy, yet finding an active watch party in a new city—or running one as a chapter organizer—often devolves into a fragmented mess of outdated Facebook pages, buried Slack/WhatsApp threads, and guesswork headcounts. Built through rapid AI-assisted prototyping ('Vibe Coding'), Fan Club creates a single, reliable community hub connecting supporters with verified chapters and matchday venues.",
    problem:
      "The problem is two-fold: for fans ('Newcomer Maria'), discovering an active supporters group and confirming which pub is actually showing an early-morning kickoff requires digging across inconsistent social channels; for chapter leads ('Organizer Dave'), scheduling events and estimating pub seating turns into 'communication spaghetti' spread across multiple disconnected tools.",
    process: [
      {
        step: "01",
        title: "Dual-Persona Framing ('Newcomer Maria' & 'Organizer Dave')",
        description:
          "Anchored the product around two complementary user journeys: reducing discovery anxiety for newly relocated fans while giving volunteer chapter organizers lightweight tools to publish venues and track RSVPs.",
        deliverables: [
          "Two-sided supporter & organizer journey maps",
          "Verified club metadata checklist (venue, city, headcount)",
          "Core mobile navigation structure (Home & My Events)",
        ],
      },
      {
        step: "02",
        title: "Team-First Onboarding & Local Club Discovery",
        description:
          "Designed a fast team-selection onboarding step ('Choose your teams') feeding directly into a city-and-club search feed with league filter pills, member counts, and home pub locations (e.g., Chicago Gooners at The Globe Pub, NYC Reds at Carragher's).",
        deliverables: [
          "Multi-select team onboarding flow",
          "Filterable Find a Club directory",
          "Club card hierarchy with fan counts & venues",
        ],
      },
      {
        step: "03",
        title: "Zero-Friction Club Creation & Watch-Party Scheduling",
        description:
          "Streamlined chapter registration into a single clean form capturing club name, affiliated team, description, and home venue (e.g., Austin FC Armadillos at Hopsquad Brewing, Austin, TX) paired with a personal 'My Schedule' matchday agenda.",
        deliverables: [
          "Guided Create Club mobile form",
          "Chapter detail & membership profile (Red Devils Boston)",
          "My Schedule RSVP event cards",
        ],
      },
    ],
    highlights: [
      {
        title: "Single Verified Source of Truth for Matchdays",
        description:
          "Every club card pairs verified fan counts, team affiliation badges, and exact home venue details up front so newcomers know immediately where and when supporters gather.",
        category: "UX",
      },
      {
        title: "Eliminating Organizer 'Communication Spaghetti'",
        description:
          "Consolidated chapter info, membership status, and upcoming event creation into one mobile hub so organizers can coordinate venues and RSVP headcounts without juggling five apps.",
        category: "Systems",
      },
      {
        title: "Rapid Vibe-Coded Interactive Validation",
        description:
          "Moved quickly from problem definition to working mobile UI flows using AI-assisted prototyping, validating real-world chapter scenarios across Austin, Chicago, New York, and Boston.",
        category: "AI",
      },
    ],
    outcomes: [
      "Unified supporter discovery, chapter onboarding, and matchday RSVP tracking inside a crisp two-tab mobile architecture.",
      "Addressed both sides of local sports communities—giving 'Newcomer Maria' confidence to attend and 'Organizer Dave' reliable event coordination.",
      "Demonstrated end-to-end rapid product iteration from persona framing to interactive mobile prototype.",
    ],
    tools: [
      "AI-Assisted Prototyping",
      "Mobile UX Design",
      "Figma",
      "React / Web Prototype",
      "Persona & Journey Mapping",
    ],
  },
  {
    slug: "plantin",
    number: "06",
    title: "PLANTIN (PhytoFind)",
    subtitle: "Plant Care, Disease Diagnosis & Recommendations Platform",
    category: "UX/UI Design",
    year: "2025",
    role: "UX/UI Designer",
    timeline: "End-to-End Web Design Study",
    tags: ["UX/UI Design", "Product Design", "Web Platform"],
    summary:
      "A calm, approachable web platform empowering new plant owners to upload leaf photos for reliable disease diagnosis, track tailored care routines in 'My Plants,' and discover beginner-friendly plants and supplies.",
    metrics: [
      {
        value: "3",
        label: "Integrated care pillars",
        context: "Photo diagnosis, 'My Plants' tracker & curated shop",
      },
      {
        value: "5",
        label: "Core desktop surfaces",
        context: "Upload hero, care guides, shop quiz, treats & collection grid",
      },
      {
        value: "1-step",
        label: "Diagnosis entry point",
        context: "Drag-and-drop image upload surfaced directly above the fold",
      },
    ],
    coverImage: "/images/plantin-hero.png",
    coverAlt:
      "PLANTIN (PhytoFind) landing page with hero headline More Ways to Love Your Plant and drag-and-drop plant photo upload module",
    galleryImages: [
      {
        src: "/images/plantin-my-plants.png",
        alt: "PLANTIN My Plants detail screen showing care instructions and environmental requirement badges",
        caption:
          "Structured plant care guide pairing photography with quick-scan environmental and watering requirement tags.",
        layout: "split",
      },
      {
        src: "/images/plantin-shop.png",
        alt: "PLANTIN Shop and Get Recommendations quiz interface with indoor and outdoor category filters",
        caption:
          "Shop & 'Get Recommendations' finder combining guided plant matching with indoor, outdoor, seeds, and accessories filters.",
        layout: "split",
      },
      {
        src: "/images/plantin-treats.png",
        alt: "PLANTIN plant treats merchandising block and plant owner testimonials",
        caption:
          "Plant-care treats merchandising and community testimonials crafted to reassure first-time plant parents.",
        layout: "split",
      },
      {
        src: "/images/plantin-dashboard.png",
        alt: "PLANTIN My Plants personal collection grid featuring Snake plant, ZZ plant, and Money plant cards",
        caption:
          "Personal 'My Plants' library organizing saved houseplants (Snake plant, ZZ plant, Money plant) for rapid check-ins.",
        layout: "split",
      },
    ],
    featured: false,
    confidential: false,
    accentColor: "#22C55E",
    overview:
      "First-time plant owners often lose houseplants simply because they don't know how to spot early symptoms or translate vague care advice into action. Designed in Figma under the PLANTIN (PhytoFind) concept, this web platform brings image-based plant diagnosis, actionable recovery steps, personal collection tracking, and beginner-friendly shopping into one cohesive, stress-free experience.",
    problem:
      "New plant owners face three recurring frustrations: plants dying or becoming infected without clear warning signs, uncertainty about what steps to take when a plant starts declining, and existing plant disease detector apps and websites delivering inconsistent or inaccurate results without practical cure guidance.",
    process: [
      {
        step: "01",
        title: "Problem Discovery & New-Owner Empathy",
        description:
          "Synthesized core failure points for beginner plant owners—from misdiagnosed leaf damage to overwhelming care terminology—to prioritize calm visual guidance and actionable recovery steps.",
        deliverables: [
          "Problem & goal framing brief",
          "Primary user flows (Diagnose, Care, Shop)",
          "Information architecture",
        ],
      },
      {
        step: "02",
        title: "Above-the-Fold Photo Diagnosis & Care Cards",
        description:
          "Placed an inviting drag-and-drop photo uploader directly inside the hero ('More Ways to Love Your Plant!') and structured 'My Plants' pages around scannable light, soil, and watering requirement pills.",
        deliverables: [
          "Hero image-upload interaction design",
          "Plant detail care-tag system",
          "Personal 'My Plants' gallery layout",
        ],
      },
      {
        step: "03",
        title: "Guided Shop & Trust-Building Merchandising",
        description:
          "Designed a clean botanical visual language uniting a 'Get Recommendations' plant-matching prompt, category filter tabs (Indoor, Outdoor, Seeds, Accessories), and peer testimonials.",
        deliverables: [
          "Soft botanical color & typography palette",
          "Filterable Shop & recommendations UI",
          "Responsive Figma prototype frames",
        ],
      },
    ],
    highlights: [
      {
        title: "Zero-Friction Diagnosis Entry Above the Fold",
        description:
          "Surfaced the 'Upload image / drag and drop a file' diagnosis card directly in the hero so worried plant owners can identify symptoms immediately instead of hunting through menus.",
        category: "UX",
      },
      {
        title: "Scannable Care Badges Over Walls of Botanical Jargon",
        description:
          "Distilled indoor care essentials into visual summary cards and concise environmental requirement badges inside 'My Plants' so beginners can verify watering and light needs at a glance.",
        category: "UX",
      },
      {
        title: "Unified Care-to-Commerce Ecosystem",
        description:
          "Connected plant diagnosis and personal library management seamlessly to a curated recommendation quiz and care-treats shop, reinforcing confidence throughout the ownership lifecycle.",
        category: "Systems",
      },
    ],
    outcomes: [
      "Designed a 5-screen end-to-end web platform in Figma uniting photo diagnosis, care tracking, and guided recommendations.",
      "Established a warm, approachable botanical visual system focused on reducing stress for first-time plant owners.",
      "Translated common plant-care failure modes into clear, structured digital touchpoints from diagnosis to cure.",
    ],
    tools: [
      "Figma",
      "UX/UI Design",
      "Wireframing",
      "Visual Systems",
      "E-Commerce UX",
    ],
  },
  {
    slug: "airbnb-clone",
    number: "07",
    title: "Airbnb Clone — Figma Design Study",
    subtitle: "High-Fidelity Component & Interaction Replication",
    category: "UI Craft · Figma Study",
    year: "2024",
    role: "UX/UI Designer",
    timeline: "Mentor-Guided Craft Sprint",
    tags: ["UI Craft", "Figma Systems", "Interaction Study"],
    summary:
      "A mentor-recommended high-fidelity Figma replication study reverse-engineering Airbnb's spacing rhythms, destination search popover, Guest Favorite listing grid, reservation states, and Trips hub.",
    metrics: [
      {
        value: "4",
        label: "Production flows studied",
        context: "Home grid, search/region popover, pending state & Trips",
      },
      {
        value: "1:1",
        label: "Grid & hierarchy fidelity",
        context: "Reverse-engineered typography, elevation & component spacing",
      },
      {
        value: "100%",
        label: "Built in Figma",
        context: "Auto-layout cards, icon rails, modals & responsive structure",
      },
    ],
    coverImage: "/images/airbnb-clone-home.png",
    coverAlt:
      "High-fidelity Airbnb web homepage replication in Figma featuring category icon rail, destination search bar, and Guest Favorite property cards",
    galleryImages: [
      {
        src: "/images/airbnb-clone-search.png",
        alt: "Airbnb Figma study showing expanded search modal with recent searches and interactive region map cards",
        caption:
          "Expanded destination search popover uniting Recent Searches with visual 'Search by region' map tiles.",
        layout: "wide",
      },
      {
        src: "/images/airbnb-clone-pending.png",
        alt: "Airbnb Figma study reservation pending confirmation screen for Guesthouse in Kecamatan Sidemen",
        caption:
          "Transactional pending-reservation screen balancing property summary details with clear 24-hour host confirmation messaging.",
        layout: "split",
      },
      {
        src: "/images/airbnb-clone-trips.png",
        alt: "Airbnb Figma study Trips page displaying upcoming reservation details and curated local experiences",
        caption:
          "Post-booking Trips hub pairing upcoming reservation logistics with destination experience discovery.",
        layout: "split",
      },
    ],
    featured: false,
    confidential: false,
    accentColor: "#F43F5E",
    overview:
      "Early in my journey mastering Figma, a mentor gave me invaluable advice: the fastest way to internalize the nuances of a world-class interface is to replicate one pixel-by-pixel. This hands-on design study recreated four distinct Airbnb desktop flows in Figma to dissect layout grids, visual hierarchy, elevation, search interactions, and transactional state design.",
    problem:
      "Learning Figma solely through isolated tutorials rarely teaches why real consumer products feel cohesive—how subtle border opacities, card aspect ratios, typographic weights, and micro-states guide user attention across dense discovery and booking journeys.",
    process: [
      {
        step: "01",
        title: "Grid, Spacing & Typography Deconstruction",
        description:
          "Audited Airbnb's top navigation, pill-shaped multi-field search bar, horizontal category icon rail, and 4-column listing card grid to rebuild every spacing scale and text style intentionally.",
        deliverables: [
          "Auto-layout header & category icon rail",
          "Reusable Guest Favorite listing card component",
          "Typography & color style primitives",
        ],
      },
      {
        step: "02",
        title: "Complex Search & Region Popover States",
        description:
          "Recreated the expanded destination search modal pairing Recent Searches with visual 'Search by region' map thumbnails, practicing layered elevation and focus hierarchy over dense imagery.",
        deliverables: [
          "Expanded search popover component",
          "Region selector card grid",
          "Overlay contrast & elevation study",
        ],
      },
      {
        step: "03",
        title: "Post-Booking & Confirmation Flow Craft",
        description:
          "Extended the exercise beyond discovery into transactional UI—replicating the 'Your reservation is pending' confirmation view and the Trips dashboard with upcoming stays and local experiences.",
        deliverables: [
          "Reservation pending confirmation screen",
          "Trips upcoming-stay & experiences layout",
          "Cross-flow visual consistency audit",
        ],
      },
    ],
    highlights: [
      {
        title: "Disciplined Auto-Layout & Component Reuse",
        description:
          "Built modular listing cards, ratings, badges, and navigation bars with clean Figma auto-layout constraints rather than ad-hoc positioning—building muscle memory for scalable design systems.",
        category: "UX",
      },
      {
        title: "End-to-End Flow Coverage Beyond the Homepage",
        description:
          "Studied not just the marketing-rich browse grid, but also interactive search overlays, pending booking expectations, and post-purchase Trips states.",
        category: "UX",
      },
      {
        title: "Micro-Hierarchy & Trust Signals in Consumer Marketplaces",
        description:
          "Analyzed how restrained badges ('Guest Favorite'), transparent total pricing, and clear host confirmation timelines earn user confidence—insights later applied directly to Hayce.",
        category: "Research",
      },
    ],
    outcomes: [
      "Mastered Figma auto-layout, reusable component architecture, elevation layering, and responsive grid discipline.",
      "Sharpened visual craft across four full-fidelity consumer marketplace surfaces (Browse, Search Popover, Pending Confirmation, Trips).",
      "Translated marketplace UI learnings directly into subsequent original product work including Hayce Unified Webapp.",
    ],
    tools: [
      "Figma",
      "Auto-Layout",
      "Design Systems",
      "Component Architecture",
      "UI Replication Study",
    ],
  },
];

export const vibeExperiments: VibeExperiment[] = [
  {
    id: "videobox",
    title: "VideoBox",
    subtitle:
      "Dark-mode media playback and curation utility built via rapid AI-assisted prototyping.",
    category: "Vibe Coding",
    image: "/images/videobox-thumb.png",
    alt: "VideoBox dark-mode application emblem and splash screen",
  },
  {
    id: "smarty-budget",
    title: "Smarty Budget",
    subtitle:
      "SmartyBudget.co — 'Spreadsheet · Web Edition' personal income, expense, and bill tracking web app.",
    category: "Vibe Coding",
    image: "/images/smarty-budget-thumb.png",
    alt: "SmartyBudget.co web dashboard showing income, expenses, balance summary cards, and bill tracker",
  },
  {
    id: "leafy",
    title: "Leafy",
    subtitle:
      "Pocket gardening companion prototype for plant care reminders and daily watering check-ins.",
    category: "Vibe Coding",
    image: "/images/leafy-thumb.png",
    alt: "Leafy pocket gardening companion onboarding screen with leaf emblem and Start Growing call to action",
  },
];

export const designPrinciples: DesignPrinciple[] = [
  {
    id: "systems-first-ux",
    number: "01",
    title: "Systems-First UX",
    description:
      "Great interfaces start beneath the pixels. By designing from underlying data contracts, role permissions, and operational failure modes up, experiences stay intuitive even at enterprise scale.",
    icon: "layers",
  },
  {
    id: "research-telemetry-driven",
    number: "02",
    title: "Research & Telemetry Driven",
    description:
      "Every design decision is anchored in evidence—combining qualitative stakeholder interviews with escalation telemetry and workflow metrics so solutions fix root causes, not symptoms.",
    icon: "activity",
  },
  {
    id: "rapid-ai-assisted-prototyping",
    number: "03",
    title: "Rapid AI-Assisted Prototyping",
    description:
      "Close the gap between concept and real user feedback by pairing Figma craft with AI-accelerated, code-level prototypes that stakeholders can test with realistic data in days.",
    icon: "sparkles",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "google-coe",
    role: "Corporate Operations Engineer (Systems & Infrastructure)",
    organization: "Google",
    location: "Austin, TX",
    period: "Jul 2022 – Present",
    current: true,
    type: "Full-time",
    summary:
      "Bridge enterprise systems engineering and human-centered workflow design across global identity, endpoint onboarding, and ITSM tooling.",
    highlights: [
      "Executed Zero Trust and IAM migration initiatives across 254 enterprise groups, strengthening access posture without disrupting daily engineering workflows.",
      "Key contributor to Google's ServiceNow MVP launch, refining ITSM intake and Automated Work Assignment routing across 179K+ requests (awarded Executive Spot Bonus).",
      "Redesigned ChromeOS enterprise onboarding UX and self-service recovery touchpoints, driving a 25% reduction in recurring endpoint support tickets.",
      "Sustained 96% CSAT across 1,000+ global Tier-2/3 escalations while prototyping telemetry-backed internal productivity tools.",
    ],
    tags: [
      "Zero Trust & IAM",
      "ServiceNow ITSM",
      "ChromeOS UX",
      "Internal Tools",
      "Telemetry",
    ],
  },
  {
    id: "google-it-apprentice-mentor",
    role: "IT Apprentice Mentor",
    organization: "Google",
    location: "Austin, TX",
    period: "Jul 2024 – Present",
    current: true,
    type: "Mentorship",
    summary:
      "Mentor incoming Google IT apprentices on structured systems debugging, user-empathetic communication, and engineering career growth.",
    highlights: [
      "Coach apprentices through complex Tier-2/3 troubleshooting, incident communication, and clear technical documentation habits.",
      "Lead ongoing portfolio, workflow, and career reviews to accelerate ramp-up and full-time conversion readiness.",
    ],
    tags: ["Mentorship", "Systems Thinking", "Technical Coaching", "Design Reviews"],
  },
  {
    id: "google-it-engineering-intern",
    role: "IT Engineering Intern",
    organization: "Google",
    period: "Summer 2021",
    current: false,
    type: "Internship",
    summary:
      "Collaborated with IT and security engineers during junior year of college to strengthen internal Google security infrastructure—converting directly into a full-time Corporate Operations Engineer role.",
    highlights: [
      "Partnered with cross-functional IT and security engineers on internal security posture and operational workflow improvements.",
      "Earned full-time conversion to Corporate Operations Engineer at Google starting July 2022.",
    ],
    tags: ["IT Engineering", "Enterprise Security", "Cross-Functional Delivery"],
  },
];

export const education: EducationItem[] = [
  {
    id: "concordia-university-texas-emba",
    institution: "Concordia University Texas",
    degree: "Executive MBA",
    field: "Data Science & Analytics Leadership",
    period: "Incoming Jan 2027",
    status: "Incoming",
    location: "Austin, TX",
    details:
      "Executive leadership track uniting business strategy, analytics, and data-informed product decision-making.",
  },
  {
    id: "alcorn-state-university-bs",
    institution: "Alcorn State University",
    degree: "B.S.",
    field: "Computer Networking & Information Technology",
    period: "2018 – 2022",
    status: "Completed",
    location: "Lorman, MS",
    details:
      "Graduated with a 4.0 GPA — technical foundation in network architecture, enterprise infrastructure, and information systems.",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "microsoft-ui-ux-fundamentals",
    title: "Fundamentals of UI/UX Design",
    issuer: "Microsoft",
    track: "UI/UX Design",
  },
  {
    id: "google-ux-high-fidelity-figma",
    title: "High-Fidelity Designs & Prototypes in Figma",
    issuer: "Google",
    track: "Google UX Design",
  },
  {
    id: "google-ux-dynamic-uis",
    title: "Dynamic UIs for Websites",
    issuer: "Google",
    track: "Google UX Design",
  },
  {
    id: "google-ai-essentials",
    title: "Google AI Essentials",
    issuer: "Google",
    track: "AI & Applied Productivity",
  },
  {
    id: "anthropic-claude-101",
    title: "Claude 101",
    issuer: "Anthropic",
    track: "AI Prototyping",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "design-and-prototyping",
    title: "Design & Prototyping",
    description:
      "End-to-end product thinking from PRD and information architecture to accessible, high-fidelity systems.",
    skills: [
      "Figma",
      "Design Systems",
      "Wireframing & PRDs",
      "Interaction Design",
      "Information Architecture",
      "Data Visualization",
      "Usability Testing",
      "WCAG Accessibility",
    ],
  },
  {
    id: "frontend-and-ai-prototyping",
    title: "Frontend & AI Prototyping",
    description:
      "Translating visual systems directly into fast, responsive web applications and AI-accelerated prototypes.",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "AI-Assisted Prototyping",
      "Firebase / Firestore",
      "HTML & Modern CSS",
    ],
  },
  {
    id: "systems-and-automation",
    title: "Systems & Automation",
    description:
      "Enterprise infrastructure, identity, and telemetry foundations that keep workflows reliable at scale.",
    skills: [
      "ServiceNow ITSM & AWA",
      "Zero Trust & IAM",
      "ChromeOS Enterprise",
      "Python",
      "Telemetry & Analytics",
      "Workflow Automation",
      "macOS / Übersicht",
      "Tier-2/3 Escalations",
    ],
  },
];

export function getAllCaseStudySlugs(): string[] {
  return caseStudies.map((study) => study.slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((study) => study.featured !== false);
}

export function getArchiveCaseStudies(): CaseStudy[] {
  return caseStudies.filter((study) => study.featured === false);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getAdjacentCaseStudies(slug: string): {
  prev: CaseStudy;
  next: CaseStudy;
} {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const total = caseStudies.length;

  return {
    prev: caseStudies[(safeIndex - 1 + total) % total],
    next: caseStudies[(safeIndex + 1) % total],
  };
}
