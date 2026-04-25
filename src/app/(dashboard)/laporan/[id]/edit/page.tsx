"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateLaporan } from "@/app/actions/ticketing";
import Link from "next/link";

export default function EditLaporanPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({ status: "OPEN", catatan_resolusi: "", judul: "", nomor_tiket: "" });

  useEffect(() => {
    fetch(`/api/laporan/${id}`).then(r => r.json()).then(data => {
      if (data) setForm({
        status: data.status || "OPEN",
        catatan_resolusi: data.catatan_resolusi || "",
        judul: data.judul || "",
        nomor_tiket: data.nomor_tiket || "",
      });
      setFetching(false);
    }).catch(() => setFetching(false));
  }, [id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const result = await updateLaporan(id, { status: form.status, catatan_resolusi: form.catatan_resolusi });
    setLoading(false);
    if (result.success) {
      toast.success("Status laporan berhasil diperbarui");
      router.push("/laporan");
    } else {
      toast.error(result.error || "Gagal memperbarui laporan");
    }
  }

  if (fetching) {
    return (
      <div className="max-w-3xl mx-auto flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3 text-on-surface-variant">
          <svg className="animate-spin h-8 w-8" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
          <p className="text-sm">Memuat data laporan...</p>
        </div>
      </div>
    );
  }

  const selectClass = "w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow appearance-none";

  const statusColors: Record<string, string> = {
    OPEN: "bg-secondary-container text-on-secondary-container",
    IN_PROGRESS: "bg-primary-fixed text-on-primary-fixed",
    SELESAI: "bg-tertiary-container text-on-tertiary-container",
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/laporan" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Update Laporan</h1>
          <p className="text-on-surface-variant text-sm">Perbarui status dan catatan resolusi tiket pelaporan.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          {/* Ticket info header */}
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-error-container text-on-error-container">
              <span className="material-symbols-outlined">report_problem</span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-on-surface">{form.judul || "Laporan"}</h2>
              <p className="text-sm text-on-surface-variant font-mono">{form.nomor_tiket}</p>
            </div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${statusColors[form.status] || "bg-surface-container-highest text-on-surface"}`}>
              {form.status.replaceAll("_", " ")}
            </span>
          </div>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Status</label>
              <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className={selectClass}>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">Sedang Ditangani</option>
                <option value="SELESAI">Selesai</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-on-surface">Catatan Resolusi</label>
              <textarea
                value={form.catatan_resolusi}
                onChange={e => setForm({...form, catatan_resolusi: e.target.value})}
                placeholder="Jelaskan tindakan yang sudah dilakukan untuk menyelesaikan laporan ini..."
                className="w-full min-h-[140px] resize-y bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href="/laporan" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">Batal</Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Menyimpan..." : "Perbarui Status"}
          </button>
        </div>
      </form>
    </div>
  );
}
