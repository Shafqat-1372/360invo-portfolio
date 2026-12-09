# 360.Invo — Lead Generation & Conversion Audit

**Scope:** Dimensions 11 (contact & lead generation), 13 (analytics & monitoring, as it applies to conversion).

---

## 1. Why this is the most important report in the set

A corporate portfolio site has exactly one job beyond credibility: **turn a qualified visitor into a conversation.** Every other dimension — brand, performance, SEO, accessibility — exists to deliver someone to that moment.

**That moment is currently broken, and the breakage is invisible.**

---

## 2. The conversion path, traced end to end

```
Visitor lands (any of 27 routes)
   ↓
CTASection on every page → "Start a Project" / "Talk to an Engineer"
   ↓
/contact  →  ContactForm (7 fields, client-side validated)
   ↓
"Send via WhatsApp"  or  "Send via Email"
   ↓
window.open(wa.me | mail.google.com)          ← return value NEVER checked
   ↓
setSentVia(...)   → success screen shown unconditionally
setForm(initialState)  → user's input destroyed
   ↓
??? — 360.Invo has NO record that any of this occurred
```

**Verified:** there is no endpoint, no database, no email relay, no CRM integration, and no analytics event. The inquiry exists only if the visitor independently completes a send inside a third-party app.

---

## 3. Findings

### LEAD-01 — Submission success is reported without verification
**Severity: CRITICAL (business)** · **VERIFIED**
**File:** `components/ContactForm.tsx:57-75`

```ts
function handleSendEmail() {
  if (!validate()) return;
  const message = formatContactMessage(form);
  window.open(gmailComposeHref(...), "_blank", "noopener,noreferrer");
  setSentVia("email");        // ← unconditional
  setForm(initialState);      // ← input destroyed on the same tick
}
```

`window.open` returns `null` when the popup is blocked. **The return value is never assigned or checked.** The UI then renders:

> **"Gmail opened."** *Your project details are pre-filled in a new tab — just hit send there to reach us directly.* — `ContactForm.tsx:82-87`

**Three failures compound:**

1. **The success message is false** when the popup is blocked.
2. **The form state is wiped** (`:62`, `:74`), so the visitor cannot retry without retyping everything.
3. **Nothing is recorded**, so 360.Invo cannot know it happened.

**Realistic scenario:** a procurement engineer at a manufacturing firm writes a 300-word project brief on a managed corporate laptop where popups are blocked by policy. They see "Gmail opened," assume the inquiry was sent, close the tab, and wait for a reply that will never come. 360.Invo never learns the lead existed.

Popup blocking on programmatic `window.open` is routine on **mobile Safari** and in **hardened enterprise browsers** — precisely the two environments your highest-value B2B prospects use.

**Business impact:** direct, unquantifiable revenue loss. Unquantifiable is the serious part: there is no instrument anywhere that would reveal it (LEAD-04).

**Remediation (immediate, hours):**
```ts
const win = window.open(url, "_blank", "noopener,noreferrer");
if (!win || win.closed) {
  setBlocked(true);            // keep form state intact
  return;                      // offer mailto: + copy-to-clipboard fallback
}
setSentVia("email");
setForm(initialState);
```

**Honest limitation:** some browsers return a non-null window that is immediately closed, and detection is not perfectly reliable across all environments. This is a *mitigation*. LEAD-02 is the actual fix.

**Verification test:** stub `window.open` to return `null`; assert the success screen does not render, form values persist, and a fallback is offered.

---

### LEAD-02 — No server-side lead capture
**Severity: CRITICAL (business)** · **VERIFIED**

The application has no submission endpoint. Lead capture is fully delegated to the visitor's own device and their willingness to complete a second step in a different application.

**Everything 360.Invo currently cannot do:**

| Capability | Status |
|---|---|
| Know how many people submitted the form | ❌ |
| Follow up with someone who abandoned mid-send | ❌ |
| Attribute a lead to a source (LinkedIn, organic, referral) | ❌ |
| Measure conversion rate | ❌ |
| Retain an inquiry if WhatsApp/Gmail fails | ❌ |
| Respond if the visitor mistypes their own email | ❌ |
| Build any pipeline record | ❌ |

**Additional friction, independent of the bug:** requiring a visitor to finish sending in a *separate application* is itself a significant drop-off point. A prospect who filled in 7 fields has already committed; handing them a second, different interface to complete is where that commitment is lost. None of the benchmark companies route a contact form through a third-party compose window — Stripe, IBM, and Adobe all post to their own endpoint and confirm receipt on-page.

**Remediation:** a Next.js Route Handler (or Server Action) that re-validates server-side, persists or forwards the inquiry, and returns a genuine success/failure. **Keep the WhatsApp and Gmail links** — they are a legitimate convenience for visitors who prefer them, and they suit the regional market. Demote them from *the mechanism* to *an option*.

> ⚠️ **This introduces the first server-side code in the project.** Controls currently marked "N/A" in the security audit become mandatory: server-side re-validation (never trust the client copy of `lib/validation.ts`), rate limiting, bot/spam protection, and CSRF defence. **Do not ship the endpoint without them.** It also forecloses `output: "export"` (P3-3) — decide the two together.

---

### LEAD-03 — No conversion instrumentation of any kind
**Severity: HIGH** · **VERIFIED** — no analytics, no event tracking, no error reporting anywhere in `package.json` or source.

This is what elevates LEAD-01 from *a bug* to *an invisible bug*. There is no measurement of:

- form views, starts, field-level abandonment, or submit attempts
- which pages precede a contact visit
- which traffic sources produce inquiries
- whether the site converts at all

**The compounding effect is the real finding:** leads are being lost **and** the loss is structurally undetectable. 360.Invo cannot distinguish "the site generates no inquiries" from "the site generates inquiries that never arrive." Those two diagnoses imply completely different business responses — one says fix marketing, the other says fix the form.

**Remediation:** privacy-respecting analytics (Plausible or Vercel Analytics — cookieless, no consent banner), plus explicit events for `contact_form_view`, `contact_form_start`, `contact_form_submit_attempt`, `contact_form_blocked`, and `contact_form_success`. The `contact_form_blocked` event will immediately quantify LEAD-01.

---

### LEAD-04 — Single conversion path, no lower-commitment option
**Severity: MEDIUM** · **VERIFIED**

Every CTA across all 27 pages funnels to the same destination. `CTASection.tsx:31-34` offers two buttons — "Start a Project" and "Talk to an Engineer" — but **both resolve to `/contact`** (the second to the `#talk` anchor).

A visitor who is researching rather than buying has no lower-commitment way to stay in contact: no newsletter, no insights subscription, no downloadable capability overview, no calendar booking link.

**Business impact:** B2B engineering engagements have long consideration cycles. A prospect three months from a decision will not fill in a 7-field project brief today, and currently leaves with no relationship formed. The `/insights` content exists specifically to attract that audience and then offers them nothing to do.

**Remediation (pick one or two, not all):**
- A calendar booking link ("Book a 20-minute technical call") — highest intent, lowest build cost.
- Insights subscription — pairs naturally with the SEO-04 content work.
- A downloadable capability PDF in exchange for an email.

**Deliberately not recommended:** live chat, chatbots, exit-intent popups, or gated content walls. They would damage the restrained, credible tone that is currently the site's strongest asset, and the benchmark companies do not use them on engineering-audience pages.

---

### LEAD-05 — Form quality is genuinely good; the failure is isolated
**Severity: NONE — recorded to scope the fix accurately** · **VERIFIED**

So the remediation is not over-broad: the form itself is well built.

| Aspect | Assessment |
|---|---|
| Field selection | 7 fields, 2 optional — correctly scoped to qualify an engineering inquiry |
| Validation logic | `lib/validation.ts` — pure, typed, boundary-checked, independently testable |
| Error presentation | `role="alert"`, `aria-invalid`, `aria-describedby` correctly wired (`ContactForm.tsx:255-275`) |
| Autocomplete | `name`, `organization`, `email`, `tel` all set correctly |
| URL encoding | `URLSearchParams` + `encodeURIComponent` — no injection path (SEC-06) |
| Message formatting | `formatContactMessage` produces a clean, readable inquiry |
| Honesty | Explicitly tells the user nothing sends until they confirm (`:225-228`) |

**The defect is confined to the four lines that handle the `window.open` result.** Everything upstream is sound and should be preserved. Note that the last row is also a partial mitigation — the form *does* warn the user — which is why this is a silent failure rather than an outright deception.

---

## 4. Dimension checklist

| # | Item | Status |
|---|---|---|
| 11 | Contact form present and reachable | ✅ Every page CTA → `/contact` |
| 11 | Form validation | ✅ Good (LEAD-05) |
| 11 | Submission reliability | ❌ **Critical** (LEAD-01, LEAD-02) |
| 11 | Lead persistence / CRM | ❌ None (LEAD-02) |
| 11 | Multiple contact channels | ✅ Email + WhatsApp + phone, in footer on every page |
| 11 | Response-time expectation set | ❌ No "we reply within X" anywhere |
| 11 | Lower-commitment conversion path | ❌ None (LEAD-04) |
| 11 | Spam / bot protection | ❌ N/A today; **required with LEAD-02** |
| 13 | Conversion analytics | ❌ None (LEAD-03) |
| 13 | Error tracking | ❌ None (DEVOPS-02) |
| 13 | Uptime monitoring | ❌ None (DEVOPS-02) |

---

## 5. Recommended sequence

| Step | Work | Effort | Why this order |
|---|---|---|---|
| 1 | Fix `window.open` handling (LEAD-01) | 3 h | Stops active lead loss this week |
| 2 | Add analytics + conversion events (LEAD-03) | 4 h | Makes the problem measurable before and after the real fix |
| 3 | Server-side lead capture + hardening (LEAD-02) | 2 d | Permanent fix; requires the security controls listed above |
| 4 | Add a response-time commitment to `/contact` | 15 min | Pure copy; measurably improves submit rates |
| 5 | One lower-commitment path (LEAD-04) | 1 d | Captures the long-cycle audience `/insights` attracts |

**Steps 1 and 2 together cost about a day and convert an invisible, unbounded loss into a measured, bounded one.** That is the highest-return work available anywhere in this audit.
