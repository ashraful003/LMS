"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import {
  ACCOUNT_STORAGE_KEY,
  AVATAR_CHANGE_EVENT,
  AVATAR_STORAGE_KEY,
  demoUsers,
  readRoleCookie,
  readStoredAvatar,
  writeRoleCookie,
  writeStoredAvatar,
  writeUserCookie,
  type Role,
  type SessionUser,
} from "@/lib/session";
import type { UserProfile } from "@/lib/profile";

interface SessionContextValue {
  role: Role;
  user: SessionUser;
  isSignedIn: boolean;
  signIn: (role: Role, account?: SessionUser) => void;
  signOut: () => void;
  updateUser: (patch: Partial<SessionUser>) => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

const fallbackRole: Role = "learner";

function readAccount(): SessionUser | null {
  try {
    const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    return null;
  }
}

function writeAccount(account: SessionUser | null) {
  try {
    if (account) localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
    else localStorage.removeItem(ACCOUNT_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

function storedFor(role: Role | null): SessionUser | null {
  const stored = readAccount();
  if (!stored) return null;
  if (role) return stored.role === role ? stored : null;
  return stored.email === demoUsers[fallbackRole].email ? stored : null;
}

function mergeProfile(base: SessionUser, profile: UserProfile): SessionUser {
  return {
    ...base,
    name: profile.fullName,
    phone: profile.phone,
    location: profile.location,
    avatarUrl: profile.avatarUrl,
    memberSince: profile.memberSince || base.memberSince,
  };
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [signedInRole, setSignedInRole] = useState<Role | null>(null);
  const [account, setAccount] = useState<SessionUser | null>(null);
  const [storedAvatar, setStoredAvatar] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const role = readRoleCookie();
    const initialAvatar = readStoredAvatar();
    const initialAccount = storedFor(role);
    setSignedInRole(role);
    setStoredAvatar(initialAvatar);
    setAccount(initialAccount ? { ...initialAccount, avatarUrl: initialAvatar ?? initialAccount.avatarUrl } : null);
    setLoaded(true);

    const onStorage = (event: StorageEvent) => {
      if (event.key === ACCOUNT_STORAGE_KEY || event.key === AVATAR_STORAGE_KEY) {
        const nextAvatar = readStoredAvatar();
        const nextAccount = storedFor(readRoleCookie());
        setStoredAvatar(nextAvatar);
        setAccount(nextAccount ? { ...nextAccount, avatarUrl: nextAvatar ?? nextAccount.avatarUrl } : null);
      }
    };
    const onAvatarChange = (event: Event) => {
      const detail = (event as CustomEvent<string | null>).detail;
      setStoredAvatar(detail ?? readStoredAvatar());
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener(AVATAR_CHANGE_EVENT, onAvatarChange);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(AVATAR_CHANGE_EVENT, onAvatarChange);
    };
  }, []);

  const role = signedInRole ?? fallbackRole;
  const baseUser = account ?? demoUsers[role];
  const resolvedAvatar =
    storedAvatar !== null
      ? storedAvatar
      : baseUser.avatarUrl && baseUser.avatarUrl !== "/images/niloy-avatar.png"
        ? baseUser.avatarUrl
        : baseUser.avatarUrl;
  const user: SessionUser = {
    ...baseUser,
    avatarUrl: resolvedAvatar,
  };

  useEffect(() => {
    if (!loaded) return;
    let cancelled = false;
    const base = baseUser;
    (async () => {
      const query = `?email=${encodeURIComponent(base.email)}`;
      let res = await fetch(`/api/account/profile${query}`, { cache: "no-store" });
      if (res.status === 404 && signedInRole) {
        await fetch("/api/account/settings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(base),
        });
        res = await fetch(`/api/account/profile${query}`, { cache: "no-store" });
      }
      if (!res.ok || cancelled) return;
      const profile = (await res.json()) as UserProfile;
      if (cancelled) return;

      writeStoredAvatar(profile.avatarUrl);
      setStoredAvatar(profile.avatarUrl);

      if (profile.email === base.email) {
        const next = mergeProfile(base, profile);
        setAccount(next);
        writeAccount(next);
      } else {
        const next = { ...base, avatarUrl: profile.avatarUrl };
        setAccount(next);
        writeAccount(next);
      }
    })().catch(() => undefined);
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, signedInRole, baseUser.email]);

  const signIn = useCallback((nextRole: Role, signedInAccount?: SessionUser) => {
    const base = signedInAccount ?? demoUsers[nextRole];
    const currentAvatar =
      base.avatarUrl && base.avatarUrl !== "/images/niloy-avatar.png"
        ? base.avatarUrl
        : readStoredAvatar() ?? base.avatarUrl ?? null;
    const next: SessionUser = { ...base, avatarUrl: currentAvatar };
    writeRoleCookie(nextRole);
    writeUserCookie(next.email);
    writeAccount(next);
    if (currentAvatar) writeStoredAvatar(currentAvatar);
    setSignedInRole(nextRole);
    setStoredAvatar(currentAvatar);
    setAccount(next);
  }, []);

  const signOut = useCallback(() => {
    writeRoleCookie(null);
    writeUserCookie(null);
    writeAccount(null);
    setSignedInRole(null);
    setAccount(null);
  }, []);

  const updateUser = useCallback(
    (patch: Partial<SessionUser>) => {
      if ("avatarUrl" in patch) {
        writeStoredAvatar(patch.avatarUrl ?? null);
        setStoredAvatar(patch.avatarUrl ?? null);
      }
      setAccount((prev) => {
        const next = { ...(prev ?? demoUsers[role]), ...patch };
        writeAccount(next);
        return next;
      });
    },
    [role],
  );

  return (
    <SessionContext.Provider value={{ role, user, isSignedIn: signedInRole !== null, signIn, signOut, updateUser }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) throw new Error("useSession must be used inside <SessionProvider>");
  return context;
}
