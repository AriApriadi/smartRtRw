"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createRt } from "@/app/actions/hierarchy";
import Link from "next/link";

export default function BaruRtPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [rwList, setRwList] = useState<{ id: string; nomor_rw: string; nama: string }[]>([]);

  useEffect(() => {
    fetch("/api/rw").then(r => r.json()).then(setRwList).catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const result = await createRt({
      rw_id: formData.get("rw_id") as string,
      nomor_rt: formData.get("nomor_rt") as string,
      nama: (formData.get("nama") as string) || undefined,
    });

    setLoading(false);

    if (result.success) {
      toast.success("Data RT berhasil ditambahkan");
      router.push("/pengaturan/wilayah");
    } else {
      toast.error(result.error || "Gagal menambahkan data RT");
    }
  }

  const inputClass = "w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow";

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/pengaturan/wilayah" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Tambah RT Baru</h1>
          <p className="text-on-surface-variant text-sm">Daftarkan Rukun Tetangga baru di bawah lingkungan RW.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Pilih Rukun Warga (RW)</label>
              <select name="rw_id" required className={inputClass + " appearance-none"}>
                <option value="">— Pilih RW —</option>
                {rwList.map(r => (
                  <option key={r.id} value={r.id}>{r.nama} (RW {r.nomor_rw})</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Nomor RT</label>
              <input name="nomor_rt" required className={inputClass} placeholder="Contoh: 001, 002, 05A" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Nama/Alias (Opsional)</label>
              <input name="nama" className={inputClass} placeholder="Contoh: RT 001 / Blok Anggrek" />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Link href="/pengaturan/wilayah" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">Batal</Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Menyimpan..." : "Simpan Data RT"}
          </button>
        </div>
      </form>
    </div>
  );
}
