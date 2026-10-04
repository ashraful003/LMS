import { NextResponse } from "next/server";
import { applyChanges, isPlatformCollection, listRecords, resetCollection, type StoredRecord } from "@/lib/server/platformStore";
import { requireSession } from "@/lib/server/currentUser";
import { lookupAccount } from "@/lib/server/authRepository";

export const dynamic = "force-dynamic";

/**
 * Who may use the collection, and which organization's copy they get: Organization Admin
 * collections ("org.*") are kept per organization; the rest belong to the Platform Admin.
 */
function gate(collection: string): { scope?: string; error?: NextResponse } {
  const org = collection.startsWith("org.");
  const auth = requireSession(org ? ["org_admin"] : ["platform_admin"]);
  if (auth.error) return { error: auth.error };
  if (!org) return {};
  const tenant = lookupAccount(auth.session.email)?.tenant;
  if (!tenant) return { error: NextResponse.json({ ok: false, error: "Your account isn't linked to an organization." }, { status: 403 }) };
  return { scope: tenant };
}

function unknown(collection: string) {
  return NextResponse.json({ ok: false, error: `Unknown collection "${collection}"` }, { status: 404 });
}

/** List every record of a Platform Admin collection, in display order. */
export async function GET(_req: Request, { params }: { params: { collection: string } }) {
  const { scope, error } = gate(params.collection);
  if (error) return error;
  const { collection } = params;
  if (!isPlatformCollection(collection)) return unknown(collection);
  try {
    return NextResponse.json({ ok: true, records: listRecords(collection, scope) });
  } catch (error) {
    console.error(`Failed to read platform collection ${collection}:`, error);
    return NextResponse.json({ ok: false, error: "Failed to read data" }, { status: 500 });
  }
}

/** Upsert and delete records: `{ upserts: [{ id, sort, data }], deletes: [id] }`. */
export async function POST(req: Request, { params }: { params: { collection: string } }) {
  const { scope, error } = gate(params.collection);
  if (error) return error;
  const { collection } = params;
  if (!isPlatformCollection(collection)) return unknown(collection);
  try {
    const body = (await req.json()) as { upserts?: StoredRecord[]; deletes?: string[] };
    const upserts = Array.isArray(body.upserts) ? body.upserts.filter((u) => u && u.id !== undefined) : [];
    const deletes = Array.isArray(body.deletes) ? body.deletes : [];
    return NextResponse.json({ ok: true, ...applyChanges(collection, upserts, deletes, scope) });
  } catch (error) {
    console.error(`Failed to write platform collection ${collection}:`, error);
    return NextResponse.json({ ok: false, error: "Failed to save data" }, { status: 500 });
  }
}

/** Restore the collection's seed data. */
export async function DELETE(_req: Request, { params }: { params: { collection: string } }) {
  const { scope, error } = gate(params.collection);
  if (error) return error;
  const { collection } = params;
  if (!isPlatformCollection(collection)) return unknown(collection);
  resetCollection(collection, scope);
  return NextResponse.json({ ok: true });
}
