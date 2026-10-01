import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { accountExists, authenticate, importLegacyAccount, lookupAccount, registerAccount, setPassword, type RegistrationInput } from "@/lib/server/authRepository";
import { USER_COOKIE, type SessionUser } from "@/lib/session";

export const dynamic = "force-dynamic";

type Body = Record<string, unknown>;
const text = (v: unknown, max = 200) => (typeof v === "string" ? v.slice(0, max) : "");
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Server-side accounts: sign-in, sign-up, password reset and change. */
export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return bad("Invalid request.");
  }
  const action = text(body.action, 20);
  const email = text(body.email).trim().toLowerCase();

  switch (action) {
    case "login": {
      const user = authenticate(email, text(body.password, 200));
      return user ? NextResponse.json({ user }) : bad("Invalid email or password.", 401);
    }
    case "exists":
      return NextResponse.json({ exists: accountExists(email), user: lookupAccount(email) });
    case "register": {
      const result = registerAccount(body as unknown as RegistrationInput);
      return result.ok ? NextResponse.json({ user: result.user }, { status: 201 }) : NextResponse.json(result, { status: 400 });
    }
    case "import": {
      const legacy = body.user as SessionUser | undefined;
      if (!legacy || typeof legacy.email !== "string") return bad("Invalid account.");
      const user = importLegacyAccount(legacy, text(body.password, 200));
      return user ? NextResponse.json({ user }) : bad("Account could not be imported.", 409);
    }
    case "reset": {
      const password = text(body.password, 200);
      if (!accountExists(email)) return bad("We couldn't find an account with that email address.", 404);
      if (password.length < 8) return bad("Use at least 8 characters for your password.");
      setPassword(email, password);
      return NextResponse.json({ ok: true });
    }
    case "change": {
      const signedIn = decodeURIComponent(cookies().get(USER_COOKIE)?.value ?? "").toLowerCase();
      if (!signedIn || signedIn !== email) return bad("Please sign in again.", 401);
      if (!authenticate(email, text(body.current, 200))) return bad("Your current password is incorrect.", 403);
      const password = text(body.password, 200);
      if (password.length < 8) return bad("Use at least 8 characters for your password.");
      setPassword(email, password);
      return NextResponse.json({ ok: true });
    }
    default:
      return bad("Unknown action.");
  }
}
