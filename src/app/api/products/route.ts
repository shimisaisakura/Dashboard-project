import { initialProducts } from "@/data/products";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase().trim() ?? "";
  await new Promise((resolve) => setTimeout(resolve, 400));
  const filtered = query
    ? initialProducts.filter((item) => item.name.toLowerCase().includes(query))
    : initialProducts;

  return NextResponse.json({
    data: filtered,
    total: filtered.length,
  });
}
