# Personal Website (`dwiky.dev`) - Design Specification (v1)

> **Status:** Approved - Phase 2 Client Gate 2 Passed (2026-12-19, v7 Final)
> **Owner / Client:** Dwiky Erlangga
> **Author Role:** Senior UI/UX Designer (Phase 2)
> **Figma File:** [Personal Website (v1)](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=0-1)
> **Hard Budget:** Zero JS frameworks/libraries in v1 (~2.5 KB total inline vanilla JS strictly for `Light | Dark` theme switcher, synced `Data | Backend` role toggle on `profile_spec.yaml` + Core Stack, and on-demand Core Stack tool drawer), 2 font families (`Plus Jakarta Sans` + `IBM Plex Mono`), 60-30-10 semantic color architecture (WCAG 2.2 AA verified across Light & Dark), zero 3D/parallax/animation libraries, zero fake skill bars, zero AI-slop gradients.

---

## 1. Design Read, 60-30-10 Color Philosophy & Section Rhythm

**Design Read:**
> Reading this as: Personal hiring portfolio and engineering control plane for technical recruiters and engineering hiring managers, in a playful, tech-forward Data & Backend Engineering style, dial **ENERGY 3 (Confident & Playful Tech) / RHYTHM 3 (Asymmetric, Mixed Compositions) / MOTION 2 (Subtle pure-CSS transitions + crisp state swaps)**.

### The 60-30-10 Semantic Multi-Color Rule (Client-Locked Principle)
- **60% Dominant Neutral (Canvas):** Clean off-white (`#F8FAFC`) in Light (`data-stack`) or observability charcoal (`#0B0E14`) in Dark (`grafana-dark`), overlaid with a subtle `24px` engineering dot grid (`antislop` R-07 justified: evokes an architecture whiteboard / DAG canvas).
- **30% Secondary Neutral Surfaces:** Completely desaturated neutral cards (`#FFFFFF` / `#131822`), recessed alt panels (`#F1F5F9` / `#1B2230`), hairline borders, and crisp slate inks. Never tint whole card backgrounds or add colored shadows behind icons.
- **10% Brand Accent + 5 OKLCH-Balanced Semantic Layer Colors:** 1 primary brand accent per theme + 5 perceptually matched semantic layer colors (`layer/1` through `layer/5`) applied consistently across the 5-column Core Stack top bars, the **30 exportable stage-colored tech stack SVG icons**, and Case Study flow strips:
  - `layer/1` (**Sky Blue**): Ingest, Streaming & APIs
  - `layer/2` (**Indigo**): Storage, Databases & Lakehouse
  - `layer/3` (**Amber**): Languages, Search & Compute
  - `layer/4` (**Emerald**): Orchestration, dbt & FinOps + Healthy Status / Verified Metrics
  - `layer/5` (**Rose**): Infra, Cloud & Delivery

### Clean Section Headers & Telemetry Footer (Across All 3 Pages)
- **Section Headers:** No heavy `STAGE_XX` strip bars between sections. Every section opens with a clean **tracked uppercase monospace eyebrow** (`TOOLS & ARCHITECTURE`, `WHERE I'VE WORKED`, `PRODUCTION DEEP DIVES`, `WHO I AM`, `BACKGROUND & TRAINING`) in `accent/primary`, bold title right below, and a concise 1-line explanation in `text/muted`.
- **Streamlined Telemetry Footer (`END_OF_PIPELINE`):** Sits directly above the bottom edge of every page with a centered divider (`END_OF_PIPELINE // TELEMETRY_STRIP` on Desktop, `END_OF_PIPELINE` on Mobile) and a compact floating rounded card (`bg/surface`, `border/hairline`):
  - **Desktop:** `● PIPELINE: HEALTHY` · `BUILD: Astro v1.0 · 2026-12-19` · `ACTIVE_THEME: Light (data-stack)` / `Dark (grafana-dark)` + `Email  GitHub  LinkedIn  Resume PDF  dwiky.dev ↑`.
  - **Mobile (`390px`, Slim ~96px Card):** `● HEALTHY · Astro v1.0 (2026-12-19)` / `ACTIVE_THEME: Light (data-stack)` / `Email  GitHub  LinkedIn  Resume PDF  ↑` (omits duplicate `OPEN_TO_ROLES` and merges schema + last build so the footer never feels like another full section).

---

## 2. 3-Route Information Architecture & Navigation (v7 Locked)

`/about` and `/resume` are merged into a lean **3-route sitemap** + 1-click static `/resume.pdf` download so Experience is never duplicated.

| Route | Page Title (`<title>`) | Primary Visitor Goal | Content Max-Width |
| :--- | :--- | :--- | :--- |
| `/` | `Dwiky Erlangga | Senior Data & Backend Engineer` | 5-second positioning (`profile_spec.yaml`), interactive 5-column Core Stack with stage-colored tech icons, `manidev.eu`-style Experience timeline, 4 Case Studies, streamlined Telemetry footer. | `1120px` |
| `/work/[slug]` | `<Case Study Title> | Dwiky Erlangga` | 30-second top summary scan + deep-dive `Sources → Serving` flow, synthetic event trace table, trade-offs, redesign notes. | `880px` |
| `/about` | `About | Dwiky Erlangga` | Profile photo (kept off Home), sanitized contact bar, prominent `Download Resume PDF ↓` button, `Backend → Data` career story & team workflow, `manidev.eu`-style Education timeline (Hacktiv8 Academic Honors + Universitas Trisakti without GPA). | `800px` |
| `/404` | `Page Not Found | Dwiky Erlangga` | Clean recovery back to `/` or `/about`. | `720px` |

### Sticky Global Header & `Light | Dark` Toggle
- **Desktop (`1440px`, Single Sticky Row inside `1120px`, `backdrop-filter: blur(10px)` on header only per `antislop` R-10):**
  - **Left:** 3-node DAG SVG brand icon + monospace `dwiky.dev` (links to `/`).
  - **Center-Right:** 4 primary links (`Stack` -> `/#stack`, `Experience` -> `/#experience`, `Work` -> `/#work`, `About` -> `/about`).
  - **Far Right:** Simple **`Light | Dark`** segmented toggle (`localStorage` persistence; maps to `data-stack` / `grafana-dark`, surfaced in the footer as `ACTIVE_THEME: Light (data-stack)` or `Dark (grafana-dark)`).
- **Mobile (`390px`, Compact 2-Row Zero-Hamburger Header):**
  - **Row 1:** DAG icon + `dwiky.dev` on left; **`Light | Dark`** toggle on right.
  - **Row 2:** `Stack` · `Experience` · `Work` · `About` (`>= 44px` tap height, zero hamburger JS).

### Copy & Privacy Boundaries (Baseline Spec for Engineering)
- **Hero, `profile_spec.yaml`, and Collapsed Tool Inspector Prompt:** Use generic domain terms (`Southeast Asian edutech (45M+ users)` and `e-commerce`) with zero company names above the fold.
- **Experience (Home), Case Study Headers (`/work/[slug]`), and `/about` Career Story:** Real verified company names paired with tracked uppercase category labels (`EDTECH` above `Ruangguru`, `E-COMMERCE` above `Hijup`).
- **Education (`/about`):** `CODING BOOTCAMP` -> `Hacktiv8 Jakarta` (Batch 19, 2018 | Academic Honors) and `UNIVERSITY` -> `Universitas Trisakti` (B.Eng, Electrical Engineering, Computer System Concentration, 2013 - 2017) with **GPA omitted**.

### Home (`/`) Section Structure
1. **Hero (2-Column):**
   - **Left:** `● open_to_roles: true`, `Dwiky Erlangga`, `Senior Data & Backend Engineer`, generic-domain 2-sentence bio, CTA row (`Inspect Stack ↓`, `Download Resume PDF ↓`), and direct Email/GitHub/LinkedIn links.
   - **Right:** Real indented **`profile_spec.yaml`** card with **`Data Engineer | Backend Engineer`** toggle (synced to Core Stack below).
2. **`TOOLS & ARCHITECTURE` / Core Stack:**
   - 5 neutral columns (`01` to `05`) topped with `4px` OKLCH semantic bars (`layer/1..5`).
   - Every tool pill includes its matching **`14x14` stage-colored real tech SVG icon** (all 30 production + extended data-stack SVGs live in `01 Tokens` `47:2` for export).
   - **On-Demand Tool Inspector (Default = Collapsed):**
     - **Desktop (`1440px`):** Single horizontal bar below the 5-column board (`STATE: IDLE` prompt by default).
     - **Mobile (`390px`):** Expands **inline directly beneath the tapped stage card** so mobile visitors never scroll up and down (`01 Tokens` `47:277`).
3. **`WHERE I'VE WORKED` / Experience (`manidev.eu` Timeline + Card Pattern):**
   - Left vertical `1.5px` timeline line with crisp hollow ring nodes (`11px`, `2px` stroke).
   - **Stacked Card Header:** Left side stacks tracked uppercase category (`EDTECH` / `E-COMMERCE`) above compact `16px` company name (`Ruangguru` / `Hijup`) above accent-colored `14px` role title; right side stacks dates (`Aug 2023 → Apr 2025`) above location (`Jakarta, Indonesia`).
   - **Accordion Behavior:** Clicking a card expands it (clean hairline divider -> 1-line summary -> `▸` bullets -> monochrome stack chips) and collapses others. Role #1 expanded by default; #2-#4 cleanly collapsed.
   - Same exact timeline + stacked card design is reused for **Education** on `/about`.
4. **`PRODUCTION DEEP DIVES` / Selected Work:**
   - 2x2 Desktop grid (stacked on Mobile) of all 4 verified case studies with color-coded flow strips, emerald metric pills, and `Read full case study →` CTA.
5. **`END_OF_PIPELINE` / Streamlined Telemetry Footer:**
   - Compact floating rounded card across all 3 pages.

---

## 3. Design Tokens (2-Mode Figma Variables & Tailwind v4 Mapping)

### A. 2-Theme Color System + 5 OKLCH-Balanced Semantic Layer Colors

| Token Name | `data-stack` (Light) | `grafana-dark` (Dark) | Role (60-30-10 Rule) |
| :--- | :--- | :--- | :--- |
| `bg/canvas` | `#F8FAFC` | `#0B0E14` | 60% Dominant neutral page background |
| `bg/surface` | `#FFFFFF` | `#131822` | 30% Neutral card surface (always desaturated) |
| `bg/alt` | `#F1F5F9` | `#1B2230` | 30% Recessed headers, code bars, tool chips |
| `dot/grid` | `#CBD5E1` | `#232B3A` | Subtle `24px` engineering dot-grid canvas |
| `border/hairline` | `#CBD5E1` | `#232B3A` | Non-interactive card/section dividers |
| `border/interactive` | `#64748B` | `#64748B` | Interactive button/pill edges (`>= 3.74:1`) |
| `text/primary` | `#0F172A` | `#E2E8F0` | Headings, YAML values, primary copy (`>= 15.6:1`) |
| `text/secondary` | `#334155` | `#CBD5E1` | Descriptions, bullet copy (`>= 9.9:1`) |
| `text/muted` | `#475569` | `#94A3B8` | Dates, telemetry keys, captions (`>= 6.2:1`) |
| `accent/primary` | `#0369A1` | `#38BDF8` | Primary CTA fill, active tab, links, focus ring |
| `accent/on-primary` | `#FFFFFF` | `#0B0E14` | Label ink on primary CTA (`>= 5.93:1`) |
| `status/ok` | `#047857` | `#34D399` | Healthy status dot, verified metric text |
| `status/ok-tint` | `#ECFDF5` | `#0D2B24` | Metric badge & availability pill tint |
| `layer/1` (Sky) | `#0369A1` | `#38BDF8` | Ingest, Streaming & APIs |
| `layer/2` (Indigo) | `#4338CA` | `#A5B4FC` | Storage, Databases & Lakehouse |
| `layer/3` (Amber) | `#9A4607` | `#FBBF24` | Languages, Search & Compute |
| `layer/4` (Emerald) | `#047857` | `#34D399` | Orchestration, dbt & FinOps |
| `layer/5` (Rose) | `#BE123C` | `#FB7185` | Infra, Cloud & Delivery |

#### Verified WCAG 2.2 AA Contrast Audit
- Primary / Secondary / Muted text across both themes: **`6.21:1` to `17.06:1`** (PASS).
- Primary CTA ink (`accent/on-primary` on `accent/primary`): **`5.93:1`** (Light), **`9.02:1`** (Dark) (PASS).
- All 5 OKLCH semantic layer colors on neutral cards: **`5.02:1` to `7.90:1`** (Light) / **`6.60:1` to `10.65:1`** (Dark) (PASS).
- Interactive borders (`border/interactive`): **`4.55:1`** Light / **`3.74:1`** Dark (WCAG 1.4.11 `>= 3.0:1` PASS).

### B. Typography, Spacing & Radius
- **Fonts:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`) + `IBM Plex Mono` (`400`, `500`, `600`, `700`).
- **Spacing (`Spacing` Collection):** `4, 8, 12, 16, 24, 32, 48, 64, 80`.
- **Radius (`Radius` Collection):** `4px` (`sm`), `6px` (`md`), `10px` (`lg`), `12px` (telemetry footer).

---

## 4. Role Reasoning Blocks (Phase 2 Decisions)

### Role Reasoning (Senior UI/UX Designer - Clean Eyebrow Headers, `manidev.eu` Cards & Compact Telemetry Footer)
- **Mental Model Applied:** Visual hierarchy without chrome bloat (*Refactoring UI*, Ch. 1-2) and scannable progressive disclosure (*Don't Make Me Think*, Ch. 2-3; *Laws of UX*, Ch. 4 Hick's Law).
- **Options & Trade-Offs:**
  - **Option A (Approved):** Replace heavy `STAGE_XX` strip bars with tracked uppercase eyebrow + bold title + 1-line subtitle headers; adopt the `manidev.eu` stacked timeline card for both Experience and Education (category above compact company name above accent role, right-aligned dates/location, hairline body divider when expanded); trim the footer to `HEALTHY`, merged `BUILD: Astro v1.0 · 2026-12-19`, and `ACTIVE_THEME: Light (data-stack)`. Keeps the pipeline personality subtle and sharp while dramatically improving readability on Mobile `390px`.
  - **Option B (Rejected):** Heavy full-width `STAGE_XX` dividers between every section and a tall 6-field footer on Mobile. Downside: made every section feel mechanically boxed-in and turned the mobile footer into another full-height page block.
- **Grounded Citation:** *Refactoring UI* Ch. 1 (*Start with a Feature, Not a Layout*) & Ch. 2 (*Hierarchy is Everything*); *Don't Make Me Think* Ch. 2-3 (*We Scan*, *Omit Needless Words*) & Ch. 10 (*Mobile Usability*); *Laws of UX* Ch. 4 (*Hick's Law*) & Ch. 7 (*Aesthetic-Usability Effect*).

### Role Reasoning (Senior UI/UX Designer - 30-Icon Exportable Tech Stack SVG Library)
- **Mental Model Applied:** Recognition over recall (*Laws of UX*, Ch. 2 Jakob's Law & Ch. 3 Miller's Law) and reusable design-to-engineering handoff (*Refactoring UI*, Ch. 5).
- **Options & Trade-Offs:**
  - **Option A (Approved):** Provide a 30-icon vector SVG library on `01 Tokens` (`47:2`) covering all current production tools plus Dwiky's broader data engineering stack (`DuckDB`, `PostgreSQL`, `Spark`, `Airflow`, `dbt`, `Iceberg`, `Terraform`, `Grafana`), with every vector stroke bound to `layer/1..5`. Engineers export crisp SVGs directly from Figma while the live Home board strictly displays verified production tools.
  - **Option B (Rejected):** Generic abstract category icons only or unstyled multi-brand colored PNGs. Downside: generic icons lose instant technical recognition, while raw mismatched brand PNGs break the 60-30-10 OKLCH brightness balance.
- **Grounded Citation:** *Refactoring UI* Ch. 5 (*Use Perceived Brightness to Your Advantage*); *Laws of UX* Ch. 2 (*Jakob's Law*) & Ch. 3 (*Miller's Law*); `antislop` R-29, R-37.

---

## 5. Component Inventory & Exportable 30-Icon Tech Stack Kit

| # | Component / Asset Kit | Semantic HTML | Key Behavior & States |
| :--- | :--- | :--- | :--- |
| 1 | `SiteHeader` | `<header><nav>` | Sticky blurred header (`1120px`), DAG SVG brand mark `dwiky.dev`, 4 nav links (`Stack`, `Experience`, `Work`, `About`) + `Light \| Dark` segmented toggle. |
| 2 | `SectionHeader` | `<header>` | Tracked uppercase monospace eyebrow (`accent/primary`) + bold section title + concise 1-line subtitle (`text/muted`). |
| 3 | `ProfileSpecYaml` | `<aside>` + `role="tablist"` | Real indented syntax-colored YAML (`Data Engineer \| Backend Engineer` toggle synced to Core Stack; generic domain copy). |
| 4 | `TechStackIconLibrary` | Inline `<svg>` | 30 custom `20x20` vector icons on `01 Tokens` (`47:2`) bound to `layer/1..5`: Kafka, Maxwell CDC, Pub/Sub, Beam, gRPC, GraphQL/Kong, DuckDB, BigQuery, ClickHouse, MySQL, PostgreSQL, Iceberg/Parquet, Go, Python/sqlglot, Elasticsearch, Spark, Redis, Neo4j, Airflow, dbt, Argo, Azkaban, FinOps, Grafana, Kubernetes, Docker, GCP, Tencent Cloud, Terraform, GitHub Actions. |
| 5 | `StackPipelineBoard` & `ToolInspector` | `<section>`, `<aside aria-live="polite">` | 5 neutral stage columns with `4px` OKLCH layer bars + `14x14` stage-colored tech icons inside clickable pills. Default collapsed; Desktop expands below row; Mobile expands inline directly beneath tapped stage (`47:277`). |
| 6 | `TimelineAccordionCard` | `<details><summary>` | `manidev.eu`-inspired vertical timeline rail (hollow rings) + stacked card (`CATEGORY` -> Company -> Accent Role; right-aligned Dates + Location; hairline body divider + `▸` bullets + stack chips when expanded). Shared by **Experience** (Home) and **Education** (`/about`). |
| 7 | `CaseStudyCard` | `<article>` | Color-coded flow strip + verified emerald metric pills + `Read full case study →` CTA to `/work/[slug]`. |
| 8 | `TelemetryFooter` | `<footer>` | Compact floating rounded card under `END_OF_PIPELINE` divider (`● PIPELINE: HEALTHY`, `BUILD: Astro v1.0 · 2026-12-19`, `ACTIVE_THEME: Light (data-stack)` / `Dark (grafana-dark)`, direct links + `↑`). |
| 9 | `AboutProfileCard` | `<section>` | Clean `DE` monogram avatar (`168x168` / `120x120`, with `photoSrc` seam ready for a future headshot) on `/about`, sanitized contact bar, prominent `Download Resume PDF ↓` button. |

---

## 6. Built Figma Architecture & Node Map (v7 Final Synced)

All pages in [Personal Website (v1)](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=0-1) are bound to live Figma Variable Collections (`Colors` with 2 modes: `data-stack`, `grafana-dark`; `Spacing`; `Radius`) and 15 Text Styles (`Plus Jakarta Sans` + `IBM Plex Mono`).

### Page 1: `01 Tokens` (`0:1`)
| Frame / Asset Kit | Dimensions | Node ID | Direct Figma Link |
| :--- | :--- | :--- | :--- |
| `Tokens - data-stack (Light)` | `620 x 536` | `41:2` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=41-2) |
| `Tokens - grafana-dark (Dark)` | `620 x 536` | `41:96` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=41-96) |
| `Tech Stack Icon Library (30 Exportable SVGs)` | `840 x 1188` | `47:2` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=47-2) |
| `Tool Inspector Specs (Desktop + Mobile Inline)` | `620 x 623` | `47:277` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=47-277) |

### Page 2: `02 Desktop 1440` (`12:2`)
| Frame | Dimensions | Node ID | Direct Figma Link |
| :--- | :--- | :--- | :--- |
| `Home - 1440 (data-stack)` | `1440 x 3009` | `48:2` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=48-2) |
| `Home - 1440 (grafana-dark)` | `1440 x 3009` | `48:462` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=48-462) |
| `CaseStudy - 1440` | `1440 x 2067` | `49:2` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=49-2) |
| `About - 1440` (merged About + Resume PDF) | `1440 x 1781` | `49:150` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=49-150) |

### Page 3: `03 Mobile 390` (`12:3`)
| Frame | Dimensions | Node ID | Direct Figma Link |
| :--- | :--- | :--- | :--- |
| `Home - 390 (data-stack)` | `390 x 4676` | `50:2` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=50-2) |
| `Home - 390 (grafana-dark)` | `390 x 4676` | `50:416` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=50-416) |
| `CaseStudy - 390` | `390 x 1284` | `51:2` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=51-2) |
| `About - 390` (merged About + Resume PDF) | `390 x 1557` | `51:89` | [Open in Figma](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=51-89) |

---

## 7. Antislop Delivery Gate (Design Spec Check)

- `R-02 PASS`: Zero em dashes anywhere in `DESIGN.md` or UI copy.
- `R-03 / R-32 / R-39 PASS`: Mobile `390px` compact 2-row nav (`>= 44px` tap targets), inline-under-stage Mobile Core Stack tool drawer, slim ~96px mobile footer, keyboard-operable controls, visible focus rings across both themes.
- `R-07 / R-29 / R-37 PASS`: Dotted engineering canvas and 5 OKLCH-balanced semantic layer colors strictly budgeted to 60-30-10 with written rationale.
- `R-17 / R-18 / R-23 / R-36 / R-38 PASS`: 100% verified metrics and dates synced across docs, generic domain copy above the fold, GPA omitted, clean `DE` monogram avatar on `/about` (with `photoSrc` seam ready for a future headshot).
- `R-25 / R-34 PASS`: All color pairings across `data-stack`, `grafana-dark`, and `layer/1..5` verified against WCAG 2.2 AA.
