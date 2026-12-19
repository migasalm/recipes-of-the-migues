import { createClient } from "@supabase/supabase-js";
import type { CookLog } from "./types";

// Server-only: the service role key never reaches the browser.
// Vercel's Supabase integration sets SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

export const dbReady = () => supabase !== null;

type Row = { id: string; recipe_id: string; date: string; who: string; rating: number | null; text: string };

const toLog = (r: Row): CookLog => ({
  id: r.id,
  date: r.date,
  who: r.who,
  text: r.text,
  ...(r.rating ? { rating: r.rating } : {}),
});

export async function listLogs(recipeId: string): Promise<CookLog[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("cook_logs")
    .select("id, recipe_id, date, who, rating, text")
    .eq("recipe_id", recipeId)
    .order("date", { ascending: false });
  if (error) throw error;
  return (data as Row[]).map(toLog);
}

export async function addLog(recipeId: string, log: Omit<CookLog, "id">): Promise<CookLog> {
  if (!supabase) throw new Error("db-not-configured");
  const { data, error } = await supabase
    .from("cook_logs")
    .insert({ recipe_id: recipeId, date: log.date, who: log.who, rating: log.rating ?? null, text: log.text })
    .select("id, recipe_id, date, who, rating, text")
    .single();
  if (error) throw error;
  return toLog(data as Row);
}

export async function deleteLog(recipeId: string, logId: string) {
  if (!supabase) throw new Error("db-not-configured");
  const { error } = await supabase.from("cook_logs").delete().eq("recipe_id", recipeId).eq("id", logId);
  if (error) throw error;
}

/* ---------- Ratings: one per person per recipe ---------- */

export type PersonRating = { who: string; rating: number };

export async function listRatings(recipeId: string): Promise<PersonRating[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("recipe_ratings")
    .select("who, rating")
    .eq("recipe_id", recipeId)
    .order("who");
  if (error) throw error;
  return data as PersonRating[];
}

/** rating null removes that person's rating. */
export async function setRating(recipeId: string, who: string, rating: number | null) {
  if (!supabase) throw new Error("db-not-configured");
  const q = rating
    ? supabase.from("recipe_ratings").upsert({ recipe_id: recipeId, who, rating, updated_at: new Date().toISOString() })
    : supabase.from("recipe_ratings").delete().eq("recipe_id", recipeId).eq("who", who);
  const { error } = await q;
  if (error) throw error;
}

/** Average rating per recipe, for the cards on the home page. */
export async function ratingAverages(): Promise<Record<string, number>> {
  if (!supabase) return {};
  const { data, error } = await supabase.from("recipe_ratings").select("recipe_id, rating");
  if (error) throw error;
  const sums: Record<string, [number, number]> = {};
  for (const r of data as { recipe_id: string; rating: number }[]) {
    const s = (sums[r.recipe_id] ??= [0, 0]);
    s[0] += r.rating;
    s[1] += 1;
  }
  return Object.fromEntries(Object.entries(sums).map(([id, [t, n]]) => [id, Math.round((t / n) * 10) / 10]));
}

/* ---------- Notes written on the site ---------- */

export type SiteNote = { id: string; who: string; text: string; created_at: string };

export async function listNotes(recipeId: string): Promise<SiteNote[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("recipe_notes")
    .select("id, who, text, created_at")
    .eq("recipe_id", recipeId)
    .order("created_at");
  if (error) throw error;
  return data as SiteNote[];
}

export async function addNote(recipeId: string, who: string, text: string): Promise<SiteNote> {
  if (!supabase) throw new Error("db-not-configured");
  const { data, error } = await supabase
    .from("recipe_notes")
    .insert({ recipe_id: recipeId, who, text })
    .select("id, who, text, created_at")
    .single();
  if (error) throw error;
  return data as SiteNote;
}

export async function deleteNote(recipeId: string, noteId: string) {
  if (!supabase) throw new Error("db-not-configured");
  const { error } = await supabase.from("recipe_notes").delete().eq("recipe_id", recipeId).eq("id", noteId);
  if (error) throw error;
}

/* ---------- Everything a recipe page needs, in one go (server side) ---------- */

export type RecipeSocial = {
  dbReady: boolean;
  failed: boolean;
  ratings: PersonRating[];
  notes: SiteNote[];
  logs: CookLog[];
};

export async function getRecipeSocial(recipeId: string): Promise<RecipeSocial> {
  if (!supabase) return { dbReady: false, failed: false, ratings: [], notes: [], logs: [] };
  try {
    const [ratings, notes, logs] = await Promise.all([listRatings(recipeId), listNotes(recipeId), listLogs(recipeId)]);
    return { dbReady: true, failed: false, ratings, notes, logs };
  } catch {
    return { dbReady: true, failed: true, ratings: [], notes: [], logs: [] };
  }
}
