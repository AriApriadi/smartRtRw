# SmartRT/RW Local Setup + Akun Login Demo

Dokumen ini menjelaskan cara instalasi dan menjalankan project SmartRT/RW di lokal, termasuk pembuatan akun login demo.

## 1. Prasyarat

- Windows 10/11
- Node.js 20 atau lebih baru
- npm 10 atau lebih baru
- Docker Desktop
- Git

Cek versi cepat:

```powershell
node -v
npm -v
docker -v
```

## 2. Clone dan Install Dependency

```powershell
git clone <url-repo-anda> smartRtRw
cd smartRtRw
npm install
```

## 3. Konfigurasi Environment

Buat file .env di root project:

```env
DATABASE_URL=postgresql://smartrtrw:smartrtrw_secret@localhost:5432/smartrtrw
BETTER_AUTH_SECRET=ganti_dengan_secret_minimal_32_karakter
BETTER_AUTH_URL=http://localhost:3000
ENCRYPTION_KEY=12345678901234567890123456789012
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Catatan penting:

- ENCRYPTION_KEY harus 32 karakter.
- BETTER_AUTH_SECRET disarankan random panjang (>= 32 karakter).

## 4. Jalankan Database PostgreSQL

Project sudah menyediakan docker-compose untuk PostgreSQL.

Data konfigurasi DB yang dipakai di project ini:

```txt
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smartrtrw
DB_USER=smartrtrw
DB_PASSWORD=smartrtrw_secret
DATABASE_URL=postgresql://smartrtrw:smartrtrw_secret@localhost:5432/smartrtrw
```

Konfigurasi di atas berasal dari docker-compose:

- POSTGRES_DB: smartrtrw
- POSTGRES_USER: smartrtrw
- POSTGRES_PASSWORD: smartrtrw_secret
- Port mapping: 5432:5432

Jika ingin akses DB via GUI (DBeaver/TablePlus/pgAdmin), gunakan:

- Host: localhost
- Port: 5432
- Database: smartrtrw
- Username: smartrtrw
- Password: smartrtrw_secret

```powershell
docker compose up -d
```

Cek container jalan:

```powershell
docker ps
```

## 5. Generate Tabel Database (Drizzle Push)

Karena project memakai Drizzle ORM, jalankan push schema ke database:

```powershell
npx drizzle-kit push
```

## 6. Seed Data Dasar (Roles, RW, RT, Template Surat)

File seed ada di src/db/seed.ts. Jalankan dengan tsx:

```powershell
npx tsx src/db/seed.ts
```

Jika tsx belum tersedia global, npx akan mengeksekusi paket tsx secara langsung.

## 7. Jalankan Aplikasi

```powershell
npm run dev
```

Buka browser:

- http://localhost:3000/login

## 8. Buat Akun Login Demo

Aplikasi saat ini tidak menyediakan akun default dari seed. Jadi akun login dibuat lewat endpoint Better Auth.

Jalankan perintah PowerShell berikut untuk membuat 5 akun demo:

```powershell
$base = "http://localhost:3000/api/auth/sign-up/email"

$users = @(
  @{ name = "RW Admin"; email = "rw.admin@local.test"; password = "Password123!" },
  @{ name = "RT Admin"; email = "rt.admin@local.test"; password = "Password123!" },
  @{ name = "Bendahara"; email = "bendahara@local.test"; password = "Password123!" },
  @{ name = "Warga"; email = "warga@local.test"; password = "Password123!" },
  @{ name = "Admin Kelurahan"; email = "kelurahan@local.test"; password = "Password123!" }
)

foreach ($u in $users) {
  Invoke-RestMethod -Method POST -Uri $base -ContentType "application/json" -Body ($u | ConvertTo-Json)
}
```

## 9. Mapping Role Akun Demo di Database

Setelah akun dibuat, role_id dan rt_id perlu diisi supaya sesuai role aplikasi.

Masuk ke psql dalam container:

```powershell
docker exec -it smartrtrw-db psql -U smartrtrw -d smartrtrw
```

Lalu jalankan SQL berikut:

```sql
UPDATE "user" u
SET role_id = r.id,
    rt_id = CASE
      WHEN r.nama IN ('RT_ADMIN', 'BENDAHARA', 'WARGA')
      THEN (SELECT id FROM rt WHERE nomor_rt = '001' LIMIT 1)
      ELSE NULL
    END
FROM roles r
WHERE (u.email = 'rw.admin@local.test' AND r.nama = 'RW_SUPER_ADMIN')
   OR (u.email = 'rt.admin@local.test' AND r.nama = 'RT_ADMIN')
   OR (u.email = 'bendahara@local.test' AND r.nama = 'BENDAHARA')
   OR (u.email = 'warga@local.test' AND r.nama = 'WARGA')
   OR (u.email = 'kelurahan@local.test' AND r.nama = 'ADMIN_KELURAHAN');
```

Verifikasi hasil:

```sql
SELECT u.email, r.nama AS role, u.rt_id
FROM "user" u
LEFT JOIN roles r ON r.id = u.role_id
ORDER BY u.email;
```

Ketik exit untuk keluar dari psql.

## 10. Daftar Akun Login Demo

Gunakan akun berikut di halaman login:

- rw.admin@local.test / Password123!
- rt.admin@local.test / Password123!
- bendahara@local.test / Password123!
- warga@local.test / Password123!
- kelurahan@local.test / Password123!

## 11. Troubleshooting Cepat

- Error koneksi database:
  - Pastikan docker compose up -d sudah jalan.
  - Pastikan DATABASE_URL sesuai user, password, port 5432.
- Login gagal:
  - Pastikan akun sudah dibuat di langkah 8.
  - Pastikan role mapping langkah 9 sudah dijalankan.
- Error schema/table tidak ada:
  - Jalankan ulang npx drizzle-kit push.

## 12. Stop Service

- Stop Next.js dev server: Ctrl + C di terminal npm run dev.
- Stop database container:

```powershell
docker compose down
```
