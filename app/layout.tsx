import type { Metadata } from "next";
import SWRegister from "@/components/sw-register";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manajemen Produk",
  description:
    "Aplikasi Manajemen Produk berbasis PWA dan SPA — login, daftar, tambah, ubah, dan hapus produk dengan DummyJSON API.",
  openGraph: {
    title: "Manajemen Produk",
    description: "Aplikasi Manajemen Produk PWA + SPA dengan Next.js, Tailwind dan shadcn/ui.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#D98FA8" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="bg-background text-foreground antialiased min-h-screen">
        <Providers>
          <SWRegister />
          {children}
        </Providers>
      </body>
    </html>
  );
}
