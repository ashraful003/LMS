import { NextResponse } from "next/server";
import {
  getDraft,
  saveDraft,
  clearDraft,
} from "@/lib/server/platformOrgRepository";

export async function GET() {
  try {
    const draft = getDraft();
    return NextResponse.json({ ok: true, draft });
  } catch (error) {
    console.error("Failed to get organization draft:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to get draft" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const draft = body?.draft ?? body;
    saveDraft(draft);
    return NextResponse.json({ ok: true, message: "Draft saved successfully" });
  } catch (error) {
    console.error("Failed to save organization draft:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save draft" },
      { status: 500 },
    );
  }
}

export async function DELETE() {
  try {
    clearDraft();
    return NextResponse.json({ ok: true, message: "Draft cleared successfully" });
  } catch (error) {
    console.error("Failed to clear organization draft:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to clear draft" },
      { status: 500 },
    );
  }
}
