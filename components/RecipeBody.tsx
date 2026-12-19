import type { RecipeBody as Body } from "@/lib/types";
import IngredientList from "./IngredientList";
import Sources from "./Sources";
import StepList from "./StepList";

/** Everything a recipe or a variant shows: sources, info, ingredients, steps, tip. */
export default function RecipeBody({ recipe: r, tickKey }: { recipe: Body; tickKey: string }) {
  return (
    <>
      {r.warning && <div className="warn">{r.warning}</div>}
      <Sources sources={r.sources} />
      <div className="info">{r.info.map((i) => <span key={i}>{i}</span>)}</div>
      {r.estimated && <span className="flag">{r.estimated}</span>}
      <p>{r.intro}</p>

      <h2>Ingredientes</h2>
      <IngredientList groups={r.ingredients} tickKey={tickKey} />

      <h2>Preparação</h2>
      <StepList steps={r.steps} />

      {r.tip && <div className="tip"><strong>Dica:</strong> {r.tip}</div>}
    </>
  );
}
