"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createPengumuman } from "@/app/actions/ticketing";
import Link from "next/link";

export default function BaruPengumumanPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const result = await createPengumuman({
      judul: formData.get("judul") as string,
      isi: formData.get("isi") as string,
      is_pinned: formData.get("is_pinned") === "on",
    });

    setLoading(false);

    if (result.success) {
      toast.success("Pengumuman berhasil di-broadcast");
      router.push("/pengumuman");
    } else {
      toast.error(result.error || "Gagal membuat pengumuman");
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/pengumuman" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Buat Pengumuman</h1>
          <p className="text-on-surface-variant text-sm">Siapkan informasi penting untuk dibagikan kepada seluruh warga.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15 relative overflow-hidden">
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-container/30 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant/15 relative z-10">
            <div className="p-2 rounded-xl bg-tertiary-container text-on-tertiary-container">
              <span className="material-symbols-outlined">campaign</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Broadcast Informasi</h2>
              <p className="text-sm text-on-surface-variant">Detail pesan pengumuman</p>
            </div>
          </div>

          <div className="space-y-6 relative z-10">
            <div className="space-y-1.5">
              <label htmlFor="judul" className="text-sm font-bold text-on-surface">Judul Pengumuman</label>
              <input id="judul" name="judul" required className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-tertiary/50 transition-shadow" placeholder="Contoh: Kerja Bakti Rutin Minggu Depan" />
            </div>
            
            <div className="space-y-1.5">
              <label htmlFor="isi" className="text-sm font-bold text-on-surface">Isi Pengumuman</label>
              <textarea 
                id="isi" 
                name="isi" 
                required 
                placeholder="Tuliskan detail informasi yang ingin disampaikan..." 
                className="w-full min-h-[180px] resize-y bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-tertiary/50 transition-shadow"
              />
            </div>

            <div className="flex items-center gap-3 pt-2 p-4 bg-surface-container-low/50 rounded-xl border border-outline-variant/10">
              <div className="flex items-center h-5">
                <input type="checkbox" id="is_pinned" name="is_pinned" className="h-5 w-5 rounded border-outline-variant/50 text-tertiary focus:ring-tertiary/50 bg-surface-container-lowest cursor-pointer" />
              </div>
              <div>
                <label htmlFor="is_pinned" className="font-bold text-sm text-on-surface cursor-pointer">Sematkan Pengumuman (Pin)</label>
                <p className="text-xs text-on-surface-variant mt-0.5">Pengumuman akan terus tampil di baris teratas dasbor warga.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href="/pengumuman" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">
            Batal
          </Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-tertiary to-tertiary-container text-on-tertiary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-tertiary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Menyebarkan..." : "Broadcast Pengumuman"}
          </button>
        </div>
      </form>
    </div>
  );
}
