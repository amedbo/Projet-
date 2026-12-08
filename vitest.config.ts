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
    benchmark: { include: ["bench/**/*.bench.{ts,tsx}"] },
  },
});
