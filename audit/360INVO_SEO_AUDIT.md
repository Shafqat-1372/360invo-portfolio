# 360.Invo — SEO & Search Visibility Audit

**Scope:** Dimension 7.
**Method:** Static analysis of metadata, structured data, sitemap, robots, and rendered HTML.
**Not performed:** Search Console data, rank tracking, backlink analysis, crawl simulation, Core Web Vitals field data — no analytics or Search Console access was available. **No claim below asserts current ranking performance.**

---

## 1. What is already correct

Recorded first because the foundation is genuinely sound and should not be disturbed:

| Practice | Status | Evidence |
|---|---|---|
| `metadataBase` set | ✅ | `app/layout.tsx:33` |
| Title template | ✅ | `` `%s | 360.Invo` `` — `layout.tsx:36` |
| Unique title + description per route | ✅ | All 9 route files export `metadata` or `generateMetadata` |
| Dynamic metadata for detail pages | ✅ | `projects/[slug]:26-38`, `insights/[slug]:16-28` |
| `robots.txt` generated | ✅ | `app/robots.ts` — allows all, declares sitemap |
| `sitemap.xml` generated | ✅ | `app/sitemap.ts` — 7 static + 8 project + 7 insight = 22 URLs |
| Organization JSON-LD | ✅ | `layout.tsx:81-98` with logo, email, telephone, ContactPoint |
| Semantic HTML | ✅ | One `<h1>` per page, `<main>`, `<nav aria-label>`, `<footer>` |
| Fully prerendered content | ✅ | All 27 routes static — crawlers get complete HTML |
| Descriptive internal linking | ✅ | Related-reading block at `insights/[slug]:93-111` |
| `lang="en"` | ✅ | `layout.tsx:101` |

**All body text is present in the server-rendered HTML** (verified by grepping `.next/server/app/index.html` for the hero copy). The `opacity:0` issue in PERF-01 is a *rendering* problem, not an indexing one — Googlebot executes JavaScript and will see the content. Flagged here only so the two are not conflated.

---

## 2. Findings

### SEO-01 — No social share image anywhere
**Severity: HIGH** · **VERIFIED** — *full analysis in `360INVO_BRAND_AND_POSITIONING_AUDIT.md` BRAND-01*

`twitter.card` is set to `summary_large_image` (`layout.tsx:66`) but **no `images` key exists** in either the `openGraph` or `twitter` metadata objects, and no `opengraph-image` / `twitter-image` file exists in the project. Every shared link unfurls without a preview image.

Cross-listed here because social preview quality materially affects click-through from LinkedIn and messaging apps, which for a B2B consultancy is a primary acquisition channel.

---

### SEO-02 — No canonical URLs
**Severity: MEDIUM** · **VERIFIED**

```
$ grep -rn "alternates\|canonical" app
→ NONE
```

No route declares `alternates: { canonical: ... }`. With `metadataBase` set, Next will not emit a canonical tag unless asked.

**Risk:** the same page becomes indexable under multiple URLs — `www` vs. apex, `http` vs. `https`, trailing slash variants, and any URL carrying tracking parameters (`?utm_source=linkedin`). Each variant competes with the original and splits ranking signals.

This matters more than usual here because **the recommended analytics work (DEVOPS-02) will introduce UTM-tagged inbound links** — creating exactly the duplicate-URL situation canonicals exist to prevent.

**Remediation:** add `alternates: { canonical: "/" }` to the root metadata and the corresponding path to each route; for dynamic routes, `canonical: \`/projects/${slug}\``. Next resolves these against `metadataBase` automatically.

**Verification test:** assert every prerendered page contains exactly one `<link rel="canonical">` pointing at its own absolute URL.

---

### SEO-03 — No per-page Open Graph metadata
**Severity: MEDIUM** · **VERIFIED**

Only the root layout defines `openGraph` (`layout.tsx:57-64`). Every child route overrides `title` and `description` but **not** the OG block, so all 27 pages share the site-level OG title and description.

**Consequence:** sharing a specific case study — "Industrial Vibration Monitoring Node" — unfurls with the generic homepage copy ("360.Invo is a technology and product engineering company…") rather than the case study's own title and summary. The most shareable content on the site is the least well-represented when shared.

**Remediation:** add an `openGraph` block to each route's metadata. For dynamic routes, `generateMetadata` already has `project` / `post` in scope — it is a few lines each:
```ts
openGraph: { title: project.title, description: project.summary, type: "article" }
```

---

### SEO-04 — Insights articles have no dates, authors, or Article schema
**Severity: MEDIUM–HIGH (for the content strategy)** · **VERIFIED**

The `BlogPost` type (`data/blog.ts:5-18`) contains: `slug`, `category`, `title`, `excerpt`, `sections`.

**It has no `datePublished`, no `dateModified`, and no `author` field.** Consequently:

| Missing | Consequence |
|---|---|
| `datePublished` | Google cannot determine freshness. No date in search results. Articles read as undated and potentially stale |
| `author` | No E-E-A-T authorship signal — directly relevant to Google's quality guidance for expertise-led content |
| `Article` / `BlogPosting` JSON-LD | Not eligible for article rich results. Only `Organization` schema exists site-wide (`layout.tsx:83`) |
| `lastModified` in sitemap | `app/sitemap.ts` emits no `lastModified` for any URL — crawlers get no recrawl prioritisation signal |
| `BreadcrumbList` schema | No breadcrumb trail in results for nested pages |

**Business impact:** "Insights" is the organic-acquisition engine of a consultancy site — it is how you rank for *"TinyML vs Edge AI"* and reach prospects before they are shopping. Publishing undated, unattributed, unstructured articles forfeits most of that leverage. Every benchmark company attaches author, date, and structured data to technical content; Google, Stripe, and IBM all do it on their engineering blogs.

**Remediation (staged):**
1. Add `datePublished` (and optional `dateModified`, `author`) to the `BlogPost` type and backfill all 7 posts. **This requires real publication dates from you — I will not invent them.**
2. Emit `BlogPosting` JSON-LD per article from `insights/[slug]/page.tsx`.
3. Render the date and author byline visibly — the reading-time indicator at `insights/[slug]:66-69` is the natural place.
4. Add `lastModified` to `app/sitemap.ts`, derived from the new date field.
5. Add `BreadcrumbList` schema to both dynamic route types.

**Verification test:** validate every article URL against Google's Rich Results Test; assert each emits valid `BlogPosting` with `datePublished` and `author`.

---

### SEO-05 — Structured data limited to `Organization`
**Severity: LOW–MEDIUM** · **VERIFIED**

```
$ grep -rn '"@type"' app
app/layout.tsx:83:    "@type": "Organization",
app/layout.tsx:93:      "@type": "ContactPoint",
```

The `Organization` block is well-formed and includes `name`, `url`, `logo`, `description`, `slogan`, `email`, `telephone`, and a `ContactPoint`. That part is done properly.

Missing opportunities, roughly in order of value for this business:

| Schema | Applies to | Benefit |
|---|---|---|
| `BlogPosting` | `/insights/[slug]` | Article rich results (SEO-04) |
| `BreadcrumbList` | both dynamic routes | Breadcrumb display in SERPs |
| `Service` | `/services` | Clarifies the service catalogue to search engines |
| `WebSite` | root | Enables sitelinks search box |
| `sameAs` on `Organization` | root | Links the entity to LinkedIn/GitHub profiles — a meaningful entity-resolution signal |

**Note on `sameAs`:** `components/Footer.tsx:52-60` renders social links from a `socials` array. Those URLs should be mirrored into the `Organization` schema's `sameAs` so search engines connect the site to those profiles. Low effort, real entity-graph value.

---

### SEO-06 — `changeFrequency` and `priority` are of negligible value; `lastModified` is the one that matters
**Severity: LOW** · **VERIFIED**
**File:** `app/sitemap.ts:16-32`

Every entry sets `changeFrequency` and `priority`. **Google has publicly stated it ignores both.** They are harmless but do nothing.

The field Google *does* use — `lastModified` — is absent from all 22 URLs.

**Remediation:** add `lastModified`; optionally drop the two ignored fields. Depends on SEO-04 supplying real dates for insight URLs; static routes can use the build date or a tracked content-change date.

---

### SEO-07 — No image optimisation signals for the only real image
**Severity: LOW** · **VERIFIED**

`public/logo.jpg` (24 KB raster) is the sole photographic asset. It is used via `next/image` correctly, but is also declared as the favicon (`layout.tsx:72`) despite `app/favicon.ico` existing — so browsers fetch a 24 KB JPEG for a 32 px icon.

Related: there is no `apple-icon` or `icon` route file, so there is no high-quality icon for iOS home-screen bookmarks or PWA-style installs.

**Remediation:** supply an SVG logo; remove the `icons.icon` override; add `app/apple-icon.png`. Folds naturally into the BRAND-01 asset work.

---

## 3. Dimension 7 checklist

| Item | Status |
|---|---|
| Indexable, crawlable content | ✅ All 27 routes prerendered |
| `robots.txt` | ✅ `app/robots.ts` |
| `sitemap.xml` | ✅ 22 URLs — **missing `lastModified`** (SEO-06) |
| Unique titles/descriptions | ✅ All routes |
| Canonical URLs | ❌ **None** (SEO-02) |
| Open Graph | ⚠️ Site-level only, **no images** (SEO-01, SEO-03) |
| Twitter cards | ⚠️ Declares `summary_large_image`, **no image supplied** (SEO-01) |
| Structured data | ⚠️ `Organization` only (SEO-04, SEO-05) |
| Article dates / authorship | ❌ **None** (SEO-04) |
| Heading hierarchy | ✅ Single `<h1>` per page, logical `<h2>` structure |
| Internal linking | ✅ Related reading, cross-page CTAs |
| Image alt text | ✅ Logo has `alt`; decorative elements `aria-hidden` |
| Mobile-friendly | ✅ Responsive throughout |
| HTTPS / security signals | ⚠️ **No HSTS** — see SEC-02 |
| Core Web Vitals | ⚠️ **LCP at risk** — see PERF-01 |
| 404 handling | ⚠️ Unstyled default; returns correct status (ARCH-02) |
| Hreflang / i18n | N/A — single language, no stated international requirement |

---

## 4. Priority order

| # | Fix | Severity | Effort | Dependency |
|---|---|---|---|---|
| 1 | OG + Twitter images (site + per-route) | HIGH | ~4 h | **After P0-1** — `next/og` advisory |
| 2 | Article dates, authors, `BlogPosting` schema | MED–HIGH | ~4 h | **Needs real dates from you** |
| 3 | Canonical URLs on all routes | MEDIUM | ~1 h | — |
| 4 | Per-page Open Graph blocks | MEDIUM | ~2 h | — |
| 5 | `lastModified` in sitemap | LOW | ~30 min | #2 |
| 6 | `BreadcrumbList` + `sameAs` + `WebSite` schema | LOW–MED | ~2 h | — |
| 7 | LCP fix (PERF-01) — a ranking factor | HIGH | ~4 h | Tracked in performance report |
| 8 | Favicon/icon cleanup | LOW | ~1 h | Folds into #1 |

**Two items need input from you rather than engineering time:** real publication dates for the 7 insights posts, and author attribution. I will not fabricate either — invented dates are a trust-and-compliance problem, not a shortcut.
