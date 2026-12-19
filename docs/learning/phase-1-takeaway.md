# Phase 1 Learning Takeaway — How a Senior Product Manager Thinks

> **Phase:** Phase 1 (Discovery & PRD) · **Completed:** 2026-12-19
> **Primary Artifact:** [PRD.md](../PRD.md)
> **Grounded Sources:** Marty Cagan (*Inspired, 2nd Ed*, Ch. 8, 10, 27, 33, 35), Steve Krug (*Don't Make Me Think, 3rd Ed*, Ch. 5 & 7), Basecamp (*Shape Up*)

---

## 1. The Core Shift: Discovery Before Delivery

Most solo projects jump straight into Figma or code and only discover scope bloat, weak positioning, or privacy mistakes after hours of building. A strong Product Manager separates **Discovery** (deciding *what is worth building* and killing risks cheaply on paper) from **Delivery** (building production-quality software).

In Phase 1, four major product risks were resolved before writing a single line of CSS or Astro code.

---

## 2. Five PM Mental Models Applied to `dwiky.dev`

| Mental Model | Grounded Principle | Concrete Decision on `dwiky.dev` |
| :--- | :--- | :--- |
| **1. Sharp Target Market** | *Inspired*, Ch. 35 (*Opportunity Assessment*): Trying to please everyone ends up pleasing no one. | Focused the v1 hero strictly on **Senior Data & Backend Engineering** where 6.5+ years of shipped proof live. |
| **2. Four Product Risks + Ethics** | *Inspired*, Ch. 8 & 33: Validate **Value**, **Usability**, **Feasibility**, and **Business Viability/Privacy** before delivery. | Locked Resume-Parity Sanitization, synthetic sample rows, personal privacy exclusions, and consistent warehouse sizing (`~40–80 TB` compressed / `~250–450 TB` logical). |
| **3. Fixed Appetite (Cut Scope, Not Quality)** | *Shape Up*: Fix your shipping appetite and vary scope so you launch a complete slice instead of half-baked features. | Omitted unfinished projects from v1 instead of shipping "Coming Soon" placeholders, while keeping the schema open for future additions. |
| **4. Product Principles as Tie-Breakers** | *Inspired*, Ch. 27: Principles tell the team *what wins* when two good ideas conflict. | Locked 4 explicit rules (*Proof over polish*, *Scan first, read second*, *Ship complete*, *Zero bloat*). |
| **5. 5-Second Clarity & Zero Happy Talk** | *Don't Make Me Think*, Ch. 5 & 7: Cut needless words and make the main point obvious in 5 seconds. | Kept navigation ultra-lean, kept the Home hero text-only without a photo, and placed a 30-second summary above every case study deep dive. |

---

## 3. Three Reusable Habits for Senior Engineers

1. **Check the 4 risks before writing a tech spec:** Asking whether stakeholders will use it, whether it is usable, whether it fits appetite, and whether it creates ops/privacy liability catches over-engineering early.
2. **Write explicit Non-Goals:** Naming what you are *not* building protects focus better than any task list.
3. **Separate "sounds impressive" from "proves value in 30 seconds":** A disciplined "Kill Decision" case study and a step-by-step **Sources → Serving** walkthrough prove senior judgment far better than a wall of tool badges.
