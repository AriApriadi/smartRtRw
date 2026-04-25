"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateKartuKeluarga } from "@/app/actions/demographics";
import Link from "next/link";

export default function EditKKPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({ alamat: "", blok_nomor: "", rt_id: "" });
  const [rtList, setRtList] = useState<{ id: string; label: string }[]>([]);

  useEffect(() => {
    fetch("/api/rt").then(r => r.json()).then(setRtList).catch(() => {});
    fetch(`/api/kartu-keluarga/${id}`).then(r => r.json()).then(data => {
      if (data) setForm({ alamat: data.alamat || "", blok_nomor: data.blok_nomor || "", rt_id: data.rt_id || "" });
      setFetching(false);
    }).catch(() => setFetching(false));
  }, [id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const result = await updateKartuKeluarga(id, {
      ...form,
      rt_id: form.rt_id || undefined,
    });
    setLoading(false);
    if (result.success) {
      toast.success("Data KK berhasil diperbarui");
      router.push(`/kartu-keluarga/${id}`);
    } else {
      toast.error(result.error || "Gagal memperbarui data");
    }
  }

  if (fetching) {
    return (
      <div className="max-w-3xl mx-auto flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3 text-on-surface-variant">
          <svg className="animate-spin h-8 w-8" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
          <p className="text-sm">Memuat data KK...</p>
        </div>
      </div>
    );
  }

  const inputClass = "w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow";

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href={`/kartu-keluarga/${id}`} className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Edit Kartu Keluarga</h1>
          <p className="text-on-surface-variant text-sm">Perbarui data rumah tangga terdaftar.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined">family_home</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Data Kartu Keluarga</h2>
              <p className="text-sm text-on-surface-variant">Informasi alamat dan lokasi rumah tangga</p>
            </div>
          </div>
          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Alamat Lengkap</label>
              <textarea value={form.alamat} onChange={e => setForm({...form, alamat: e.target.value})} required className={inputClass + " min-h-[100px] resize-y"} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Blok / Nomor Rumah</label>
              <input value={form.blok_nomor} onChange={e => setForm({...form, blok_nomor: e.target.value})} className={inputClass} placeholder="Contoh: Blok A No. 12" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Wilayah RT</label>
              <select value={form.rt_id} onChange={e => setForm({...form, rt_id: e.target.value})} className={inputClass + " appearance-none"}>
                <option value="">— Pilih RT (Opsional, gunakan default jika kosong) —</option>
                {rtList.map(rt => (
                  <option key={rt.id} value={rt.id}>{rt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href={`/kartu-keluarga/${id}`} className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">Batal</Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </div>
  );
}
