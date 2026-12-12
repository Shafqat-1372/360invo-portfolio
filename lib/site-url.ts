/**
 * Canonical origin for metadata, canonical URLs, sitemap and robots.
 *
 * Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL — set this once the real domain is live.
 *  2. VERCEL_PROJECT_PRODUCTION_URL — Vercel's stable production hostname.
 *  3. VERCEL_URL — the per-deployment preview hostname.
 *  4. https://www.360invo.com — the production domain (www is primary;
 *     the apex redirects to it), used as the build-time default.
 *
 * Without this, a preview or pre-domain deployment would publish a sitemap,
 * robots.txt and Open Graph URLs pointing at a hostname that may not resolve yet.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;

  const vercelPreview = process.env.VERCEL_URL;
  if (vercelPreview) return `https://${vercelPreview}`;

  return "https://www.360invo.com";
}

export const siteUrl = resolveSiteUrl();
