import "server-only";
import { getDb } from "./db";
import { PLATFORM_SEEDS, type PlatformCollection } from "./platformSeeds";

// Generic record store for the Platform Admin screens. Every collection lives in
// `platform_store` (one row per record, ordered by `sort`) and is seeded from
// `PLATFORM_SEEDS` the first time it is read.

export interface StoredRecord {
  id: string;
  sort: number;
  data: unknown;
}

let tablesReady = false;

function ensureTables() {
  if (tablesReady) return;
  getDb().exec(`
    CREATE TABLE IF NOT EXISTS platform_store (
      collection  TEXT NOT NULL,
      id          TEXT NOT NULL,
      sort        REAL NOT NULL,
      data        TEXT NOT NULL,
      updated_ms  INTEGER NOT NULL,
      PRIMARY KEY (collection, id)
    );
    CREATE INDEX IF NOT EXISTS platform_store_order ON platform_store (collection, sort);
    CREATE TABLE IF NOT EXISTS platform_store_meta (
      collection  TEXT PRIMARY KEY,
      seeded_ms   INTEGER NOT NULL
    );
  `);
  tablesReady = true;
}

export function isPlatformCollection(name: string): name is PlatformCollection {
  return Object.prototype.hasOwnProperty.call(PLATFORM_SEEDS, name);
}

function recordId(item: unknown, index: number): string {
  const id = (item as { id?: unknown } | null)?.id;
  return id === undefined || id === null ? `idx-${index}` : String(id);
}

function seed(collection: PlatformCollection) {
  const db = getDb();
  const items = PLATFORM_SEEDS[collection]();
  const now = Date.now();
  const insert = db.prepare(
    `INSERT OR REPLACE INTO platform_store (collection, id, sort, data, updated_ms) VALUES (?, ?, ?, ?, ?)`,
  );
  db.exec("BEGIN");
  try {
    db.prepare(`DELETE FROM platform_store WHERE collection = ?`).run(collection);
    items.forEach((item, i) => insert.run(collection, recordId(item, i), i * 1000, JSON.stringify(item), now));
    db.prepare(`INSERT OR REPLACE INTO platform_store_meta (collection, seeded_ms) VALUES (?, ?)`).run(collection, now);
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

function ensureSeeded(collection: PlatformCollection) {
  ensureTables();
  const row = getDb().prepare(`SELECT seeded_ms FROM platform_store_meta WHERE collection = ?`).get(collection);
  if (!row) seed(collection);
}

export function listRecords(collection: PlatformCollection): StoredRecord[] {
  ensureSeeded(collection);
  const rows = getDb()
    .prepare(`SELECT id, sort, data FROM platform_store WHERE collection = ? ORDER BY sort ASC, id ASC`)
    .all(collection) as { id: string; sort: number; data: string }[];
  const out: StoredRecord[] = [];
  for (const r of rows) {
    try {
      out.push({ id: r.id, sort: r.sort, data: JSON.parse(r.data) });
    } catch {
      // skip corrupt rows
    }
  }
  return out;
}

export function applyChanges(
  collection: PlatformCollection,
  upserts: StoredRecord[],
  deletes: string[],
): { upserted: number; deleted: number } {
  ensureSeeded(collection);
  const db = getDb();
  const now = Date.now();
  const put = db.prepare(
    `INSERT INTO platform_store (collection, id, sort, data, updated_ms) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (collection, id) DO UPDATE SET sort = excluded.sort, data = excluded.data, updated_ms = excluded.updated_ms`,
  );
  const del = db.prepare(`DELETE FROM platform_store WHERE collection = ? AND id = ?`);
  db.exec("BEGIN");
  try {
    for (const u of upserts) put.run(collection, String(u.id), Number(u.sort) || 0, JSON.stringify(u.data), now);
    for (const id of deletes) del.run(collection, String(id));
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
  return { upserted: upserts.length, deleted: deletes.length };
}

/** Throw away local changes and restore the seed data. */
export function resetCollection(collection: PlatformCollection) {
  ensureTables();
  seed(collection);
}
