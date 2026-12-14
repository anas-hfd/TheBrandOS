import "server-only";

import fs from "node:fs";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";

import { getOptionalCloudflareEnv, isCloudflareWorkersRuntime } from "@/lib/cloudflare";
import type { SubscribeRole } from "@/lib/validation";

type GlobalWithDb = typeof globalThis & {
  __brandosDb?: DatabaseSync;
  __brandosDbPath?: string;
  __brandosD1Ready?: WeakMap<D1Database, Promise<void>>;
  __brandosMemoryLimits?: Map<string, { count: number; resetAt: number }>;
};

export type DatabaseStatus = "ok" | "unconfigured" | "error";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL CHECK (role IN ('founder', 'designer', 'developer', 'investor', 'other')),
    source TEXT NOT NULL DEFAULT 'website',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS rate_limits (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL,
    reset_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS download_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    artifact_id TEXT NOT NULL,
    release_version TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_download_events_artifact
    ON download_events (artifact_id, created_at)`,
];

async function ensureD1Schema(db: D1Database): Promise<void> {
  const store = globalThis as GlobalWithDb;
  if (!store.__brandosD1Ready) {
    store.__brandosD1Ready = new WeakMap();
  }
  const existing = store.__brandosD1Ready.get(db);
  if (existing) {
    await existing;
    return;
  }

  const initPromise = db
    .batch(SCHEMA_STATEMENTS.map((sql) => db.prepare(sql)))
    .then(() => undefined)
    .catch((error) => {
      store.__brandosD1Ready?.delete(db);
      throw error;
    });

  store.__brandosD1Ready.set(db, initPromise);
  await initPromise;
}

function resolveNodeDbPath(): string {
  const configured = process.env.BRANDOS_DATA_DIR;
  const dataDir = configured
    ? path.resolve(/* turbopackIgnore: true */ process.cwd(), configured)
    : path.join(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });
  return path.join(dataDir, "brandos.sqlite");
}

async function getNodeDb(): Promise<DatabaseSync> {
  const store = globalThis as GlobalWithDb;
  const dbPath = resolveNodeDbPath();

  if (store.__brandosDb && store.__brandosDbPath === dbPath) {
    return store.__brandosDb;
  }

  // Dynamic computed specifier prevents Workers bundlers from resolving `node:sqlite`.
  const sqliteModule = ["node", "sqlite"].join(":");
  const { DatabaseSync: NodeDatabaseSync } = (await import(
    /* webpackIgnore: true */ /* turbopackIgnore: true */ sqliteModule
  )) as typeof import("node:sqlite");

  const db = new NodeDatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA synchronous = NORMAL;");
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec("PRAGMA busy_timeout = 5000;");
  for (const statement of SCHEMA_STATEMENTS) {
    db.exec(`${statement};`);
  }

  store.__brandosDb = db;
  store.__brandosDbPath = dbPath;
  return db;
}

function consumeMemoryRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const store = globalThis as GlobalWithDb;
  if (!store.__brandosMemoryLimits) {
    store.__brandosMemoryLimits = new Map();
  }
  const now = Date.now();
  const current = store.__brandosMemoryLimits.get(key);

  if (!current || current.resetAt <= now) {
    store.__brandosMemoryLimits.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - current.count),
    retryAfterSeconds: 0,
  };
}

export async function checkDatabase(): Promise<DatabaseStatus> {
  try {
    const cfEnv = await getOptionalCloudflareEnv();
    if (cfEnv?.DB) {
      await ensureD1Schema(cfEnv.DB);
      const row = await cfEnv.DB.prepare("SELECT 1 AS ok").first<{ ok?: number }>();
      return row?.ok === 1 ? "ok" : "error";
    }

    if (isCloudflareWorkersRuntime()) {
      return "unconfigured";
    }

    const db = await getNodeDb();
    const row = db.prepare("SELECT 1 AS ok").get() as { ok?: number } | undefined;
    return row?.ok === 1 ? "ok" : "error";
  } catch {
    return "error";
  }
}

/**
 * Fixed-window limiter persisted in D1 (Cloudflare) or SQLite (Node).
 * Keys are keyed HMAC hashes, never raw network identifiers.
 */
export async function consumeRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  const cfEnv = await getOptionalCloudflareEnv();
  const now = Date.now();

  if (cfEnv?.DB) {
    await ensureD1Schema(cfEnv.DB);
    const row = await cfEnv.DB.prepare("SELECT count, reset_at FROM rate_limits WHERE key = ?")
      .bind(key)
      .first<{ count: number; reset_at: number }>();

    if (!row || row.reset_at <= now) {
      await cfEnv.DB.batch([
        cfEnv.DB.prepare(
          `INSERT INTO rate_limits (key, count, reset_at) VALUES (?, 1, ?)
           ON CONFLICT(key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`,
        ).bind(key, now + windowMs),
        cfEnv.DB.prepare("DELETE FROM rate_limits WHERE reset_at < ?").bind(now - 86_400_000),
      ]);
      return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
    }

    if (row.count >= limit) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((row.reset_at - now) / 1000)),
      };
    }

    await cfEnv.DB.prepare("UPDATE rate_limits SET count = count + 1 WHERE key = ?")
      .bind(key)
      .run();
    return { allowed: true, remaining: Math.max(0, limit - row.count - 1), retryAfterSeconds: 0 };
  }

  if (isCloudflareWorkersRuntime()) {
    return consumeMemoryRateLimit(key, limit, windowMs);
  }

  const db = await getNodeDb();
  db.exec("BEGIN IMMEDIATE;");

  try {
    const row = db
      .prepare("SELECT count, reset_at FROM rate_limits WHERE key = ?")
      .get(key) as { count: number; reset_at: number } | undefined;

    if (!row || row.reset_at <= now) {
      db.prepare(
        `INSERT INTO rate_limits (key, count, reset_at) VALUES (?, 1, ?)
         ON CONFLICT(key) DO UPDATE SET count = 1, reset_at = excluded.reset_at`,
      ).run(key, now + windowMs);
      db.prepare("DELETE FROM rate_limits WHERE reset_at < ?").run(now - 86_400_000);
      db.exec("COMMIT;");
      return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
    }

    if (row.count >= limit) {
      db.exec("COMMIT;");
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((row.reset_at - now) / 1000)),
      };
    }

    db.prepare("UPDATE rate_limits SET count = count + 1 WHERE key = ?").run(key);
    db.exec("COMMIT;");
    return { allowed: true, remaining: Math.max(0, limit - row.count - 1), retryAfterSeconds: 0 };
  } catch (error) {
    try {
      db.exec("ROLLBACK;");
    } catch {
      // Transaction may already be closed.
    }
    throw error;
  }
}

/** Stores a build-update subscriber. Duplicate emails are a silent success. */
export async function addSubscriber(email: string, role: SubscribeRole): Promise<void> {
  const cfEnv = await getOptionalCloudflareEnv();
  const createdAt = new Date().toISOString();

  if (cfEnv?.DB) {
    await ensureD1Schema(cfEnv.DB);
    await cfEnv.DB.prepare(
      `INSERT INTO subscribers (email, role, source, created_at)
       VALUES (?, ?, 'website', ?)
       ON CONFLICT(email) DO UPDATE SET role = excluded.role`,
    )
      .bind(email, role, createdAt)
      .run();
    return;
  }

  if (isCloudflareWorkersRuntime()) {
    throw new Error("Cloudflare D1 binding (DB) is not configured.");
  }

  const db = await getNodeDb();
  db.prepare(
    `INSERT INTO subscribers (email, role, source, created_at)
     VALUES (?, ?, 'website', ?)
     ON CONFLICT(email) DO UPDATE SET role = excluded.role`,
  ).run(email, role, createdAt);
}

/** Anonymous download counter: no IP, no user agent, no cookies. */
export async function recordDownload(artifactId: string, releaseVersion: string): Promise<void> {
  const cfEnv = await getOptionalCloudflareEnv();
  const createdAt = new Date().toISOString();

  if (cfEnv?.DB) {
    await ensureD1Schema(cfEnv.DB);
    await cfEnv.DB.prepare(
      "INSERT INTO download_events (artifact_id, release_version, created_at) VALUES (?, ?, ?)",
    )
      .bind(artifactId, releaseVersion, createdAt)
      .run();
    return;
  }

  if (isCloudflareWorkersRuntime()) {
    return;
  }

  const db = await getNodeDb();
  db.prepare("INSERT INTO download_events (artifact_id, release_version, created_at) VALUES (?, ?, ?)").run(
    artifactId,
    releaseVersion,
    createdAt,
  );
}
