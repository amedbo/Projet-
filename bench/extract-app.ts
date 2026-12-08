import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { unzipSync } from "fflate";

const root = resolve(import.meta.dirname, "..");

export const APP_ZIP = join(root, "projicte bis ahmed.zip");
export const APP_DIR = join(root, ".bench-app");

// The app sources are only stored in the zip archive, so they are unpacked
// into APP_DIR (git-ignored) before the benchmarks import them.
export function extractApp(): void {
  rmSync(APP_DIR, { recursive: true, force: true });
  const files = unzipSync(readFileSync(APP_ZIP));
  for (const [name, content] of Object.entries(files)) {
    if (name.endsWith("/")) continue;
    // Entries in the archive start with "/".
    const target = resolve(APP_DIR, name.replace(/^\/+/, ""));
    if (!target.startsWith(APP_DIR + sep)) {
      throw new Error(`Unsafe path in archive: ${name}`);
    }
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  }
}
