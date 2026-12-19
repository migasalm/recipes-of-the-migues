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
