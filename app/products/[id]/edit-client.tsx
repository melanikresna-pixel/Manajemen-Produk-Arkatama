"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers";
import { productApi, type Product } from "@/lib/api";
import { ProductForm } from "@/components/product-form";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AppLayout } from "@/components/app-layout";

export default function EditClient({ id }: { id: number }) {
  const { signOut } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    productApi
      .get(id)
      .then(setProduct)
      .catch(() => {
        toast({ title: "Gagal", description: "Produk tidak ditemukan.", variant: "destructive" });
        router.push("/products");
      })
      .finally(() => setLoading(false));
  }, [id, toast, router]);

  const handleRemove = () => {
    productApi
      .remove(id)
      .then(() => {
        toast({ title: "Berhasil", description: "Produk dihapus." });
        router.push("/products");
      })
      .catch((err) => {
        toast({ title: "Gagal menghapus", description: err.message, variant: "destructive" });
      });
    setDeleteOpen(false);
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Ubah Produk</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => signOut()}>
              Keluar
            </Button>
            <Button asChild>
              <a href="/products">Kembali ke Daftar</a>
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="min-h-[300px] flex items-center justify-center">
            <Skeleton className="h-10 w-48" />
          </div>
        ) : !product ? null : (
          <>
            <ProductForm
              mode="edit"
              product={product}
              onSuccess={() => router.push("/products")}
            />

            <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle>Hapus produk?</DialogTitle>
                  <DialogDescription>
                    Yakin ingin menghapus <strong>{product.title}</strong>?
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button onClick={() => setDeleteOpen(false)}>Batal</Button>
                  <Button onClick={handleRemove} variant="destructive">
                    Ya, Hapus
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <div className="mt-4">
              <Button variant="destructive" onClick={() => setDeleteOpen(true)}>
                Hapus Produk
              </Button>
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
