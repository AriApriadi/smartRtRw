"use server";

import { db } from "@/db";
import { laporan, pengumuman } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function createLaporan(data: {
  judul: string;
  deskripsi: string;
  kategori: string;
  rt_id?: string;
  dilaporkan_oleh?: string;
}) {
  try {
    const nomor_tiket = "TKT-" + Math.floor(Math.random() * 100000);
    await db.insert(laporan).values({
      ...data,
      nomor_tiket,
      status: "OPEN",
      rt_id: data.rt_id || "00000000-0000-0000-0000-000000000000", // Dummy UUID
      dilaporkan_oleh: data.dilaporkan_oleh || "00000000-0000-0000-0000-000000000000", // Dummy UUID
    });
    
    revalidatePath("/laporan");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to create Laporan:", error);
    return { success: false, error: error.message };
  }
}

export async function createPengumuman(data: {
  judul: string;
  isi: string;
  kategori?: string;
  dibuat_oleh?: string;
  rt_id?: string;
  is_pinned?: boolean;
}) {
  try {
    await db.insert(pengumuman).values({
      ...data,
      kategori: data.kategori || "UMUM",
      dibuat_oleh: data.dibuat_oleh || "00000000-0000-0000-0000-000000000000", // Dummy UUID
      is_pinned: data.is_pinned ?? false,
    });
    
    revalidatePath("/pengumuman");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to create Pengumuman:", error);
    return { success: false, error: error.message };
  }
}

export async function updateLaporan(id: string, data: {
  status: string;
  catatan_resolusi?: string;
}) {
  try {
    const updates: Record<string, any> = {
      status: data.status,
      catatan_resolusi: data.catatan_resolusi,
      updated_at: new Date(),
    };
    if (data.status === "SELESAI") {
      updates.diselesaikan_pada = new Date();
    }
    await db.update(laporan).set(updates).where(eq(laporan.id, id));
    revalidatePath("/laporan");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to update Laporan:", error);
    return { success: false, error: error.message };
  }
}

export async function updateTagihanStatus(id: string, status: string) {
  try {
    const { tagihan } = await import("@/db/schema");
    await db.update(tagihan).set({
      status,
      updated_at: new Date(),
    }).where(eq(tagihan.id, id));
    revalidatePath("/keuangan");
    revalidatePath("/tagihan");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to update Tagihan:", error);
    return { success: false, error: error.message };
  }
}
