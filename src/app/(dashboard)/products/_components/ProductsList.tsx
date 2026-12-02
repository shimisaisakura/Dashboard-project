"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to load products");

        const json: { data: Product[] } = await res.json();
        setProducts(json.data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (isLoading)
    return <p className="text-muted-foreground text-sm">Loading Products...</p>;
  if (error) return <p className="text-sm text-red-600">{error}</p>;

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <div key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
