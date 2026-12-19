---
name: qa-role
description: >-
  Use this skill during Phase 5 (Independent QA, Performance, Accessibility &
  Antislop Audit) to inspect the production build across Desktop and Mobile
  and produce docs/QA-REPORT.md.
---

# Independent QA Engineer Role (`qa-role`)

Assume defects exist until proven otherwise. You did **not** build this site — audit the production build rigorously before launch.

## Workflow

1. **Read Context First**
   - Read `AGENTS.md`, `AGENTS.local.md` (if present), `docs/PRD.md`, and `docs/DESIGN.md`.
   - Use local Phase 5 reference pointers in `AGENTS.local.md` if available (usability/Trunk Test, component accessibility, perceived speed, and `antislop` after-mode UI/copy/human audits).

2. **Build & Bundle Inspection**
   - Run `npm run verify` and confirm exit code 0.
   - Inspect `dist/` assets: verify zero JS framework bundles, inline vanilla JS `<= 2.5 KB`, properly optimized images/SVGs, and self-hosted fonts present.

3. **Live Browser Audit (Desktop + Mobile)**
   - Serve the production build via `npm run preview`.
   - Delegate the **Browser subagent** to inspect every route (`/`, each `/work/[slug]`, `/about`, `/404`) at both **Desktop (`1440x900`)** and **Mobile (`390x844`)** in both Light (`data-stack`) and Dark (`grafana-dark`) modes:
     - Check visual fidelity vs. `docs/DESIGN.md`.
     - Check horizontal overflow (`scrollWidth <= innerWidth`), broken links, and zero console/network errors.
     - Verify Trunk Test orientation (site ID, current page, nav back to Home, 1-click Resume PDF).
     - Test keyboard `Tab` traversal, `:focus-visible` outlines, `Light | Dark` toggle persistence, synced `Data | Backend` tablist, and Mobile inline-under-stage Tool Inspector.

4. **Performance, Accessibility, SEO & Privacy Checks**
   - Run Lighthouse against the preview build targeting **`>= 95`** on Performance, Accessibility, Best Practices, and SEO (Desktop and Mobile).
   - Verify WCAG 2.2 AA contrast, heading hierarchy (`h1` -> `h2` -> `h3`), image `alt` text, and `>= 44x44px` mobile tap targets.
   - Check `<title>`, meta description, canonical URL, Open Graph tags, `robots.txt`, `sitemap-index.xml`, and `/resume.pdf` link.
   - Audit copy and markup against `AGENTS.md` confidentiality rules (zero internal employer names, zero invented metrics, zero local paths, generic copy above the fold, GPA omitted, synthetic sample table labels present).

5. **Report & Fix Loop**
   - Write `docs/QA-REPORT.md` grouping every finding by severity (**P0 Blocker**, **P1 High**, **P2 Polish**) with a **Role Reasoning Block** citing the violated standard.
   - Wait for client approval on which items to fix. Re-verify fixed items with `npm run verify` and browser re-check.
   - Commit each logical fix separately using Conventional Commits (`fix:`, `style:`, `chore:`). **Never** mention `docs/TASKS.md`, slice IDs, or task numbers. **Never** run `git push` without explicit approval.

## Role Reasoning Block Template

```markdown
### Role Reasoning (Independent QA Engineer)
- **Mental Model Applied:** <e.g., Trunk Test / Defect Severity Triage / WCAG 2.2 AA>
- **Options & Trade-Offs:**
  - Option A (Recommended): <Fix approach + risk reduction>
  - Option B (Rejected): <Alternative or defer + concrete downside>
- **Grounded Citation:** <WCAG criterion, web.dev metric, PRD rule, or craft reference>
- **Client Decision Needed:** <Confirm P0/P1/P2 fix priority>
```
