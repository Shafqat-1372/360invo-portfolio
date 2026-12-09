# 360.Invo — Priority 0 Review Report

**Branch:** `improvements/audit-p0` · 4 commits · **not merged, not deployed**
**Date:** 2026-12-09
**Status:** P0 complete. Paused for your review before P1/P2, as instructed.

---

## 1. Verification results

Every number below is command output from this branch, not an estimate.

| Check | Before | After | Status |
|---|---|---|---|
| `npm audit --omit=dev` | 1 critical, 2 high | **0 vulnerabilities** | ✅ Verified |
| `npm audit` (incl. dev) | 11 (1 crit, 3 high, 7 mod) | **0 vulnerabilities** | ✅ Verified |
| `tsc --noEmit` | clean | clean | ✅ Verified |
| `eslint . --max-warnings=0` | 1 warning | **0 problems** | ✅ Verified |
| Automated tests | none (no tooling) | **29 passing** | ✅ Verified |
| `next build` | 27/27 pages | 27/27 pages | ✅ Verified |
| Security headers served | 0 | **6 of 6** | ✅ Verified live |
| SSR `opacity:0` elements | 78 (home alone) | **0 across all routes** | ✅ Verified |
| Client JS (gzip) | 244.5 KB | 245.5 KB | ⚠️ **Unchanged — see §4** |

`npm run verify` (typecheck → lint → test → build) exits 0.

---

## 2. What was implemented

### P0-A — Contact form (`components/ContactForm.tsx`, `data/site.ts`)

The bug: `window.open` result was never checked, so a blocked popup produced a
false *"Gmail opened"* message **and** wiped the user's input.

- `send()` captures the window handle; both `null` and an already-closed handle
  are treated as failure.
- Three explicit states — `idle` / `opened` / `blocked` — replace the boolean.
- **Input is preserved in every state**, including after a verified open. It is
  cleared only when the user explicitly chooses "Start a new inquiry".
- Blocked state offers three unblockable paths: a `mailto:` link carrying the
  full inquiry, copy-to-clipboard, and retry.
- The "opened" state now says plainly that **nothing has been sent yet** — an
  opened compose window is not a delivered message, and the copy no longer
  implies otherwise.
- Validation moves focus to the first invalid field.
- Added `mailtoHref` with RFC 6068 percent-encoding (`URLSearchParams` emits
  `+` for spaces, which many mail clients render literally).

**Tested** — 29 tests including: blocked popup produces no success state and
preserves input; closed handle treated as failure; mailto fallback carries the
inquiry; WhatsApp/Gmail/mailto encoding survives `&`, `#`, `=`, newlines.

### P0-B — Dependencies (`package.json`)

- `next` 16.3.4 → **16.5.1** (verified as `latest` via `npm view`, not assumed)
- `eslint-config-next` → 16.5.1, kept version-matched
- `react` / `react-dom` 19.2.8 → **19.3.1**
- `tailwindcss`, `@tailwindcss/postcss` → latest
- `@types/node` ^20 → **^24** (the runtime is Node 24; ^20 was stale)
- Added `overrides: { "source-map-js": "^1.3.0" }` to clear a transitive DoS advisory

### P0-C — Security headers (`next.config.ts`)

Six headers, **verified live** against a running production server on `/` and
`/contact`: CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy,
Permissions-Policy.

Two deliberate decisions, documented inline:
- **CSP keeps `script-src 'unsafe-inline'`.** Next emits per-build inline
  bootstrap scripts; the nonce alternative requires middleware, which would opt
  every route out of static generation. Verified that *all* subresources are
  same-origin (`next/font` self-hosts the fonts), so nothing is blocked.
- **HSTS ships without `preload`** — preload is effectively irreversible.

### P0-D — Server-rendered visibility (`Reveal.tsx`, `Hero.tsx`, `globals.css`, `layout.tsx`)

- `Reveal` rewritten as CSS + IntersectionObserver. No inline opacity at SSR;
  the hidden state is scoped to `html.js`, so content is **visible by default**.
  Toggles the class directly on the DOM rather than via React state, avoiding
  ~48 re-renders during scroll.
- Hero converted to CSS animations. The `<h1>` uses `hero-rise`, which animates
  **transform only, never opacity**, so the LCP element paints on the first
  frame instead of waiting for hydration.
- `layout.tsx` sets `html.js` before paint, plus a 2.5s `reveal-all` safety net
  so a failed bundle can never leave the page blank.
- JSON-LD now escapes `<` before injection.

---

## 3. Honest status of each claim

### ✅ Implemented and verified
- All dependency advisories cleared (0 in both trees).
- Six security headers served, confirmed by `curl` against a real server.
- Zero `opacity:0` in server-rendered HTML across all 27 pages.
- Contact form no longer reports unverified success and no longer destroys input.
- 29 automated tests passing; `npm run verify` exits 0.

### ⚠️ Implemented but NOT fully verified
- **LCP improvement.** The structural blocker is removed and the `<h1>` is now
  LCP-eligible from the first frame — but **no Lighthouse or field measurement
  was run**, so I am not claiming a number.
- **Reveal animations in a real browser.** Verified via built CSS/HTML and unit
  tests; not visually confirmed in Chrome/Safari/Firefox.
- **CSP under real third-party conditions.** Verified no subresource is blocked
  today. Adding any external script later will require a CSP change.

### ❌ NOT implemented — and explicitly not claimed
- **Leads are still not captured server-side.** The form is now *honest and
  reliable*, but delivery still depends on the visitor completing the send in
  WhatsApp, Gmail, or their mail client. **360.Invo still has no server-side
  record of any inquiry.** This needs your decision — see §5.
- **Analytics / conversion tracking** — not started (P2). Nothing is measured.
- **Bundle size** — see §4.
- **Founder photograph** — not integrated (P1). Blocked on your information.
- **WCAG contrast, mobile menu, OG images, CI, SEO** — all P1/P2, not started.

---

## 4. Something that did not improve

**Client JS is 245.5 KB gzip — essentially unchanged from 244.5 KB.**

I removed framer-motion from `Reveal` (48 call sites), `Hero`, and
`IoTArchitectureSection`, but it is **still imported by six components**:
`Navbar`, `MotionProvider`, `TechEcosystem`, `ServiceVisual`, `SignatureFlow`,
and `EdgeAISection`. One import is enough to keep the whole library in the
bundle, so removing it from 48 call sites bought correctness, not bytes.

The bundle win only lands when framer-motion leaves **every** file. That is
P3-1 and should follow the mobile-menu rework (P1-4), which is the main
remaining consumer. I am flagging this rather than letting the P0 work imply a
performance gain it did not deliver.

---

## 5. Decisions I need from you

### A. Server-side lead capture — the one that matters

Three options. All avoid an "expensive or unnecessary backend":

| Option | How it works | Cost | Trade-off |
|---|---|---|---|
| **1. Keep as-is** | mailto + WhatsApp + copy fallback (shipped now) | Free | No record of abandoned inquiries. Honest, but still lossy |
| **2. Form service** (Web3Forms / Formspree) | Route Handler posts to their API | Free tier ~250–50/mo | Access key in a server-side env var. Fastest to working capture |
| **3. Transactional email** (Resend) | Route Handler sends via API | Free tier 3k/mo | Own domain sender; needs DNS records |

My recommendation: **Option 2 or 3**, implemented as a Next.js Route Handler so
the credential stays server-side in an env var and is never exposed to the
client. This requires an account and an API key from you — **I will not sign up
for a service or add a paid dependency without your approval.**

Note: adding an endpoint means `output: "export"` becomes impossible, and
rate-limiting plus spam protection become mandatory. I would ship those together.

### B. Founder photograph (needed for P1)

The file at `/mnt/data/Pic(1).jpeg` does not exist in this environment, but the
image you attached is **byte-identical** (MD5 `c6cad30c…`) to
`/home/shafqat/Documents/Pic.jpeg`. Confirm I should use that file.

I still need, and will not invent:
1. **Exact name** to display.
2. **Exact designation** (e.g. "Founder", "Founder & Lead Engineer").
3. Whether the suggested copy — *"Building meaningful digital experiences
   through thoughtful technology, innovation, and a commitment to quality."* —
   should be published as-is.

Until you confirm, I will wire the photograph with the name and title in a
clearly-marked placeholder in `data/site.ts` and **leave them unrendered**, so
nothing unverified about you is published.

### C. Analytics provider (needed for P2)

Plausible (paid, ~$9/mo, cookieless, no consent banner) or Vercel Analytics
(free on Vercel). Both avoid a cookie banner. Tell me which, or whether to skip.

### D. Insights dates and authorship (needed for P3)

The 7 posts have no publication dates. I need real dates and author attribution,
or confirmation to leave them undated. **I will not fabricate either.**

---

## 6. Recommended next sequence

Once you approve, in this order:

1. **P1-1** `ink-faint` contrast — one line, clears 16 WCAG 2.2 AA failures
2. **P1-8** delete 5 scaffold SVGs — removes Vercel's logo from your domain
3. **P2-2** `scroll-padding-top` — one line, WCAG 2.2 SC 2.4.11
4. **P1-4** mobile menu accessible dialog
5. **P1-7** branded 404 + error boundaries
6. **P1-5** CI pipeline (now meaningful — there are tests to run)
7. **P1-2** OG/social images (now safe — `next/og` advisory is patched)
8. **P2-8** founder section *(blocked on §5B)*
9. **P0-4/P2** analytics *(blocked on §5C)*
10. **P3-1** finish removing framer-motion → the real bundle win

---

## 7. Rollback

Nothing is merged or deployed. To discard entirely:

```bash
git checkout main && git branch -D improvements/audit-p0
```

To review before merging:

```bash
git diff main..improvements/audit-p0 -- components next.config.ts app data
```
