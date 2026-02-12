import { getProducts, saveProduct } from "@/lib/data";
import { NextResponse } from "next/server";

export async function GET() {
  const products = getProducts();
  return NextResponse.json(products);
}

export async function POST(request) {
  const body = await request.json();
  const newProduct = saveProduct(body);
  return NextResponse.json(newProduct, { status: 201 });
}
