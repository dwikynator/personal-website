# Phase 6 Learning Takeaway — How a Release & DevOps Engineer Thinks

> **Phase:** Phase 6 (Release, Vercel Deployment, Custom Domain & Post-Launch Verification) · **Completed:** 2026-12-20
> **Primary Artifacts:** [vercel.json](../../vercel.json) · [astro.config.mjs](../../astro.config.mjs) · [package.json](../../package.json) · [ci.yml](../../.github/workflows/ci.yml)
> **Grounded Sources:** *Release It!* (Ch. 1 *Living in Production*, Ch. 11 *Security*, Ch. 13 *Design for Deployment*), Official Vercel Docs for Astro, OWASP HTTP Security Headers

---

## 1. The Core Shift: Localhost Is Not Production

Passing `npm run verify` and local QA is only prelude (*Release It!* Ch. 1). Real production reliability lives at the network edge: TLS certificates, apex vs. `www` canonical redirects, true HTTP `404` status codes, HTTP security headers, browser PDF-viewer CSP compatibility, immutable asset caching, and runtime parity between local, CI, and the host build pipeline.

---

## 2. Top 3 Principles Applied to `dwiky.dev`

| Principle | Grounded Standard | Concrete Application on `dwiky.dev` |
| :--- | :--- | :--- |
| **1. Defense in Depth Without Fragility** | *Release It!* Ch. 11 (*Security Misconfiguration* & *Sensitive Data Exposure* / HSTS) | Shipped `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`, and a `'self'`-locked `Content-Security-Policy` in `vercel.json`, while omitting deprecated `X-XSS-Protection` and non-standard `interest-cohort`. |
| **2. Immutable Assets & Single Canonical URL** | *Release It!* Ch. 13 (*Web Assets*) | Applied `Cache-Control: public, max-age=31536000, immutable` to content-hashed `/_astro/*.woff2` fonts while keeping HTML revalidated (`max-age=0, must-revalidate`), aligned `trailingSlash: "never"` in `astro.config.mjs` with `"trailingSlash": false` in `vercel.json`, and enforced `www.dwiky.dev` → `308` → `https://dwiky.dev`. |
| **3. Build Parity & Reversible Deploys** | *Release It!* Ch. 13 (*Design for Deployment*) | Pinned `engines.node: "24.x"` in `package.json` to match GitHub Actions (`node-version: "24"`) and local Node (`v24.15.0`), verified the `*.vercel.app` deployment before touching DNS, and confirmed Vercel's 1-click **Instant Rollback** across immutable builds. |

---

## 3. Hardest Trade-Off & Real Cutover Catches

1. **CSP vs. Zero-Framework Static Simplicity & PDF Rendering:** Chose a `'self'`-locked CSP with `'unsafe-inline'` for static scripts/styles over brittle hardcoded SHA-256 hashes or SSR middleware, preserving Astro's inline anti-FOUC theme script, `<= 2.5 KB` inline controls, and zero-blocking-CSS build. Scoped a `/resume.pdf` CSP override (`object-src 'self'`) so Chrome's built-in PDF viewer renders the resume inline instead of blocking it.
2. **Apex-First Redirect Alignment:** During domain setup, Vercel defaulted to redirecting `dwiky.dev` → `308` → `www.dwiky.dev`. Catching and flipping that so `dwiky.dev` serves Production directly and `www.dwiky.dev` `308`-redirects to `https://dwiky.dev` kept `astro.config.mjs`, `sitemap-0.xml`, `<link rel="canonical">`, and `og:url` 100% consistent with zero duplicate hosts or extra redirect hops.

---

## 4. Live Production Verification Snapshot (`https://dwiky.dev`)

- **TLS & Redirects:** Let's Encrypt certificate (`CN=dwiky.dev`, valid `Dec 19 2026 – Mar 19 2027`). `http://dwiky.dev/`, `http://www.dwiky.dev/`, and `https://www.dwiky.dev/` all `308`-redirect directly to `https://dwiky.dev/`. Trailing-slash paths (`/about/`) `308`-redirect to `/about`.
- **Live Lighthouse (Headless Chrome):** **100 / 100 / 100 / 100** across every audited route and profile — `/` Mobile (`FCP/LCP 0.9s`, `TBT 60ms`, `CLS 0`), `/` Desktop (`FCP/LCP 0.3s`, `TBT 0ms`, `CLS 0`), `/about` Mobile (`FCP/LCP 0.8s`, `TBT 0ms`, `CLS 0`), and `/work/multi-cloud-cdc-migration` Mobile (`FCP/LCP 0.9s`, `TBT 10ms`, `CLS 0`), with **0 console errors** and **0 inspector/CSP issues**.
- **HTTP Status & Assets:** True `HTTP/2 404` on unknown paths (`43,842 B` recovery page); `HTTP/2 200` on all 6 indexable routes, `/resume.pdf` (`256,034 B` with scoped `object-src 'self'`), `/og-image.png` (`66,254 B`), `/favicon.svg`, `/robots.txt`, `/sitemap-index.xml`, and `/sitemap-0.xml`. Content-hashed `/_astro/*.woff2` fonts serve with `public, max-age=31536000, immutable`.

---

## 5. Operational Notes for v2 & v3

1. **v2 Interactive Demos (React Islands / DuckDB-WASM):** If adding WASM or external API calls later, update `vercel.json` CSP (`'wasm-unsafe-eval'`, `worker-src 'self' blob:`, `connect-src`) on a PR branch and verify zero console/CSP errors on the Vercel Preview URL before merging.
2. **v3 Technical Blog (MDX Content Collections):** `trailingSlash: "never"` and `@astrojs/sitemap` automatically pick up new blog routes. Spot-check PR Previews and LinkedIn Post Inspector before merging new posts.
3. **Rollback Runbook:** Vercel Dashboard → **Deployments** → select the last known-good production build → **`…` → Instant Rollback** (atomic alias switch, zero rebuild).
