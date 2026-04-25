import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { surat, template_surat, warga } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";

export default async function SuratPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  const suratList = await db
    .select({
      id: surat.id,
      nomor_surat: surat.nomor_surat,
      created_at: surat.created_at,
      keperluan: surat.keperluan,
      status: surat.status,
      template_nama: template_surat.nama,
      warga_nama: warga.nama_lengkap,
    })
    .from(surat)
    .leftJoin(template_surat, eq(template_surat.id, surat.template_id))
    .leftJoin(warga, eq(warga.id, surat.warga_id))
    .orderBy(desc(surat.created_at));

  const getStatusStyle = (status: string) => {
    if (status === "SELESAI") return "bg-primary-fixed text-on-primary-fixed";
    if (status.startsWith("DITOLAK")) return "bg-error-container text-on-error-container";
    return "bg-secondary-container text-on-secondary-container";
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface mb-2 tracking-tight">Persuratan</h1>
          <p className="text-on-surface-variant text-sm">Ajukan dan pantau status surat pengantar pengurusan dokumen.</p>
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
          <Link href="/surat/ajukan" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm">post_add</span>
            Ajukan Surat
          </Link>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-surface-container-low p-4 rounded-xl flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Status:</span>
          <select className="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none">
            <option>Semua Status</option>
            <option>Tunggu RT</option>
            <option>Selesai</option>
            <option>Ditolak</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Jenis Surat:</span>
          <select className="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none">
            <option>Semua Surat</option>
            <option>Pengantar KTP</option>
            <option>Pengantar Domisili</option>
          </select>
        </div>
        <div className="md:hidden w-full relative bg-surface-container-lowest rounded-full overflow-hidden flex items-center px-4 py-2 mt-2">
          <span className="material-symbols-outlined text-on-surface-variant mr-2 text-sm">search</span>
          <input className="bg-transparent border-none outline-none w-full text-sm placeholder:text-on-surface-variant/70 focus:ring-0 p-0 text-on-surface" placeholder="Cari nomor surat..." type="text"/>
        </div>
      </div>

      {/* Data Table Card */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(25,28,29,0.03)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider font-semibold">
                <th className="p-4 rounded-tl-xl whitespace-nowrap">Pemohon & Jenis</th>
                <th className="p-4 hidden sm:table-cell whitespace-nowrap">Nomor Surat</th>
                <th className="p-4 hidden md:table-cell whitespace-nowrap">Tanggal</th>
                <th className="p-4 whitespace-nowrap">Status</th>
                <th className="p-4 rounded-tr-xl text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-outline-variant/10">
              {suratList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-on-surface-variant">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-4xl opacity-50">drafts</span>
                      <p>Belum ada pengajuan surat.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                suratList.map((s) => {
                  const initials = s.warga_nama ? s.warga_nama.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase() : "NA";
                  
                  return (
                    <tr key={s.id} className="hover:bg-surface-container-low/50 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-sm shrink-0">
                            {initials}
                          </div>
                          <div>
                            <div className="font-medium text-on-surface whitespace-nowrap">{s.warga_nama || "-"}</div>
                            <div className="text-xs text-on-surface-variant mt-0.5 max-w-[200px] truncate">{s.template_nama || "-"}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden sm:table-cell">
                        <div className="text-on-surface font-mono text-sm whitespace-nowrap">
                          {s.nomor_surat || <span className="text-on-surface-variant italic text-xs">DRAFT</span>}
                        </div>
                      </td>
                      <td className="p-4 hidden md:table-cell text-on-surface-variant whitespace-nowrap">
                        {s.created_at?.toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium whitespace-nowrap ${getStatusStyle(s.status)}`}>
                          {s.status.replaceAll("_", " ")}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/surat/${s.id}`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Lihat Detail">
                            <span className="material-symbols-outlined text-sm">visibility</span>
                          </Link>
                          {s.status === "SELESAI" && (
                            <button className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Download">
                              <span className="material-symbols-outlined text-sm">download</span>
                            </button>
                          )}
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
        {suratList.length > 0 && (
          <div className="bg-surface-container-low p-4 flex items-center justify-between text-sm text-on-surface-variant">
            <div>Menampilkan {suratList.length} surat</div>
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
