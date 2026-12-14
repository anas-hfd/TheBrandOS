import "server-only";

import { createHash } from "node:crypto";
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";

import { z } from "zod";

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
});

const manifestSchema = z.object({
  schemaVersion: z.string().min(1).max(16),
  product: z.string().min(1).max(80),
  channel: z.string().min(1).max(24),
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

export interface ResolvedDownload {
  artifact: PublicArtifact;
  filePath: string;
  filename: string;
  sizeBytes: number;
}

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
  const raw = readFileSync(manifestPath(), "utf8");
  const parsed: unknown = JSON.parse(raw);
  return manifestSchema.parse(parsed);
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
  channel: "Alpha",
  version: "0.1.0-alpha",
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
  if (!filePath) return false;
  try {
    return statSync(filePath).isFile();
  } catch {
    return false;
  }
}

/** Cheap metadata read used by the layout, home page and header badge. */
export function getReleaseMeta(): ReleaseMeta {
  try {
    const manifest = readManifest();
    const withPath = manifest.artifacts.map((artifact) => ({
      artifact,
      filePath: safeArtifactPath(artifact.file),
    }));
    const downloadable = withPath.filter(
      ({ artifact, filePath }) =>
        (artifact.kind === "installer" || artifact.kind === "portable") && fileExists(filePath),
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
      sampleReady: withPath.some(
        ({ artifact, filePath }) => artifact.kind === "sample" && fileExists(filePath),
      ),
    };
  } catch {
    return {
      manifestValid: false,
      product: "BrandOS Desktop",
      channel: "Alpha",
      version: "0.1.0-alpha",
      available: false,
      recommendedArtifactId: null,
      sampleReady: false,
    };
  }
}

/** Full release record with live presence checks and computed SHA-256 hashes. */
export async function getPublicRelease(): Promise<PublicRelease> {
  let manifest: ReleaseManifest;
  try {
    manifest = readManifest();
  } catch {
    return fallbackRelease();
  }

  const artifacts: PublicArtifact[] = await Promise.all(
    manifest.artifacts.map(async (artifact) => {
      const filePath = safeArtifactPath(artifact.file);
      if (!filePath) {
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

      try {
        const info = await stat(/* turbopackIgnore: true */ filePath);
        if (!info.isFile()) throw new Error("not a file");
        const sha256 = await computeSha256(filePath, info.mtimeMs, info.size);
        return {
          id: artifact.id,
          label: artifact.label,
          description: artifact.description,
          filename: artifact.filename,
          format: artifact.format,
          platform: artifact.platform,
          kind: artifact.kind,
          recommended: artifact.recommended,
          available: true,
          sizeBytes: info.size,
          sha256,
          downloadUrl: `/api/download/${artifact.id}`,
        };
      } catch {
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

/** Validates an allowlisted artifact id and returns its file details. */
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

  const filePath = safeArtifactPath(artifact.file);
  if (!filePath || !existsSync(/* turbopackIgnore: true */ filePath)) return null;

  try {
    const info = await stat(/* turbopackIgnore: true */ filePath);
    if (!info.isFile() || info.size <= 0) return null;
    return {
      artifact: {
        id: artifact.id,
        label: artifact.label,
        description: artifact.description,
        filename: artifact.filename,
        format: artifact.format,
        platform: artifact.platform,
        kind: artifact.kind,
        recommended: artifact.recommended,
        available: true,
        sizeBytes: info.size,
        sha256: null,
        downloadUrl: `/api/download/${artifact.id}`,
      },
      filePath,
      filename: artifact.filename,
      sizeBytes: info.size,
    };
  } catch {
    return null;
  }
}
