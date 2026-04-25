"use client";

import { useState } from "react";

type SegmentRowSerialized = {
  id: string;
  nama_lengkap: string;
  tanggal_lahir: string;
  jenis_kelamin: string;
  usia: number;
};

type SegmentData = {
  title: string;
  desc: string;
  rows: SegmentRowSerialized[];
  csv: string;
};

type Props = {
  segments: Record<string, SegmentData>;
};

const tabKeys = [
  { key: "balita", label: "Balita" },
  { key: "anak", label: "Anak" },
  { key: "dewasa", label: "Dewasa" },
  { key: "lansia", label: "Lansia" },
  { key: "pemilih", label: "Pemilih Pemula" },
];

export function SegmentTabs({ segments }: Props) {
  const [activeTab, setActiveTab] = useState("balita");
  const current = segments[activeTab];

  return (
    <div className="space-y-6">
      {/* Tab Bar */}
      <div className="overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
        <div className="flex p-1 bg-surface-container-low rounded-full min-w-max w-fit">
          {tabKeys.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === key
                  ? "bg-primary text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest/50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Segment Table */}
      {current && (
        <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/15 overflow-hidden">
          <div className="p-6 border-b border-outline-variant/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-xl font-bold text-on-surface">{current.title}</h3>
              <p className="text-sm text-on-surface-variant mt-1">{current.desc}</p>
            </div>
            <a
              href={`data:text/csv;charset=utf-8,${encodeURIComponent(current.csv)}`}
              download={`${current.title.toLowerCase().replaceAll(" ", "-")}.csv`}
              className="flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-dim transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              Export CSV
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider font-semibold">
                  <th className="p-4">Nama Lengkap</th>
                  <th className="p-4 hidden sm:table-cell">Tanggal Lahir</th>
                  <th className="p-4 hidden md:table-cell">Jenis Kelamin</th>
                  <th className="p-4 text-right">Usia</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-outline-variant/10">
                {current.rows.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-on-surface-variant">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-4xl opacity-50">person_off</span>
                        <p>Tidak ada data di segmen ini.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  current.rows.map((row) => {
                    const initials = row.nama_lengkap.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
                    const dob = new Date(row.tanggal_lahir);
                    return (
                      <tr key={row.id} className="hover:bg-surface-container-low/50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs shrink-0">
                              {initials}
                            </div>
                            <div className="font-medium text-on-surface whitespace-nowrap">{row.nama_lengkap}</div>
                          </div>
                        </td>
                        <td className="p-4 hidden sm:table-cell text-on-surface-variant">
                          {dob.toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="p-4 hidden md:table-cell text-on-surface-variant">
                          {row.jenis_kelamin}
                        </td>
                        <td className="p-4 text-right font-medium">
                          {row.usia} <span className="text-xs text-on-surface-variant font-normal">th</span>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
          {current.rows.length > 0 && (
            <div className="bg-surface-container-low p-4 flex items-center justify-between text-xs text-on-surface-variant">
              <div>Menampilkan {current.rows.length} data</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
