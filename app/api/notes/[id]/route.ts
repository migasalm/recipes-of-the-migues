import { NextResponse } from "next/server";
import { addNote, dbReady, deleteNote, listNotes } from "@/lib/db";
import { PEOPLE } from "@/lib/people";
import { getRecipe } from "@/lib/recipes";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!getRecipe(id)) return NextResponse.json({ error: "not-found" }, { status: 404 });
  return NextResponse.json({ notes: await listNotes(id), dbReady: dbReady() });
}

export async function POST(req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!getRecipe(id)) return NextResponse.json({ error: "not-found" }, { status: 404 });
  const body = await req.json().catch(() => null);
  const text = String(body?.text ?? "").trim().slice(0, 2000);
  const who = String(body?.who ?? "").trim().slice(0, 40) || "—";
  if (!text) return NextResponse.json({ error: "empty" }, { status: 400 });
  if (!(PEOPLE as readonly string[]).includes(who)) return NextResponse.json({ error: "bad-who" }, { status: 400 });
  return NextResponse.json({ note: await addNote(id, who, text) }, { status: 201 });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const { id } = await params;
  const noteId = new URL(req.url).searchParams.get("note");
  if (!noteId) return NextResponse.json({ error: "missing-note" }, { status: 400 });
  await deleteNote(id, noteId);
  return NextResponse.json({ ok: true });
}
