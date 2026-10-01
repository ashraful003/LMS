export type Role = "learner" | "trainer" | "org_admin" | "platform_admin";

export const ROLE_COOKIE = "proshikhon_role";

export const roles: Role[] = ["learner", "trainer", "org_admin", "platform_admin"];

export const roleLabels: Record<Role, string> = {
  learner: "Learner",
  trainer: "Trainer",
  org_admin: "Org Admin",
  platform_admin: "Platform Admin",
};

export interface SessionUser {
  role: Role;
  name: string;
  email: string;
  phone: string;
  tenant: string | null;
  department: string | null;
  location: string;
  memberSince: string;
  avatarUrl?: string | null;
}

export const demoUsers: Record<Role, SessionUser> = {
  learner: {
    role: "learner",
    name: "Niloy Debnath",
    email: "niloy.debnath@example.com",
    phone: "+880 17XXX XXXXX",
    tenant: "Acme Corp",
    department: "Engineering",
    location: "Dhaka, Bangladesh",
    memberSince: "Jan 15, 2024",
    avatarUrl: "/images/niloy-avatar.png",
  },
  trainer: {
    role: "trainer",
    name: "Dr. Ahmad Rahman",
    email: "ahmad.rahman@example.com",
    phone: "+880 18XXX XXXXX",
    tenant: "Acme Corp",
    department: "Data Science Academy",
    location: "Dhaka, Bangladesh",
    memberSince: "Mar 02, 2023",
  },
  org_admin: {
    role: "org_admin",
    name: "HR-L&D Manager",
    email: "hr.manager@acmecorp.com",
    phone: "+880 19XXX XXXXX",
    tenant: "Acme Corp",
    department: "Human Resources",
    location: "Dhaka, Bangladesh",
    memberSince: "Nov 10, 2022",
  },
  platform_admin: {
    role: "platform_admin",
    name: "Platform Admin",
    email: "admin@proshikhon.com",
    phone: "+880 16XXX XXXXX",
    tenant: null,
    department: null,
    location: "Dhaka, Bangladesh",
    memberSince: "Jun 01, 2022",
  },
};

export const roleHome: Record<Role, string> = {
  learner: "/learn",
  trainer: "/studio",
  org_admin: "/dashboard",
  platform_admin: "/platform-admin",
};

export function isRole(value: string | undefined | null): value is Role {
  return !!value && (roles as string[]).includes(value);
}

export function readRoleCookie(): Role | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${ROLE_COOKIE}=([^;]*)`));
  const value = match ? decodeURIComponent(match[1]) : null;
  return isRole(value) ? value : null;
}

export function writeRoleCookie(role: Role | null) {
  if (role) {
    document.cookie = `${ROLE_COOKIE}=${role}; path=/; max-age=${60 * 60 * 24 * 7}; samesite=lax`;
  } else {
    document.cookie = `${ROLE_COOKIE}=; path=/; max-age=0; samesite=lax`;
  }
}

export const USER_COOKIE = "proshikhon_user";
export const ACCOUNT_STORAGE_KEY = "proshikhon_session_account";
export const AVATAR_STORAGE_KEY = "proshikhon_profile_avatar";
export const AVATAR_CHANGE_EVENT = "proshikhon-avatar-changed";

export function writeUserCookie(email: string | null) {
  if (email) {
    document.cookie = `${USER_COOKIE}=${encodeURIComponent(email)}; path=/; max-age=${60 * 60 * 24 * 7}; samesite=lax`;
  } else {
    document.cookie = `${USER_COOKIE}=; path=/; max-age=0; samesite=lax`;
  }
}

export function readStoredAvatar(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const direct = localStorage.getItem(AVATAR_STORAGE_KEY);
    if (direct === "__none__") return null;
    if (direct && direct !== "/images/niloy-avatar.png") return direct;

    const rawAccount = localStorage.getItem(ACCOUNT_STORAGE_KEY);
    if (rawAccount) {
      const parsed = JSON.parse(rawAccount) as Partial<SessionUser>;
      if (parsed?.avatarUrl && parsed.avatarUrl !== "/images/niloy-avatar.png") {
        localStorage.setItem(AVATAR_STORAGE_KEY, parsed.avatarUrl);
        return parsed.avatarUrl;
      }
    }

    const rawKnown = localStorage.getItem("proshikhon_known_accounts");
    if (rawKnown) {
      const list = JSON.parse(rawKnown) as Partial<SessionUser>[];
      const match = Array.isArray(list)
        ? list.find((item) => item?.avatarUrl && item.avatarUrl !== "/images/niloy-avatar.png")
        : undefined;
      if (match?.avatarUrl) {
        localStorage.setItem(AVATAR_STORAGE_KEY, match.avatarUrl);
        return match.avatarUrl;
      }
    }

    return direct || null;
  } catch {
    return null;
  }
}

export function writeStoredAvatar(avatarUrl: string | null | undefined) {
  if (typeof window === "undefined") return;
  try {
    if (avatarUrl === null) {
      localStorage.setItem(AVATAR_STORAGE_KEY, "__none__");
    } else if (typeof avatarUrl === "string" && avatarUrl.length > 0) {
      localStorage.setItem(AVATAR_STORAGE_KEY, avatarUrl);
    }

    const rawAccount = localStorage.getItem(ACCOUNT_STORAGE_KEY);
    if (rawAccount) {
      const parsed = JSON.parse(rawAccount) as SessionUser;
      if (parsed && typeof parsed === "object") {
        parsed.avatarUrl = avatarUrl ?? null;
        localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(parsed));
      }
    }

    window.dispatchEvent(new CustomEvent(AVATAR_CHANGE_EVENT, { detail: avatarUrl ?? null }));
  } catch {
    // ignore storage errors
  }
}

