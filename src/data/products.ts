export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewsCount: number;
  images: string[];
}

export const initialProducts: Product[] = [
  {
    id: "prod-1",
    name: "Apple Watch Series 4",
    price: 120.0,
    rating: 4,
    reviewsCount: 196,
    images: [
      "/images/products/apple-watch-black.webp",
      "/images/products/apple-watch-silver.webp",
    ],
  },
  {
    id: "prod-2",
    name: "Apple Watch Series 4",
    price: 120.0,
    rating: 5,
    reviewsCount: 131,
    images: [
      "/images/products/apple-watch-silver.webp",
      "/images/products/apple-watch-black.webp",
    ],
  },
  {
    id: "prod-3",
    name: "Apple Watch Series 4",
    price: 120.0,
    rating: 4,
    reviewsCount: 161,
    images: [
      "/images/products/apple-watch-black.webp",
      "/images/products/apple-watch-silver.webp",
    ],
  },
  {
    id: "prod-4",
    name: "Apple Watch Series 4",
    price: 120.0,
    rating: 4,
    reviewsCount: 145,
    images: [
      "/images/products/apple-watch-silver.webp",
      "/images/products/apple-watch-black.webp",
    ],
  },
  {
    id: "prod-5",
    name: "Apple Watch Series 4",
    price: 120.0,
    rating: 4,
    reviewsCount: 131,
    images: [
      "/images/products/apple-watch-black.webp",
      "/images/products/apple-watch-silver.webp",
    ],
  },
  {
    id: "prod-6",
    name: "Apple Watch Series 4",
    price: 120.0,
    rating: 5,
    reviewsCount: 126,
    images: [
      "/images/products/apple-watch-silver.webp",
      "/images/products/apple-watch-black.webp",
    ],
  },
];
