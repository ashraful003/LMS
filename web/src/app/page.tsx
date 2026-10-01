import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ROLE_COOKIE, isRole, roleHome } from "@/lib/session";

export default function RootPage() {
  const role = cookies().get(ROLE_COOKIE)?.value;
  redirect(isRole(role) ? roleHome[role] : "/dashboard");
}
