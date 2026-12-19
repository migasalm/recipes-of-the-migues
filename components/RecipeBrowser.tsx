"use client";

import { useEffect, useMemo, useState } from "react";
import { normalize } from "@/lib/text";
import type { RecipeSummary } from "@/lib/types";
import FilterChips from "./FilterChips";
import RecipeCard from "./RecipeCard";
import SearchBar from "./SearchBar";

const FILTER_KEY = "lr-filter";

export default function RecipeBrowser({ recipes, filters }: { recipes: RecipeSummary[]; filters: string[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Todas");

  // Remember the last filter chip on this device.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(FILTER_KEY);
      if (saved && filters.includes(saved)) setFilter(saved);
    } catch {}
  }, [filters]);

  // Our average rating per recipe, shown on the cards.
  const [ratings, setRatings] = useState<Record<string, number>>({});
  useEffect(() => {
    fetch("/api/ratings", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setRatings(d.averages))
      .catch(() => {});
  }, []);

  const pick = (f: string) => {
    setFilter(f);
    try { localStorage.setItem(FILTER_KEY, f); } catch {}
  };

  const shown = useMemo(() => {
    const q = normalize(query.trim());
    return recipes.filter((r) => (filter === "Todas" || r.tags.includes(filter)) && (!q || r.search.includes(q)));
  }, [recipes, query, filter]);

  return (
    <>
      <header className="top">
        <div className="wrap">
          <h1>Livro de receitas</h1>
          <p>{recipes.length} receitas, do Instagram e de blogs</p>
          <SearchBar value={query} onChange={setQuery} />
          <FilterChips filters={filters} active={filter} onPick={pick} />
        </div>
      </header>
      <main className="wrap">
        <div className="grid">
          {shown.map((r) => <RecipeCard key={r.id} recipe={r} rating={ratings[r.id]} />)}
        </div>
        {shown.length === 0 && <p className="empty">Nenhuma receita encontrada.</p>}
      </main>
    </>
  );
}
