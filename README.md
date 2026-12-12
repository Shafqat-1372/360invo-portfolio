# 360Invo — Company Website

The corporate website for **360Invo**, a technology and engineering solutions
company working across embedded engineering, IoT, software, mobile, AI and
Edge AI.

Live at **https://www.360invo.com**

---

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (`strict`) |
| Styling | Tailwind CSS v4, CSS custom properties for theming |
| Animation | framer-motion, plus CSS-driven reveals |
| Testing | Vitest + Testing Library |
| Hosting | Netlify |

All 27 routes are statically prerendered.

---

## Requirements

- **Node.js 20 or newer** (CI and production use Node 22; local development is on 24)
- npm (the repository ships a `package-lock.json`; use `npm ci` for reproducible installs)

---

## Install and run locally

```bash
git clone https://github.com/<your-account>/360invo-website.git
cd 360invo-website

npm install        # or `npm ci` for an exact lockfile install
npm run dev        # http://localhost:3000
```

No environment variables are required to run locally — see below.

---

## Checks

```bash
npm run verify     # typecheck -> lint -> tests -> production build
```

`verify` is the single gate and is what CI runs. The individual steps:

```bash
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm test           # vitest run
npm run build      # next build
npm start          # serve the production build locally
```

Tests cover contact-form delivery and failure handling, Netlify Forms
submission, navbar dialog accessibility, WCAG 2.2 AA contrast in both themes
(parsed from the real tokens, so it cannot drift from the stylesheet),
production security headers, and the leadership content guardrails.

---

## Environment variables

**This project needs no secrets.** The only variable is a public origin.

| Variable | Required | Value |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No | `https://www.360invo.com` |

Copy the template to get started:

```bash
cp .env.example .env.local
```

`NEXT_PUBLIC_SITE_URL` sets the canonical origin used for canonical tags,
`og:url`, structured data, `sitemap.xml` and `robots.txt`.

Two behaviours worth knowing, both in [`lib/site-url.ts`](lib/site-url.ts):

- **A value containing `netlify.app` is ignored.** The Netlify subdomain is an
  alias, not the canonical host; a stale value there once caused the live site
  to publish `netlify.app` canonicals and sitemap entries.
- **Deploy previews and branch deploys use their own URL automatically**, via
  Netlify's `CONTEXT` and `DEPLOY_PRIME_URL`, so a preview never claims to be
  production.

Leave it unset locally — the fallback is the production domain.

> Never put an API key or token in a `NEXT_PUBLIC_` variable. Anything with
> that prefix is inlined into the client bundle and served to every visitor.

---

## Project structure

```
app/                 routes, layouts, metadata, sitemap + robots
components/          UI components
  home/              homepage sections
data/                all site content — projects, services, technologies,
                     leadership, site config
lib/                 site-url resolution, metadata helper, validation
public/              logo variants, Netlify form schema
tests/               Vitest suites
netlify.toml         canonical-host and legacy-URL redirects
```

**Content lives in `data/`, not in components.** Editing a project, service or
technology entry needs no component changes.

---

## Deployment

Netlify builds from `main` on push; pull requests get preview deploys.

The framework and build settings are auto-detected — `netlify.toml`
deliberately has **no `[build]` section**, so those keep coming from the
Netlify UI rather than being silently overridden here.

### Contact form

The contact form posts to **Netlify Forms**. Netlify discovers forms by
parsing static HTML at deploy time and cannot see a React-rendered form, so
the schema is declared in [`public/__forms.html`](public/__forms.html).

**Field names there must match the real form exactly**, or submissions are
rejected. Submissions appear under *Forms → project-inquiry* in Netlify.

---

## Theming

Dark and light themes are built from **one set of CSS custom properties** in
`app/globals.css`. Components never hard-code a colour.

The active theme resolves before first paint via a small inline script in
`app/layout.tsx`: a stored choice wins, otherwise the device preference, with
dark as the default. Every token is verified against WCAG 2.2 AA by
`tests/contrast.test.ts`, which reads the real values out of the stylesheet.

---

## Content integrity

Several guardrails are enforced by tests rather than convention:

- No fabricated employers, qualifications, certifications or
  "N+ years" claims may appear in leadership content.
- Technical focus areas must be terms present in the source text, never
  inferred.
- Social links and sector lists render only when real values are supplied, so
  no placeholder or dead link can ship.

If you add content, keep it verifiable.
