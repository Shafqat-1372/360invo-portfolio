# 360.Invo — DevOps & Production Readiness Audit

**Scope:** Directive Phase 10.
**Score: 20 / 100.**

---

## 1. Readiness summary

| Capability | Status |
|---|---|
| Build process | ✅ Works — `next build`, 27/27 pages, 8.2 s total |
| Type checking | ✅ Clean |
| Linting | ⚠️ 1 warning, 0 errors |
| CI/CD pipeline | ❌ **None** |
| Deployment configuration | ❌ **None committed** |
| Containerization | ❌ None (not necessarily required) |
| Environment variables | ✅ None needed — and none used |
| Secrets management | ✅ No secrets to manage |
| Security headers | ❌ **None** (SEC-02) |
| Database migrations | — N/A |
| Logging | ❌ None |
| Monitoring / uptime | ❌ None |
| Error tracking | ❌ None |
| Analytics | ❌ None |
| Backup | ✅ Effectively covered — git is the source of truth; no runtime state exists |
| Disaster recovery | ⚠️ Implicit: redeploy from git. Undocumented, untested |
| Rollback | ⚠️ Depends on host; no documented procedure |
| Health checks | ❌ None |

---

## 2. Findings

### DEVOPS-01 — No CI pipeline
**Severity: HIGH** · **VERIFIED** — no `.github/`, no `.gitlab-ci.yml`, no pipeline config of any kind.

Every quality gate that exists (`tsc`, `eslint`, `next build`, `npm audit`) runs **only when a developer remembers to run it locally**. Nothing prevents a commit that fails type checking, reintroduces a vulnerable dependency, or breaks the build from reaching the default branch.

**This is the root cause of SEC-01.** `next@16.3.4` accumulated 17 advisories without anything surfacing it. A CI `npm audit --audit-level=high` step would have failed the build the day the first advisory published. Fixing the version without fixing the process means the same gap reopens within weeks.

**Remediation** — `.github/workflows/ci.yml`:
```yaml
name: CI
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npx tsc --noEmit
      - run: npx eslint . --max-warnings=0
      - run: npm audit --omit=dev --audit-level=high
      - run: npx next build
```
**Note:** `--max-warnings=0` fails today on ARCH-05 and `npm audit` fails today on SEC-01 — both intentional. Fix those two first, then the gate holds the line.

**Also add:** Dependabot or Renovate (`.github/dependabot.yml`), weekly, grouped minor/patch updates. Without it, the dependency drift documented in ARCH-02 recurs by default.

---

### DEVOPS-02 — No observability of any kind
**Severity: HIGH** · **VERIFIED** — no error tracking, no analytics, no uptime monitoring, no logging. No Sentry, no `@vercel/analytics`, no GA, no Plausible anywhere in `package.json` or source.

**Current blind spots — all of them total:**

- A JS error breaking hydration would make the entire site **render blank** (see PERF-01) and nobody would know until a human visited.
- There is no measurement of traffic, bounce rate, or which pages prospects read.
- There is no measurement of **how many people start the contact form** — which, combined with LEAD-01's silent lead loss, means the primary business failure on this site is simultaneously occurring and unmeasurable.
- If the site went down entirely, discovery would be by accident.

**Business impact:** this compounds LEAD-01 into something worse than a bug. Leads are being lost *and* there is no instrument that would ever reveal it. The company cannot distinguish "the site generates no inquiries" from "the site generates inquiries that never arrive."

**Remediation (minimum viable, all low effort):**
1. Error tracking — Sentry's Next.js SDK with `tracesSampleRate` low; catches hydration failures.
2. Privacy-respecting analytics — Plausible or Vercel Analytics; cookieless, no consent banner needed.
3. Uptime check — any free HTTP monitor on `/` and `/contact`, 5-minute interval.
4. A conversion event on contact-form submit, added **as part of** the LEAD-01 fix.

---

### DEVOPS-03 — No deployment configuration committed
**Severity: MEDIUM** · **VERIFIED** — no `vercel.json`, `Dockerfile`, `netlify.toml`, `fly.toml`, or IaC of any kind.

The deployment target is **undetermined from the repository** (MISSING EVIDENCE). This matters more than it appears:

- The applicability of the SEC-01 cache-poisoning advisories depends on whether this is self-hosted or platform-hosted.
- The build is a **Node server build, not a static export** (no `output: "export"` in `next.config.ts`), so it requires a Node runtime and exposes `/_next/image`. If the intent was a purely static deployment, `output: "export"` would both match the architecture and eliminate the image-optimizer attack surface entirely.
- Rollback procedure, cache headers, and TLS/HSTS configuration are all host-dependent and currently undocumented.

**Remediation:** commit the deployment configuration, or document the target in the README. **Decide explicitly** whether this should be `output: "export"` — given that all 27 routes are static and `next/image` is used for exactly one 24 KB local logo, static export is the better-matched choice and removes a class of risk.

---

### DEVOPS-04 — README is unmodified `create-next-app` boilerplate
**Severity: MEDIUM** · **VERIFIED** — `README.md` is the stock scaffold text, including "You can start editing the page by modifying `app/page.tsx`" and a Vercel deploy link.

It documents nothing project-specific: no deployment target, no environment setup, no content-editing instructions (which matter, since content lives in `data/*.ts` — see ARCH-03), no branching model, no rollback steps.

**Business impact:** onboarding a second developer, or returning to this project in six months, requires rediscovering everything by reading source. For a company whose product *is* engineering services, the repository is also a work sample.

**Remediation:** replace with project-specific documentation — stack, local setup, how to add a project/insight to `data/`, deployment and rollback procedure, and where the audit reports live.

---

### DEVOPS-05 — Inconsistent dependency pinning, no update automation
**Severity: LOW–MEDIUM** · **VERIFIED** — `package.json`

`next`, `react`, `react-dom`, and `eslint-config-next` are pinned exactly; everything else uses carets. No stated policy, no automation.

Measured drift at audit time:

| Package | Current | Latest | Gap |
|---|---|---|---|
| `next` | 16.3.4 | 16.5.1 | **17 security advisories** |
| `framer-motion` | 13.2.0 | 15.0.2 | 2 major versions |
| `lucide-react` | 1.39.0 | 1.89.0 | 50 minor versions |
| `@types/node` | 20.19.43 | 26.6.11 | 6 major versions |
| `eslint` | 9.39.5 | 10.16.0 | 1 major |
| `typescript` | 5.9.3 | 7.0.2 | 2 major |

**Remediation:** pick one policy (exact pins + Renovate is the better fit for a small team, since the lockfile already provides reproducibility), apply it uniformly, and automate updates. Handle `typescript` 5→7 and `eslint` 9→10 as deliberate, separate upgrades — not as part of the P0 security work.

---

### DEVOPS-06 — Backup and disaster recovery are adequate but undocumented
**Severity: LOW** · **VERIFIED**

The honest assessment: **there is nothing to lose.** No database, no uploads, no user-generated content, no runtime state. Git is the complete source of truth, and recovery is "redeploy from `main`." For this architecture that is genuinely sufficient — recommending a backup strategy here would be the unnecessary enterprise complexity the directive warns against.

Two real gaps remain:
1. The recovery procedure is **undocumented and untested** — nobody has verified that a clean clone builds and deploys.
2. **Git remote redundancy is MISSING EVIDENCE** — if the only copy is this machine plus one remote, that is the actual single point of failure.

**Remediation:** document recovery in the README (DEVOPS-04); confirm an off-machine remote exists; perform one clean-clone-to-deploy rehearsal.

---

## 3. What could cause an outage, data loss, or security incident

The directive asks this explicitly.

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Exploitation of an unpatched `next` advisory | Medium | High — defacement, cache poisoning | SEC-01 upgrade + CI audit gate |
| Clickjacking / brand misappropriation | Medium | Medium | SEC-02 headers |
| **Silent lead loss (occurring now)** | **Certain** | **High — direct revenue** | LEAD-01 |
| Hydration failure → blank site, undetected | Low–Medium | High | PERF-01 + DEVOPS-02 |
| Bad commit reaches production | Medium | Medium | DEVOPS-01 |
| Data loss | **Very low** | Low | No runtime state exists |
| Failed deployment | Low | Low | Static build; no migrations |

**Note the top-ranked risk by expected cost is LEAD-01 — and it is not a hypothetical. It is happening on every blocked popup today, and DEVOPS-02 guarantees it is invisible.**

---

## 4. Production readiness verdict

**As a marketing website:** deployable and functional today, with two defects that should block a confident launch — the unpatched framework (SEC-01) and the lossy contact form (LEAD-01).

**Against the operational bar set by the benchmark companies** (NVIDIA, Apple, Microsoft, Google, Stripe, Adobe, IBM all run their marketing surfaces with CI gating, error tracking, and analytics as a baseline): not yet there. No CI, no observability, no documented deployment or rollback, no tests.

These are not code defects — they are absent operational infrastructure, and all of them are addressable in roughly a week of focused work. Nothing in this architecture resists being made production-grade; the foundation is sound and correctly sized.
