# PRD — Project Requirements Document

## 1. Overview
Aplikasi RT & RW adalah platform berbasis web yang dirancang untuk mendigitalisasi dan menyederhanakan proses administrasi, kependudukan, keuangan, dan pelaporan di tingkat lingkungan. Dengan skala lebih dari 500 Kartu Keluarga (KK), manajemen manual rentan terhadap hilangnya data, miskomunikasi, dan ketidakefisienan birokrasi. 

Tujuan utama dari aplikasi ini adalah menciptakan *Single Source of Truth* (satu sumber data valid) untuk demografi warga, mempercepat alur persetujuan surat pengantar (dari RT ke RW), memberikan transparansi keuangan lingkungan, serta menyediakan wadah pelaporan keluhan warga yang terstruktur. Platform ini ditujukan untuk digunakan oleh Ketua RT, Ketua RW, Bendahara, Admin Kelurahan, serta memberikan akses antarmuka bagi warga.

## 2. Requirements
- **Platform:** Aplikasi berbasis Web (Web-only) yang responsif untuk diakses melalui HP maupun Laptop.
- **Skala Data:** Mampu menampung dan memproses data berskala besar (Lebih dari 500 KK / ribuan individu) dengan konkurensi tinggi.
- **Hak Akses (Roles):** 
  - **Warga:** Mengajukan surat, melihat dasbor keuangan (read-only), membuat laporan keluhan, dan melihat data profil pribadi serta anggota KK sendiri.
  - **RT (Admin):** Memverifikasi data warga, menyetujui surat tahap 1, mencatat keuangan, merespons keluhan, dan membuat pengumuman untuk lingkup RT-nya.
  - **RW (Super Admin):** Menyetujui surat tahap 2, melihat rekapitulasi data demografi dan pelaporan skala RW, serta akses lintas RT.
  - **Bendahara:** Akses eksklusif ke modul keuangan (pencatatan iuran, buku kas) untuk lingkup RT-nya.
  - **Admin Kelurahan:** Memvalidasi surat menggunakan QR Code dan mengakses data statistik makro.
- **Pembayaran:** Pencatatan iuran dilakukan secara manual untuk transaksi uang tunai (Sistem hanya sebagai buku catatan/ledger, tidak ada integrasi *payment gateway*).
- **Alur Kerja (Workflow):** Proses persetujuan berjenjang secara sekuensial (Warga → RT → RW).

## 3. Core Features
- **Modul Demografi & Kependudukan (Master Data):**
  - **Manajemen KK & Warga:** Pencatatan (Tambah, Ubah, Hapus) data Kartu Keluarga sebagai data induk, dan Anggota Keluarga di dalamnya. Data individu mencakup: NIK, Nama Lengkap, Tempat/Tanggal Lahir, Jenis Kelamin, Agama, Pekerjaan, Golongan Darah, Status Perkawinan, Pendidikan Terakhir, Kewarganegaraan, dan Hubungan Keluarga (Kepala Keluarga/Istri/Anak/dll).
  - **Status Domisili:** Pelabelan status (Warga Tetap, Warga Sementara, Kontrak/Kos, Pindah, Meninggal) agar riwayat data terjaga tanpa dihapus permanen (*soft-delete*). Setiap perubahan status dicatat dalam log audit.
  - **Segmentasi Otomatis:** Dasbor untuk menyaring kelompok rentan atau target khusus seperti Balita (untuk Posyandu), Lansia, dan Pemilih Pemula (berdasarkan tanggal lahir). Data segmentasi dapat diekspor ke Excel/CSV.
- **Modul Administrasi & Persuratan (Birokrasi Digital):**
  - **Generator Surat:** Template otomatis untuk Surat Pengantar KTP, SKCK, SKTM, dan Keterangan Domisili. Data warga (Nama, NIK, Alamat) terisi otomatis dari modul kependudukan. Setiap surat memiliki nomor unik berformat `{JENIS}/{URUT}/{BULAN_ROMAWI}/{TAHUN}` (contoh: `SKD/001/IV/2026`).
  - **Approval Workflow:** Pelacakan status surat (Draft → Tunggu RT → Disetujui RT → Tunggu RW → Disetujui RW → Selesai). Setiap aksi persetujuan/penolakan dicatat lengkap (siapa, kapan, catatan) dalam log approval.
  - **Validasi QR Code:** Setiap surat yang disetujui akan dilampiri QR Code berisi URL verifikasi unik. Jika di-scan oleh Kelurahan, akan muncul validitas dokumen (Nomor Surat, Nama Warga [sebagian], Tanggal Terbit, Status). Halaman verifikasi **tidak** menampilkan NIK atau data sensitif lainnya. Surat memiliki masa berlaku (default: 30 hari).
- **Modul Keuangan & Iuran:**
  - **Tagihan Iuran Bulanan:** Sistem mendukung jenis iuran yang dapat dikonfigurasi (Keamanan, Kebersihan, Dana Sosial, dll) dengan nominal per KK per bulan. Tagihan otomatis digenerate setiap bulan dengan status pelacakan: Belum Bayar, Lunas, Sebagian, Tunggakan. Warga dapat melihat riwayat tagihan dan saldo terutang miliknya sendiri.
  - **Buku Kas Umum (Ledger):** Pencatatan uang masuk (iuran, donasi, bantuan pemerintah) dan uang keluar (infrastruktur, acara, administrasi, darurat) secara manual (tunai). Setiap transaksi mencatat: tanggal, deskripsi, kategori, nominal, saldo berjalan, dan siapa yang mencatat. Bukti kwitansi dapat dilampirkan (JPG/PNG/PDF, maks 5 MB).
  - **Dasbor Transparansi:** Halaman *Read-Only* (hanya baca) bagi warga untuk melihat ringkasan keuangan RT/RW (Total Pemasukan, Total Pengeluaran, Saldo, tingkat kolektibilitas iuran per bulan).
- **Modul Interaksi & Pelaporan (Ticketing):**
  - **Laporan Warga:** Warga dapat melaporkan infrastruktur rusak atau isu keamanan dengan: Judul, Deskripsi, Kategori (Infrastruktur/Keamanan/Kebersihan/Lainnya), dan lampiran foto (opsional). Status penanganan: *Open → In Progress → Resolved → Closed*. Tiket yang tidak ditindaklanjuti dalam 7 hari otomatis ditandai *Overdue*.
  - **Broadcast Pengumuman:** Fitur bagi RT/RW untuk mengirimkan informasi (Kerja Bakti, Rapat, Umum) ke laman dasbor warga. Pengumuman dapat di-pin (sticky) atau dijadwalkan tayang di masa depan.

## 4. User Flows

### Skenario 1: Warga Mengajukan Surat Pengantar SKCK
1. **Warga** login ke portal web, memilih menu "Buat Surat", memilih jenis "Pengantar SKCK", lalu mengirim pengajuan. Status surat: *Menunggu Persetujuan RT*.
2. **Ketua RT** menerima notifikasi/melihat di dasbor, mengecek detail pengajuan, lalu menekan tombol "Setujui". Status surat: *Menunggu Persetujuan RW*.
3. **Ketua RW** melihat pengajuan yang sudah diverifikasi RT, lalu menekan tombol "Setujui". Sistem otomatis membuat file PDF surat lengkap dengan Tanda Tangan Digital/QR Code. Status surat: *Selesai*.
4. **Warga** mengunduh surat tersebut dan mencetaknya.
5. **Admin Kelurahan** memindai QR Code di surat fisik milik warga untuk memverifikasi bahwa surat tersebut benar dikeluarkan oleh sistem RW yang diakui.

### Skenario 2: Bendahara Mencatat Iuran Bulanan
1. **Bendahara** login, membuka modul Keuangan, melihat daftar tagihan bulan berjalan.
2. Warga datang membayar iuran keamanan & kebersihan secara tunai. Bendahara memilih KK terkait, mencatat pembayaran, dan menandai tagihan sebagai *Lunas*.
3. Pembayaran otomatis tercatat di Buku Kas sebagai pemasukan dengan kategori "Iuran".
4. **Warga** dapat login dan melihat statusnya sudah *Lunas* di halaman "Tagihan Saya".
5. Seluruh warga dapat melihat ringkasan keuangan bulan ini di Dasbor Transparansi.

### Skenario 3: Warga Melaporkan Kerusakan Infrastruktur
1. **Warga** login, memilih "Buat Laporan", mengisi judul "Lampu Jalan Gang 5 Mati", memilih kategori "Infrastruktur", melampirkan foto, dan mengirim.
2. **Ketua RT** melihat tiket baru di dasbor, mengassign ke dirinya sendiri, dan mengubah status ke *In Progress*.
3. Setelah diperbaiki, RT menambahkan catatan resolusi dan mengubah status ke *Resolved*.
4. **Warga** pelapor menerima notifikasi bahwa laporannya telah ditangani.

## 5. Architecture
Aplikasi menggunakan arsitektur *Monolithic berbasis Server-Side Rendering* untuk kecepatan pengembangan dan kemudahan pemeliharaan. Klien (Browser) berinteraksi dengan Server Utama yang menangani logika bisnis (Persetujuan, Kalkulasi Demografi) dan berbicara langsung dengan Database PostgreSQL yang handal untuk integritas data.

```mermaid
sequenceDiagram
    participant W as Warga
    participant S as Sistem (Web)
    participant RT as Ketua RT
    participant RW as Ketua RW
    participant K as Admin Kelurahan

    W->>S: Login & Ajukan Surat Pengantar
    S-->>W: Tampilkan Status "Menunggu RT"
    S->>RT: Tampilkan notifikasi pengajuan baru
    RT->>S: Verifikasi & Setujui Surat
    S-->>W: Update Status "Menunggu RW"
    S->>RW: Tampilkan notifikasi persetujuan tahap akhir
    RW->>S: Setujui & Generate Surat
    S->>S: Buat PDF + QR Code Validasi
    S-->>W: Status "Selesai" (Surat siap diunduh)
    W->>K: Bawa surat cetak ke Kelurahan
    K->>S: Scan QR Code di surat fisik
    S-->>K: Tampilkan validitas data (Asli/Palsu)
```

## 6. Security & Data Privacy
Keamanan data warga menjadi prioritas utama mengingat platform mengelola data pribadi sensitif (NIK, KK).

- **Enkripsi Data Sensitif:** NIK, nomor KK, dan nomor telepon dienkripsi di level kolom database menggunakan AES-256-CBC. Kunci enkripsi disimpan di environment variable, tidak pernah masuk ke source control.
- **Isolasi Data Antar KK:** Warga dengan role "Warga" hanya dapat melihat NIK dan data pribadi anggota KK-nya sendiri. Tidak dapat mengakses data warga lain.
- **RBAC (Role-Based Access Control):** Diterapkan di level API endpoint dan UI. Setiap request divalidasi berdasarkan role dan jurisdiksi (RT mana yang dikelola).

| Role | Demografi | Persuratan | Keuangan | Ticketing | Pengumuman |
|------|-----------|------------|----------|-----------|------------|
| **RW (Super Admin)** | Baca semua RT | Approve level RW | Baca semua RT | Baca semua RT | Buat (semua RT) |
| **RT (Admin)** | Full CRUD (RT sendiri) | Approve level RT | Baca/Tulis (RT sendiri) | Kelola (RT sendiri) | Buat (RT sendiri) |
| **Bendahara** | Baca (RT sendiri) | Tidak ada akses | Full CRUD (RT sendiri) | Tidak ada akses | Tidak ada akses |
| **Warga** | Baca KK sendiri | Ajukan & lacak milik sendiri | Dasbor read-only | Ajukan & lacak milik sendiri | Baca saja |
| **Admin Kelurahan** | Statistik makro | Validasi QR | Tidak ada akses | Tidak ada akses | Tidak ada akses |

- **Hashing Password:** Menggunakan bcrypt dengan cost factor ≥ 12.
- **Rate Limiting:** Maksimal 5 percobaan login gagal per menit. Akun dikunci sementara setelah batas terlampaui.
- **Audit Log:** Setiap perubahan data (create, update, delete) dicatat lengkap: siapa, kapan, nilai lama, nilai baru, IP address.
- **HTTPS:** Seluruh komunikasi API wajib melalui HTTPS (TLS 1.2+).

## 7. Database Schema
Struktur data dirancang agar data kependudukan saling terhubung dengan riwayat persuratan, keuangan, dan pelaporan. Menggunakan PostgreSQL untuk memastikan integritas relasi dan skalabilitas data jangka panjang.

**Daftar Tabel (13 tabel):**
- `RW` & `RT`: Hirarki wilayah administratif.
- `Users` & `Roles`: Autentikasi dan hak akses.
- `KartuKeluarga`: Data induk keluarga, berelasi ke RT.
- `Warga`: Data individu lengkap, berelasi ke KK.
- `LogStatusDomisili`: Riwayat perubahan status domisili (audit trail).
- `TemplateSurat` & `Surat`: Template dan riwayat pengajuan surat.
- `LogApprovalSurat`: Jejak persetujuan/penolakan surat.
- `JenisIuran`, `Tagihan` & `Pembayaran`: Iuran bulanan dan pelacakan pembayaran.
- `BukuKas`: Buku kas umum (ledger pemasukan/pengeluaran).
- `Laporan`: Tiket keluhan warga.
- `Pengumuman`: Broadcast informasi dari RT/RW.
- `AuditLog`: Log audit seluruh perubahan data sistem.

```mermaid
erDiagram
    RW {
        uuid id PK
        string nomor_rw "Unik"
        string nama
        string kelurahan
        string kecamatan
        string kota
        string provinsi
    }

    RT {
        uuid id PK
        uuid rw_id FK "Relasi ke RW"
        string nomor_rt "Unik per RW"
        string nama
    }

    Roles {
        uuid id PK
        string nama "RW_SUPER_ADMIN, RT_ADMIN, BENDAHARA, WARGA, ADMIN_KELURAHAN"
    }

    Users {
        uuid id PK
        uuid warga_id FK "Relasi ke Warga (opsional)"
        uuid role_id FK "Relasi ke Roles"
        uuid rt_id FK "Jurisdiksi RT (null untuk RW level)"
        string username "Unik"
        string email "Unik"
        string password_hash "bcrypt cost >= 12"
        boolean is_active
        int failed_login_attempts
        datetime locked_until
    }

    KartuKeluarga {
        uuid id PK
        string nomor_kk "16 digit, ENCRYPTED, Unik"
        uuid rt_id FK "Relasi ke RT"
        uuid kepala_keluarga_id FK "Relasi ke Warga"
        string alamat
        string blok_nomor
        string kode_pos
        boolean is_active "Soft-delete flag"
    }

    Warga {
        uuid id PK
        uuid kartu_keluarga_id FK "Relasi ke KK"
        string nik "16 digit, ENCRYPTED, Unik"
        string nama_lengkap
        string tempat_lahir
        date tanggal_lahir "Untuk segmentasi usia"
        string jenis_kelamin "L / P"
        string agama
        string pekerjaan
        string golongan_darah "A, B, AB, O"
        string status_perkawinan "Belum Kawin, Kawin, Cerai Hidup, Cerai Mati"
        string pendidikan_terakhir "SD, SMP, SMA, D3, S1, S2, S3"
        string kewarganegaraan "WNI / WNA"
        string hubungan_keluarga "KEPALA_KELUARGA, ISTRI, ANAK, dll"
        string no_telepon "ENCRYPTED"
        string status_domisili "TETAP, SEMENTARA, KONTRAK, PINDAH, MENINGGAL"
        boolean is_active "false jika PINDAH/MENINGGAL"
    }

    LogStatusDomisili {
        uuid id PK
        uuid warga_id FK
        string status_lama
        string status_baru
        uuid diubah_oleh FK "Relasi ke Users"
        string catatan
        datetime diubah_pada
    }

    TemplateSurat {
        uuid id PK
        string kode "SKD, SKCK, SKTM, KTP"
        string nama "Nama lengkap jenis surat"
        text body_template "HTML dengan placeholder"
        int masa_berlaku_hari "Default 30"
        boolean is_active
    }

    Surat {
        uuid id PK
        string nomor_surat "Format: SKD/001/IV/2026, Unik"
        uuid template_id FK
        uuid warga_id FK "Pemohon"
        uuid rt_id FK
        string keperluan
        string status "DRAFT, TUNGGU_RT, DISETUJUI_RT, TUNGGU_RW, DISETUJUI_RW, SELESAI, DITOLAK"
        uuid qr_token "Token unik untuk URL verifikasi"
        text rendered_body "Isi surat final"
        datetime diterbitkan_pada
        datetime berlaku_sampai
    }

    LogApprovalSurat {
        uuid id PK
        uuid surat_id FK
        string aksi "APPROVE, REJECT, SUBMIT"
        string dari_status
        string ke_status
        uuid dilakukan_oleh FK "Relasi ke Users"
        string catatan
        datetime dilakukan_pada
    }

    JenisIuran {
        uuid id PK
        uuid rt_id FK
        string nama "Keamanan, Kebersihan, Dana Sosial"
        decimal nominal "Nominal per KK per bulan"
        boolean is_active
    }

    Tagihan {
        uuid id PK
        uuid kartu_keluarga_id FK
        uuid jenis_iuran_id FK
        date bulan_tagihan "Hari pertama bulan, misal 2026-04-01"
        decimal nominal
        string status "BELUM_BAYAR, LUNAS, SEBAGIAN, TUNGGAKAN"
    }

    Pembayaran {
        uuid id PK
        uuid tagihan_id FK
        decimal jumlah_bayar
        date tanggal_bayar
        string metode "TUNAI, TRANSFER, E_WALLET"
        uuid diterima_oleh FK "Relasi ke Users"
        string catatan
    }

    BukuKas {
        uuid id PK
        uuid rt_id FK
        date tanggal_transaksi
        string tipe "PEMASUKAN / PENGELUARAN"
        string kategori "IURAN, DONASI, BANTUAN, INFRASTRUKTUR, ACARA, ADMIN, DARURAT, LAINNYA"
        string deskripsi
        decimal nominal
        decimal saldo_berjalan
        string lampiran_path "Path file kwitansi (opsional)"
        uuid dicatat_oleh FK "Relasi ke Users"
    }

    Laporan {
        uuid id PK
        string nomor_tiket "Auto: TKT-20260419-001"
        uuid rt_id FK
        uuid dilaporkan_oleh FK "Relasi ke Warga"
        string judul
        text deskripsi
        string kategori "INFRASTRUKTUR, KEAMANAN, KEBERSIHAN, LAINNYA"
        string status "OPEN, IN_PROGRESS, RESOLVED, CLOSED, OVERDUE"
        uuid ditangani_oleh FK "Relasi ke Users (opsional)"
        string foto_url "Lampiran foto (opsional)"
        text catatan_resolusi
        datetime diselesaikan_pada
        datetime batas_sla "created_at + 7 hari"
    }

    Pengumuman {
        uuid id PK
        uuid rt_id FK "null = broadcast semua RT"
        uuid dibuat_oleh FK "Relasi ke Users"
        string judul
        text isi "Rich text / HTML"
        string kategori "KERJA_BAKTI, RAPAT, UMUM"
        boolean is_pinned
        datetime tayang_pada "Jadwal publikasi"
        datetime kadaluarsa_pada
    }

    AuditLog {
        uuid id PK
        uuid user_id FK
        string aksi "CREATE, UPDATE, DELETE, LOGIN, LOGOUT"
        string tipe_entitas "Nama tabel"
        uuid entitas_id
        jsonb nilai_lama
        jsonb nilai_baru
        string ip_address
    }

    RW ||--o{ RT : "memiliki"
    RT ||--o{ KartuKeluarga : "terdaftar di"
    RT ||--o{ JenisIuran : "mengonfigurasi"
    RT ||--o{ BukuKas : "mencatat"
    RT ||--o{ Laporan : "menerima"
    RT ||--o{ Pengumuman : "mempublikasi"
    KartuKeluarga ||--o{ Warga : "mencakup"
    KartuKeluarga ||--o{ Tagihan : "ditagihkan"
    Warga ||--o{ Surat : "mengajukan"
    Warga ||--o{ Laporan : "melaporkan"
    Warga ||--o{ LogStatusDomisili : "riwayat status"
    Tagihan ||--o{ Pembayaran : "dibayar dengan"
    Surat ||--o{ LogApprovalSurat : "jejak approval"
    TemplateSurat ||--o{ Surat : "digunakan oleh"
    Roles ||--o{ Users : "dimiliki oleh"
    Users ||--o| Warga : "terkait dengan"
```

## 8. Tech Stack
Mengingat kompleksitas platform berbasis web ini, teknologi yang digunakan dipilih untuk menjamin antarmuka yang modern, stabil, dan proses pendataan yang cepat dengan basis data yang robust.
- **Frontend & Backend (Fullstack Framework):** **Next.js** — Memungkinkan pembuatan antarmuka pengguna *(Frontend)* yang cepat sekaligus penanganan logika server *(Backend)* dalam satu basis kode yang efisien.
- **Styling & UI Component:** **Tailwind CSS & shadcn/ui** — Membantu membuat tampilan modern, bersih, dan konsisten (seperti tombol, form, tabel data) secara sangat cepat.
- **Database:** **PostgreSQL** — Database relasional yang robust, terbuka, dan teruji untuk menangani skala data besar, relasi kompleks, serta memastikan integritas data (*ACID compliance*) untuk kebutuhan *Single Source of Truth*.
- **ORM (Object Relational Mapping):** **Drizzle ORM** — Bertindak sebagai jembatan untuk menghubungkan Next.js ke database PostgreSQL secara aman dengan performa tinggi dan *type-safety*.
- **Authentication:** **Better Auth** — Digunakan untuk manajemen sistem Login/Logout yang aman, serta pengaturan Hak Akses (Warga vs RT vs RW) agar data sensitif tidak bocor.

## 9. MVP Roadmap
Pengembangan aplikasi akan dilakukan secara bertahap untuk memastikan nilai bisnis tersampaikan segera dengan risiko teknis yang terkelola.

### Phase 1: Core Foundation (Prioritas Utama)
Fokus pada digitalisasi data induk dan birokrasi paling dasar untuk menggantikan buku catatan manual.
- **Modul Kependudukan (Master Data):**
  - Implementasi CRUD (Create, Read, Update, Delete) untuk data Kartu Keluarga dan Anggota Warga.
  - Validasi NIK ganda dan integritas data dasar.
  - Segmentasi otomatis (Balita, Lansia, Pemilih Pemula).
- **Sistem Autentikasi & RBAC:**
  - Login/Logout dengan Better Auth.
  - Implementasi 5 roles (RW, RT, Bendahara, Warga, Admin Kelurahan) dengan isolasi data per jurisdiksi.
- **Sistem Persuratan Dasar:**
  - Alur pengajuan surat (Warga → RT → RW) dengan log approval.
  - Generate PDF surat dengan QR Code untuk validasi.
  - Halaman publik verifikasi QR Code.
- **Keuangan Ledger Sederhana:**
  - Pencatatan arus kas masuk dan keluar (Pemasukan/Pengeluaran).
  - Dasbor transparansi saldo kas terkini (read-only untuk warga).

### Phase 2: Engagement & Automation (Pengembangan Lanjutan)
- **Tagihan Iuran Otomatis:** Generate tagihan bulanan per KK, pelacakan status pembayaran.
- **Modul Pelaporan (Ticketing):** Fitur laporan warga dengan SLA tracking dan status penanganan.
- **Broadcast Pengumuman:** Pengumuman dari RT/RW ke dasbor warga dengan fitur pin & jadwal.
- **Notifikasi Real-time:** WhatsApp Gateway atau Email untuk notifikasi status surat dan tiket.
- **Analitik Lanjutan:** Grafik demografi (piramida penduduk), laporan keuangan ekspor (Excel/PDF).