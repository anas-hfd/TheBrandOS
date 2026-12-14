import "server-only";

import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

import type { SubscribeRole } from "@/lib/validation";

type GlobalWithDb = typeof globalThis & {
  __brandosDb?: DatabaseSync;
  __brandosDbPath?: string;
};

function resolveDbPath(): string {
  const configured = process.env.BRANDOS_DATA_DIR;
  const dataDir = configured
    ? path.resolve(/* turbopackIgnore: true */ process.cwd(), configured)
    : path.join(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });
  return path.join(dataDir, "brandos.sqlite");
}

function openDatabase(): DatabaseSync {
  const dbPath = resolveDbPath();
  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA synchronous = NORMAL;");
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL CHECK (role IN ('founder', 'designer', 'developer', 'investor', 'other')),
      source TEXT NOT NULL DEFAULT 'website',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rate_limits (
      key TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      reset_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS download_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      artifact_id TEXT NOT NULL,
      release_version TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_download_events_artifact
      ON download_events (artifact_id, created_at);
  `);
  return db;
}

export function getDb(): DatabaseSync {
  const globalStore = globalThis as GlobalWithDb;
  const dbPath = path.join(
    process.env.BRANDOS_DATA_DIR
      ? path.resolve(/* turbopackIgnore: true */ process.cwd(), process.env.BRANDOS_DATA_DIR)
      : path.join(process.cwd(), "data"),
    "brandos.sqlite",
  );

  if (globalStore.__brandosDb && globalStore.__brandosDbPath === dbPath) {
    return globalStore.__brandosDb;
  }

  const db = openDatabase();
  globalStore.__brandosDb = db;
  globalStore.__brandosDbPath = dbPath;
  return db;
}

export function checkDatabase(): boolean {
  const row = getDb().prepare("SELECT 1 AS ok").get() as { ok?: number } | undefined;
  return row?.ok === 1;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * Fixed-window limiter persisted in SQLite. Keys are keyed hashes, never raw
 * network identifiers. The window resets automatically after `windowMs`.
 */
export function consumeRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const db = getDb();
  const now = Date.now();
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
export function addSubscriber(email: string, role: SubscribeRole): void {
  getDb()
    .prepare(
      `INSERT INTO subscribers (email, role, source, created_at)
       VALUES (?, ?, 'website', ?)
       ON CONFLICT(email) DO UPDATE SET role = excluded.role`,
    )
    .run(email, role, new Date().toISOString());
}

/** Anonymous download counter: no IP, no user agent, no cookies. */
export function recordDownload(artifactId: string, releaseVersion: string): void {
  getDb()
    .prepare("INSERT INTO download_events (artifact_id, release_version, created_at) VALUES (?, ?, ?)")
    .run(artifactId, releaseVersion, new Date().toISOString());
}
