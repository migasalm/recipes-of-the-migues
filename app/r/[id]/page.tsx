import Link from "next/link";
import { notFound } from "next/navigation";
import CookLog from "@/components/CookLog";
import Notes from "@/components/Notes";
import RecipeBody from "@/components/RecipeBody";
import RecipeRating from "@/components/RecipeRating";
import { getRecipeSocial } from "@/lib/db";
import { getRecipe } from "@/lib/recipes";

// Rendered on each visit, so ratings, notes and logs arrive with the page.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const r = getRecipe((await params).id);
  return { title: r ? `${r.title} · Livro de receitas` : "Livro de receitas" };
}

export default async function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  const r = getRecipe((await params).id);
  if (!r) notFound();
  const social = await getRecipeSocial(r.id);

  return (
    <>
      <div className="bar">
        <div className="wrap">
          <Link href="/" className="btn-soft">← Receitas</Link>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero" src={`/img/${r.image}`} alt={r.title} />
      <article className="rec">
        <h1>{r.title}</h1>
        <RecipeRating recipeId={r.id} initial={social.ratings} dbReady={social.dbReady} failed={social.failed} />
        <RecipeBody recipe={r} tickKey={r.id} />

        <h2>As minhas notas</h2>
        <Notes recipeId={r.id} repoNotes={r.notes} initial={social.notes} dbReady={social.dbReady} failed={social.failed} />

        <h2>Quando a fizemos</h2>
        <CookLog recipeId={r.id} repoLogs={r.logs} initial={social.logs} dbReady={social.dbReady} failed={social.failed} />

        {r.variants.map((v, i) => (
          <section className="var" key={i}>
            <h2>{v.title}</h2>
            <RecipeBody recipe={v} tickKey={`${r.id}-v${i}`} />
          </section>
        ))}
      </article>
    </>
  );
}
