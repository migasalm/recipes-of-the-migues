import RecipeBrowser from "@/components/RecipeBrowser";
import { ratingAverages } from "@/lib/db";
import { FILTERS, getRecipes, toSummary } from "@/lib/recipes";

// Rendered on each visit, so the stars on the cards are always current.
export const dynamic = "force-dynamic";

export default async function Home() {
  const recipes = getRecipes().map(toSummary);
  const ratings = await ratingAverages().catch(() => ({}));
  return <RecipeBrowser recipes={recipes} filters={FILTERS} ratings={ratings} />;
}
