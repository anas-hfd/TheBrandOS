import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface BrandOsCloudflareEnv extends CloudflareEnv {
  DB?: D1Database;
  RELEASES_BUCKET?: R2Bucket;
  APP_SECRET?: string;
  SITE_URL?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  TRUST_PROXY?: string;
  BRANDOS_RELEASES_BASE_URL?: string;
  WINDOWS_INSTALLER_URL?: string;
  WINDOWS_PORTABLE_URL?: string;
  SAMPLE_PROJECT_URL?: string;
  INTRO_FILM_URL?: string;
  PRODUCT_DEMO_URL?: string;
  MUX_INTRO_PLAYBACK_ID?: string;
  MUX_DEMO_PLAYBACK_ID?: string;
  MUX_PRODUCT_PLAYBACK_ID?: string;
}

/**
 * Safely returns the Cloudflare Worker env when executing inside workerd
 * (or `next dev` when `initOpenNextCloudflareForDev` is active), without
 * spawning Wrangler/Miniflare proxies during `next build` or `next start`.
 */
export async function getOptionalCloudflareEnv(): Promise<BrandOsCloudflareEnv | null> {
  try {
    const context = getCloudflareContext({ async: false });
    return (context?.env ?? null) as BrandOsCloudflareEnv | null;
  } catch {
    return null;
  }
}

export function isCloudflareWorkersRuntime(): boolean {
  return typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";
}
