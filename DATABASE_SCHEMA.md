# Database Schema — SmartRT/RW
**Version:** 2.0 | **Date:** 2026-04-19 | **Engine:** PostgreSQL 15+ | **ORM:** Drizzle ORM

> Dokumen ini adalah implementasi teknis dari ERD yang didefinisikan di [PRD.md](./PRD.md) Section 7.

---

## 1. Daftar Tabel (16 Tabel + 4 View)

| # | Tabel | Modul | Deskripsi |
|---|-------|-------|-----------|
| 1 | `rw` | Hirarki | Data Rukun Warga |
| 2 | `rt` | Hirarki | Data Rukun Tetangga |
| 3 | `roles` | Auth | Definisi role (5 jenis) |
| 4 | `users` | Auth | Akun login & jurisdiksi |
| 5 | `kartu_keluarga` | Demografi | Data KK (induk) |
| 6 | `warga` | Demografi | Data individu warga |
| 7 | `log_status_domisili` | Demografi | Riwayat perubahan status domisili |
| 8 | `template_surat` | Persuratan | Template surat pengantar |
| 9 | `surat` | Persuratan | Pengajuan & tracking surat |
| 10 | `log_approval_surat` | Persuratan | Jejak persetujuan surat |
| 11 | `jenis_iuran` | Keuangan | Konfigurasi jenis iuran per RT |
| 12 | `tagihan` | Keuangan | Tagihan bulanan per KK |
| 13 | `pembayaran` | Keuangan | Catatan pembayaran iuran |
| 14 | `buku_kas` | Keuangan | Ledger pemasukan/pengeluaran |
| 15 | `laporan` | Ticketing | Tiket keluhan warga |
| 16 | `pengumuman` | Interaksi | Broadcast informasi RT/RW |
| 17 | `audit_log` | Sistem | Log audit perubahan data |

---

## 2. Definisi Tabel

---

### 2.1 Hirarki Wilayah

#### `rw`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK, DEFAULT gen_random_uuid() | |
| `nomor_rw` | `VARCHAR(5)` | NOT NULL, UNIQUE | Contoh: "005" |
| `nama` | `VARCHAR(100)` | NOT NULL | Label/nama RW |
| `kelurahan` | `VARCHAR(100)` | NOT NULL | |
| `kecamatan` | `VARCHAR(100)` | NOT NULL | |
| `kota` | `VARCHAR(100)` | NOT NULL | |
| `provinsi` | `VARCHAR(100)` | NOT NULL | |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

#### `rt`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `rw_id` | `UUID` | FK → rw.id, NOT NULL | |
| `nomor_rt` | `VARCHAR(5)` | NOT NULL | Contoh: "003" |
| `nama` | `VARCHAR(100)` | | Opsional |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

> **Unique constraint:** (`rw_id`, `nomor_rt`)

---

### 2.2 Autentikasi & RBAC

#### `roles`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `nama` | `VARCHAR(30)` | UNIQUE, NOT NULL | RW_SUPER_ADMIN, RT_ADMIN, BENDAHARA, WARGA, ADMIN_KELURAHAN |
| `deskripsi` | `VARCHAR(255)` | | |

#### `users`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `warga_id` | `UUID` | FK → warga.id, UNIQUE, NULLABLE | Link ke profil warga |
| `role_id` | `UUID` | FK → roles.id, NOT NULL | Role yang ditetapkan |
| `rt_id` | `UUID` | FK → rt.id, NULLABLE | Jurisdiksi RT (NULL = level RW/Kelurahan) |
| `username` | `VARCHAR(50)` | UNIQUE, NOT NULL | |
| `email` | `VARCHAR(255)` | UNIQUE | |
| `password_hash` | `VARCHAR(255)` | NOT NULL | bcrypt, cost ≥ 12 |
| `is_active` | `BOOLEAN` | DEFAULT TRUE | |
| `last_login_at` | `TIMESTAMPTZ` | | |
| `failed_login_attempts` | `INT` | DEFAULT 0 | Maks 5 per menit |
| `locked_until` | `TIMESTAMPTZ` | | Kunci akun sementara |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

---

### 2.3 Demografi & Kependudukan

#### `kartu_keluarga`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `nomor_kk` | `VARCHAR(128)` | UNIQUE, NOT NULL | 16 digit, **AES-256 encrypted** |
| `rt_id` | `UUID` | FK → rt.id, NOT NULL | KK terdaftar di RT mana |
| `kepala_keluarga_id` | `UUID` | FK → warga.id, NULLABLE | Diisi setelah anggota pertama ditambahkan |
| `alamat` | `TEXT` | NOT NULL | Alamat lengkap |
| `blok_nomor` | `VARCHAR(50)` | | Blok dan nomor rumah |
| `kode_pos` | `VARCHAR(10)` | | |
| `is_active` | `BOOLEAN` | DEFAULT TRUE | Soft-delete flag |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

#### `warga`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `kartu_keluarga_id` | `UUID` | FK → kartu_keluarga.id, NOT NULL | Relasi ke KK (many-to-one) |
| `nik` | `VARCHAR(128)` | UNIQUE, NOT NULL | 16 digit, **AES-256 encrypted** |
| `nama_lengkap` | `VARCHAR(255)` | NOT NULL | |
| `tempat_lahir` | `VARCHAR(100)` | NOT NULL | |
| `tanggal_lahir` | `DATE` | NOT NULL | Basis kalkulasi segmentasi usia |
| `jenis_kelamin` | `VARCHAR(1)` | CHECK IN ('L','P'), NOT NULL | L = Laki-laki, P = Perempuan |
| `agama` | `VARCHAR(20)` | NOT NULL | Islam, Kristen, Katolik, Hindu, Buddha, Konghucu |
| `pekerjaan` | `VARCHAR(100)` | | |
| `golongan_darah` | `VARCHAR(3)` | CHECK IN ('A','B','AB','O','-') | |
| `status_perkawinan` | `VARCHAR(20)` | NOT NULL | BELUM_KAWIN, KAWIN, CERAI_HIDUP, CERAI_MATI |
| `pendidikan_terakhir` | `VARCHAR(30)` | | SD, SMP, SMA, D3, S1, S2, S3 |
| `kewarganegaraan` | `VARCHAR(5)` | DEFAULT 'WNI' | WNI / WNA |
| `hubungan_keluarga` | `VARCHAR(30)` | NOT NULL | KEPALA_KELUARGA, ISTRI, ANAK, ORANG_TUA, LAINNYA |
| `no_telepon` | `VARCHAR(128)` | | **AES-256 encrypted** |
| `status_domisili` | `VARCHAR(20)` | DEFAULT 'TETAP', NOT NULL | TETAP, SEMENTARA, KONTRAK, PINDAH, MENINGGAL |
| `is_active` | `BOOLEAN` | DEFAULT TRUE | FALSE saat PINDAH/MENINGGAL |
| `foto_url` | `VARCHAR(500)` | | Path foto profil |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

> **Index:** `idx_warga_tanggal_lahir` pada `tanggal_lahir` — untuk query segmentasi.  
> **Index:** `idx_warga_status_domisili` pada `status_domisili` — untuk filter warga aktif.

#### `log_status_domisili`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `warga_id` | `UUID` | FK → warga.id, NOT NULL | |
| `status_lama` | `VARCHAR(20)` | NOT NULL | |
| `status_baru` | `VARCHAR(20)` | NOT NULL | |
| `diubah_oleh` | `UUID` | FK → users.id, NOT NULL | |
| `catatan` | `TEXT` | | Alasan perubahan |
| `diubah_pada` | `TIMESTAMPTZ` | DEFAULT NOW() | |

---

### 2.4 Persuratan

#### `template_surat`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `kode` | `VARCHAR(10)` | UNIQUE, NOT NULL | SKD, SKCK, SKTM, KTP |
| `nama` | `VARCHAR(100)` | NOT NULL | "Surat Keterangan Domisili" |
| `body_template` | `TEXT` | NOT NULL | HTML dengan placeholder `{{nama_lengkap}}`, `{{nik}}`, dll |
| `masa_berlaku_hari` | `INT` | DEFAULT 30 | |
| `is_active` | `BOOLEAN` | DEFAULT TRUE | |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

#### `surat`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `nomor_surat` | `VARCHAR(50)` | UNIQUE | Format: `SKD/001/IV/2026` |
| `template_id` | `UUID` | FK → template_surat.id, NOT NULL | |
| `warga_id` | `UUID` | FK → warga.id, NOT NULL | Pemohon |
| `rt_id` | `UUID` | FK → rt.id, NOT NULL | RT asal |
| `keperluan` | `TEXT` | | Tujuan pengajuan |
| `status` | `VARCHAR(30)` | NOT NULL, DEFAULT 'DRAFT' | DRAFT, TUNGGU_RT, DISETUJUI_RT, TUNGGU_RW, DISETUJUI_RW, SELESAI, DITOLAK |
| `qr_token` | `UUID` | UNIQUE | Token untuk URL verifikasi publik |
| `rendered_body` | `TEXT` | | Isi surat final (HTML) |
| `diterbitkan_pada` | `TIMESTAMPTZ` | | Tanggal surat selesai |
| `berlaku_sampai` | `TIMESTAMPTZ` | | Batas berlaku surat |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

#### `log_approval_surat`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `surat_id` | `UUID` | FK → surat.id, NOT NULL | |
| `aksi` | `VARCHAR(20)` | NOT NULL | APPROVE, REJECT, SUBMIT, COMPLETE |
| `dari_status` | `VARCHAR(30)` | NOT NULL | |
| `ke_status` | `VARCHAR(30)` | NOT NULL | |
| `dilakukan_oleh` | `UUID` | FK → users.id, NOT NULL | |
| `catatan` | `TEXT` | | Alasan approval/penolakan |
| `dilakukan_pada` | `TIMESTAMPTZ` | DEFAULT NOW() | |

---

### 2.5 Keuangan & Iuran

#### `jenis_iuran`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `rt_id` | `UUID` | FK → rt.id, NOT NULL | Konfigurasi per RT |
| `nama` | `VARCHAR(50)` | NOT NULL | "Keamanan", "Kebersihan", "Dana Sosial" |
| `nominal` | `DECIMAL(12,2)` | NOT NULL | Nominal per KK per bulan |
| `is_active` | `BOOLEAN` | DEFAULT TRUE | |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

#### `tagihan`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `kartu_keluarga_id` | `UUID` | FK → kartu_keluarga.id, NOT NULL | |
| `jenis_iuran_id` | `UUID` | FK → jenis_iuran.id, NOT NULL | |
| `bulan_tagihan` | `DATE` | NOT NULL | Hari pertama bulan (2026-04-01) |
| `nominal` | `DECIMAL(12,2)` | NOT NULL | |
| `status` | `VARCHAR(15)` | DEFAULT 'BELUM_BAYAR' | BELUM_BAYAR, LUNAS, SEBAGIAN, TUNGGAKAN |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

> **Unique constraint:** (`kartu_keluarga_id`, `jenis_iuran_id`, `bulan_tagihan`)

#### `pembayaran`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `tagihan_id` | `UUID` | FK → tagihan.id, NOT NULL | |
| `jumlah_bayar` | `DECIMAL(12,2)` | NOT NULL | |
| `tanggal_bayar` | `DATE` | NOT NULL | |
| `metode` | `VARCHAR(20)` | DEFAULT 'TUNAI' | TUNAI, TRANSFER, E_WALLET |
| `diterima_oleh` | `UUID` | FK → users.id, NOT NULL | Bendahara/Admin |
| `catatan` | `VARCHAR(255)` | | |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

#### `buku_kas`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `rt_id` | `UUID` | FK → rt.id, NOT NULL | |
| `tanggal_transaksi` | `DATE` | NOT NULL | |
| `tipe` | `VARCHAR(12)` | NOT NULL | PEMASUKAN, PENGELUARAN |
| `kategori` | `VARCHAR(30)` | NOT NULL | IURAN, DONASI, BANTUAN, INFRASTRUKTUR, ACARA, ADMIN, DARURAT, LAINNYA |
| `deskripsi` | `VARCHAR(255)` | NOT NULL | |
| `nominal` | `DECIMAL(12,2)` | NOT NULL | Selalu positif |
| `saldo_berjalan` | `DECIMAL(12,2)` | NOT NULL | Saldo setelah transaksi ini |
| `referensi_id` | `UUID` | | Opsional FK ke pembayaran |
| `lampiran_path` | `VARCHAR(500)` | | Path file kwitansi (JPG/PNG/PDF, maks 5 MB) |
| `dicatat_oleh` | `UUID` | FK → users.id, NOT NULL | |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

---

### 2.6 Ticketing & Interaksi

#### `laporan`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `nomor_tiket` | `VARCHAR(20)` | UNIQUE, NOT NULL | Auto: `TKT-20260419-001` |
| `rt_id` | `UUID` | FK → rt.id, NOT NULL | |
| `dilaporkan_oleh` | `UUID` | FK → warga.id, NOT NULL | |
| `judul` | `VARCHAR(200)` | NOT NULL | |
| `deskripsi` | `TEXT` | NOT NULL | |
| `kategori` | `VARCHAR(30)` | NOT NULL | INFRASTRUKTUR, KEAMANAN, KEBERSIHAN, LAINNYA |
| `status` | `VARCHAR(20)` | DEFAULT 'OPEN' | OPEN, IN_PROGRESS, RESOLVED, CLOSED, OVERDUE |
| `ditangani_oleh` | `UUID` | FK → users.id, NULLABLE | Admin RT yang menangani |
| `foto_url` | `VARCHAR(500)` | | Lampiran foto |
| `catatan_resolusi` | `TEXT` | | Diisi saat resolved |
| `diselesaikan_pada` | `TIMESTAMPTZ` | | |
| `batas_sla` | `TIMESTAMPTZ` | | created_at + 7 hari |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

#### `pengumuman`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `rt_id` | `UUID` | FK → rt.id, NULLABLE | NULL = broadcast ke semua RT |
| `dibuat_oleh` | `UUID` | FK → users.id, NOT NULL | |
| `judul` | `VARCHAR(200)` | NOT NULL | |
| `isi` | `TEXT` | NOT NULL | Rich text / HTML |
| `kategori` | `VARCHAR(30)` | NOT NULL | KERJA_BAKTI, RAPAT, UMUM |
| `is_pinned` | `BOOLEAN` | DEFAULT FALSE | |
| `tayang_pada` | `TIMESTAMPTZ` | DEFAULT NOW() | Jadwal publikasi |
| `kadaluarsa_pada` | `TIMESTAMPTZ` | | Opsional |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |
| `updated_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

---

### 2.7 Audit

#### `audit_log`

| Kolom | Tipe | Constraint | Keterangan |
|-------|------|------------|------------|
| `id` | `UUID` | PK | |
| `user_id` | `UUID` | FK → users.id, NULLABLE | NULL untuk aksi sistem |
| `aksi` | `VARCHAR(20)` | NOT NULL | CREATE, UPDATE, DELETE, LOGIN, LOGOUT |
| `tipe_entitas` | `VARCHAR(50)` | NOT NULL | Nama tabel: "warga", "surat", dll |
| `entitas_id` | `UUID` | | ID record |
| `nilai_lama` | `JSONB` | | State sebelumnya |
| `nilai_baru` | `JSONB` | | State baru |
| `ip_address` | `VARCHAR(45)` | | |
| `created_at` | `TIMESTAMPTZ` | DEFAULT NOW() | |

> **Index:** `idx_audit_entitas` pada (`tipe_entitas`, `entitas_id`)  
> **Index:** `idx_audit_user` pada (`user_id`, `created_at`)

---

## 3. Ringkasan Relasi

| Relasi | Tipe | Keterangan |
|--------|------|------------|
| RW → RT | One-to-Many | 1 RW memiliki banyak RT |
| RT → KartuKeluarga | One-to-Many | 1 RT memiliki banyak KK |
| KartuKeluarga → Warga | One-to-Many | 1 KK memiliki banyak anggota |
| Warga → Users | One-to-One | 1 warga maksimal punya 1 akun |
| Users → Roles | Many-to-One | Setiap user punya 1 role |
| KartuKeluarga → Tagihan | One-to-Many | Iuran ditagihkan per KK |
| Tagihan → Pembayaran | One-to-Many | Mendukung pembayaran sebagian |
| Warga → Surat | One-to-Many | Warga bisa ajukan banyak surat |
| Warga → Laporan | One-to-Many | Warga bisa buat banyak laporan |
| Surat → LogApprovalSurat | One-to-Many | Jejak setiap aksi approval |
| Warga → LogStatusDomisili | One-to-Many | Riwayat perubahan status |

---

## 4. Strategi Enkripsi

| Kolom | Tabel | Algoritma |
|-------|-------|-----------|
| `nik` | `warga` | AES-256-CBC |
| `no_telepon` | `warga` | AES-256-CBC |
| `nomor_kk` | `kartu_keluarga` | AES-256-CBC |

- Enkripsi/dekripsi dilakukan di **application layer** (bukan database level).
- Kunci disimpan di **environment variable** (`ENCRYPTION_KEY`), tidak pernah masuk source control.
- Kolom encrypted menggunakan `VARCHAR(128)` untuk menampung ciphertext.
- Untuk pencarian berdasarkan NIK, gunakan **blind index pattern** (hash terpisah untuk lookup).

---

## 5. View Segmentasi (Virtual)

```sql
-- Warga aktif saja
CREATE VIEW v_warga_aktif AS
SELECT w.*, kk.nomor_kk, rt.nomor_rt, rw.nomor_rw
FROM warga w
JOIN kartu_keluarga kk ON w.kartu_keluarga_id = kk.id
JOIN rt ON kk.rt_id = rt.id
JOIN rw ON rt.rw_id = rw.id
WHERE w.is_active = TRUE AND w.status_domisili NOT IN ('PINDAH', 'MENINGGAL');

-- Segmentasi usia
CREATE VIEW v_segmentasi_warga AS
SELECT
    w.id, w.nama_lengkap, w.tanggal_lahir, w.jenis_kelamin,
    EXTRACT(YEAR FROM AGE(CURRENT_DATE, w.tanggal_lahir)) AS usia,
    CASE
        WHEN EXTRACT(YEAR FROM AGE(CURRENT_DATE, w.tanggal_lahir)) <= 5 THEN 'BALITA'
        WHEN EXTRACT(YEAR FROM AGE(CURRENT_DATE, w.tanggal_lahir)) BETWEEN 6 AND 17 THEN 'ANAK'
        WHEN EXTRACT(YEAR FROM AGE(CURRENT_DATE, w.tanggal_lahir)) BETWEEN 18 AND 59 THEN 'DEWASA'
        ELSE 'LANSIA'
    END AS segmen,
    kk.rt_id
FROM warga w
JOIN kartu_keluarga kk ON w.kartu_keluarga_id = kk.id
WHERE w.is_active = TRUE;

-- Eligible Posyandu (Balita + Lansia)
CREATE VIEW v_posyandu AS
SELECT * FROM v_segmentasi_warga WHERE segmen IN ('BALITA', 'LANSIA');

-- Calon pemilih pemula
CREATE VIEW v_pemilih_pemula AS
SELECT w.id, w.nama_lengkap, w.tanggal_lahir, w.status_perkawinan,
    EXTRACT(YEAR FROM AGE(CURRENT_DATE, w.tanggal_lahir)) AS usia
FROM warga w
WHERE w.is_active = TRUE
  AND EXTRACT(YEAR FROM AGE(CURRENT_DATE, w.tanggal_lahir)) = 17
  AND w.status_perkawinan = 'BELUM_KAWIN';
```

---

## 6. Seed Data

```sql
-- Roles (5 role sesuai PRD Section 2)
INSERT INTO roles (id, nama, deskripsi) VALUES
    (gen_random_uuid(), 'RW_SUPER_ADMIN', 'Akses penuh lintas semua RT dan laporan global'),
    (gen_random_uuid(), 'RT_ADMIN', 'Baca/tulis data warga dalam lingkup RT-nya'),
    (gen_random_uuid(), 'BENDAHARA', 'Akses eksklusif ke modul keuangan RT-nya'),
    (gen_random_uuid(), 'WARGA', 'Profil read-only, ajukan surat, lihat tagihan'),
    (gen_random_uuid(), 'ADMIN_KELURAHAN', 'Validasi QR Code surat dan akses statistik makro');

-- Template Surat
INSERT INTO template_surat (id, kode, nama, body_template, masa_berlaku_hari) VALUES
    (gen_random_uuid(), 'KTP', 'Surat Pengantar KTP',
     'Yang bertanda tangan di bawah ini, Ketua RT {{nomor_rt}} RW {{nomor_rw}}, menerangkan bahwa: Nama: {{nama_lengkap}}, NIK: {{nik}}, Alamat: {{alamat}}... adalah benar warga kami yang bermaksud mengurus KTP.', 30),
    (gen_random_uuid(), 'SKCK', 'Surat Pengantar SKCK',
     'Menerangkan bahwa: Nama: {{nama_lengkap}}, NIK: {{nik}}... adalah benar warga kami yang berkelakuan baik dan bermaksud mengurus SKCK.', 30),
    (gen_random_uuid(), 'SKTM', 'Surat Keterangan Tidak Mampu',
     'Menerangkan bahwa: Nama: {{nama_lengkap}}, NIK: {{nik}}... adalah benar warga kami yang tergolong keluarga tidak mampu.', 30),
    (gen_random_uuid(), 'SKD', 'Surat Keterangan Domisili',
     'Menerangkan bahwa: Nama: {{nama_lengkap}}, NIK: {{nik}}... adalah benar berdomisili di {{alamat}}.', 30);
```

---

## 7. Urutan Migrasi

| Urutan | Tabel | Dependensi |
|--------|-------|------------|
| 1 | `rw` | — |
| 2 | `rt` | rw |
| 3 | `roles` | — |
| 4 | `kartu_keluarga` | rt (kepala_keluarga_id ditambahkan kemudian) |
| 5 | `warga` | kartu_keluarga |
| 6 | `users` | warga, roles, rt |
| 7 | `log_status_domisili` | warga, users |
| 8 | `template_surat` | — |
| 9 | `surat` | template_surat, warga, rt |
| 10 | `log_approval_surat` | surat, users |
| 11 | `jenis_iuran` | rt |
| 12 | `tagihan` | kartu_keluarga, jenis_iuran |
| 13 | `pembayaran` | tagihan, users |
| 14 | `buku_kas` | rt, users |
| 15 | `laporan` | rt, warga, users |
| 16 | `pengumuman` | rt, users |
| 17 | `audit_log` | users |

---

> **Total:** 17 Tabel + 4 View | Sepenuhnya sinkron dengan [PRD.md](./PRD.md) Section 7.
