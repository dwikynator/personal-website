# Project Rules — `dwiky.dev`

Fast, lightweight personal profile and portfolio website for Dwiky Erlangga (`Senior Data & Backend Engineer`).
If a gitignored `AGENTS.local.md` exists at the repo root, read it for private local reference paths.

## Stack & Commands

- **Stack:** Astro 7 (`output: "static"`), TypeScript (`strict`), Tailwind CSS v4 (`@tailwindcss/vite`), Biome v2, self-hosted fonts (`Plus Jakarta Sans`, `IBM Plex Mono`), deployed on Vercel.
- **Single Verification Gate:** `npm run verify` (`astro check && tsc --noEmit && biome check . && npm run build`).
- **Other Scripts:** `npm run dev`, `npm run preview`, `npm run check`, `npm run lint`, `npm run format`.

## Architecture Boundaries

- **`src/domain/` (Inner Ring):** Pure TypeScript types and verified portfolio data. **Zero** Astro, DOM, or framework imports.
- **`src/styles/tokens.css`:** Single source of truth mapped 1:1 to Figma Variables (`data-stack` default Light + `[data-theme="grafana-dark"]` Dark, `layer/1..5`, spacing, radius). Consume via Tailwind v4 `@theme` tokens in `global.css`.
- **`src/components/` & `src/pages/` (Outer Ring):** Semantic HTML5 components for the 3 v1 routes (`/`, `/work/[slug]`, `/about`) plus `/404` and static `/resume.pdf`.
- **v2 Seam (Interactive Demos):** Keep `interactiveDemoId?: string` on `PipelineWalkthrough`. Do not install React or DuckDB-WASM in v1.
- **v3 Seam (Technical Blog):** Leave `src/content/` empty in v1 so MDX Content Collections plug in cleanly later.

## Strict v1 Lightweight & Anti-Bloat Budgets

- **JS Frameworks:** **0 KB** (no React, Alpine, jQuery, Framer Motion, GSAP, or icon runtime packages).
- **Client JS:** **`<= 2.5 KB`** total inline vanilla JS, strictly limited to:
  1. Anti-FOUC `<head>` theme init + `Light | Dark` toggle (`localStorage`).
  2. Synced `Data Engineer | Backend Engineer` tab toggle (`profile_spec.yaml` + Core Stack).
  3. On-demand Core Stack Tool Inspector (Desktop bar below grid; Mobile inline beneath tapped stage).
- **Zero-JS by Default:** Use native `<details>`/`<summary>` for Experience/Education accordions and compact 2-row anchor nav on mobile (no hamburger JS).
- **Visual Restraint:** Follow the 60-30-10 color palette with WCAG 2.2 AA contrast (`>= 4.5:1` text, `>= 3.0:1` interactive borders). Zero 3D/parallax, animation libraries, AI-slop gradients, or fake skill percentage bars.
- **Fonts:** Max 2 self-hosted families (`Plus Jakarta Sans` + `IBM Plex Mono`). No external font CDNs.

## Confidentiality, Privacy & Truthfulness

- **Zero Invented Facts:** Every company, date, title, metric, and tool must match approved docs (`docs/PRD.md`, `docs/DESIGN.md`). Never fabricate metrics or claims.
- **Employer Sanitization:** Never publish internal service/repo/proxy/billing names, internal port ranges, commit-share percentages, or real production schemas/data.
- **Synthetic Data:** Case study sample tables must be clearly labeled *"Illustrative sample data"*.
- **Personal Privacy:** Never publish phone numbers, street addresses, target job-search countries, local filesystem paths, or raw book excerpts. Keep the profile photo strictly on `/about`, omit GPA from Education, and use generic domain copy above the fold on `/`.

## Figma MCP Workflow

- **Always load the `figma-design-to-code` skill before calling `get_design_context`.**
- Read exact node IDs from `docs/DESIGN.md` §6 (`01 Tokens`, `02 Desktop 1440`, `03 Mobile 390`). Never guess spacing, typography, or color hexes.
- Export icons from `01 Tokens` (`47:2`) as inline `currentColor` SVGs so `layer/1..5` classes drive color across both themes.

## Quality & Independent Review

- Never claim a change is done until `npm run verify` passes with zero errors or warnings.
- Verify production `dist/` ships zero framework JS and respects the `<= 2.5 KB` inline vanilla JS budget.
- **Never grade your own work:** After each vertical slice in Phase 4, invoke an independent read-only `research` subagent to review the git diff against `docs/DESIGN.md`, accessibility, and anti-slop rules before presenting to the client.

## Role Reasoning Block (Required on Proposals & Reviews)

```markdown
### Role Reasoning (<Role Name>)
- **Mental Model Applied:** <Named principle or framework>
- **Options & Trade-Offs:**
  - Option A (Recommended): <Choice + why it fits lightweight v1 & future v2/v3>
  - Option B (Rejected): <Alternative + concrete downside>
- **Grounded Citation:** <Source standard, doc section, or craft reference>
- **Client Decision Needed:** <Clear choice for client approval>
```

## Git Commit Convention

- **One commit per logical block:** Group related changes into clean atomic commits. Never bundle unrelated edits.
- **Conventional Commits style:** Describe *what* changed for a human reader (`feat:`, `fix:`, `chore:`, `style:`, `docs:`, `refactor:`).
  - Good: `feat: add responsive site header and theme toggle`
  - Bad: `feat: complete slice 2`, `chore: docs/TASKS.md item 3`, `update files`
- **Never mention `docs/TASKS.md`:** Do not cite task numbers, slice IDs, checklist bullets, or `docs/TASKS.md` anywhere in commit titles or bodies.
- **Verify before committing, ask before pushing:** Only commit after `npm run verify` passes (and required review/client approval). Never run `git push` without explicit user approval.
