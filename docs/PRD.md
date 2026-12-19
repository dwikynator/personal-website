# Personal Website (`dwiky.dev`) — Product Requirements Document (v1)

> **Status:** Approved — Phase 1 Client Gate Passed (2026-12-19)
> **Owner / Client:** Dwiky Erlangga
> **Author Role:** Senior Product Manager (Phase 1)
> **Target Domain & Stack:** `dwiky.dev` · Astro + TypeScript + Tailwind CSS on Vercel *(public-safe copy; internal sanitization examples redacted)*

---

## 1. Opportunity Assessment & Product Principles

### Opportunity Assessment *(Marty Cagan, Inspired, Ch. 35)*
- **Business Objective:** Support Dwiky Erlangga's job search for **Senior Data Engineer** and **Senior Backend Engineer** roles by converting cold resume/LinkedIn clicks into recruiter screens and technical interviews.
- **Target Audience:** Technical recruiters (fast qualification) and engineering hiring managers / staff engineers (deep systems evaluation).
- **Customer Problem:** Hiring teams waste time sorting through generic resumes and over-engineered developer portfolios filled with buzzwords, fake skill bars, and zero proof of real production trade-offs.
- **Core Solution (v1):** A fast, calm, plain-English personal website featuring 4 deeply written, confidentiality-safe production case studies, a scannable About + downloadable PDF resume flow, and frictionless contact links.

### Product Principles *(Marty Cagan, Inspired, Ch. 27)*
When design, copy, or engineering choices conflict in Phases 2–6, use these tie-breakers:
1. **Proof over polish:** Real production outcomes, constraints, and trade-offs beat visual gimmicks.
2. **Scan first, read second:** Every page works in 30 seconds for a recruiter and rewards a 3-minute deep dive for a hiring manager.
3. **Ship complete, never "Coming Soon":** Every card and link must lead to finished, truthful work. Unfinished projects stay out of v1 until ready.
4. **Zero bloat by default:** Plain English, zero JS frameworks in v1, no heavy animations, no fake mastery meters, and no AI-slop gradients.

---

## 2. Audience & 30-Second Goals

| Visitor Type | Time Budget | Primary Questions They Ask | What v1 Must Deliver Immediately |
| :--- | :--- | :--- | :--- |
| **Technical Recruiter** | 15–30 seconds | Who is he? What level and role? Does he have real scale? How do I grab his resume and reach him? | Clear hero headline (**Senior Data & Backend Engineer**), concise proof summary (6.5+ yrs, 45M+ user platform), clean experience snapshot, 1-click **Resume PDF**, and **Email / GitHub / LinkedIn**. |
| **Engineering Hiring Manager / Staff Engineer** | 2–5 minutes | Has he owned real distributed systems and data infrastructure? How does he reason about trade-offs and failures? Does he have good engineering taste? | 4 structured production case studies covering streaming CDC, OLAP architecture ("Kill Decision"), FinOps, and greenfield Go microservices — including what broke and what he would redesign today — on a fast, uncluttered site. |

### The 5-Second Home Page Test *(Steve Krug, Don't Make Me Think, Ch. 7)*
Within 5 seconds of landing on `dwiky.dev`, a first-time visitor must be able to answer:
1. **Who is this?** Dwiky Erlangga.
2. **What does he do well?** Senior Data & Backend Engineer (5 years production backend + ~2 years large-scale data infrastructure).
3. **Where should I start?** Clear shortcuts to Core Stack, Experience, Case Studies, About, and Resume PDF.

---

## 3. Product Risk Assessment *(Marty Cagan, Inspired, Ch. 8 & Ch. 33)*

| Risk | Specific Threat for `dwiky.dev` | How v1 Mitigates It |
| :--- | :--- | :--- |
| **Value Risk** | Diluting credibility by claiming roles without shipped proof (e.g., AI Engineer) or listing vague bullet points. | Lead strictly with **Senior Data & Backend Engineer** backed by 4 concrete production case studies. |
| **Usability Risk** | Cluttered navigation, redundant index pages, walls of text, or hidden resume downloads. | Ultra-lean **3-route sitemap** (`/`, `/work/[slug]`, `/about` + static `/resume.pdf`), plain-English scannable layout, executive summary at the top of every case study. |
| **Feasibility Risk** | Delaying launch for unfinished personal projects or over-engineering interactive SQL demos in v1. | Fixed appetite (*Shape Up*): ship v1 with 4 complete case studies and zero JS frameworks; add interactive demos cleanly in v2. |
| **Business Viability & Ethics Risk** | Leaking confidential employer internals or sensitive personal data. | Strict **Resume-Parity Sanitization** policy, 100% synthetic sample data tables, and zero phone number, street address, or target-country exposure. |

---

## 4. v1 Sitemap & Section Inventory *(Amended in Phase 2 v7: 3 Lean Routes)*

**Global Navigation (Persistent Header & Footer):**
- **Header:** Brand mark (`dwiky.dev`) + 4 links (`Stack`, `Experience`, `Work`, `About`) + `Light | Dark` toggle. Zero search bar, zero nested dropdowns.
- **Footer:** Direct links to **Email**, **GitHub**, **LinkedIn**, and **Resume PDF**.

### Route 1: `/` — Home
1. **Hero (Text-Only — No Profile Photo):**
   - Name + positioning tagline (**Senior Data & Backend Engineer**) + 2-sentence generic-domain proof blurb (no employer names above the fold).
   - Right column: interactive `profile_spec.yaml` card with `Data Engineer | Backend Engineer` toggle synced to Core Stack.
2. **Core Stack:**
   - 5 semantic pipeline stages with resume-verified production tools and on-demand Tool Inspector (Desktop bottom bar; Mobile inline beneath tapped stage). *Zero fake "% mastery" bars.*
3. **Experience Timeline:**
   - Scannable vertical accordion timeline: **Ruangguru** (Senior SWE Data Engineering E6, Senior SWE Backend E6, SWE Backend E4–E5; 2019–2025) and **Hijup** (Backend Engineer; 2018–2019).
4. **Selected Work (4 Flagship Case Study Cards):**
   - Role tag, plain-English title, 1-line problem/outcome hook, verified headline metric, and direct link to `/work/[slug]`.

### Route 2: `/work/[slug]` — 4 Flagship Case Study Pages
Every case study uses a consistent **two-layer layout**:
- **Top Summary Block (30-Second Scan):** Context, Role, Core Stack, and 2–3 Verified Outcomes.
- **Deep Dive Body:** Problem & Constraints → Architecture & Key Decisions → What Broke / Trade-Offs → What I'd Redesign Today.

| # | Slug | Case Study Title | Pillar | Approved Scope & Key Proof Points |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `/work/multi-cloud-cdc-migration` | **Multi-Cloud CDC & Real-Time Search Migration** *(Signature Sources → Serving Walkthrough)* | Data Engineering | Step-by-step static **Sources → CDC Capture → Stream Enrichment → Operational Serving** story with clearly labeled **synthetic sample rows**. Zero-downtime GCP → Tencent Cloud migration across 80+ CDC workers, 30+ streaming pipelines, 241 sinks, and 15TB+ Elasticsearch reindexing (v6 → v7); sub-second sync latency and `~$2,000/month` egress saved. |
| 2 | `/work/clickhouse-vs-bigquery-evaluation` | **ClickHouse vs. BigQuery Evaluation & "Kill Decision"** | Data Engineering / Architecture | Built an automated Python (`sqlglot`) AST SQL transpiler + multi-threaded ingestion worker across a `~40–80 TB` compressed physical (`~250–450 TB` logical) warehouse; cut 20M-row query latency from `5.8s` to `380ms`, then made the disciplined senior recommendation to **shelve ClickHouse** because managed BigQuery's TCO outweighed stateful cluster operations. |
| 3 | `/work/platform-finops-compute-scheduling` | **Platform FinOps & Dynamic Compute Scheduling** | Data Engineering | Built daily cost attribution across `1,153` active scheduled batch ETL models and 51 business units, dual-pricing query routing, automated BigQuery Flex Slot leasing (`~$1,500/month` saved), scheduled Kubernetes worker autoscaling (`35%` idle compute reduction), and incremental watermark conversions (`40%+` scan reduction). |
| 4 | `/work/multi-country-league-ranking` | **Greenfield Multi-Country Competitive League Ranking** | Backend Engineering | Designed and built a weekly competitive league service from scratch (Go, gRPC, MySQL, Redis, Pub/Sub, background workers) launched across Indonesia, Vietnam, and Thailand; real-time XP rankings, hybrid read-merge caching, weekly promotion/demotion cutoffs, and worker retries. |

> **Future Plug-In Slot:** The case study domain schema supports adding additional case studies later without any structural rewrite.

### Route 3: `/about` — About *(Merged with Resume PDF Download)*
- **Profile Photo** lives here (kept off Home), paired with a sanitized contact bar and prominent **Download Resume PDF ↓** CTA serving static `/resume.pdf`.
- Short, honest narrative covering career journey (Hijup → Ruangguru), the **Backend → Data Engineering** transition, cross-functional working style, and Education (Hacktiv8 Academic Honors + Universitas Trisakti without GPA).

---

## 5. Content Rules (Anti-Fluff & Truthfulness)

1. **Omit Needless Words (Krug's 3rd Law):** Keep sentences short and plain English.
2. **Kill Happy Talk:** Zero generic openers and zero filler intros.
3. **Differentiating Tagline:** State concrete value (**Senior Data & Backend Engineer** + systems focus).
4. **Zero Invented Facts:** Every date, title, metric, and tool must match verified career records.
5. **Visual & Editorial Restraint:** No fake skill bars, no heavy 3D backgrounds, no gratuitous animations, no generic AI-slop gradients.
6. **Honest Static Sample Data:** Case Study #1 sample records must be pre-generated synthetic examples clearly labeled *"Illustrative sample data"*.

---

## 6. Explicit Non-Goals (v1 / v2 / v3 Boundary)

| Excluded Feature | Target Version / Reason |
| :--- | :--- |
| Unfinished personal lab case study or "Coming Soon" card | Add once real outputs exist (zero placeholders in v1). |
| Interactive browser SQL query playground / DuckDB-WASM / React Islands / backend API | **v2** (Interactive Demos). |
| Technical blog, MDX writing section, or RSS feed | **v3** (Technical Blog via Astro Content Collections). |
| AI Engineer positioning or unshipped AI project claims | Deferred until backed by a real shipped AI project. |
| Dedicated `/work` index page or separate `/resume` route | Cut in v1 — Home displays all 4 case studies and Experience; `/about` serves `/resume.pdf`. |
| Contact form, newsletter signup, live chat, search, CMS | Unnecessary overhead for a 3-route static portfolio. |

---

## 7. Privacy, Confidentiality & Fact-Accuracy Guardrails

### A. Employer Confidentiality (Resume-Parity Sanitization)
- **Allowed Publicly:** Company names (`Ruangguru`, `Hijup`), role titles, tenure dates, public technology stack, and verified scale/impact metrics listed in Section 4.
- **Strictly Forbidden Publicly:** Internal service, repository, proxy, or billing-project identifiers; internal network port ranges, exact VM flags/machine types, internal commit-share percentages, and real employer schemas, table names, or customer data.
- **Required Replacement:** Use clear generic component names (e.g., *"CDC Streaming Orchestrator"*, *"Elasticsearch Migration Utility"*, *"League Ranking Service"*) and 100% synthetic illustrative rows.

### B. Personal Privacy
- **Publish:** Full name, city-level location (`Jakarta, Indonesia`, inside experience/resume context), public email, GitHub, LinkedIn, and profile photo (on `/about` only).
- **Never Publish:** Phone numbers, street addresses, target job-search countries, salary details, local filesystem paths, or raw book excerpts.

### C. Fact-Accuracy Sync
- Use `~40–80 TB compressed physical (~250–450 TB logical)` and `1,153 active scheduled batch ETL models` consistently across site copy and `/resume.pdf`.

---

## 8. Success Metrics & Release Acceptance Criteria

1. **5-Second Clarity Test:** 3 outside reviewers (at least 1 engineer and 1 non-technical reviewer) correctly identify target role and locate Resume PDF + Case Studies within 30 seconds.
2. **Zero-Bloat Performance:** 0 KB JS frameworks (`<= 2.5 KB` inline vanilla JS for approved interactive controls); Lighthouse **`>= 95`** on Performance, Accessibility, Best Practices, and SEO (Desktop and Mobile).
3. **Accessibility & Craft:** WCAG 2.2 AA contrast and keyboard navigation; 0 P0/P1 defects across `1440px` and `390px`; full anti-slop pass on UI, copy, accessibility, and code comments.
4. **Privacy & Accuracy Audit:** 100% pass against Section 7 guardrails.
