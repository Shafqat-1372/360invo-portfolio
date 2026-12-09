import { describe, it, expect } from "vitest";
import nextConfig from "../next.config";

/**
 * Security-header regression gate.
 *
 * NODE_ENV is "test" here, so next.config.ts takes its non-development branch —
 * i.e. these assertions run against the PRODUCTION header set. The dev-only
 * relaxations ('unsafe-eval' for React's dev build and Turbopack HMR, ws: for
 * the HMR socket) must never appear in it.
 */
async function productionHeaders() {
  const groups = await nextConfig.headers!();
  const all = groups.flatMap((g) => g.headers);
  return Object.fromEntries(all.map((h) => [h.key.toLowerCase(), h.value]));
}

describe("production security headers", () => {
  it("sets every required header", async () => {
    const headers = await productionHeaders();
    for (const key of [
      "content-security-policy",
      "x-frame-options",
      "x-content-type-options",
      "referrer-policy",
      "permissions-policy",
      "strict-transport-security",
    ]) {
      expect(headers, `missing ${key}`).toHaveProperty(key);
    }
  });

  it("NEVER allows unsafe-eval in production", async () => {
    const { "content-security-policy": csp } = await productionHeaders();
    expect(csp).not.toContain("unsafe-eval");
  });

  it("does not expose the HMR websocket origin in production", async () => {
    const { "content-security-policy": csp } = await productionHeaders();
    expect(csp).toMatch(/connect-src 'self'(;|$)/);
    expect(csp).not.toContain("ws:");
    expect(csp).not.toContain("wss:");
  });

  it("keeps the site unframeable", async () => {
    const headers = await productionHeaders();
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  });

  it("upgrades insecure requests in production", async () => {
    const { "content-security-policy": csp } = await productionHeaders();
    expect(csp).toContain("upgrade-insecure-requests");
  });

  it("ships HSTS without preload until the domain is confirmed", async () => {
    const headers = await productionHeaders();
    expect(headers["strict-transport-security"]).toContain("max-age=");
    expect(headers["strict-transport-security"]).not.toContain("preload");
  });
});
