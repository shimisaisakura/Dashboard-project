"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";
import type { Product } from "@/data/products";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const images = product.images;
  const currentImage = images[imageIndex] ?? "/images/product-placeholder.webp";
  useEffect(() => {});
  function handlePrevImage() {
    if (images.length <= 1) return;
    setImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }

  function handleNextImage() {
    if (images.length <= 1) return;
    setImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="bg-card flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border shadow-xs">
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={currentImage}
          fill
          alt={`${product.name} - view ${imageIndex + 1}`}
          className="h-full w-full object-contain transition-opacity duration-200"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label="Previous product image"
              className="bg-muted/90 text-foreground/80 hover:bg-muted absolute top-1/2 left-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleNextImage}
              aria-label="Next product image"
              className="bg-muted/90 text-foreground/80 hover:bg-muted absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      <div className="space-y-2 p-5">
        <div className="flex justify-between gap-2">
          <h3 className="text-foreground text-base leading-snug font-semibold">
            {product.name}
          </h3>

          <button
            type="button"
            onClick={() => setIsFavorite((prev) => !prev)}
            aria-label="Toggle favorite"
            className="bg-muted/60 hover:bg-muted flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors"
          >
            <Heart
              className={`h-4 w-4 ${
                isFavorite ? "fill-red-500 text-red-500" : "text-foreground/70"
              }`}
            />
          </button>
        </div>

        <p className="text-sm font-semibold text-blue-600">
          ${product.price.toFixed(2)}
        </p>

        <div className="text-muted-foreground flex items-center gap-1 text-xs">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < product.rating
                  ? "fill-amber-400 text-amber-400"
                  : "text-muted-foreground/30"
              }`}
            />
          ))}
          <span className="ml-1">({product.reviewsCount})</span>
        </div>

        <div className="pt-2">
          <button
            type="button"
            className="bg-muted/80 text-foreground hover:bg-muted rounded-lg px-4 py-2 text-xs font-medium transition-colors"
          >
            Edit Product
          </button>
        </div>
      </div>
    </div>
  );
}
