import { NextResponse } from "next/server";
import { products, delay } from "@/lib/data";

export async function GET() {
  await delay();
  return NextResponse.json({ products, count: products.length });
}
