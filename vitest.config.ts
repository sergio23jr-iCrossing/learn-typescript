import { defineConfig } from "vitest/config";
import path from "node:path";

// By default, tests run against YOUR code in each week's exercises/ folder.
// `npm run check:solutions` points the same tests at the reference solutions instead.
const useSolutions = process.env.SOLUTIONS === "1";

export default defineConfig({
  // Separate caches for the two modes, so a solutions run never leaks into yours.
  cacheDir: useSolutions ? "node_modules/.vite-solutions" : "node_modules/.vite",
  plugins: [
    {
      name: "swap-in-solutions",
      enforce: "pre",
      resolveId(source, importer) {
        if (!useSolutions || !importer) return null;
        const dir = path.dirname(importer);
        if (path.basename(dir) !== "exercises" || !source.startsWith("./")) return null;
        return path.resolve(dir, "..", "solutions", "exercises", source.slice(2) + ".ts");
      },
    },
  ],
  test: {
    globals: true,
    include: ["week-*/exercises/**/*.test.ts"],
    fsModuleCachePath: useSolutions
      ? "node_modules/.vitest-cache-solutions"
      : "node_modules/.vitest-cache",
  },
});
