# 360.Invo — Testing & Quality Assurance Audit

**Scope:** Directive Phase 9.

---

## 1. Current state

**There are no tests. There is no test infrastructure.** · **VERIFIED**

```
$ find . -name '*.test.*' -o -name '*.spec.*' | grep -v node_modules
(no results)

$ ls jest.config* vitest.config* playwright.config* cypress.config*
ls: cannot access ...: No such file or directory
```

| Test type (per directive) | Present | Count |
|---|---|---|
| Unit tests | ❌ | 0 |
| Integration tests | ❌ | 0 |
| End-to-end tests | ❌ | 0 |
| API tests | ❌ | 0 (no API to test) |
| Security tests | ❌ | 0 |
| Accessibility tests | ❌ | 0 |
| Database tests | ❌ | 0 (no database) |
| Regression tests | ❌ | 0 |
| Accessibility tests | ❌ | 0 |
| Visual regression tests | ❌ | 0 |

**Testing score: 3 / 100.** The 3 points acknowledge that two quality gates *do* exist and *do* pass — they are simply not tests:

```
$ npx tsc --noEmit          → clean
$ npx eslint .              → 1 warning, 0 errors
$ npx next build            → 27/27 pages generated
```

`strict: true` in `tsconfig.json` is doing meaningful defect-prevention work here, and the absence of `any`, `@ts-ignore`, and non-null assertions across the codebase means the type checker is a genuine safety net rather than a formality. It is not a substitute for tests.

---

## 2. Risk created by zero coverage

The practical consequence is not abstract. Every remediation recommended in this audit is a change to code that **nothing verifies**:

| Planned change | What could silently break | Currently detected by |
|---|---|---|
| `next` 16.3.4 → 16.5.1 (SEC-01) | Build output, static generation, image handling | Nothing (manual build only) |
| `--color-ink-faint` token change (UX-01) | Contrast on 26 usages; unintended visual drift | Nothing |
| Contact form submission rewrite (LEAD-02) | Validation, encoding, success/failure states | Nothing |
| Removing `opacity:0` SSR (PERF-01) | Every reveal animation on 20 files | Nothing |
| Extracting `FilterableGrid` (ARCH-01) | Filter behaviour on 2 pages | Nothing |
| framer-motion 13 → 15 (PERF-02) | Every animation; `layoutId` nav indicator | Nothing |

**This is the argument for building test infrastructure *before* executing the roadmap, not after.** The P0 fixes touch the highest-value paths on the site with no regression net underneath them.

---

## 3. Untested critical workflows

Ranked by business consequence of silent failure:

| # | Workflow | Entry point | Why it matters |
|---|---|---|---|
| 1 | **Contact form validation + message construction** | `lib/validation.ts`, `data/site.ts` | The revenue path. A malformed `wa.me` URL or a validation regression loses leads with no error anywhere |
| 2 | **Contact form submission outcome** | `components/ContactForm.tsx:57-75` | Currently defective (LEAD-01); after the fix, this is the single most important behaviour to lock down |
| 3 | **Static route generation** | `generateStaticParams` in both `[slug]` routes | A data-shape change silently drops pages from the build and the sitemap |
| 4 | **404 handling for unknown slugs** | `app/projects/[slug]`, `app/insights/[slug]` | `notFound()` path is unstyled today (ARCH-02); must not regress after the fix |
| 5 | **Accessibility baseline** | All pages | Two AA failures already present (UX-01, UX-02); nothing prevents a third |
| 6 | **Category filtering** | `ProjectsGrid`, `InsightsGrid` | Duplicated logic (ARCH-01) will drift between the two copies |
| 7 | **Reading-time calculation** | `lib/reading-time.ts` | Pure, trivially testable, currently unverified |
| 8 | **SEO metadata + sitemap integrity** | `app/sitemap.ts`, `generateMetadata` | Silent SEO loss is invisible until traffic drops |

For a corporate portfolio site, this list *is* the critical-workflow set. There is no application state, no user account, and no transaction to test — the business-critical surface is lead capture, content rendering, discoverability, and accessibility. Tests should concentrate there rather than chasing coverage percentage across presentational components.

---

## 4. Recommended testing strategy

Proportionate to a 78-file static site — not an enterprise test pyramid imposed for appearance.

### Tier 1 — Unit (Vitest) · highest value per hour

`lib/validation.ts` is pure, dependency-free, and 35 lines. It is the ideal first test file and covers the most business-critical logic on the site.

```
npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/user-event
```

| Target | Cases |
|---|---|
| `validateContactForm` | each required field empty; valid/invalid email shapes; every max-length boundary (name 120, email 254, phone 40, company 160, description 4000); the whitespace-name edge noted in SEC-06 |
| `sanitizeText` | `<`/`>` stripping; 4000-char truncation; trimming |
| `formatContactMessage` | optional fields omitted when blank; field ordering stable |
| `gmailComposeHref` / `whatsappHref` | **percent-encoding of `&`, `=`, `#`, newlines, emoji** — a regression here corrupts every lead |
| `getReadingTime` | minimum of 1; 200 wpm rounding |

### Tier 2 — Component (Vitest + Testing Library)

| Target | Assertions |
|---|---|
| `ContactForm` | errors render on empty submit; `aria-describedby`/`role="alert"` wired; **form state preserved when `window.open` returns `null`**; success screen only on confirmed open |
| `ProjectsGrid` / `InsightsGrid` | filter narrows results; `aria-pressed` tracks selection; "All" restores full set |
| `Navbar` | menu toggles; `aria-expanded` correct; closes on route change; **after UX-02: Escape closes and focus is trapped** |

### Tier 3 — E2E + accessibility (Playwright + axe-core) · highest ROI for this site

```
npm i -D @playwright/test @axe-core/playwright
```

| Target | Assertions |
|---|---|
| **axe scan on all 7 top-level routes** | zero serious/critical violations — directly guards UX-01 and UX-02 |
| **No-JS render** | with `javaScriptEnabled: false`, the `<h1>` is visible — directly guards PERF-01 |
| Navigation | every `navLinks` entry resolves 200; active state renders |
| 404 | `/projects/does-not-exist` returns 404 and renders branded content |
| Sitemap | `/sitemap.xml` contains one entry per project and insight |
| Contact flow | fill → validate → assert the generated URL contains correctly encoded values |

### Tier 4 — Build & supply-chain gates (CI)

| Gate | Command |
|---|---|
| Types | `tsc --noEmit` |
| Lint | `eslint . --max-warnings=0` *(would fail today on ARCH-05 — fix the unused import first)* |
| Build | `next build` |
| Dependencies | `npm audit --omit=dev --audit-level=high` *(would fail today on SEC-01 — this is the point)* |
| Contrast | a script asserting every token pair used on <18px text clears 4.5:1 |

---

## 5. Suggested rollout

| Phase | Work | Effort | Unblocks |
|---|---|---|---|
| 1 | Vitest + Tier 1 unit tests on `lib/` | ~half day | Safe refactoring of validation/URL logic |
| 2 | CI running types + lint + build + audit | ~half day | Catches SEC-01-class drift permanently |
| 3 | Playwright + axe on 7 routes + no-JS check | ~1 day | Regression net for UX-01, UX-02, PERF-01 |
| 4 | Component tests for `ContactForm` | ~half day | Locks down the revenue path after the LEAD-01/02 fix |
| 5 | Component tests for grids + navbar | ~half day | Safe `FilterableGrid` extraction (ARCH-01) |

**Realistic target: ~3 days of work to move Testing from 3/100 to roughly 65/100** and, more importantly, to make the rest of this roadmap safe to execute.

**Deliberately not recommended:** 100% coverage targets, snapshot tests of presentational markup (high churn, low signal on a design-led site), or visual regression tooling at this size. Coverage percentage is the wrong metric here — the eight workflows in §3 are the target.
