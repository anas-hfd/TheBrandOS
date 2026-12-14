#!/usr/bin/env node
/**
 * Local production launcher for the standalone build.
 *
 *   npm run build
 *   npm run start               # http://localhost:3000
 *   npm run start -- --port 3100
 *
 * The Next.js standalone server changes its working directory to
 * `.next/standalone`. This launcher keeps the project's `releases/` and
 * `data/` folders as the defaults so artifacts added with `npm run release:add`
 * are picked up without copying anything.
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const serverEntry = path.join(root, ".next", "standalone", "server.js");

if (!existsSync(serverEntry)) {
  console.error(
    "[start] No standalone build found. Run `npm run build` first (it also prepares .next/standalone).",
  );
  process.exit(1);
}

const args = process.argv.slice(2);
let port = process.env.PORT || "3000";
for (let i = 0; i < args.length; i += 1) {
  if ((args[i] === "--port" || args[i] === "-p") && args[i + 1]) {
    port = args[i + 1];
    i += 1;
  } else if (args[i].startsWith("--port=")) {
    port = args[i].slice("--port=".length);
  }
}

const env = {
  ...process.env,
  NODE_ENV: "production",
  PORT: String(port),
  HOSTNAME: process.env.HOSTNAME || "0.0.0.0",
  BRANDOS_RELEASES_DIR:
    process.env.BRANDOS_RELEASES_DIR || path.join(root, "releases"),
  BRANDOS_DATA_DIR: process.env.BRANDOS_DATA_DIR || path.join(root, "data"),
};

const child = spawn(process.execPath, [serverEntry], {
  cwd: root,
  env,
  stdio: "inherit",
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    if (!child.killed) child.kill(signal);
  });
}

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
