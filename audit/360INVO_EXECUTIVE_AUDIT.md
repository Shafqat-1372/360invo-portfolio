# 360.Invo — Executive Audit

**Subject:** 360.Invo corporate portfolio website
**Audit date:** 2026-12-09
**Repository:** `/home/shafqat/Documents/company-portfolio` · commit `f9fd5a1`
**Benchmark:** NVIDIA, Apple, Microsoft, Google, Stripe, Adobe, IBM — corporate-site practice
**Standard:** WCAG 2.2 AA · Core Web Vitals · OWASP ASVS (web-tier) · NIST SSDF
**Method:** Read-only static analysis, production build, dependency audit, computed contrast ratios. **No source file was modified.**

---

## 1. Scope

360.Invo is a **technology and product engineering company**, and this repository is its corporate portfolio website. It is correctly architected as a fully static, prerendered marketing site.

**The absence of application features — accounts, databases, dashboards, transactional backends — is a correct design decision, not a deficiency, and is not scored as one anywhere in this audit.** The same posture is used by every company in the benchmark set: the corporate marketing surface is static, isolated, and CDN-served; application logic lives elsewhere.

The one place this site genuinely does need server-side behaviour is lead capture — and that is assessed on its own merits in `360INVO_LEAD_GENERATION_AUDIT.md`, because it is the site's actual business function, not because a SaaS checklist demanded it.

**Technology:** Next.js 16.3.4 (App Router) · React 19.2.8 · TypeScript 5.9.3 (`strict`) · Tailwind CSS v4 · framer-motion · 27 prerendered routes · 78 files · 2,684 lines of TSX.

---

## 2. Engineering maturity score — 57 / 100

Scored across the 13 dimensions applicable to a corporate portfolio website.

| # | Dimension | Score | Basis |
|---|---|---:|---|
| 1 | Corporate brand identity & positioning | **72** | Coherent, ownable capability narrative; honest claims. Undercut by no social share image, no human presence, free webmail address |
| 2 | Premium enterprise design | **80** | Distinctive and consistently applied design system. Gaps are in *states* — error, loading, empty — not aesthetics |
| 3 | Frontend & Next.js architecture | **82** | Correct App Router usage, full static generation, clean dependency direction. Loses points for duplicated grids and absent error boundaries |
| 4 | Code quality & maintainability | **80** | `strict: true`, clean `tsc`, zero `any`/`@ts-ignore`/TODOs, 1 lint warning. Two real duplication instances |
| 5 | Security & dependency management | **55** | Minimal attack surface by design — but 17 open advisories on a pinned framework and **zero** security headers |
| 6 | Performance & Core Web Vitals | **58** | Excellent static foundation, forfeited by 78 LCP-blocking `opacity:0` elements and 244 KB gzip JS |
| 7 | SEO & search visibility | **62** | Strong foundation (metadata, sitemap, robots, SSG). No canonicals, no OG images, no article dates or schema |
| 8 | WCAG 2.2 AA accessibility | **58** | Skip link, focus-visible, reduced-motion, and target size all correct. Fails contrast; mobile menu is not an accessible dialog |
| 9 | Mobile & responsive experience | **72** | Responsive throughout, dedicated mobile navigation — whose accessibility is broken |
| 10 | Portfolio & project presentation | **65** | Right four-act case-study structure, honestly labelled. Thin on evidence: concept-only, no people, no metrics |
| 11 | Contact & lead generation | **30** | **Reports success without verifying it, destroys user input, records nothing** |
| 12 | CI/CD & production readiness | **20** | No pipeline, no deployment config, boilerplate README |
| 13 | Analytics & monitoring | **5** | None. No analytics, no error tracking, no uptime check |
| | **Overall (unweighted mean)** | **57** | |
| | *Business-weighted alternative* | *58* | *Weighting security, lead-gen, performance, SEO, and accessibility higher; the two agree, so the result is robust* |

**How to read 57.** This is not a weak codebase. Dimensions 2, 3, and 4 — the parts a developer controls directly — score 80–82, which is genuinely good work. The score is pulled down by three things that are **absent infrastructure rather than broken code**: analytics (5), CI/CD (20), and a lead-capture path (30). All three are additive work on a sound foundation. Nothing here needs rewriting.

---

## 3. The three findings that matter most

### 🔴 1. The contact form reports success without verifying it
`components/ContactForm.tsx:57-75` · **LEAD-01**

`window.open` returns `null` when a popup is blocked. The return value is never checked. The UI then displays *"Gmail opened"*, **wipes the user's input**, and records nothing anywhere.

Popup blocking is routine on mobile Safari and in managed enterprise browsers — the two environments your highest-value B2B prospects use. A procurement engineer writes a 300-word brief, sees a success message, closes the tab, and waits for a reply that will never come.

**This is the site's one job, and it fails silently.** Compounded by finding #3, the failure is also structurally undetectable.

### 🔴 2. `next@16.3.4` carries 17 open security advisories
`package.json:13` · **SEC-01**

Including unauthenticated RCE in image optimization, SSRF, and SSG/ISR cache poisoning. The cache-poisoning pair is the most applicable — this site is 100% SSG. Fix is a patch bump to `16.5.1`.

**Root cause is process, not the version:** no CI, no `npm audit` gate, no update automation. Fixing the number without fixing the process means the gap reopens within weeks.

Also: **zero security headers** (`next.config.ts` is an empty stub) — the site is framable today.

### 🔴 3. Nothing is measured
**LEAD-03 / DEVOPS-02**

No analytics, no error tracking, no uptime monitoring. Consequences:
- The lead loss in #1 is invisible and unbounded.
- A hydration failure would render the site blank (see #4 below) with nobody alerted.
- 360.Invo cannot distinguish *"the site generates no inquiries"* from *"the site generates inquiries that never arrive"* — two diagnoses demanding opposite responses.

**Also high-priority:** 78 elements — including the `<h1>` LCP element — server-render at `opacity: 0` (**PERF-01**, verified in built HTML). With JavaScript blocked or failed, the page is blank. And `--color-ink-faint` fails WCAG 2.2 AA at 3.42:1 across 16 small-text usages (**UX-01**) — a one-line token fix. No social share image exists despite `summary_large_image` being declared (**BRAND-01/SEO-01**), so every shared link unfurls blank.

---

## 4. Measured against the benchmark

| Practice standard across NVIDIA / Apple / Microsoft / Google / Stripe / Adobe / IBM | 360.Invo |
|---|---|
| Distinctive, consistently applied visual identity | ✅ **Already strong** |
| Static, CDN-served, fully prerendered marketing surface | ✅ **Already correct** |
| Honest, non-inflated claims | ✅ **Already strong** — concept work labelled in all 4 surfaces |
| Strict typing and clean build gates | ✅ Clean `tsc`, 1 lint warning |
| Semantic HTML, skip links, reduced-motion support | ✅ Present |
| Per-page social share imagery | ❌ None |
| Canonical URLs | ❌ None |
| Article dates, bylines, structured data | ❌ None |
| Named people with credentials | ❌ None |
| Corporate-domain contact address | ❌ `gmail.com` |
| Reliable first-party lead capture | ❌ Delegated to a third-party compose window |
| CI gating every change | ❌ None |
| Error tracking and analytics | ❌ None |
| Current, automatically-updated dependencies | ❌ 17 open advisories |
| Security headers (CSP, HSTS, X-Frame-Options) | ❌ None |

**The pattern is consistent and worth naming:** the **craft** is at or near benchmark standard. The **operational and evidential layers** — measurement, verification, provenance, shareability — are where the distance sits. That is cheaper to close than the reverse would be.

---

## 5. What is genuinely done well

Stated factually, not as reassurance:

- **Positioning is coherent.** Embedded + IoT + Edge AI + TinyML + mobile describes one continuous technical story — sensor to silicon to cloud to phone. Most consultancies list disconnected services. The tagline *"Sense. Connect. Understand. Respond."* describes an actual IoT pipeline.
- **The design system is real.** The `clip-corner` motif, HUD brackets, mono label treatment, and 13 centralised colour tokens are deliberate decisions applied consistently — not a template.
- **The claims are honest.** Concept projects are labelled as such in all four places they surface. No fabricated clients, testimonials, headcounts, or "years of experience."
- **TypeScript discipline is strong.** `strict: true`, clean `tsc --noEmit`, and zero `any`, `@ts-ignore`, non-null assertions, or TODO/FIXME comments across 2,684 lines.
- **Input handling is correct.** `URLSearchParams` and `encodeURIComponent` are used properly — no URL-injection path exists where a weaker implementation would have string-concatenated.
- **Accessibility was considered, not ignored.** Skip link, `:focus-visible`, `prefers-reduced-motion` in both CSS and `MotionConfig`, correct `aria-pressed`/`role="group"` on filters, and `role="alert"`/`aria-describedby` on form errors. WCAG 2.2's new target-size criterion **passes**. The failures are specific, not systemic.
- **No secrets, anywhere.** No `.env`, no `process.env` usage, clean 2-commit history.

---

## 6. Report index

| Report | Dimensions |
|---|---|
| `360INVO_BRAND_AND_POSITIONING_AUDIT.md` | 1, 2, 10 |
| `360INVO_ARCHITECTURE_AUDIT.md` | 3, 4 |
| `360INVO_SECURITY_AUDIT.md` | 5 |
| `360INVO_PERFORMANCE_AUDIT.md` | 6 |
| `360INVO_SEO_AUDIT.md` | 7 |
| `360INVO_UI_UX_AUDIT.md` | 2, 8, 9 |
| `360INVO_LEAD_GENERATION_AUDIT.md` | 11, 13 |
| `360INVO_TESTING_AUDIT.md` | 4 (quality assurance) |
| `360INVO_PRODUCTION_READINESS.md` | 12, 13 |
| `360INVO_MASTER_REMEDIATION_ROADMAP.md` | Prioritised plan |

---

## 7. Evidence standard

Every finding is tagged **VERIFIED** (reproduced by cited command output or file read), **POTENTIAL** (code pattern implies risk; depends on conditions not observable from the repository), **ASSUMPTION** (explicitly flagged belief), or **MISSING EVIDENCE**.

Findings investigated and **discarded** rather than reported, so the set is not padded:
- `next-env.d.ts` gitignored-but-tracked — **disproved** by `git ls-files`.
- `target="_blank"` without `rel="noopener"` — **disproved**; all four instances have correct `rel` attributes on the following line.
- WCAG 2.2 target size (SC 2.5.8) — **checked and passes**, including footer links, which qualify under the spacing exception.

**Not performed, and therefore not claimed:** runtime penetration testing, load testing, Lighthouse/Core Web Vitals field measurement, cross-browser testing, screen-reader testing, and production infrastructure review. No production URL, hosting access, analytics, or Search Console access was available.

---

## 8. Approval gate

**This audit was strictly read-only.** No application source file was modified; `git status` is unchanged from session start apart from this `audit/` directory.

Nothing will be implemented without your explicit approval. The prioritised plan is in `360INVO_MASTER_REMEDIATION_ROADMAP.md`.

**Two items need information from you rather than engineering time:**
1. **Real publication dates and author attribution for the 7 insights posts** (SEO-04). I will not invent dates.
2. **Identity, role, and placement for the photograph you attached** (BRAND-03). I have not added it to the repository or acted on it.
