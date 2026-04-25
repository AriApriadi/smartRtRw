import { db } from "@/db";
import { rw } from "@/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  const list = await db.select({
    id: rw.id,
    nomor_rw: rw.nomor_rw,
    nama: rw.nama,
  }).from(rw).orderBy(rw.nomor_rw);

  return NextResponse.json(list);
}
