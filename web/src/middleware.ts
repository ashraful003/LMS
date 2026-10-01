import { NextResponse, type NextRequest } from "next/server";
import { canAccess } from "@/lib/access";
import { ROLE_COOKIE, isRole, type Role } from "@/lib/session";

/** Role-only areas: signed-out visitors are sent to log in, other roles get 403. */
const privateAreas: { prefix: string; api: string; role: Role; label: string }[] = [
  { prefix: "/learn", api: "/api/learner/", role: "learner", label: "learner" },
  { prefix: "/studio", api: "/api/trainer/", role: "trainer", label: "trainer" },
];

const inArea = (pathname: string, prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (process.env.MAINTENANCE_MODE === "true") {
    if (pathname === "/maintenance") return NextResponse.next();
    return NextResponse.rewrite(new URL("/maintenance", request.url), { status: 503 });
  }

  const role = request.cookies.get(ROLE_COOKIE)?.value;

  for (const area of privateAreas) {
    if (pathname.startsWith(area.api)) {
      if (!isRole(role)) return NextResponse.json({ error: `Please sign in as a ${area.label}.` }, { status: 401 });
      if (role !== area.role) return NextResponse.json({ error: `Only ${area.label}s can use this.` }, { status: 403 });
      return NextResponse.next();
    }
    if (inArea(pathname, area.prefix) && !isRole(role)) {
      const login = new URL("/login", request.url);
      login.searchParams.set("next", pathname + search);
      return NextResponse.redirect(login);
    }
  }

  if (isRole(role) && !canAccess(role, pathname)) {
    return NextResponse.rewrite(new URL("/403", request.url), { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico|403|maintenance|.*\\..*).*)"],
};
