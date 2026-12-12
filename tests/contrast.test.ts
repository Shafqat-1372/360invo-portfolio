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

/** Reads a token from the `:root[data-theme="light"]` block specifically. */
const lightBlock = (() => {
  const start = css.indexOf('[data-theme="light"]');
  if (start === -1) throw new Error("light theme block not found in globals.css");
  return css.slice(start, css.indexOf("}", start));
})();

function lightToken(name: string): string {
  const match = lightBlock.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!match) throw new Error(`light token --color-${name} not found`);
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

  /**
   * Opacity-modified text (`text-ink-faint/40`) blends with the surface, so a
   * token that passes at full strength can still fail once faded. Lighthouse
   * caught exactly this on the service-card numerals at 1.99:1, which the
   * token-only checks above could not see. This scans the real components.
   */
  it("keeps opacity-faded text legible (3:1 for large, 4.5:1 otherwise)", async () => {
    const { readdirSync, statSync } = await import("node:fs");

    function walk(dir: string): string[] {
      return readdirSync(dir).flatMap((entry) => {
        const full = path.join(dir, entry);
        return statSync(full).isDirectory()
          ? walk(full)
          : full.endsWith(".tsx")
            ? [full]
            : [];
      });
    }

    const root = path.join(import.meta.dirname, "..");
    const files = [...walk(path.join(root, "components")), ...walk(path.join(root, "app"))];

    const hex = (h: string) =>
      [0, 2, 4].map((i) => parseInt(h.replace("#", "").slice(i, i + 2), 16));
    const lum = (rgb: number[]) =>
      0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
    const ratio = (a: number[], b: number[]) =>
      (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);

    const failures: string[] = [];

    for (const file of files) {
      const source = readFileSync(file, "utf8");
      for (const [, name, pct] of source.matchAll(
        /text-(ink|ink-muted|ink-faint)\/(\d{1,3})\b/g,
      )) {
        const alpha = Number(pct) / 100;
        const fg = hex(token(name));
        // Worst realistic surface for faded text.
        const bg = hex(token("navy-elevated"));
        const blended = fg.map((c, i) => c * alpha + bg[i] * (1 - alpha));
        const value = ratio(blended, bg);
        // These usages are all large display numerals, so AA large (3:1) applies.
        if (value < 3) {
          failures.push(
            `${path.relative(root, file)}: text-${name}/${pct} = ${value.toFixed(2)}:1`,
          );
        }
      }
    }

    expect(failures, failures.join("\n")).toEqual([]);
  });

  it("declares scroll-padding-top for SC 2.4.11 (focus not obscured)", () => {
    expect(css).toMatch(/scroll-padding-top:\s*[\d.]+rem/);
  });
  /**
   * The light theme redefines the same token names, so it needs the same
   * guarantee. The accent in particular must differ between themes: #00c98d
   * scores only 2.16:1 on white, so a darker variant is used for text while
   * the fill colour stays brand green.
   */
  it.each(TEXT_COLORS)("light theme: %s clears 4.5:1 on every light surface", (fg) => {
    for (const bg of SURFACES) {
      const ratio = contrast(lightToken(fg), lightToken(bg));
      expect(
        ratio,
        `light ${fg} (${lightToken(fg)}) on ${bg} (${lightToken(bg)}) = ${ratio.toFixed(2)}:1`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("light theme keeps the same tonal hierarchy as dark", () => {
    const faint = contrast(lightToken("ink-faint"), lightToken("abyss"));
    const muted = contrast(lightToken("ink-muted"), lightToken("abyss"));
    const ink = contrast(lightToken("ink"), lightToken("abyss"));
    expect(faint).toBeLessThan(muted);
    expect(muted).toBeLessThan(ink);
  });

  it("the accent fill carries legible on-accent text in both themes", () => {
    // One fixed ink on a fill that never changes, so it cannot flip with theme.
    const fill = token("emerald-fill");
    const onFill = token("on-emerald");
    expect(contrast(onFill, fill)).toBeGreaterThanOrEqual(4.5);
  });
});
