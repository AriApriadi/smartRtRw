import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { warga, kartu_keluarga, surat } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect("/login");
  }

  const totalWargaResult = await db.select({ count: sql<number>`count(*)` }).from(warga).where(eq(warga.is_active, true));
  const totalWarga = totalWargaResult[0].count;

  const totalKkResult = await db.select({ count: sql<number>`count(*)` }).from(kartu_keluarga).where(eq(kartu_keluarga.is_active, true));
  const totalKk = totalKkResult[0].count;

  const pendingSuratResult = await db.select({ count: sql<number>`count(*)` }).from(surat).where(eq(surat.status, "TUNGGU_RT"));
  const pendingSurat = pendingSuratResult[0].count;

  return (
    <div className="max-w-7xl mx-auto w-full space-y-12">
      {/* Page Header & Primary Action */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Ringkasan</h2>
          <p className="text-on-surface-variant text-lg">Selamat datang, {session.user.name}. Berikut kondisi terkini lingkungan Anda.</p>
        </div>
        <Link href="/warga/baru" className="bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full py-3 px-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] font-semibold flex justify-center items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap">
          <span className="material-symbols-outlined" data-icon="person_add">person_add</span>
          Tambah Warga
        </Link>
      </div>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stat Card 1 */}
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <span className="text-on-surface-variant text-sm font-semibold uppercase tracking-wider">Total Warga</span>
            <div className="bg-primary-fixed/20 p-2 rounded-full text-primary">
              <span className="material-symbols-outlined text-xl" data-icon="groups">groups</span>
            </div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-on-surface mb-1">{totalWarga}</div>
            <div className="text-xs text-primary font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]" data-icon="trending_up">trending_up</span>
              Anggota Aktif
            </div>
          </div>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <span className="text-on-surface-variant text-sm font-semibold uppercase tracking-wider">Kartu Keluarga</span>
            <div className="bg-secondary-fixed/50 p-2 rounded-full text-secondary">
              <span className="material-symbols-outlined text-xl" data-icon="family_home">family_home</span>
            </div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-on-surface mb-1">{totalKk}</div>
            <div className="text-xs text-on-surface-variant">Rumah Tangga Terdaftar</div>
          </div>
        </div>

        {/* Stat Card 3 */}
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex flex-col justify-between h-40 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-tertiary-container/10 rounded-full blur-xl"></div>
          <div className="flex justify-between items-start relative z-10">
            <span className="text-on-surface-variant text-sm font-semibold uppercase tracking-wider">Surat Menunggu</span>
            <div className="bg-tertiary-fixed-dim/30 p-2 rounded-full text-tertiary-container">
              <span className="material-symbols-outlined text-xl" data-icon="pending_actions">pending_actions</span>
            </div>
          </div>
          <div className="relative z-10">
            <div className="text-4xl font-extrabold text-on-surface mb-1">{pendingSurat}</div>
            <div className="text-xs text-tertiary-container font-medium flex items-center gap-1">
              {pendingSurat > 0 ? (
                <>
                  <span className="material-symbols-outlined text-[14px]" data-icon="warning">warning</span>
                  Perlu ditinjau
                </>
              ) : (
                <>Semua sudah ditangani</>
              )}
            </div>
          </div>
        </div>

        {/* Stat Card 4 */}
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <span className="text-on-surface-variant text-sm font-semibold uppercase tracking-wider">Saldo Kas</span>
            <div className="bg-surface-container p-2 rounded-full text-on-surface">
              <span className="material-symbols-outlined text-xl" data-icon="account_balance_wallet">account_balance_wallet</span>
            </div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-on-surface mb-1">Rp 0</div>
            <div className="text-xs text-primary font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]" data-icon="arrow_upward">arrow_upward</span>
              Fitur segera hadir
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Activity Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold text-on-surface tracking-tight">Aktivitas Terbaru</h3>
            <button className="text-primary text-sm font-semibold hover:underline">Lihat Semua</button>
          </div>
          
          <div className="bg-surface-container-low rounded-xl p-2 space-y-2">
            {/* Activity Item 1 */}
            <div className="bg-surface-container-lowest p-5 rounded-lg flex gap-4 items-start shadow-sm transition-all hover:shadow-[0_12px_40px_rgba(25,28,29,0.06)] cursor-pointer">
              <div className="mt-1 w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary-container shrink-0">
                <span className="material-symbols-outlined" data-icon="draft">draft</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-on-surface text-lg">Sistem Aktif</h4>
                  <span className="text-xs text-on-surface-variant bg-surface px-2 py-1 rounded-sm">Baru saja</span>
                </div>
                <p className="text-on-surface-variant text-sm">Dasbor SmartRT/RW sudah aktif dan siap untuk penginputan data warga.</p>
                <div className="mt-3 flex gap-2">
                  <span className="bg-secondary-container text-on-secondary-container text-xs px-3 py-1 rounded-sm font-medium">System</span>
                </div>
              </div>
            </div>
            
            {/* Activity Item 2 */}
            <div className="bg-surface-container-lowest p-5 rounded-lg flex gap-4 items-start shadow-sm transition-all hover:shadow-[0_12px_40px_rgba(25,28,29,0.06)] cursor-pointer">
              <div className="mt-1 w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant shrink-0">
                <span className="material-symbols-outlined" data-icon="campaign">campaign</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-on-surface text-lg">Modul Pengumuman Aktif</h4>
                  <span className="text-xs text-on-surface-variant bg-surface px-2 py-1 rounded-sm">Kemarin</span>
                </div>
                <p className="text-on-surface-variant text-sm">Anda dapat mengirim pengumuman ke seluruh warga secara instan.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Calendar & Quick Actions */}
        <div className="space-y-8">
          {/* High Priority Banner */}
          <div className="bg-tertiary-container rounded-xl p-6 relative overflow-hidden shadow-[0_12px_40px_rgba(25,28,29,0.06)]">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3 text-on-tertiary-container">
                <span className="material-symbols-outlined" data-icon="info">info</span>
                <span className="font-bold uppercase tracking-wider text-sm">Langkah Selanjutnya</span>
              </div>
              <h4 className="text-on-tertiary text-lg font-semibold mb-2">Input Data Penduduk</h4>
              <p className="text-on-tertiary-container text-sm mb-4">Mulai dengan menambahkan data Kartu Keluarga dan anggota keluarga untuk mengaktifkan seluruh fitur sistem.</p>
              <Link href="/kartu-keluarga/baru">
                <button className="bg-on-tertiary text-tertiary-container px-4 py-2 rounded-full text-sm font-bold hover:bg-surface transition-colors">Tambah Data</button>
              </Link>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-on-surface tracking-tight">Agenda Mendatang</h3>
              <button className="text-on-surface-variant p-1 hover:bg-surface-container rounded-full transition-colors">
                <span className="material-symbols-outlined" data-icon="more_horiz">more_horiz</span>
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Event 1 */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center min-w-[48px]">
                  <span className="text-xs font-semibold text-primary uppercase">Okt</span>
                  <span className="text-2xl font-black text-on-surface leading-none mt-1">28</span>
                </div>
                <div className="border-l-2 border-surface-variant pl-4 py-1">
                  <h4 className="font-semibold text-on-surface mb-1">Rapat Sumpah Pemuda</h4>
                  <p className="text-sm text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]" data-icon="schedule">schedule</span>
                    19:00 PM - Balai Warga
                  </p>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-6 bg-surface-container-highest text-on-surface rounded-full py-2 px-4 font-semibold text-sm hover:bg-surface-dim transition-colors border-none">
              Kalender Lengkap
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
