import { NextResponse } from "next/server";
import { users, delay } from "@/lib/data";

export async function GET() {
  await delay();
  return NextResponse.json({ users, count: users.length });
}
