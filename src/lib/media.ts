import "server-only";

import fs from "node:fs";
import path from "node:path";

import { getOptionalCloudflareEnv, isCloudflareWorkersRuntime } from "@/lib/cloudflare";

export interface ResolvedMedia {
  available: boolean;
  src: string;
}

function isSafeOverrideUrl(value: string | undefined): value is string {
  if (!value) return false;
  if (value.startsWith("/")) return !value.includes("..");
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Resolves whether a media slot is available across both Cloudflare Workers
 * (external CDN/R2 URL or Workers Static Assets) and local Node.js `public/`.
 */
export async function resolveMediaSource(
  publicPath: string,
  envKey?: "INTRO_FILM_URL" | "PRODUCT_DEMO_URL",
): Promise<ResolvedMedia> {
  if (!/^\/[A-Za-z0-9._/-]+$/.test(publicPath) || publicPath.includes("..")) {
    return { available: false, src: publicPath };
  }

  const cfEnv = await getOptionalCloudflareEnv();
  const overrideUrl =
    (envKey ? cfEnv?.[envKey] ?? process.env[envKey] : undefined)?.trim() || undefined;

  if (isSafeOverrideUrl(overrideUrl)) {
    return { available: true, src: overrideUrl };
  }

  if (cfEnv?.ASSETS) {
    try {
      const response = await cfEnv.ASSETS.fetch(
        new Request(`https://assets.local${publicPath}`, { method: "HEAD" }),
      );
      if (response.ok) {
        return { available: true, src: publicPath };
      }
    } catch {
      // Fall through to local check when running outside workerd.
    }
  }

  if (!isCloudflareWorkersRuntime()) {
    const publicDir = path.resolve(process.cwd(), "public");
    const resolved = path.resolve(publicDir, publicPath.replace(/^\/+/, ""));
    if (resolved === publicDir || resolved.startsWith(publicDir + path.sep)) {
      try {
        const info = fs.statSync(resolved);
        if (info.isFile() && info.size > 0) {
          return { available: true, src: publicPath };
        }
      } catch {
        // File does not exist locally.
      }
    }
  }

  return { available: false, src: publicPath };
}
