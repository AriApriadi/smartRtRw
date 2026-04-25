import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { kartu_keluarga, rt } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { decrypt } from "@/lib/encryption";

export default async function KartuKeluargaPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  // TODO: Check RBAC for RT Admin or RW Admin
  
  const kkList = await db
    .select({
      id: kartu_keluarga.id,
      nomor_kk: kartu_keluarga.nomor_kk,
      alamat: kartu_keluarga.alamat,
      blok_nomor: kartu_keluarga.blok_nomor,
      rt_nomor: rt.nomor_rt,
    })
    .from(kartu_keluarga)
    .leftJoin(rt, eq(kartu_keluarga.rt_id, rt.id))
    .where(eq(kartu_keluarga.is_active, true));

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface mb-2 tracking-tight">Kartu Keluarga</h1>
          <p className="text-on-surface-variant text-sm">Kelola data perumahan dan Kartu Keluarga di wilayah Anda.</p>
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
          <Link href="/kartu-keluarga/baru" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm">add_home</span>
            Tambah KK
          </Link>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-surface-container-low p-4 rounded-xl flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Blok/Jalur:</span>
          <select className="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none">
            <option>Semua Blok</option>
            <option>Blok A</option>
            <option>Blok B</option>
            <option>Blok C</option>
          </select>
        </div>
        <div className="md:hidden w-full relative bg-surface-container-lowest rounded-full overflow-hidden flex items-center px-4 py-2 mt-2">
          <span className="material-symbols-outlined text-on-surface-variant mr-2 text-sm">search</span>
          <input className="bg-transparent border-none outline-none w-full text-sm placeholder:text-on-surface-variant/70 focus:ring-0 p-0 text-on-surface" placeholder="Cari nomor KK..." type="text"/>
        </div>
      </div>

      {/* Data Table Card */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(25,28,29,0.03)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider font-semibold">
                <th className="p-4 rounded-tl-xl whitespace-nowrap">Kepala Keluarga / NKK</th>
                <th className="p-4 hidden sm:table-cell whitespace-nowrap">Blok/Nomor</th>
                <th className="p-4 hidden lg:table-cell whitespace-nowrap">RT</th>
                <th className="p-4 hidden md:table-cell whitespace-nowrap">Alamat Lengkap</th>
                <th className="p-4 rounded-tr-xl text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-outline-variant/10">
              {kkList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-on-surface-variant">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-4xl opacity-50">home_work</span>
                      <p>Belum ada data Kartu Keluarga terdaftar.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                kkList.map((kk) => {
                  let decryptedKk = "N/A";
                  try {
                    decryptedKk = decrypt(kk.nomor_kk);
                  } catch (e) {
                    decryptedKk = "Invalid KK";
                  }
                  
                  // Simple masking for list view
                  const maskedKk = decryptedKk.length === 16 
                    ? decryptedKk.substring(0, 6) + "******" + decryptedKk.substring(12)
                    : decryptedKk;
                  
                  return (
                    <tr key={kk.id} className="hover:bg-surface-container-low/50 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-sm">family_home</span>
                          </div>
                          <div>
                            <div className="font-medium text-on-surface whitespace-nowrap font-mono">{maskedKk}</div>
                            <div className="text-xs text-on-surface-variant md:hidden mt-0.5">{kk.blok_nomor || "-"}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden sm:table-cell">
                        <span className="inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium bg-surface-container-highest text-on-surface">
                          {kk.blok_nomor || "Belum diatur"}
                        </span>
                      </td>
                      <td className="p-4 hidden lg:table-cell text-on-surface-variant font-medium">
                        {kk.rt_nomor ? `RT ${kk.rt_nomor}` : "—"}
                      </td>
                      <td className="p-4 hidden md:table-cell text-on-surface-variant max-w-xs truncate">
                        {kk.alamat}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/kartu-keluarga/${kk.id}/edit`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Edit">
                            <span className="material-symbols-outlined text-sm">edit</span>
                          </Link>
                          <Link href={`/kartu-keluarga/${kk.id}`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="View Details">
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
        {kkList.length > 0 && (
          <div className="bg-surface-container-low p-4 flex items-center justify-between text-sm text-on-surface-variant">
            <div>Menampilkan {kkList.length} kartu keluarga</div>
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
