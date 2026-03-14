import { TSidebarMenuAdmin } from "@/types/sidebar-menu";
import { FileText, LayoutDashboard, Users } from "lucide-react";

export const SidebarMenuKepalaDesa: TSidebarMenuAdmin[] = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/kepaladesa" },
  { name: "Verifikasi Surat", icon: FileText, href: "/admin/verifikasi" },
  { name: "Data Warga", icon: Users, href: "/admin/warga" },
];
