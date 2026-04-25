"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateWarga } from "@/app/actions/demographics";
import Link from "next/link";

export default function EditWargaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    nama_lengkap: "", tempat_lahir: "", tanggal_lahir: "",
    jenis_kelamin: "L", agama: "ISLAM", golongan_darah: "",
    status_perkawinan: "BELUM KAWIN", pekerjaan: "", pendidikan_terakhir: "",
    kewarganegaraan: "WNI", hubungan_keluarga: "KEPALA KELUARGA",
    no_telepon: "", status_domisili: "TETAP", rt_id: "",
  });
  const [rtList, setRtList] = useState<{ id: string; label: string }[]>([]);

  useEffect(() => {
    fetch("/api/rt").then(r => r.json()).then(setRtList).catch(() => {});
    fetch(`/api/warga/${id}`).then(r => r.json()).then(data => {
      if (data) {
        setForm({
          nama_lengkap: data.nama_lengkap || "",
          tempat_lahir: data.tempat_lahir || "",
          tanggal_lahir: data.tanggal_lahir || "",
          jenis_kelamin: data.jenis_kelamin || "L",
          agama: data.agama || "ISLAM",
          golongan_darah: data.golongan_darah || "",
          status_perkawinan: data.status_perkawinan || "BELUM KAWIN",
          pekerjaan: data.pekerjaan || "",
          pendidikan_terakhir: data.pendidikan_terakhir || "",
          kewarganegaraan: data.kewarganegaraan || "WNI",
          hubungan_keluarga: data.hubungan_keluarga || "KEPALA KELUARGA",
          no_telepon: "", // cannot pre-fill encrypted phone
          status_domisili: data.status_domisili || "TETAP",
          rt_id: data.rt_id || "",
        });
      }
      setFetching(false);
    }).catch(() => setFetching(false));
  }, [id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const result = await updateWarga(id, {
      ...form,
      golongan_darah: form.golongan_darah || undefined,
      pendidikan_terakhir: form.pendidikan_terakhir || undefined,
      no_telepon: form.no_telepon || undefined,
      rt_id: form.rt_id || undefined,
    });
    setLoading(false);
    if (result.success) {
      toast.success("Data warga berhasil diperbarui");
      router.push(`/warga/${id}`);
    } else {
      toast.error(result.error || "Gagal memperbarui data");
    }
  }

  if (fetching) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-3 text-on-surface-variant">
          <svg className="animate-spin h-8 w-8" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
          <p className="text-sm">Memuat data warga...</p>
        </div>
      </div>
    );
  }

  const inputClass = "w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow";
  const selectClass = inputClass + " appearance-none";
  const labelClass = "text-sm font-bold text-on-surface";

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href={`/warga/${id}`} className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Edit Data Warga</h1>
          <p className="text-on-surface-variant text-sm">Perbarui informasi warga yang terdaftar.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Identitas Pribadi */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined">person</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Identitas Pribadi</h2>
              <p className="text-sm text-on-surface-variant">Data sesuai KTP / Akta</p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2 space-y-1.5">
              <label className={labelClass}>Nama Lengkap</label>
              <input value={form.nama_lengkap} onChange={e => setForm({...form, nama_lengkap: e.target.value})} required className={inputClass} />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Tempat Lahir</label>
              <input value={form.tempat_lahir} onChange={e => setForm({...form, tempat_lahir: e.target.value})} required className={inputClass} />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Tanggal Lahir</label>
              <input type="date" value={form.tanggal_lahir} onChange={e => setForm({...form, tanggal_lahir: e.target.value})} required className={inputClass} />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Jenis Kelamin</label>
              <select value={form.jenis_kelamin} onChange={e => setForm({...form, jenis_kelamin: e.target.value})} className={selectClass}>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Golongan Darah</label>
              <select value={form.golongan_darah} onChange={e => setForm({...form, golongan_darah: e.target.value})} className={selectClass}>
                <option value="">Tidak diketahui</option>
                <option value="A">A</option><option value="B">B</option>
                <option value="AB">AB</option><option value="O">O</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Agama</label>
              <select value={form.agama} onChange={e => setForm({...form, agama: e.target.value})} className={selectClass}>
                <option>ISLAM</option><option>KRISTEN</option><option>KATOLIK</option>
                <option>HINDU</option><option>BUDDHA</option><option>KONGHUCU</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Status Perkawinan</label>
              <select value={form.status_perkawinan} onChange={e => setForm({...form, status_perkawinan: e.target.value})} className={selectClass}>
                <option>BELUM KAWIN</option><option>KAWIN</option>
                <option>CERAI HIDUP</option><option>CERAI MATI</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Tambahan */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-tertiary-container text-on-tertiary-container">
              <span className="material-symbols-outlined">badge</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Data Tambahan</h2>
              <p className="text-sm text-on-surface-variant">Pekerjaan, pendidikan, dan domisili</p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-1.5">
              <label className={labelClass}>Hubungan dalam Keluarga</label>
              <select value={form.hubungan_keluarga} onChange={e => setForm({...form, hubungan_keluarga: e.target.value})} className={selectClass}>
                <option value="KEPALA KELUARGA">Kepala Keluarga</option>
                <option value="ISTRI">Istri</option><option value="ANAK">Anak</option>
                <option value="MENANTU">Menantu</option><option value="CUCU">Cucu</option>
                <option value="ORANG TUA">Orang Tua</option><option value="FAMILI LAIN">Famili Lain</option>
                <option value="LAINNYA">Lainnya</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Pekerjaan</label>
              <input value={form.pekerjaan} onChange={e => setForm({...form, pekerjaan: e.target.value})} className={inputClass} />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Pendidikan Terakhir</label>
              <select value={form.pendidikan_terakhir} onChange={e => setForm({...form, pendidikan_terakhir: e.target.value})} className={selectClass}>
                <option value="">Pilih...</option>
                <option value="TIDAK SEKOLAH">Tidak Sekolah</option>
                <option value="SD">SD / Sederajat</option><option value="SMP">SMP / Sederajat</option>
                <option value="SMA">SMA / Sederajat</option><option value="D3">Diploma (D3)</option>
                <option value="S1">Sarjana (S1)</option><option value="S2">Magister (S2)</option>
                <option value="S3">Doktor (S3)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Kewarganegaraan</label>
              <select value={form.kewarganegaraan} onChange={e => setForm({...form, kewarganegaraan: e.target.value})} className={selectClass}>
                <option value="WNI">WNI</option><option value="WNA">WNA</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Status Domisili</label>
              <select value={form.status_domisili} onChange={e => setForm({...form, status_domisili: e.target.value})} className={selectClass}>
                <option value="TETAP">Tetap</option><option value="SEMENTARA">Sementara</option>
                <option value="KONTRAKAN">Kontrakan / Kost</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>No. Telepon / WhatsApp</label>
              <input value={form.no_telepon} onChange={e => setForm({...form, no_telepon: e.target.value})} className={inputClass} placeholder="Kosongkan jika tidak berubah" />
              <p className="text-[11px] text-on-surface-variant">Kosongkan jika tidak ingin mengubah nomor telepon.</p>
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <label className={labelClass}>Wilayah RT</label>
              <select value={form.rt_id} onChange={e => setForm({...form, rt_id: e.target.value})} className={selectClass}>
                <option value="">— Mengikuti RT dari KK —</option>
                {rtList.map(rt => (
                  <option key={rt.id} value={rt.id}>{rt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href={`/warga/${id}`} className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">Batal</Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </div>
  );
}
