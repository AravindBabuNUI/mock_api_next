import { NextResponse } from "next/server";
import { posts, delay } from "@/lib/data";

export async function GET() {
  await delay();
  return NextResponse.json({ posts, count: posts.length });
}
