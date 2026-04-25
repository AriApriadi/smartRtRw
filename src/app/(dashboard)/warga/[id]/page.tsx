import { redirect, notFound } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { warga, kartu_keluarga, rt } from "@/db/schema";
import { eq, or } from "drizzle-orm";
import Link from "next/link";
import { decrypt } from "@/lib/encryption";

export default async function WargaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  const { id } = await params;

  const result = await db
    .select({
      id: warga.id,
      nik: warga.nik,
      nama_lengkap: warga.nama_lengkap,
      tempat_lahir: warga.tempat_lahir,
      tanggal_lahir: warga.tanggal_lahir,
      jenis_kelamin: warga.jenis_kelamin,
      agama: warga.agama,
      pekerjaan: warga.pekerjaan,
      golongan_darah: warga.golongan_darah,
      status_perkawinan: warga.status_perkawinan,
      pendidikan_terakhir: warga.pendidikan_terakhir,
      kewarganegaraan: warga.kewarganegaraan,
      hubungan_keluarga: warga.hubungan_keluarga,
      no_telepon: warga.no_telepon,
      status_domisili: warga.status_domisili,
      is_active: warga.is_active,
      created_at: warga.created_at,
      kk_nomor: kartu_keluarga.nomor_kk,
      kk_alamat: kartu_keluarga.alamat,
      kk_blok: kartu_keluarga.blok_nomor,
      warga_rt: warga.rt_id,
      kk_rt: kartu_keluarga.rt_id,
    })
    .from(warga)
    .leftJoin(kartu_keluarga, eq(kartu_keluarga.id, warga.kartu_keluarga_id))
    .where(eq(warga.id, id))
    .limit(1);

  if (result.length === 0) {
    notFound();
  }

  const w = result[0];
  const resolvedRtId = w.warga_rt || w.kk_rt;
  let rtDisplay = "—";
  if (resolvedRtId) {
    const rtData = await db.select({ nomor_rt: rt.nomor_rt }).from(rt).where(eq(rt.id, resolvedRtId)).limit(1);
    if (rtData.length > 0) rtDisplay = `RT ${rtData[0].nomor_rt}`;
  }

  let decryptedNik = "N/A";
  try { decryptedNik = decrypt(w.nik); } catch { decryptedNik = "Error"; }

  let decryptedKk = "N/A";
  try { if (w.kk_nomor) decryptedKk = decrypt(w.kk_nomor); } catch { decryptedKk = "Error"; }

  const initials = w.nama_lengkap.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();

  const isPermanent = w.status_domisili?.toLowerCase().includes("tetap");
  const statusBg = isPermanent ? "bg-primary-fixed text-on-primary-fixed" : "bg-secondary-container text-on-secondary-container";

  const InfoRow = ({ label, value, icon }: { label: string; value: string | null | undefined; icon: string }) => (
    <div className="flex items-start gap-4 py-4 border-b border-outline-variant/10 last:border-0">
      <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0 text-on-surface-variant">
        <span className="material-symbols-outlined text-lg">{icon}</span>
      </div>
      <div>
        <p className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-0.5">{label}</p>
        <p className="text-base font-medium text-on-surface">{value || "-"}</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/warga" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Detail Warga</h1>
          <p className="text-on-surface-variant text-sm">Data lengkap warga terdaftar di sistem.</p>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-primary-container/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
        
        <div className="flex flex-col sm:flex-row items-start gap-6 relative z-10">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-primary-container text-on-primary flex items-center justify-center font-bold text-2xl shrink-0 shadow-lg shadow-primary/20">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold text-on-surface mb-1">{w.nama_lengkap}</h2>
            <p className="text-on-surface-variant text-sm font-mono mb-3">{decryptedNik}</p>
            <div className="flex flex-wrap gap-2">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${statusBg}`}>
                {w.status_domisili}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-surface-container-highest text-on-surface">
                {w.hubungan_keluarga}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary-container text-on-primary-container">
                <span className="material-symbols-outlined text-[14px]">map</span>
                {rtDisplay}
              </span>
              {w.is_active ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-tertiary-container text-on-tertiary-container">
                  <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                  Aktif
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-error-container text-on-error-container">
                  <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                  Tidak Aktif
                </span>
              )}
            </div>
          </div>
          <Link href={`/warga/${id}/edit`} className="flex items-center gap-2 bg-surface-container-highest text-on-surface px-5 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors shrink-0">
            <span className="material-symbols-outlined text-sm">edit</span>
            Edit Data
          </Link>
        </div>
      </div>

      {/* Data Sections */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Personal Info */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined">person</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">Data Pribadi</h3>
          </div>
          <InfoRow label="Tempat Lahir" value={w.tempat_lahir} icon="location_on" />
          <InfoRow label="Tanggal Lahir" value={w.tanggal_lahir ? new Date(w.tanggal_lahir).toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' }) : null} icon="cake" />
          <InfoRow label="Jenis Kelamin" value={w.jenis_kelamin === "L" ? "Laki-laki" : "Perempuan"} icon="wc" />
          <InfoRow label="Agama" value={w.agama} icon="church" />
          <InfoRow label="Status Perkawinan" value={w.status_perkawinan} icon="favorite" />
          <InfoRow label="Golongan Darah" value={w.golongan_darah} icon="bloodtype" />
        </div>

        {/* Administrative Info */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined">badge</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">Data Administrasi</h3>
          </div>
          <InfoRow label="Pekerjaan" value={w.pekerjaan} icon="work" />
          <InfoRow label="Pendidikan Terakhir" value={w.pendidikan_terakhir} icon="school" />
          <InfoRow label="Kewarganegaraan" value={w.kewarganegaraan} icon="public" />
          <InfoRow label="Nomor KK" value={decryptedKk} icon="folder_shared" />
          <InfoRow label="Alamat KK" value={w.kk_alamat} icon="home" />
          <InfoRow label="Blok/Nomor" value={w.kk_blok} icon="pin_drop" />
        </div>
      </div>

      {/* Metadata */}
      <div className="bg-surface-container-low rounded-2xl px-6 py-4 flex items-center justify-between text-xs text-on-surface-variant">
        <span>Terdaftar sejak: {w.created_at?.toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        <span className="font-mono opacity-50">ID: {id}</span>
      </div>
    </div>
  );
}
