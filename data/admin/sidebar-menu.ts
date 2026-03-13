import { TSidebarMenuAdmin } from "@/types/sidebar-menu";
import { FileText, LayoutDashboard, Settings, Users } from "lucide-react";

export const SidebarMenuAdmin: TSidebarMenuAdmin[] = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },
  { name: "Verifikasi Surat", icon: FileText, href: "/admin/verifikasi" },
  { name: "Data Warga", icon: Users, href: "/admin/warga" },
  { name: "Pengaturan", icon: Settings, href: "/admin/pengaturan" },
];
