"use server";

import { db } from "@/db";
import { rw, rt } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function createRw(data: {
  nomor_rw: string;
  nama: string;
  kelurahan: string;
  kecamatan: string;
  kota: string;
  provinsi: string;
}) {
  try {
    await db.insert(rw).values(data);
    revalidatePath("/pengaturan/wilayah");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to create RW:", error);
    return { success: false, error: error.message };
  }
}

export async function createRt(data: {
  nomor_rt: string;
  nama?: string;
  rw_id: string;
}) {
  try {
    await db.insert(rt).values(data);
    revalidatePath("/pengaturan/wilayah");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to create RT:", error);
    return { success: false, error: error.message };
  }
}
