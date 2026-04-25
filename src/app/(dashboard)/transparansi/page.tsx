import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { buku_kas } from "@/db/schema";
import { desc, sql } from "drizzle-orm";
import Link from "next/link";

export default async function TransparansiPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  const totals = await db
    .select({
      total_pemasukan: sql<number>`coalesce(sum(case when ${buku_kas.tipe} = 'PEMASUKAN' then ${buku_kas.nominal} else 0 end), 0)`,
      total_pengeluaran: sql<number>`coalesce(sum(case when ${buku_kas.tipe} = 'PENGELUARAN' then ${buku_kas.nominal} else 0 end), 0)`,
    })
    .from(buku_kas);

  const recentTransactions = await db
    .select({
      id: buku_kas.id,
      tanggal_transaksi: buku_kas.tanggal_transaksi,
      deskripsi: buku_kas.deskripsi,
      kategori: buku_kas.kategori,
      tipe: buku_kas.tipe,
      nominal: buku_kas.nominal,
    })
    .from(buku_kas)
    .orderBy(desc(buku_kas.tanggal_transaksi), desc(buku_kas.created_at))
    .limit(10);

  const totalPemasukan = Number(totals[0]?.total_pemasukan || 0);
  const totalPengeluaran = Number(totals[0]?.total_pengeluaran || 0);
  const saldoAkhir = totalPemasukan - totalPengeluaran;

  const formatRupiah = (value: number) => `Rp ${value.toLocaleString("id-ID")}`;

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface mb-2 tracking-tight">Dasbor Transparansi</h1>
          <p className="text-on-surface-variant text-sm">Ringkasan keuangan RT/RW terbuka untuk transparansi warga.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-dim transition-colors">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Filters
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-dim transition-colors">
            <span className="material-symbols-outlined text-sm">download</span>
            Export PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/15 flex flex-col gap-4 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-2xl bg-tertiary-container text-on-tertiary-container">
              <span className="material-symbols-outlined">trending_up</span>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-on-surface-variant mb-1">Total Pemasukan</p>
            <h3 className="text-3xl font-bold text-tertiary">{formatRupiah(totalPemasukan)}</h3>
          </div>
          <div className="absolute -bottom-6 -right-6 text-tertiary opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-9xl">trending_up</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/15 flex flex-col gap-4 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-2xl bg-error-container text-on-error-container">
              <span className="material-symbols-outlined">trending_down</span>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-on-surface-variant mb-1">Total Pengeluaran</p>
            <h3 className="text-3xl font-bold text-error">{formatRupiah(totalPengeluaran)}</h3>
          </div>
          <div className="absolute -bottom-6 -right-6 text-error opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-9xl">trending_down</span>
          </div>
        </div>

        <div className="bg-primary-container text-on-primary-container rounded-3xl p-6 shadow-sm flex flex-col gap-4 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <div className="p-3 rounded-2xl bg-surface-container-lowest/30 text-on-primary-container">
              <span className="material-symbols-outlined">account_balance_wallet</span>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium opacity-80 mb-1">Saldo Kas RT/RW</p>
            <h3 className="text-3xl font-bold">{formatRupiah(saldoAkhir)}</h3>
          </div>
          <div className="absolute -bottom-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-9xl">account_balance_wallet</span>
          </div>
        </div>
      </div>

      {/* Recent Transactions List */}
      <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/15 overflow-hidden">
        <div className="p-6 border-b border-outline-variant/15 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-on-surface">Riwayat Transaksi Terakhir</h3>
            <p className="text-sm text-on-surface-variant mt-1">10 transaksi terbaru yang tercatat di sistem.</p>
          </div>
          <Link href="/keuangan" className="text-primary hover:text-primary-fixed flex items-center gap-1 text-sm font-bold transition-colors">
            Lihat Semua
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          {recentTransactions.length === 0 ? (
            <div className="p-12 text-center text-on-surface-variant flex flex-col items-center justify-center gap-3">
              <span className="material-symbols-outlined text-5xl opacity-30">receipt_long</span>
              <p>Belum ada riwayat transaksi.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-outline-variant/10">
                {recentTransactions.map((tx) => {
                  const isPemasukan = tx.tipe === "PEMASUKAN";
                  const icon = isPemasukan ? "arrow_downward" : "arrow_upward";
                  const iconBg = isPemasukan ? "bg-tertiary-container text-tertiary" : "bg-error-container text-error";
                  const nominalColor = isPemasukan ? "text-tertiary font-bold" : "text-error font-medium";
                  
                  return (
                    <tr key={tx.id} className="hover:bg-surface-container-low/50 transition-colors">
                      <td className="p-4 pl-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${iconBg}`}>
                            <span className="material-symbols-outlined">{icon}</span>
                          </div>
                          <div>
                            <div className="font-bold text-on-surface text-base mb-0.5">{tx.deskripsi}</div>
                            <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                              <span className="font-medium px-2 py-0.5 bg-surface-container-highest rounded-full">{tx.kategori}</span>
                              <span>•</span>
                              <span>{new Date(tx.tanggal_transaksi).toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className={`p-4 pr-6 text-right whitespace-nowrap text-lg ${nominalColor}`}>
                        {isPemasukan ? "+" : "-"} {formatRupiah(Number(tx.nominal))}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
