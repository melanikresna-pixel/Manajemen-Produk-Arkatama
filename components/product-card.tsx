"use client";

import { formatPrice } from "@/lib/format";
import { type Product } from "@/lib/api";

export function ProductCard({
  product,
  onDelete,
}: {
  product: Product;
  onDelete: (id: number) => void;
}) {
  return (
    <a href={`/products/${product.id}`} className="block">
      <div className="rounded-lg border bg-card p-4 shadow-sm hover:shadow-md transition-shadow">
        <div className="relative mb-4 aspect-square bg-muted rounded overflow-hidden">
          <img
            src={product.thumbnail || "/globe.svg"}
            alt=""
            className="h-full w-full object-cover object-center"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/globe.svg";
            }}
          />
        </div>
        <h3 className="font-semibold line-clamp-2">{product.title}</h3>
        <p className="text-xs text-muted-foreground mb-2">{product.category}</p>
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium">{formatPrice(product.price)}</span>
          {product.stock != null && (
            <span className="text-xs text-muted-foreground">
              Stok: {product.stock}
            </span>
          )}
        </div>
        <div className="pt-2 border-t">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(product.id);
            }}
            className="w-full px-3 py-1.5 text-xs rounded-md border border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors"
          >
            Hapus
          </button>
        </div>
      </div>
    </a>
  );
}
