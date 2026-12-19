import { NextResponse } from "next/server";
import { addLog, dbReady, deleteLog, listLogs } from "@/lib/db";
import { getRecipe } from "@/lib/recipes";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!getRecipe(id)) return NextResponse.json({ error: "not-found" }, { status: 404 });
  return NextResponse.json({ logs: await listLogs(id), dbReady: dbReady() });
}

export async function POST(req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!getRecipe(id)) return NextResponse.json({ error: "not-found" }, { status: 404 });
  if (!dbReady()) return NextResponse.json({ error: "db-not-configured" }, { status: 503 });

  const body = await req.json().catch(() => null);
  const text = String(body?.text ?? "").trim().slice(0, 4000);
  const who = String(body?.who ?? "").trim().slice(0, 40);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(body?.date) ? body.date : new Date().toISOString().slice(0, 10);
  const rating = Number(body?.rating);
  if (!text) return NextResponse.json({ error: "empty" }, { status: 400 });

  const log = await addLog(id, {
    date,
    who: who || "—",
    text,
    ...(rating >= 1 && rating <= 5 ? { rating: Math.round(rating) } : {}),
  });
  return NextResponse.json({ log }, { status: 201 });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const { id } = await params;
  const logId = new URL(req.url).searchParams.get("log");
  if (!logId) return NextResponse.json({ error: "missing-log" }, { status: 400 });
  await deleteLog(id, logId);
  return NextResponse.json({ ok: true });
}
