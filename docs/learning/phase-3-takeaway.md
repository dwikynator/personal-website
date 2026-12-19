# Phase 3 Learning Takeaway — How a Staff Architect & DevEx Engineer Thinks

> **Phase:** Phase 3 (Tech Architecture & AI Harness Setup) · **Completed:** 2026-12-19
> **Primary Artifacts:** [ARCHITECTURE.md](../ARCHITECTURE.md) · [TASKS.md](../TASKS.md) · [AGENTS.md](../../AGENTS.md)
> **Grounded Sources:** *The Pragmatic Programmer* (Ch. 2, 3, 9), *Clean Architecture* (Ch. 7, 17, 21, 32), Anthropic *Building Effective Agents*

---

## 1. The Core Shift: Build the Safety Net Before the Features

Before writing any UI section, a strong Staff Architect & DevEx Engineer establishes two things: **clear boundaries** (so future features plug in without rewriting today's code) and a **deterministic verification harness** (so every subsequent engineer or AI agent gets fast, unambiguous feedback instead of guessing).

In Phase 3, we wired a thin, production-shaped Astro 7 + TypeScript + Tailwind v4 + Biome v2 tracer skeleton, a single `npm run verify` gate, GitHub Actions CI, and a 4-layer AI Harness — all verified green before a single real page exists.

---

## 2. Top 3 Principles Applied to `dwiky.dev`

| Principle | Grounded Rule | Concrete Decision on `dwiky.dev` |
| :--- | :--- | :--- |
| **1. Clean Boundaries & Screaming Architecture** | *Clean Architecture* Ch. 7 (*SRP*), Ch. 17 (*Boundaries*), Ch. 21 (*Screaming Architecture*), Ch. 32 (*Frameworks Are Details*). | Kept all verified portfolio data and types in pure, framework-agnostic `src/domain/` modules (zero Astro imports). Reserved `src/content/` for v3 MDX Collections and `interactiveDemoId?: string` for v2 React Islands (`client:visible`). |
| **2. Tracer Bullets & Pragmatic Starter Kit** | *The Pragmatic Programmer* Ch. 2 Topic 12 (*Tracer Bullets*), Ch. 3 Topic 16 (*Plain Text*), Ch. 9 Topic 51 (*Pragmatic Starter Kit*). | Shipped an end-to-end minimal Astro 7 + Tailwind v4 + Biome v2 skeleton with self-hosted fonts, `npm run verify` (`astro check && tsc --noEmit && biome check . && npm run build`), and `.github/workflows/ci.yml` running on every push and PR. |
| **3. Minimal, High-Signal Agent Harness** | Anthropic *Building Effective Agents* & *Pragmatic Programmer* Ch. 2 Topic 9 (*DRY*). | Kept public `AGENTS.md` strictly under 150 lines with hard budgets, Figma MCP rules, and Git commit conventions; isolated private local book/reference paths inside gitignored `AGENTS.local.md`; placed role-specific runbooks inside progressive `.agents/skills/` files. |

---

## 3. Hardest Trade-Offs We Made

1. **Pure TypeScript `src/domain/` vs. MDX Content Collections in v1:** Structured case studies with multi-column synthetic tables and typed metrics fit pure TS modules cleanly without frontmatter/MDX schema overhead. `src/content/` stays clean and ready for v3 long-form writing.
2. **Reconciling "0 KB JS" with Phase 2's Interactive Controls:** Rather than pulling in React or pretending interactivity costs zero bytes, we locked a truthful, measurable budget: **0 KB JS frameworks** and **`<= 2.5 KB` total inline vanilla JS** strictly for the 3 approved controls (`Light | Dark` toggle, synced `Data | Backend` YAML/Stack tablist, and Tool Inspector).
3. **Public-Safe `docs/PRD.md` Redaction:** The private planning PRD listed literal forbidden internal service names and target countries as examples of what not to publish. Copying it verbatim into a public repo would leak them in Git history — so we redacted them to generic category rules while keeping the full private checklist outside the repo.

---

## 4. What to Watch Out For in Phase 4 (Vertical-Slice Build)

1. **Measure Inline JS Weight After Slice 3:** Confirm the combined compiled inline scripts (`theme.ts` + `stack-controls.ts`) stay at or below `2.5 KB` and that `dist/` contains zero framework chunks.
2. **Preserve `currentColor` on All 30 Exported SVGs:** When pulling icons from Figma `01 Tokens` (`47:2`), verify fills/strokes use `currentColor` so `layer/1..5` classes adapt automatically between `data-stack` (Light) and `grafana-dark` (Dark).
3. **Independent Diff Review Every Slice:** Never let the coding session grade its own output — run a fresh read-only `research` subagent review against `docs/DESIGN.md`, accessibility, and confidentiality rules before asking for client approval.
