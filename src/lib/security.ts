import "server-only";

import { createHash, createHmac, randomBytes } from "node:crypto";

type GlobalWithSecret = typeof globalThis & {
  __brandosEphemeralSecret?: string;
};

function getAppSecret(): string {
  const configured = process.env.APP_SECRET;
  if (configured && configured.length >= 16) return configured;

  const globalStore = globalThis as GlobalWithSecret;
  if (!globalStore.__brandosEphemeralSecret) {
    globalStore.__brandosEphemeralSecret = randomBytes(32).toString("hex");
  }
  return globalStore.__brandosEphemeralSecret;
}

/**
 * Compares the request Origin against the origin this app is served from.
 * Every state-changing API route calls this before reading a body.
 */
export function isSameOriginRequest(request: Request): boolean {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;

  const originHeader = request.headers.get("origin");
  if (!originHeader) return false;

  let origin: string;
  try {
    origin = new URL(originHeader).origin;
  } catch {
    return false;
  }

  const allowed = new Set<string>();
  allowed.add(new URL(request.url).origin);

  // Derive the public origin from the request's Host header. `request.url` can
  // reflect the bind address (e.g. 0.0.0.0) or an internal proxy address, which
  // never matches a browser Origin header. Forwarded headers are only trusted
  // when the deployment explicitly opts in with TRUST_PROXY=1.
  const trustedProxy = process.env.TRUST_PROXY === "1";
  const host = trustedProxy
    ? request.headers.get("x-forwarded-host") ?? request.headers.get("host")
    : request.headers.get("host");
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const proto = trustedProxy && forwardedProto ? forwardedProto : new URL(request.url).protocol.replace(":", "");
  if (host) {
    try {
      allowed.add(new URL(`${proto}://${host}`).origin);
    } catch {
      // Ignore a malformed Host header; other checks still apply.
    }
  }

  for (const candidate of [process.env.SITE_URL, process.env.NEXT_PUBLIC_SITE_URL]) {
    if (!candidate) continue;
    try {
      allowed.add(new URL(candidate).origin);
    } catch {
      // Ignore a malformed environment value; request origin still applies.
    }
  }

  return allowed.has(origin);
}

function extractNetworkIdentifier(request: Request): string {
  if (process.env.TRUST_PROXY === "1") {
    const cloudflare = request.headers.get("cf-connecting-ip")?.trim();
    if (cloudflare) return cloudflare;
    const realIp = request.headers.get("x-real-ip")?.trim();
    if (realIp) return realIp;
    const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (forwarded) return forwarded;
  }
  return "direct";
}

/**
 * Returns a keyed, non-reversible network fingerprint. Raw IP addresses are
 * never written to the database or logs.
 */
export function getClientFingerprint(request: Request): string {
  const identifier = extractNetworkIdentifier(request);
  return createHmac("sha256", getAppSecret()).update(identifier).digest("hex");
}

export function hashValue(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export function jsonNoStore(
  body: unknown,
  init: { status?: number; headers?: HeadersInit } = {},
): Response {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", "no-store, max-age=0");
  headers.set("x-content-type-options", "nosniff");
  return new Response(JSON.stringify(body), {
    status: init.status ?? 200,
    headers,
  });
}

export function apiError(
  status: number,
  code: string,
  message: string,
  extraHeaders?: HeadersInit,
): Response {
  return jsonNoStore({ ok: false, error: { code, message } }, { status, headers: extraHeaders });
}

export type ParsedBody =
  | { ok: true; value: unknown }
  | { ok: false; response: Response };

export async function readJsonBody(request: Request, maxBytes = 4096): Promise<ParsedBody> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return {
      ok: false,
      response: apiError(415, "unsupported_media_type", "Send a JSON request body."),
    };
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    return {
      ok: false,
      response: apiError(413, "payload_too_large", "Request body is too large."),
    };
  }

  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) {
    return {
      ok: false,
      response: apiError(413, "payload_too_large", "Request body is too large."),
    };
  }

  try {
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch {
    return {
      ok: false,
      response: apiError(400, "invalid_json", "Request body must be valid JSON."),
    };
  }
}
