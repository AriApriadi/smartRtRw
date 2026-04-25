import "dotenv/config";
import { db } from "./index";
import { roles, template_surat, rw, rt, kartu_keluarga, warga, user, surat, jenis_iuran, tagihan, pembayaran, buku_kas, laporan, pengumuman } from "./schema";
import { encrypt } from "../lib/encryption";
import { eq } from "drizzle-orm";

async function main() {
  console.log("Seeding database...");

  // Clean up existing data for clean seed
  console.log("Cleaning up existing dummy data...");
  await db.delete(surat);
  await db.delete(pengumuman);
  await db.delete(laporan);
  await db.delete(buku_kas);
  await db.delete(pembayaran);
  await db.delete(tagihan);
  await db.delete(jenis_iuran);
  await db.delete(warga);
  await db.delete(kartu_keluarga);
  await db.delete(user);
  await db.delete(rt);
  await db.delete(rw);

  // Seed Roles
  const insertedRoles = await db.insert(roles).values([
    { nama: "RW_SUPER_ADMIN", deskripsi: "Akses penuh lintas semua RT dan laporan global" },
    { nama: "RT_ADMIN", deskripsi: "Baca/tulis data warga dalam lingkup RT-nya" },
    { nama: "BENDAHARA", deskripsi: "Akses eksklusif ke modul keuangan RT-nya" },
    { nama: "WARGA", deskripsi: "Profil read-only, ajukan surat, lihat tagihan" },
    { nama: "ADMIN_KELURAHAN", deskripsi: "Validasi QR Code surat dan akses statistik makro" },
  ]).onConflictDoNothing().returning();

  console.log("Roles seeded.");

  // Seed Templates
  await db.insert(template_surat).values([
    {
      kode: "KTP",
      nama: "Surat Pengantar KTP",
      body_template: "Yang bertanda tangan di bawah ini, Ketua RT {{nomor_rt}} RW {{nomor_rw}}, menerangkan bahwa: Nama: {{nama_lengkap}}, NIK: {{nik}}, Alamat: {{alamat}}... adalah benar warga kami yang bermaksud mengurus KTP.",
      masa_berlaku_hari: 30,
    },
    {
      kode: "SKCK",
      nama: "Surat Pengantar SKCK",
      body_template: "Menerangkan bahwa: Nama: {{nama_lengkap}}, NIK: {{nik}}... adalah benar warga kami yang berkelakuan baik dan bermaksud mengurus SKCK.",
      masa_berlaku_hari: 30,
    },
    {
      kode: "SKTM",
      nama: "Surat Keterangan Tidak Mampu",
      body_template: "Menerangkan bahwa: Nama: {{nama_lengkap}}, NIK: {{nik}}... adalah benar warga kami yang tergolong keluarga tidak mampu.",
      masa_berlaku_hari: 30,
    },
    {
      kode: "SKD",
      nama: "Surat Keterangan Domisili",
      body_template: "Menerangkan bahwa: Nama: {{nama_lengkap}}, NIK: {{nik}}... adalah benar berdomisili di {{alamat}}.",
      masa_berlaku_hari: 30,
    },
  ]).onConflictDoNothing();
  console.log("Templates seeded.");

  // Seed RW and RT
  let rwId: string;
  let insertedRw = await db.insert(rw).values({
    nomor_rw: "005",
    nama: "RW 005 Melati",
    kelurahan: "Cempaka",
    kecamatan: "Sukasari",
    kota: "Bandung",
    provinsi: "Jawa Barat",
  }).onConflictDoNothing().returning();

  if (insertedRw.length > 0) {
    rwId = insertedRw[0].id;
  } else {
    // If already exists, fetch the ID
    const existingRw = await db.select().from(rw).limit(1);
    rwId = existingRw[0].id;
  }

  // Seed RT
  await db.insert(rt).values([
    { rw_id: rwId, nomor_rt: "001", nama: "RT 001" },
    { rw_id: rwId, nomor_rt: "002", nama: "RT 002" },
    { rw_id: rwId, nomor_rt: "003", nama: "RT 003" },
  ]).onConflictDoNothing();
  
  const allRts = await db.select().from(rt).limit(2);
  if (allRts.length >= 2) {
    const rt1 = allRts[0].id;
    const rt2 = allRts[1].id;

      // Seed KK
      const insertedKk = await db.insert(kartu_keluarga).values([
        { nomor_kk: encrypt("3273111111111111"), alamat: "Jl. Melati No. 10", blok_nomor: "A1", rt_id: rt1 },
        { nomor_kk: encrypt("3273222222222222"), alamat: "Jl. Mawar No. 5", blok_nomor: "B2", rt_id: rt2 },
      ]).onConflictDoNothing().returning();
      console.log("Kartu Keluarga seeded.");

      const allKks = await db.select().from(kartu_keluarga).limit(2);
      if (allKks.length >= 2) {
        const kk1 = allKks[0].id;
        const kk2 = allKks[1].id;

        // Seed Warga
        await db.insert(warga).values([
          // KK 1
          { nik: encrypt("3273000000000001"), nama_lengkap: "Budi Santoso", tempat_lahir: "Bandung", tanggal_lahir: "1980-05-10", jenis_kelamin: "L", agama: "ISLAM", status_perkawinan: "KAWIN", hubungan_keluarga: "KEPALA KELUARGA", status_domisili: "TETAP", kewarganegaraan: "WNI", kartu_keluarga_id: kk1, rt_id: rt1 },
          { nik: encrypt("3273000000000002"), nama_lengkap: "Siti Aminah", tempat_lahir: "Jakarta", tanggal_lahir: "1985-08-20", jenis_kelamin: "P", agama: "ISLAM", status_perkawinan: "KAWIN", hubungan_keluarga: "ISTRI", status_domisili: "TETAP", kewarganegaraan: "WNI", kartu_keluarga_id: kk1, rt_id: rt1 },
          { nik: encrypt("3273000000000003"), nama_lengkap: "Agus Santoso", tempat_lahir: "Bandung", tanggal_lahir: "2010-12-05", jenis_kelamin: "L", agama: "ISLAM", status_perkawinan: "BELUM KAWIN", hubungan_keluarga: "ANAK", status_domisili: "TETAP", kewarganegaraan: "WNI", kartu_keluarga_id: kk1, rt_id: rt1 },
          
          // KK 2
          { nik: encrypt("3273000000000004"), nama_lengkap: "Joko Anwar", tempat_lahir: "Surabaya", tanggal_lahir: "1975-03-15", jenis_kelamin: "L", agama: "ISLAM", status_perkawinan: "KAWIN", hubungan_keluarga: "KEPALA KELUARGA", status_domisili: "TETAP", kewarganegaraan: "WNI", kartu_keluarga_id: kk2, rt_id: rt2 },
          
          // Pendatang / Kos tanpa KK di RT ini (kartu_keluarga_id nullable)
          { nik: encrypt("3273000000000005"), nama_lengkap: "Dewi Lestari", tempat_lahir: "Yogyakarta", tanggal_lahir: "1995-11-22", jenis_kelamin: "P", agama: "ISLAM", status_perkawinan: "BELUM KAWIN", hubungan_keluarga: "LAINNYA", status_domisili: "KONTRAKAN", kewarganegaraan: "WNI", rt_id: rt1 },
        ]).onConflictDoNothing();
        console.log("Warga seeded.");
        const allWargas = await db.select().from(warga).where(eq(warga.kartu_keluarga_id, kk1)).limit(3);
        const w1 = allWargas[0]?.id;
        
        // Seed User
        const insertedUser = await db.insert(user).values({
          id: "dummy-admin-user",
          name: "Admin RT 001",
          email: "admin.rt001@local.test",
          emailVerified: true,
          createdAt: new Date(),
          updatedAt: new Date(),
          rt_id: rt1,
          role: "admin",
        }).onConflictDoNothing().returning();
        const userId = insertedUser.length > 0 ? insertedUser[0].id : "dummy-admin-user";

        // Seed Surat
        if (w1) {
          const templates = await db.select().from(template_surat).limit(1);
          if (templates.length > 0) {
            await db.insert(surat).values([
              { nomor_surat: "001/RT001/SKD/2026", template_id: templates[0].id, warga_id: w1, rt_id: rt1, keperluan: "Mengurus Beasiswa", status: "DISETUJUI" },
              { nomor_surat: "002/RT001/SKD/2026", template_id: templates[0].id, warga_id: w1, rt_id: rt1, keperluan: "Melamar Pekerjaan", status: "DRAFT" }
            ]).onConflictDoNothing();
            console.log("Surat seeded.");
          }
        }

        // Seed Keuangan
        const insertedJenisIuran = await db.insert(jenis_iuran).values([
          { rt_id: rt1, nama: "Iuran Kebersihan", nominal: "25000" },
          { rt_id: rt1, nama: "Iuran Keamanan", nominal: "50000" }
        ]).onConflictDoNothing().returning();

        if (insertedJenisIuran.length > 0) {
          const ji1 = insertedJenisIuran[0].id;
          
          const insertedTagihan = await db.insert(tagihan).values([
            { kartu_keluarga_id: kk1, jenis_iuran_id: ji1, bulan_tagihan: "2026-04-01", nominal: "25000", status: "LUNAS" },
            { kartu_keluarga_id: kk2, jenis_iuran_id: ji1, bulan_tagihan: "2026-04-01", nominal: "25000", status: "BELUM_BAYAR" },
          ]).onConflictDoNothing().returning();

          if (insertedTagihan.length > 0) {
            await db.insert(pembayaran).values({
              tagihan_id: insertedTagihan[0].id, jumlah_bayar: "25000", tanggal_bayar: "2026-04-10", metode: "TRANSFER", diterima_oleh: userId, catatan: "Transfer via BCA"
            }).onConflictDoNothing();
          }

          await db.insert(buku_kas).values([
            { rt_id: rt1, tanggal_transaksi: "2026-04-10", tipe: "PEMASUKAN", kategori: "IURAN", deskripsi: "Penerimaan Iuran Kebersihan KK Budi", nominal: "25000", saldo_berjalan: "25000", dicatat_oleh: userId },
            { rt_id: rt1, tanggal_transaksi: "2026-04-12", tipe: "PENGELUARAN", kategori: "OPERASIONAL", deskripsi: "Beli Alat Kebersihan", nominal: "10000", saldo_berjalan: "15000", dicatat_oleh: userId }
          ]).onConflictDoNothing();
          console.log("Keuangan seeded.");
        }

        // Seed Ticketing (Laporan & Pengumuman)
        if (w1) {
          await db.insert(laporan).values([
            { nomor_tiket: "TKT-001", rt_id: rt1, dilaporkan_oleh: w1, judul: "Lampu Jalan Mati", deskripsi: "Lampu di gang anggrek mati sejak 2 hari lalu.", kategori: "FASILITAS", status: "OPEN" },
            { nomor_tiket: "TKT-002", rt_id: rt1, dilaporkan_oleh: w1, judul: "Saluran Air Mampet", deskripsi: "Saluran air di depan rumah warga blok A meluap.", kategori: "LINGKUNGAN", status: "PROSES", ditangani_oleh: userId }
          ]).onConflictDoNothing();
        }

        await db.insert(pengumuman).values([
          { rt_id: rt1, dibuat_oleh: userId, judul: "Kerja Bakti Rutin", isi: "Diberitahukan kepada seluruh warga RT 001 untuk mengikuti kerja bakti pada hari Minggu, 26 April 2026.", kategori: "KEGIATAN", is_pinned: true },
          { rt_id: rt1, dibuat_oleh: userId, judul: "Posyandu Balita", isi: "Jadwal posyandu balita bulan ini diadakan di Balai Warga jam 09.00 pagi.", kategori: "KESEHATAN", is_pinned: false }
        ]).onConflictDoNothing();
        console.log("Ticketing & Broadcast seeded.");
      }
    }

  console.log("Seeding complete.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
