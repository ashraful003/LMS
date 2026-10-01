import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cookies } from "next/headers";
import { getDb } from "./db";
import { ROLE_COOKIE, USER_COOKIE, demoUsers } from "@/lib/session";
import { buildSeed } from "@/lib/studio/seed";
import type { ActivityEntry, StudioData, StudioKind } from "@/lib/studio/types";

const kinds: StudioKind[] = ["courses", "assignments", "submissions", "questions", "exams", "attempts", "sessions", "certificates", "templates", "requests", "media", "activity", "learners", "reviews", "conversations", "notifications"];
const UPLOAD_ROOT = path.join(process.cwd(), "data", "uploads");

/** The signed-in trainer, or null when the visitor isn't signed in as a Trainer. */
export function currentTrainer(): { email: string; name: string } | null {
  const jar = cookies();
  if (jar.get(ROLE_COOKIE)?.value !== "trainer") return null;
  const raw = jar.get(USER_COOKIE)?.value;
  const email = raw ? decodeURIComponent(raw).toLowerCase() : demoUsers.trainer.email;
  const row = getDb().prepare("SELECT full_name FROM users WHERE email = ?").get(email) as { full_name: string } | undefined;
  return { email, name: row?.full_name ?? demoUsers.trainer.name };
}

/** Bump when the demo seed changes shape so existing trainers get fresh data. */
const SEED_VERSION = 9;

function ensureSeeded(email: string) {
  const db = getDb();
  const key = email + "#v" + SEED_VERSION;
  if (db.prepare("SELECT 1 FROM trainer_seed WHERE email = ?").get(key)) return;
  const data = buildSeed();
  const insert = db.prepare("INSERT OR REPLACE INTO trainer_docs (email, kind, id, position, data) VALUES (?, ?, ?, ?, ?)");
  db.exec("BEGIN");
  try {
    db.prepare("DELETE FROM trainer_docs WHERE email = ?").run(email);
    db.prepare("DELETE FROM trainer_seed WHERE email = ? OR email LIKE ?").run(email, email + "#v%");
    for (const kind of kinds) (data[kind] as { id: string }[]).forEach((item, i) => insert.run(email, kind, item.id, i, JSON.stringify(item)));
    db.prepare("INSERT INTO trainer_seed (email) VALUES (?)").run(key);
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

export function loadStudio(email: string): StudioData {
  ensureSeeded(email);
  const rows = getDb().prepare("SELECT kind, data FROM trainer_docs WHERE email = ? ORDER BY kind, position, id").all(email) as { kind: StudioKind; data: string }[];
  const out = Object.fromEntries(kinds.map((k) => [k, []])) as unknown as StudioData;
  for (const r of rows) (out[r.kind] as unknown[]).push(JSON.parse(r.data));
  return out;
}

export function loadKind<K extends StudioKind>(email: string, kind: K): StudioData[K] {
  ensureSeeded(email);
  const rows = getDb().prepare("SELECT data FROM trainer_docs WHERE email = ? AND kind = ? ORDER BY position, id").all(email, kind) as { data: string }[];
  return rows.map((r) => JSON.parse(r.data)) as StudioData[K];
}

export function getItem<K extends StudioKind>(email: string, kind: K, id: string): StudioData[K][number] | null {
  ensureSeeded(email);
  const row = getDb().prepare("SELECT data FROM trainer_docs WHERE email = ? AND kind = ? AND id = ?").get(email, kind, id) as { data: string } | undefined;
  return row ? JSON.parse(row.data) : null;
}

/** Insert or update. New items go to the top of their list unless `append`. */
export function putItem<K extends StudioKind>(email: string, kind: K, item: StudioData[K][number], append = false) {
  ensureSeeded(email);
  const db = getDb();
  const existing = db.prepare("SELECT position FROM trainer_docs WHERE email = ? AND kind = ? AND id = ?").get(email, kind, (item as { id: string }).id) as { position: number } | undefined;
  let position = existing?.position;
  if (position === undefined) {
    const edge = db.prepare(`SELECT ${append ? "MAX" : "MIN"}(position) AS p FROM trainer_docs WHERE email = ? AND kind = ?`).get(email, kind) as { p: number | null };
    position = (edge.p ?? 0) + (append ? 1 : -1);
  }
  db.prepare("INSERT OR REPLACE INTO trainer_docs (email, kind, id, position, data) VALUES (?, ?, ?, ?, ?)").run(email, kind, (item as { id: string }).id, position, JSON.stringify(item));
}

export function removeItem(email: string, kind: StudioKind, id: string) {
  ensureSeeded(email);
  getDb().prepare("DELETE FROM trainer_docs WHERE email = ? AND kind = ? AND id = ?").run(email, kind, id);
}

export function logActivity(email: string, who: string, text: string, scope: ActivityEntry["scope"]) {
  const entry: ActivityEntry = { id: `act-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, at: new Date().toISOString(), who, text, scope };
  putItem(email, "activity", entry);
}

/* ---------------------------------------------------------------- File store */

const safe = (v: string) => v.replace(/[^A-Za-z0-9._-]+/g, "_").replace(/^\.+/, "").slice(0, 120) || "file";

export function saveFile(email: string, name: string, bytes: Buffer) {
  const id = `f-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  const rel = path.join(safe(email), "studio", `${id}-${safe(name)}`);
  const abs = path.join(UPLOAD_ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, bytes);
  getDb().prepare("INSERT INTO trainer_files (id, email, name, size, path) VALUES (?, ?, ?, ?, ?)").run(id, email, name, bytes.length, rel);
  return { id, name, size: bytes.length };
}

export function readFile(email: string, id: string): { name: string; bytes: Buffer } | null {
  const row = getDb().prepare("SELECT name, path FROM trainer_files WHERE id = ? AND email = ?").get(id, email) as { name: string; path: string } | undefined;
  if (!row) return null;
  const abs = path.join(UPLOAD_ROOT, row.path);
  if (!abs.startsWith(UPLOAD_ROOT) || !fs.existsSync(abs)) return null;
  return { name: row.name, bytes: fs.readFileSync(abs) };
}
