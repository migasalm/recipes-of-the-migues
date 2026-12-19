import fs from "node:fs";
import path from "node:path";
import { normalize } from "./text";
import type { Recipe, RecipeSummary } from "./types";

const DIR = path.join(process.cwd(), "content", "recipes");

/** Filter chips on the home page, in order. */
export const FILTERS = [
  "Todas", "Portuguesa", "Asiática", "Vietnamita", "Coreana", "Mexicana",
  "Sopas", "Saladas", "Massa", "Arroz", "Vaca", "Porco", "Frango", "Marisco", "Peixe", "Vegetariana",
];

let cache: Recipe[] | null = null;

/** Reads every content/recipes/*.json file (at build time). */
export function getRecipes(): Recipe[] {
  if (cache) return cache;
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Recipe)
    .sort((a, b) => a.title.localeCompare(b.title, "pt"));
  return cache;
}

export function getRecipe(id: string): Recipe | undefined {
  return getRecipes().find((r) => r.id === id);
}

export { normalize };

export function toSummary(r: Recipe): RecipeSummary {
  const text = [
    r.title,
    r.intro,
    r.tags.join(" "),
    r.ingredients.flatMap((g) => g.items).join(" "),
    r.variants.map((v) => v.title).join(" "),
  ].join(" ");
  return {
    id: r.id,
    title: r.title,
    image: r.image,
    tags: r.tags,
    info: r.info.slice(0, 2),
    estimated: r.estimated,
    search: normalize(text),
  };
}
