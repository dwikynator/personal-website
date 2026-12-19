# Phase 5 Learning Takeaway — How an Independent QA Engineer Thinks

> **Phase:** Phase 5 (QA, Performance, Accessibility & Antislop Audit) · **Completed:** 2026-12-19
> **Primary Artifacts:** [QA-REPORT.md](../QA-REPORT.md) · [DESIGN.md](../DESIGN.md) · [PRD.md](../PRD.md)
> **Grounded Sources:** *Don't Make Me Think* (Ch. 2, Ch. 6), *Inclusive Components* (Ch. 7, Ch. 8), *Laws of UX* (Ch. 2), WCAG 2.2 AA, web.dev Lighthouse, `antislop` (`after` mode)

---

## 1. The Core Shift: Automated 100s Never Replace Adversarial Inspection

On the very first audit pass, `dwiky.dev` already passed `npm run verify` with zero warnings and scored **100 / 100 / 100 / 100** across all 6 Lighthouse runs (Desktop and Mobile). A weak QA pass would have declared victory and shipped.

An independent QA Engineer assumes defects still hide *between* automated checks. Adversarial inspection immediately caught **14 real issues** Lighthouse could not see: a live `[CLIENT PHOTO]` wireframe placeholder on `/about`, missing `og:image` link previews, an awkward 3-page resume PDF, four mobile tap targets narrower than `44px`, `<h3>` headings flattened inside `<summary>`, missing `Previous:` links on middle case studies, a `16.8px` mobile tab height jump, and tight `4.58:1` contrast headroom on Light `--layer-3`.

---

## 2. Top 3 Principles Applied to `dwiky.dev`

| Principle | Grounded Standard | Concrete Catch & Fix on `dwiky.dev` |
| :--- | :--- | :--- |
| **1. Separate Author From Verifier** | Defect Severity Triage (P0/P1/P2) & `antislop` R-35 click-through evidence. | Audited the production build strictly as QA without editing source files; handed fixes back to the engineer (commit `a71c8e1`), then independently re-ran `verify`, contrast math, PDFKit extraction, 6 Lighthouse runs, and a full browser regression sweep before signing off **GO**. |
| **2. Measure Real Hit Areas & Actual Surfaces** | *Laws of UX* Ch. 2 (*Fitts's Law*, `44×44 CSS px`), WCAG 2.2 AA (`1.4.3`, `1.4.11`). | Measured rendered bounding boxes at `390×844` (catching `Stack` `38.78px`, `Work` `35.28px`, `About` `41.59px`, and footer `Email` `37.20px`) and tested tokens against `--bg-alt` and `bg-alt/50` rather than assuming `#FFFFFF` numbers held everywhere (tightening Light `--layer-3` from `#b45309` `4.58:1` to `#9a4607` `5.89:1`). |
| **3. Progressive Semantics Over Fragile Shortcuts** | *Inclusive Components* Ch. 7 (*Tabbed Interfaces*), Ch. 8 (*Collapsible Sections*). | Moved `<h3>` outside `<details>/<summary>` with explicit `Show details` / `Hide details` controls (still `0 B` JS!), removed `tabindex="0"` from non-interactive `role="tabpanel"` code blocks, and kept `border-interactive` visible on the disclosure chevron for touch devices without hover. |

---

## 3. High-Leverage Wins From the Fix + Re-Check Loop

1. **Zero-Network-Chain Styling & Lean Fonts:** Switching to `build.inlineStylesheets: "always"` and 3 explicit Latin `.woff2` `@font-face` rules dropped `dist/` from **64 files (`983,009 B`)** to **16 files (`838,275 B`)**, eliminated both `render-blocking-insight` and `network-dependency-tree-insight`, cut Mobile FCP/LCP from `0.8s` to **`0.6s`** on Case Study #1 and About, and hit **`CLS = 0`** across all 6 runs.
2. **Recruiter-Ready Assets:** Replacing `[CLIENT PHOTO]` with a clean `DE` monogram (keeping `photoSrc?: string` ready for a real headshot later), adding a `1200×630` `og-image.png` + `summary_large_image` card, and re-paginating `resume.pdf` into **2 balanced pages** (`3,639` / `3,163` chars) fixed the exact moments recruiters actually see first.
3. **Zero-Shift Mobile Polish:** Matching YAML line wrap dropped the `profile_spec.yaml` mobile height jump from `16.80px` to **`0px`**, and tightening footer spacing hit a **`93.59px`** mobile telemetry card with all 5 links `>= 44×44px` on a single row.

---

## 4. What to Watch Out For in Phase 6 (Release & Post-Launch)

1. **Verify Real Social Previews Live:** After Vercel deployment, test `https://dwiky.dev`, `/about`, and a `/work/[slug]` URL in LinkedIn Post Inspector / Open Graph debuggers to confirm `og-image.png` renders crisply over HTTPS.
2. **Security Headers & Cache Policy:** Configure `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, and immutable caching for `/_astro/*.woff2` while keeping HTML fresh.
3. **Verify `404` Status Code on Vercel:** Local static preview serves `/404` with HTTP `200`; confirm non-existent paths return true HTTP `404` in production while rendering the recovery page.
4. **Optional Future Headshot Swap:** Whenever a square headshot (`336×336px` or `512×512px`, `.webp`/`.jpg`) is ready, pass `photoSrc` into `AboutProfileCard.astro` and re-run `npm run verify`.
