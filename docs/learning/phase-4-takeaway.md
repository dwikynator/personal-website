# Phase 4 Learning Takeaway: How a Senior Frontend Engineer Thinks (Slices 1-6)

> **Phase:** Phase 4 (Vertical-Slice Build, Slices 1-6) · **Completed:** 2026-12-19
> **Primary Artifacts:** [DESIGN.md](../DESIGN.md) · [ARCHITECTURE.md](../ARCHITECTURE.md) · [TASKS.md](../TASKS.md)
> **Commits:** `ab739c4` (shell, theme, nav, footer) · `1dc559c` (hero, `profile_spec.yaml`) · `3aabb22` (31 icons, Core Stack, Tool Inspector) · `f79e16e` (Experience timeline & Selected Work) · `79515ac` (static `/work/[slug]` case studies & walkthrough table) · `7c38a6a` (`/about`, sanitized `resume.pdf`, favicon & SEO metadata)
> **Grounded Sources:** *Every Layout* (*The Center*, *The Cluster*, *The Switcher*, *The Stack*, *The Grid*), *Refactoring UI* (Ch. 2, 3, 5), *Inclusive Components* (Ch. 2, 6, 7, 8, 9, 11), WCAG 2.2 AA, `antislop`

---

## 1. The Core Shift: Build Intrinsically, Budget Every Byte, Never Grade Your Own Work

Translating approved Figma frames into production code is not pixel copying. It is converting static rectangles into resilient, keyboard-operable, framework-free HTML and CSS that hold up across `1440px`, `390px`, both color themes, and Windows High Contrast.

Across all six slices, every approved route and asset shipped cleanly—all 7 static pages (`/`, `/about`, `/404`, and all 4 `/work/[slug]` deep dives), `public/resume.pdf`, `public/favicon.svg`, and `sitemap-index.xml`. Every interactive control (`Light | Dark` theme switcher, synced `Data Engineer | Backend Engineer` YAML tabs, and the Desktop/Mobile Tool Inspector) stayed in **2,295 B raw (1,052 B gzip, 0 KB JS frameworks, 0 external `.js` files)**, while Slices 4-6 added **`0 B`** of new client JS (`706 B` inline on secondary routes) and fresh read-only reviewer subagents caught real accessibility, contrast, fact-accuracy, and privacy defects before each commit.

---

## 2. Top 4 Engineering Principles Applied to `dwiky.dev`

| Principle | Grounded Rule | Concrete Decision on `dwiky.dev` |
| :--- | :--- | :--- |
| **1. Intrinsic Layout & CSS State Projection** | *Every Layout* (*The Center*, *The Cluster*, *The Switcher*, *The Stack*, *The Grid*) & *Refactoring UI* Ch. 3. | Border-box centered containers match exact Figma widths (`1120px` / `880px` / `800px` / `720px`). A single `<nav>` renders as a 2-row zero-hamburger CSS Grid on mobile and Flex on desktop. Hero uses fluid `minmax(0, 520fr)_minmax(0, 552fr)`. `html[data-theme]` and `html[data-role]` drive active pills, footer `ACTIVE_THEME`, and Core Stack lens styling via pure CSS. One shared `TimelineAccordionCard.astro` (`<details>`/`<summary>`, `:has(details[open]) .timeline-node`, pure-CSS `group-open:rotate-180` chevron) powers Experience and Education, paired with a 2×2 Selected Work grid and `<dl>` 30-second case study summaries. |
| **2. Inclusive Controls Over Visual Mimicry** | *Inclusive Components* Ch. 2, 6, 7, 8, 9 & 11 + WCAG 2.2 AA (`1.4.3`, `1.4.11`, `2.5.3`, `2.5.8`). | Synchronous `<head>` anti-FOUC init (`209 B`) paired with `<button type="button" aria-pressed>`. `profile_spec.yaml` uses real `role="tablist"`/`"tab"`/`"tabpanel"`, roving `tabindex`, `ArrowLeft`/`ArrowRight`/`Home`/`End`, and native `Enter`/`Space`. Tool Inspector uses one persistent `<p class="sr-only" aria-live="polite">` announcer, `Escape`/`Close` focus restoration, `>= 44px` mobile hit targets, and `forced-colors: active` borders. Case Study walkthrough tables use a keyboard-focusable scroll container (`role="region" tabindex="0"`), `<caption class="sr-only">`, and `<th scope="col">`. Header `Work` uses a visual highlight on `/work/*` without falsely setting `aria-current="page"`, and `/404` emits `noindex` while omitting `canonical` and `og:url`. |
| **3. Strict Budgets & Independent Diff Audits** | `AGENTS.md` + `antislop` (R-02, R-03, R-25, R-32, R-34, R-39). | Exported all 30 Figma `47:2` icons plus `sql` as inline `currentColor` SVGs in `TechIcon.astro` (zero icon runtime libraries, zero temporary Figma URLs). Consolidated Home interactivity into one event-delegated module (`2,295 B` raw / `1,052 B` gzip) and added **`0 B`** of JS across Slices 4-6. Audited every slice with an independent read-only `research` subagent (**19 P1 findings** across Slices 1-5 plus **6 P2 SEO/privacy catches** in Slice 6), fixing all valid issues before committing. |
| **4. Pure Domain Boundaries, Privacy & Future Seams** | `ARCHITECTURE.md` + `PRD.md` §7 + `AGENTS.md`. | Kept all career, case study, and education records inside `src/domain/` with zero Astro/DOM imports. Enforced Resume-Parity Sanitization across the site and `public/resume.pdf` (omitting GPA, phone, street address, target job-search countries, and internal employer identifiers). Labeled Case Study #1's trace rows *"Illustrative sample data only"*. Preserved clean extension seams without v1 bloat: `data-interactive-demo="cdc-event-trace"` (v2), empty `src/content/` (v3 MDX blog), and optional `photoSrc?: string` on `AboutProfileCard.astro`. |

---

## 3. Hardest Trade-Offs & Real Reviewer Catches

1. **Staying under `2.5 KB` raw JS without sacrificing readable source code (Slices 1-3):** Switching to event delegation, removing duplicate custom-event boilerplate, shortening DOM hooks (`data-r`, `data-l`, `data-t`, `data-b`), and wiring one Astro `<script>` on `/` brought total built JS from `3,174 B` down to **`2,295 B` raw (`1,052 B` gzip)**. Local TypeScript identifiers stayed readable because Vite/esbuild minifies them automatically.
2. **Preserving WCAG AA contrast on Backend-lens de-emphasized pills (Slice 3):** Instead of dimming secondary tools with low-contrast `opacity`, the Backend lens keeps `border-interactive` (`>= 3.74:1`, dashed style to signal secondary relevance) and `ink-muted` (`>= 6.93:1`), sharpening to a solid stage-colored border and `ink-primary` on hover.
3. **Slices 1-3 catches by independent reviewers (`12` P1s):**
   - Astro template whitespace inside `<pre class="whitespace-pre-wrap">` corrupting copy-pasted YAML and collapsing `.map()` rows onto one line (fixed with block `<code>` rows and explicit indent spans).
   - WCAG 2.5.3 Label in Name mismatch on the desktop back-to-top link (`dwiky.dev ↑` vs. `aria-label="Back to top"`).
   - Mobile tap targets under `44px` and overlapping negative `::after` hit boxes in the header brand, YAML tabs, and footer links.
   - `aria-live="polite"` placed inside `hidden` mobile drawers (unreliable in VoiceOver/NVDA/JAWS), moved to a single always-mounted `sr-only` announcer.
4. **Zero-JS reusable timeline accordion across two behaviors (Slices 4 & 6):** Passing `groupName="experience-timeline"` enables native HTML exclusive collapse on Home Experience via `<details name>`, while omitting `groupName` on `/about` Education keeps both entries open independently by default. Guarding `highlights.length > 0` prevents empty `<ul>` tags on Education cards.
5. **Truthfulness, sanitization & PDF parity (Slices 5 & 6):** Compiled `public/resume.pdf` via headless Google Chrome from sanitized HTML with exact metric parity (`~40-80 TB` compressed physical / `~250-450 TB` logical, `1,153` active scheduled batch ETL models) while keeping v2/v3 seams clean with zero placeholder UI.
6. **Slices 4-6 catches by independent reviewers (`7` P1s + `6` P2s):**
   - Invalid HTML5 flow tags (`<div>`, `<p>`) inside `<summary>` in `TimelineAccordionCard.astro` (fixed with phrasing `<span>` elements) and missing visible chevron affordance on collapsed cards (fixed with pure-CSS `group-open:rotate-180`).
   - Fact-accuracy catches: misattributed virtual-pet pills on Case Study #4 (fixed to League Ranking outcomes) and inverted GCP/Tencent cloud topology in Case Study #1's problem statement.
   - Visual restraint & responsive safety: 4-sided amber border on the Lessons Learned callout narrowed to `border-l-4 border-l-layer-3`; `lg:flex-nowrap` overflow risk removed from 5-node case study flow diagrams at `1024px`.
   - SEO & a11y hygiene: omitting `canonical` and `og:url` on `noindex` `/404`, adding `<title>dwiky.dev</title>` to `public/favicon.svg` to satisfy Biome `noSvgWithoutTitle`, and adding `break-after: avoid` to resume headings.

---

## 4. Handoff Notes for Phase 5 (Independent QA)

1. **Measure live rendered hit boxes & recessed-surface contrast:** Verify every interactive link and control at `390×844` meets `>= 44×44px`, and audit text/layer colors against `--bg-alt` (not just `--bg-surface` `#FFFFFF`). Also verify `<summary>` heading nesting (`<h3>` inside `<summary>`) under screen-reader semantics.
2. **Audit recruiter-facing assets & social metadata:** Check the `/about` `[CLIENT PHOTO]` wireframe slot decision, `public/resume.pdf` page count and pagination balance, and complete `og:image` / `twitter:image` preview tags across all routes.
3. **Inspect the production `dist/` bundle & Lighthouse insights:** Run Lighthouse across Desktop and Mobile on key routes, verify `0 B` external JS and `<= 2.5 KB` inline JS, and flag render-blocking CSS or unused font subsets for cleanup.
