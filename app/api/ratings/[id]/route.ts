import { NextResponse } from "next/server";
import { dbReady, listRatings, setRating } from "@/lib/db";
import { PEOPLE } from "@/lib/people";
import { getRecipe } from "@/lib/recipes";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!getRecipe(id)) return NextResponse.json({ error: "not-found" }, { status: 404 });
  return NextResponse.json({ ratings: await listRatings(id), dbReady: dbReady() });
}

/** Body: { who, rating } — rating 1–5, or null to clear. */
export async function PUT(req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!getRecipe(id)) return NextResponse.json({ error: "not-found" }, { status: 404 });
  const body = await req.json().catch(() => null);
  const who = String(body?.who ?? "").trim().slice(0, 40);
  const n = body?.rating === null ? null : Math.round(Number(body?.rating));
  if (!(PEOPLE as readonly string[]).includes(who)) return NextResponse.json({ error: "bad-who" }, { status: 400 });
  if (n !== null && !(n >= 1 && n <= 5)) return NextResponse.json({ error: "bad-rating" }, { status: 400 });
  await setRating(id, who, n);
  return NextResponse.json({ ratings: await listRatings(id) });
}
