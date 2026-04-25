"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createKartuKeluarga } from "@/app/actions/demographics";
import Link from "next/link";

export default function BaruKkPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [rtList, setRtList] = useState<{ id: string; label: string }[]>([]);

  useEffect(() => {
    fetch("/api/rt").then(r => r.json()).then(setRtList).catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const result = await createKartuKeluarga({
      nomor_kk: formData.get("nomor_kk") as string,
      alamat: formData.get("alamat") as string,
      blok_nomor: formData.get("blok_nomor") as string,
      rt_id: (formData.get("rt_id") as string) || undefined,
    });

    setLoading(false);

    if (result.success) {
      toast.success("Kartu Keluarga berhasil ditambahkan");
      router.push("/kartu-keluarga");
    } else {
      toast.error(result.error || "Gagal menambahkan Kartu Keluarga");
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <Link href="/kartu-keluarga" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Tambah Kartu Keluarga</h1>
          <p className="text-on-surface-variant text-sm">Masukkan data registrasi Kartu Keluarga baru untuk warga.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined">folder_shared</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Informasi KK</h2>
              <p className="text-sm text-on-surface-variant">Detail dokumen dan lokasi domisili</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-1.5">
              <label htmlFor="nomor_kk" className="text-sm font-bold text-on-surface">Nomor KK (16 Digit)</label>
              <input id="nomor_kk" name="nomor_kk" required maxLength={16} minLength={16} className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow" placeholder="Masukkan 16 digit Nomor Kartu Keluarga" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="alamat" className="text-sm font-bold text-on-surface">Alamat Lengkap</label>
              <input id="alamat" name="alamat" required className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow" placeholder="Jl. Contoh No. 123" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="blok_nomor" className="text-sm font-bold text-on-surface">Blok / Nomor Rumah</label>
              <input id="blok_nomor" name="blok_nomor" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow" placeholder="Misal: Blok A/12" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Wilayah RT</label>
              <select name="rt_id" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow appearance-none">
                <option value="">— Pilih RT (Opsional, gunakan default jika kosong) —</option>
                {rtList.map(rt => (
                  <option key={rt.id} value={rt.id}>{rt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href="/kartu-keluarga" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">
            Batal
          </Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Menyimpan..." : "Simpan Data KK"}
          </button>
        </div>
      </form>
    </div>
  );
}
