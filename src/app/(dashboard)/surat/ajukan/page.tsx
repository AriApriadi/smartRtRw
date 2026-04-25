"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ajukanSurat } from "@/app/actions/surat";
import Link from "next/link";

export default function AjukanSuratPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const result = await ajukanSurat({
      keperluan: formData.get("keperluan") as string,
      keterangan_tambahan: formData.get("keterangan") as string,
      // For real app: get warga_id and template_id properly
    });

    setLoading(false);

    if (result.success) {
      toast.success("Surat berhasil diajukan");
      router.push("/surat");
    } else {
      toast.error(result.error || "Gagal mengajukan surat");
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/surat" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Ajukan Surat</h1>
          <p className="text-on-surface-variant text-sm">Formulir pengajuan surat pengantar dan keterangan untuk warga.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined">description</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Detail Pengajuan</h2>
              <p className="text-sm text-on-surface-variant">Pilih jenis dan tujuan surat</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-1.5">
              <label htmlFor="jenis_surat" className="text-sm font-bold text-on-surface">Jenis Surat</label>
              <select id="jenis_surat" name="jenis_surat" required className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow outline-none appearance-none">
                <option value="">Pilih jenis surat...</option>
                <option value="KTP">Surat Pengantar KTP</option>
                <option value="SKCK">Surat Pengantar SKCK</option>
                <option value="SKTM">Surat Keterangan Tidak Mampu (SKTM)</option>
                <option value="SKD">Surat Keterangan Domisili</option>
              </select>
            </div>
            
            <div className="space-y-1.5">
              <label htmlFor="keperluan" className="text-sm font-bold text-on-surface">Keperluan Spesifik</label>
              <input id="keperluan" name="keperluan" required className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow" placeholder="Contoh: Persyaratan melamar kerja" />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="keterangan" className="text-sm font-bold text-on-surface">Keterangan Tambahan (Opsional)</label>
              <textarea 
                id="keterangan" 
                name="keterangan" 
                placeholder="Informasi tambahan jika diperlukan..." 
                className="w-full min-h-[120px] resize-y bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href="/surat" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">
            Batal
          </Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Memproses..." : "Kirim Pengajuan"}
          </button>
        </div>
      </form>
    </div>
  );
}
