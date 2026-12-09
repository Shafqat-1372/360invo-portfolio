# 360.Invo — Architecture Audit

**Scope:** Directive Phases 1, 2, 11. Marketing website repository.
**Status of every finding below:** VERIFIED unless marked otherwise.

---

## 1. Architecture map

```
┌─────────────────────────────────────────────────────────────┐
│ BUILD TIME (next build — Turbopack)                         │
│                                                             │
│   data/*.ts  ──┐   11 TypeScript modules, 834 lines         │
│   (content)    │   projects, blog, services, technologies,  │
│                │   industries, process, pillars, ecosystem, │
│                │   architecture, nav, site                  │
│                ▼                                            │
│   app/**/page.tsx (7 routes + 2 dynamic)                    │
│   generateStaticParams() → 8 projects + 7 insights          │
│                ▼                                            │
│   27 prerendered static pages + robots.txt + sitemap.xml    │
└─────────────────────────────────────────────────────────────┘
                 ▼
┌─────────────────────────────────────────────────────────────┐
│ RUNTIME (browser)                                           │
│   Static HTML → React hydration → framer-motion reveals     │
│                                                             │
│   Only stateful paths:                                      │
│     • Navbar      scroll position, mobile menu open/close   │
│     • ProjectsGrid / InsightsGrid   category filter         │
│     • ContactForm form state → window.open(wa.me | gmail)   │
│                                                             │
│   NO fetch. NO server action. NO API. NO database.          │
└─────────────────────────────────────────────────────────────┘
```

**Data flow conclusion:** there is no persistence layer, and for a corporate portfolio site there should not be one. Every feature traced terminates either in prerendered HTML or, for the contact form, in a third-party URL handed to `window.open`. This is the correct architecture for the brief — a fully static, CDN-servable marketing site with no runtime state to secure, back up, or scale. The one exception is lead capture, which genuinely does need a server path (see `360INVO_LEAD_GENERATION_AUDIT.md`).

---

## 2. Stack inventory

| Layer | Technology | Version | Notes |
|---|---|---|---|
| Framework | Next.js (App Router) | 16.3.4 | Pinned exactly; 17 open advisories — see security report |
| UI runtime | React / React DOM | 19.2.8 | Pinned exactly |
| Language | TypeScript | 5.9.3 | `strict: true`, `tsc --noEmit` clean |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) | 4.3.3 | CSS-first `@theme inline` config, no `tailwind.config.js` |
| Animation | framer-motion | 13.2.0 | **2 major versions behind** (latest 15.0.2) |
| Icons | lucide-react | 1.39.0 | **50 minor versions behind** (latest 1.89.0) |
| Utility | clsx | 2.1.1 | Wrapped by `lib/utils.ts` |
| Bundler | Turbopack | (bundled) | Default in Next 16 |

**Dependency count: 5 runtime, 9 dev.** This is an appropriately minimal tree. No unused runtime dependency was found — all 5 are imported in source.

---

## 3. Findings

### ARCH-01 — `ProjectsGrid` and `InsightsGrid` are 83% duplicate code
**Severity:** High (maintainability) · **VERIFIED**
**Files:** `components/ProjectsGrid.tsx` (46 lines), `components/InsightsGrid.tsx` (46 lines)

After normalising domain identifiers, **38 of 46 lines are byte-identical**, and the 8 differing lines differ only in type parameters and the data module imported. Both components implement the same filter-chip + responsive-grid pattern, including identical `className` strings, identical `role="group"`, identical `aria-pressed` logic and identical `useMemo` filtering.

**Technical explanation:** the filter mechanism is generic over `{ slug, category }` but was copy-pasted per entity type.

**Business impact:** every filter behaviour change — URL state, result-count announcement, empty state, keyboard roving-tabindex, analytics — must be implemented twice and will drift. Two of the accessibility fixes in this audit (UX-04, UX-05) touch both files for the same reason.

**Remediation:** extract `components/FilterableGrid.tsx`, generic over `T extends { slug: string; category: string }`, taking `items`, `renderItem`, and `filterLabel` props. Both call sites collapse to ~10 lines.

**Verification test:** render both pages, assert identical filter semantics; assert the extracted component is imported by exactly 2 call sites and that `ProjectsGrid`/`InsightsGrid` contain no `useState`.

---

### ARCH-02 — No error, loading, or not-found boundaries anywhere
**Severity:** High · **VERIFIED**
**Evidence:** `find app -name 'error.tsx' -o -name 'global-error.tsx' -o -name 'not-found.tsx' -o -name 'loading.tsx'` → **no results**.

The App Router provides per-segment error isolation through `error.tsx` and `global-error.tsx`. Neither exists. `app/projects/[slug]/page.tsx:54` and `app/insights/[slug]/page.tsx:37` both call `notFound()`, which renders Next's **unstyled default 404** — a stark white page on a site whose entire identity is a dark `#060709` theme.

**Realistic scenario:** a visitor follows a stale link to `/projects/old-slug` from a search result or an outdated deck. They land on an unbranded white error page and leave. For a consultancy whose site *is* the credibility pitch, this directly contradicts the product claim.

**Remediation:** add `app/not-found.tsx` (branded, with navigation back to `/projects` and `/insights`), `app/error.tsx` (segment reset boundary), and `app/global-error.tsx` (root layout failure fallback).

**Verification test:** request `/projects/does-not-exist` and assert the branded 404 renders with a 404 status; force a render throw in a child and assert `error.tsx` catches it rather than blanking the page.

---

### ARCH-03 — Content model is hardcoded TypeScript; every copy edit is a code deploy
**Severity:** Medium (strategic) · **VERIFIED**
**Files:** `data/*.ts` — 11 modules, 834 lines. Largest: `data/blog.ts` (227), `data/projects.ts` (155), `data/services.ts` (127).

Content is well-typed (`ProjectCategory` union, `BlogPost` type) and cleanly separated from presentation — this is the *right* structure for the current size. The constraint is organisational, not technical: publishing a blog post requires a developer, a branch, a build, and a deploy. Marketing cannot ship independently.

**ASSUMPTION (flagged):** that non-developers at 360.Invo will eventually need to publish. If content will always be developer-authored, this is not a defect and should be closed as "won't fix."

**Remediation path, in increasing cost:** (a) keep as-is; (b) migrate `data/blog.ts` to MDX files under `content/` with frontmatter; (c) adopt a git-backed headless CMS. **Do not adopt (c) before publishing cadence justifies it** — the directive explicitly warns against unnecessary enterprise complexity, and at 7 posts this would be exactly that.

---

### ARCH-04 — `categoryIcon` map duplicated verbatim across two files
**Severity:** Medium · **VERIFIED**
**Files:** `components/ProjectCard.tsx:6-15` and `app/projects/[slug]/page.tsx:11-20`

An identical 8-entry `Record<Project["category"], typeof Cpu>` is declared twice, with the same imports of the same 8 lucide icons.

**Business impact:** adding a 9th `ProjectCategory` to `data/projects.ts` produces a **TypeScript error in two places** — which is the good case. The bad case is editing one map and not the other, producing a card and a detail page with mismatched icons.

**Remediation:** move to `data/projects.ts` as `export const categoryIcon` beside the `ProjectCategory` union it keys, or to a new `lib/category-icons.ts`. Both consumers import it.

---

### ARCH-05 — Unused import
**Severity:** Low · **VERIFIED**
**File:** `components/ContactForm.tsx:8` — `import Button from "@/components/Button";`

`Button` is imported but never used; the form's two actions are raw `<button>` elements at `ContactForm.tsx:209-223` carrying hand-written class strings. This is the **only** lint warning in the codebase (`npx eslint .` → 1 problem, 0 errors).

This is a symptom of ARCH-06, not an isolated slip: the import was likely added during an in-progress migration to the shared `Button` component that was not completed.

---

### ARCH-06 — Design system is partially adopted; form primitives sit outside it
**Severity:** Medium · **VERIFIED**
**Files:** `components/Button.tsx` (shared, used in Navbar/Hero/CTASection), vs. `components/ContactForm.tsx:233-277` (local `inputClass()` and `Field` helpers)

The codebase has a genuine shared design layer — `Button`, `Container`, `Eyebrow`, `SectionHeading`, `Reveal`, `CornerBrackets`, plus centralised tokens in `app/globals.css:3-52`. But the contact form, the single highest-value interaction on the site, bypasses it: it defines its own input styling and its own label/error wrapper locally, and its submit buttons are hand-rolled rather than `Button` instances with the `clip-corner` signature treatment every other CTA on the site uses.

**Business impact:** the form visually diverges from the rest of the site (rounded `rounded-full` pills and `rounded-xl` inputs vs. the hard-edged `clip-corner` language established in `globals.css:139-145`), and input styling cannot be reused by any future form.

**Remediation:** promote `Field` and `inputClass` into `components/Field.tsx` and `components/Input.tsx`; convert the two submit buttons to `Button` instances; remove the now-used import flagged in ARCH-05.

---

### ARCH-07 — `lib/utils.ts` wraps `clsx` without adding behaviour
**Severity:** Low (informational) · **VERIFIED**
**File:** `lib/utils.ts:3-5`

`cn()` is a pass-through to `clsx`. In the common shadcn-derived form this helper also calls `twMerge` to resolve conflicting Tailwind classes. Here it does not.

**Consequence:** conflicting classes do not merge — e.g. `cn("rounded-md", className)` where a caller passes `rounded-full` yields both classes, and the winner is decided by CSS source order, not call order. `components/Button.tsx:45` composes exactly this way and `Navbar.tsx:152` passes an overriding `className`.

**POTENTIAL** — no concrete visual defect from this was observed during the audit; it is a latent footgun rather than a confirmed bug. Either add `tailwind-merge`, or document that `cn` is append-only so callers stop expecting override semantics.

---

## 4. Architecture assessments the directive asked for, answered directly

| Question | Finding |
|---|---|
| Separation of concerns | **Good.** Content (`data/`) / presentation (`components/`) / routing (`app/`) / logic (`lib/`) are cleanly split. |
| Modular architecture | **Good for current size.** Flat `components/` with a `home/` subfolder for page-specific sections is proportionate at 33 components. |
| Code duplication | **Two verified instances** — ARCH-01 (83% of two files), ARCH-04 (an 8-entry map). |
| Dependency management | **Adequate, inconsistent.** 5 runtime deps, none unused. `next`/`react`/`react-dom` pinned exactly; everything else uses carets. No automated update tooling. |
| Business logic separation | **N/A** — the only domain logic is `lib/validation.ts` (35 lines), which is correctly isolated and pure. |
| Reusability | **Partial** — see ARCH-06. |
| Naming conventions | **Consistent.** PascalCase components, camelCase functions, kebab-case routes and slugs. No abbreviations or single-letter names outside map callbacks. |
| Error handling | **Absent.** See ARCH-02. There is no `try`/`catch` anywhere in the codebase and no error boundary. |
| Maintainability | **Good.** 2,684 lines of TSX across 40 files; largest file is 277 lines. No function exceeds ~40 lines. |
| Scalability | Content scales linearly to maybe 50–100 items before `generateStaticParams` build time and the hardcoded content model become friction points. |
| Circular dependencies | **None found.** Dependency direction is strictly `app/` → `components/` → `lib/`+`data/`. `data/` imports nothing from `components/`. |
| Dead code | **One unused import** (ARCH-05). No unreferenced component files — all 33 are imported by at least one consumer. |
| Unused components | **None.** Verified by cross-referencing imports. |
| Inconsistent patterns | **Two** — ARCH-06 (design system bypass) and the mixed exact-pin/caret dependency policy. |
| TODO / FIXME / HACK | **Zero.** `grep -rni "todo\|fixme\|hack"` across `app/ components/ lib/ data/` → no matches. |
| Unsafe type casting | **No `any`, no `@ts-ignore`, no non-null `!` assertions found.** Three `as const`/`as T[]` narrowings in `ProjectsGrid.tsx:8`, `InsightsGrid.tsx:8`, and both `[...categories] as const` spreads — all sound. |

---

## 5. Scaling verdict (honest)

**A fully static site served from a CDN has flat scaling characteristics with respect to traffic.** 27 prerendered HTML files cost the same to serve to 1,000 or 1,000,000 visitors. There is no database, no connection pool, no queue, and no per-request compute to saturate. The only ceiling is CDN bandwidth and egress cost.

This is a genuine architectural strength and matches how Apple, Stripe, and NVIDIA serve their own marketing and documentation surfaces: prerender everything, push it to the edge, keep dynamic behaviour to a minimum.

**Where content volume does eventually bite:**

| Content scale | What changes |
|---|---|
| Current (8 projects, 7 insights) | Nothing |
| ~50 items | Add pagination or filtering-with-URL-state (P2-7); build time still trivial |
| ~200+ items | `generateStaticParams` build time becomes noticeable; consider ISR for insights, and move content out of `data/*.ts` (ARCH-03) |
| Frequent publishing by non-developers | The hardcoded content model is the binding constraint, not infrastructure (ARCH-03 / P3-5) |

**The practical bottleneck today is not infrastructure — it is PERF-01 and the lead-capture gap.** Driving more traffic to a site that renders blank without JavaScript and silently drops form submissions scales the loss, not the business.
