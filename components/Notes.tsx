"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useWho } from "@/lib/useWho";
import WhoPicker from "./WhoPicker";

type SiteNote = { id: string; who: string; text: string; created_at: string };

/** "As minhas notas": notes from the recipe file plus notes written on the site. */
export default function Notes({
  recipeId,
  repoNotes,
  initial,
  dbReady,
  failed,
}: {
  recipeId: string;
  repoNotes: string[];
  initial: SiteNote[];
  dbReady: boolean;
  failed: boolean;
}) {
  const router = useRouter();
  const { who } = useWho();
  const [notes, setNotes] = useState<SiteNote[]>(initial);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    const res = await fetch(`/api/notes/${recipeId}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ who, text }),
    });
    if (res.ok) {
      const { note } = await res.json();
      setNotes((n) => [...n, note]); router.refresh();
      setText("");
    }
    setBusy(false);
  };

  const remove = async (id: string) => {
    if (!confirm("Apagar esta nota?")) return;
    const res = await fetch(`/api/notes/${recipeId}?note=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) { setNotes((n) => n.filter((x) => x.id !== id)); router.refresh(); }
  };

  const empty = repoNotes.length === 0 && notes.length === 0;

  return (
    <div className="notes">
      {empty ? (
        <p className="muted notes-empty">Ainda sem notas.</p>
      ) : (
        <ul>
          {repoNotes.map((n, i) => <li key={`r${i}`}>{n}</li>)}
          {notes.map((n) => (
            <li key={n.id}>
              {n.text} <span className="muted note-who">— {n.who}</span>{" "}
              <button type="button" className="note-del" onClick={() => remove(n.id)}>apagar</button>
            </li>
          ))}
        </ul>
      )}
      {failed && <p className="muted">Não consegui carregar as notas do site. Confirma que correste o supabase/schema.sql.</p>}
      {dbReady && !failed && (
        <form className="note-form" onSubmit={add}>
          {!who && <WhoPicker />}
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Nova nota (ex.: usar metade do sal)" maxLength={2000} aria-label="Nova nota" />
          <button type="submit" className="btn" disabled={busy || !text.trim() || !who}>Juntar</button>
        </form>
      )}
    </div>
  );
}
