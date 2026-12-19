export type Source = { name: string; url: string };
export type IngredientGroup = { group: string; items: string[] };

/** A recipe body. Variants have the same shape, minus id, image, tags, notes and logs. */
export type RecipeBody = {
  title: string;
  /** Yellow badge, e.g. "Quantidades estimadas" or "Passos inferidos". */
  estimated?: string;
  sources: Source[];
  info: string[];
  warning?: string;
  intro: string;
  ingredients: IngredientGroup[];
  steps: string[];
  tip?: string;
};

export type Variant = RecipeBody;

/** One "I cooked this" entry. */
export type CookLog = {
  id: string;
  date: string; // YYYY-MM-DD
  who: string;
  rating?: number; // 1–5
  text: string;
};

export type Recipe = RecipeBody & {
  id: string;
  image: string;
  tags: string[];
  notes: string[];
  variants: Variant[];
  /** Entries written into the repo (e.g. by Claude). Entries from the site's form live in the database. */
  logs: CookLog[];
};

/** What the home grid needs: small enough to send to the browser. */
export type RecipeSummary = {
  id: string;
  title: string;
  image: string;
  tags: string[];
  info: string[];
  estimated?: string;
  search: string;
};
