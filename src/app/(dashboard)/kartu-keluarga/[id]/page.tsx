import { redirect, notFound } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { warga, kartu_keluarga, rt } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { decrypt } from "@/lib/encryption";

export default async function KKDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const { id } = await params;

  // Fetch KK data
  const kkResult = await db
    .select({
      id: kartu_keluarga.id,
      nomor_kk: kartu_keluarga.nomor_kk,
      alamat: kartu_keluarga.alamat,
      blok_nomor: kartu_keluarga.blok_nomor,
      is_active: kartu_keluarga.is_active,
      created_at: kartu_keluarga.created_at,
      rt_nomor: rt.nomor_rt,
    })
    .from(kartu_keluarga)
    .leftJoin(rt, eq(kartu_keluarga.rt_id, rt.id))
    .where(eq(kartu_keluarga.id, id))
    .limit(1);

  if (kkResult.length === 0) notFound();
  const kk = kkResult[0];

  let decryptedKk = "N/A";
  try { decryptedKk = decrypt(kk.nomor_kk); } catch { decryptedKk = "Error"; }

  // Fetch all warga in this KK
  const anggota = await db
    .select({
      id: warga.id,
      nama_lengkap: warga.nama_lengkap,
      jenis_kelamin: warga.jenis_kelamin,
      tanggal_lahir: warga.tanggal_lahir,
      hubungan_keluarga: warga.hubungan_keluarga,
      status_domisili: warga.status_domisili,
      is_active: warga.is_active,
    })
    .from(warga)
    .where(eq(warga.kartu_keluarga_id, id));

  const kepala = anggota.find(a => a.hubungan_keluarga === "KEPALA KELUARGA");

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/kartu-keluarga" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Detail Kartu Keluarga</h1>
          <p className="text-on-surface-variant text-sm">Informasi KK dan daftar anggota keluarga yang terdaftar.</p>
        </div>
      </div>

      {/* KK Info Card */}
      <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-secondary-container/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-secondary-container text-on-secondary flex items-center justify-center shrink-0 shadow-lg shadow-secondary/20">
              <span className="material-symbols-outlined text-3xl">family_home</span>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold text-on-surface mb-1">Keluarga {kepala?.nama_lengkap || "—"}</h2>
              <p className="text-on-surface-variant text-sm font-mono mb-3">{decryptedKk}</p>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary-container text-on-primary-container">
                  <span className="material-symbols-outlined text-sm">group</span>
                  {anggota.length} Anggota
                </span>
                {kk.is_active ? (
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
            <Link href={`/kartu-keluarga/${id}/edit`} className="flex items-center gap-2 bg-surface-container-highest text-on-surface px-5 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors shrink-0">
              <span className="material-symbols-outlined text-sm">edit</span>
              Edit KK
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-outline-variant/15">
            <div className="p-4 bg-surface-container-low/50 rounded-2xl">
              <p className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-1">Alamat</p>
              <p className="text-sm font-semibold text-on-surface">{kk.alamat}</p>
            </div>
            <div className="p-4 bg-surface-container-low/50 rounded-2xl">
              <p className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-1">Blok / Nomor</p>
              <p className="text-sm font-semibold text-on-surface">{kk.blok_nomor || "—"}</p>
            </div>
            <div className="p-4 bg-surface-container-low/50 rounded-2xl">
              <p className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-1">Wilayah RT</p>
              <p className="text-sm font-semibold text-on-surface">{kk.rt_nomor ? `RT ${kk.rt_nomor}` : "—"}</p>
            </div>
            <div className="p-4 bg-surface-container-low/50 rounded-2xl sm:col-span-3">
              <p className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-1">Terdaftar Sejak</p>
              <p className="text-sm font-semibold text-on-surface">{kk.created_at?.toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Anggota Keluarga */}
      <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/15 overflow-hidden">
        <div className="p-6 border-b border-outline-variant/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined">groups</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-on-surface">Anggota Keluarga</h3>
              <p className="text-sm text-on-surface-variant">{anggota.length} orang terdaftar dalam KK ini</p>
            </div>
          </div>
          <Link href={`/warga/baru?kk=${id}`} className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity shrink-0">
            <span className="material-symbols-outlined text-sm">person_add</span>
            Tambah Anggota
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider font-semibold">
                <th className="p-4">Nama</th>
                <th className="p-4 hidden sm:table-cell">Hubungan</th>
                <th className="p-4 hidden md:table-cell">L/P</th>
                <th className="p-4 hidden md:table-cell">Tanggal Lahir</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-outline-variant/10">
              {anggota.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-on-surface-variant">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-4xl opacity-50">group_off</span>
                      <p>Belum ada anggota terdaftar di KK ini.</p>
                      <Link href={`/warga/baru?kk=${id}`} className="mt-2 text-primary font-semibold text-sm hover:underline">+ Tambah Anggota Pertama</Link>
                    </div>
                  </td>
                </tr>
              ) : (
                anggota.map((a) => {
                  const initials = a.nama_lengkap.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
                  const isKepala = a.hubungan_keluarga === "KEPALA KELUARGA";
                  return (
                    <tr key={a.id} className="hover:bg-surface-container-low/50 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${isKepala ? "bg-gradient-to-br from-primary to-primary-container text-on-primary" : "bg-primary-container text-on-primary-container"}`}>
                            {initials}
                          </div>
                          <div>
                            <div className="font-medium text-on-surface whitespace-nowrap">{a.nama_lengkap}</div>
                            {isKepala && <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Kepala Keluarga</span>}
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden sm:table-cell text-on-surface-variant">{a.hubungan_keluarga}</td>
                      <td className="p-4 hidden md:table-cell text-on-surface-variant">{a.jenis_kelamin === "L" ? "Laki-laki" : "Perempuan"}</td>
                      <td className="p-4 hidden md:table-cell text-on-surface-variant whitespace-nowrap">
                        {a.tanggal_lahir ? new Date(a.tanggal_lahir).toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' }) : "—"}
                      </td>
                      <td className="p-4">
                        {a.is_active ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-tertiary-container text-on-tertiary-container">Aktif</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-error-container text-on-error-container">Tidak Aktif</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/warga/${a.id}`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Detail">
                            <span className="material-symbols-outlined text-sm">visibility</span>
                          </Link>
                          <Link href={`/warga/${a.id}/edit`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Edit">
                            <span className="material-symbols-outlined text-sm">edit</span>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Metadata Footer */}
      <div className="bg-surface-container-low rounded-2xl px-6 py-4 flex items-center justify-between text-xs text-on-surface-variant">
        <span>Terdaftar sejak: {kk.created_at?.toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        <span className="font-mono opacity-50">ID: {id}</span>
      </div>
    </div>
  );
}
