import "server-only";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { getDb } from "./db";
import { ensureAccount } from "./accountRepository";
import { demoUsers, isRole, type SessionUser } from "@/lib/session";
import { passwordProblem } from "@/lib/passwordPolicy";

/**
 * Built-in demo accounts and admin-invited users start with this temporary password.
 * Signing in with it only allows changing the password (see the session's mustChangePassword).
 */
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
  return {
    role: isRole(row.role) ? row.role : "learner",
    name: row.full_name,
    email: row.email,
    phone: row.phone || "—",
    tenant: row.tenant,
    department: row.department,
    location: row.location || "Bangladesh",
    memberSince: row.member_since,
    // no photo yet: the account's own demo default only
    avatarUrl: row.avatar === null ? demo?.avatarUrl ?? null : row.avatar || null,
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
  return getDb().prepare("SELECT salt, hash, temporary FROM auth_credentials WHERE email = ?").get(email) as { salt: string; hash: string; temporary: number } | undefined;
}

/** `temporary`: set by an admin for someone else — the owner must replace it at first sign-in. */
export function setPassword(email: string, password: string, temporary = false) {
  const { salt, hash } = hashPassword(password);
  getDb()
    .prepare(
      `INSERT INTO auth_credentials (email, salt, hash, temporary) VALUES (?, ?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET salt = excluded.salt, hash = excluded.hash, temporary = excluded.temporary, updated_at = datetime('now')`,
    )
    .run(normalize(email), salt, hash, temporary ? 1 : 0);
}

export function accountExists(email: string) {
  return !!userRow(normalize(email));
}

export function lookupAccount(email: string): SessionUser | null {
  const row = userRow(normalize(email));
  return row ? toSessionUser(row) : null;
}

/** Has the owner chosen their own password (not the demo password or an admin-set temporary one)? */
export function hasOwnPassword(email: string) {
  const cred = credentials(normalize(email));
  return !!cred && !cred.temporary;
}

const isBuiltInDemo = (email: string) => Object.values(demoUsers).some((u) => u.email === email);

const DUMMY_SALT = randomBytes(16).toString("hex");

export function authenticate(email: string, password: string): SessionUser | null {
  const normalized = normalize(email);
  const row = userRow(normalized);
  const cred = row ? credentials(normalized) : undefined;
  if (!row || !cred) {
    // same hashing cost whether or not the account exists (no timing hint about valid emails)
    hashPassword(password, DUMMY_SALT);
    if (!row) return null;
    // Only the built-in demo accounts start with the shared demo password (and must change it).
    // Any other account without a password sets one through a one-time reset link.
    return isBuiltInDemo(normalized) && password === DEMO_PASSWORD ? toSessionUser(row) : null;
  }
  const attempt = Buffer.from(hashPassword(password, cred.salt).hash, "hex");
  const stored = Buffer.from(cred.hash, "hex");
  return attempt.length === stored.length && timingSafeEqual(attempt, stored) ? toSessionUser(row) : null;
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
  const weak = passwordProblem(input.password ?? "", email);
  if (weak) return { ok: false, field: "password", message: weak };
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

/** Admin-created user: signs in with the demo password until they change it. */
export function inviteUser(user: SessionUser) {
  const email = normalize(user.email);
  if (accountExists(email)) return false;
  ensureAccount({ ...user, email });
  return true;
}
