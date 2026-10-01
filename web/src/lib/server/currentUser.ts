import "server-only";
import { cookies } from "next/headers";
import { ROLE_COOKIE, USER_COOKIE, demoUsers, isRole } from "@/lib/session";

export function currentUserEmail(): string {
  const jar = cookies();
  const email = jar.get(USER_COOKIE)?.value;
  if (email) return decodeURIComponent(email).toLowerCase();
  const role = jar.get(ROLE_COOKIE)?.value;
  return isRole(role) ? demoUsers[role].email : demoUsers.learner.email;
}
