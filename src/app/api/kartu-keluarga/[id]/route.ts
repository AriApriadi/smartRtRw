import { db } from "@/db";
import { kartu_keluarga } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await db.select().from(kartu_keluarga).where(eq(kartu_keluarga.id, id)).limit(1);
  if (result.length === 0) return NextResponse.json(null, { status: 404 });
  return NextResponse.json(result[0]);
}
