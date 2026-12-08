import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vitest/config";
import { extractApp } from "./bench/extract-app.ts";

extractApp();

export default defineConfig({
  plugins: [codspeedPlugin()],
  // Measure React in production mode, as users run it, not its slower
  // development build with extra checks.
  mode: "production",
  oxc: { jsx: { runtime: "automatic", development: false } },
  test: {
    env: { NODE_ENV: "production" },
    benchmark: {
      include: ["bench/**/*.bench.{ts,tsx}"],
      // The app components call each other through Vite's module getters.
      // The TSX sources need Vite's transform, so this small overhead stays.
      suppressExportGetterWarnings: true,
    },
  },
});
