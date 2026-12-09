# 360.Invo — Next Phase Recommendations

**Nothing in this document is implemented.** No external service has been contacted, no account created, no credential requested, and no content invented. Each item states what it costs, what it needs from you, and what it is worth.

---

## 1. Reliable server-side lead capture

**Current state (verified):** the form is now honest and resilient — it never reports unverified success, preserves input, and offers unblockable fallbacks. But **delivery still depends on the visitor completing a send** in WhatsApp, Gmail, or their mail client. 360.Invo has **no record of anyone who starts an inquiry and does not finish**.

### Options

| | Approach | Cost | Setup you must do | Trade-off |
|---|---|---|---|---|
| **A** | Keep as-is | Free | None | Honest and reliable, but abandoned inquiries remain invisible |
| **B** | **Web3Forms** | Free (250/mo) | Create account, get access key | Fastest working capture. Email delivery; no dashboard history on free tier |
| **C** | **Resend** + Route Handler | Free (3k/mo) | Account, verify domain, add DNS records | Best deliverability, your own `@360invo.com` sender. Needs DNS access |
| **D** | **Formspree** | Free (50/mo) | Create account | Submission dashboard included; lowest free quota |

### Recommendation: **C (Resend)**, falling back to **B** if DNS access is awkward

Resend aligns with fixing the `gmail.com` address — both want a domain-verified sender. One DNS session solves both.

### Implementation shape (all options)

```
app/api/contact/route.ts   POST handler
  ├─ re-validate with lib/validation.ts   (never trust the client copy)
  ├─ honeypot + timing check              (spam, no CAPTCHA, no tracking)
  ├─ rate limit by IP                     (in-memory LRU; no extra service)
  ├─ send via provider SDK                (key from process.env, server-only)
  └─ return { ok } | { error }            (never leak provider internals)
```

Client keeps WhatsApp/Gmail as **secondary** options. Primary becomes a real submit with genuine pending/success/error states.

**Security notes — not optional:**
- The API key lives in `process.env`, **never** in a `NEXT_PUBLIC_` variable.
- Rate limiting and bot protection become mandatory the moment an endpoint exists; they are "N/A" today only because there is none.
- `.gitignore` already covers `.env*` — verified.

**Consequence to decide deliberately:** adding a Route Handler makes `output: "export"` impossible. Given you are already on a Node deployment, this costs nothing today — but it closes that door.

**Effort:** ~1 day including tests. **Expected: Lead generation 58 → ~85.**

**→ I need from you: which option, and the API key once you have it.**

---

## 2. Privacy-conscious analytics

**Current state:** nothing is measured. The lead loss above is not only possible but *undetectable*.

| | Provider | Cost | Consent banner? | Notes |
|---|---|---|---|---|
| **A** | **Vercel Analytics** | Free on Vercel | No | Zero config if you deploy to Vercel. Thinner event model |
| **B** | **Plausible** | ~$9/mo | No | Cookieless, EU-hosted, GDPR-friendly, good custom events |
| **C** | **Umami** (self-host) | Free + hosting | No | Full data ownership; you run it |
| **D** | Google Analytics 4 | Free | **Yes** | Not recommended — needs a cookie banner, which would be the only one on the site |

### Recommendation: **A if you deploy to Vercel, otherwise B**

Both are cookieless, so **no consent banner is required** — worth protecting, since a banner would be the single most intrusive element on an otherwise restrained site.

### Events worth tracking (and only these)

| Event | Answers |
|---|---|
| `contact_form_view` | How many reach the form |
| `contact_form_start` | How many begin filling it |
| `contact_form_submit_attempt` | How many try to send |
| `contact_form_blocked` | **Quantifies the popup-blocker loss directly** |
| `contact_form_success` | Completion rate |
| `cta_click` (with source page) | Which pages drive intent |
| `project_view`, `insight_view` | Which work and writing land |

**No personal data.** No names, no emails, no form contents — only counts.

**Effort:** ~4 hours. **Expected: Analytics 5 → ~80.**

**→ I need from you: the provider, plus a site ID/domain if B or C.**

---

## 3. Insights publication dates and authors

**Current state (verified):** `BlogPost` in `data/blog.ts` has `slug`, `category`, `title`, `excerpt`, `sections` — and **no date and no author**. So: no freshness signal, no E-E-A-T authorship signal, no `BlogPosting` rich results, no `lastModified` in the sitemap.

**I will not invent dates or authorship.** Fabricated publication dates are a trust problem, and search engines cross-check them against first-crawl data.

### What I need from you

For each of the 7 posts, a real `datePublished`. Author is almost certainly you, but confirm:

| # | Slug | Date needed | Author |
|---|---|---|---|
| 1 | `what-is-tinyml-and-why-does-it-matter` | ? | ? |
| 2 | `edge-ai-vs-cloud-ai` | ? | ? |
| 3 | `how-intelligent-iot-devices-work` | ? | ? |
| 4–7 | *(remaining 4 — I will list exact slugs on request)* | ? | ? |

**If the posts were never formally published**, the honest options are:
- **(a)** use the date they go live after this work ships — accurate and clean; or
- **(b)** omit dates entirely and drop `datePublished` from the schema. Weaker for SEO, but **truthful**, which matters more.

**Both are legitimate. (b) is better than inventing dates.**

Once supplied I would: extend the type, render a visible byline and date, emit `BlogPosting` JSON-LD, and add `lastModified` to the sitemap.

**Effort:** ~4 hours once dates exist. **Expected: SEO 64 → ~78** (combined with item 5).

**→ I need from you: real dates, or a decision to go with (a) or (b).**

---

## 4. CI/CD

**Current state:** `npm run verify` exists and 50 tests pass — but **nothing runs them automatically**. A commit that breaks types, fails tests, or reintroduces a vulnerable dependency can still land. This is the root cause of the original `next@16.3.4` drift.

### Proposed `.github/workflows/ci.yml`

```yaml
name: CI
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint -- --max-warnings=0
      - run: npm test
      - run: npm audit --audit-level=high
      - run: npm run build
```

All six gates **pass on this branch today**, so CI goes green immediately — no backlog to clear first.

**Plus:**
- **Dependabot** (`.github/dependabot.yml`), weekly, grouped minor/patch. Without it the dependency drift recurs by default.
- **Branch protection** on `main` requiring CI — your call, needs repo settings access.
- **Playwright + axe-core** as a follow-up: a real-browser accessibility sweep plus a JS-disabled render check, which would close the two "not fully verified" gaps in the P1 report.

**Cost:** free (GitHub Actions free tier covers this comfortably).
**Effort:** ~3 hours; Playwright adds ~1 day.
**Expected: CI/CD 38 → ~80.**

**→ I need from you: confirmation the repo is on GitHub, and whether to enable branch protection.**

---

## 5. Also worth doing (no external dependency)

These need **no accounts, no keys, no decisions** — I can implement them whenever you say go.

| Item | Why | Effort | Impact |
|---|---|---|---|
| **OG/social images** | `twitter:card` declares `summary_large_image` with no image. Every LinkedIn/WhatsApp share unfurls blank. `next/og` is now safe (advisory patched in P0) | 4 h | Brand 82→88, SEO +6 |
| **Canonical URLs** | None declared. UTM-tagged campaign links will create duplicate URLs | 1 h | SEO +4 |
| **Per-page Open Graph** | Only the root defines `openGraph`, so every case study unfurls with homepage copy | 2 h | SEO +4 |
| **Branded 404 + error boundaries** | `notFound()` renders Next's unstyled white page on a `#060709` site | 3 h | Design +4 |
| **Finish removing framer-motion** | Still in 6 components; one import keeps the whole library. ~245 KB → est. ~120 KB gzip | 1 d | Performance 72→82 |
| **Corporate email address** | `360invo@gmail.com` appears in the footer, contact page, and JSON-LD. Pairs with Resend (item 1) | 30 min | Brand +3 |

---

## 6. Suggested order

| Phase | Items | Blocked on you? |
|---|---|---|
| **1** | OG images, canonicals, per-page OG, branded 404 | **No — can start immediately** |
| **2** | CI pipeline + Dependabot | Confirm GitHub |
| **3** | Analytics | Provider choice |
| **4** | Server-side lead capture + corporate email | Provider + API key + DNS |
| **5** | Insights dates/authors | Real dates from you |
| **6** | framer-motion removal, Playwright + axe | No |

**Projected after all six: ~88/100**, with every dimension except Portfolio Presentation (which needs real client work, not code) at 80+.

---

## 7. Standing commitments

- Nothing deployed without your approval.
- No external service activated, and no paid plan started, without your approval.
- No invented content — no dates, no credentials, no testimonials, no client names, no statistics.
- No score moved without verifiable evidence.
