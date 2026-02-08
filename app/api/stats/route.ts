import { NextResponse } from "next/server";
import { getStats, delay } from "@/lib/data";

export async function GET() {
  await delay();
  return NextResponse.json(getStats());
}
