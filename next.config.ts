import type { NextConfig } from "next";

/**
 * Content-Security-Policy
 *
 * Tuned to what this site actually loads:
 *  - next/font self-hosts Google Fonts at build time (served from /_next/static/media),
 *    so no external font or stylesheet origin is required.
 *  - The only inline <script> is the Organization JSON-LD in app/layout.tsx.
 *  - globals.css embeds the grain texture as a data: URI.
 *  - There are no outbound fetches, no third-party scripts, and no embeds.
 *
 * script-src keeps 'unsafe-inline' deliberately: Next.js emits inline bootstrap
 * scripts whose content changes per build, and the nonce alternative requires
 * middleware, which would opt every route out of static generation. For a fully
 * static site with no user input rendered as HTML, that trade is not worth it.
 * Revisit if a third-party script or a server-rendered user-content surface is added.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  // HSTS is sent without `preload` on purpose — preload is effectively
  // irreversible for the max-age duration. Add `; preload` only once the
  // production domain and all subdomains are confirmed HTTPS-only.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
