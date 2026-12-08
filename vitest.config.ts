import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vitest/config";
import { extractApp } from "./bench/extract-app.ts";

extractApp();

export default defineConfig({
  plugins: [codspeedPlugin()],
  test: {
    benchmark: { include: ["bench/**/*.bench.{ts,tsx}"] },
  },
});
