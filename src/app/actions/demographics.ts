"use server";

import { db } from "@/db";
import { warga, kartu_keluarga } from "@/db/schema";
import { rw, rt } from "@/db/schema";
import { encrypt } from "@/lib/encryption";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

/**
 * Ensures at least one RT record exists, creating a default RW → RT chain if needed.
 * Returns the rt_id to use.
 */
async function ensureDefaultRt(): Promise<string> {
  const existingRt = await db.select({ id: rt.id }).from(rt).limit(1);
  if (existingRt.length > 0) return existingRt[0].id;

  // Create a default RW first
  const [newRw] = await db.insert(rw).values({
    nomor_rw: "001",
    nama: "RW 001",
    kelurahan: "Default",
    kecamatan: "Default",
    kota: "Default",
    provinsi: "Default",
  }).returning({ id: rw.id });

  // Then create a default RT under that RW
  const [newRt] = await db.insert(rt).values({
    rw_id: newRw.id,
    nomor_rt: "001",
    nama: "RT 001",
  }).returning({ id: rt.id });

  return newRt.id;
}

export async function createKartuKeluarga(data: {
  nomor_kk: string;
  alamat: string;
  rt_id?: string;
  rw_id?: string;
  blok_nomor?: string;
}) {
  try {
    const rtId = data.rt_id || await ensureDefaultRt();
    const encryptedKk = encrypt(data.nomor_kk);
    await db.insert(kartu_keluarga).values({
      nomor_kk: encryptedKk,
      alamat: data.alamat,
      blok_nomor: data.blok_nomor,
      rt_id: rtId,
    });
    
    revalidatePath("/kartu-keluarga");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to create KK:", error);
    return { success: false, error: error.message };
  }
}

export async function createWarga(data: {
  nik: string;
  nama_lengkap: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  jenis_kelamin: string;
  golongan_darah?: string;
  agama: string;
  status_perkawinan: string;
  pekerjaan?: string;
  pendidikan_terakhir?: string;
  kewarganegaraan: string;
  hubungan_keluarga: string;
  no_telepon?: string;
  kartu_keluarga_id?: string;
  status_domisili?: string;
  rt_id?: string;
  rw_id?: string;
}) {
  try {
    const encryptedNik = encrypt(data.nik);
    const encryptedPhone = data.no_telepon ? encrypt(data.no_telepon) : undefined;

    // If no KK is provided, auto-create a placeholder KK for this resident
    let kkId = data.kartu_keluarga_id;
    if (!kkId) {
      const rtId = await ensureDefaultRt();
      const placeholderKkNumber = encrypt(Date.now().toString());
      const [newKk] = await db.insert(kartu_keluarga).values({
        nomor_kk: placeholderKkNumber,
        alamat: `Alamat ${data.nama_lengkap}`,
        rt_id: rtId,
      }).returning({ id: kartu_keluarga.id });
      kkId = newKk.id;
    }

    await db.insert(warga).values({
      nik: encryptedNik,
      nama_lengkap: data.nama_lengkap,
      tempat_lahir: data.tempat_lahir,
      tanggal_lahir: data.tanggal_lahir,
      jenis_kelamin: data.jenis_kelamin,
      agama: data.agama,
      golongan_darah: data.golongan_darah || null,
      status_perkawinan: data.status_perkawinan,
      pekerjaan: data.pekerjaan,
      pendidikan_terakhir: data.pendidikan_terakhir || null,
      kewarganegaraan: data.kewarganegaraan,
      status_domisili: data.status_domisili,
      hubungan_keluarga: data.hubungan_keluarga,
      no_telepon: encryptedPhone || null,
      kartu_keluarga_id: kkId,
      rt_id: data.rt_id || (kkId ? undefined : await ensureDefaultRt()), // Save rt_id
    });
    
    revalidatePath("/warga");
    revalidatePath("/kartu-keluarga");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to create Warga:", error);
    return { success: false, error: error.message };
  }
}

export async function updateWarga(id: string, data: {
  nama_lengkap: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  jenis_kelamin: string;
  agama: string;
  golongan_darah?: string;
  status_perkawinan: string;
  pekerjaan?: string;
  pendidikan_terakhir?: string;
  kewarganegaraan: string;
  hubungan_keluarga?: string;
  no_telepon?: string;
  status_domisili?: string;
  rt_id?: string;
}) {
  try {
    const encryptedPhone = data.no_telepon ? encrypt(data.no_telepon) : undefined;
    await db.update(warga).set({
      nama_lengkap: data.nama_lengkap,
      tempat_lahir: data.tempat_lahir,
      tanggal_lahir: data.tanggal_lahir,
      jenis_kelamin: data.jenis_kelamin,
      agama: data.agama,
      golongan_darah: data.golongan_darah || null,
      status_perkawinan: data.status_perkawinan,
      pekerjaan: data.pekerjaan,
      pendidikan_terakhir: data.pendidikan_terakhir || null,
      kewarganegaraan: data.kewarganegaraan,
      hubungan_keluarga: data.hubungan_keluarga,
      no_telepon: encryptedPhone !== undefined ? encryptedPhone : undefined,
      status_domisili: data.status_domisili,
      rt_id: data.rt_id,
      updated_at: new Date(),
    }).where(eq(warga.id, id));
    revalidatePath("/warga");
    revalidatePath(`/warga/${id}`);
    return { success: true };
  } catch (error: any) {
    console.error("Failed to update Warga:", error);
    return { success: false, error: error.message };
  }
}

export async function updateKartuKeluarga(id: string, data: {
  alamat: string;
  blok_nomor?: string;
  rt_id?: string;
}) {
  try {
    await db.update(kartu_keluarga).set({
      alamat: data.alamat,
      blok_nomor: data.blok_nomor,
      rt_id: data.rt_id,
      updated_at: new Date(),
    }).where(eq(kartu_keluarga.id, id));
    revalidatePath("/kartu-keluarga");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to update KK:", error);
    return { success: false, error: error.message };
  }
}
