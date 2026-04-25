import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { laporan } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";

export default async function LaporanPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  // Simplified: get all reports. In reality, filter by user or RT depending on role.
  const laporanList = await db.select().from(laporan).orderBy(desc(laporan.created_at));

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "RESOLVED":
      case "CLOSED":
        return "bg-primary-fixed text-on-primary-fixed";
      case "IN_PROGRESS":
        return "bg-secondary-container text-on-secondary-container";
      case "OVERDUE":
        return "bg-error-container text-on-error-container";
      default: return "bg-surface-container-highest text-on-surface";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch(category.toLowerCase()) {
      case 'infrastruktur': return 'construction';
      case 'keamanan': return 'local_police';
      case 'kebersihan': return 'cleaning_services';
      case 'sosial': return 'diversity_3';
      default: return 'assignment_late';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface mb-2 tracking-tight">Pelaporan Warga</h1>
          <p className="text-on-surface-variant text-sm">Layanan pengaduan, aspirasi, dan keluhan warga RT/RW.</p>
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
          <Link href="/laporan/baru" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm">report</span>
            Buat Laporan
          </Link>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-surface-container-low p-4 rounded-xl flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Status:</span>
          <select className="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none">
            <option>Semua Status</option>
            <option>Baru</option>
            <option>Diproses</option>
            <option>Selesai</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Kategori:</span>
          <select className="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none">
            <option>Semua Kategori</option>
            <option>Infrastruktur</option>
            <option>Keamanan</option>
            <option>Kebersihan</option>
          </select>
        </div>
        <div className="md:hidden w-full relative bg-surface-container-lowest rounded-full overflow-hidden flex items-center px-4 py-2 mt-2">
          <span className="material-symbols-outlined text-on-surface-variant mr-2 text-sm">search</span>
          <input className="bg-transparent border-none outline-none w-full text-sm placeholder:text-on-surface-variant/70 focus:ring-0 p-0 text-on-surface" placeholder="Cari laporan..." type="text"/>
        </div>
      </div>

      {/* Data Table Card */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(25,28,29,0.03)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider font-semibold">
                <th className="p-4 rounded-tl-xl whitespace-nowrap">Judul & Kategori</th>
                <th className="p-4 hidden sm:table-cell whitespace-nowrap">Tanggal Laporan</th>
                <th className="p-4 whitespace-nowrap">Status</th>
                <th className="p-4 rounded-tr-xl text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-outline-variant/10">
              {laporanList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-on-surface-variant">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-4xl opacity-50">forum</span>
                      <p>Belum ada laporan dari warga.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                laporanList.map((l) => {
                  return (
                    <tr key={l.id} className="hover:bg-surface-container-low/50 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-sm">{getCategoryIcon(l.kategori || "")}</span>
                          </div>
                          <div>
                            <div className="font-medium text-on-surface max-w-[200px] sm:max-w-xs truncate">{l.judul}</div>
                            <div className="text-xs text-on-surface-variant mt-0.5">{l.kategori || "Umum"}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden sm:table-cell">
                        <div className="text-on-surface text-sm whitespace-nowrap">
                          {l.created_at?.toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium whitespace-nowrap ${getStatusStyle(l.status || "NEW")}`}>
                          {l.status?.replaceAll("_", " ")}
                        </span>
                        <div className="text-xs text-on-surface-variant md:hidden mt-1.5">
                          {l.created_at?.toLocaleDateString("id-ID", { day: 'numeric', month: 'short' })}
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/laporan/${l.id}/edit`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Update Status">
                            <span className="material-symbols-outlined text-sm">edit</span>
                          </Link>
                          <Link href={`/laporan/${l.id}`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Lihat Detail">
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
        {laporanList.length > 0 && (
          <div className="bg-surface-container-low p-4 flex items-center justify-between text-sm text-on-surface-variant">
            <div>Menampilkan {laporanList.length} laporan</div>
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
