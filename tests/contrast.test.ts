import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * WCAG 2.2 AA contrast gate (SC 1.4.3).
 *
 * Reads the real tokens out of globals.css so the test cannot drift from the
 * stylesheet. Every foreground used for body/label text must clear 4.5:1
 * against every surface it can sit on.
 */
const css = readFileSync(path.join(import.meta.dirname, "../app/globals.css"), "utf8");

function token(name: string): string {
  const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!match) throw new Error(`token --color-${name} not found in globals.css`);
  return match[1];
}

function channel(value: number) {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: string, b: string) {
  const [la, lb] = [luminance(a), luminance(b)];
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const SURFACES = ["abyss", "navy", "navy-elevated", "navy-soft"] as const;
const TEXT_COLORS = ["ink", "ink-muted", "ink-faint", "emerald-bright", "teal"] as const;

describe("WCAG 2.2 AA — text contrast (SC 1.4.3)", () => {
  it.each(TEXT_COLORS)("%s clears 4.5:1 on every surface", (fg) => {
    for (const bg of SURFACES) {
      const ratio = contrast(token(fg), token(bg));
      expect(
        ratio,
        `${fg} (${token(fg)}) on ${bg} (${token(bg)}) = ${ratio.toFixed(2)}:1`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps ink-faint visibly below ink-muted so the hierarchy survives", () => {
    const faint = contrast(token("ink-faint"), token("abyss"));
    const muted = contrast(token("ink-muted"), token("abyss"));
    expect(faint).toBeLessThan(muted);
  });

  it("declares scroll-padding-top for SC 2.4.11 (focus not obscured)", () => {
    expect(css).toMatch(/scroll-padding-top:\s*[\d.]+rem/);
  });
});
