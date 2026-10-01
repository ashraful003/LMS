import { NextResponse } from "next/server";
import { parseSettingsUpdate } from "@/lib/accountSettings";
import { ensureAccount, getAccountSettings, updateAccountSettings } from "@/lib/server/accountRepository";
import { currentUserEmail } from "@/lib/server/currentUser";
import { isRole, type SessionUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export function GET() {
  const data = getAccountSettings(currentUserEmail());
  if (!data) return NextResponse.json({ error: "Account not found." }, { status: 404 });
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = parseSettingsUpdate(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const data = updateAccountSettings(currentUserEmail(), parsed.update);
  if (!data) return NextResponse.json({ error: "Account not found." }, { status: 404 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Partial<SessionUser> | null;
  const email = currentUserEmail();
  if (!body || body.email?.toLowerCase() !== email || !isRole(body.role) || typeof body.name !== "string") {
    return NextResponse.json({ error: "Invalid account." }, { status: 400 });
  }
  ensureAccount({
    role: body.role,
    name: body.name,
    email,
    phone: String(body.phone ?? ""),
    tenant: body.tenant ?? null,
    department: body.department ?? null,
    location: String(body.location ?? ""),
    memberSince: String(body.memberSince ?? ""),
  });
  return NextResponse.json(getAccountSettings(email), { status: 201 });
}
