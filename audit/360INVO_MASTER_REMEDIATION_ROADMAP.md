# 360.Invo — Master Remediation Roadmap

**Subject:** 360.Invo corporate portfolio website
**Status:** Proposed. **No code has been changed.** Awaiting your explicit approval.
**Guiding constraint:** preserve the existing identity and every working feature. Nothing below is a rewrite, and nothing adds complexity for its own sake.

Each P0/P1 item specifies: priority, affected files, root cause, proposed solution, risk, dependencies, acceptance criteria, and regression tests.

---

## Priority summary

| ID | Title | Dimension | Priority | Effort |
|---|---|---|---|---|
| **P0-1** | Fix contact-form failure handling | 11 | P0 | 3 h |
| **P0-2** | Upgrade `next` 16.3.4 → 16.5.1 | 5 | P0 | 1 h |
| **P0-3** | Add security headers | 5 | P0 | 1 h |
| **P0-4** | Add analytics + conversion events | 13 | P0 | 4 h |
| **P1-1** | Fix `ink-faint` contrast (WCAG 2.2 AA) | 8 | P1 | 15 min |
| **P1-2** | Social share images (OG/Twitter) | 1, 7 | P1 | 4 h |
| **P1-3** | Remove `opacity:0` SSR dependency | 6 | P1 | 4 h |
| **P1-4** | Mobile menu → accessible dialog | 8, 9 | P1 | 4 h |
| **P1-5** | Add CI pipeline | 12 | P1 | 3 h |
| **P1-6** | Error tracking + uptime monitoring | 13 | P1 | 2 h |
| **P1-7** | Branded 404 + error boundaries | 2, 12 | P1 | 3 h |
| **P1-8** | Delete boilerplate assets from `public/` | 1 | P1 | 5 min |
| **P1-9** | Server-side lead capture | 11 | P1 | 2 d |
| **P2-1** | Remove unused import | 4 | P2 | 2 min |
| **P2-2** | `scroll-padding-top` (WCAG 2.2 SC 2.4.11) | 8 | P2 | 1 min |
| **P2-3** | Canonical URLs | 7 | P2 | 1 h |
| **P2-4** | Per-page Open Graph metadata | 7 | P2 | 2 h |
| **P2-5** | Article dates, bylines, `BlogPosting` schema | 7, 10 | P2 | 4 h |
| **P2-6** | Corporate-domain email address | 1 | P2 | 30 min |
| **P2-7** | Test infrastructure + first tests | 4 | P2 | 3 d |
| **P2-8** | Founder / leadership presence | 1, 10 | P2 | 4 h |
| **P2-9** | Extract `FilterableGrid` | 3, 4 | P2 | 3 h |
| **P2-10** | Deduplicate `categoryIcon` | 4 | P2 | 30 min |
| **P2-11** | Slug uniqueness assertion | 4 | P2 | 30 min |
| **P2-12** | Filter state in URL + `aria-live` | 8, 9 | P2 | 3 h |
| **P2-13** | Form focus management | 8 | P2 | 30 min |
| **P2-14** | `lastModified` in sitemap | 7 | P2 | 30 min |
| **P2-15** | Rewrite README | 12 | P2 | 2 h |
| **P3-1** | Reduce/remove framer-motion | 6 | P3 | 1 d |
| **P3-2** | Dependency update automation | 5, 12 | P3 | 2 h |
| **P3-3** | Additional structured data | 7 | P3 | 2 h |
| **P3-4** | Form primitives into design system | 2, 4 | P3 | 4 h |
| **P3-5** | Lower-commitment conversion path | 11 | P3 | 1 d |
| **P3-6** | Content model → MDX | 3 | P3 | 2 d |
| **P3-7** | SVG logo + icon cleanup | 1, 6 | P3 | 2 h |

**Critical sequencing:**
- **P2-1 and P0-2 must land before P1-5**, or CI fails on its first run by design.
- **P0-2 must land before P1-2** — `next/og`'s `ImageResponse` is named in an unpatched advisory.
- **P2-7 (tests) should land before P1-3 and P2-9** — both touch 20+ files with no regression net.
- **P1-9 forecloses `output: "export"`** — decide the two together.

---

# P0 — Critical (this week, ~9 hours total)

## P0-1 · Fix contact-form failure handling
- **Dimension:** 11 · **Source:** LEAD-01
- **Affected files:** `components/ContactForm.tsx:57-75`, `:77-97`
- **Root cause:** `window.open` returns `null` when blocked; the return value is never checked. Code unconditionally sets `sentVia` (false success) and calls `setForm(initialState)`, destroying input. Popup blocking is routine on mobile Safari and managed enterprise browsers.
- **Solution:** capture the return value; on `!win || win.closed`, keep form state and render a fallback (`mailto:` link + copy-to-clipboard of the formatted message). Only show success on a confirmed open.
- **Risk:** **Low.** Purely additive to a failure path that currently has no handling; success path untouched. *Caveat: some browsers return a non-null, immediately-closed window — this is a mitigation, not a guarantee. P1-9 is the real fix.*
- **Dependencies:** None. **Ship first — leads are being lost now.**
- **Acceptance:** popups blocked → no success screen, form values retained, fallback offered. Popups allowed → unchanged. URLs correctly percent-encoded.
- **Regression tests:** component test stubbing `window.open` → `null` asserting state preservation; unit tests on `whatsappHref`/`gmailComposeHref` encoding.

## P0-2 · Upgrade `next` to 16.5.1
- **Dimension:** 5 · **Source:** SEC-01
- **Affected files:** `package.json:13,24`, `package-lock.json`
- **Root cause:** exact pin with no update automation and no CI audit gate. 17 advisories accumulated undetected, including unauthenticated RCE in image optimization, SSRF, and SSG/ISR cache poisoning (the most applicable — this site is 100% SSG).
- **Solution:** `npm install next@16.5.1 eslint-config-next@16.5.1 && npm audit fix && npx next build`. Upgrade `eslint-config-next` in lockstep.
- **Risk:** **Low–Medium.** Patch-level within Next 16; a breaking change surfaces as a failed build, not a silent runtime defect. Review 16.4/16.5 release notes first.
- **Dependencies:** None. **Blocks P1-2.**
- **Acceptance:** `npm audit --omit=dev` reports 0 critical from `next`; build generates 27/27 pages; `tsc` clean; all 7 routes render.
- **Regression tests:** build route count; `npm audit --audit-level=high` as a permanent CI gate (P1-5); manual smoke of nav, filters, form.

## P0-3 · Add security headers
- **Dimension:** 5 · **Source:** SEC-02
- **Affected files:** `next.config.ts` (currently a 7-line empty stub)
- **Root cause:** no `headers()` function configured. No CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, or Permissions-Policy. **The site is framable today.**
- **Solution:** add the `headers()` block from `360INVO_SECURITY_AUDIT.md` SEC-02. Ship the four uncontroversial headers plus HSTS now; treat CSP as a follow-up needing the SEC-03 nonce decision.
- **Risk:** **Low, with two caveats.** `X-Frame-Options: DENY` breaks legitimate embedding — none found in the repo, but **confirm no partner site frames 360invo.com**. HSTS `preload` is effectively irreversible for the max-age duration; ship without `preload` first unless TLS is settled.
- **Dependencies:** None.
- **Acceptance:** `curl -sI` returns all five headers; site renders identically; iframe embedding refused.
- **Regression tests:** automated header assertion in CI; E2E check on `/` and `/contact`.

## P0-4 · Analytics + conversion events
- **Dimension:** 13 · **Source:** LEAD-03
- **Affected files:** `app/layout.tsx`, `components/ContactForm.tsx`, `package.json`
- **Root cause:** nothing is measured anywhere. The lead loss in P0-1 is structurally undetectable.
- **Solution:** privacy-respecting analytics (Plausible or Vercel Analytics — cookieless, no consent banner) plus events: `contact_form_view`, `contact_form_start`, `contact_form_submit_attempt`, `contact_form_blocked`, `contact_form_success`. The `blocked` event immediately quantifies P0-1.
- **Risk:** **Low.** One script tag plus event calls. Cookieless choice avoids consent-banner and GDPR complexity.
- **Dependencies:** Pairs with P0-1 — ship together so the fix is measurable.
- **Acceptance:** pageviews recorded across all routes; all five events fire correctly; no consent banner required; no PII transmitted.
- **Regression tests:** component test asserting events fire on the correct transitions.

---

# P1 — High (weeks 2–4)

## P1-1 · Fix `ink-faint` contrast
- **Dimension:** 8 · **Source:** UX-01 · **Affected:** `app/globals.css:12` — **one line, fixes all 26 usages**
- **Root cause:** `#64686f` yields 3.42–3.60:1; WCAG 2.2 AA SC 1.4.3 requires 4.5:1 for text <18px. 16 of 26 usages are ≤14px, including the `text-[10px]` "Concept Project" disclosure badge at 3.42:1 — a material disclosure in the least readable combination on the site.
- **Solution:** `--color-ink-faint: #8b8f99;` → **5.0:1** on `navy-elevated`; clears AA on all three backgrounds.
- **Risk:** **Very low.** One token. Only consequence is a deliberate reduction in hierarchy subtlety.
- **Acceptance:** all token pairs on text <18px compute ≥4.5:1; axe-core reports zero contrast violations.
- **Regression tests:** contrast-computation script as a CI gate; axe-core E2E scan.

## P1-2 · Social share images
- **Dimension:** 1, 7 · **Source:** BRAND-01 / SEO-01
- **Affected files:** new `app/opengraph-image.tsx`, per-route variants for `[slug]` routes, `app/layout.tsx:57-70`
- **Root cause:** `twitter.card` declares `summary_large_image` but no `images` key exists in either `openGraph` or `twitter`, and no image file exists. Every shared link unfurls blank — on LinkedIn and WhatsApp, the primary B2B distribution channels.
- **Solution:** `ImageResponse`-generated 1200×630 images: site default plus per-route versions rendering project/post title over the brand grid.
- **Risk:** **Low–Medium.** ⚠️ `next/og`'s `ImageResponse` is named in advisory GHSA-vcvr-r3jv-pc5j (RCE), unpatched at 16.3.4.
- **Dependencies:** **P0-2 must land first.**
- **Acceptance:** every route returns a valid 1200×630 OG image; LinkedIn Post Inspector and Twitter Card Validator both render correctly.
- **Regression tests:** assert every prerendered page emits `og:image` and `twitter:image`; assert each URL returns HTTP 200 with `image/png`.

## P1-3 · Remove the `opacity:0` SSR dependency
- **Dimension:** 6 · **Source:** PERF-01
- **Affected files:** `components/Reveal.tsx:25` (48 usages / 20 files), `components/Hero.tsx:22-79`, `app/globals.css`, `app/layout.tsx`
- **Root cause:** framer-motion serialises `initial={{ opacity: 0 }}` into inline styles during SSR. 78 elements — including the `<h1>` LCP element — ship invisible, dependent on hydration.
- **Solution:** CSS-driven reveals gated on a synchronously-set `html.js` class so the no-JS default is **visible**. **Minimum viable alternative:** strip `initial` from above-the-fold elements only, unblocking LCP without touching 40+ instances.
- **Risk:** **Medium — highest-risk item here.** Touches 20 files and the site's defining visual behaviour. Regressions are visual and nothing currently catches them.
- **Dependencies:** **Strongly prefer P2-7 (tests) first**, specifically the no-JS E2E check. Otherwise ship the minimum-viable variant only.
- **Acceptance:** with JS disabled, `<h1>` and body copy visible on every route; reveals still animate with JS; `prefers-reduced-motion` still suppresses motion; Lighthouse LCP improves measurably.
- **Regression tests:** Playwright with `javaScriptEnabled: false` asserting `<h1>` visibility on all 7 routes; Lighthouse LCP before/after.

## P1-4 · Mobile menu → accessible dialog
- **Dimension:** 8, 9 · **Source:** UX-02 · **Affected:** `components/Navbar.tsx:119-159`
- **Root cause:** overlay is a plain `motion.div` — no `role="dialog"`, no `aria-modal`, no focus trap, no Escape handler, no focus restoration. Keyboard users tab out of the visible overlay into scroll-locked content behind it.
- **Solution:** adopt `@radix-ui/react-dialog` (handles all four correctly, smaller change than hand-rolling) or implement trap + Escape + restoration manually. **Preserve** the existing correct behaviours: `aria-expanded`, scroll lock, close-on-route-change.
- **Risk:** **Low–Medium.** Adds ~15 KB if Radix is used; `AnimatePresence` composition needs care.
- **Dependencies:** Coordinate with P3-1 if framer-motion is being removed.
- **Acceptance:** Escape closes; Tab cycles within overlay only; focus returns to toggle on close; `role="dialog"` + `aria-modal="true"` present; axe-core clean with menu open.
- **Regression tests:** component tests for Escape, focus trap, focus restoration; axe scan in open state; existing close-on-route-change must still pass.

## P1-5 · Add CI pipeline
- **Dimension:** 12 · **Source:** DEVOPS-01 · **Affected:** new `.github/workflows/ci.yml`
- **Root cause:** no automated verification. **This is the root cause of P0-2** — 17 advisories accumulated because nothing checked.
- **Solution:** workflow from `360INVO_PRODUCTION_READINESS.md` DEVOPS-01 — `tsc --noEmit`, `eslint --max-warnings=0`, `npm audit --audit-level=high`, `next build`.
- **Risk:** **Very low** — no runtime code.
- **Dependencies:** **P0-2 and P2-1 must land first**, or the first run fails on the known vulnerability and known warning.
- **Acceptance:** runs on every push and PR; all four gates pass on `main`; a deliberately broken PR fails.
- **Regression tests:** the pipeline is the test — verify it fails correctly via a throwaway PR with a type error.

## P1-6 · Error tracking + uptime monitoring
- **Dimension:** 13 · **Source:** DEVOPS-02
- **Root cause:** no observability. A hydration failure would blank the site (P1-3) with nobody alerted.
- **Solution:** Sentry Next.js SDK with low `tracesSampleRate`; any HTTP uptime monitor on `/` and `/contact` at 5-minute intervals.
- **Risk:** **Low.** Keep sampling low to limit bundle and quota impact.
- **Acceptance:** a deliberately thrown client error appears in Sentry; uptime alert fires on a simulated outage.

## P1-7 · Branded 404 + error boundaries
- **Dimension:** 2, 12 · **Source:** ARCH-02 · **Affected:** new `app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx`
- **Root cause:** no boundaries exist. `notFound()` renders Next's unstyled default — a stark white page on a `#060709` site.
- **Solution:** branded 404 using existing `Container`/`PageHero`/`Button` primitives with routes back to `/projects` and `/insights`; `error.tsx` with reset; `global-error.tsx` for root-layout failures.
- **Risk:** **Very low** — purely additive files.
- **Acceptance:** `/projects/does-not-exist` returns **HTTP 404** with branded content; a forced render throw is caught rather than blanking the page.

## P1-8 · Delete boilerplate assets
- **Dimension:** 1 · **Source:** BRAND-02 · **Affected:** `public/{next,vercel,file,globe,window}.svg`
- **Root cause:** create-next-app scaffold assets never removed. All five are publicly served — **`360invo.com/vercel.svg` currently returns Vercel's logo from your corporate domain.**
- **Solution:** delete all five. Verified unreferenced (0 source references each).
- **Risk:** **None.**
- **Acceptance:** build succeeds; all five paths return 404.

## P1-9 · Server-side lead capture
- **Dimension:** 11 · **Source:** LEAD-02 (permanent fix; P0-1 is the stopgap)
- **Affected files:** new Route Handler, `components/ContactForm.tsx`, `lib/validation.ts` (reuse server-side), `next.config.ts`
- **Root cause:** no server-side submission path. Lead capture is fully delegated to the visitor's device and their willingness to complete a second step in a different application.
- **Solution:** a Route Handler that re-validates server-side, persists or forwards the inquiry, and returns a real status. **Keep WhatsApp/Gmail links** — demote from *the mechanism* to *an option*.
- **Risk:** **Medium — this introduces the first server-side code in the project and changes its security posture.** Rate limiting, bot protection, CSRF defence, and server-side validation are "N/A" today *only because* no endpoint exists. **Do not ship without them.**
- **Dependencies:** P0-1, P0-4, P1-5. **Forecloses P3-3 (`output: "export"`) — decide together.**
- **Acceptance:** submission persists/forwards with a real status; server-side validation rejects malformed input independently of the client; rate limiting active; failures surface to the user and are logged; no PII in client-visible logs.
- **Regression tests:** API tests for valid payload, each invalid field, oversized payload, rate-limit trip; E2E happy and failure paths; a test asserting the endpoint rejects what the client would have blocked.

---

# P2 — Medium

| ID | Item | Files | Root cause | Risk |
|---|---|---|---|---|
| **P2-1** | Remove unused import | `ContactForm.tsx:8` | Incomplete migration to shared `Button` | None |
| **P2-2** | `scroll-padding-top: 6rem` | `app/globals.css` | Fixed header can fully obscure focused elements — **WCAG 2.2 SC 2.4.11** | Very low |
| **P2-3** | Canonical URLs | all route `metadata` | None declared; UTM links will create duplicates | Low |
| **P2-4** | Per-page Open Graph | all route `metadata` | Only root defines `openGraph`; case studies unfurl with homepage copy | Low |
| **P2-5** | Article dates + bylines + `BlogPosting` schema | `data/blog.ts`, `insights/[slug]`, `sitemap.ts` | `BlogPost` type has no date or author; no article schema | Low — **needs real dates from you** |
| **P2-6** | Corporate-domain email | `data/site.ts:2` | `gmail.com` in footer, contact page, and JSON-LD | None |
| **P2-7** | Test infrastructure + first tests | new configs + `*.test.ts` | No test tooling ever added | Low |
| **P2-8** | Founder / leadership presence | `app/about/page.tsx`, `public/` | Zero named humans or photography site-wide | Low — **needs your input** |
| **P2-9** | Extract `FilterableGrid` | `ProjectsGrid.tsx`, `InsightsGrid.tsx` | 38 of 46 lines identical | Medium |
| **P2-10** | Deduplicate `categoryIcon` | `ProjectCard.tsx:6-15`, `projects/[slug]:11-20` | Identical 8-entry map declared twice | Low |
| **P2-11** | Slug uniqueness assertion | `data/projects.ts`, `data/blog.ts` | No uniqueness constraint on identifiers | Very low |
| **P2-12** | Filter state in URL + `aria-live` | shared grid from P2-9 | `useState`-only; no live region | Low |
| **P2-13** | Focus first invalid field | `ContactForm.tsx:51-55` | No focus management on validation failure | Very low |
| **P2-14** | `lastModified` in sitemap | `app/sitemap.ts` | Absent; `changeFrequency`/`priority` are ignored by Google | Very low |
| **P2-15** | Rewrite README | `README.md` | Unmodified create-next-app boilerplate | None |

---

# P3 — Strategic

| ID | Item | Rationale | Dependencies |
|---|---|---|---|
| **P3-1** | Reduce/remove framer-motion | 244 KB gzip for a brochure site; the library mainly powers reveals that P1-3 moves to CSS | P1-3, P2-7 |
| **P3-2** | Dependency update automation | Renovate/Dependabot + uniform pinning. Without it, P0-2's drift recurs by default | P1-5 |
| **P3-3** | Decide `output: "export"` | All 27 routes are static; a Node build needlessly exposes `/_next/image`. **Mutually exclusive with P1-9** | P0-3; conflicts with P1-9 |
| **P3-4** | Form primitives into design system | The highest-intent page is the one place the design system is bypassed | P1-9 |
| **P3-5** | Lower-commitment conversion path | Booking link or insights subscription for the long-cycle audience `/insights` attracts | P0-4 |
| **P3-6** | Content model → MDX | Publishing currently requires a developer, branch, build, deploy | P2-7 |
| **P3-7** | SVG logo + icon cleanup | 24 KB JPEG serves as both logo and favicon; no `apple-icon` | P1-2 |

**Explicitly not recommended:** microservices, a database, a CMS platform, containerisation, live chat, chatbots, exit-intent popups, gated content, or any visual redesign. None is justified by evidence, and several would damage the restrained, credible tone that is currently the site's strongest asset.

---

## Execution schedule

| Week | Items | Outcome |
|---|---|---|
| **1** | P0-1 … P0-4, P1-1, P1-8, P2-1 | Lead loss stopped **and measured**; vulnerability closed; headers shipped; WCAG contrast fixed; vendor assets removed |
| **2** | P1-5, P1-6, P1-7, P2-6, P2-15 | CI gating, observability, branded errors, corporate email, real README |
| **3** | P2-7, P2-2, P2-3, P2-14 | Test net in place — makes everything after it safe; WCAG 2.2 focus fix; canonicals |
| **4** | P1-2, P1-3, P1-4, P2-4 | Share images live; no-JS rendering fixed; dialog accessible; per-page OG |
| **5–6** | P1-9, P2-5, P2-8, P2-9 … P2-13 | Real lead capture; article provenance; human presence; duplication removed |
| **Later** | P3-1 … P3-7 | Bundle reduction, automation, strategic items |

**Projected scores after weeks 1–4:**

| Dimension | Now | Projected |
|---|---:|---:|
| Brand & positioning | 72 | 85 |
| Premium design | 80 | 88 |
| Architecture | 82 | 85 |
| Code quality | 80 | 88 |
| Security | 55 | 88 |
| Performance | 58 | 82 |
| SEO | 62 | 85 |
| Accessibility (WCAG 2.2 AA) | 58 | 88 |
| Mobile & responsive | 72 | 88 |
| Portfolio presentation | 65 | 72 |
| Lead generation | 30 | 70 |
| CI/CD & production readiness | 20 | 75 |
| Analytics & monitoring | 5 | 80 |
| **Overall** | **57** | **~83** |

This is an estimate based on closing the specific gaps enumerated above, not a measurement. Weeks 5–6 would carry it toward the high 80s.

---

## Approval gate

**This audit was strictly read-only.** No application source file was modified, nothing was deployed, and `git status` is unchanged from session start apart from this `audit/` directory.

**Nothing will be implemented without your explicit approval.** Useful next steps:

1. **Approve the P0 block** (P0-1 … P0-4) — ~9 hours. Stops the active lead loss, makes it measurable, closes the live vulnerability, ships security headers.
2. **Approve P0 + the quick P1 wins** (P1-1, P1-8, P2-1) — adds ~20 minutes and fixes the WCAG contrast failure plus removes Vercel's logo from your domain.
3. **Approve by dimension** if you would rather prioritise differently — e.g. SEO and brand first if a campaign is imminent.

**Two items are blocked on information from you, not engineering time:**
- **P2-5** — real publication dates and author attribution for the 7 insights posts. I will not invent dates.
- **P2-8** — the identity, role, and intended placement for the photograph you attached. I have not added it to the repository.
