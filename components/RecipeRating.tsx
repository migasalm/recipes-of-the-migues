"use client";

import { useEffect, useState } from "react";
import { useWho } from "@/lib/useWho";
import Stars from "./Stars";
import WhoField from "./WhoField";

type PersonRating = { who: string; rating: number };

/** Our rating for the recipe: each of us gives stars, the page shows everyone's and the average. */
export default function RecipeRating({ recipeId }: { recipeId: string }) {
  const [who] = useWho();
  const [ratings, setRatings] = useState<PersonRating[]>([]);
  const [ready, setReady] = useState<boolean | null>(null);

  useEffect(() => {
    fetch(`/api/ratings/${recipeId}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { setRatings(d.ratings); setReady(d.dbReady); })
      .catch(() => setReady(false));
  }, [recipeId]);

  const mine = ratings.find((r) => r.who === who.trim())?.rating ?? 0;

  const rate = async (n: number) => {
    const value = n === mine ? null : n; // tap your current star again to clear it
    const res = await fetch(`/api/ratings/${recipeId}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ who: who.trim(), rating: value }),
    });
    if (res.ok) setRatings((await res.json()).ratings);
  };

  if (ready === false) return null;
  const avg = ratings.length ? ratings.reduce((s, r) => s + r.rating, 0) / ratings.length : 0;

  return (
    <div className="rating">
      {ratings.length > 0 && (
        <p className="rating-all">
          <Stars value={avg} /> <strong>{avg.toFixed(1)}</strong>
          <span className="muted"> · {ratings.map((r) => `${r.who} ${r.rating}`).join(" · ")}</span>
        </p>
      )}
      {who.trim() ? (
        <div className="rate-me" role="group" aria-label="A tua nota">
          <span>A tua nota:</span>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" aria-pressed={n <= mine} aria-label={`${n} estrela${n > 1 ? "s" : ""}`} onClick={() => rate(n)}>
              {n <= mine ? "★" : "☆"}
            </button>
          ))}
        </div>
      ) : (
        <WhoField />
      )}
    </div>
  );
}
