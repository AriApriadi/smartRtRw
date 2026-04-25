"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createLaporan } from "@/app/actions/ticketing";
import Link from "next/link";

export default function BaruLaporanPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const result = await createLaporan({
      judul: formData.get("judul") as string,
      deskripsi: formData.get("deskripsi") as string,
      kategori: formData.get("kategori") as string,
    });

    setLoading(false);

    if (result.success) {
      toast.success("Laporan berhasil dikirim");
      router.push("/laporan");
    } else {
      toast.error(result.error || "Gagal mengirim laporan");
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/laporan" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Buat Laporan Baru</h1>
          <p className="text-on-surface-variant text-sm">Kirim pengaduan, aspirasi, atau keluhan lingkungan ke pengurus RT/RW.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined">forum</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Detail Laporan</h2>
              <p className="text-sm text-on-surface-variant">Jelaskan pengaduan dengan rinci</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-1.5">
              <label htmlFor="judul" className="text-sm font-bold text-on-surface">Judul Laporan</label>
              <input id="judul" name="judul" required className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow" placeholder="Contoh: Lampu Jalan Padam di Blok A" />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="kategori" className="text-sm font-bold text-on-surface">Kategori</label>
              <select id="kategori" name="kategori" required className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow outline-none">
                <option value="">Pilih kategori...</option>
                <option value="INFRASTRUKTUR">Infrastruktur & Fasilitas Umum</option>
                <option value="KEAMANAN">Keamanan & Ketertiban</option>
                <option value="KEBERSIHAN">Kebersihan & Sampah</option>
                <option value="SOSIAL">Bantuan Sosial</option>
                <option value="LAINNYA">Lainnya</option>
              </select>
            </div>
            
            <div className="space-y-1.5">
              <label htmlFor="deskripsi" className="text-sm font-bold text-on-surface">Deskripsi Detail</label>
              <textarea 
                id="deskripsi" 
                name="deskripsi" 
                required 
                placeholder="Jelaskan secara detail masalah yang dilaporkan, lokasi spesifik, dan dampaknya..." 
                className="w-full min-h-[150px] resize-y bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href="/laporan" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">
            Batal
          </Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Mengirim..." : "Kirim Laporan"}
          </button>
        </div>
      </form>
    </div>
  );
}
