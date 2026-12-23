"use client";

import { ProductForm } from "@/components/product-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useToast } from "@/components/ui/use-toast";
import { useState } from "react";
import { AppLayout } from "@/components/app-layout";

export default function CreateProductPage() {
  const { toast } = useToast();
  const [saved, setSaved] = useState(false);

  return (
    <AppLayout>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Tambah Produk</h1>
          <Button asChild>
            <a href="/products">Kembali ke Daftar</a>
          </Button>
        </div>
        <ProductForm
          mode="create"
          onSuccess={() => {
            setSaved(true);
            toast({ title: "Berhasil", description: "Produk ditambahkan." });
          }}
        />
        {saved && (
          <div className="p-4 rounded-lg border border-success/20 bg-success/10">
            <p className="text-sm text-success-foreground">
              Produk baru telah disimpan di pratinjau. Tambahkan lagi atau
              kembali ke daftar produk.
            </p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
