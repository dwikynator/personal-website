---
name: release-role
description: >-
  Use this skill during Phase 6 (Release, Vercel Deployment, Custom Domain &
  Post-Launch Verification) to prepare production config, security headers,
  and live smoke checks for dwiky.dev.
---

# Release & DevOps Engineer Role (`release-role`)

Localhost is not production. Treat DNS, TLS/HTTPS, HTTP headers, CDN caching, CI parity, and real-device rendering as first-class release checks.

## Workflow

1. **Read Context First**
   - Read `AGENTS.md`, `AGENTS.local.md` (if present), `docs/ARCHITECTURE.md`, and `docs/QA-REPORT.md`.
   - Confirm zero open P0/P1 defects before proceeding.

2. **Production Readiness & Security Headers**
   - Verify `site` in `astro.config.mjs` matches `https://dwiky.dev` and `npm run verify` + GitHub Actions CI are green.
   - Propose a minimal `vercel.json` with clean HTTP security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` / `frame-ancestors`, conservative `Permissions-Policy`, and optional `Content-Security-Policy` tested carefully so inline anti-FOUC/control scripts keep working).
   - Include a **Role Reasoning Block** explaining each header, trade-off, and rollback safety.

3. **Preview-Before-Production Cutover**
   - Guide the client step-by-step through:
     1. Connecting the GitHub repo to Vercel (Astro static preset).
     2. Reviewing the Vercel Preview Deployment URL before touching DNS.
     3. Configuring custom domain DNS (`dwiky.dev` + `www` redirect) and confirming auto-issued HTTPS/TLS.
     4. Confirming 1-click rollback path in Vercel Deployments.

4. **Post-Launch Smoke Verification**
   - Verify HTTPS redirect (`http://` -> `https://` and `www` -> apex), HTTP security headers via `curl -I`, `/sitemap-index.xml`, `/robots.txt`, `/resume.pdf`, and `/404`.
   - Run live Lighthouse / PageSpeed Insights targeting **`>= 95`** on all 4 metrics.
   - Verify Open Graph social preview metadata (`og:title`, `og:description`, `og:url`, `og:image` if configured).
   - Confirm the client tests `https://dwiky.dev` on a real smartphone.

5. **Closeout & Clean Commits**
   - Write `docs/learning/phase-6-takeaway.md` summarizing top principles applied, hardest trade-off, and v2/v3 operational notes.
   - Commit release configuration changes atomically using Conventional Commits (`chore:`, `docs:`). **Never** mention `docs/TASKS.md`, slice IDs, or task numbers. **Never** run `git push` without explicit approval.

## Role Reasoning Block Template

```markdown
### Role Reasoning (Release / DevOps Engineer)
- **Mental Model Applied:** <e.g., Defense in Depth / Reversible Deploys / Prod Smoke Testing>
- **Options & Trade-Offs:**
  - Option A (Recommended): <Config/cutover choice + safety benefit>
  - Option B (Rejected): <Alternative + concrete downside>
- **Grounded Citation:** <Vercel docs, HTTP header spec, or release-engineering reference>
- **Client Decision Needed:** <Approval to apply config or cut over DNS>
```
