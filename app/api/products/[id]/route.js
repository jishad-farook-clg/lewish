import { getProducts, getProductById } from "@/lib/data";
import { NextResponse } from "next/server";
import fs from 'fs';
import path from 'path';

const dataDirectory = path.join(process.cwd(), 'data');
const productsFilePath = path.join(dataDirectory, 'products.json');

function deleteProductById(id) {
    let products = getProducts();
    const initialLength = products.length;
    products = products.filter(p => p.id.toString() !== id.toString());
    
    if (products.length === initialLength) return false;

    fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2));
    return true;
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const deleted = deleteProductById(id);
  
  if (deleted) {
      return NextResponse.json({ message: "Product deleted" });
  } else {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }
}

export async function PUT(request, { params }) {
    // For simplicity in this demo, we'll just implement DELETE. 
    // PUT would be similar to POST but updating existing index.
    const { id } = await params; // await params even if not using it yet
    return NextResponse.json({ message: "Update not implemented in this demo" }, { status: 501 });
}
