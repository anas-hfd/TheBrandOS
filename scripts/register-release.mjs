#!/usr/bin/env node
/**
 * Registers a real release artifact in releases/manifest.json.
 *
 *   npm run release:add -- windows-installer "C:\\builds\\BrandOS_0.1.0-pre-alpha_x64-setup.exe" --url "https://github.com/anas-hfd/TheBrandOS/releases/tag/v0.1.0-pre-alpha" --no-copy
 *   npm run release:add -- windows-portable "C:\\builds\\BrandOS_0.1.0-pre-alpha_x64-portable.exe" --url "https://github.com/anas-hfd/TheBrandOS/releases/tag/v0.1.0-pre-alpha" --no-copy
 *
 * What it does:
 *   1. Looks up the artifact id in the manifest (unknown ids are rejected).
 *   2. Copies the file into the releases directory under the manifest's filename.
 *   3. Computes the real byte size and SHA-256 from the copied file.
 *   4. Writes sizeBytes + sha256 into the manifest, stamping releasedAt if empty.
 *
 * Optional flags:
 *   --version <value>     Update manifest.version and rewrite version strings in artifact filenames.
 *   --signed true|false   Update manifest.signed (code-signing status).
 *   --date <ISO date>     Override the releasedAt timestamp (defaults to now).
 *   --url <https://...>   Attach an external download URL (e.g., Google Drive, GitHub Releases, R2).
 *   --no-copy             Hash the local file in place without copying it into releases/.
 *   --move                Remove the source file after it has been copied and hashed.
 *
 * Environment:
 *   BRANDOS_RELEASES_DIR  Optional override of the releases directory (default: ./releases).
 */
import { createHash } from "node:crypto";
import {
  copyFileSync,
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import process from "node:process";

const SAFE_FILENAME = /^[A-Za-z0-9][A-Za-z0-9._ -]*$/;
const VERSION_PATTERN = /^[0-9A-Za-z][0-9A-Za-z.+-]*$/;

function fail(message, code = 1) {
  console.error(`\n[release:add] Error: ${message}\n`);
  process.exit(code);
}

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--") continue;
    if (arg === "--move") {
      flags.move = true;
      continue;
    }
    if (arg === "--no-copy") {
      flags.noCopy = true;
      continue;
    }
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const value = argv[i + 1];
      if (value === undefined || value.startsWith("--")) {
        fail(`Flag ${arg} needs a value.`);
      }
      flags[key] = value;
      i += 1;
      continue;
    }
    positional.push(arg);
  }
  return { positional, flags };
}

function isSafeLeafName(value) {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= 180 &&
    path.basename(value) === value &&
    !value.includes("..") &&
    SAFE_FILENAME.test(value)
  );
}

function hashFile(filePath) {
  return new Promise((resolve, reject) => {
    const hash = createHash("sha256");
    let bytes = 0;
    const stream = createReadStream(filePath);
    stream.on("data", (chunk) => {
      bytes += chunk.length;
      hash.update(chunk);
    });
    stream.on("error", reject);
    stream.on("end", () => resolve({ sha256: hash.digest("hex"), bytes }));
  });
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return "unknown";
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(value >= 100 ? 0 : value >= 10 ? 1 : 2)} ${units[unit]}`;
}

const { positional, flags } = parseArgs(process.argv.slice(2));

if (positional.length !== 2) {
  fail(
    [
      "Usage: node scripts/register-release.mjs <artifact-id> <path-to-file> [options]",
      "",
      "Artifact ids come from releases/manifest.json (for example: windows-installer,",
      "windows-portable, sample-project).",
      "",
      "Options: --version <value>  --signed true|false  --date <ISO date>  --url <https://...>  --no-copy  --move",
    ].join("\n"),
  );
}

const [artifactId, sourceArg] = positional;

const allowedFlags = new Set(["version", "signed", "date", "move", "url", "noCopy"]);
for (const key of Object.keys(flags)) {
  if (!allowedFlags.has(key)) fail(`Unknown flag --${key}.`);
}

function normalizeExternalUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    fail(`Invalid --url "${rawUrl}".`);
  }
  if (parsed.protocol !== "https:") {
    fail(`--url must start with https:// (got "${rawUrl}").`);
  }
  const host = parsed.hostname.toLowerCase();
  if (host === "drive.google.com" || host === "drive.usercontent.google.com") {
    const match = parsed.pathname.match(/\/file\/d\/([A-Za-z0-9_-]+)/);
    const id = match?.[1] ?? parsed.searchParams.get("id");
    if (id && /^[A-Za-z0-9_-]{10,120}$/.test(id)) {
      return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t`;
    }
  }
  return parsed.toString();
}

const releasesDir = (() => {
  const configured = process.env.BRANDOS_RELEASES_DIR;
  if (!configured) return path.join(process.cwd(), "releases");
  return path.isAbsolute(configured) ? configured : path.resolve(process.cwd(), configured);
})();

const manifestPath = path.join(releasesDir, "manifest.json");
if (!existsSync(manifestPath)) fail(`Manifest not found at ${manifestPath}`);

let manifest;
try {
  manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
} catch (error) {
  fail(`Could not parse manifest.json: ${error instanceof Error ? error.message : String(error)}`);
}

if (!manifest || !Array.isArray(manifest.artifacts)) {
  fail("manifest.json does not contain an artifacts array.");
}

const artifact = manifest.artifacts.find((item) => item && item.id === artifactId);
if (!artifact) {
  const known = manifest.artifacts.map((item) => item?.id).filter(Boolean).join(", ");
  fail(`Unknown artifact id "${artifactId}". Known ids: ${known || "(none)"}`);
}

const sourcePath = path.resolve(process.cwd(), sourceArg);
if (!existsSync(sourcePath)) fail(`Source file not found: ${sourcePath}`);
let sourceStat;
try {
  sourceStat = statSync(sourcePath);
} catch (error) {
  fail(`Cannot read source file: ${error instanceof Error ? error.message : String(error)}`);
}
if (!sourceStat.isFile()) fail(`Source path is not a file: ${sourcePath}`);
if (sourceStat.size <= 0) fail("Source file is empty (0 bytes). Refusing to register it.");

if (flags.signed !== undefined) {
  if (flags.signed !== "true" && flags.signed !== "false") {
    fail('--signed must be "true" or "false".');
  }
  manifest.signed = flags.signed === "true";
}

if (flags.date !== undefined) {
  const parsedDate = new Date(flags.date);
  if (Number.isNaN(parsedDate.getTime())) fail(`--date is not a valid date: ${flags.date}`);
  manifest.releasedAt = parsedDate.toISOString();
}

if (flags.version !== undefined) {
  const nextVersion = flags.version;
  if (!VERSION_PATTERN.test(nextVersion) || nextVersion.length > 32) {
    fail(`Invalid version "${nextVersion}". Use letters, digits, dots, plus or dashes (max 32).`);
  }
  const previousVersion = String(manifest.version ?? "");
  if (previousVersion && previousVersion !== nextVersion) {
    for (const item of manifest.artifacts) {
      if (typeof item.filename === "string" && previousVersion) {
        item.filename = item.filename.split(previousVersion).join(nextVersion);
      }
      if (typeof item.file === "string" && previousVersion) {
        item.file = item.file.split(previousVersion).join(nextVersion);
      }
    }
  }
  manifest.version = nextVersion;
}

for (const key of ["file", "filename"]) {
  if (!isSafeLeafName(artifact[key])) {
    fail(`Artifact "${artifactId}" has an unsafe ${key} value: ${String(artifact[key])}`);
  }
}

mkdirSync(releasesDir, { recursive: true });
const destinationPath = path.resolve(releasesDir, artifact.file);
if (path.dirname(destinationPath) !== path.resolve(releasesDir)) {
  fail("Refusing to write outside the releases directory.");
}

if (flags.url !== undefined) {
  artifact.url = normalizeExternalUrl(flags.url);
}

const samePath =
  existsSync(destinationPath) && path.resolve(destinationPath) === path.resolve(sourcePath);

const targetToHash = flags.noCopy ? sourcePath : destinationPath;

if (!flags.noCopy && !samePath) {
  copyFileSync(sourcePath, destinationPath);
}

const destStat = statSync(targetToHash);
if (!destStat.isFile() || destStat.size <= 0) fail("Target artifact is missing or empty.");

const { sha256, bytes } = await hashFile(targetToHash);
if (bytes !== destStat.size) {
  fail(
    `Size mismatch while hashing (${bytes} bytes hashed vs ${destStat.size} bytes on disk). Try again.`,
  );
}

artifact.sizeBytes = bytes;
artifact.sha256 = sha256;

if (!manifest.releasedAt) {
  manifest.releasedAt = new Date().toISOString();
}

const tempPath = `${manifestPath}.${process.pid}.tmp`;
writeFileSync(tempPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
renameSync(tempPath, manifestPath);

if (flags.move && !flags.noCopy && !samePath) {
  try {
    unlinkSync(sourcePath);
  } catch {
    console.warn(`[release:add] Note: could not remove source file ${sourcePath}`);
  }
}

const sizeWarningMb = 250;
console.log("");
console.log("Release artifact registered");
console.log("───────────────────────────");
console.log(`  Artifact     ${artifact.label} (${artifact.id})`);
console.log(`  ${flags.noCopy ? "Hashed from " : "Copied to   "} ${targetToHash}`);
console.log(`  Manifest as  ${artifact.filename}`);
console.log(`  Size         ${bytes.toLocaleString("en-US")} bytes (${formatBytes(bytes)})`);
console.log(`  SHA-256      ${sha256}`);
console.log(`  Version      ${manifest.version} · ${manifest.channel}`);
console.log(`  Signed       ${manifest.signed ? "yes" : "no"}`);
console.log(`  Released at  ${manifest.releasedAt}`);
console.log("");
console.log("The download page and /api/download/" + artifact.id + " pick this up immediately.");
if (bytes > sizeWarningMb * 1024 * 1024) {
  console.warn(
    `[release:add] Heads-up: this file is ${formatBytes(bytes)}. Large artifacts make the download page slower to hash on first load.`,
  );
}
if (manifest.releasedAt && new Date(manifest.releasedAt).getTime() > Date.now() + 24 * 60 * 60 * 1000) {
  console.warn("[release:add] Heads-up: releasedAt is in the future.");
}
