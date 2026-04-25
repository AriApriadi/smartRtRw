import { db } from "@/db";
import { kartu_keluarga } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { decrypt } from "@/lib/encryption";

export async function GET() {
  const list = await db.select({
    id: kartu_keluarga.id,
    nomor_kk: kartu_keluarga.nomor_kk,
    alamat: kartu_keluarga.alamat,
    blok_nomor: kartu_keluarga.blok_nomor,
  }).from(kartu_keluarga).where(eq(kartu_keluarga.is_active, true));

  const mapped = list.map(kk => {
    let nkk = "N/A";
    try { nkk = decrypt(kk.nomor_kk); } catch { nkk = "Invalid"; }
    const masked = nkk.length === 16 ? nkk.substring(0, 6) + "****" + nkk.substring(12) : nkk;
    return { id: kk.id, label: `${masked} — ${kk.blok_nomor || ""} ${kk.alamat}`.trim() };
  });

  return NextResponse.json(mapped);
}
