"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { createWarga } from "@/app/actions/demographics";
import Link from "next/link";

export default function BaruWargaPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedKk = searchParams.get("kk") || "";
  const [loading, setLoading] = useState(false);
  const [kkList, setKkList] = useState<{ id: string; label: string }[]>([]);
  const [rtList, setRtList] = useState<{ id: string; label: string }[]>([]);

  useEffect(() => {
    fetch("/api/kartu-keluarga").then(r => r.json()).then(setKkList).catch(() => {});
    fetch("/api/rt").then(r => r.json()).then(setRtList).catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const f = new FormData(e.currentTarget);
    const result = await createWarga({
      nik: f.get("nik") as string,
      nama_lengkap: f.get("nama_lengkap") as string,
      tempat_lahir: f.get("tempat_lahir") as string,
      tanggal_lahir: f.get("tanggal_lahir") as string,
      jenis_kelamin: f.get("jenis_kelamin") as string,
      agama: f.get("agama") as string,
      status_perkawinan: f.get("status_perkawinan") as string,
      pekerjaan: f.get("pekerjaan") as string,
      kewarganegaraan: f.get("kewarganegaraan") as string,
      status_domisili: f.get("status_domisili") as string,
      golongan_darah: (f.get("golongan_darah") as string) || undefined,
      pendidikan_terakhir: (f.get("pendidikan_terakhir") as string) || undefined,
      hubungan_keluarga: f.get("hubungan_keluarga") as string,
      no_telepon: (f.get("no_telepon") as string) || undefined,
      kartu_keluarga_id: (f.get("kartu_keluarga_id") as string) || undefined,
      rt_id: (f.get("rt_id") as string) || undefined,
    });

    setLoading(false);
    if (result.success) {
      toast.success("Data Warga berhasil ditambahkan");
      router.push("/warga");
    } else {
      toast.error(result.error || "Gagal menambahkan data warga");
    }
  }

  const inputClass = "w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow";
  const selectClass = inputClass + " appearance-none";
  const labelClass = "text-sm font-bold text-on-surface";

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/warga" className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-on-surface hover:bg-surface-dim transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-1">Tambah Data Warga</h1>
          <p className="text-on-surface-variant text-sm">Masukkan data diri lengkap warga baru ke dalam sistem.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Kartu Keluarga Selection */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined">family_home</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Kartu Keluarga</h2>
              <p className="text-sm text-on-surface-variant">Pilih KK yang sudah terdaftar, atau kosongkan untuk membuat KK otomatis.</p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-1.5">
              <label className={labelClass}>Kartu Keluarga</label>
              <select name="kartu_keluarga_id" defaultValue={preselectedKk} className={selectClass}>
                <option value="">— Buat KK Baru Otomatis —</option>
                {kkList.map(kk => (
                  <option key={kk.id} value={kk.id}>{kk.label}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Hubungan dalam Keluarga</label>
              <select name="hubungan_keluarga" required className={selectClass}>
                <option value="KEPALA KELUARGA">Kepala Keluarga</option>
                <option value="ISTRI">Istri</option>
                <option value="ANAK">Anak</option>
                <option value="MENANTU">Menantu</option>
                <option value="CUCU">Cucu</option>
                <option value="ORANG TUA">Orang Tua</option>
                <option value="FAMILI LAIN">Famili Lain</option>
                <option value="LAINNYA">Lainnya</option>
              </select>
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <label className={labelClass}>Wilayah RT (Opsional jika memilih KK yang sudah ada)</label>
              <select name="rt_id" className={selectClass}>
                <option value="">— Mengikuti RT dari KK, atau pilih RT baru —</option>
                {rtList.map(rt => (
                  <option key={rt.id} value={rt.id}>{rt.label}</option>
                ))}
              </select>
              <p className="text-[11px] text-on-surface-variant">Jika dikosongkan saat membuat KK otomatis, warga akan dimasukkan ke RT default.</p>
            </div>
          </div>
        </div>

        {/* Identitas Pribadi */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/15">
            <div className="p-2 rounded-xl bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined">person_add</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">Identitas Pribadi</h2>
              <p className="text-sm text-on-surface-variant">Data sesuai KTP / Akta</p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-1.5">
              <label className={labelClass}>NIK (16 Digit)</label>
              <input name="nik" required maxLength={16} minLength={16} className={inputClass} placeholder="Masukkan 16 digit NIK" />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Nama Lengkap</label>
              <input name="nama_lengkap" required className={inputClass} placeholder="Sesuai KTP" />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Tempat Lahir</label>
              <input name="tempat_lahir" required className={inputClass} placeholder="Kota / Kabupaten" />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Tanggal Lahir</label>
              <input name="tanggal_lahir" type="date" required className={inputClass} />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Jenis Kelamin</label>
              <select name="jenis_kelamin" required className={selectClass}>
                <option value="">Pilih...</option>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Golongan Darah</label>
              <select name="golongan_darah" className={selectClass}>
                <option value="">Tidak diketahui</option>
                <option value="A">A</option><option value="B">B</option>
                <option value="AB">AB</option><option value="O">O</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Agama</label>
              <select name="agama" required className={selectClass}>
                <option value="">Pilih...</option>
                <option value="ISLAM">Islam</option><option value="KRISTEN">Kristen</option>
                <option value="KATOLIK">Katolik</option><option value="HINDU">Hindu</option>
                <option value="BUDDHA">Buddha</option><option value="KONGHUCU">Konghucu</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Status Perkawinan</label>
              <select name="status_perkawinan" required className={selectClass}>
                <option value="">Pilih...</option>
                <option value="BELUM KAWIN">Belum Kawin</option><option value="KAWIN">Kawin</option>
                <option value="CERAI HIDUP">Cerai Hidup</option><option value="CERAI MATI">Cerai Mati</option>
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
              <p className="text-sm text-on-surface-variant">Informasi pekerjaan, pendidikan, dan domisili</p>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-1.5">
              <label className={labelClass}>Pekerjaan</label>
              <input name="pekerjaan" className={inputClass} placeholder="Pekerjaan saat ini" />
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Pendidikan Terakhir</label>
              <select name="pendidikan_terakhir" className={selectClass}>
                <option value="">Pilih...</option>
                <option value="TIDAK SEKOLAH">Tidak Sekolah</option>
                <option value="SD">SD / Sederajat</option>
                <option value="SMP">SMP / Sederajat</option>
                <option value="SMA">SMA / Sederajat</option>
                <option value="D3">Diploma (D3)</option>
                <option value="S1">Sarjana (S1)</option>
                <option value="S2">Magister (S2)</option>
                <option value="S3">Doktor (S3)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Kewarganegaraan</label>
              <select name="kewarganegaraan" defaultValue="WNI" className={selectClass}>
                <option value="WNI">WNI</option><option value="WNA">WNA</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className={labelClass}>Status Domisili</label>
              <select name="status_domisili" required className={selectClass}>
                <option value="">Pilih...</option>
                <option value="TETAP">Tetap (KTP Sini)</option>
                <option value="SEMENTARA">Sementara</option>
                <option value="KONTRAKAN">Kontrakan / Kost</option>
              </select>
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label className={labelClass}>No. Telepon / WhatsApp</label>
              <input name="no_telepon" className={inputClass} placeholder="08xxxxxxxxxx" />
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-end gap-3 pt-4">
          <Link href="/warga" className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full text-sm font-bold hover:bg-surface-dim transition-colors">Batal</Link>
          <button type="submit" disabled={loading} className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? "Menyimpan..." : "Simpan Data Warga"}
          </button>
        </div>
      </form>
    </div>
  );
}
