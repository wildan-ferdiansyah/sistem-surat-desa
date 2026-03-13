import Link from "next/link";
import { Menu, LogOut, Bell, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SidebarMenuAdmin } from "@/data/admin/sidebar-menu";
import SidebarAdmin from "@/components/layouts/sidebar/sidebar-admin";
import { cn } from "@/lib/utils";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <SidebarAdmin />

      <div className="flex flex-1 flex-col sm:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 px-4 sm:px-6">
          <Sheet>
            <SheetTrigger className="sm:hidden inline-flex items-center justify-center h-8 w-8 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground">
              <Menu className="h-4 w-4" />
              <span className="sr-only">Toggle Menu</span>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <div className="flex h-16 items-center border-b px-6">
                <Link
                  href="/admin/dashboard"
                  className="flex items-center gap-2.5 font-semibold"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                    <FileText className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold">Sistem Desa</span>
                </Link>
              </div>
              <nav className="flex flex-col gap-0.5 p-3">
                {SidebarMenuAdmin.map((item: any) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {item.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          <div className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Admin</span>
          </div>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="relative h-8 w-8 rounded-full"
            >
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-blue-600 hover:bg-blue-600">
                3
              </Badge>
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
