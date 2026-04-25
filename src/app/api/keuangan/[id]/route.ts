import { db } from "@/db";
import { tagihan, kartu_keluarga } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await db
    .select({
      id: tagihan.id,
      bulan_tagihan: tagihan.bulan_tagihan,
      nominal: tagihan.nominal,
      status: tagihan.status,
      kk_alamat: kartu_keluarga.alamat,
      kk_blok: kartu_keluarga.blok_nomor,
    })
    .from(tagihan)
    .leftJoin(kartu_keluarga, eq(kartu_keluarga.id, tagihan.kartu_keluarga_id))
    .where(eq(tagihan.id, id))
    .limit(1);
  if (result.length === 0) return NextResponse.json(null, { status: 404 });
  return NextResponse.json(result[0]);
}
