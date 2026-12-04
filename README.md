# Sawdiq Jinad — Portfolio (`www.sawdiq.com`)

UX & Product Engineering portfolio for **Sawdiq Jinad**, built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`) with dark & light theme tokens
- **Motion & Icons:** Framer Motion 14, Lucide React
- **Typography:** `Plus Jakarta Sans` & `JetBrains Mono` via `next/font/google`

## Highlights

- **Dark & Light Theme:** Dark-first design system with flash-free theme hydration (`localStorage` key `sawdiq-theme`).
- **Case Study Pages (`/work/[slug]`):** 7 statically generated deep-dive case studies (Hayce Unified Webapp, DNAir — Biodiversity Client Portal, Intelligent Canned Responses & Enterprise Workflow UX, Desktop Pins for Google, Fan Club, PLANTIN, and Airbnb Clone).
- **Vibe-Coded Experiments:** Curated showcase of rapid AI-assisted product prototypes (VideoBox, Smarty Budget, Leafy).
- **SEO & Performance:** Structured metadata, `sitemap.ts`, `robots.ts`, and optimized AVIF/WebP imagery served via `next/image`.

## Project Structure

```text
├── public/images/          # Curated portfolio imagery & case study visuals
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout, fonts, metadata, theme hydration
│   │   ├── page.tsx        # Main portfolio landing page
│   │   ├── globals.css     # Design tokens & Tailwind CSS v4 theme
│   │   ├── robots.ts       # Search engine directives
│   │   ├── sitemap.ts      # Dynamic XML sitemap
│   │   └── work/[slug]/    # Dynamic case study routes & custom 404
│   ├── components/         # UI sections, theme provider, motion primitives
│   └── data/portfolio.ts   # Typed portfolio content, case studies & metadata
├── next.config.ts
├── eslint.config.mjs
└── tsconfig.json
```

## Getting Started

Install dependencies and run the local development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the Next.js development server     |
| `npm run build` | Build the production application         |
| `npm run start` | Serve the production build locally       |
| `npm run lint`  | Run ESLint across the codebase           |

## Deploying on Vercel

1. Import `Sawdiq/sawdiq-portfolio` in [Vercel](https://vercel.com/new).
2. Vercel auto-detects Next.js (`npm run build`, output `.next`) — no extra environment variables are required.
3. Attach `www.sawdiq.com` (and redirect apex `sawdiq.com`) under **Project Settings → Domains**.
