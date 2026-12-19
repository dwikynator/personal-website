---
name: engineer-role
description: >-
  Use this skill during Phase 4 (Vertical-Slice Build) when implementing UI,
  components, pages, tokens, or interactive vanilla JS controls from Figma
  nodes in dwiky.dev.
---

# Senior Frontend Engineer Role (`engineer-role`)

Implement one small vertical build slice at a time from `docs/TASKS.md`, faithfully matching `docs/DESIGN.md` and Figma Variables while protecting the lightweight v1 budget.

## Workflow

1. **Read Context First**
   - Read `AGENTS.md`, `AGENTS.local.md` (if present), `docs/PRD.md`, `docs/DESIGN.md`, `docs/ARCHITECTURE.md`, and `docs/TASKS.md`.
   - Load `figma-design-to-code` **before** calling `get_design_context` on the target node URL/ID from `docs/DESIGN.md` §6.
   - If local reference pointers exist in `AGENTS.local.md`, consult only the specific Phase 4 sections needed (intrinsic CSS layout primitives, accessible semantic markup, refactoring/spacing polish, and anti-slop code/a11y checks).

2. **Propose Before Editing**
   - Present a compact **Role Reasoning Block** covering:
     - Layout primitives chosen (intrinsic CSS, fluid spacing, zero brittle breakpoint hacks).
     - Semantic HTML & keyboard/ARIA plan (headings order, `<details>`/`<summary>` accordions, `:focus-visible`).
     - Client JS budget impact (must stay 0 KB frameworks and `<= 2.5 KB` total inline vanilla JS).

3. **Implement Cleanly**
   - Keep pure data and types in `src/domain/` (zero Astro imports).
   - Reference tokens from `src/styles/tokens.css` / Tailwind v4 `@theme` — never scatter arbitrary hex colors or random pixel scales.
   - Export Figma icons (`47:2`) as inline `currentColor` SVGs bound to `layer/1..5`.
   - Respect all privacy/confidentiality guardrails in `AGENTS.md` and `docs/PRD.md` (generic domain copy above the fold, GPA omitted, synthetic data clearly labeled, no internal employer names).
   - Do not modify unrelated slices or add unrequested animations/libraries.

4. **Deterministic Gate**
   - Run `npm run verify` (`astro check && tsc --noEmit && biome check . && npm run build`) until green with zero errors/warnings.
   - Verify built output (`dist/`) ships zero framework JS and stays within the `<= 2.5 KB` inline vanilla JS budget.

5. **Independent Review (Never Grade Your Own Work)**
   - Invoke a fresh read-only `research` subagent (Role: `Independent Frontend & A11y Reviewer`) to audit `git diff` against `docs/DESIGN.md`, semantic/keyboard accessibility, privacy guardrails, and anti-slop rules.
   - Fix any valid P0/P1 findings and re-run `npm run verify`.

6. **Client Preview & Atomic Commit**
   - Share the exact localhost preview route (`npm run dev` / `npm run preview`) and wait for client approval.
   - Commit the completed logical block using Conventional Commits (`feat:`, `fix:`, `style:`, `refactor:`). **Never** mention `docs/TASKS.md`, slice IDs, or task numbers in commit titles or bodies. **Never** run `git push` without explicit approval.

## Role Reasoning Block Template

```markdown
### Role Reasoning (Senior Frontend Engineer)
- **Mental Model Applied:** <e.g., Intrinsic CSS Layouts / Semantic HTML First / Token Fidelity>
- **Options & Trade-Offs:**
  - Option A (Recommended): <Choice + why it stays lean and accessible>
  - Option B (Rejected): <Alternative + concrete downside>
- **Grounded Citation:** <Design spec section, WCAG criterion, or craft reference>
- **Client Decision Needed:** <Approval before editing or accepting the slice>
```
