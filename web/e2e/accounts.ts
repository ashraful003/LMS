import { randomBytes } from "node:crypto";
import { join } from "node:path";
import type { BrowserContext } from "@playwright/test";

interface Database {
  prepare(sql: string): { run(...args: unknown[]): unknown; all(...args: unknown[]): unknown[] };
  close(): void;
}
// the installed Node typings predate node:sqlite, so it is loaded the way the app loads it
const { DatabaseSync } = (process as unknown as { getBuiltinModule: (id: string) => { DatabaseSync: new (path: string) => Database } }).getBuiltinModule("node:sqlite");

/** Development only: throwaway accounts, made through sign-up and then given a staff role. */
const DB = join(__dirname, "..", "data", "proshikhon.db");
export const TEST_EMAIL_LIKE = "antiskip-test-%@example.com";

export async function signIn(context: BrowserContext, label: string, role: "learner" | "trainer" | "org_admin", tenant = "Acme Corp") {
  const email = `antiskip-test-${label}-${Date.now().toString(36)}@example.com`;
  const password = `Aa1!${randomBytes(12).toString("base64url")}`;
  // sign-up and sign-in are only accepted from the site itself
  const headers = { origin: new URL(process.env.E2E_BASE_URL || "http://localhost:3000").origin };
  const created = await context.request.post("/api/auth", { headers, data: { action: "register", fullName: `Test ${label}`, email, password, phone: "" } });
  if (!created.ok()) throw new Error(`sign-up failed: ${await created.text()}`);
  const db = new DatabaseSync(DB);
  db.prepare("UPDATE users SET role = ?, tenant = ? WHERE email = ?").run(role, tenant, email);
  db.close();
  const signedIn = await context.request.post("/api/auth", { headers, data: { action: "login", email, password } });
  if (!signedIn.ok()) throw new Error(`sign-in failed: ${await signedIn.text()}`);
  return email;
}

export function removeWebTestRows() {
  const db = new DatabaseSync(DB);
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as { name: string }[];
  for (const { name } of tables) {
    const columns = db.prepare(`PRAGMA table_info(${name})`).all() as { name: string }[];
    const column = columns.map((c) => c.name).find((c) => c === "email" || c === "user_email");
    if (column) db.prepare(`DELETE FROM ${name} WHERE ${column} LIKE ?`).run(TEST_EMAIL_LIKE);
  }
  db.close();
}
