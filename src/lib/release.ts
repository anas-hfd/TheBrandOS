import "server-only";

import { createHash } from "node:crypto";
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";

import { z } from "zod";

import { getOptionalCloudflareEnv, isCloudflareWorkersRuntime } from "@/lib/cloudflare";
import bundledManifest from "../../releases/manifest.json";

const SAFE_FILENAME = /^[A-Za-z0-9][A-Za-z0-9._ -]*$/;

function isSafeLeafName(value: string): boolean {
  return (
    value.length > 0 &&
    value.length <= 180 &&
    path.basename(value) === value &&
    !value.includes("..") &&
    SAFE_FILENAME.test(value)
  );
}

function isSafeHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Normalizes Google Drive share links into direct binary download URLs
 * (`drive.usercontent.google.com/download?id=...&export=download&confirm=t`),
 * while leaving other valid https:// URLs (GitHub Releases, R2, CDN) intact.
 */
function normalizeDownloadUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!isSafeHttpsUrl(trimmed)) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (host === "drive.google.com" || host === "drive.usercontent.google.com") {
      const pathMatch = parsed.pathname.match(/\/file\/d\/([A-Za-z0-9_-]+)/);
      const id = pathMatch?.[1] ?? parsed.searchParams.get("id");
      if (id && /^[A-Za-z0-9_-]{10,120}$/.test(id)) {
        return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t`;
      }
    }
  } catch {
    return null;
  }

  return trimmed;
}

const artifactSchema = z.object({
  id: z
    .string()
    .min(1)
    .max(48)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  label: z.string().min(1).max(80),
  description: z.string().min(1).max(280),
  filename: z.string().refine(isSafeLeafName, "Unsafe artifact filename"),
  file: z.string().refine(isSafeLeafName, "Unsafe artifact file path"),
  format: z.string().min(1).max(24),
  platform: z.string().min(1).max(64),
  kind: z.enum(["installer", "portable", "sample", "checksum"]),
  recommended: z.boolean().default(false),
  sizeBytes: z.number().int().nonnegative().nullable().default(null),
  sha256: z
    .string()
    .regex(/^[a-f0-9]{64}$/)
    .nullable()
    .default(null),
  url: z.string().refine(isSafeHttpsUrl, "Artifact URL must be https://").optional(),
});

const manifestSchema = z.object({
  schemaVersion: z.string().min(1).max(16),
  product: z.string().min(1).max(80),
  channel: z.string().min(1).max(48),
  version: z
    .string()
    .min(1)
    .max(32)
    .regex(/^[0-9A-Za-z][0-9A-Za-z.+-]*$/),
  releasedAt: z.string().datetime({ offset: true }).nullable(),
  signed: z.boolean(),
  notes: z.array(z.string().min(1).max(400)).max(20),
  requirements: z.array(z.string().min(1).max(200)).max(20),
  knownLimitations: z.array(z.string().min(1).max(400)).max(20),
  artifacts: z.array(artifactSchema).max(12),
});

export type ReleaseManifest = z.infer<typeof manifestSchema>;
export type ReleaseManifestArtifact = z.infer<typeof artifactSchema>;

export interface PublicArtifact {
  id: string;
  label: string;
  description: string;
  filename: string;
  format: string;
  platform: string;
  kind: ReleaseManifestArtifact["kind"];
  recommended: boolean;
  available: boolean;
  sizeBytes: number | null;
  sha256: string | null;
  downloadUrl: string | null;
}

export interface PublicRelease {
  manifestValid: boolean;
  product: string;
  channel: string;
  version: string;
  releasedAt: string | null;
  signed: boolean;
  notes: string[];
  requirements: string[];
  knownLimitations: string[];
  artifacts: PublicArtifact[];
  available: boolean;
  recommendedArtifactId: string | null;
  sampleReady: boolean;
}

export interface ReleaseMeta {
  manifestValid: boolean;
  product: string;
  channel: string;
  version: string;
  available: boolean;
  recommendedArtifactId: string | null;
  sampleReady: boolean;
}

export type ResolvedDownload =
  | {
      source: "fs";
      artifact: PublicArtifact;
      filePath: string;
      filename: string;
      sizeBytes: number;
    }
  | {
      source: "r2";
      artifact: PublicArtifact;
      objectKey: string;
      filename: string;
      sizeBytes: number;
    }
  | {
      source: "redirect";
      artifact: PublicArtifact;
      externalUrl: string;
      filename: string;
    };

type GlobalWithHashCache = typeof globalThis & {
  __brandosHashCache?: Map<string, { mtimeMs: number; size: number; sha256: string }>;
};

function hashCache(): Map<string, { mtimeMs: number; size: number; sha256: string }> {
  const store = globalThis as GlobalWithHashCache;
  if (!store.__brandosHashCache) store.__brandosHashCache = new Map();
  return store.__brandosHashCache;
}

export function getReleasesDir(): string {
  const configured = process.env.BRANDOS_RELEASES_DIR;
  if (!configured) return path.join(process.cwd(), "releases");
  return path.isAbsolute(configured)
    ? configured
    : path.resolve(/* turbopackIgnore: true */ process.cwd(), configured);
}

function manifestPath(): string {
  return path.join(getReleasesDir(), "manifest.json");
}

/** Resolves an artifact filename to a direct child of releases/, or null. */
function safeArtifactPath(leafName: string): string | null {
  if (!isSafeLeafName(leafName)) return null;
  const dir = path.resolve(/* turbopackIgnore: true */ getReleasesDir());
  const resolved = path.resolve(dir, leafName);
  if (path.dirname(resolved) !== dir) return null;
  return resolved;
}

export function readManifest(): ReleaseManifest {
  if (!isCloudflareWorkersRuntime()) {
    const target = manifestPath();
    if (existsSync(/* turbopackIgnore: true */ target)) {
      const raw = readFileSync(target, "utf8");
      return manifestSchema.parse(JSON.parse(raw) as unknown);
    }
  }
  return manifestSchema.parse(bundledManifest as unknown);
}

async function computeSha256(filePath: string, mtimeMs: number, size: number): Promise<string> {
  const cache = hashCache();
  const cached = cache.get(filePath);
  if (cached && cached.mtimeMs === mtimeMs && cached.size === size) {
    return cached.sha256;
  }

  const digest = await new Promise<string>((resolve, reject) => {
    const hash = createHash("sha256");
    const stream = createReadStream(filePath);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.on("error", reject);
    stream.on("end", () => resolve(hash.digest("hex")));
  });

  cache.set(filePath, { mtimeMs, size, sha256: digest });
  return digest;
}

const unavailableRelease: Omit<PublicRelease, "manifestValid"> = {
  product: "BrandOS Desktop",
  channel: "Pre-Alpha Prototype",
  version: "0.1.0-pre-alpha",
  releasedAt: null,
  signed: false,
  notes: [],
  requirements: [],
  knownLimitations: [],
  artifacts: [],
  available: false,
  recommendedArtifactId: null,
  sampleReady: false,
};

function fallbackRelease(): PublicRelease {
  return { manifestValid: false, ...unavailableRelease };
}

function fileExists(filePath: string | null): boolean {
  if (!filePath || isCloudflareWorkersRuntime()) return false;
  try {
    return statSync(filePath).isFile();
  } catch {
    return false;
  }
}

const ARTIFACT_ENV_KEYS: Record<string, "WINDOWS_INSTALLER_URL" | "WINDOWS_PORTABLE_URL" | "SAMPLE_PROJECT_URL"> = {
  "windows-installer": "WINDOWS_INSTALLER_URL",
  "windows-portable": "WINDOWS_PORTABLE_URL",
  "sample-project": "SAMPLE_PROJECT_URL",
};

function resolveExternalArtifactUrl(
  artifact: ReleaseManifestArtifact,
  baseUrl: string | undefined,
  cfEnv: Awaited<ReturnType<typeof getOptionalCloudflareEnv>>,
): string | null {
  const envKey = ARTIFACT_ENV_KEYS[artifact.id];
  const envOverride = envKey ? cfEnv?.[envKey] ?? process.env[envKey] : undefined;
  if (envOverride) {
    const normalizedEnv = normalizeDownloadUrl(envOverride);
    if (normalizedEnv) return normalizedEnv;
  }

  if (artifact.url) {
    const normalizedManifestUrl = normalizeDownloadUrl(artifact.url);
    if (normalizedManifestUrl) return normalizedManifestUrl;
  }

  if (!baseUrl) return null;
  const trimmed = baseUrl.trim().replace(/\/+$/, "");
  if (!isSafeHttpsUrl(trimmed)) return null;
  // Require manifest release metadata when deriving URLs from a base URL so
  // unpublished placeholder manifests stay in the honest pending state.
  if (artifact.sizeBytes === null && !artifact.sha256) return null;
  return `${trimmed}/${encodeURIComponent(artifact.file)}`;
}

/** Cheap metadata read used by the layout, home page and header badge. */
export async function getReleaseMeta(): Promise<ReleaseMeta> {
  try {
    const manifest = readManifest();
    const cfEnv = await getOptionalCloudflareEnv();
    const baseUrl = cfEnv?.BRANDOS_RELEASES_BASE_URL ?? process.env.BRANDOS_RELEASES_BASE_URL;

    const checks = await Promise.all(
      manifest.artifacts.map(async (artifact) => {
        const localPath = safeArtifactPath(artifact.file);
        if (fileExists(localPath)) return { artifact, ready: true };
        if (cfEnv?.RELEASES_BUCKET) {
          const head = await cfEnv.RELEASES_BUCKET.head(artifact.file).catch(() => null);
          if (head && head.size > 0) return { artifact, ready: true };
        }
        if (resolveExternalArtifactUrl(artifact, baseUrl, cfEnv)) {
          return { artifact, ready: true };
        }
        return { artifact, ready: false };
      }),
    );

    const downloadable = checks.filter(
      ({ artifact, ready }) =>
        ready && (artifact.kind === "installer" || artifact.kind === "portable"),
    );
    const recommended =
      downloadable.find(({ artifact }) => artifact.recommended) ?? downloadable[0];

    return {
      manifestValid: true,
      product: manifest.product,
      channel: manifest.channel,
      version: manifest.version,
      available: downloadable.length > 0,
      recommendedArtifactId: recommended?.artifact.id ?? null,
      sampleReady: checks.some(({ artifact, ready }) => ready && artifact.kind === "sample"),
    };
  } catch {
    return {
      manifestValid: false,
      product: unavailableRelease.product,
      channel: unavailableRelease.channel,
      version: unavailableRelease.version,
      available: false,
      recommendedArtifactId: null,
      sampleReady: false,
    };
  }
}

function emptyArtifact(artifact: ReleaseManifestArtifact): PublicArtifact {
  return {
    id: artifact.id,
    label: artifact.label,
    description: artifact.description,
    filename: artifact.filename,
    format: artifact.format,
    platform: artifact.platform,
    kind: artifact.kind,
    recommended: artifact.recommended,
    available: false,
    sizeBytes: null,
    sha256: null,
    downloadUrl: null,
  };
}

/** Full release record with live presence checks and computed SHA-256 hashes. */
export async function getPublicRelease(): Promise<PublicRelease> {
  let manifest: ReleaseManifest;
  try {
    manifest = readManifest();
  } catch {
    return fallbackRelease();
  }

  const cfEnv = await getOptionalCloudflareEnv();
  const baseUrl = cfEnv?.BRANDOS_RELEASES_BASE_URL ?? process.env.BRANDOS_RELEASES_BASE_URL;

  const artifacts: PublicArtifact[] = await Promise.all(
    manifest.artifacts.map(async (artifact) => {
      const filePath = safeArtifactPath(artifact.file);
      if (filePath && !isCloudflareWorkersRuntime()) {
        try {
          const info = await stat(/* turbopackIgnore: true */ filePath);
          if (info.isFile() && info.size > 0) {
            const sha256 = await computeSha256(filePath, info.mtimeMs, info.size);
            return {
              ...emptyArtifact(artifact),
              available: true,
              sizeBytes: info.size,
              sha256,
              downloadUrl: `/api/download/${artifact.id}`,
            };
          }
        } catch {
          // Fall through to R2 / external release URL check.
        }
      }

      if (cfEnv?.RELEASES_BUCKET) {
        try {
          const head = await cfEnv.RELEASES_BUCKET.head(artifact.file);
          if (head && head.size > 0) {
            const shaHex = head.checksums?.sha256
              ? Array.from(new Uint8Array(head.checksums.sha256))
                  .map((b) => b.toString(16).padStart(2, "0"))
                  .join("")
              : artifact.sha256;
            return {
              ...emptyArtifact(artifact),
              available: true,
              sizeBytes: head.size,
              sha256: shaHex ?? null,
              downloadUrl: `/api/download/${artifact.id}`,
            };
          }
        } catch {
          // R2 unavailable; fall through.
        }
      }

      const externalUrl = resolveExternalArtifactUrl(artifact, baseUrl, cfEnv);
      if (externalUrl) {
        return {
          ...emptyArtifact(artifact),
          available: true,
          sizeBytes: artifact.sizeBytes,
          sha256: artifact.sha256,
          downloadUrl: `/api/download/${artifact.id}`,
        };
      }

      return emptyArtifact(artifact);
    }),
  );

  const downloadable = artifacts.filter(
    (artifact) =>
      artifact.available && (artifact.kind === "installer" || artifact.kind === "portable"),
  );
  const recommended =
    downloadable.find((artifact) => artifact.recommended) ?? downloadable[0] ?? null;

  return {
    manifestValid: true,
    product: manifest.product,
    channel: manifest.channel,
    version: manifest.version,
    releasedAt: manifest.releasedAt,
    signed: manifest.signed,
    notes: manifest.notes,
    requirements: manifest.requirements,
    knownLimitations: manifest.knownLimitations,
    artifacts,
    available: downloadable.length > 0,
    recommendedArtifactId: recommended?.id ?? null,
    sampleReady: artifacts.some((artifact) => artifact.available && artifact.kind === "sample"),
  };
}

/** Public release JSON safe to return from an API route. */
export async function getReleasePayload(): Promise<PublicRelease & { generatedAt: string }> {
  const release = await getPublicRelease();
  return { ...release, generatedAt: new Date().toISOString() };
}

/** Validates an allowlisted artifact id and returns its delivery source. */
export async function resolveDownload(artifactId: string): Promise<ResolvedDownload | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(artifactId) || artifactId.length > 48) return null;

  let manifest: ReleaseManifest;
  try {
    manifest = readManifest();
  } catch {
    return null;
  }

  const artifact = manifest.artifacts.find((item) => item.id === artifactId);
  if (!artifact) return null;

  const cfEnv = await getOptionalCloudflareEnv();
  const baseUrl = cfEnv?.BRANDOS_RELEASES_BASE_URL ?? process.env.BRANDOS_RELEASES_BASE_URL;

  const filePath = safeArtifactPath(artifact.file);
  if (filePath && !isCloudflareWorkersRuntime() && existsSync(/* turbopackIgnore: true */ filePath)) {
    try {
      const info = await stat(/* turbopackIgnore: true */ filePath);
      if (info.isFile() && info.size > 0) {
        return {
          source: "fs",
          artifact: {
            ...emptyArtifact(artifact),
            available: true,
            sizeBytes: info.size,
            downloadUrl: `/api/download/${artifact.id}`,
          },
          filePath,
          filename: artifact.filename,
          sizeBytes: info.size,
        };
      }
    } catch {
      // Fall through to R2 / external release URL.
    }
  }

  if (cfEnv?.RELEASES_BUCKET) {
    try {
      const head = await cfEnv.RELEASES_BUCKET.head(artifact.file);
      if (head && head.size > 0) {
        return {
          source: "r2",
          artifact: {
            ...emptyArtifact(artifact),
            available: true,
            sizeBytes: head.size,
            downloadUrl: `/api/download/${artifact.id}`,
          },
          objectKey: artifact.file,
          filename: artifact.filename,
          sizeBytes: head.size,
        };
      }
    } catch {
      // Fall through.
    }
  }

  const externalUrl = resolveExternalArtifactUrl(artifact, baseUrl, cfEnv);
  if (externalUrl) {
    return {
      source: "redirect",
      artifact: {
        ...emptyArtifact(artifact),
        available: true,
        sizeBytes: artifact.sizeBytes,
        sha256: artifact.sha256,
        downloadUrl: `/api/download/${artifact.id}`,
      },
      externalUrl,
      filename: artifact.filename,
    };
  }

  return null;
}

export { createReadStream };
