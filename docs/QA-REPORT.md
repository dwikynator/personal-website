# Phase 5 Independent QA Report (`dwiky.dev`)

> **Date:** 2026-12-19
> **Auditor Role:** Independent QA Engineer (did not author the v1 build)
> **Build Gate:** `npm run verify` (`astro check` + `tsc --noEmit` + `biome check .` + `astro build`) — **PASS (exit 0, 0 errors, 0 warnings)**
> **Viewports & Themes Tested:** Desktop (`1440×900`), Mobile (`390×844`) · Light (`data-stack`), Dark (`grafana-dark`)
> **Routes Covered:** `/`, `/work/multi-cloud-cdc-migration`, `/work/clickhouse-vs-bigquery-evaluation`, `/work/platform-finops-compute-scheduling`, `/work/multi-country-league-ranking`, `/about`, `/404`
> **Antislop Audit Mode:** `after` (UI, copywriting, human/a11y, and code comments)
> **Status:** **QA SIGN-OFF — GO for Phase 6 Release** (`QA-01` through `QA-15` independently verified fixed across commits `a71c8e1` and `3b55658`, 2026-12-19; 0 P0 / 0 P1 / 0 P2 open defects, 0 regressions).

---

## 1. Executive Summary & Scorecard (Initial Audit Baseline)

> *Note: Sections 1 to 5 record the initial pre-remediation audit snapshot. See Section 6 below for the verified fixes applied to all 14 findings.*

The production static build is fast, clean, and confidentiality-safe: **zero JS frameworks**, **0 B external JS**, **2,295 B inline JS on `/`**, **100 / 100 / 100 / 100** across all six Lighthouse runs (Desktop and Mobile), **zero horizontal overflow**, **zero console/network errors**, and **100% WCAG 2.2 AA pass** on every text/background token pairing in both themes.

Before public launch, **1 P0 Blocker**, **4 P1 High**, and **9 P2 Polish** items were identified for client triage.

| Check Area | Target | Measured Result | Status |
| :--- | :--- | :--- | :--- |
| `npm run verify` | Exit 0, 0 warnings | 30 Astro/TS files, 16 Biome files, 7 static routes built in 304ms | PASS |
| JS Framework Payload | `0 KB` | `0 B` (`react`, `alpine`, `jquery`, `gsap`, `framer`, `svelte`, `vue`, `duckdb` all absent) | PASS |
| Inline Vanilla JS Budget | `<= 2.5 KB` (`2,560 B`) | `2,295 B` on `/` (`209 B` theme init + `1,589 B` stack controls + `497 B` theme toggle); `706 B` on all other routes | PASS |
| External JS Chunks | `0 B` | `0 B` | PASS |
| Total `dist/` Size | Lean static site | `983,009 B` across 64 files (includes `249,035 B` `resume.pdf` + 52 self-hosted font files) | PASS |
| Lighthouse (Mobile & Desktop) | `>= 95` all 4 categories | **100 / 100 / 100 / 100** on all 6 runs (details below) | PASS |
| WCAG 2.2 AA Text Contrast | `>= 4.5:1` normal text | All 33 pairings/theme PASS (`4.58:1` to `17.85:1` Light; `5.90:1` to `15.67:1` Dark) | PASS (note QA-12) |
| WCAG 2.2 AA Non-Text Contrast | `>= 3.0:1` interactive/focus | `border-interactive`: `4.34:1–4.76:1` Light, `3.35:1–4.06:1` Dark; focus ring: `5.42:1–9.02:1` | PASS |
| Horizontal Overflow | `scrollWidth <= innerWidth` | `0` overflow on all 7 routes at `1440×900` and `390×844` | PASS |
| Console & Network Errors | `0` errors | `0` console errors, `0` page errors, `0` HTTP `>= 400` asset failures | PASS |
| Mobile Tap Targets (`>= 44×44px`) | All controls pass | 4 controls `< 44px` wide (`Stack`, `Work`, `About`, footer `Email`) | **FAIL (QA-02)** |
| Social Sharing (`og:image`) | Complete OG/Twitter cards | `og:image` / `twitter:image` missing on all routes | **FAIL (QA-03)** |
| Launch Placeholder Check | Zero placeholder text | `/about` renders visible `[CLIENT PHOTO]` / `168x168 slot` | **FAIL (QA-01)** |
| Resume PDF Sanitization | Zero private/internal data | Clean (no phone, GPA, target countries, local paths, or internal names); 3 pages | **PASS / QA-04** |

---

## 2. Production Bundle, Lighthouse & Technical SEO Evidence

### A. Bundle Breakdown (`dist/`)
- **HTML (raw / gzip):** `/` `91,645 B` (`14,127 B` gz; includes 29 inline SVGs totaling `13,867 B` and 20 `data-usage` inspector attributes totaling `3,138 B`), `/work/multi-cloud-cdc-migration` `26,040 B` (`5,859 B` gz), `/work/clickhouse-vs-bigquery-evaluation` `22,500 B` (`5,259 B` gz), `/work/multi-country-league-ranking` `22,450 B` (`5,212 B` gz), `/work/platform-finops-compute-scheduling` `21,816 B` (`5,057 B` gz), `/about` `20,879 B` (`4,886 B` gz), `/404` `9,353 B` (`2,684 B` gz).
- **CSS:** `_astro/BaseLayout.CspMF2DK.css` `43,252 B` raw (`10,446 B` gz).
- **JS:** `0 B` external; inline `2,295 B` on `/`, `706 B` on all other routes.
- **Static Assets:** `public/favicon.svg` `470 B` (`271 B` gz), `public/robots.txt` `69 B`, `sitemap-index.xml` `180 B`, `sitemap-0.xml` `724 B`, `resume.pdf` `249,035 B`.
- **Self-Hosted Fonts:** 52 files in `dist/_astro/` (`Plus Jakarta Sans` variable `.woff2` + `IBM Plex Mono` weights 400–700 across `.woff2`/`.woff` and multiple language subsets). No external font CDN calls.

### B. Lighthouse Audits (Headless Chrome via Production Preview)

| Route & Profile | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | Speed Index | Insights Flagged |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `/` (Mobile) | **100** | **100** | **100** | **100** | 0.8s | 0.8s | 0ms | 0 | 1.1s | Render-blocking CSS (`~110ms`), network dependency tree |
| `/` (Desktop) | **100** | **100** | **100** | **100** | 0.2s | 0.2s | 0ms | 0.002 | 0.2s | Render-blocking CSS, network dependency tree |
| `/work/multi-cloud-cdc-migration` (Mobile) | **100** | **100** | **100** | **100** | 0.8s | 0.8s | 0ms | 0 | 0.8s | Render-blocking CSS (`~100ms`), network dependency tree |
| `/work/multi-cloud-cdc-migration` (Desktop) | **100** | **100** | **100** | **100** | 0.2s | 0.2s | 0ms | 0 | 0.2s | Render-blocking CSS, network dependency tree |
| `/about` (Mobile) | **100** | **100** | **100** | **100** | 0.8s | 0.8s | 0ms | 0 | 0.8s | Render-blocking CSS (`~110ms`), network dependency tree |
| `/about` (Desktop) | **100** | **100** | **100** | **100** | 0.2s | 0.2s | 0ms | 0 | 0.2s | Render-blocking CSS, network dependency tree |

### C. Technical SEO & Metadata Audit
- `<html lang="en">`: PASS on all 7 pages.
- Viewport meta: no `user-scalable=no` or `maximum-scale=1` on any page (PASS).
- Unique `<title>` & `<meta name="description">`: PASS on all 7 pages (`39–147` chars).
- Heading order: `/` `[1,2,3x5,2,3x4,2,3x4]`, `/about` `[1,2,2,2,3,3]`, `/work/*` `[1,2,2,2(,2)]`, `/404` `[1]` — zero skipped levels (PASS).
- Canonical URLs & Sitemap: `sitemap-0.xml` lists all 6 indexable URLs with trailing slashes matching `<link rel="canonical">` and `og:url` exactly; `/404` is excluded from `sitemap-0.xml` and has `<meta name="robots" content="noindex">` (PASS).
- `robots.txt`: `Allow: /` + `Sitemap: https://dwiky.dev/sitemap-index.xml` (PASS).
- `og:image` / `twitter:image`: **MISSING** on all routes (see **QA-03**).

### D. Confidentiality, Privacy & Fact-Accuracy Audit
- Employer sanitization (`PRD.md` §7A): Zero internal service, repo, proxy, or billing-project names; zero port ranges or commit-share percentages; Case Study #1 table explicitly labeled *"Illustrative sample data only"* (PASS).
- Personal privacy (`PRD.md` §7B): Zero phone numbers, street addresses, GPA values, target job-search countries, or local filesystem paths in `src/` or `public/resume.pdf` (PASS).
- Above-the-fold copy on `/`: Uses generic domain wording (`Southeast Asian edutech (45M+ users) and e-commerce`) with zero employer names (PASS).
- Fact parity (`PRD.md` §7C): `~40-80 TB` compressed (`~250-450 TB` logical) and `1,153` active scheduled batch ETL models match across `src/domain/`, case studies, and `public/resume.pdf` (PASS).
- Antislop copywriting & code comments: Zero em dashes (`—`), en dashes (`–`), or AI marketing buzzwords in `src/`; zero `outline: none`/`0`; `backdrop-blur` restricted to `SiteHeader` only (R-10); dot grid rationale documented in `docs/DESIGN.md` (R-07); comments in `tokens.css`, `global.css`, and `types.ts` are brief and explain intent (PASS).

---

## 3. Findings (Grouped by Severity)

### P0 Blocker

#### QA-01: Literal `[CLIENT PHOTO]` / `168x168 slot` placeholder visible on `/about`
- **Where:** `src/pages/about.astro:26-29`, `src/components/about/AboutProfileCard.astro:15-40`
- **Evidence:** Live browser inspection at both `1440×900` and `390×844` confirmed `/about` renders visible wireframe text `[CLIENT PHOTO]` and `168x168 slot` inside the `DE` avatar box because `photoSrc` is not passed.
- **Standard Violated:** `antislop` **R-23 / R-38** (Hard Gate — real assets or explicit decision before launch; never ship wireframe slot text publicly), `docs/PRD.md` §1 Principle 3 (*Ship complete, never "Coming Soon"*).
- **Recommended Fix:** Either supply a real square headshot (`public/avatar.webp` or `src/assets/` optimized via Astro `<Image>` with `width="168" height="168"`), **or** remove the `[CLIENT PHOTO]` and `168x168 slot` labels so `/about` intentionally displays a crisp `DE` monogram avatar until a photo is ready.

---

### P1 High

#### QA-02: Four mobile (`390×844`) tap targets are narrower than `44px`
- **Where:** `src/components/layout/SiteHeader.astro:51-64`, `src/components/layout/TelemetryFooter.astro:75-85`
- **Evidence:** Measured effective clickable bounds on `390×844` (none have horizontal `::after` expansion):
  - Header nav `Stack`: `38.78 × 44px`
  - Header nav `Work`: `35.28 × 44px`
  - Header nav `About`: `41.59 × 44px`
  - Footer link `Email`: `37.20 × 44px`
  *(Note: `Light`/`Dark` and `Data`/`Backend` pass via `::after` vertical insets: `59.20×46.80`, `51.77×46.80`, `47.77×46.80`, `70.09×46.80`.)*
- **Standard Violated:** `antislop` **R-03** (Hard Gate — minimum `44px` tap target), *Laws of UX* Ch. 2 (*Fitts's Law* — `44×44 CSS px` WCAG minimum touch target), `docs/DESIGN.md` §2/§7.
- **Recommended Fix:** Add `min-w-[44px] justify-center` (or `px-1.5` plus horizontal `::after` hit-area expansion on mobile) to the header row 2 nav links and footer links so every mobile interactive target meets `>= 44×44px`.

#### QA-03: Missing `og:image` and `twitter:image` social preview metadata
- **Where:** `src/layouts/BaseLayout.astro:47-55`
- **Evidence:** Every built page outputs `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, and `twitter:card="summary"`, but omits `og:image`, `og:image:alt`, and `twitter:image`.
- **Standard Violated:** Social preview best practices for recruiter sharing (`docs/PRD.md` §1 business objective: converting LinkedIn/resume clicks); Phase 5 technical SEO checklist.
- **Recommended Fix:** Create a clean static `public/og-image.png` (`1200×630` matching the `data-stack` or `grafana-dark` brand identity), wire `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`, and `twitter:image` in `BaseLayout.astro`, and upgrade `twitter:card` to `summary_large_image`.

#### QA-04: `public/resume.pdf` spans 3 pages with sparse page 1 pagination
- **Where:** `public/resume.pdf` (`249,035 B`)
- **Evidence:** PDFKit text extraction showed **3 pages**: Page 1 (`1,390` chars), Page 2 (`3,455` chars), Page 3 (`1,954` chars). Total extracted text is `6,802` chars. All privacy/sanitization checks passed (zero phone, GPA, target job-search countries, local paths, or internal identifiers).
- **Standard Violated:** Recruiter scannability (*Don't Make Me Think* Ch. 2 — *We Scan*; `docs/PRD.md` §2 — 15–30s technical recruiter qualification).
- **Recommended Fix:** Tighten print margins/spacing so the resume PDF renders as a crisp, balanced **2-page PDF** (or confirm whether the current 3-page layout is intentional before launch).

#### QA-05: `<h3>` heading nested inside `<summary>` flattens heading semantics in some screen readers
- **Where:** `src/components/shared/TimelineAccordionCard.astro:62-70`
- **Evidence:** Both Experience (`/`) and Education (`/about`) render `<h3>` inside `<summary>`. Because `<summary>` maps to an interactive `button` role, several screen reader + browser combinations strip child heading semantics inside button labels.
- **Standard Violated:** *Inclusive Components* Ch. 8 (*Collapsible Sections* — place `<button aria-expanded>` inside the heading, never the heading inside the button); `antislop` **R-39** (Hard Gate — accessible semantics).
- **Recommended Fix:** Evaluate converting `<details>/<summary>` to a heading-wrapped disclosure (`<h3><button aria-expanded>...</button></h3>`, keeping the JS tiny within the `2.5 KB` budget) or keeping zero-JS `<details>` only if the heading is placed outside `<summary>` or accepted as a conscious zero-JS trade-off (documented with assistive-tech testing).

---

### P2 Polish

#### QA-06: Missing `Previous:` link on Case Studies #2 and #3
- **Where:** `src/pages/work/[slug].astro:213-231`
- **Evidence:** Case 01 renders `All Case Studies` + `Next:`; Case 02 and Case 03 render `All Case Studies` + `Next:` only (omitting `Previous:`); Case 04 renders `All Case Studies` + `Previous:`.
- **Standard Violated:** Navigation consistency (*Don't Make Me Think* Ch. 6 — predictable local navigation).
- **Recommended Fix:** Render `Previous:` alongside `Next:` on middle case studies so readers can step backward without returning to `/#work`.

#### QA-07: Mobile `profile_spec.yaml` height shifts by `16.80px` on tab toggle
- **Where:** `src/components/home/ProfileSpecYaml.astro:44`
- **Evidence:** Desktop height is rock-solid (`400.95px` Data vs `400.95px` Backend — `0.00px` jump). Mobile `390×844` shifts from `510.33px` (Data) to `527.13px` (Backend) — a `16.80px` jump due to a single wrapped line exceeding `min-h-[348px]`.
- **Standard Violated:** `antislop` **C-4** (Resilience across breakpoints/states) and visual stability during interaction.
- **Recommended Fix:** Increase mobile panel min-height to match the taller panel or shorten the wrapping line inside `Backend Engineer` YAML copy slightly so both tabs share identical height.

#### QA-08: `tabindex="0"` on non-interactive `<div role="tabpanel">`
- **Where:** `src/components/home/ProfileSpecYaml.astro:49`
- **Evidence:** The active YAML panel has no interactive descendants, yet carries `tabindex="0"`, creating an extra focus stop on a read-only code block.
- **Standard Violated:** *Inclusive Components* Ch. 7 (*Tabbed Interfaces* — cautions against focusable non-interactive tabpanels under VoiceOver / WCAG 2.4.3).
- **Recommended Fix:** Remove `tabindex="0"` from `role="tabpanel"` (or confirm screen-reader reading order directly).

#### QA-09: Render-blocking CSS & font dependency chain insight in Lighthouse
- **Where:** `astro.config.mjs`, `src/layouts/BaseLayout.astro`
- **Evidence:** All 6 Lighthouse runs scored **100** Performance, but flagged `_astro/BaseLayout.CspMF2DK.css` (`43.25 KB` raw / `10.45 KB` gz) under `render-blocking-insight` (`~100–110ms` simulated mobile savings) and `network-dependency-tree-insight` (font files discovered after CSS download).
- **Standard Violated:** Lighthouse performance insights (non-blocking optimization opportunities; `antislop` **R-40**).
- **Recommended Fix:** Optionally test `build: { inlineStylesheets: "always" }` in `astro.config.mjs` (eliminates 1 blocking round-trip on first visit; trade-off: slightly larger per-page HTML vs. cached shared stylesheet across pages) and/or `<link rel="preload" as="font" type="font/woff2" crossorigin>` for `plus-jakarta-sans-latin` and `ibm-plex-mono-latin-400`.

#### QA-10: Hero CTA verb `"Explore Stack"` triggers `antislop` R-15 pattern check
- **Where:** `src/domain/profile.ts:34`
- **Evidence:** Button copy reads `"Explore Stack"` (while `"Explore"` is listed in `antislop` **R-15** generic CTA verbs, it does name the concrete destination `Stack`).
- **Standard Violated:** `antislop` **R-15** (Quality Lock — specific action verbs over generic `"Explore"`).
- **Recommended Fix:** Optionally change to `"Inspect Stack"` or `"View Core Stack"` (also keep `docs/DESIGN.md` in sync if changed).

#### QA-11: Mobile footer height is `159.39px` vs. `~96px` target in `DESIGN.md`
- **Where:** `src/components/layout/TelemetryFooter.astro:26-96`
- **Evidence:** At `390×844`, the rendered `<footer>` element measures `159.39px` tall (including outer `pt-1 pb-7`, `END_OF_PIPELINE` divider with `mb-3`, 2 telemetry lines, and `44px` link strip).
- **Standard Violated:** `docs/DESIGN.md` §1 (*Slim ~96px Card* mobile target).
- **Recommended Fix:** Tighten vertical margins slightly around the `END_OF_PIPELINE` divider and telemetry card padding on mobile if a tighter silhouette is desired, while preserving `>= 44px` link height.

#### QA-12: Tight WCAG 2.2 AA contrast headroom on Light `--layer-3` over `--bg-alt`
- **Where:** `src/styles/tokens.css:28`, `src/components/work/PipelineWalkthroughStatic.astro:39`, `src/components/home/StackPipelineBoard.astro:90`
- **Evidence:** Light `--layer-3` (`#b45309`) on `--bg-alt` (`#f1f5f9`) measures **`4.58:1`** (PASS `>= 4.5:1`, but only `0.08:1` margin). All other pairings exceed `5.01:1`.
- **Standard Violated:** Defensive contrast hygiene (`antislop` **R-25**; *Inclusive Components* / WCAG 2.2 AA 1.4.3).
- **Recommended Fix:** Slightly deepen Light `--layer-3` (e.g., `#9a4607` or `#a14a07`) for comfortable AA margin across subpixel rendering and display profiles.

#### QA-13: Unused font subsets and legacy `.woff` files in `dist/_astro/`
- **Where:** `src/styles/global.css:1-5`, `dist/_astro/`
- **Evidence:** Importing `@fontsource/ibm-plex-mono/{400..700}.css` emits 52 font files (`cyrillic`, `cyrillic-ext`, `vietnamese`, `symbols2`, and legacy `.woff` fallbacks) in `dist/_astro/`. Runtime browsers only download needed `.woff2` subsets, so Lighthouse stays 100, but repo/deploy artifact size is larger than necessary.
- **Standard Violated:** Zero-bloat artifact hygiene (`docs/PRD.md` §1 Principle 4).
- **Recommended Fix:** Import only `latin` `.woff2` subsets (e.g., `@fontsource/ibm-plex-mono/latin-400.css`, or `plus-jakarta-sans` Latin only) if non-Latin glyphs are unused.

#### QA-14: Interactive `<details>` accordion cards use low-contrast `border-hairline` at rest
- **Where:** `src/components/shared/TimelineAccordionCard.astro:60`
- **Evidence:** At rest, the clickable `<details>` card uses `border-hairline` (`1.48:1` Light / `1.25:1` Dark) and switches to `border-interactive` only on `:hover`. Chevron icon + card contrast make it usable, but touch devices without hover do not see the higher-contrast boundary.
- **Standard Violated:** `antislop-human` (*Non-Text Contrast*, WCAG 1.4.11 nuance).
- **Recommended Fix:** Keep the clean neutral card border (if matching `manidev.eu` restraint) **or** apply a subtle stronger border on the disclosure chevron button / card edge.

---

## 4. Element-by-Element Click-Through Evidence (`antislop` R-35)

All checks executed via live browser automation against `http://127.0.0.1:4321` (static production build):

| Element / Flow | Tested Action | Observed Result | Status |
| :--- | :--- | :--- | :---: |
| Skip Link | First `Tab` on `/` | `.skip-link:focus-visible` appears at `(12, 12)` (`168×32.8px`) in Light & Dark | PASS |
| Header Nav Links | `dwiky.dev`, `Stack`, `Experience`, `Work`, `About` | Navigate cleanly; `#stack`, `#experience`, `#work` land at `Y≈102.5–103px` below `65.8px` sticky header (zero overlap) | PASS |
| Theme Toggle | `Light` ↔ `Dark` + `page.reload()` | Updates `html[data-theme]`, syncs footer `ACTIVE_THEME`, persists via `localStorage` (`dwiky-theme`) | PASS |
| Hero CTAs & Links | `Explore Stack`, `Download Resume PDF`, Email/GitHub/LinkedIn | Scroll to `#stack`; `/resume.pdf` returns HTTP 200 (`249,035 B`); contact `href`s valid | PASS |
| `profile_spec.yaml` Tabs | Click + `ArrowRight`/`ArrowLeft`/`Home`/`End` | Moves focus & selection together, toggles `html[data-role]`, syncs Core Stack subtitle & pill styles | PASS |
| Tool Inspector (Desktop) | Click `Maxwell CDC` → `Escape` / `Close` | Opens `1120×108.8px` bar below grid; `Escape` and `Close` return to `STATE: IDLE` and restore focus to pill | PASS |
| Tool Inspector (Mobile) | Tap `BigQuery` in Stage 02 → `Close` | Drawer opens inline below Stage 02 (`stage02Y: 367.6`, `drawerY: 555`, `stage03Y: 721`); closes cleanly | PASS |
| Experience Accordion | Click Role #2; `Enter`/`Space` on Role #3 | Role #1 open initially; mutually exclusive `<details name="experience-timeline">` works with click & keyboard | PASS |
| Selected Work Cards | Click all 4 cards | Each opens `/work/[slug]` with HTTP 200 and zero console errors | PASS |
| Case Study Navigation | `Back to Selected Work`, `All Case Studies`, `Next`/`Previous` | All links resolve; Case #2 & #3 omit `Previous:` (**QA-06**) | PASS / QA-06 |
| Event Trace Table (Mobile) | Horizontal scroll on `/work/multi-cloud-cdc-migration` | `779.87px` table scrolls inside `313px` `role="region"` wrapper with zero page overflow | PASS |
| `/about` Page | Contact bar, Resume PDF, Education `<details>` | Both Education cards open by default & toggle cleanly; `[CLIENT PHOTO]` visible (**QA-01**) | PASS / QA-01 |
| `/404` Recovery Links | `Back to Home`, `About & Resume` | Navigate cleanly to `/` and `/about`; zero asset failures | PASS |
| Footer Links & `#top` | Email, GitHub, LinkedIn, Resume PDF, `↑` | All `href`s valid; `#top` returns viewport smoothly to `h1` at `Y=176.88px` | PASS |
| Keyboard Focus Rings | `Tab` traversal in Light & Dark | `2px solid` `#0369a1` (Light) / `#38bdf8` (Dark) with `2px` offset clearly visible | PASS |

---

## 5. Role Reasoning Block

### Role Reasoning (Independent QA Engineer)
- **Mental Model Applied:** Defect Severity Triage (P0 launch blockers / P1 high-impact UX, a11y & social defects / P2 polish), Krug's Trunk Test, Fitts's Law, and Inclusive Components progressive enhancement.
- **Options & Trade-Offs:**
  - **Option A (Recommended):** Fix **QA-01** (replace `[CLIENT PHOTO]` slot with real photo or clean `DE` monogram), **QA-02** (`>= 44×44px` mobile tap targets), **QA-03** (`og:image` + `summary_large_image`), **QA-04** (tighten `resume.pdf` to 2 balanced pages), and **QA-06** (`Previous:` links on middle case studies) before Phase 6 release, plus optionally apply low-risk P2 items (**QA-07**, **QA-08**, **QA-12**). Leaves v1 strictly zero-framework and well within the `<= 2.5 KB` JS budget.
  - **Option B (Rejected):** Launch as-is because Lighthouse scored 100/100/100/100. Concrete downside: Lighthouse does not catch visible placeholder text (`[CLIENT PHOTO]`), missing `og:image` previews on LinkedIn, awkward 3-page PDF pagination, `< 44px`-wide header/footer links in a horizontal flex row, or `<summary>` heading-flattening semantics.
- **Grounded Citation:** `antislop` R-03, R-15, R-23, R-25, R-35, R-38, R-39, R-40; WCAG 2.2 AA (1.4.3, 1.4.11, 2.4.3, 2.5.8); *Don't Make Me Think* Ch. 2 & Ch. 6 (*Trunk Test*); *Inclusive Components* Ch. 7 (*Tabbed Interfaces*) & Ch. 8 (*Collapsible Sections*); *Laws of UX* Ch. 2 (*Fitts's Law*); `docs/PRD.md` §1, §2, §7; `docs/DESIGN.md` §1–§3.
- **Client Decision Needed:** See Section 6 below for the completed remediation of all 14 findings (`QA-01` through `QA-14`), including the clean `DE` monogram avatar on `/about` for **QA-01**.

---

## 6. Remediation & Re-Verification Summary (2026-12-19)

All 14 findings were resolved while preserving `0 KB` JS frameworks, `2,295 B` inline vanilla JS on `/` (`706 B` on secondary routes), and zero-JS native `<details>/<summary>` accordions (Experience uses `name="experience-timeline"` for exclusive behavior; Education omits `name` so both entries stay open independently).

| ID | Severity | Status | Fix Applied | Re-Verified Measurement |
| :--- | :---: | :---: | :--- | :--- |
| QA-01 | P0 | FIXED | Removed `[CLIENT PHOTO]` and `168x168 slot` labels in `AboutProfileCard.astro` (kept `photoSrc?: string` seam for future headshot); updated `docs/DESIGN.md`. | Clean centered `DE` monogram (`120×120` mobile, `168×168` desktop); zero placeholder text in `dist/`. |
| QA-02 | P1 | FIXED | Added `min-w-[44px] justify-center sm:min-w-0 sm:justify-start` to `SiteHeader.astro` mobile nav links and `min-w-[44px] sm:min-w-0` to `TelemetryFooter.astro` links. | All mobile links `>= 44×44px`: `Stack` `44×44`, `Experience` `75.55×44`, `Work` `44×44`, `About` `44×44`, `Email` `44×44`, `GitHub` `44.64×44`, `LinkedIn` `59.52×44`, `Resume PDF` `74.41×44`, `↑` `44×44`. |
| QA-03 | P1 | FIXED | Rendered `public/og-image.png` (`1200×630`, `66,254 B`) from `grafana-dark` tokens; wired `og:image`, `og:image:width/height/alt`, `twitter:image`, `twitter:image:alt`, and `summary_large_image` in `BaseLayout.astro`. | Verified `1200×630` PNG, HTTP `200`, and complete OG/Twitter tags on all 7 routes. |
| QA-04 | P1 | FIXED | Re-paginated `resume.html` (`12mm 14mm` margins, `9.2pt`, removed `.role-block` `break-inside: avoid`, kept `break-after: avoid` on headings and `break-inside: avoid` on `li`/`.edu-item`) and recompiled `public/resume.pdf` (`256,034 B`). | **2 balanced A4 pages**: Page 1 `3,639` chars, Page 2 `3,163` chars (starts cleanly at Backend E6 header). |
| QA-05 | P1 | FIXED | Moved `<Heading>` outside `<details>/<summary>` in `TimelineAccordionCard.astro` with explicit `Show details` / `Hide details` disclosure row (0 B JS); updated `ExperienceSection.astro` subtitle copy. | `summary h3` count = `0` on `/` (`4` roles) and `/about` (`2` education entries); exclusive accordion behavior intact. |
| QA-06 | P2 | FIXED | Rendered both `prevStudy` and `nextStudy` alongside `All Case Studies` in `src/pages/work/[slug].astro`. | All 3 nav links render on middle case studies with `>= 44px` height and `0` overflow at `390×844` and `1440×900`. |
| QA-07 | P2 | FIXED | Shortened Backend `scale[0].value` in `src/domain/profile.ts` to `"450+ services (ID, VN, TH)"` so both tabs match line wrap on mobile. | `profile_spec.yaml` height delta: **`0px`** mobile (`510.33px` vs `510.33px`) and **`0px`** desktop (`400.95px` vs `400.95px`). |
| QA-08 | P2 | FIXED | Removed `tabindex="0"` from non-interactive `role="tabpanel"` in `ProfileSpecYaml.astro`. | `tabindex=null` on both panels in live DOM. |
| QA-09 | P2 | FIXED | Enabled `build: { inlineStylesheets: "always" }` in `astro.config.mjs` and added `<link rel="preload" as="font" type="font/woff2" crossorigin>` matching exact `@font-face` URLs in `BaseLayout.astro`. | `0` external blocking CSS files; preloads match `@font-face` URLs byte-for-byte on all 7 routes; Lighthouse `/` Mobile: **100 / 100 / 100 / 100**, `render-blocking-insight` score **`1`**. |
| QA-10 | P2 | FIXED | Updated Hero primary CTA label from `"Explore Stack"` to `"Inspect Stack"` in `src/domain/profile.ts` and `docs/DESIGN.md`. | Live hero CTA renders `Inspect Stack`. |
| QA-11 | P2 | FIXED | Tightened mobile padding and link gap in `TelemetryFooter.astro` while keeping `>= 44px` link heights. | Mobile telemetry card: **`93.59px`** (hits `~96px` target), footer total: `134.39px`, all 5 links on 1 row. |
| QA-12 | P2 | FIXED | Deepened Light `--layer-3` from `#b45309` to `#9a4607` in `src/styles/tokens.css` and `docs/DESIGN.md`. | Contrast: **`5.89:1`** on `--bg-alt`, **`6.46:1`** on `--bg-surface`, **`6.17:1`** on `--bg-canvas` (Dark `--layer-3` unchanged at `9.54:1` on `--bg-alt`). |
| QA-13 | P2 | FIXED | Replaced full `@fontsource` CSS imports with 3 explicit Latin `.woff2` `@font-face` declarations in `src/styles/global.css`. | `dist/_astro/` reduced from **52** font files to **3** Latin `.woff2` files (`56.9 KB` total); total `dist/` reduced from `983,009 B` (64 files) to **`837,121 B`** (16 files, including `og-image.png`). |
| QA-14 | P2 | FIXED | Wrapped the disclosure chevron inside a `border-interactive` pill button in `TimelineAccordionCard.astro` so touch devices see a clear interactive boundary at rest. | `border-interactive` (`#64748b`) meets WCAG 1.4.11 (`>= 3.35:1`) in both Light and Dark themes. |

---

## 7. Independent QA Re-Verification Sign-Off (Commit `a71c8e1`, 2026-12-19)

An independent re-verification pass was executed against commit `a71c8e1` (`npm run verify`, Python/Swift asset & contrast checks, 6 Lighthouse Desktop/Mobile runs, and live browser walkthrough across all 7 HTML routes + `/og-image.png` + `/resume.pdf` at `1440×900` and `390×844` in both themes).

### A. Verdict on All 14 Findings
- **QA-01 through QA-14:** **14 / 14 VERIFIED FIXED** (0 open defects, 0 regressions).
- **Exact measured `dist/` total:** **`838,275 B`** across **16 files** (down from `983,009 B` / 64 files; **3** Latin `.woff2` fonts = `56,900 B`; **`0 B`** external JS; **`0 B`** external CSS; inline JS **`2,295 B`** on `/` and **`706 B`** on all other routes; inline CSS `32,816 B` per page).
- **Code font-weight check:** `0` instances of `font-mono` paired with `font-semibold`/`font-bold` (all mono text uses loaded weights `400` or `500`).
- **PNG & PDF verification:** `public/og-image.png` verified valid PNG signature (`1200×630`, `66,254 B`, HTTP `200`, crisp contrast/layout). `public/resume.pdf` verified **2 balanced pages** (`3,639` / `3,163` chars, `256,034 B`, HTTP `200`, zero privacy/internal leaks, `~40-80 TB`, `~250-450 TB`, and `1,153` models intact).
- **WCAG 2.2 AA re-check:** Light `--layer-3` (`#9a4607`) verified at **`5.89:1`** on `--bg-alt`, **`6.17:1`** on `--bg-canvas`, and **`6.46:1`** on `--bg-surface` & `--accent-on-primary`. New `<summary>` surface (`bg-alt/50`) verified at **`9.90:1`** Light and **`11.37:1`** Dark; chevron `border-interactive` verified at **`4.76:1`** Light / **`3.74:1`** Dark (`>= 3.0:1`).
- **Live browser regression check:** `0` console errors, `0` HTTP `>= 400` failures, `0px` horizontal overflow across all 7 routes on both viewports, all 3 `<link rel="preload">` font URLs returned HTTP `200`, all mobile tap targets `>= 44×44px` on a single footer row (`93.59px` card / `134.39px` outer footer), `0px` `profile_spec.yaml` height jump on both Desktop and Mobile, `0` headings inside `<details>`/`<summary>`, and `Light`/`Dark` + Tool Inspector + accordions + case study links verified end-to-end.

### B. Lighthouse Before vs. After Re-Check

| Route & Profile | Scores (Before → After) | FCP | LCP | TBT | CLS | Speed Index | Insights Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `/` (Mobile) | `100/100/100/100` → **`100/100/100/100`** | 0.8s → 0.8s | 0.8s → 0.8s | 0ms → 50ms | 0 → **0** | 1.1s → **0.8s** | Render-blocking & dep-tree **resolved** (`max-potential-fid` 0.95 / 110ms) |
| `/` (Desktop) | `100/100/100/100` → **`100/100/100/100`** | 0.2s → 0.2s | 0.2s → 0.2s | 0ms → 0ms | 0.002 → **0** | 0.2s → 0.2s | **All scored audits = 1.00** |
| `/work/multi-cloud-cdc-migration` (Mobile) | `100/100/100/100` → **`100/100/100/100`** | 0.8s → **0.6s** | 0.8s → **0.6s** | 0ms → 0ms | 0 → **0** | 0.8s → **0.6s** | **All scored audits = 1.00** |
| `/work/multi-cloud-cdc-migration` (Desktop) | `100/100/100/100` → **`100/100/100/100`** | 0.2s → 0.2s | 0.2s → 0.2s | 0ms → 0ms | 0 → **0** | 0.2s → 0.2s | **All scored audits = 1.00** |
| `/about` (Mobile) | `100/100/100/100` → **`100/100/100/100`** | 0.8s → **0.6s** | 0.8s → **0.6s** | 0ms → 0ms | 0 → **0** | 0.8s → **0.6s** | **All scored audits = 1.00** |
| `/about` (Desktop) | `100/100/100/100` → **`100/100/100/100`** | 0.2s → 0.2s | 0.2s → 0.2s | 0ms → 0ms | 0 → **0** | 0.2s → 0.2s | **All scored audits = 1.00** |

### C. Final Release Recommendation

### Role Reasoning (Independent QA Engineer — Sign-Off)
- **Mental Model Applied:** Independent Verification Gate (zero self-grading, full regression sweep after remediation) & Defect Zero-Blocker Exit Criteria.
- **Options & Trade-Offs:**
  - **Option A (Recommended — GO for Phase 6):** Approve Phase 5 exit and proceed to Phase 6 (Vercel deployment, security headers, custom domain, and live smoke checks). All 14 findings are closed with measured proof, zero P0/P1 defects remain, and Lighthouse/WCAG/confidentiality gates pass cleanly.
  - **Option B (Rejected — Hold Launch):** Delay launch waiting for a headshot photo on `/about`. Downside: unnecessary delay when the clean `DE` monogram is intentional, `antislop`-compliant, and `photoSrc?: string` remains wired for a fast swap later.
- **Grounded Citation:** `antislop` R-03, R-15, R-23, R-25, R-35, R-38, R-39, R-40; WCAG 2.2 AA (1.4.3, 1.4.11, 2.4.3, 2.5.8); *Don't Make Me Think* Ch. 2 & Ch. 6; *Inclusive Components* Ch. 7 & Ch. 8; *Laws of UX* Ch. 2; `docs/PRD.md` §1, §2, §7–§8.
- **Client Decision Needed:** Ready for **Phase 6 (Release & Vercel Deployment)** whenever you are. *(Minor note: `docs/QA-REPORT.md` Section 6 originally cited `837,121 B` for total `dist/`; Section 7 records the exact re-measured `838,275 B` from the clean rebuild.)*

---

## 8. Additional Client-Reported Finding (Verified 2026-12-19)

### P2 Polish

#### QA-15: Case study flow diagram arrows hug the left node and appear undersized on wide screens
- **Where:**
  - `src/components/home/CaseStudyCard.astro:24-56` (Home Selected Work 4-node flow strip)
  - `src/pages/work/[slug].astro:78-110` (Case Study detail 5-node architecture flow diagram)
- **Verified Root Cause & Evidence:** Confirmed in both uploaded wide-screen screenshots and source markup:
  - **Left-biased arrow placement:** Both components render `<span aria-hidden="true">&rarr;</span>` *inside* the preceding `<li>` with `gap-1` (`4px`) / `lg:gap-[6px]` (`6px`), while the parent `<ol>` applies `lg:justify-between`. On wide screens (`>= 1024px`), Flexbox distributes all extra horizontal space strictly *between* `<li>` elements, pushing all empty space to the right of each arrow so every arrow sits `6px` from the left pill with a wide gap before the next pill.
  - **Undersized desktop connectors:** Plain-text arrows (`text-[12px]` in `CaseStudyCard.astro:49`; `text-[13px]` in `work/[slug].astro:103`) appear visually dwarfed beside the bordered stage pills and wide desktop spacing.
- **Standard Violated:** Gestalt Law of Proximity (*Laws of UX* / *Don't Make Me Think* Ch. 3 visual hierarchy) — connectors need balanced spacing on both sides so they read as links *between* nodes rather than suffixes glued to the left node; visual proportion (*Refactoring UI* / `docs/DESIGN.md` §1).
- **Recommended Fix (for Engineer):**
  - Separate connector spacing from the left node while keeping valid `<ol>` semantics: either give each non-last `<li>` `lg:flex-1` with a centered flex wrapper (`flex-1 justify-center`) around the arrow, **or** render each arrow as its own `<li aria-hidden="true">` flex sibling between node `<li>`s under `lg:justify-between` so left and right gaps are strictly equal.
  - Scale up arrow weight on wide screens (`lg:`) with a crisp proportional inline SVG arrow (e.g., `16×16` or `18×12`, `stroke-width="1.5"`) or larger glyph (`lg:text-[16px]`) while keeping the wrapped mobile layout compact.

### Role Reasoning (Independent QA Engineer — QA-15)
- **Mental Model Applied:** Gestalt Law of Proximity & visual hierarchy balancing (*Don't Make Me Think* Ch. 3; *Refactoring UI*).
- **Options & Trade-Offs:**
  - **Option A (Recommended):** Center each arrow between adjacent pills and bump desktop connector size slightly (inline SVG or larger `lg:` glyph) before Phase 6 release. Low-risk CSS/HTML change with `0 B` JS impact that fixes a noticeable visual polish defect on flagship case study visuals.
  - **Option B (Rejected):** Defer past launch. Downside: both the Home Selected Work cards and every Case Study architecture hero diagram visibly misalign on desktop screens (`1440px`), weakening visual craft on the site's primary proof sections.
- **Grounded Citation:** *Don't Make Me Think* Ch. 3 (visual hierarchy); *Laws of UX* (Gestalt proximity); `docs/DESIGN.md` §1 (clean, intentional flow strips).
- **Client Decision Needed:** Hand `QA-15` to the engineer to fix, or waive it if you want to proceed directly to Phase 6. *(No source files were edited by QA.)*

### Remediation & Re-Verification (`QA-15`, 2026-12-19)
- **Status:** **FIXED** (0 B JS impact; `0` external JS, `2,295 B` inline JS on `/`, `706 B` on `/work/*`).
- **Changes Applied:**
  - `src/components/home/CaseStudyCard.astro`: Replaced `&rarr;` text glyph inside `<li>` with a centered flex wrapper (`xl:flex-1 xl:px-0.5`, parent `xl:gap-x-0`, non-last `<li>` `xl:flex-auto xl:gap-0`, pill `shrink-0`) and a crisp inline SVG arrow (`14×10` below `1280px`, `16×12` at `>= 1280px`, `aria-hidden="true"`).
  - `src/pages/work/[slug].astro`: Applied the same centered flex wrapper (`lg:flex-1 lg:px-1`, parent `lg:gap-x-0`, non-last `<li>` `lg:flex-auto lg:gap-0`, pill `shrink-0`) and inline SVG arrow (`14×10` below `1024px`, `18×12` at `>= 1024px`, `aria-hidden="true"`).
- **Live Geometry Verification (`http://127.0.0.1:4321`, 0 console errors, 0 overflow):**
  - Home `/` (`1440×900` Light/Dark & `1280×800` Light): All 4 cards render on **1 row** (`Δtop = 0.00px`, `ol = 498×44.80px`), `16×12` SVG arrows, all 12 arrows centered within **`|L - R| <= 0.01px`** (Card 1: `14.41px`, Card 2: `3.25px`, Card 3: `11.93px`, Card 4: `8.21px`).
  - Home `/` (`1024×768` Light): Clean wrapped `3+1` layout with compact `14×10` SVGs and `4.00px` row-1 spacing (no stretched or row-start dangling arrows).
  - All 4 `/work/[slug]` routes (`1440×900` & `1024×768` Light): All 5 pills render on **1 row** (`Δtop = 0.00px`, `ol = 838×57.80px`), `18×12` SVG arrows, all 16 arrows centered within **`|L - R| <= 0.01px`** (`4.60px` to `14.84px`).
  - Mobile (`390×844` Light): `0` overflow across all routes; compact `14×10` SVG arrows.

### Independent QA Recheck Sign-Off (`QA-15`, Commit `3b55658`, 2026-12-19)
- **Verdict:** **PASS — VERIFIED FIXED** (`0` console errors, `0px` mobile overflow, identical geometry in Light `data-stack` and Dark `grafana-dark`).
- **Measured Desktop `1440×900` Centering (`|leftGap - rightGap|`):**
  - `/` (all 4 cards, `16×12` SVG arrows, `Δtop = 0px`): Card 1 `14.406 / 14.414px` (`0.008px`), Card 2 `3.250 / 3.250px` (`0.000px`), Card 3 `11.930 / 11.930–11.938px` (`<= 0.008px`), Card 4 `8.211 / 8.211px` (`0.000px`).
  - `/work/multi-cloud-cdc-migration` (`18×12` SVG arrows, `Δtop = 0px`): `13.906 / 13.906–13.914px` (`<= 0.008px`).
  - `/work/clickhouse-vs-bigquery-evaluation` (`18×12` SVG arrows, `Δtop = 0px`): `4.602–4.609 / 4.609px` (`<= 0.008px`).
- **Measured Mobile `390×844`:** `0px` horizontal overflow on all 3 routes; `14×10` SVG arrows; clean wrapping with zero clipping or collision.
- **Release Gate:** **15 / 15 findings closed — GO for Phase 6 (Release & Vercel Deployment).**
