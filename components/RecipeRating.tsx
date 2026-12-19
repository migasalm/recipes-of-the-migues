"use client";

import { useEffect, useState } from "react";
import { useWho } from "@/lib/useWho";
import Stars from "./Stars";
import WhoPicker from "./WhoPicker";

type PersonRating = { who: string; rating: number };

/** Our rating for the recipe: each of us gives stars, the page shows everyone's and the average. */
export default function RecipeRating({ recipeId }: { recipeId: string }) {
  const { who, loaded } = useWho();
  const [ratings, setRatings] = useState<PersonRating[]>([]);
  const [ready, setReady] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    fetch(`/api/ratings/${recipeId}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { setRatings(d.ratings); setReady(d.dbReady); })
      .catch(() => setFailed(true));
  }, [recipeId]);

  const mine = ratings.find((r) => r.who === who)?.rating ?? 0;

  /** Shows the new stars straight away, then saves; puts the old ones back if saving fails. */
  const rate = async (n: number) => {
    const value = n === mine ? null : n; // tap your current star again to clear it
    const before = ratings;
    const others = ratings.filter((r) => r.who !== who);
    setRatings(value ? [...others, { who, rating: value }].sort((a, b) => a.who.localeCompare(b.who)) : others);
    try {
      const res = await fetch(`/api/ratings/${recipeId}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ who, rating: value }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setRatings(before);
      alert("Não consegui guardar a nota. Tenta outra vez.");
    }
  };

  if (failed) return <p className="muted">Não consegui carregar as notas (estrelas). Confirma que correste o supabase/schema.sql.</p>;
  if (ready === false || !loaded) return null;
  const avg = ratings.length ? ratings.reduce((s, r) => s + r.rating, 0) / ratings.length : 0;

  return (
    <div className="rating">
      {ratings.length > 0 && (
        <p className="rating-all">
          <Stars value={avg} /> <strong>{avg.toFixed(1)}</strong>
          <span className="muted"> · {ratings.map((r) => `${r.who} ${r.rating}`).join(" · ")}</span>
        </p>
      )}
      <WhoPicker label="Nota de" />
      {who && (
        <div className="rate-me" role="group" aria-label={`Nota de ${who}`} onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={n <= mine}
              aria-label={`${n} estrela${n > 1 ? "s" : ""}`}
              className={hover && n <= hover ? "hovering" : undefined}
              onMouseEnter={() => setHover(n)}
              onFocus={() => setHover(n)}
              onBlur={() => setHover(0)}
              onClick={() => { setHover(0); rate(n); }}
            >
              {n <= (hover || mine) ? "★" : "☆"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
