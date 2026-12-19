# Phase 4 Vertical Build Plan — `dwiky.dev`

> **How to Execute:** Build **one slice at a time** in Phase 4 using `engineer-role` (`.agents/skills/engineer-role/SKILL.md`).
> Every slice must pass `npm run verify`, an independent read-only Reviewer subagent diff audit, and client inspection on `localhost` before committing.
> **Commit Rule:** Never reference `docs/TASKS.md`, slice numbers, or task IDs in Git commit titles or bodies.

---

## Slice Checklist

- [ ] **Slice 1 — Tokens, Shell, Navigation & Telemetry Footer**
  - **Deliverables:** Finalize `src/styles/tokens.css` & `global.css` (`24px` dot grid + focus rings), `src/scripts/theme.ts` (anti-FOUC `<head>` init + `Light | Dark` toggle with `localStorage`), `BaseLayout.astro`, `SiteHeader.astro` (Desktop sticky row + Mobile 2-row zero-hamburger nav), `TelemetryFooter.astro` (Desktop + slim ~96px Mobile card), `SectionHeader.astro`, `404.astro`.
  - **Figma Nodes (`docs/DESIGN.md` §6):** `41:2`, `41:96`, Header & Footer of `48:2`, `48:462`, `50:2`, `50:416`.
  - **Client Acceptance Check:** `/` and `/404` toggle `Light | Dark` cleanly with zero flash-of-wrong-theme and zero horizontal overflow at `1440px` and `390px`.

- [ ] **Slice 2 — Hero & `profile_spec.yaml`**
  - **Deliverables:** `src/domain/profile.ts` (generic-domain copy, contact channels, YAML specs), `HeroSection.astro`, `ProfileSpecYaml.astro` with keyboard-accessible `Data Engineer | Backend Engineer` `role="tablist"` dispatching a custom role-change event.
  - **Figma Nodes:** Hero of `48:2`, `48:462`, `50:2`, `50:416`.
  - **Client Acceptance Check:** Passes 5-second clarity test; zero employer names above the fold; YAML tabs switch cleanly by mouse and keyboard (`ArrowLeft`/`ArrowRight`, `Enter`/`Space`).

- [ ] **Slice 3 — 30-Icon SVG Kit & Core Stack Board**
  - **Deliverables:** Export 30 `currentColor` SVGs from Figma into `src/components/icons/TechIcon.astro`, `src/domain/stack.ts` (strictly resume-verified production tools), `StackPipelineBoard.astro`, `ToolInspector.astro`, and `src/scripts/stack-controls.ts` (synced role highlighting + Desktop bottom bar + Mobile inline-under-stage drawer).
  - **Figma Nodes:** `47:2`, `47:277`, Core Stack of `48:2`, `48:462`, `50:2`, `50:416`.
  - **JS Budget Check:** Measure total inline vanilla JS across `theme.ts` + `stack-controls.ts` (`<= 2.5 KB`).
  - **Client Acceptance Check:** Tool pills render stage-colored `14x14` icons; Mobile drawer expands inline directly beneath tapped stage card; collapsed by default.

- [ ] **Slice 4 — Experience Timeline & Selected Work (Home)**
  - **Deliverables:** `src/domain/experience.ts`, card summary metadata in `src/domain/case-studies.ts`, reusable 0-JS `TimelineAccordionCard.astro` (`<details>`/`<summary>`, hollow rings, `CATEGORY` -> Company -> Accent Role, right-aligned Dates + Location, real `<ul><li>` bullets), `ExperienceSection.astro`, `CaseStudyCard.astro`, `SelectedWorkSection.astro`.
  - **Figma Nodes:** Experience & Selected Work of `48:2`, `48:462`, `50:2`, `50:416`.
  - **Client Acceptance Check:** Home (`/`) is complete across Desktop (`1440px`) and Mobile (`390px`) in both themes; Role #1 expanded by default, #2-#4 collapsed.

- [ ] **Slice 5 — Case Study Pages (`/work/[slug]`)**
  - **Deliverables:** Full sanitized content for all 4 case studies in `src/domain/case-studies.ts`, `src/pages/work/[slug].astro`, `CaseStudySummary.astro` (30-second scan), `PipelineWalkthroughStatic.astro` (honoring `interactiveDemoId` v2 seam + *"Illustrative sample data"* table caption), trade-offs/redesign sections, prev/next navigation.
  - **Figma Nodes:** `49:2` (Desktop), `51:2` (Mobile).
  - **Client Acceptance Check:** All 4 static routes build cleanly; 100% Resume-Parity Sanitization pass; wide sample tables scroll cleanly inside their container on `390px`.

- [ ] **Slice 6 — Merged `/about`, Resume PDF & SEO Polish**
  - **Deliverables:** `src/domain/education.ts` (GPA omitted), `AboutProfileCard.astro` (`168x168` photo slot + sanitized contact bar + `Download Resume PDF ↓`), `src/pages/about.astro` (reusing `TimelineAccordionCard.astro`), full SEO/Open Graph meta tags in `BaseLayout.astro`, `public/favicon.svg`, `public/resume.pdf` wiring, sitemap verification.
  - **Figma Nodes:** `49:150` (Desktop), `51:89` (Mobile).
  - **Client Acceptance Check:** All 3 routes + `/404` + `/sitemap-index.xml` + `/resume.pdf` pass `npm run verify` and manual localhost check.
