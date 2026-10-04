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
  password: string;
}

export type RegistrationResult = { ok: true; user: SessionUser } | { ok: false; field: keyof RegistrationInput; message: string };

/** Self-registration — always a learner. Trainers and organization admins are created by an admin. */
export function registerAccount(input: RegistrationInput): RegistrationResult {
  const email = normalize(input.email ?? "");
  const name = (input.fullName ?? "").trim();
  if (!name) return { ok: false, field: "fullName", message: "Please enter your full name." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, field: "email", message: "Please enter a valid email address." };
  const weak = passwordProblem(input.password ?? "", email);
  if (weak) return { ok: false, field: "password", message: weak };
  if (accountExists(email)) return { ok: false, field: "email", message: "An account with this email already exists. Try logging in." };
  const user: SessionUser = {
    role: "learner",
    name,
    email,
    phone: (input.phone ?? "").trim() || "—",
    // self-registered learners aren't tied to an organization; an organization admin adds people to theirs
    tenant: null,
    department: null,
    location: "Bangladesh",
    memberSince: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
  };
  ensureAccount(user);
  setPassword(email, input.password);
  return { ok: true, user };
}

/** Roles an admin may create. Learners can also register themselves; trainers and admins can't. */
export type ProvisionRole = "learner" | "trainer" | "org_admin";
export const PROVISION_ROLES: ProvisionRole[] = ["learner", "trainer", "org_admin"];

export interface ProvisionInput {
  name: string;
  email: string;
  role: ProvisionRole;
  tenant: string;
  department?: string | null;
  phone?: string;
  password: string;
  /** the person must pick their own password at first sign-in */
  mustChange: boolean;
}

export type ProvisionResult =
  | { ok: true; user: SessionUser; created: boolean }
  | { ok: false; status: number; field?: "name" | "email" | "password" | "role" | "tenant"; message: string };

/**
 * An admin creates a login (email + password) for someone in an organization, or sets a new
 * password for an existing account there. `resetOnly` refuses to create a new account.
 * Callers decide which organization the admin may act in; this never touches platform admins
 * or accounts in another organization.
 */
export function provisionAccount(input: ProvisionInput, opts: { allowExisting: boolean }): ProvisionResult {
  const email = normalize(input.email ?? "");
  const name = (input.name ?? "").trim();
  const tenant = (input.tenant ?? "").trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, status: 400, field: "email", message: "Enter a valid email address." };
  if (!PROVISION_ROLES.includes(input.role)) return { ok: false, status: 400, field: "role", message: "Choose learner, trainer or organization admin." };
  if (!tenant) return { ok: false, status: 400, field: "tenant", message: "Choose an organization." };
  const weak = passwordProblem(input.password ?? "", email);
  if (weak) return { ok: false, status: 400, field: "password", message: weak };

  const existing = userRow(email);
  if (existing) {
    if (!opts.allowExisting) return { ok: false, status: 409, field: "email", message: "An account with this email already exists. Use “Reset password” on that person instead." };
    // never reach into another organization or a platform admin account
    if (existing.role === "platform_admin" || existing.tenant !== tenant) return { ok: false, status: 403, field: "email", message: "This email belongs to an account outside your organization." };
    setPassword(email, input.password, input.mustChange);
    return { ok: true, user: toSessionUser(existing), created: false };
  }

  if (name.length < 2) return { ok: false, status: 400, field: "name", message: "Enter the person's full name." };
  const user: SessionUser = {
    role: input.role,
    name,
    email,
    phone: (input.phone ?? "").trim() || "—",
    tenant,
    department: (input.department ?? "").trim() || null,
    location: "Bangladesh",
    memberSince: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
  };
  ensureAccount(user);
  setPassword(email, input.password, input.mustChange);
  return { ok: true, user, created: true };
}

/** Which of these emails already have a login in the organization (email → role). */
export function loginStatus(emails: string[], tenant: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  const db = getDb();
  for (const raw of emails.slice(0, 500)) {
    const email = normalize(raw);
    const row = db.prepare("SELECT u.role, u.tenant, c.email AS cred FROM users u LEFT JOIN auth_credentials c ON c.email = u.email WHERE u.email = ?").get(email) as { role: string; tenant: string | null; cred: string | null } | undefined;
    if (!row || (tenant !== null && row.tenant !== tenant)) continue;
    // a login works when the account has a password (or is a built-in demo account)
    if (row.cred || isBuiltInDemo(email)) out[email] = row.role;
  }
  return out;
}
