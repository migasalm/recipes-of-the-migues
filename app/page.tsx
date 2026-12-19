import RecipeBrowser from "@/components/RecipeBrowser";
import { FILTERS, getRecipes, toSummary } from "@/lib/recipes";

export default function Home() {
  const recipes = getRecipes().map(toSummary);
  return <RecipeBrowser recipes={recipes} filters={FILTERS} />;
}
