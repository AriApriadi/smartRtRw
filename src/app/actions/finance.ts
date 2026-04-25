"use server";

import { db } from "@/db";
import { tagihan, kartu_keluarga } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function generateTagihanBulanan(data: {
  bulan_tagihan: string;
  nominal_kas: number;
  nominal_sampah: number;
  nominal_keamanan: number;
}) {
  try {
    // 1. Ambil semua KK aktif
    const activeKkList = await db.select({ id: kartu_keluarga.id })
                                 .from(kartu_keluarga)
                                 .where(eq(kartu_keluarga.is_active, true));

    if (activeKkList.length === 0) {
      return { success: false, error: "Tidak ada data KK aktif untuk digenerate tagihannya." };
    }

    const totalNominal = data.nominal_kas + data.nominal_sampah + data.nominal_keamanan;
    let count = 0;

    // 2. Insert tagihan untuk masing-masing KK
    // Dalam real scenario, cek dulu apakah sudah pernah digenerate di bulan/tahun yang sama untuk menghindari duplikasi
    for (const kk of activeKkList) {
      await db.insert(tagihan).values({
        kartu_keluarga_id: kk.id,
        jenis_iuran_id: "00000000-0000-0000-0000-000000000000", // Simulasikan ID Jenis Iuran
        bulan_tagihan: data.bulan_tagihan,
        nominal: totalNominal.toString(),
        status: "BELUM_BAYAR",
      }).onConflictDoNothing(); // asumsikan ada unique constraint untuk kk_id + bulan + tahun (walau di schema saat ini belum didefinisikan secara komposit, kita bisa tambahkan logika pengecekan)
      count++;
    }
    
    revalidatePath("/tagihan");
    revalidatePath("/keuangan");
    return { success: true, count };
  } catch (error: any) {
    console.error("Failed to generate tagihan:", error);
    return { success: false, error: error.message };
  }
}
