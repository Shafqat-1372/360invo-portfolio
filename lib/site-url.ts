/** The canonical production origin. www is primary; the apex redirects to it. */
const CANONICAL_URL = "https://www.360invo.com";

/**
 * Canonical origin for metadata, canonical URLs, Open Graph, structured data,
 * sitemap.xml and robots.txt.
 *
 * Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL — but only when it is NOT a netlify.app address.
 *     The Netlify subdomain is an alias, not the canonical host, and a stale
 *     value there was overriding the correct domain and publishing
 *     netlify.app canonicals and sitemap entries in production.
 *  2. The deploy's own URL, on Netlify deploy previews and branch deploys, so
 *     a preview describes itself rather than claiming to be production.
 *  3. The equivalent on Vercel, kept so the project stays portable.
 *  4. CANONICAL_URL — the fallback for every production deploy.
 *
 * Note the netlify.app filter applies only to NEXT_PUBLIC_SITE_URL. A preview's
 * own hostname is a netlify.app address by definition, and that is correct for
 * a preview; it is reached through the context check below, not through step 1.
 */
function isNetlifySubdomain(url: string): boolean {
  return /(^|\/\/|\.)netlify\.app(\/|$|:)/i.test(url);
}

function normalise(url: string): string {
  return url.replace(/\/+$/, "");
}

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit && !isNetlifySubdomain(explicit)) return normalise(explicit);

  // Netlify sets CONTEXT to "production" | "deploy-preview" | "branch-deploy" | "dev".
  const context = process.env.CONTEXT;
  if (context === "deploy-preview" || context === "branch-deploy") {
    // DEPLOY_PRIME_URL is the stable per-branch/PR URL; DEPLOY_URL is unique
    // to a single build and only used if the former is unavailable.
    const previewUrl = process.env.DEPLOY_PRIME_URL || process.env.DEPLOY_URL;
    if (previewUrl) return normalise(previewUrl);
  }

  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return CANONICAL_URL;
}

export const siteUrl = resolveSiteUrl();
