import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { buku_kas } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";

export default async function KeuanganPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  const transactions = await db.select().from(buku_kas).orderBy(desc(buku_kas.tanggal_transaksi));

  const formatDate = (value: string | Date) => {
    const date = value instanceof Date ? value : new Date(value);
    return date.toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface mb-2 tracking-tight">Buku Kas</h1>
          <p className="text-on-surface-variant text-sm">Pencatatan uang masuk dan keluar operasional RT/RW.</p>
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
          <Link href="/keuangan/baru" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm">add_circle</span>
            Tambah Transaksi
          </Link>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-surface-container-low p-4 rounded-xl flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Tipe:</span>
          <select className="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none">
            <option>Semua Tipe</option>
            <option>Pemasukan</option>
            <option>Pengeluaran</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-on-surface-variant">Bulan:</span>
          <select className="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50 outline-none">
            <option>Bulan Ini</option>
            <option>Bulan Lalu</option>
            <option>3 Bulan Terakhir</option>
          </select>
        </div>
        <div className="md:hidden w-full relative bg-surface-container-lowest rounded-full overflow-hidden flex items-center px-4 py-2 mt-2">
          <span className="material-symbols-outlined text-on-surface-variant mr-2 text-sm">search</span>
          <input className="bg-transparent border-none outline-none w-full text-sm placeholder:text-on-surface-variant/70 focus:ring-0 p-0 text-on-surface" placeholder="Cari deskripsi..." type="text"/>
        </div>
      </div>

      {/* Data Table Card */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(25,28,29,0.03)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider font-semibold">
                <th className="p-4 rounded-tl-xl whitespace-nowrap">Deskripsi & Kategori</th>
                <th className="p-4 hidden sm:table-cell whitespace-nowrap">Tanggal</th>
                <th className="p-4 whitespace-nowrap text-right">Masuk / Keluar</th>
                <th className="p-4 hidden md:table-cell whitespace-nowrap text-right">Saldo Berjalan</th>
                <th className="p-4 rounded-tr-xl text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-outline-variant/10">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-on-surface-variant">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-4xl opacity-50">receipt_long</span>
                      <p>Belum ada transaksi.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                transactions.map((t) => {
                  const isPemasukan = t.tipe === "PEMASUKAN";
                  const icon = isPemasukan ? "arrow_downward" : "arrow_upward";
                  const iconBg = isPemasukan ? "bg-primary-fixed text-primary" : "bg-error-container text-error";
                  const nominalColor = isPemasukan ? "text-primary font-bold" : "text-error font-medium";
                  
                  return (
                    <tr key={t.id} className="hover:bg-surface-container-low/50 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
                            <span className="material-symbols-outlined text-sm">{icon}</span>
                          </div>
                          <div>
                            <div className="font-medium text-on-surface max-w-[200px] sm:max-w-xs truncate">{t.deskripsi}</div>
                            <div className="text-xs text-on-surface-variant mt-0.5">{t.kategori || "Tanpa Kategori"}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 hidden sm:table-cell">
                        <div className="text-on-surface-variant text-sm whitespace-nowrap">
                          {formatDate(t.tanggal_transaksi)}
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <div className={`whitespace-nowrap ${nominalColor}`}>
                          {isPemasukan ? "+" : "-"} Rp {Number(t.nominal).toLocaleString("id-ID")}
                        </div>
                        <div className="text-xs text-on-surface-variant md:hidden mt-0.5">
                          Saldo: Rp {Number(t.saldo_berjalan).toLocaleString("id-ID")}
                        </div>
                      </td>
                      <td className="p-4 hidden md:table-cell text-right font-medium text-on-surface whitespace-nowrap">
                        Rp {Number(t.saldo_berjalan).toLocaleString("id-ID")}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/keuangan/${t.id}/edit`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Edit">
                            <span className="material-symbols-outlined text-sm">edit</span>
                          </Link>
                          <Link href={`/keuangan/${t.id}`} className="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="View Details">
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
        {transactions.length > 0 && (
          <div className="bg-surface-container-low p-4 flex items-center justify-between text-sm text-on-surface-variant">
            <div>Menampilkan {transactions.length} transaksi</div>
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
