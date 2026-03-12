import type { Metadata } from "next";
import {Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});



export const metadata: Metadata = {
  title: "Sistem Surat Desa",
  description: "Sistem Surat Desa adalah sebuah aplikasi yang dirancang untuk mempermudah proses pembuatan, pengelolaan, dan distribusi surat-surat resmi di lingkungan desa.",
  keywords: ["sistem surat desa", "aplikasi surat desa", "pembuatan surat desa", "pengelolaan surat desa", "distribusi surat desa"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
