"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { productApi, type Product } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { useToast } from "@/components/ui/use-toast";
import { AppLayout } from "@/components/app-layout";

const LIMIT = 10;

export default function ProductsPage() {
  const { signOut } = useAuth();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ products: [] as Product[], total: 0 });
  const [loading, setLoading] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const fetchProducts = useCallback(() => {
    setLoading(true);
    productApi
      .list({ q: search || undefined, limit: LIMIT, skip: (page - 1) * LIMIT })
      .then(setData)
      .catch((err) => {
        toast({
          title: "Gagal memuat produk",
          description: err.message,
          variant: "destructive",
        });
      })
      .finally(() => setLoading(false));
  }, [search, page, toast]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const pagesTotal = Math.max(1, Math.ceil(data.total / LIMIT));

  const handleDelete = () => {
    if (!deleteId) return;
    productApi
      .remove(deleteId)
      .then(() => {
        toast({ title: "Berhasil", description: "Produk dihapus." });
        setData((prev) => ({
          products: prev.products.filter((p) => p.id !== deleteId),
          total: prev.total - 1,
        }));
        setDeleteId(null);
        setDeleteOpen(false);
      })
      .catch((err) => {
        toast({
          title: "Gagal menghapus",
          description: err.message,
          variant: "destructive",
        });
        setDeleteOpen(false);
      });
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="p-6 flex min-h-screen items-center justify-center">
          <Skeleton className="h-16 w-full" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Manajemen Produk</h1>
            <p className="text-muted-foreground">
              Daftar lengkap produk ({data.total} produk)
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button asChild className="w-full sm:w-auto">
              <a href="/products/create">Tambah Produk</a>
            </Button>
            <Button variant="destructive" onClick={() => signOut()}>
              Keluar
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-foreground">Cari produk</label>
          <Input
            placeholder="Ketik nama produk..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={(id) => {
                setDeleteId(id);
                setDeleteOpen(true);
              }}
            />
          ))}
          {data.products.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-12 text-muted-foreground">
              Tidak ada produk yang cocok.
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Halaman {page} dari {pagesTotal}
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
            >
              Sebelumnya
            </Button>
            <Button
              onClick={() => setPage((p) => Math.min(p + 1, pagesTotal))}
              disabled={data.products.length < LIMIT || page >= pagesTotal}
            >
              Selanjutnya
            </Button>
          </div>
        </div>

        <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Hapus produk?</DialogTitle>
              <DialogDescription>
                Produk akan dihapus dari daftar. Tindakan ini tidak dapat dibatalkan.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button onClick={() => setDeleteOpen(false)}>Batal</Button>
              <Button onClick={handleDelete} variant="destructive">
                Hapus
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
