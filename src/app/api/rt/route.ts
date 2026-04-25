import { db } from "@/db";
import { rt, rw } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const list = await db
    .select({
      id: rt.id,
      nomor_rt: rt.nomor_rt,
      rw_nomor: rw.nomor_rw,
    })
    .from(rt)
    .innerJoin(rw, eq(rw.id, rt.rw_id))
    .orderBy(rw.nomor_rw, rt.nomor_rt);

  const mapped = list.map(item => ({
    id: item.id,
    label: `RT ${item.nomor_rt} / RW ${item.rw_nomor}`,
  }));

  return NextResponse.json(mapped);
}
