import "server-only";

import fs from "node:fs";
import path from "node:path";

import { getOptionalCloudflareEnv, isCloudflareWorkersRuntime } from "@/lib/cloudflare";

export interface ResolvedMedia {
  available: boolean;
  src: string;
  muxPlaybackId?: string;
}

const MUX_PLAYBACK_ID_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;

type MediaUrlEnvKey = "INTRO_FILM_URL" | "PRODUCT_DEMO_URL";
type MuxEnvKey = "MUX_INTRO_PLAYBACK_ID" | "MUX_DEMO_PLAYBACK_ID" | "MUX_PRODUCT_PLAYBACK_ID";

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

function isValidMuxPlaybackId(value: string | undefined): value is string {
  return Boolean(value && MUX_PLAYBACK_ID_PATTERN.test(value));
}

/**
 * Resolves whether a media slot is available across Mux Playback IDs,
 * external HTTPS/CDN URLs, Cloudflare Workers Static Assets, or local `public/`.
 */
export async function resolveMediaSource(
  publicPath: string,
  envKey?: MediaUrlEnvKey,
  muxEnvKeys?: MuxEnvKey | MuxEnvKey[],
): Promise<ResolvedMedia> {
  if (!/^\/[A-Za-z0-9._/-]+$/.test(publicPath) || publicPath.includes("..")) {
    return { available: false, src: publicPath };
  }

  const cfEnv = await getOptionalCloudflareEnv();

  const keysToCheck = Array.isArray(muxEnvKeys)
    ? muxEnvKeys
    : muxEnvKeys
      ? [muxEnvKeys]
      : [];

  for (const key of keysToCheck) {
    const muxPlaybackId = (cfEnv?.[key] ?? process.env[key])?.trim() || undefined;
    if (isValidMuxPlaybackId(muxPlaybackId)) {
      return { available: true, src: publicPath, muxPlaybackId };
    }
  }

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
