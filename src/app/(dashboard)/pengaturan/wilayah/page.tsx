import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { rw, rt, kartu_keluarga, warga } from "@/db/schema";
import { eq, count } from "drizzle-orm";
import Link from "next/link";

export default async function PengaturanWilayahPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  // Fetch all RWs
  const rwList = await db.select().from(rw).orderBy(rw.nomor_rw);

  // Fetch all RTs with stats
  const rtList = await db.select().from(rt).orderBy(rt.nomor_rt);
  
  // Aggregate KK and Warga counts per RT
  const kkStats = await db.select({
    rt_id: kartu_keluarga.rt_id,
    count: count(kartu_keluarga.id)
  }).from(kartu_keluarga).groupBy(kartu_keluarga.rt_id);

  const wargaStats = await db.select({
    rt_id: kartu_keluarga.rt_id,
    count: count(warga.id)
  })
  .from(warga)
  .leftJoin(kartu_keluarga, eq(warga.kartu_keluarga_id, kartu_keluarga.id))
  .groupBy(kartu_keluarga.rt_id);

  // Helper maps for quick lookup
  const kkCountMap = Object.fromEntries(kkStats.map(s => [s.rt_id, s.count]));
  const wargaCountMap = Object.fromEntries(wargaStats.map(s => [s.rt_id, s.count]));

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Pengaturan Wilayah</h1>
          <p className="text-on-surface-variant text-sm">Kelola data administrasi Rukun Warga (RW) dan Rukun Tetangga (RT).</p>
        </div>
        <div className="flex gap-2">
          <Link href="/pengaturan/wilayah/rw/baru" className="flex items-center gap-2 bg-surface-container-highest text-on-surface px-5 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">
            <span className="material-symbols-outlined text-lg">add</span>
            Tambah RW
          </Link>
          <Link href="/pengaturan/wilayah/rt/baru" className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-lg">add</span>
            Tambah RT
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-8">
        {rwList.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-3xl p-10 text-center border border-outline-variant/15">
            <div className="w-16 h-16 mx-auto bg-surface-container-highest rounded-full flex items-center justify-center text-on-surface-variant mb-4">
              <span className="material-symbols-outlined text-3xl">map</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">Belum ada data wilayah</h3>
            <p className="text-on-surface-variant max-w-md mx-auto mb-6">
              Sistem ini memerlukan minimal satu Rukun Warga (RW) dan Rukun Tetangga (RT) untuk mulai mengelola data.
            </p>
            <Link href="/pengaturan/wilayah/rw/baru" className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 rounded-full text-sm font-bold hover:opacity-90 transition-opacity">
              Buat RW Pertama
            </Link>
          </div>
        ) : (
          rwList.map(r => (
            <div key={r.id} className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/15 overflow-hidden">
              {/* RW Header */}
              <div className="bg-surface-container-low p-6 border-b border-outline-variant/15">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-secondary to-secondary-container text-on-secondary flex items-center justify-center font-bold text-xl shadow-md">
                    {r.nomor_rw}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-on-surface">{r.nama}</h2>
                    <p className="text-sm text-on-surface-variant">Kel. {r.kelurahan}, Kec. {r.kecamatan}, {r.kota}</p>
                  </div>
                </div>
              </div>

              {/* RT List for this RW */}
              <div className="p-6">
                <h3 className="text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-4">Daftar Rukun Tetangga (RT)</h3>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {rtList.filter(t => t.rw_id === r.id).length === 0 ? (
                    <div className="md:col-span-2 lg:col-span-3 p-4 bg-surface-container-low/50 rounded-2xl text-center text-on-surface-variant text-sm border border-dashed border-outline-variant/30">
                      Belum ada RT yang didaftarkan di lingkungan RW ini.
                    </div>
                  ) : (
                    rtList.filter(t => t.rw_id === r.id).map(t => (
                      <div key={t.id} className="p-4 rounded-2xl border border-outline-variant/15 hover:border-primary/30 hover:bg-primary-fixed/10 transition-colors group cursor-pointer">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-sm">
                              {t.nomor_rt}
                            </span>
                            <span className="font-bold text-on-surface">{t.nama || `RT ${t.nomor_rt}`}</span>
                          </div>
                          <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-surface-container-highest rounded-lg">
                            <span className="material-symbols-outlined text-sm">edit</span>
                          </button>
                        </div>
                        <div className="flex gap-4 text-xs">
                          <div className="flex items-center gap-1.5 text-on-surface-variant">
                            <span className="material-symbols-outlined text-[14px]">family_home</span>
                            <span className="font-semibold text-on-surface">{kkCountMap[t.id] || 0}</span> KK
                          </div>
                          <div className="flex items-center gap-1.5 text-on-surface-variant">
                            <span className="material-symbols-outlined text-[14px]">group</span>
                            <span className="font-semibold text-on-surface">{wargaCountMap[t.id] || 0}</span> Warga
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
