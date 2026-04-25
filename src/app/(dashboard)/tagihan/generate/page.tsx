"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { generateTagihanBulanan } from "@/app/actions/finance";
import Link from "next/link";

export default function GenerateTagihanPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const bulanStr = formData.get("bulan") as string;
    const tahunStr = formData.get("tahun") as string;
    const bulan_tagihan = `${tahunStr}-${bulanStr.padStart(2, "0")}-01`;

    const result = await generateTagihanBulanan({
      bulan_tagihan,
      nominal_kas: parseFloat(formData.get("nominal_kas") as string),
      nominal_sampah: parseFloat(formData.get("nominal_sampah") as string),
      nominal_keamanan: parseFloat(formData.get("nominal_keamanan") as string),
    });

    setLoading(false);

    if (result.success) {
      toast.success(`Berhasil membuat tagihan untuk ${result.count} KK aktif.`);
      router.push("/tagihan");
    } else {
      toast.error(result.error || "Gagal membuat tagihan");
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/tagihan" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Generate Tagihan Bulanan</h1>
          <p className="text-on-surface-variant text-sm">Buat tagihan iuran massal untuk seluruh Kartu Keluarga aktif.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15 relative overflow-hidden">
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/30 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant/15 relative z-10">
            <div className="p-2 rounded-xl bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined">receipt_long</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Pembuatan Tagihan Massal</h2>
              <p className="text-sm text-on-surface-variant">Aksi ini akan membuat tagihan dengan status "Belum Bayar" untuk periode ini.</p>
            </div>
          </div>

          <div className="space-y-8 relative z-10">
            {/* Periode Section */}
            <div>
              <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider mb-4 opacity-70">Periode Tagihan</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="bulan" className="text-sm font-bold text-on-surface">Bulan</label>
                  <select id="bulan" name="bulan" defaultValue={currentMonth.toString()} required className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow outline-none appearance-none">
                    <option value="">Pilih bulan...</option>
                    {Array.from({length: 12}, (_, i) => i + 1).map(m => (
                      <option key={m} value={m.toString()}>Bulan ke-{m}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="tahun" className="text-sm font-bold text-on-surface">Tahun</label>
                  <input id="tahun" name="tahun" type="number" required defaultValue={currentYear} className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow" />
                </div>
              </div>
            </div>

            {/* Komponen Biaya Section */}
            <div>
              <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider mb-4 opacity-70">Komponen Iuran (Rupiah)</h3>
              <div className="space-y-4 p-5 bg-surface-container-low/50 rounded-2xl border border-outline-variant/10">
                <div className="space-y-1.5">
                  <label htmlFor="nominal_kas" className="text-sm font-bold text-on-surface">Iuran Kas RT</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-on-surface-variant">Rp</span>
                    <input id="nominal_kas" name="nominal_kas" type="number" required defaultValue={10000} className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl pl-12 pr-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow font-mono" />
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="nominal_sampah" className="text-sm font-bold text-on-surface">Iuran Kebersihan / Sampah</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-on-surface-variant">Rp</span>
                    <input id="nominal_sampah" name="nominal_sampah" type="number" required defaultValue={25000} className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl pl-12 pr-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow font-mono" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="nominal_keamanan" className="text-sm font-bold text-on-surface">Iuran Keamanan</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-on-surface-variant">Rp</span>
                    <input id="nominal_keamanan" name="nominal_keamanan" type="number" required defaultValue={15000} className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl pl-12 pr-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow font-mono" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href="/tagihan" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">
            Batal
          </Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Memproses..." : "Generate ke Semua KK Aktif"}
          </button>
        </div>
      </form>
    </div>
  );
}
