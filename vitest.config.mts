import { defineConfig, type Plugin } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

/**
 * Next transforms static image imports into a StaticImageData object at build
 * time. Vitest does not, so `import photo from "@/public/x.jpg"` would resolve
 * to a bare path string and next/image would throw on the missing dimensions.
 * This mirrors Next's transform so components using static imports are testable.
 */
function staticImageStub(): Plugin {
  return {
    name: "static-image-stub",
    enforce: "pre",
    load(id) {
      if (!/\.(jpe?g|png|gif|webp|avif)(\?.*)?$/i.test(id)) return null;
      const src = id.split("?")[0];
      return `export default ${JSON.stringify({
        src,
        height: 1286,
        width: 1000,
        blurDataURL: `${src}?blur`,
        blurWidth: 8,
        blurHeight: 10,
      })};`;
    },
  };
}

export default defineConfig({
  plugins: [staticImageStub(), react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./") },
  },
});
