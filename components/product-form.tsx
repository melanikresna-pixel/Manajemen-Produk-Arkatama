"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { productApi } from "@/lib/api";
import { type Product } from "@/lib/api";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";

const CATEGORIES = [
  "electronics",
  "clothing",
  "furniture",
  "books",
  "sports",
  "beauty",
  "toys",
  "garden",
  "foods",
  "others",
];

type Mode = "create" | "edit";

type Props = {
  mode: Mode;
  product?: Product;
  onSuccess: () => void;
};

export function ProductForm({ mode, product, onSuccess }: Props) {
  const isEdit = mode === "edit";
  const [title, setTitle] = useState(product?.title ?? "");
  const [price, setPrice] = useState(product?.price?.toString() ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [category, setCategory] = useState(product?.category ?? "");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(
    product?.thumbnail ?? null
  );
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const fileInput = useRef<HTMLInputElement>(null);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({ title: "Gambar", description: "Pilih file gambar.", variant: "destructive" });
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast({ title: "Validasi", description: "Nama produk wajib diisi.", variant: "destructive" });
      return;
    }
    const priceNum = Number(price);
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      toast({ title: "Validasi", description: "Harga harus berupa angka lebih besar dari 0.", variant: "destructive" });
      return;
    }
    if (!description.trim()) {
      toast({ title: "Validasi", description: "Deskripsi wajib diisi.", variant: "destructive" });
      return;
    }

    setLoading(true);
    const payload = {
      title: title.trim(),
      price: priceNum,
      description: description.trim(),
      category: category || undefined,
      thumbnail: preview ?? undefined,
    };

    try {
      if (isEdit && product) {
        await productApi.update(product.id, payload);
        toast({ title: "Berhasil", description: "Produk diperbarui." });
      } else {
        await productApi.create(payload);
        toast({ title: "Berhasil", description: "Produk ditambahkan." });
        setTitle("");
        setPrice("");
        setDescription("");
        setCategory("");
        setImage(null);
        setPreview(null);
        if (fileInput.current) fileInput.current.value = "";
      }
      onSuccess();
    } catch (err: any) {
      toast({
        title: "Gagal menyimpan",
        description: err.message || "Terjadi kesalahan.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title">Nama produk</Label>
          <Input
            id="title"
            placeholder="Contoh: Kemeja katun pria"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Harga (USD)</Label>
          <Input
            id="price"
            type="number"
            placeholder="Contoh: 25.00"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            disabled={loading}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Deskripsi</Label>
        <Textarea
          id="description"
          placeholder="Ceritakan singkat tentang produk ini..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={loading}
          className="min-h-[100px]"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="category">Kategori</Label>
        <Select
          value={category}
          onValueChange={setCategory}
          disabled={loading}
        >
          <SelectTrigger id="category">
            <SelectValue placeholder="Pilih kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Tanpa kategori</SelectItem>
            {CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="image">Gambar produk (opsional, hanya pratinjau)</Label>
        <Input id="image" type="file" accept="image/*" ref={fileInput} onChange={handleImage} disabled={loading} />
        {preview && (
          <div className="relative inline-block">
            <img
              src={preview}
              alt="Pratinjau"
              className="h-32 w-48 object-cover rounded-lg border"
            />
            <button
              type="button"
              onClick={() => {
                setImage(null);
                setPreview(null);
                if (fileInput.current) fileInput.current.value = "";
              }}
              className="absolute -top-2 -right-2 rounded-full bg-destructive p-1 text-xs text-destructive-foreground hover:bg-destructive/90"
              aria-label="Hapus gambar"
            >
              ×
            </button>
          </div>
        )}
        <p className="text-xs text-muted-foreground">
          Gambar hanya ditampilkan sebagai pratinjau (DummyJSON tidak mendukung upload permanen).
        </p>
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Menyimpan..." : isEdit ? "Perbarui Produk" : "Simpan Produk"}
      </Button>
    </form>
  );
}
