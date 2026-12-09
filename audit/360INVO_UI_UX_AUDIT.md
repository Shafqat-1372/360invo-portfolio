# 360.Invo — UI/UX, Responsive & Accessibility Audit

**Scope:** Dimensions 2 (premium enterprise design), 8 (WCAG 2.2 AA), 9 (mobile & responsive).
**Standard applied:** WCAG 2.2 Level AA — including the six success criteria new in 2.2.
**Method:** Source review, computed contrast ratios, prerendered-HTML inspection.
**Not performed:** screen-reader testing, real-device testing, cross-browser testing, usability testing with users. Findings are code-derived.

---

## 1. Overall assessment

The directive asks whether the interface "feels like a mature professional business application rather than an unfinished template." **It does not read as a template.** There is a deliberate, coherent visual system — hard-edged `clip-corner` geometry (`globals.css:139-145`), HUD corner brackets, a grain overlay, a mono label treatment with `0.18em` tracking, and a disciplined dark palette defined once as tokens. Someone made real design decisions here.

The gap is not aesthetic. It is in **states, accessibility, and the one interaction that actually generates revenue.** A mature business application is defined less by its hero section than by what it does when a form fails, when JavaScript doesn't load, when a user navigates by keyboard, and when a link is stale. On those axes this site is incomplete.

---

## 2. Findings

### UX-01 — `ink-faint` fails WCAG 2.1 AA on 16 small-text usages
**Severity: HIGH (accessibility + legal exposure)** · **VERIFIED**
**Token:** `--color-ink-faint: #64686f` — `app/globals.css:12`

Computed contrast ratios (SC 1.4.3 Contrast (Minimum), AA):

| Foreground | Background | Ratio | AA normal (4.5) | AA large (3.0) |
|---|---|---:|---|---|
| `ink-faint` #64686f | `abyss` #060709 | **3.60** | ❌ FAIL | ✅ pass |
| `ink-faint` #64686f | `navy` #09090d | **3.55** | ❌ FAIL | ✅ pass |
| `ink-faint` #64686f | `navy-elevated` #0e0f14 | **3.42** | ❌ FAIL | ✅ pass |

`text-ink-faint` is used **26 times**. Of those, **16 are on text at or below 14px** — where the 4.5:1 normal-text threshold applies, not the 3.0:1 large-text exemption:

- 11 × with `text-xs` (12px)
- 3 × with `text-[10px]`
- 2 × with `text-[11px]`

Confirmed locations include `components/Footer.tsx:67,84,113,114`, `components/ContactForm.tsx:225`, `components/ProjectCard.tsx:37`, `components/ServiceCard.tsx:40`, `app/projects/[slug]/page.tsx:81`, `app/insights/[slug]/page.tsx:66,95`, `app/contact/page.tsx:47`, `components/BlogCard.tsx:22`.

Note the worst case is the `text-[10px]` "Concept Project" badge at 3.42:1 — the smallest text on the site using the lowest-contrast colour, on the elevated background. It is also a **legally material disclosure** (it is what distinguishes concept work from client work), rendered in the least readable combination available.

**Business impact:** WCAG 2.2 AA is the referenced standard in the EU Accessibility Act, UK Equality Act guidance, and US Section 508 procurement. Enterprise and public-sector buyers run automated accessibility scans during vendor review; this fails them. Separately, the copyright line, contact labels, and the concept-project disclosure are genuinely hard to read for users with low vision.

**Remediation:** darken-proof the token. `#8b8f99` yields **5.0:1** on `navy-elevated` and clears AA for normal text on all three backgrounds. Change one line:
```css
--color-ink-faint: #8b8f99;   /* app/globals.css:12 — was #64686f (3.42:1, AA fail) */
```
This is a single-token fix that corrects all 26 usages at once — the payoff for the centralised token architecture already in place.

**Verification test:** re-run the contrast computation for all `fg × bg` token pairs and assert ≥4.5 for every combination used on text <18px. Add `axe-core` to CI (see testing report) to prevent regression.

---

### UX-02 — Mobile menu is not an accessible dialog
**Severity: HIGH (accessibility)** · **VERIFIED**
**File:** `components/Navbar.tsx:119-159`

The full-screen mobile overlay is a plain `motion.div`. It has:

- ❌ no `role="dialog"` / `aria-modal="true"`
- ❌ no focus trap — `Tab` walks straight out of the overlay into the page content behind it
- ❌ no `Escape` handler — the only way to close is to find and click the toggle
- ❌ no focus restoration to the toggle button on close
- ✅ `aria-expanded` and `aria-label` **are** correctly set on the toggle (`Navbar.tsx:110-111`)
- ✅ background scroll **is** locked (`Navbar.tsx:31-36`)
- ✅ the menu **does** close on route change (`Navbar.tsx:19-22`, correctly implemented as render-phase state adjustment rather than an effect)

**Realistic scenario:** a keyboard-only or screen-reader user on mobile opens the menu. They press `Escape` — nothing happens. They press `Tab` repeatedly — focus silently leaves the visible overlay and begins traversing the page underneath, which is scroll-locked and visually covered. The user is now operating controls they cannot see, with no announced indication that a modal is open. `aria-live` / `role="dialog"` / `aria-modal` appear **zero times** in the entire codebase (verified by grep).

**Business impact:** this is the single most common finding in professional accessibility audits and a direct AA failure (SC 2.1.2 No Keyboard Trap, SC 4.1.2 Name, Role, Value). Combined with UX-01, the site would not pass an enterprise accessibility review.

**Remediation:** add `role="dialog"` + `aria-modal="true"` + `aria-label="Site menu"` to the overlay; add a `keydown` listener closing on `Escape`; trap focus within the overlay while open; restore focus to the toggle on close. A vetted primitive (`@radix-ui/react-dialog`) does all four correctly and is a smaller change than hand-rolling the focus trap.

---

### UX-03 — Contact form reports success without verifying it
**Severity: CRITICAL (business)** · **VERIFIED** · **Owned by `360INVO_LEAD_GENERATION_AUDIT.md` — LEAD-01 / LEAD-02**
**File:** `components/ContactForm.tsx:57-75`

Summarised here because it is a UX failure as well as a business one; the full analysis, remediation, and test plan live in the lead-generation report.

`window.open` returns `null` when a popup is blocked. The return value is never checked, so the UI renders *"Gmail opened"*, **wipes the user's input**, and records nothing. The visitor is told their inquiry was sent when it was not, and loses what they typed.

From a pure UX standpoint the compounding failure is **(c)**: destroying form state on an unverified success means a blocked user cannot even retry without retyping the whole brief.

**The rest of the form is well built** — see LEAD-05. The defect is confined to four lines.

---

### UX-04 — Content is invisible without JavaScript
**Severity: HIGH** · **VERIFIED** — *full analysis in `360INVO_PERFORMANCE_AUDIT.md` (PERF-01)*

78 elements in the prerendered home page HTML carry inline `style="opacity:0"`, including the `<h1>`. Cross-listed here because its primary impact is user-facing: with JS blocked, failed, or slow, visitors see an empty dark page. Text *is* present in the HTML (so crawler indexing is largely unaffected), but it is not visible to humans until framer-motion hydrates.

---

### UX-05 — Filter state is not in the URL
**Severity: MEDIUM** · **VERIFIED**
**Files:** `components/ProjectsGrid.tsx:11`, `components/InsightsGrid.tsx:11`

Category filters are `useState` only. Consequences:

- A filtered view cannot be shared or linked. A salesperson cannot send a prospect "our Edge AI work" — only the unfiltered `/projects`.
- Browser Back does not undo a filter; it leaves the page entirely.
- Filter selection is lost on navigate-away-and-return.
- No filtered view is indexable.

**Remediation:** lift state to `useSearchParams` + `router.replace(..., { scroll: false })` so `/projects?category=Edge+AI` is linkable. Implement once in the shared component proposed in `ARCH-01` rather than twice.

---

### UX-06 — No result-count announcement for assistive technology
**Severity: MEDIUM (accessibility)** · **VERIFIED**
**Files:** `components/ProjectsGrid.tsx:39-43`, `components/InsightsGrid.tsx:39-43`

Activating a filter chip silently swaps the grid contents. A screen-reader user receives **no feedback** that anything changed or how many results remain. `aria-live` does not appear anywhere in the codebase.

The chips themselves are otherwise well-built — real `<button>` elements, correct `aria-pressed`, wrapped in `role="group"` with an `aria-label`. This is a small gap in an otherwise competent implementation.

**Remediation:** add `<p aria-live="polite" className="sr-only">{filtered.length} results</p>` adjacent to the grid.

---

### UX-07 — No loading or skeleton states anywhere
**Severity: MEDIUM** · **VERIFIED** — no `loading.tsx` exists in any route segment.

Today every page is static and fast, so this is largely latent. It becomes a real defect the moment any data is fetched (including the contact-form endpoint from LEAD-02, which will have an in-flight state with no designed treatment — currently the buttons do not disable on submit either, permitting double-submission).

**Remediation:** add a disabled/pending state to the form buttons now; add `loading.tsx` segments when dynamic data is introduced.

---

### UX-08 — Form validation errors are not focus-managed
**Severity: LOW–MEDIUM (accessibility)** · **VERIFIED**
**File:** `components/ContactForm.tsx:51-55`

On failed validation, errors render inline — correctly, with `role="alert"`, `aria-invalid`, and `aria-describedby` wired through the `Field` wrapper (`ContactForm.tsx:255-275`). That part is **better than most hand-rolled forms**.

What is missing: focus is not moved to the first invalid field, and there is no error summary. On a 7-field form where the submit buttons sit at the bottom, a user who fails validation on the *Name* field at the top gets no indication beyond an off-screen error. Screen-reader users will hear the `role="alert"` fire but will not be navigated to the problem.

**Remediation:** on validation failure, focus the first field with an error (`document.getElementById(firstErrorKey)?.focus()`).

---

### UX-09 — Public contact address is a `gmail.com` account
**Severity: LOW (brand/trust, not technical)** · **VERIFIED**
**File:** `data/site.ts:2` — `email: "360invo@gmail.com"`

Rendered in the footer, the contact page, and the JSON-LD `Organization` schema (`app/layout.tsx:90`). The entire site positions 360.Invo as an engineering partner for industrial and enterprise clients; a free webmail address is the single most common trust signal checked by corporate procurement, and it contradicts that positioning on every page.

**Remediation:** move to `hello@360invo.com` or similar on the domain already being used as `metadataBase`. Low effort, disproportionate credibility return.

---

### UX-10 — Sticky header can obscure keyboard focus (WCAG 2.2 SC 2.4.11)
**Severity: MEDIUM (accessibility — new in WCAG 2.2)** · **POTENTIAL — requires runtime confirmation**
**File:** `components/Navbar.tsx:39` — `<header className="fixed inset-x-0 top-0 z-50">`

SC 2.4.11 *Focus Not Obscured (Minimum)* is **new at Level AA in WCAG 2.2** and is the criterion most commonly failed by sites with sticky headers. When a focused element is scrolled to a position underneath a fixed overlay, it must not be **entirely hidden**.

The header here is `position: fixed` at `z-50` with a height of roughly 56–72 px depending on scroll state. When a keyboard user reverse-tabs (`Shift+Tab`) up a long page, the browser scrolls the focused element to the viewport top — directly beneath the header.

Partial mitigation exists but is incomplete: `scroll-mt-32` is applied at exactly **two** locations (`app/contact/page.tsx:45`, `app/services/page.tsx:31`), both for in-page anchor targets rather than for general focus traversal. There is no global `scroll-padding-top` on `html`.

**Why this is POTENTIAL and not VERIFIED:** whether focus is *entirely* obscured (a fail) versus *partially* obscured (passes AA, fails AAA) depends on element height and browser scroll behaviour. This needs confirmation by tabbing through a built page — it was not runtime-tested.

**Remediation — one line, and it fixes the whole class of issue:**
```css
html { scroll-padding-top: 6rem; }   /* app/globals.css, beside scroll-behavior: smooth */
```
This also improves the two existing anchor targets and lets the local `scroll-mt-32` utilities be removed.

**Verification test:** tab and reverse-tab through every interactive element on each route at 320 px, 768 px, and 1280 px widths; assert no focused element is fully hidden behind the header.

---

### UX-11 — WCAG 2.2 criteria checked and PASSING
**No action required — recorded so these are not re-litigated later** · **VERIFIED**

The remaining criteria new in WCAG 2.2 were each checked against the code:

| SC (new in 2.2) | Level | Result | Evidence |
|---|---|---|---|
| **2.5.8 Target Size (Minimum)** | AA | ✅ **PASS** | Nav links and filter chips are `px-4 py-2 text-sm` ≈ 36 px tall. Mobile toggle and footer social links are `h-10 w-10` = 40 px. Footer text links are ~20 px tall — **below 24 px** — but qualify under the **spacing exception**: `space-y-3` gives 32 px centre-to-centre, so 24 px-diameter target circles do not overlap. |
| **2.4.11 Focus Not Obscured (Min)** | AA | ⚠️ See UX-10 | Sticky header |
| **2.5.7 Dragging Movements** | AA | ✅ **N/A** | No drag, swipe, or pointer-path interaction exists anywhere |
| **3.2.6 Consistent Help** | A | ✅ **PASS** | `Footer` is rendered by the root layout, so identical contact mechanisms (email, WhatsApp) appear in the same relative position on **every** page |
| **3.3.7 Redundant Entry** | A | ✅ **PASS** | Single-step form; no information is requested twice |
| **3.3.8 Accessible Authentication (Min)** | AA | ✅ **N/A** | No authentication exists |

I checked target size specifically because it is the criterion most likely to catch a design-led dark site with small mono labels. **It passes** — the `space-y-3` rhythm in the footer happens to satisfy the spacing exception. Worth knowing before any future change tightens that spacing, which would break it.

---

## 3. Design & responsive checklist

| Item | Finding |
|---|---|
| Dashboard | **N/A** — marketing site, no dashboard |
| Navigation / Sidebar / Header | Header good (sticky, scroll-responsive, active-state via `layoutId`). No sidebar by design. Mobile menu fails accessibility (UX-02) |
| Forms | One form; validation logic good, submission broken (UX-03 / LEAD-01), focus management missing (UX-08) |
| Tables | **None on the site** |
| Modals | One (mobile menu) — not an accessible dialog (UX-02) |
| Buttons | Shared `Button` with `primary`/`secondary` × `md`/`lg`, correctly typed as a discriminated union (`Button.tsx:13-17`). **Not used by the contact form** (ARCH-06) |
| Typography | Consistent: Space Grotesk display / Inter body / JetBrains Mono labels, all via `next/font` with `display: "swap"` |
| Colors | Centralised tokens; one fails AA (UX-01) |
| Spacing | Consistent Tailwind scale; section rhythm `py-20 lg:py-28` applied uniformly |
| Responsiveness | Mobile-first breakpoints throughout; no horizontal-overflow risk identified in source |
| Mobile layouts | Dedicated mobile menu and stacked layouts present |
| Loading states | **None** (UX-07) |
| Empty states | **None** — not currently reachable (categories derive from data, so no filter yields zero), but absent as a pattern |
| Error states | **None** — no `error.tsx` / `not-found.tsx`; default unstyled Next 404 (ARCH-02) |
| Accessibility (WCAG 2.2 AA) | Skip-link ✅ (`layout.tsx:108-113`), `:focus-visible` ✅ (`globals.css:89-93`), reduced-motion ✅ (`globals.css:95-102` + `MotionConfig`), semantic landmarks ✅, `alt` text ✅, decorative elements `aria-hidden` ✅. **Failures:** contrast (UX-01), dialog semantics (UX-02), live regions (UX-06). **New-in-2.2:** focus-obscured risk (UX-10); target size passes (UX-11) |
| Keyboard navigation | Works for links/buttons/filters; **breaks in the mobile menu** (UX-02) |
| Form validation | Logic correct and well-structured; UX of failure incomplete (UX-08) |
| Consistency across pages | Strong — shared `PageHero`, `Container`, `SectionHeading`, `CTASection` on every page. Contact form is the one outlier (ARCH-06) |

---

## 4. Prioritised UI/UX improvement list

| # | Fix | Severity | Effort | Why first |
|---|---|---|---|---|
| 1 | Contact form: verify `window.open`, stop wiping state, add fallback | CRITICAL | Hours | Revenue path; currently losing leads silently (LEAD-01) |
| 2 | `--color-ink-faint` → `#8b8f99` | HIGH | Minutes | One line, fixes 26 usages, clears AA |
| 3 | Mobile menu → accessible dialog | HIGH | Half day | AA failure, blocks enterprise review |
| 4 | Remove `opacity:0` SSR dependency (PERF-01) | HIGH | Half day | Blank page without JS |
| 5 | Branded `not-found.tsx` + `error.tsx` | MEDIUM | Half day | Unbranded white 404 on a dark-theme site |
| 6 | Real submission endpoint for the form | HIGH | Days | Permanent fix for #1 (LEAD-02) |
| 7 | Filter state in URL | MEDIUM | Half day | Shareable/indexable filtered views |
| 8 | `aria-live` result count | MEDIUM | Minutes | Closes the filter a11y gap |
| 9 | Focus first invalid field | LOW-MED | Minutes | Completes an otherwise good form |
| 10 | `scroll-padding-top` for SC 2.4.11 | MEDIUM | 1 min | One line; closes the WCAG 2.2 focus-obscured risk |
| 11 | Domain email address | LOW | Minutes | Trust signal, disproportionate return |

**Explicitly not recommended:** redesigning the visual system, restructuring navigation, or rebuilding working components. The directive warns against unnecessary redesign, and the design layer is the strongest part of this codebase. Every item above is additive or a single-token change.
