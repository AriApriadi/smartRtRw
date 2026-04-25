"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateTagihanStatus } from "@/app/actions/ticketing";
import Link from "next/link";

export default function EditKeuanganPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [status, setStatus] = useState("BELUM_BAYAR");
  const [info, setInfo] = useState({ nominal: "", bulan_tagihan: "", kk_alamat: "", kk_blok: "" });

  useEffect(() => {
    fetch(`/api/keuangan/${id}`).then(r => r.json()).then(data => {
      if (data) {
        setStatus(data.status || "BELUM_BAYAR");
        setInfo({
          nominal: data.nominal || "0",
          bulan_tagihan: data.bulan_tagihan || "",
          kk_alamat: data.kk_alamat || "-",
          kk_blok: data.kk_blok || "-",
        });
      }
      setFetching(false);
    }).catch(() => setFetching(false));
  }, [id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const result = await updateTagihanStatus(id, status);
    setLoading(false);
    if (result.success) {
      toast.success("Status tagihan berhasil diperbarui");
      router.push("/keuangan");
    } else {
      toast.error(result.error || "Gagal memperbarui tagihan");
    }
  }

  if (fetching) {
    return (
      <div className="max-w-3xl mx-auto flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3 text-on-surface-variant">
          <svg className="animate-spin h-8 w-8" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
          <p className="text-sm">Memuat data tagihan...</p>
        </div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    BELUM_BAYAR: "bg-error-container text-on-error-container",
    LUNAS: "bg-tertiary-container text-on-tertiary-container",
  };

  const formatRp = (val: string) => {
    const n = parseFloat(val);
    return isNaN(n) ? "Rp 0" : `Rp ${n.toLocaleString("id-ID")}`;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/keuangan" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Update Tagihan</h1>
          <p className="text-on-surface-variant text-sm">Perbarui status pembayaran iuran warga.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

          {/* Tagihan Summary */}
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant/15 relative z-10">
            <div className="p-2 rounded-xl bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined">receipt_long</span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-on-surface">Detail Tagihan</h2>
              <p className="text-sm text-on-surface-variant">{info.kk_blok} — {info.kk_alamat}</p>
            </div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${statusColors[status] || "bg-surface-container-highest text-on-surface"}`}>
              {status.replaceAll("_", " ")}
            </span>
          </div>

          <div className="space-y-6 relative z-10">
            {/* Read-only info */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-surface-container-low/50 rounded-2xl border border-outline-variant/10">
              <div>
                <p className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-1">Nominal</p>
                <p className="text-xl font-bold text-on-surface font-mono">{formatRp(info.nominal)}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mb-1">Periode</p>
                <p className="text-xl font-bold text-on-surface">{info.bulan_tagihan ? new Date(info.bulan_tagihan).toLocaleDateString("id-ID", { month: "long", year: "numeric" }) : "-"}</p>
              </div>
            </div>

            {/* Status selector */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Status Pembayaran</label>
              <select value={status} onChange={e => setStatus(e.target.value)} className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow appearance-none">
                <option value="BELUM_BAYAR">Belum Bayar</option>
                <option value="LUNAS">Lunas</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href="/keuangan" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">Batal</Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Menyimpan..." : "Perbarui Status"}
          </button>
        </div>
      </form>
    </div>
  );
}
