"use client";

import { AuthGuard } from "@/components/auth-guard";
import { ProductForm } from "@/components/product-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useToast } from "@/components/ui/use-toast";
import { useState } from "react";

export default function CreateProductPage() {
  const { toast } = useToast();
  const [saved, setSaved] = useState(false);

  return (
    <AuthGuard>
      <div className="max-w-2xl mx-auto p-6 space-y-4">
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
          <div className="p-4 rounded-lg bg-green-50 border border-green-100">
            <p className="text-sm text-green-800">
              Produk baru telah disimpan di pratinjau. Tambahkan lagi atau
              kembali ke daftar produk.
            </p>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}
