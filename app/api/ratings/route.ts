import { NextResponse } from "next/server";
import { ratingAverages } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ averages: await ratingAverages().catch(() => ({})) });
}
