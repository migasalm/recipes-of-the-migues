import Link from "next/link";
import type { RecipeSummary } from "@/lib/types";

export default function RecipeCard({ recipe: r }: { recipe: RecipeSummary }) {
  return (
    <Link className="card" href={`/r/${r.id}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/img/${r.image}`} alt="" loading="lazy" />
      <div>
        <h2>{r.title}</h2>
        <p className="meta">{r.info.join(" · ")}</p>
        {r.estimated && <span className="flag">{r.estimated}</span>}
      </div>
    </Link>
  );
}
