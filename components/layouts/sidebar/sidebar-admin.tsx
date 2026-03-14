"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText } from "lucide-react";
import { SidebarMenuAdmin } from "@/data/admin/sidebar-menu";
import { cn } from "@/lib/utils";

export default function SidebarAdmin() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r bg-cyan-600 sm:flex shadow-xl">
      {/* Logo Section */}
      <div className="flex h-16 items-center border-b border-cyan-500/50 px-6">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
            <FileText className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-bold tracking-wider text-white">ADMIN SISDES</span>
        </Link>
      </div>

      <div className="flex-1 overflow-auto py-4">
        <div className="px-3">
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200/70">
            Menu Utama
          </p>
          <nav className="space-y-1">
            {SidebarMenuAdmin.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-white text-cyan-700 shadow-sm" // Saat Aktif: Background Putih, Teks Cyan
                      : "text-cyan-50 hover:bg-cyan-500 hover:text-white" // Saat Idle: Teks Putih Transparan, Hover Cyan Terang
                  )}
                >
                  <item.icon 
                    className={cn(
                      "h-4 w-4 shrink-0 transition-colors", 
                      isActive ? "text-cyan-600" : "text-cyan-100/80"
                    )} 
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Profil Section (Bottom) */}
      <div className="border-t border-cyan-500/50 px-3 py-4 bg-cyan-700/30">
        <div className="flex items-center gap-3 rounded-md px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500 text-[10px] font-bold text-white border border-cyan-400">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">Administrator</p>
            <p className="text-[10px] text-cyan-100/70 truncate">admin@desa.id</p>
          </div>
        </div>
      </div>
    </aside>
  );
}