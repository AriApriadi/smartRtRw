import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { pengumuman } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";

export default async function PengumumanPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  const pengumumanList = await db.select().from(pengumuman).orderBy(desc(pengumuman.is_pinned), desc(pengumuman.created_at));

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-surface mb-2 tracking-tight">Pengumuman Warga</h1>
          <p className="text-on-surface-variant text-sm">Informasi terkini dan pengumuman resmi dari pengurus RT/RW.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-dim transition-colors">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Filters
          </button>
          <Link href="/pengumuman/baru" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-tertiary to-tertiary-container text-on-tertiary px-5 py-2 rounded-full text-sm font-bold shadow-sm shadow-tertiary/20 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm">campaign</span>
            Buat Pengumuman
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {pengumumanList.length === 0 ? (
          <div className="col-span-full bg-surface-container-lowest rounded-3xl p-12 text-center text-on-surface-variant shadow-sm border border-outline-variant/10">
            <div className="flex flex-col items-center justify-center gap-4">
              <span className="material-symbols-outlined text-5xl opacity-30">notifications_off</span>
              <p className="text-lg font-medium">Belum ada pengumuman saat ini.</p>
            </div>
          </div>
        ) : (
          pengumumanList.map((p) => (
            <div key={p.id} className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/15 relative overflow-hidden group hover:shadow-md transition-shadow">
              {/* Colored accent top bar for pinned items */}
              {p.is_pinned && (
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-tertiary to-tertiary-container"></div>
              )}
              
              <div className="flex items-start justify-between gap-3 mb-4 mt-1">
                <h3 className="font-bold text-on-surface text-lg leading-tight group-hover:text-tertiary transition-colors">{p.judul}</h3>
                {p.is_pinned && (
                  <div className="p-1.5 rounded-full bg-tertiary-container text-on-tertiary-container shrink-0" title="Pinned Announcement">
                    <span className="material-symbols-outlined text-sm">push_pin</span>
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium mb-4">
                <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                {p.created_at?.toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
              
              <p className="text-sm line-clamp-4 text-on-surface-variant leading-relaxed whitespace-pre-line mb-6">
                {p.isi}
              </p>
              
              <div className="flex justify-between items-center pt-4 border-t border-outline-variant/15">
                <span className="text-xs font-medium px-2.5 py-1 bg-surface-container text-on-surface rounded-full">
                  Informasi Umum
                </span>
                <Link href={`/pengumuman/${p.id}`} className="text-tertiary hover:text-on-tertiary-container text-sm font-bold flex items-center gap-1 transition-colors">
                  Baca Selengkapnya
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
