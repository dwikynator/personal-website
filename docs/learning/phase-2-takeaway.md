# Phase 2 Learning Takeaway: How a Senior UI/UX Designer Thinks

> **Phase:** Phase 2 (Design Spec & Figma) · **Completed:** 2026-12-19
> **Primary Artifacts:** [DESIGN.md](../DESIGN.md) · [Figma: Personal Website (v1)](https://www.figma.com/design/GxhqT8THQsDdXEdBrmIAJg/Personal-Website-%E2%80%94-v1?node-id=0-1)
> **Grounded Sources:** Adam Wathan & Steve Schoger (*Refactoring UI*, Ch. 1-5), Jon Yablonski (*Laws of UX*, Ch. 1-4 & 7), Steve Krug (*Don't Make Me Think, 3rd Ed*, Ch. 2, 3 & 10), WCAG 2.2 AA

---

## 1. The Core Shift: Taste Alone Is Not Design

Our first design pass looked clean, accessible, and safe, yet felt like a generic documentation site instead of a Senior Data & Backend Engineer's portfolio. Great UI/UX design balances **personality** with **restraint**: every visual choice (colors, grid, typography, spacing, interaction) must earn its place through clear information architecture and real user ergonomics.

---

## 2. Top 3 UI/UX Principles Applied to `dwiky.dev`

| Principle | Grounded Rule | Concrete Decision on `dwiky.dev` |
| :--- | :--- | :--- |
| **1. The 60-30-10 Semantic Color Budget** | *Refactoring UI*, Ch. 5 (*Define Your Shades Up Front*, *Use Perceived Brightness*): Multi-color palettes look chaotic only when every color lacks a job or fights for brightness. | Kept 60% calm neutral canvas (`#F8FAFC` Light / `#0B0E14` Dark + subtle `24px` dot grid), 30% desaturated neutral cards and borders, and 10% brand accent + 5 OKLCH-balanced semantic pipeline colors (`layer/1..5`). |
| **2. Zero Duplication & Proximity of Feedback** | *Don't Make Me Think*, Ch. 2, 3 & 10 + *Laws of UX*, Ch. 4 (*Hick's Law*). | Merged `/resume` into `/about` (3 lean routes + 1-click `/resume.pdf`), simplified themes to `Light \| Dark`, and moved Mobile Core Stack tool details inline directly beneath the tapped stage card. |
| **3. Hierarchy Without Chrome Bloat** | *Refactoring UI*, Ch. 1-2 + *Laws of UX*, Ch. 7 (*Aesthetic-Usability Effect*). | Replaced heavy section strip dividers with tracked uppercase eyebrows + bold titles, adopted `manidev.eu`-inspired vertical hollow-ring timeline cards for Experience and Education, and streamlined the floating `END_OF_PIPELINE` telemetry footer. |

---

## 3. Hardest Trade-Off & Why We Made It

**Trade-Off:** Keeping a rich engineering personality (indented `profile_spec.yaml`, 5-stage Core Stack board with 30 stage-colored tool icons, interactive tool drawer, Light/Dark modes) while honoring the lightweight zero-framework budget.

- **Solution:** Semantic HTML (`<details>`/`<summary>` accordions) plus `<= 2.5 KB` total inline vanilla JS strictly for theme switching, synced `Data | Backend` YAML/Stack toggling, and inline tool inspection.
- **Icon Library Separation:** Keep all 30 stage-colored SVGs exportable in Figma (`47:2`) while displaying only resume-verified production tools on the live v1 Home board.

---

## 4. What to Watch Closely in Phase 3–4

1. Map Figma Variables 1-to-1 to Tailwind v4 CSS custom properties (`tokens.css`) with an anti-FOUC `<head>` init script.
2. Render Experience bullets as real `<ul><li>` elements, keep the Mobile (`390px`) Core Stack drawer strictly inline beneath each stage card, and export all 30 SVGs using `currentColor`.
