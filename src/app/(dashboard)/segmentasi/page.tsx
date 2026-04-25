import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { warga } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { SegmentTabs } from "./segment-tabs";

type SegmentRow = {
  id: string;
  nama_lengkap: string;
  tanggal_lahir: Date;
  jenis_kelamin: string;
  usia: number;
};

function getAge(dateOfBirth: Date) {
  const today = new Date();
  let age = today.getFullYear() - dateOfBirth.getFullYear();
  const monthDiff = today.getMonth() - dateOfBirth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dateOfBirth.getDate())) {
    age--;
  }
  return age;
}

function toCsv(rows: SegmentRow[]) {
  const header = ["Nama", "Tanggal Lahir", "Jenis Kelamin", "Usia"];
  const body = rows.map((row) => [
    row.nama_lengkap,
    row.tanggal_lahir.toLocaleDateString("id-ID"),
    row.jenis_kelamin,
    String(row.usia),
  ]);

  return [header, ...body]
    .map((line) => line.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
    .join("\n");
}

export default async function SegmentasiPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  const allWarga = await db.select({
    id: warga.id,
    nama_lengkap: warga.nama_lengkap,
    tanggal_lahir: warga.tanggal_lahir,
    jenis_kelamin: warga.jenis_kelamin,
  }).from(warga).where(eq(warga.is_active, true));

  const normalizedRows: SegmentRow[] = allWarga
    .filter((row) => !!row.tanggal_lahir)
    .map((row) => {
      const dob = new Date(row.tanggal_lahir!);
      return {
        id: row.id,
        nama_lengkap: row.nama_lengkap,
        tanggal_lahir: dob,
        jenis_kelamin: row.jenis_kelamin,
        usia: getAge(dob),
      };
    });

  const balita = normalizedRows.filter((r) => r.usia >= 0 && r.usia <= 5);
  const anak = normalizedRows.filter((r) => r.usia >= 6 && r.usia <= 17);
  const dewasa = normalizedRows.filter((r) => r.usia >= 18 && r.usia <= 59);
  const lansia = normalizedRows.filter((r) => r.usia >= 60);
  const pemilihPemula = normalizedRows.filter((r) => r.usia === 17);

  const StatCard = ({ title, count, icon, bg }: { title: string, count: number, icon: string, bg: string }) => (
    <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-outline-variant/15 flex items-center gap-4 group hover:shadow-md transition-all">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${bg}`}>
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <div>
        <p className="text-sm font-medium text-on-surface-variant mb-0.5">{title}</p>
        <p className="text-2xl font-bold text-on-surface">{count}</p>
      </div>
    </div>
  );

  // Serialize dates for the client component
  const segments = {
    balita: { title: "Data Balita", desc: "Penduduk dengan rentang usia 0 hingga 5 tahun.", rows: balita.map(r => ({ ...r, tanggal_lahir: r.tanggal_lahir.toISOString() })), csv: toCsv(balita) },
    anak: { title: "Data Anak", desc: "Penduduk dengan rentang usia 6 hingga 17 tahun.", rows: anak.map(r => ({ ...r, tanggal_lahir: r.tanggal_lahir.toISOString() })), csv: toCsv(anak) },
    dewasa: { title: "Data Dewasa", desc: "Penduduk dengan rentang usia 18 hingga 59 tahun.", rows: dewasa.map(r => ({ ...r, tanggal_lahir: r.tanggal_lahir.toISOString() })), csv: toCsv(dewasa) },
    lansia: { title: "Data Lansia", desc: "Penduduk dengan usia 60 tahun ke atas.", rows: lansia.map(r => ({ ...r, tanggal_lahir: r.tanggal_lahir.toISOString() })), csv: toCsv(lansia) },
    pemilih: { title: "Data Pemilih Pemula", desc: "Penduduk yang tepat berusia 17 tahun.", rows: pemilihPemula.map(r => ({ ...r, tanggal_lahir: r.tanggal_lahir.toISOString() })), csv: toCsv(pemilihPemula) },
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface mb-2 tracking-tight">Segmentasi Warga</h1>
          <p className="text-on-surface-variant text-sm">Data analitik demografi penduduk berdasarkan usia dan kelompok rentan.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        <StatCard title="Balita (0-5 th)" count={balita.length} icon="child_care" bg="bg-tertiary-container text-on-tertiary-container" />
        <StatCard title="Anak (6-17 th)" count={anak.length} icon="escalator_warning" bg="bg-secondary-container text-on-secondary-container" />
        <StatCard title="Dewasa (18-59 th)" count={dewasa.length} icon="person" bg="bg-primary-container text-on-primary-container" />
        <StatCard title="Lansia (≥60 th)" count={lansia.length} icon="elderly" bg="bg-error-container text-on-error-container" />
        <StatCard title="Pemilih Pemula" count={pemilihPemula.length} icon="how_to_vote" bg="bg-surface-container-highest text-on-surface" />
      </div>

      {/* Tabs Section */}
      <SegmentTabs segments={segments} />
    </div>
  );
}
