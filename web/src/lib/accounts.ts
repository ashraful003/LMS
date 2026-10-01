import { demoUsers, type SessionUser } from "./session";

/**
 * Client-side account helpers. Accounts and passwords live on the server (`/api/auth`);
 * this browser only remembers which accounts signed in here, for the SSO account picker.
 */
export const DEMO_PASSWORD = "Demo@1234";

export const organizationCodes: Record<string, string> = {
  "ACME-2024": "Acme Corp",
  "ABC-TEX": "ABC Textiles Ltd",
  NORTHWIND: "Northwind Logistics",
};

/** Accounts created before sign-up moved to the server (kept only to migrate them). */
const LEGACY_KEY = "proshikhon_accounts";
const KNOWN_KEY = "proshikhon_known_accounts";

interface LegacyAccount {
  user: SessionUser;
  passwordHash: string;
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function remember(user: SessionUser) {
  try {
    const known = readJson<SessionUser[]>(KNOWN_KEY, []).filter((u) => u.email !== user.email);
    localStorage.setItem(KNOWN_KEY, JSON.stringify([user, ...known].slice(0, 10)));
  } catch {
    // storage unavailable: nothing to remember
  }
}

const normalize = (email: string) => email.trim().toLowerCase();

async function call<T>(body: Record<string, unknown>): Promise<{ ok: boolean; status: number; data: T }> {
  const res = await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = (await res.json().catch(() => ({}))) as T;
  return { ok: res.ok, status: res.status, data };
}

/** Demo accounts plus the accounts that have signed in on this browser. */
export function listAccounts(): SessionUser[] {
  const known = readJson<SessionUser[]>(KNOWN_KEY, []);
  const demo = Object.values(demoUsers);
  return [...demo, ...known.filter((k) => !demo.some((d) => d.email === k.email))];
}

export async function findAccount(email: string): Promise<SessionUser | undefined> {
  const res = await call<{ exists: boolean; user: SessionUser | null }>({ action: "exists", email: normalize(email) });
  return res.ok && res.data.exists && res.data.user ? res.data.user : undefined;
}

export async function authenticate(email: string, password: string): Promise<SessionUser | null> {
  const normalized = normalize(email);
  const res = await call<{ user?: SessionUser }>({ action: "login", email: normalized, password });
  if (res.ok && res.data.user) {
    remember(res.data.user);
    return res.data.user;
  }
  // An account from before sign-up moved to the server: verify it locally once, then move it over.
  const legacy = readJson<LegacyAccount[]>(LEGACY_KEY, []).find((a) => a.user.email === normalized);
  if (legacy && legacy.passwordHash === (await sha256(password))) {
    const imported = await call<{ user?: SessionUser }>({ action: "import", user: legacy.user, password });
    if (imported.ok && imported.data.user) {
      remember(imported.data.user);
      return imported.data.user;
    }
  }
  return null;
}

export async function resetPassword(email: string, newPassword: string): Promise<boolean> {
  const res = await call({ action: "reset", email: normalize(email), password: newPassword });
  return res.ok;
}

export async function changePassword(email: string, current: string, next: string): Promise<{ ok: true } | { ok: false; message: string }> {
  const res = await call<{ error?: string }>({ action: "change", email: normalize(email), current, password: next });
  return res.ok ? { ok: true } : { ok: false, message: res.data.error ?? "Could not change your password." };
}

export interface RegistrationInput {
  fullName: string;
  email: string;
  phone: string;
  orgCode: string;
  password: string;
}

export type RegistrationResult = { ok: true; user: SessionUser } | { ok: false; field: keyof RegistrationInput; message: string };

export async function registerAccount(input: RegistrationInput): Promise<RegistrationResult> {
  const res = await call<{ user?: SessionUser; field?: keyof RegistrationInput; message?: string; error?: string }>({ action: "register", ...input });
  if (res.ok && res.data.user) {
    remember(res.data.user);
    return { ok: true, user: res.data.user };
  }
  return { ok: false, field: res.data.field ?? "email", message: res.data.message ?? res.data.error ?? "Could not create your account." };
}
