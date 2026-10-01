import { NextResponse } from "next/server";
import {
  getTenantBranding,
  saveTenantBranding,
  resetTenantBranding,
  listOrganizations,
} from "@/lib/server/platformOrgRepository";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orgId = searchParams.get("orgId") || "1";

    const organizations = listOrganizations();
    const branding = getTenantBranding(orgId);

    const totalTenants = organizations.length || 24;
    const stats = {
      brandedTenants: {
        value: `18 / ${totalTenants}`,
        helperText: "75% of organizations",
      },
      pendingReviews: {
        value: "3",
        note: "Needs approval",
      },
      defaultThemeUsage: {
        value: "6",
        note: "Using default theme",
      },
      customDomainsActive: {
        value: "12",
        helperText: "50% of branded tenants",
      },
    };

    return NextResponse.json({
      ok: true,
      branding,
      organizations,
      stats,
    });
  } catch (error) {
    console.error("Failed to fetch tenant branding:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to fetch tenant branding" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { orgId, branding, action } = body as {
      orgId: string;
      branding: any;
      action?: "save_draft" | "publish" | "reset";
    };

    if (!orgId) {
      return NextResponse.json(
        { ok: false, error: "orgId is required." },
        { status: 400 },
      );
    }

    if (action === "reset") {
      const reset = resetTenantBranding(orgId);
      return NextResponse.json({ ok: true, branding: reset, message: "Reset to default successful" });
    }

    const isPublish = action === "publish";
    const saved = saveTenantBranding(orgId, branding || {}, isPublish);

    return NextResponse.json({
      ok: true,
      branding: saved,
      message: isPublish ? "Branding published successfully" : "Draft saved successfully",
    });
  } catch (error) {
    console.error("Failed to save tenant branding:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save tenant branding" },
      { status: 500 },
    );
  }
}
