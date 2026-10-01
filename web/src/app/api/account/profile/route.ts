import { NextResponse } from "next/server";
import { parseProfileUpdate } from "@/lib/profile";
import { currentUserEmail } from "@/lib/server/currentUser";
import { getProfile, updateProfile } from "@/lib/server/profileRepository";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const url = new URL(request.url);
  const requestedEmail = url.searchParams.get("email")?.trim().toLowerCase();
  const profile = (requestedEmail ? getProfile(requestedEmail) : null) ?? getProfile(currentUserEmail());
  if (!profile) return NextResponse.json({ error: "Account not found." }, { status: 404 });
  return NextResponse.json(profile);
}

export async function PUT(request: Request) {
  const parsed = parseProfileUpdate(await request.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const profile = updateProfile(currentUserEmail(), parsed.update);
  if (!profile) return NextResponse.json({ error: "Account not found." }, { status: 404 });
  return NextResponse.json(profile);
}
