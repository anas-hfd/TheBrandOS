import "server-only";

import fs from "node:fs";
import path from "node:path";

/**
 * Checks whether a public/ file exists at request time, using a strict
 * allowlist pattern and a containment check. Used for video slot detection.
 */
export function publicAssetExists(publicPath: string): boolean {
  if (!/^\/[A-Za-z0-9._/-]+$/.test(publicPath) || publicPath.includes("..")) return false;

  const publicDir = path.resolve(process.cwd(), "public");
  const resolved = path.resolve(publicDir, publicPath.replace(/^\/+/, ""));
  if (resolved !== publicDir && !resolved.startsWith(publicDir + path.sep)) return false;

  try {
    const info = fs.statSync(resolved);
    return info.isFile() && info.size > 0;
  } catch {
    return false;
  }
}
