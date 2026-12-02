import React from "react";
import Banner from "./_components/Banner";
import { ProductList } from "./_components/ProductsList";

export default function page() {
  return (
    <div className="min-h-full bg-slate-100 px-6 dark:bg-(--color-dashboard)">
      <h1 className="mb-7 pt-7 text-3xl font-bold">Products</h1>
      <div className="mb-7">
        <Banner />
      </div>
      <div className="mb-7">
        <ProductList />
      </div>
    </div>
  );
}
