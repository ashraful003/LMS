import { NextResponse } from "next/server";
import { requireSession } from "@/lib/server/currentUser";
import { accountExists } from "@/lib/server/authRepository";
import { passwordProblem } from "@/lib/passwordPolicy";
import {
  listOrganizations,
  listActivities,
  listRequests,
  createOrganization,
  updateOrganization,
  deleteOrganization,
} from "@/lib/server/platformOrgRepository";
import type { DirectoryOrganization } from "@/components/platform-admin/PlatformOrganizationsScreen";

export async function GET() {
  const gate = requireSession(["platform_admin"]);
  if (gate.error) return gate.error;
  try {
    const organizations = listOrganizations();
    const activities = listActivities();
    const requests = listRequests();
    return NextResponse.json({
      ok: true,
      organizations,
      activities,
      requests,
      totalCount: organizations.length,
    });
  } catch (error) {
    console.error("Failed to fetch platform organizations:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to fetch organizations" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const gate = requireSession(["platform_admin"]);
  if (gate.error) return gate.error;
  try {
    const body = await request.json();
    const { organization, adminUser } = body as {
      organization: DirectoryOrganization;
      adminUser?: { name: string; email: string; role: string; password?: string };
    };

    if (!organization || !organization.id || !organization.name) {
      return NextResponse.json(
        { ok: false, error: "Organization id and name are required." },
        { status: 400 },
      );
    }

    if (adminUser?.email) {
      const adminEmail = String(adminUser.email).trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(adminEmail)) return NextResponse.json({ ok: false, error: "Enter a valid admin email." }, { status: 400 });
      // never touch an existing account (that would let anyone with this form take it over)
      if (accountExists(adminEmail)) return NextResponse.json({ ok: false, error: "An account with this admin email already exists. Use a different email." }, { status: 409 });
      // the admin signs in with this email and password, so a password is required
      if (!adminUser.password) return NextResponse.json({ ok: false, error: "Set a sign-in password for the organization admin." }, { status: 400 });
      const weak = passwordProblem(adminUser.password, adminEmail);
      if (weak) return NextResponse.json({ ok: false, error: `Admin password: ${weak}` }, { status: 400 });
    }

    const created = createOrganization(organization, adminUser);
    return NextResponse.json({ ok: true, organization: created });
  } catch (error) {
    console.error("Failed to create platform organization:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to create organization" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const gate = requireSession(["platform_admin"]);
  if (gate.error) return gate.error;
  try {
    const body = await request.json();
    const { id, patch } = body as {
      id: string;
      patch: Partial<DirectoryOrganization>;
    };

    if (!id || !patch) {
      return NextResponse.json(
        { ok: false, error: "id and patch are required." },
        { status: 400 },
      );
    }

    const updated = updateOrganization(id, patch);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Organization not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ ok: true, organization: updated });
  } catch (error) {
    console.error("Failed to update platform organization:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to update organization" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const gate = requireSession(["platform_admin"]);
  if (gate.error) return gate.error;
  try {
    const { searchParams } = new URL(request.url);
    let id = searchParams.get("id");

    if (!id) {
      try {
        const body = await request.json();
        id = body?.id;
      } catch {
        // query param was not provided and no json body
      }
    }

    if (!id) {
      return NextResponse.json(
        { ok: false, error: "Organization id is required" },
        { status: 400 },
      );
    }

    const deleted = deleteOrganization(id);
    return NextResponse.json({ ok: true, deleted });
  } catch (error) {
    console.error("Failed to delete platform organization:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to delete organization" },
      { status: 500 },
    );
  }
}
