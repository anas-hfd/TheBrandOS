#!/usr/bin/env node
/**
 * Post-build step for `output: "standalone"`.
 *
 * Next.js emits the standalone server without static assets. This copies
 * `.next/static` and `public/` into `.next/standalone/` so the standalone
 * directory is self-contained and can be shipped as-is (including in Docker).
 */
import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const standaloneDir = path.join(root, ".next", "standalone");

if (!existsSync(path.join(standaloneDir, "server.js"))) {
  console.log("[prepare-standalone] No standalone server found; skipping static copy.");
  process.exit(0);
}

const copies = [
  { from: path.join(root, ".next", "static"), to: path.join(standaloneDir, ".next", "static"), label: ".next/static" },
  { from: path.join(root, "public"), to: path.join(standaloneDir, "public"), label: "public" },
];

for (const item of copies) {
  if (!existsSync(item.from)) {
    console.log(`[prepare-standalone] Skipping ${item.label} (not found).`);
    continue;
  }
  rmSync(item.to, { recursive: true, force: true });
  cpSync(item.from, item.to, { recursive: true });
  console.log(`[prepare-standalone] Copied ${item.label} → ${path.relative(root, item.to)}`);
}

console.log("[prepare-standalone] Standalone output is ready at .next/standalone");
