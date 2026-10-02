import { NextResponse } from "next/server";
import { parseProfileUpdate } from "@/lib/profile";
import { getSession } from "@/lib/server/currentUser";
import { getProfile, updateProfile } from "@/lib/server/profileRepository";

export const dynamic = "force-dynamic";

/** The signed-in account's own profile. Other accounts' profiles are never returned. */
export function GET(request: Request) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const requested = new URL(request.url).searchParams.get("email")?.trim().toLowerCase();
  if (requested && requested !== session.email) return NextResponse.json({ error: "You can only view your own profile." }, { status: 403 });
  const profile = getProfile(session.email);
  if (!profile) return NextResponse.json({ error: "Account not found." }, { status: 404 });
  return NextResponse.json(profile);
}

export async function PUT(request: Request) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (session.mustChangePassword) return NextResponse.json({ error: "Please change your password first." }, { status: 403 });
  const parsed = parseProfileUpdate(await request.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const profile = updateProfile(session.email, parsed.update);
  if (!profile) return NextResponse.json({ error: "Account not found." }, { status: 404 });
  return NextResponse.json(profile);
}
