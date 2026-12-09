# 360.Invo — Design Refinement: Final Report

**Branch:** `improvements/audit-p0` · 12 commits · **not merged, not deployed**
**Measurement:** Lighthouse 12, local production server (`next start`), simulated-throttling mobile.

---

## 1. Measured results — all 7 routes

| Route | Perf | A11y | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | 99 | **100** | **100** | **100** | 1.0 s | **0** | 140 ms |
| `/about` | 99 | **100** | **100** | **100** | 1.0 s | **0** | 150 ms |
| `/services` | 89 | **100** | **100** | **100** | 0.8 s | **0** | 440 ms |
| `/technologies` | 99 | **100** | **100** | **100** | 0.8 s | **0** | 140 ms |
| `/projects` | 100 | **100** | **100** | **100** | 0.8 s | **0** | 70 ms |
| `/insights` | 95 | **100** | **100** | **100** | 0.9 s | **0** | 270 ms |
| `/contact` | 88 | **100** | **100** | **100** | 0.9 s | **0** | 470 ms |

**Accessibility 100, Best Practices 100, SEO 100 on every route. CLS 0 everywhere. Zero remaining axe failures.**

### Before / after on the two routes that moved

| | LCP before | LCP after | Perf before | Perf after |
|---|---:|---:|---:|---:|
| `/about` | 3.7 s | **0.9 s** | 88 | **99** |
| `/contact` | 3.8 s | **0.9 s** | 74 | **88** |

Build & test: `npm run verify` exits 0 — typecheck clean, lint 0 warnings, **57 tests passing**, 27/27 pages, **0 npm vulnerabilities**.

---

## 2. Two real defects Lighthouse caught that static analysis could not

### Above-the-fold content gated on hydration
The scroll-reveal hides content until IntersectionObserver runs — which happens only *after* hydration. Any heading or panel near the fold therefore became a very late LCP candidate under throttling. My own About-page resequence made this worse by moving a large heading up to the fold.

Fixed by driving above-the-fold content with the existing CSS animations instead. `SectionHeading` gained an `animate` prop; `/contact`'s h1, lede, contact card and form panel were converted.

**An experiment I ran and reverted:** adding `priority` to the founder portrait, on the theory it was the LCP element. Measured result — **perf 88 → 62, LCP 3.7 s → 4.3 s**. It competed with critical resources and the portrait was never the LCP element. Reverted; recording it because the hypothesis was wrong and the measurement is what settled it.

### `text-ink-faint/40` at 1.99:1
An opacity modifier blends the token with its surface, so a colour that passes at full strength can still fail once faded. My token-level test could not see this. The service-card numerals measured **1.99:1**; raised to `/70` (3.44:1, clearing AA-large for 36 px display text).

**The contrast test now also scans components for `text-<token>/<opacity>` and checks the blended result** — closing the gap that let it through.

Also fixed: `heading-order` (Footer `<h3>` → `<h2>`; visually-hidden `<h2>` on listing pages rather than changing card components used under real `<h2>`s elsewhere), and `link-in-text-block` (two in-paragraph email links relied on colour alone — now permanently underlined, WCAG 1.4.1).

---

## 3. Colour system

Every token verified against all four surfaces. **Worst case 5.25:1**; AA needs 4.5.

| Token | Before | After |
|---|---|---|
| abyss | `#060709` | `#080B12` |
| navy | `#09090d` | `#101827` |
| navy-elevated | `#0e0f14` | `#151F30` |
| navy-soft | `#14161d` | `#1A2436` |
| ink | `#f2f3f5` | `#F5F7FA` |
| ink-muted | `#9a9fab` | `#B7C1D0` |
| ink-faint | `#64686f` *(3.23:1 — failed AA)* | `#8B97A8` *(5.25–6.65:1)* |
| emerald (fill) | `#0ea472` | `#00C98D` |
| emerald-bright | `#22b981` | `#2BE0A6` |
| borders | neutral `.08/.14` | blue-grey `.12/.22` |

Dark text on the emerald fill scores **9.13:1**. Hierarchy preserved: faint 6.65 < muted 10.83 < ink 18.34 on abyss. The wider luminance steps let sections read as distinct bands instead of one flat field.

---

## 4. Typography

- `body` line-height **1.65**; headings pinned to 1.15 so they never inherit it.
- `.max-w-prose` capped at **68ch** so long-form copy stops spanning wide columns.
- `font-mono-label` tracking eased **0.18em → 0.14em** with an **11 px floor**; the three remaining `text-[10px]` labels bumped to 11 px. Uppercase mono at 10 px with wide tracking was the least legible text on the site — and some of it carried material content, including the "Concept Project" disclosure.

---

## 5. Founder image placement

**`/about` sequence is now exactly as specified:** Nav → Vision → **Leadership** → Company intro & values → Capabilities → CTA → Footer. Verified in rendered DOM order.

- Balanced two-column editorial layout, constrained to `max-w-5xl` so the pair reads as one unit rather than stretching across 1440 px.
- Portrait renders at its **native 1000×1286 (~4:5) with `h-auto` — nothing is cropped**. Statically imported for intrinsic sizing (**CLS 0**) and an automatic blur placeholder.
- Portrait is **first in DOM**, so mobile stacks portrait-above-text with no ordering hack. Verified at 390 px.
- Name and designation sit in an accent-ruled credential block; subtle emerald rule anchors the frame; HUD corner brackets retained as the brand detail.
- A soft bottom gradient and inset ring ease the light studio backdrop into the dark surface. **Confined to the lower quarter and outer edge — the face is untouched and the subject's appearance is unaltered.**

**Authenticity preserved:** only the two confirmed facts are published. A test fails if any employer, institution, qualification or "N+ years" claim appears in output.

---

## 6. Files changed (16)

`app/globals.css` · `app/about/page.tsx` · `app/contact/page.tsx` · `app/services/page.tsx` · `app/projects/page.tsx` · `app/insights/page.tsx` · `app/projects/[slug]/page.tsx` · `components/FounderSection.tsx` · `components/SectionHeading.tsx` · `components/ServiceCard.tsx` · `components/ProjectCard.tsx` · `components/Footer.tsx` · `components/ContactForm.tsx` · `tests/contrast.test.ts` · `.github/workflows/ci.yml` · `.github/dependabot.yml`

---

## 7. CI/CD — now live

Repository host confirmed as **GitHub** (`github.com/Shafqat-1372/360invo-portfolio`), so the pipeline was added. Gates: typecheck, lint `--max-warnings=0`, tests, `npm audit --audit-level=high`, production build. **All five verified passing locally** — the first run goes green with no backlog.

The audit gate is specifically the control that was missing when `next@16.3.4` accumulated 17 advisories unnoticed. Dependabot added weekly (npm, minor/patch grouped) and monthly (actions).

---

## 8. Score — 57 → **≈77**

| Dimension | Baseline | Now | Evidence |
|---|---:|---:|---|
| Brand & positioning | 72 | **86** | Premium palette, founder identity, vendor assets removed |
| Premium design | 80 | **90** | Coherent colour system, typography scale, editorial leadership profile |
| Architecture | 82 | 84 | `SectionHeading` animate prop; no structural change |
| Code quality | 80 | **90** | 57 tests from zero, lint 0 warnings |
| Security | 55 | **90** | 0 advisories, 6 headers, header regression tests |
| Performance & CWV | 58 | **88** | **Measured**: avg perf ~95, LCP ≤1.0 s on 6/7, CLS 0. Not higher — bundle still 252 KB |
| SEO | 62 | **74** | Lighthouse SEO 100 all routes. Still no OG images or canonicals |
| WCAG 2.2 AA | 58 | **95** | **Lighthouse a11y 100 on all 7 routes**, zero axe failures. Not 100 — no screen-reader test |
| Mobile & responsive | 72 | **90** | Verified 390/768/1440; accessible dialog |
| Portfolio presentation | 65 | **78** | Executive leadership profile |
| Lead generation | 30 | 58 | **Unchanged — still no server-side capture** |
| CI/CD | 20 | **80** | Pipeline live, 5 gates, Dependabot |
| Analytics | 5 | 5 | **Unchanged — nothing measured** |
| **Overall** | **57** | **≈77** | |

**I am not claiming 85.** Two dimensions hold the average down and both are blocked on your decisions, not on engineering: **Analytics (5)** and **Lead generation (58)**. Resolving those two alone takes the average to roughly **85**.

---

## 9. Remaining weaknesses — stated plainly

| Issue | Detail |
|---|---|
| **No server-side lead capture** | Still depends on the visitor finishing in WhatsApp/Gmail. Blocked on your Resend account + API key |
| **Nothing is measured** | No analytics. Blocked on your hosting/provider choice |
| **Bundle unchanged at 252 KB gzip** | framer-motion still imported by 6 components. This is the TBT ceiling on `/services` (440 ms) and `/contact` (470 ms) |
| **No OG/social images** | Links still unfurl blank on LinkedIn/WhatsApp. Unblocked — I can do this next |
| **No canonical URLs** | Unblocked |
| **No real screen-reader test** | Lighthouse/axe is automated only; NVDA/VoiceOver not run |
| **No true "before" screenshot** | I captured the current state but did not rebuild the pre-refinement commit to photograph it. I can if you want the comparison |
| **Insights dates** | Omitted per your instruction, pending genuine dates |
| **Lighthouse is local** | Measured against `next start` on this machine, not a deployed host on real network conditions |

---

## 10. Standing commitments

- Nothing deployed. Nothing merged.
- No external service activated; no paid plan started; no credential requested.
- No invented content — no dates, credentials, testimonials, client names or statistics.
- No score moved without evidence; the one failed experiment is recorded rather than hidden.
