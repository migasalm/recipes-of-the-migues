import Link from "next/link";
import type { RecipeSummary } from "@/lib/types";
import Stars from "./Stars";

export default function RecipeCard({ recipe: r, rating }: { recipe: RecipeSummary; rating?: number }) {
  return (
    <Link className="card" href={`/r/${r.id}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/img/${r.image}`} alt="" loading="lazy" />
      <div>
        <h2>{r.title}</h2>
        {rating ? <p className="card-rating"><Stars value={rating} small /> {rating.toFixed(1)}</p> : null}
        <p className="meta">{r.info.join(" · ")}</p>
        {r.estimated && <span className="flag">{r.estimated}</span>}
      </div>
    </Link>
  );
}
