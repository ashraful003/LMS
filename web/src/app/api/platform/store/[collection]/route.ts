import { NextResponse } from "next/server";
import { applyChanges, isPlatformCollection, listRecords, resetCollection, type StoredRecord } from "@/lib/server/platformStore";
import { requireSession } from "@/lib/server/currentUser";

export const dynamic = "force-dynamic";

function unknown(collection: string) {
  return NextResponse.json({ ok: false, error: `Unknown collection "${collection}"` }, { status: 404 });
}

/** List every record of a Platform Admin collection, in display order. */
export async function GET(_req: Request, { params }: { params: { collection: string } }) {
  const gate = requireSession(params.collection.startsWith("org.") ? ["org_admin"] : ["platform_admin"]);
  if (gate.error) return gate.error;
  const { collection } = params;
  if (!isPlatformCollection(collection)) return unknown(collection);
  try {
    return NextResponse.json({ ok: true, records: listRecords(collection) });
  } catch (error) {
    console.error(`Failed to read platform collection ${collection}:`, error);
    return NextResponse.json({ ok: false, error: "Failed to read data" }, { status: 500 });
  }
}

/** Upsert and delete records: `{ upserts: [{ id, sort, data }], deletes: [id] }`. */
export async function POST(req: Request, { params }: { params: { collection: string } }) {
  const gate = requireSession(params.collection.startsWith("org.") ? ["org_admin"] : ["platform_admin"]);
  if (gate.error) return gate.error;
  const { collection } = params;
  if (!isPlatformCollection(collection)) return unknown(collection);
  try {
    const body = (await req.json()) as { upserts?: StoredRecord[]; deletes?: string[] };
    const upserts = Array.isArray(body.upserts) ? body.upserts.filter((u) => u && u.id !== undefined) : [];
    const deletes = Array.isArray(body.deletes) ? body.deletes : [];
    return NextResponse.json({ ok: true, ...applyChanges(collection, upserts, deletes) });
  } catch (error) {
    console.error(`Failed to write platform collection ${collection}:`, error);
    return NextResponse.json({ ok: false, error: "Failed to save data" }, { status: 500 });
  }
}

/** Restore the collection's seed data. */
export async function DELETE(_req: Request, { params }: { params: { collection: string } }) {
  const gate = requireSession(params.collection.startsWith("org.") ? ["org_admin"] : ["platform_admin"]);
  if (gate.error) return gate.error;
  const { collection } = params;
  if (!isPlatformCollection(collection)) return unknown(collection);
  resetCollection(collection);
  return NextResponse.json({ ok: true });
}
