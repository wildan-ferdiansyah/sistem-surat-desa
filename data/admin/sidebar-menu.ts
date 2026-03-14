import { TSidebarMenuAdmin } from "@/types/sidebar-menu";
import { FileText, LayoutDashboard, Users } from "lucide-react";

export const SidebarMenuAdmin: TSidebarMenuAdmin[] = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Verifikasi Surat", icon: FileText, href: "/admin/verifikasi" },
  { name: "Data Warga", icon: Users, href: "/admin/warga" },
];
