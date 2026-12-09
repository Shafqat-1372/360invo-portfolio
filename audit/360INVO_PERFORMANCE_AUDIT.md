# 360.Invo — Performance & Scalability Audit

**Scope:** Directive Phase 7.
**Method:** Production build analysis, prerendered HTML inspection, bundle measurement.
**Not performed:** Lighthouse runs, Core Web Vitals field data, load testing, runtime profiling, real-device testing. **No performance number below is a measured user-facing metric** — all are build-artifact measurements. Claims about LCP are reasoned from code, not observed.

---

## 1. Build facts

```
▲ Next.js 16.3.4 (Turbopack)
✓ Compiled successfully in 6.7s
✓ Generating static pages (27/27) in 1547ms
```

| Metric | Value |
|---|---|
| Routes | 27, **all prerendered** (○ Static / ● SSG) |
| Dynamic/server-rendered routes | **0** |
| Total client JS (all chunks) | **801.3 KB raw / 244.5 KB gzip** |
| Largest single chunk | 223.6 KB raw |
| Next 4 chunks | 161.9 / 131.8 / 110.0 / 34.4 KB raw |
| CSS | 51.9 KB raw (single file) |
| Largest static asset | `public/logo.jpg` — 24.1 KB |
| Build time | 6.7 s compile + 1.5 s generation |

Note: 801 KB is the **sum of all chunks across all routes**, not per-page first-load JS. Per-route first load is lower. Next.js 16's build output no longer prints per-route First Load JS, and it was not separately measured — **MISSING EVIDENCE**, flagged rather than estimated.

---

## 2. Findings

### PERF-01 — 78 elements server-render at `opacity: 0`, including the LCP element
**Severity: HIGH** · **VERIFIED**

**Evidence:**
```
$ grep -o 'opacity:0' .next/server/app/index.html | wc -l
78
$ grep -o 'style="[^"]*opacity:0[^"]*"' .next/server/app/index.html | head -3
style="opacity:0;transform:translateY(8px)"
style="opacity:0;transform:translateY(10px)"
style="opacity:0;transform:translateY(10px)"
```

**Root cause:** `components/Reveal.tsx:25` sets `initial={{ opacity: 0, y }}`, and `Reveal` is used **48 times across 20 files**. framer-motion serialises `initial` into inline styles during SSR. Independently, `components/Hero.tsx:30-34` applies the same pattern directly to the `<h1>`:

```tsx
<motion.h1
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.06, ... }}
  className="font-display ... text-4xl ... lg:text-7xl"
>
  Engineering Intelligent Solutions ...
```

**Consequences, in order of severity:**

1. **Blank page without JavaScript.** If the framer-motion bundle fails to load — network error, CDN issue, aggressive corporate proxy, script-blocking extension, or a JS error earlier in hydration — the visitor sees an empty `#060709` page. There is no `<noscript>` fallback and no CSS-only reveal path. The content is in the HTML but invisible.

2. **LCP is gated on hydration.** The `<h1>` is almost certainly the LCP element (largest text block, above the fold). It cannot paint until React hydrates *and* framer-motion runs its entry animation, which itself carries a 60 ms `delay` plus 500 ms `duration`. LCP is therefore bounded below by `JS download + parse + hydrate + 560 ms` rather than by the HTML response — on a slow 3G connection or a low-end device this is the difference between a ~1 s and a ~4 s LCP. **POTENTIAL** — the magnitude is reasoned, not measured; a Lighthouse run should confirm before and after.

3. **The static-generation advantage is forfeited.** The site prerenders 27 pages perfectly and then hides all of them behind a client-side animation framework. The architecture's main performance asset is neutralised by the presentation layer.

**Business impact:** LCP is a Core Web Vitals ranking factor; a site selling engineering competence that renders blank on a flaky connection fails on its own terms. The home page is also the primary landing surface for paid and organic traffic.

**Remediation — recommended approach (CSS-first, keeps the visual effect):**

Drive reveals with CSS animations gated on an `IntersectionObserver` class toggle, so the *default* state is visible and animation is additive:

```css
@media (prefers-reduced-motion: no-preference) {
  .reveal { opacity: 0; transform: translateY(14px); }
  .reveal.is-visible { opacity: 1; transform: none; transition: opacity .5s var(--ease-premium), transform .5s var(--ease-premium); }
}
```
With no JS, the `@media` block still hides content — so pair it with a `js-enabled` class set synchronously on `<html>`, scoping the hidden state to `html.js .reveal`. Without JS the class is never added and all content renders visible.

**Minimum viable fix if framer-motion is retained:** exempt above-the-fold content. Remove `initial={{ opacity: 0 }}` from the `<h1>`, eyebrow, subheading, and CTA row in `Hero.tsx:22-65`, and from the first `Reveal` on each page. This alone unblocks LCP even if the rest of the page keeps the current mechanism.

**Verification test:** build, then assert `grep -c 'opacity:0' .next/server/app/index.html` is 0 for above-the-fold elements; load the page with JS disabled and assert the `<h1>` is visible; run Lighthouse before/after and record the LCP delta.

---

### PERF-02 — 244 KB gzip of client JS for a static brochure site
**Severity: MEDIUM** · **VERIFIED**

framer-motion is imported in **9 component files** and is the dominant contributor. For comparison, the entire interactive surface of this site is: a scroll listener, a menu toggle, two category filters, and a form that calls `window.open`. None of that requires an animation runtime.

The site also ships `lucide-react` — tree-shakeable and correctly imported per-icon (`import { Menu, X, ArrowUpRight }`), so this is not a concern.

**Business impact:** on a mid-range Android over 4G, ~245 KB of gzip JS is roughly 1–2 s of download plus parse/execute on the main thread — all of it blocking the reveal of content that is already in the HTML (compounding PERF-01). Mobile is where B2B prospects first encounter a site shared via WhatsApp or LinkedIn.

**Remediation, in order of return:**
1. Fix PERF-01 by moving reveals to CSS. This removes framer-motion from ~7 of 9 files; `Reveal` is 48 of the usages.
2. Keep framer-motion only where it earns its weight — the `layoutId` shared-element nav indicator (`Navbar.tsx:89-93`) and the `AnimatePresence` mobile menu — or replace both and drop the dependency entirely.
3. If retained, upgrade: **framer-motion 13.2.0 → 15.0.2** (two majors behind; later versions ship a smaller core and a `LazyMotion` path).

**Verification test:** record `find .next/static/chunks -name '*.js' | xargs cat | gzip -c | wc -c` before and after; target <120 KB gzip.

---

### PERF-03 — 51.9 KB CSS
**Severity: LOW** · **VERIFIED**

Reasonable for Tailwind v4 with a custom theme layer, and it is a single cacheable file. Flagged only as a baseline to watch; no action recommended now.

---

### PERF-04 — Universal selector applies `border-color` to every element
**Severity: LOW** · **VERIFIED** — `app/globals.css:68-70`

```css
* { border-color: var(--color-line); }
```

Applies an inherited-value lookup to every node in the document. On a page with a few thousand nodes the cost is small but non-zero, and it overrides Tailwind's own border-colour defaults globally rather than through the theme layer.

**Remediation:** express the default through `@theme` instead, or scope to elements that actually use borders. Low priority — measure before acting.

---

### PERF-05 — Logo is a 24 KB JPEG used at 40×40 and as the favicon
**Severity: LOW** · **VERIFIED**
**Files:** `public/logo.jpg`, referenced at `components/Navbar.tsx:62`, `components/Footer.tsx`, and `app/layout.tsx:72` (`icons.icon`)

`next/image` is used correctly with `fill`, `sizes="40px"`, and `priority` — so the navbar instance is optimised and served at an appropriate size. The issue is the source asset: a raster JPEG for what is a logo. Using it as the favicon (`layout.tsx:72`) means browsers download a 24 KB JPEG for a 16–32 px icon, and `app/favicon.ico` already exists separately.

**Remediation:** supply an SVG logo for crisp rendering at all sizes; keep `favicon.ico` as the icon and drop the `icons.icon: "/logo.jpg"` override.

---

## 3. Phase 7 checklist — explicit disposition

| Item | Finding |
|---|---|
| Frontend bundle size | **PERF-02** — 244 KB gzip, dominated by framer-motion |
| Rendering performance | **PERF-01** — all content gated on hydration |
| API response times | **N/A** — no API |
| Database query efficiency / N+1 | **N/A** — no database |
| Caching strategy | Static assets get Next's default immutable hashing. **No HTTP cache headers configured** (`next.config.ts` is empty) — relies entirely on host defaults. MISSING EVIDENCE: host unknown |
| Pagination | **Absent.** 8 projects and 7 insights render in full. Fine now; needs pagination or virtualisation past ~50 items |
| Lazy loading | `next/image` lazy-loads by default (navbar logo correctly opts out with `priority`). No route-level `dynamic()` splitting — not currently warranted |
| Image optimization | `next/image` used correctly; source asset is suboptimal (**PERF-05**) |
| Memory consumption | **Not measured.** No runtime profiling performed |
| Concurrent requests | **N/A** — static files, no per-request compute |
| Background jobs / queues | **None, and none needed** |
| Resource utilization | **Not measured** — no deployed environment available |
| Large datasets | **N/A** — 834 lines of static content total |
| Application startup time | Build: 6.7 s compile + 1.5 s generation. No server startup to measure (static output) |

---

## 4. Scaling scenarios — answered honestly

**For a fully static corporate site, user-count scaling is close to a non-issue.** 27 prerendered HTML files behind a CDN cost the same to serve at any traffic volume. There is no database, no connection pool, no session store, no queue, and no per-request compute. The only ceiling is CDN bandwidth and egress billing.

This matches the architecture Apple, Stripe, and NVIDIA use for their own marketing surfaces, and it is the right call here.

| Scenario | What actually changes |
|---|---|
| 1,000 users | Nothing. Within any free hosting tier. |
| 10,000 users | Nothing architecturally. Bandwidth cost becomes visible — fixing PERF-02 (244 KB → ~120 KB gzip) roughly halves it. |
| 100,000 users | Still no architectural change. CDN configuration and cache-header tuning become worth doing deliberately rather than by host default. |
| Content growth to ~200 items | Build time grows; consider ISR for `/insights` and moving content out of `data/*.ts` |

**The real bottleneck at every tier above is not infrastructure — it is PERF-01 and the lead-capture gap.** Driving 100,000 visitors to a site that renders blank without JavaScript and silently drops form submissions scales the *loss*, not the business. Fix those two before spending anything on traffic acquisition.
