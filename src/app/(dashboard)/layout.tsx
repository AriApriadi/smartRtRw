"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
    { href: "/kartu-keluarga", label: "Kartu Keluarga", icon: "family_home" },
    { href: "/warga", label: "Warga", icon: "group" },
    { href: "/surat", label: "Persuratan", icon: "description" },
    { href: "/keuangan", label: "Keuangan", icon: "account_balance_wallet" },
    { href: "/transparansi", label: "Transparansi", icon: "account_balance" },
    { href: "/segmentasi", label: "Segmentasi", icon: "analytics" },
    { href: "/laporan", label: "Pelaporan", icon: "report_problem" },
    { href: "/pengumuman", label: "Pengumuman", icon: "campaign" },
    { href: "/tagihan", label: "Tagihan Iuran", icon: "receipt" },
  ];

  if (!isMounted) return null;

  const NavLinks = () => (
    <div className="flex-1 px-3 flex flex-col gap-1 overflow-y-auto scrollbar-thin">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
              ? "bg-primary text-on-primary shadow-md shadow-primary/25"
              : "text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface"
              }`}
          >
            <span
              className={`material-symbols-outlined text-xl transition-all ${isActive ? '' : 'group-hover:scale-110'}`}
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
            >{item.icon}</span>
            <span>{item.label}</span>
            {isActive && (
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-on-primary/60 animate-pulse"></span>
            )}
          </Link>
        );
      })}
    </div>
  );

  const userInitials = session?.user?.name
    ? session.user.name.split(" ").map((n: string) => n[0]).join("").substring(0, 2).toUpperCase()
    : "AD";

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col md:flex-row w-full">
      {/* Desktop Sidebar */}
      <nav className="hidden md:flex h-screen w-[270px] fixed left-0 top-0 z-50 flex-col bg-surface-container-lowest border-r border-outline-variant/10">
        {/* Sidebar Header */}
        <div className="px-6 pt-7 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary shadow-md shadow-primary/20">
              <span className="material-symbols-outlined text-xl">apartment</span>
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-on-surface tracking-tight leading-tight">SmartRT/RW</h1>
              <p className="text-[11px] text-on-surface-variant font-medium">Management Hub</p>
            </div>
          </div>
        </div>

        {/* Section Label */}
        <div className="px-7 mb-2">
          <span className="text-[10px] font-bold text-on-surface-variant/50 uppercase tracking-[0.15em]">Menu Utama</span>
        </div>

        {/* Navigation */}
        <NavLinks />

        {/* CTA Button */}
        <div className="px-4 py-3">
          <Link href="/pengumuman/baru" className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold shadow-lg shadow-primary/15 flex items-center justify-center gap-2 text-sm hover:shadow-xl hover:shadow-primary/25 transition-all active:scale-[0.98]">
            <span className="material-symbols-outlined text-lg">campaign</span>
            Kirim Pengumuman
          </Link>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-outline-variant/10 mx-4 pt-3 pb-4 mt-1">
          <Link href="/pengaturan/wilayah" className="flex items-center gap-3 text-on-surface-variant px-3 py-2.5 hover:bg-surface-container-highest rounded-xl transition-all text-xs font-medium">
            <span className="material-symbols-outlined text-lg">settings</span>
            <span>Pengaturan</span>
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 text-error px-3 py-2.5 hover:bg-error-container/30 rounded-xl transition-all text-xs font-medium">
            <span className="material-symbols-outlined text-lg">logout</span>
            <span>Keluar</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-[270px] flex flex-col min-h-screen w-full">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-40 bg-surface-container-lowest/85 backdrop-blur-xl border-b border-outline-variant/8 flex items-center justify-between px-4 md:px-8 h-16 w-full">
          {/* Left: Mobile menu + Page context */}
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger className="md:hidden text-on-surface hover:bg-surface-container-highest p-2 -ml-1 rounded-xl transition-colors">
                <span className="material-symbols-outlined text-2xl">menu</span>
              </SheetTrigger>
              <SheetContent side="left" className="w-[270px] p-0 bg-surface-container-lowest pt-6">
                <div className="px-6 mb-6 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary shadow-md shadow-primary/20">
                    <span className="material-symbols-outlined text-xl">apartment</span>
                  </div>
                  <div>
                    <h1 className="text-lg font-extrabold text-on-surface tracking-tight">SmartRT/RW</h1>
                    <p className="text-[11px] text-on-surface-variant font-medium">Management Hub</p>
                  </div>
                </div>
                <div className="px-7 mb-2">
                  <span className="text-[10px] font-bold text-on-surface-variant/50 uppercase tracking-[0.15em]">Menu Utama</span>
                </div>
                <NavLinks />
                <div className="border-t border-outline-variant/10 mx-4 pt-3 pb-4 mt-4">
                  <Link href="/pengaturan/wilayah" className="w-full flex items-center gap-3 text-on-surface-variant px-3 py-2.5 hover:bg-surface-container-highest rounded-xl transition-all text-xs font-medium mb-1">
                    <span className="material-symbols-outlined text-lg">settings</span>
                    <span>Pengaturan</span>
                  </Link>
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 text-error px-3 py-2.5 hover:bg-error-container/30 rounded-xl transition-all text-xs font-medium">
                    <span className="material-symbols-outlined text-lg">logout</span>
                    <span>Keluar</span>
                  </button>
                </div>
              </SheetContent>
            </Sheet>

            {/* Breadcrumb-style title */}
            <div className="hidden md:flex items-center gap-2 text-sm">
              <span className="text-on-surface-variant font-medium">SmartRT/RW</span>
              <span className="text-outline-variant">/</span>
              <span className="text-on-surface font-semibold capitalize">
                {pathname.split('/').filter(Boolean)[0] || 'Dashboard'}
              </span>
            </div>
            <h2 className="text-lg font-bold text-on-surface tracking-tight md:hidden">SmartRT/RW</h2>
          </div>

          {/* Right: Actions + User */}
          <div className="flex items-center gap-2">
            <button className="relative hover:bg-surface-container-highest transition-colors p-2.5 rounded-xl text-on-surface-variant hover:text-on-surface">
              <span className="material-symbols-outlined text-xl">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error ring-2 ring-surface-container-lowest"></span>
            </button>

            <div className="w-px h-6 bg-outline-variant/15 mx-1 hidden sm:block"></div>

            <div className="relative group cursor-pointer">
              <div className="flex items-center gap-3 hover:bg-surface-container-highest rounded-xl px-3 py-2 transition-colors">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold text-on-surface leading-tight">{session?.user?.name || 'Admin'}</p>
                  <p className="text-[11px] text-on-surface-variant leading-tight">Administrator</p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary flex items-center justify-center font-bold text-sm shadow-sm">
                  {userInitials}
                </div>
              </div>
              {/* Dropdown */}
              <div className="absolute right-0 mt-1 w-52 bg-surface-container-lowest border border-outline-variant/15 rounded-2xl shadow-xl shadow-on-surface/8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 p-1.5">
                <div className="px-3 py-2.5 border-b border-outline-variant/10 mb-1">
                  <p className="text-sm font-semibold text-on-surface">{session?.user?.name}</p>
                  <p className="text-xs text-on-surface-variant truncate">{session?.user?.email}</p>
                </div>
                <Link href="#" className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-on-surface hover:bg-surface-container-highest rounded-xl transition-colors">
                  <span className="material-symbols-outlined text-lg">person</span>
                  Profil Saya
                </Link>
                <Link href="/pengaturan/wilayah" className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-on-surface hover:bg-surface-container-highest rounded-xl transition-colors">
                  <span className="material-symbols-outlined text-lg">settings</span>
                  Pengaturan
                </Link>
                <div className="border-t border-outline-variant/10 mt-1 pt-1">
                  <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-error hover:bg-error-container/30 rounded-xl transition-colors">
                    <span className="material-symbols-outlined text-lg">logout</span>
                    Keluar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 bg-surface p-4 md:p-6 lg:p-10 w-full overflow-x-hidden">
          {children}
        </div>
      </main>

      {/* Custom scrollbar styles */}
      <style jsx global>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: var(--color-outline-variant, #c2c6d4);
          border-radius: 100px;
          opacity: 0.4;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: var(--color-outline, #727784);
        }
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: var(--color-outline-variant, #c2c6d4) transparent;
        }
      `}</style>
    </div>
  );
}
