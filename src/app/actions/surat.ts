"use server";

import { db } from "@/db";
import { surat } from "@/db/schema";
import { revalidatePath } from "next/cache";

export async function ajukanSurat(data: {
  warga_id?: string;
  template_id?: string;
  keperluan: string;
  keterangan_tambahan?: string;
  rt_id?: string;
}) {
  try {
    await db.insert(surat).values({
      ...data,
      status: "TUNGGU_RT",
    });
    
    revalidatePath("/surat");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to ajukan surat:", error);
    return { success: false, error: error.message };
  }
}
