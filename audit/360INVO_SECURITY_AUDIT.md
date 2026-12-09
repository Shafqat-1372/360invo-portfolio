# 360.Invo — Security Audit

**Scope:** Directive Phase 3, constrained to the attack surface that exists: client-side code, dependency supply chain, and transport/header configuration.
**No secrets are reproduced in this document.**

---

## 1. Attack surface statement

**This site has a deliberately minimal attack surface, and that is a design strength, not an omission.**

A corporate portfolio site that is fully prerendered and stores nothing has no credentials to leak, no database to inject, no session to hijack, and no user data to breach. This is the same posture Apple, Stripe, and NVIDIA maintain on their own marketing domains — the marketing surface is static and isolated; application logic lives elsewhere. Keeping it that way should be treated as an architectural commitment to defend, not a gap to fill.

The following OWASP categories are **structurally inapplicable** because the corresponding functionality correctly does not exist:

| OWASP / directive item | Applicable? | Why |
|---|---|---|
| SQL injection | **No** | No database, no query layer |
| Broken access control / IDOR | **No** | No authenticated resources, no object IDs |
| Privilege escalation | **No** | No roles, no permissions, no users |
| CSRF | **No** | No state-changing server endpoint exists |
| SSRF | **No** (app code) | Zero `fetch`/`axios` in source. *See SEC-01 for the framework-level SSRF advisory.* |
| Insecure file upload | **No** | No upload capability |
| Session management / JWT | **No** | No sessions, no tokens |
| Multi-tenant isolation | **No** | Single-tenant marketing site by design |
| Webhook verification | **No** | No webhooks |
| Weak password policy | **No** | No authentication |

**None of the above should be read as a deficiency.** It is the reason the Security score is not lower despite the findings below: every issue found is a configuration or supply-chain gap, not exploitable application logic.

**One caveat to carry forward:** this posture holds only while the site stays static. The recommended lead-capture endpoint (`360INVO_LEAD_GENERATION_AUDIT.md`, P1-6) introduces the first server-side code in the project and with it the first genuine need for rate limiting, bot protection, input re-validation, and CSRF defence. Those controls are "N/A" today *precisely because* no endpoint exists — they become mandatory the moment one does.

---

## 2. Findings

### SEC-01 — `next@16.3.4` carries 17 published security advisories
**Severity: CRITICAL (by advisory) / HIGH (in this deployment context)** · **VERIFIED**
**File:** `package.json:13` — `"next": "16.3.4"` (exact pin, no caret)
**Evidence:** `npm audit --omit=dev` reports `next` vulnerable range `16.0.0 - 16.4.4`, `isDirect: true`, severity `critical`, with 17 distinct advisories.

Advisories include:

| Advisory | Title |
|---|---|
| GHSA-2464-fhr4-w9xw | Unauthenticated **RCE** in Image Optimization API when SVG files are used |
| GHSA-vcvr-r3jv-pc5j | Remote Code Execution in `next/og` ImageResponse |
| GHSA-cjq9-62q9-8jv4 | **SSRF** in Image Optimization |
| GHSA-4jqv-mc3x-m676 | Cache poisoning of SSG and ISR pages in self-hosted applications |
| GHSA-mcj8-r9mp-w47p | Cache poisoning in SSG/ISR → cross-user content substitution and persistent DoS |
| GHSA-7qx7-33qx-rqx2 | SVG rejection bypass in image optimization |
| GHSA-f3mh-rxg3-f5g2 | HttpOnly cookie exposure via internal response header on Edge runtime |
| GHSA-39w2-rjm5-chcv | Information disclosure in dev server's MCP endpoint |
| *(+9 further advisories covering `use cache`, Server Actions DoS, dynamicParams bypass, cross-client response injection)* | |

**Per-advisory applicability — stated honestly rather than inflated:**

- **Not applicable:** every `use cache` advisory (feature unused), Server Actions DoS (no server actions), `next/og` RCE (`ImageResponse` unused), Edge-runtime cookie exposure (no Edge routes, no cookies).
- **Applicable (POTENTIAL):** the **SSG/ISR cache-poisoning pair** (GHSA-4jqv-mc3x-m676, GHSA-mcj8-r9mp-w47p) — this site is 100% SSG, and these advisories target self-hosted deployments. Exploitability depends on the deployment topology, which was **not available for audit** (MISSING EVIDENCE: no `vercel.json`, `Dockerfile`, or CI config exists to indicate the hosting target).
- **Reduced risk:** the Image Optimization RCE/SSRF advisories. `next.config.ts` configures no `images.remotePatterns` and no `dangerouslyAllowSVG`, so the optimizer accepts only local images and SVG optimization is off by default. The `/_next/image` endpoint **is** reachable, however — the build is a Node server build, not `output: "export"` (verified: no `output` key in `next.config.ts`).

**Realistic exploitation scenario (the applicable one):** on a self-hosted Node deployment behind a shared cache, an attacker crafts requests that poison the cache entry for a prerendered page, causing all subsequent visitors to receive attacker-influenced content or a persistently failing response. For a site whose sole function is credibility and lead generation, serving defaced content to prospects is a direct commercial loss.

**Business impact:** reputational damage and lead loss; if hosted on shared infrastructure, a compromise path into adjacent systems.

**Remediation:**
```bash
npm install next@16.5.1 eslint-config-next@16.5.1
npm audit --omit=dev    # expect: 0 critical from `next`
npx next build          # confirm 27 routes still prerender
```
Upgrade `eslint-config-next` in lockstep — it is version-matched to `next` (currently both at 16.3.4).

**Verification test:** `npm audit --omit=dev --json` must report zero `critical` entries attributable to `next`. Add this as a CI gate (see `360INVO_PRODUCTION_READINESS.md`, DEVOPS-01) so the gap cannot silently reopen.

**Root cause (address this, not just the symptom):** `next` is pinned to an exact version with no update automation (no Dependabot, no Renovate, no CI audit step). The project will drift behind again within weeks.

---

### SEC-02 — Zero security headers configured
**Severity: HIGH** · **VERIFIED**
**File:** `next.config.ts` — the entire file is 7 lines containing an empty config object and a `/* config options here */` comment.

No `headers()` function is defined. The application therefore ships **none** of:

| Header | Missing consequence |
|---|---|
| `Content-Security-Policy` | No defence-in-depth against injected script |
| `Strict-Transport-Security` | No HSTS; protocol-downgrade window on first visit |
| `X-Frame-Options` / CSP `frame-ancestors` | **Site is framable — clickjacking is possible today** |
| `X-Content-Type-Options: nosniff` | MIME-sniffing permitted |
| `Referrer-Policy` | Full URLs leak to third parties in `Referer` |
| `Permissions-Policy` | Camera/microphone/geolocation not explicitly denied |

**Realistic exploitation scenario (clickjacking, the concrete one):** an attacker embeds `https://360invo.com/contact` in a transparent iframe over a lure page. A visitor believes they are interacting with the attacker's page while their input lands in 360.Invo's form, or — more damaging for a consultancy — the attacker frames the site inside a page that misrepresents 360.Invo's affiliation. There is no technical control preventing this.

**Business impact:** brand misappropriation, phishing campaigns that render your real site inside a fraudulent wrapper, and failure of any enterprise client's vendor security questionnaire — most include "does the vendor set HSTS, CSP, and X-Frame-Options?" as a pass/fail item. This directly blocks enterprise sales conversations.

**Remediation:** add to `next.config.ts`:

```ts
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};
```

CSP requires one extra decision — see SEC-03.

**Risk of this change:** low, with one caveat — `X-Frame-Options: DENY` breaks any legitimate embedding of the site. None was found in the repository, but confirm no partner/portfolio site embeds 360.Invo before shipping.

**Verification test:** `curl -sI https://<host>/ | grep -iE 'x-frame|strict-transport|nosniff|referrer-policy'` must return all four. Add an automated header assertion to CI.

---

### SEC-03 — Inline JSON-LD blocks adoption of a strict CSP
**Severity: MEDIUM** · **VERIFIED**
**File:** `app/layout.tsx:103-106`

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
/>
```

**This is not an XSS vulnerability today, and should not be reported as one.** The injected object (`app/layout.tsx:81-98`) is built entirely from compile-time constants and `siteConfig` (`data/site.ts`), none of which is user-controlled or externally sourced. `JSON.stringify` is applied. There is no injection path.

**The actual issue** is that this is the sole inline `<script>` in the application, and it is what will force a CSP to include `'unsafe-inline'` for `script-src` — defeating the primary purpose of adding CSP in SEC-02.

**Future risk (POTENTIAL):** if `organizationSchema` is ever extended with externally-sourced values (a CMS field, a review score, a partner name), `JSON.stringify` alone does **not** escape `</script>` sequences, and this becomes a genuine XSS sink.

**Remediation:** emit a per-request nonce via `middleware.ts` and attach it to both this tag and the CSP `script-src 'nonce-...'`. If adding middleware to a fully-static site is judged not worth the cost, the acceptable alternative is to ship CSP with `script-src 'self' 'unsafe-inline'` and document the tradeoff explicitly — still a net improvement over no CSP at all.

**Hardening regardless of CSP decision:** replace `JSON.stringify(x)` with `JSON.stringify(x).replace(/</g, "\\u003c")` so the sink is closed before anyone extends the object.

---

### SEC-04 — Transitive build-time dependency vulnerabilities
**Severity: LOW (in this context)** · **VERIFIED**

| Package | Severity | Advisory | Direct? |
|---|---|---|---|
| `sharp` `<0.35.5` | High | GHSA-wq5f-xc86-pv6w — librsvg dependency CVE-2026-96889 | No |
| `source-map-js` `1.0.0 – 1.2.1` | High | GHSA-68fv-2mgg-jv7q — event-loop DoS via indexed source-map offsets | No |

Both are transitive. `source-map-js` is build-tooling only and never reaches the client. `sharp` is used by Next's image optimizer — relevant at runtime on a Node deployment, but the input set here is the single local `public/logo.jpg`, not attacker-supplied imagery.

**Remediation:** both resolve via `npm audit fix` (non-breaking). Fold into the SEC-01 upgrade.

---

### SEC-05 — No secrets exposed
**Severity: NONE — this is a clean result, recorded for completeness** · **VERIFIED**

- No `.env`, `.env.local`, or `.env.production` file exists in the working tree.
- `process.env` appears **zero times** in all source.
- `.gitignore:28` correctly ignores `.env*` and `*.pem`.
- Git history is 2 commits (`6ad2230`, `f9fd5a1`); no credential-bearing file was ever committed.
- The only contact data in source (`data/site.ts:2-4`) is a public business email and phone number, intentionally published on the contact page. Not a secret.

---

### SEC-06 — Client-side input handling is sound
**Severity: NONE — recorded because the directive requires input-validation and output-encoding findings** · **VERIFIED**

`lib/validation.ts` and the WhatsApp/Gmail URL builders were reviewed specifically for injection:

- `data/site.ts:9` uses `new URLSearchParams(...)` — correctly percent-encodes all Gmail compose parameters.
- `data/site.ts:17` uses `encodeURIComponent(message)` — correctly encodes the WhatsApp payload.
- `lib/validation.ts:38` `sanitizeText()` strips `<` and `>` and caps length at 4,000 characters.
- React escapes all interpolated content by default; the one `dangerouslySetInnerHTML` is covered in SEC-03.

**No URL-injection or parameter-smuggling path was found.** A lower-quality implementation would have string-concatenated the message into the `wa.me` URL; this one does not.

**One minor observation (not a vulnerability):** `lib/validation.ts:17` checks `data.name.length > 120` against the raw value while the emptiness check above it uses `.trim()`. A 121-character name of pure whitespace would be rejected as "too long" rather than "required." Cosmetic message inaccuracy only, no security consequence.

---

## 3. Phase 3 checklist — explicit disposition

| Directive item | Disposition |
|---|---|
| Authentication / authorization / access control / privilege escalation / IDOR | **N/A** — no auth system exists |
| SQL injection | **N/A** — no database |
| XSS | **No finding.** React auto-escaping; single `dangerouslySetInnerHTML` sink is static-only (SEC-03) |
| CSRF | **N/A** — no state-changing endpoint |
| SSRF | **N/A** in app code; framework advisory tracked in SEC-01 |
| Insecure file upload | **N/A** — no upload path |
| Exposed secrets | **None** (SEC-05) |
| Password policy / session mgmt / token expiry / JWT | **N/A** |
| Rate limiting / API abuse | **N/A** — no API. *Becomes a required control the moment a real lead-capture endpoint exists (P1-6).* |
| Input validation | **Adequate** (SEC-06) |
| Output encoding | **Correct** (SEC-06) |
| Sensitive information exposure | **None found** |
| Insecure database queries | **N/A** |
| Dependency vulnerabilities | **SEC-01 (critical), SEC-04 (low)** |
| CORS | **N/A** — no cross-origin API |
| Security headers | **SEC-02 (high)** |
| Webhook verification | **N/A** |
| Audit logging | **N/A** — no application events exist to log. *Note: web analytics and error tracking are the equivalent control for a site like this, and both are missing — see DEVOPS-02.* |
| Multi-tenant isolation | **N/A** |

---

## 4. Testing not performed

Stated so these are not mistaken for passes:

- **No dynamic/runtime testing.** No DAST, no manual penetration test, no fuzzing. All findings are static.
- **No deployed-environment review.** TLS configuration, actual response headers, WAF/CDN rules, and DNS were not inspected — no production URL or hosting access was provided.
- **No third-party review** of WhatsApp or Gmail compose-link handling beyond the URL construction in this repository.
