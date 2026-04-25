"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createRw } from "@/app/actions/hierarchy";
import Link from "next/link";

export default function BaruRwPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const result = await createRw({
      nomor_rw: formData.get("nomor_rw") as string,
      nama: formData.get("nama") as string,
      kelurahan: formData.get("kelurahan") as string,
      kecamatan: formData.get("kecamatan") as string,
      kota: formData.get("kota") as string,
      provinsi: formData.get("provinsi") as string,
    });

    setLoading(false);

    if (result.success) {
      toast.success("Data RW berhasil ditambahkan");
      router.push("/pengaturan/wilayah");
    } else {
      toast.error(result.error || "Gagal menambahkan data RW");
    }
  }

  const inputClass = "w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow";

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/pengaturan/wilayah" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Tambah RW Baru</h1>
          <p className="text-on-surface-variant text-sm">Daftarkan Rukun Warga baru beserta informasi wilayah administratifnya.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Nomor RW</label>
              <input name="nomor_rw" required className={inputClass} placeholder="Contoh: 001, 002, dst" />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Nama/Alias</label>
              <input name="nama" required className={inputClass} placeholder="Contoh: RW 001 / RW Anggrek" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Kelurahan/Desa</label>
              <input name="kelurahan" required className={inputClass} placeholder="Nama Kelurahan" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Kecamatan</label>
              <input name="kecamatan" required className={inputClass} placeholder="Nama Kecamatan" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Kota/Kabupaten</label>
              <input name="kota" required className={inputClass} placeholder="Nama Kota/Kabupaten" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Provinsi</label>
              <input name="provinsi" required className={inputClass} placeholder="Nama Provinsi" />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Link href="/pengaturan/wilayah" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">Batal</Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Menyimpan..." : "Simpan Data RW"}
          </button>
        </div>
      </form>
    </div>
  );
}
