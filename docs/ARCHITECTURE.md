# Architecture Specification — `dwiky.dev` (v1)

> **Status:** Approved — Phase 3 Architecture & Harness Setup (2026-12-19)
> **Owner:** Dwiky Erlangga
> **Author Role:** Staff Architect & DevEx Engineer
> **Hosting & Domain:** `https://dwiky.dev` · Vercel Static CDN

---

## 1. Stack & Runtime Baseline

| Layer | Technology | Why |
| :--- | :--- | :--- |
| **Framework** | `astro` (`^7.5.2`, `output: "static"`) | Zero JS framework runtime by default, file-based routing, native islands & MDX seams for v2/v3. |
| **Styling** | `tailwindcss` (`^4.3.5`) via `@tailwindcss/vite` | CSS-first `@theme` tokens mapped directly from Figma Variables with minimal bundle output. |
| **Language** | TypeScript (`strict` via `astro/tsconfigs/strict`) | Compile-time guarantees across pure domain models and Astro component props. |
| **Lint & Format** | `@biomejs/biome` (`^2.6.11`) | Single fast Rust-based tool replacing separate ESLint + Prettier configs. |
| **Fonts** | `@fontsource-variable/plus-jakarta-sans` + `@fontsource/ibm-plex-mono` | Self-hosted fonts eliminate external CDN round-trips and reduce layout shift. |
| **SEO / Discovery** | `@astrojs/sitemap` + `public/robots.txt` | Generated statically at build time from `site: "https://dwiky.dev"`. |
| **CI / Hosting** | GitHub Actions (`npm run verify`) + Vercel Static CDN | Reproducible builds, PR preview URLs, zero cold starts, instant rollbacks. |

---

## 2. Folder Structure (Screaming Architecture & Clean Boundaries)

```text
personal-website/
├── AGENTS.md                       # Public (<150 lines): budgets, verify gate, Figma MCP, Git rules
├── AGENTS.local.md                 # Gitignored: private local reference paths (never committed)
├── .agents/skills/                 # Repo-local progressive-disclosure role skills
│   ├── engineer-role/SKILL.md      # Phase 4 Frontend Engineer workflow
│   ├── qa-role/SKILL.md            # Phase 5 Independent QA Engineer workflow
│   └── release-role/SKILL.md       # Phase 6 Release & DevOps Engineer workflow
├── .github/workflows/ci.yml        # Deterministic `npm run verify` gate on push & PR
├── docs/
│   ├── PRD.md                      # Public-safe copy of approved Phase 1 PRD
│   ├── DESIGN.md                   # Approved Phase 2 v7 design spec & Figma node map
│   ├── ARCHITECTURE.md             # This document
│   ├── TASKS.md                    # 6 vertical build slices for Phase 4
│   └── learning/                   # 1-page phase learning takeaways (phase-1..6-takeaway.md)
├── public/
│   ├── favicon.svg                 # 3-node DAG brand mark (added in Phase 4)
│   ├── robots.txt                  # Crawler rules + sitemap pointer
│   └── resume.pdf                  # Static PDF served at /resume.pdf (added in Phase 4)
├── src/
│   ├── domain/                     # INNER RING: pure TS types & verified data (0 Astro imports)
│   │   ├── types.ts                # Core interfaces (RoleTrack, StackStage, CaseStudy, etc.)
│   │   ├── profile.ts              # Generic-domain hero copy, YAML role specs, contact links
│   │   ├── stack.ts                # Verified production tools mapped to layer/1..5
│   │   ├── experience.ts           # Career timeline entries
│   │   ├── case-studies.ts         # 4 sanitized case studies + synthetic walkthrough traces
│   │   └── education.ts            # Education timeline (GPA omitted)
│   ├── styles/
│   │   ├── tokens.css              # Single source of truth: Figma Variables (Light/Dark + layers)
│   │   └── global.css              # Font imports, Tailwind v4 `@theme`, dot grid, focus rings
│   ├── layouts/
│   │   └── BaseLayout.astro        # Semantic HTML shell, SEO/OG meta, anti-FOUC init, Header/Footer
│   ├── components/
│   │   ├── layout/                 # SiteHeader, TelemetryFooter, SectionHeader
│   │   ├── icons/                  # TechIcon.astro (30 exportable currentColor SVGs from Figma)
│   │   ├── home/                   # HeroSection, ProfileSpecYaml, StackPipelineBoard, ToolInspector, SelectedWork
│   │   ├── work/                   # CaseStudySummary, PipelineWalkthroughStatic (v2 seam)
│   │   └── shared/                 # TimelineAccordionCard (reused by Experience + Education)
│   ├── scripts/                    # Tiny inline vanilla JS (<= 2.5 KB total v1 budget)
│   │   ├── theme.ts                # Anti-FOUC init + Light/Dark toggle + localStorage sync
│   │   └── stack-controls.ts       # Synced Data|Backend role tab + Tool Inspector state
│   └── pages/                      # OUTER RING: 3 v1 routes + 404
│       ├── index.astro             # /
│       ├── about.astro             # /about (merged About + Resume PDF CTA + Education)
│       ├── work/[slug].astro       # /work/[slug] (static paths from src/domain/case-studies.ts)
│       └── 404.astro               # /404
├── astro.config.mjs
├── biome.json
├── tsconfig.json
└── package.json                    # Single `verify` gate
```

### Dependency Rule
Dependencies point inward toward `src/domain/`:
- `src/pages/` and `src/components/` may import from `src/domain/`.
- `src/domain/` **never** imports Astro, Tailwind, Vite, DOM APIs, or browser globals.
- Content updates (e.g., adding a 5th case study later) happen in `src/domain/` without modifying page templates.

---

## 3. Strict v1 JS Budget (Reconciling Zero-Framework & Interactive Controls)

- **0 KB JS frameworks or runtime libraries:** No React, Alpine, jQuery, animation libraries, or icon runtime packages in v1.
- **`<= 2.5 KB` total inline vanilla JS**, strictly scoped to the 3 approved Phase 2 controls:
  1. Anti-FOUC `<head>` theme init + `Light | Dark` toggle (`localStorage` persistence).
  2. Synced `Data Engineer | Backend Engineer` tab toggle (`profile_spec.yaml` + Core Stack highlighting via a decoupled custom DOM event).
  3. On-demand Core Stack Tool Inspector (Desktop bar below grid; Mobile inline beneath tapped stage).
- **Zero-JS native HTML everywhere else:**
  - Experience & Education accordions use `<details>`/`<summary>`.
  - Mobile navigation uses a compact 2-row anchor bar with zero hamburger menu JS.

---

## 4. Design Token Pipeline (Figma Variables -> Tailwind v4)

1. `src/styles/tokens.css` defines every variable from `docs/DESIGN.md` §3 under `:root` (`data-stack` default Light) and `[data-theme="grafana-dark"]` (Dark), including `layer/1..5`, spacing (`4..80px`), and radius (`4..12px`).
2. `src/styles/global.css` imports self-hosted fonts, Tailwind CSS v4, and `tokens.css`, then exposes semantic names through `@theme inline` so components use utilities like `bg-canvas`, `bg-surface`, `text-ink-primary`, `text-accent`, and `border-layer-1`.
3. Icons exported from Figma `01 Tokens` (`47:2`) use `currentColor` inline SVGs so semantic layer classes control icon color cleanly across both themes.

---

## 5. Future Extension Seams (Zero Rewrite Required)

| Future Capability | Seam Reserved in v1 | How It Plugs In Later |
| :--- | :--- | :--- |
| **Additional Case Study** (e.g., `data-platform-lab`) | `src/domain/case-studies.ts` drives `getStaticPaths()` in `src/pages/work/[slug].astro`. | Append one typed `CaseStudy` object; routes and cards render automatically. |
| **v2 Interactive Demos** (React Islands / SQL Explorer) | `PipelineWalkthrough.interactiveDemoId?: string` in `src/domain/types.ts`. | Install `@astrojs/react`, mount `src/islands/<Demo>.tsx` with `client:visible` inside `work/[slug].astro` when `interactiveDemoId` is set. No v1 layout or CSS rewrite. |
| **v3 Technical Blog** (MDX Content Collections) | `src/content/` and `src/content.config.ts` intentionally left empty in v1. | Add `@astrojs/mdx`, define a `writing` collection under `src/content/writing/`, create `src/pages/writing/[slug].astro`, and add one link to `SiteHeader`. |

---

## 6. 4-Layer AI Agent Harness & Deterministic Gate

1. **Layer 1 — Context:** Concise public `AGENTS.md` (<150 lines) + gitignored `AGENTS.local.md` (local reference paths) + `docs/` specifications.
2. **Layer 2 — Roles & Craft:** Repo-local progressive skills (`.agents/skills/engineer-role`, `qa-role`, `release-role`) embedding the mandatory Role Reasoning Block and Git Commit Convention.
3. **Layer 3 — Eyes & Design Truth:** Official Figma MCP (`figma-design-to-code`) for exact Design-to-Code fidelity in Phase 4 + Antigravity Browser subagent for Desktop/Mobile QA in Phase 5.
4. **Layer 4 — Deterministic Feedback:** Single command `npm run verify` (`astro check && tsc --noEmit && biome check . && npm run build`) enforced locally and in `.github/workflows/ci.yml` on every push and pull request.

---

## 7. Role Reasoning Summary

### Role Reasoning (Staff Architect — Domain Boundaries & v2/v3 Seams)
- **Mental Model Applied:** Clean Architectural Boundaries, Screaming Architecture, and Easier-to-Change (ETC) Reversibility.
- **Options & Trade-Offs:**
  - Option A (Approved): Pure TS modules in `src/domain/` for v1, reserve `src/content/` for v3 MDX Collections, and expose `interactiveDemoId?: string` for v2 React Islands (`client:visible`). Keeps v1 strictly typed and simple while enabling 1-file additive expansion later.
  - Option B (Rejected): Adopt MDX Content Collections immediately for structured case study tables or hardcode copy in `.astro` templates. Downside: premature schema overhead or content-to-markup coupling (violates SRP).
- **Grounded Citation:** *Clean Architecture* Ch. 7 (*SRP*), Ch. 17 (*Boundaries: Drawing Lines*), Ch. 21 (*Screaming Architecture*), Ch. 32 (*Frameworks Are Details*); *The Pragmatic Programmer* Ch. 2 Topics 8, 10, 11.
- **Client Decision Needed:** Approved before Phase 3 scaffold.

### Role Reasoning (DevEx Engineer — Tracer Skeleton, Self-Hosted Fonts & Deterministic CI)
- **Mental Model Applied:** Tracer Bullet Development, Pragmatic Starter Kit, and Deterministic Agent Feedback Loops.
- **Options & Trade-Offs:**
  - Option A (Approved): Minimal Astro 7 + Tailwind v4 + Biome v2 skeleton with self-hosted `@fontsource` fonts, one `npm run verify` gate wired into GitHub Actions CI, and progressive `.agents/skills/`.
  - Option B (Rejected): External Google Fonts CDN, separate ESLint + Prettier configs, and deferring CI/skills until after coding. Downside: external font latency risk, heavier tool churn, and manual drift.
- **Grounded Citation:** *The Pragmatic Programmer* Ch. 2 Topic 12 (*Tracer Bullets*), Ch. 3 Topics 16 & 19, Ch. 9 Topic 51 (*Pragmatic Starter Kit*); Anthropic *Building Effective Agents*.
- **Client Decision Needed:** Approved before Phase 3 scaffold.
