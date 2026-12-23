"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { productApi, type Product } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import { AppLayout } from "@/components/app-layout";

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const [total, setTotal] = useState(0);
  const [recent, setRecent] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productApi
      .list({ limit: 5 })
      .then(({ total, products }) => {
        setTotal(total);
        setRecent(products);
      })
      .catch(() => {
        // Diabaikan di dashboard; daftar lengkap ada di halaman produk
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AppLayout>
        <div className="flex min-h-screen items-center justify-center">
          <Skeleton className="h-10 w-48" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">
              Selamat datang, {user?.username}. Berikut ini ringkasan produk Anda.
            </p>
          </div>
          <Button onClick={() => signOut()}>Keluar</Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Produk
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{total}</div>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Produk Terbaru
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {recent.length === 0 ? (
                  <li className="text-sm text-muted-foreground">
                    Belum ada produk.
                  </li>
                ) : (
                  recent.map((p) => (
                    <li key={p.id} className="flex items-center gap-3">
                      <img
                        src={p.thumbnail}
                        alt=""
                        className="h-10 w-10 rounded object-cover border border-border"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/globe.svg";
                        }}
                      />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium line-clamp-1">
                          {p.title}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {p.category}
                        </span>
                      </div>
                      <span className="ml-auto text-sm font-medium text-primary">
                        {formatPrice(p.price)}
                      </span>
                    </li>
                  ))
                )}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Aksi Cepat
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Button asChild className="w-full justify-start">
                <a href="/products">Kelola Daftar Produk</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
