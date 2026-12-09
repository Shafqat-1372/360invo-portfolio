# 360.Invo — Corporate Brand, Positioning & Portfolio Presentation

**Scope:** Dimensions 1 (brand identity & positioning), 2 (premium enterprise design), 10 (portfolio presentation).
**Benchmark:** NVIDIA, Apple, Microsoft, Google, Stripe, Adobe, IBM — against their publicly observable corporate-site practice.

---

## 1. Positioning assessment

**The positioning is clear, specific, and defensible — which is rarer than it sounds.**

| Element | Value | Assessment |
|---|---|---|
| Category | "Technology & Product Engineering" | Specific enough to be meaningful |
| Promise | "Engineering Intelligent Solutions for a Connected World" | Clear, ownable |
| Capability set | Embedded Systems, IoT, Mobile, Edge AI, TinyML | **Coherent** — these genuinely belong together |
| Tagline | "Sense. Connect. Understand. Respond." | Strong. Describes an actual IoT pipeline, not a slogan |

The capability set is the strongest positioning asset. Embedded + IoT + Edge AI + TinyML + the mobile layer describes one continuous system — sensor to silicon to cloud to phone. Most consultancies of this size list disconnected services; this one tells a single technical story, and the site's structure (`EdgeAISection`, `IoTArchitectureSection`, `TechStackSection`) reinforces it rather than diluting it.

**Benchmark comparison:** NVIDIA and Stripe both lead with a specific technical identity and let breadth emerge underneath it. 360.Invo does the same. This is correct and should be preserved.

---

## 2. Findings

### BRAND-01 — No social share image; `summary_large_image` is declared but unfulfilled
**Severity: HIGH (brand + acquisition)** · **VERIFIED**
**File:** `app/layout.tsx:65-70`

```tsx
twitter: {
  card: "summary_large_image",   // ← promises a large image
  title: "...",
  description: "...",
},                               // ← no `images` key
openGraph: { title, description, url, siteName, type }   // ← no `images` key either
```

Verified: **no `opengraph-image`, `twitter-image`, or any OG image file exists anywhere in `app/` or `public/`.**

**What actually happens:** every time a 360.Invo link is shared — LinkedIn post, WhatsApp message to a prospect, Slack, email preview, Twitter/X — the unfurl renders with **no image**, or a broken/blank card because `summary_large_image` explicitly requests one.

**Business impact:** for a B2B engineering consultancy, LinkedIn and WhatsApp *are* the distribution channels. This is the single most visible brand surface outside the site itself, and it is currently blank. Every one of the seven benchmark companies ships per-page OG imagery; Stripe and Apple generate it per article. A link to your case study currently looks less credible than a link to a personal blog.

**Remediation:** add `app/opengraph-image.tsx` using Next's `ImageResponse` (1200×630) for the site default, plus per-route versions for `/projects/[slug]` and `/insights/[slug]` rendering the project/post title over the brand grid. This is a well-trodden Next.js pattern and roughly half a day's work for the whole set.

> ⚠️ **Dependency:** `next/og`'s `ImageResponse` is named in advisory GHSA-vcvr-r3jv-pc5j (RCE), currently unpatched at `next@16.3.4`. **Do P0-1 (upgrade to 16.5.1) before adopting `ImageResponse`.** Sequencing matters here.

---

### BRAND-02 — Create-next-app boilerplate assets still served in production
**Severity: MEDIUM (professionalism)** · **VERIFIED**

```
$ for f in file.svg globe.svg next.svg vercel.svg window.svg; do grep -rl "$f" app components data; done
→ 0 references for all five
```

`public/` contains **five unused scaffold SVGs**: `next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`. Everything in `public/` is publicly served, so **`360invo.com/vercel.svg` currently returns Vercel's logo** from your corporate domain.

**Business impact:** small, but it is exactly the detail a technically literate prospect notices — and your buyers are engineers. Shipping another company's logo from your domain alongside unmodified scaffold files signals the site was not finished. None of the benchmark companies ship their framework vendor's assets.

**Remediation:** delete all five. Zero risk — verified unreferenced.

---

### BRAND-03 — No human presence anywhere on the site
**Severity: MEDIUM (trust/conversion)** · **VERIFIED**

```
$ grep -rniE "team|founder|leadership|our people|ceo" app components data
→ only one incidental match ("product teams" in data/pillars.ts:26)
```

There is **no team section, no founder, no named engineer, and no photography of people anywhere on the site.** `public/` contains exactly one real image: the 24 KB logo.

For a consultancy, the product being sold *is* the people. A prospect evaluating 360.Invo for an embedded project needs to believe specific humans can deliver it. Every benchmark company — including the largest — puts named people on their corporate site: IBM Research profiles, Google engineering blog bylines, Stripe's team and author attribution, Apple's leadership page.

This compounds two other findings:
- Case studies are **concept projects**, correctly labelled (see BRAND-04). Concept work plus zero named humans leaves a prospect with no evidence of capability at all.
- Insights posts have **no author byline** (see SEO-04), so the thought-leadership content builds no personal authority either.

**Remediation:** add a founder/leadership presence to `/about` — a photograph, name, role, and a short credential-bearing biography. If the team is small, say so plainly; specificity converts better than implied scale. *(You attached a professional headshot with this request — see my note at the end of this report.)*

---

### BRAND-04 — Concept-project labelling is handled correctly
**Severity: NONE — recorded as a strength to preserve** · **VERIFIED**

The case studies are illustrative, not client work, and this is disclosed in **all four** places it appears:

| Location | Disclosure |
|---|---|
| `data/projects.ts:22-24` | Source comment stating they are concept scenarios |
| `components/ProjectCard.tsx:38` | "Concept Project" badge on every card |
| `app/projects/[slug]/page.tsx:82` | "Concept Project" badge on every case study |
| `app/projects/page.tsx:18` + page description | "These are concept projects, not completed client engagements — clearly labeled as such." |

No fabricated client logos, testimonials, headcounts, revenue figures, or "years of experience" claims were found anywhere (`grep` for numeric claim patterns returned nothing).

**This is the right call and it is well executed.** Resist pressure to soften it. The only change recommended is **presentational**: the badge renders at `text-[10px]` in `ink-faint` at **3.42:1 contrast** — the lowest-contrast, smallest text on the entire site (UX-01). A material disclosure should be comfortably legible, not the hardest thing on the page to read. Fixing UX-01 resolves this.

---

### BRAND-05 — Free webmail address undercuts the positioning
**Severity: MEDIUM (trust)** · **VERIFIED**
**File:** `data/site.ts:2` — `email: "360invo@gmail.com"`

Rendered in the footer on every page, on `/contact`, and inside the JSON-LD `Organization` schema (`app/layout.tsx:90`) where search engines consume it as the canonical corporate contact point.

The site positions 360.Invo as an engineering partner for industrial and enterprise clients. A `gmail.com` address is among the first signals corporate procurement checks, and it directly contradicts that positioning on every page — including in structured data.

**Remediation:** `hello@360invo.com` or `contact@360invo.com` on the domain already configured as `metadataBase`. Minutes of work; disproportionate credibility return.

---

### BRAND-06 — Design system is genuinely premium and should be preserved
**Severity: NONE — strength** · **VERIFIED**

Assessed against the benchmark set, the visual language holds up:

| Element | Implementation | Assessment |
|---|---|---|
| Signature motif | `clip-corner` diagonal cut (`globals.css:139-145`) | **Distinctive and consistent** — a real design decision, not a template default |
| HUD corner brackets | `CornerBrackets.tsx` + `globals.css:162-196` | Reinforces the hardware/instrumentation identity |
| Typography | Space Grotesk / Inter / JetBrains Mono via `next/font` | Correct pairing for a technical brand; `display: "swap"` set |
| Mono label treatment | `0.18em` tracking, uppercase | Consistent across every section |
| Colour system | 13 tokens, defined once in `:root` | Centralised, not scattered |
| Texture | Grain overlay at 2.5% + `mix-blend-overlay` | Restrained; adds depth without noise |
| Motion | Reveal choreography with `prefers-reduced-motion` honoured | Intentional (implementation issue is PERF-01, not design) |

**This does not read as a template.** The hard-edged geometry deliberately rejects the soft-rounded SaaS default, and it is applied consistently. The identity is the strongest asset in the repository.

**The one inconsistency:** the contact form bypasses it entirely — `rounded-full` pills and `rounded-xl` inputs instead of the `clip-corner` language, with hand-rolled buttons rather than the shared `Button` component (ARCH-06). The highest-intent page on the site is the one place the design system is not applied.

---

## 3. Dimension checklist

| # | Dimension | Verdict |
|---|---|---|
| 1 | Brand identity & positioning | **Strong.** Coherent capability narrative, ownable tagline, honest claims. Undercut by BRAND-01, BRAND-03, BRAND-05 |
| 2 | Premium enterprise design | **Strong.** Distinctive, consistent, deliberate (BRAND-06). Gaps are in *states* — error, loading, empty — not aesthetics |
| 10 | Portfolio presentation | **Structurally good, evidentially thin.** Four-act case-study structure (Challenge → Approach → Engineering → Result) is the right format and matches how IBM and Microsoft present reference work. But: all work is concept, no named humans, no client outcomes, no metrics, no imagery beyond generated SVG visuals |

---

## 4. Gap to the benchmark

What NVIDIA, Apple, Microsoft, Google, Stripe, Adobe, and IBM all do on their corporate sites that 360.Invo does not yet:

| Practice | 360.Invo | Priority |
|---|---|---|
| Per-page social share imagery | ❌ None (BRAND-01) | **High** |
| Named people with credentials | ❌ None (BRAND-03) | **Medium** |
| Author bylines + publish dates on articles | ❌ None (SEO-04) | **Medium** |
| Corporate-domain contact address | ❌ Gmail (BRAND-05) | **Medium** |
| Quantified outcomes in case studies | ❌ Qualitative only | Medium |
| Real product/hardware photography | ❌ Generated SVG only | Low–Medium |
| Clean production asset hygiene | ❌ Vendor scaffold shipped (BRAND-02) | Medium |
| Consistent design system across all pages | ⚠️ Form excluded (ARCH-06) | Medium |
| Distinctive visual identity | ✅ **Already strong** | — |
| Honest, non-inflated claims | ✅ **Already strong** | — |

**The pattern:** the *design* is close to benchmark standard. The **evidence layer** — people, proof, provenance, shareability — is where the gap sits. For a consultancy, that is the layer that converts.

---

## 5. Note on the photograph you attached

You attached a professional headshot with this request. It is well-suited to the founder/leadership presence recommended in **BRAND-03** — a studio portrait on a neutral background, consistent with the site's restrained aesthetic.

**I have not added it to the repository or referenced it in any recommendation**, because you have not said what it is for and I am not going to assume a person's identity or role and publish it. Before it goes anywhere, I need from you:

1. **Whose photograph it is** and the exact name and role to display.
2. **Where it should appear** — `/about` leadership section, a global footer signature, or insights author bylines.
3. **Biography copy**, or approval for me to draft it from the existing site voice for your review.

If you would rather not put a face on the site, BRAND-03 can be satisfied with named people and credentials in text alone — weaker, but still a substantial improvement over the current complete absence.
