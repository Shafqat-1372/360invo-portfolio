# 360.Invo — Priority 1 Review Report

**Branch:** `improvements/audit-p0` · 7 commits · **not merged, not deployed**
**Date:** 2026-12-09

---

## 1. Verification

| Check | Result |
|---|---|
| `npm run typecheck` | ✅ clean |
| `npm run lint -- --max-warnings=0` | ✅ 0 problems |
| `npm test` | ✅ **50 passing** (was 36) |
| `npm run build` | ✅ 27/27 pages |
| `npm run verify` | ✅ exits 0 |
| `npm audit` (prod + dev) | ✅ 0 vulnerabilities |

**Runtime checks against a production server** (`next start`):

| Check | Result |
|---|---|
| Deleted scaffold SVGs | ✅ all 5 return **404** |
| `logo.jpg`, `founder.jpg` | ✅ both **200** |
| All 7 routes | ✅ all **200** |
| Security headers | ✅ all **6** still present |
| Homepage `<h1>` | ✅ renders, no inline opacity |
| `/about` founder section | ✅ name, designation, portrait, portfolio link all render |

---

## 2. What changed

### Contrast — WCAG 2.2 SC 1.4.3

`--color-ink-faint` `#64686f` → **`#8b8f99`**, one token fixing all 26 usages.

| Surface | Before | After | AA (4.5:1) |
|---|---:|---:|---|
| `abyss` #060709 | 3.60 | **6.22** | ✅ |
| `navy` #09090d | 3.55 | **6.14** | ✅ |
| `navy-elevated` #0e0f14 | 3.42 | **5.91** | ✅ |
| `navy-soft` #14161d | 3.23 | **5.58** | ✅ |

**Two corrections to my earlier audit, for the record:**
1. I previously quoted `#8b8f99` as "5.0:1". The actual minimum is **5.58:1** — I had understated it.
2. The original audit checked three surfaces. **`navy-soft` is also in use** (project-card headers) and was the *worst* case at 3.23:1. It is now covered, and the test gate checks all four.

Hierarchy is preserved: `ink-faint` (6.22) still sits clearly below `ink-muted` (7.60) on `abyss`, so the three-tier tonal system reads exactly as designed. A test asserts this.

### Focus not obscured — WCAG 2.2 SC 2.4.11

`html { scroll-padding-top: 6rem }` added. The header is `position: fixed`, so without it an element reached by keyboard traversal or an in-page anchor can land underneath it.

I also **removed** the two local `scroll-mt-32` utilities (`app/services/page.tsx`, `app/contact/page.tsx`). Scroll-margin and scroll-padding **add together**, so leaving them would have produced a ~14rem offset — visibly wrong. The global rule now governs uniformly.

### Mobile menu — WCAG 2.2 SC 2.1.2, 2.4.3, 4.1.2

| Before | After |
|---|---|
| plain `motion.div` | `role="dialog"` + `aria-modal="true"` + `aria-label="Site menu"` |
| no Escape handler | **Escape closes** |
| Tab escaped into hidden content behind the overlay | **Tab/Shift+Tab cycle within the dialog**; the toggle stays reachable so the menu can always be closed |
| focus never entered the dialog | **focus moves in on open** |
| focus lost on close | **restored to the toggle** |
| no `aria-controls` | toggle wired to `mobile-menu` |
| links did not dismiss | **links close the menu** |

Preserved: existing `aria-expanded`, scroll lock, and close-on-route-change.

### Founder section

Added **"Personal portfolio ↗"** beneath your details, linking the URL you supplied, with `rel="noopener noreferrer"` and an `sr-only` *"(opens in a new tab)"* cue for screen-reader users.

Per your instruction: **no employment history, qualifications, or personal claims were imported**, and personal/company contact details remain separate. A test enforces this — it fails if any employer, institution, qualification, or "N+ years" claim appears in the rendered output.

**No LinkedIn URL was added.** `Organization.sameAs` is untouched; I will not guess one.

### Asset cleanup

Removed 5 scaffold SVGs: `next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`.

**Verification before deletion:** searched every file type (not just `.tsx`) for both the filename and `/path` forms. Zero references in application code — **the only matches were inside my own audit write-ups**. `logo.jpg` and `founder.jpg` confirmed still referenced and retained. Post-deletion, all five return 404 and no broken references exist.

---

## 3. New tests (14)

`tests/Navbar.test.tsx` — 7 tests: toggle state and `aria-controls`; dialog role, `aria-modal`, accessible name; Escape closes; focus enters on open; focus restored on close; scroll lock acquired and released; link activation dismisses.

`tests/contrast.test.ts` — 7 assertions. **Parses the real tokens out of `globals.css`** rather than hardcoding values, so the gate cannot drift from the stylesheet. Checks all 5 text colours against all 4 surfaces, asserts the `ink-faint` < `ink-muted` hierarchy, and asserts `scroll-padding-top` is declared.

---

## 4. Files changed in P1

| File | Change |
|---|---|
| `app/globals.css` | `ink-faint` token; `scroll-padding-top` |
| `components/Navbar.tsx` | accessible dialog (+81 lines) |
| `components/FounderSection.tsx` | portfolio link |
| `data/site.ts` | `portfolioUrl` field |
| `app/services/page.tsx`, `app/contact/page.tsx` | removed redundant `scroll-mt-32` |
| `public/{next,vercel,file,globe,window}.svg` | **deleted** |
| `tests/Navbar.test.tsx`, `tests/contrast.test.ts` | new |

---

## 5. Honest status

### ✅ Implemented and verified
Contrast (computed + test-gated), `scroll-padding-top`, full dialog semantics with keyboard behaviour (7 tests), portfolio link, asset removal (runtime-confirmed 404/200).

### ⚠️ Implemented, not fully verified
- **Real screen-reader testing** — behaviour is asserted in jsdom, not confirmed with NVDA/JAWS/VoiceOver.
- **Real-device responsive testing** — layouts are responsive by construction and build clean; not opened on a physical phone or tablet.
- **Visual confirmation of the contrast change** — mathematically verified, not eyeballed in a browser.
- **No axe-core scan yet.** jsdom tests cover specific criteria, not a full automated sweep. Worth adding with Playwright.

### ❌ Not done
- **OG/social images** (P1-2 in the roadmap) — not started. Links still unfurl without an image.
- **Branded 404 / error boundaries** (P1-7) — not started.
- **Bundle size** — still ~245 KB gzip. framer-motion remains in 6 components. The Navbar rework kept `AnimatePresence`, so it is still a consumer.

---

## 6. Score movement — evidence-based

Only dimensions with verified changes are moved.

| Dimension | Baseline | Now | Evidence |
|---|---:|---:|---|
| Brand & positioning | 72 | **82** | Founder identity + portrait published; vendor logo removed from the domain. Still no OG image |
| Premium design | 80 | 82 | Leadership section built from existing primitives; no error/loading states yet |
| Architecture | 82 | 82 | Unchanged |
| Code quality | 80 | **88** | 50 tests from zero; lint at 0 warnings; typed throughout |
| Security | 55 | **88** | 0 advisories (was 1 critical + 2 high); 6 headers verified live |
| Performance & CWV | 58 | **72** | 78 → 0 SSR `opacity:0`; LCP element no longer hydration-gated. **Not 80+ — bundle unchanged and LCP unmeasured** |
| SEO | 62 | 64 | `founder` Person entity added. Canonicals, OG images, article dates all still missing |
| **WCAG 2.2 AA** | 58 | **86** | Contrast all 4 surfaces; SC 2.4.11; full dialog semantics. **Not higher — no axe sweep or screen-reader test** |
| Mobile & responsive | 72 | **84** | Menu now keyboard-operable and correctly announced |
| Portfolio presentation | 65 | **72** | Real human presence, named and titled |
| Lead generation | 30 | **58** | No false success, input preserved, unblockable fallbacks, 29 tests. **Not higher — still no server-side capture** |
| CI/CD | 20 | **38** | `npm run verify` gate + 50 tests exist. **No pipeline runs them yet** |
| Analytics | 5 | 5 | Untouched |
| **Overall** | **57** | **≈ 75** | |

**Target is 85+.** The remaining ~10 points sit almost entirely in four items: analytics (5), CI/CD (38), lead generation (58), and SEO (64) — which is exactly what Section 6 of your brief asks me to prepare. See `NEXT_PHASE_RECOMMENDATIONS.md`.

I am not claiming 85 now, and I have not moved any dimension without evidence.
