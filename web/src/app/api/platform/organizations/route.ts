import { NextResponse } from "next/server";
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
