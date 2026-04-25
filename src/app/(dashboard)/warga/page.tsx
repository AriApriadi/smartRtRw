import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { warga, kartu_keluarga, rt } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { decrypt } from "@/lib/encryption";

export default async function WargaPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  const wargaList = await db
    .select({
      id: warga.id,
      nik: warga.nik,
      nama_lengkap: warga.nama_lengkap,
      jenis_kelamin: warga.jenis_kelamin,
      status_domisili: warga.status_domisili,
      rt_warga: rt.nomor_rt,
      // We will alias the KK's RT by doing a subquery or another join, but for simplicity we'll just join RT twice if needed
      // Actually, let's just fetch all RTs and KKs, or do two left joins.
      warga_rt_id: warga.rt_id,
      kk_id: warga.kartu_keluarga_id,
    })
    .from(warga)
    .leftJoin(rt, eq(warga.rt_id, rt.id))
    .where(eq(warga.is_active, true));

  // Fetch KKs to get their RTs
  const kkList = await db.select({ id: kartu_keluarga.id, rt_id: kartu_keluarga.rt_id }).from(kartu_keluarga);
  const kkRtMap = new Map(kkList.map(k => [k.id, k.rt_id]));
  
  const allRts = await db.select({ id: rt.id, nomor_rt: rt.nomor_rt }).from(rt);
  const rtMap = new Map(allRts.map(r => [r.id, r.nomor_rt]));

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface mb-2 tracking-tight">Data Warga</h1>
          <p className="text-on-surface-variant text-sm">Kelola dan pantau data individu yang terdaftar di wilayah RT/RW Anda.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-dim transition-colors">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Filters
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-dim transition-colors">
            <span className="material-symbols-outlined text-sm">download</span>
            Export
          </button>
          <Link href="/warga/baru" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm">person_add</span>
            Tambah Warga
          </Link>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-surface-container-low p-4 rounded-xl flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Jenis Kelamin:</span>
          <select className="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none">
            <option>Semua</option>
            <option>Laki-Laki</option>
            <option>Perempuan</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Status:</span>
          <select className="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none">
            <option>Semua Status</option>
            <option>Tetap</option>
            <option>Sementara</option>
          </select>
        </div>
        <div className="md:hidden w-full relative bg-surface-container-lowest rounded-full overflow-hidden flex items-center px-4 py-2 mt-2">
          <span className="material-symbols-outlined text-on-surface-variant mr-2 text-sm">search</span>
          <input className="bg-transparent border-none outline-none w-full text-sm placeholder:text-on-surface-variant/70 focus:ring-0 p-0 text-on-surface" placeholder="Cari warga..." type="text"/>
        </div>
      </div>

      {/* Data Table Card */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(25,28,29,0.03)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider font-semibold">
                <th className="p-4 rounded-tl-xl whitespace-nowrap">Info Warga</th>
                <th className="p-4 hidden sm:table-cell">NIK</th>
                <th className="p-4 hidden md:table-cell">L/P</th>
                <th className="p-4 hidden lg:table-cell">RT</th>
                <th className="p-4">Status</th>
                <th className="p-4 rounded-tr-xl text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-outline-variant/10">
              {wargaList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-on-surface-variant">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-4xl opacity-50">group_off</span>
                      <p>Belum ada data warga terdaftar.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                wargaList.map((w) => {
                  let decryptedNik = "N/A";
                  try {
                    decryptedNik = decrypt(w.nik);
                  } catch (e) {
                    decryptedNik = "Invalid NIK";
                  }
                  
                  const maskedNik = decryptedNik.length === 16 
                    ? decryptedNik.substring(0, 6) + "******" + decryptedNik.substring(12)
                    : decryptedNik;
                  
                  // Generate initials
                  const initials = w.nama_lengkap.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
                  
                  const isPermanent = w.status_domisili.toLowerCase().includes("tetap");
                  const statusBg = isPermanent ? "bg-primary-fixed text-on-primary-fixed" : "bg-secondary-container text-on-secondary-container";
                  
                  // Resolve RT
                  const resolvedRtId = w.warga_rt_id || (w.kk_id ? kkRtMap.get(w.kk_id) : null);
                  const rtDisplay = resolvedRtId ? rtMap.get(resolvedRtId) : "—";
                  
                  return (
                    <tr key={w.id} className="hover:bg-surface-container-low/50 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-sm shrink-0">
                            {initials}
                          </div>
                          <div>
                            <div className="font-medium text-on-surface whitespace-nowrap">{w.nama_lengkap}</div>
                            <div className="text-xs text-on-surface-variant md:hidden mt-0.5">{maskedNik}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden sm:table-cell">
                        <div className="text-on-surface font-mono text-sm">{maskedNik}</div>
                      </td>
                      <td className="p-4 hidden md:table-cell text-on-surface-variant">
                        {w.jenis_kelamin}
                      </td>
                      <td className="p-4 hidden lg:table-cell text-on-surface-variant font-medium">
                        {rtDisplay !== "—" ? `RT ${rtDisplay}` : "—"}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium whitespace-nowrap ${statusBg}`}>
                          {w.status_domisili}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/warga/${w.id}/edit`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Edit">
                            <span className="material-symbols-outlined text-sm">edit</span>
                          </Link>
                          <Link href={`/warga/${w.id}`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="View Details">
                            <span className="material-symbols-outlined text-sm">visibility</span>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        {wargaList.length > 0 && (
          <div className="bg-surface-container-low p-4 flex items-center justify-between text-sm text-on-surface-variant">
            <div>Menampilkan {wargaList.length} warga</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded bg-surface-container-highest hover:bg-surface-dim transition-colors disabled:opacity-50" disabled>Prev</button>
              <button className="px-3 py-1 rounded bg-surface-container-highest hover:bg-surface-dim transition-colors disabled:opacity-50" disabled>Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
