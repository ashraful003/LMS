import "server-only";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { getDb } from "./db";
import { ensureAccount } from "./accountRepository";
import { demoUsers, isRole, type SessionUser } from "@/lib/session";

/** Every built-in demo account signs in with this password until it's changed. */
export const DEMO_PASSWORD = "Demo@1234";

export const organizationCodes: Record<string, string> = {
  "ACME-2024": "Acme Corp",
  "ABC-TEX": "ABC Textiles Ltd",
  NORTHWIND: "Northwind Logistics",
};

const normalize = (email: string) => email.trim().toLowerCase();

interface UserRow {
  email: string;
  role: string;
  full_name: string;
  phone: string;
  location: string;
  tenant: string | null;
  department: string | null;
  member_since: string;
  avatar: string | null;
}

function toSessionUser(row: UserRow): SessionUser {
  const demo = Object.values(demoUsers).find((u) => u.email === row.email);
  const fallbackRow =
    row.avatar === null
      ? (getDb()
          .prepare("SELECT avatar FROM users WHERE avatar IS NOT NULL AND avatar != '' LIMIT 1")
          .get() as { avatar?: string | null } | undefined)
      : undefined;
  return {
    role: isRole(row.role) ? row.role : "learner",
    name: row.full_name,
    email: row.email,
    phone: row.phone || "—",
    tenant: row.tenant,
    department: row.department,
    location: row.location || "Bangladesh",
    memberSince: row.member_since,
    avatarUrl: row.avatar === null ? fallbackRow?.avatar ?? demo?.avatarUrl ?? null : row.avatar || null,
  };
}

function userRow(email: string) {
  getDb(); // make sure demo users are seeded
  return getDb().prepare("SELECT email, role, full_name, phone, location, tenant, department, member_since, avatar FROM users WHERE email = ?").get(email) as UserRow | undefined;
}

function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  return { salt, hash: scryptSync(password, salt, 32).toString("hex") };
}

function credentials(email: string) {
  return getDb().prepare("SELECT salt, hash FROM auth_credentials WHERE email = ?").get(email) as { salt: string; hash: string } | undefined;
}

export function setPassword(email: string, password: string) {
  const { salt, hash } = hashPassword(password);
  getDb()
    .prepare(
      `INSERT INTO auth_credentials (email, salt, hash) VALUES (?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET salt = excluded.salt, hash = excluded.hash, updated_at = datetime('now')`,
    )
    .run(normalize(email), salt, hash);
}

export function accountExists(email: string) {
  return !!userRow(normalize(email));
}

export function lookupAccount(email: string): SessionUser | null {
  const row = userRow(normalize(email));
  return row ? toSessionUser(row) : null;
}

export function authenticate(email: string, password: string): SessionUser | null {
  const normalized = normalize(email);
  const row = userRow(normalized);
  if (!row) return null;
  const cred = credentials(normalized);
  if (cred) {
    const attempt = Buffer.from(hashPassword(password, cred.salt).hash, "hex");
    const stored = Buffer.from(cred.hash, "hex");
    return attempt.length === stored.length && timingSafeEqual(attempt, stored) ? toSessionUser(row) : null;
  }
  // Built-in demo accounts (and admin-invited users) start with the demo password.
  return password === DEMO_PASSWORD ? toSessionUser(row) : null;
}

export interface RegistrationInput {
  fullName: string;
  email: string;
  phone: string;
  orgCode: string;
  password: string;
}

export type RegistrationResult = { ok: true; user: SessionUser } | { ok: false; field: keyof RegistrationInput; message: string };

export function registerAccount(input: RegistrationInput): RegistrationResult {
  const email = normalize(input.email ?? "");
  const name = (input.fullName ?? "").trim();
  if (!name) return { ok: false, field: "fullName", message: "Please enter your full name." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, field: "email", message: "Please enter a valid email address." };
  if (!input.password || input.password.length < 8) return { ok: false, field: "password", message: "Use at least 8 characters for your password." };
  if (accountExists(email)) return { ok: false, field: "email", message: "An account with this email already exists. Try logging in." };
  const tenant = organizationCodes[(input.orgCode ?? "").trim().toUpperCase()];
  if (!tenant) return { ok: false, field: "orgCode", message: "This organization code isn't valid. Ask your organization admin for your code." };
  const user: SessionUser = {
    role: "learner",
    name,
    email,
    phone: (input.phone ?? "").trim() || "—",
    tenant,
    department: null,
    location: "Bangladesh",
    memberSince: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
  };
  ensureAccount(user);
  setPassword(email, input.password);
  return { ok: true, user };
}

/** Accounts created before sign-up moved to the server: bring them over on their next sign-in. */
export function importLegacyAccount(user: SessionUser, password: string): SessionUser | null {
  const email = normalize(user.email);
  if (accountExists(email)) return null;
  if (!password || password.length < 6) return null;
  ensureAccount({ ...user, email, role: "learner" });
  setPassword(email, password);
  return lookupAccount(email);
}

/** Admin-created user: signs in with the demo password until they change it. */
export function inviteUser(user: SessionUser) {
  const email = normalize(user.email);
  if (accountExists(email)) return false;
  ensureAccount({ ...user, email });
  return true;
}
