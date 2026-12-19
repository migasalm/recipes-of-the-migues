"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CookLog as Log } from "@/lib/types";
import CookLogForm from "./CookLogForm";
import CookLogItem from "./CookLogItem";

/**
 * "Quando a fizemos": entries from the database (added on the site) plus
 * entries written in the recipe's JSON file (repoLogs). Newest first.
 */
export default function CookLog({
  recipeId,
  repoLogs,
  initial,
  dbReady,
  failed,
}: {
  recipeId: string;
  repoLogs: Log[];
  initial: Log[];
  dbReady: boolean;
  failed: boolean;
}) {
  const router = useRouter();
  const [dbLogs, setDbLogs] = useState<Log[]>(initial);
  const state = failed ? "error" : dbReady ? "ready" : "no-db";

  const remove = async (id: string) => {
    if (!confirm("Apagar este registo?")) return;
    const res = await fetch(`/api/logs/${recipeId}?log=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) { setDbLogs((l) => l.filter((x) => x.id !== id)); router.refresh(); }
  };

  const all = [
    ...dbLogs.map((l) => ({ ...l, fromDb: true })),
    ...repoLogs.map((l) => ({ ...l, fromDb: false })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      {all.length > 0 ? (
        <ul className="logs">
          {all.map((l) => <CookLogItem key={l.id} log={l} onDelete={l.fromDb ? () => remove(l.id) : undefined} />)}
        </ul>
      ) : (
        <p className="muted">Ainda não há registos. Quando fizerem esta receita, escrevam aqui como correu.</p>
      )}
      {state === "error" && <p className="muted">Não consegui carregar os registos.</p>}
      {state === "no-db" && <p className="muted">A base de dados ainda não está ligada, por isso ainda não dá para registar daqui.</p>}
      {state === "ready" && <CookLogForm recipeId={recipeId} onAdded={(l) => { setDbLogs((x) => [l, ...x]); router.refresh(); }} />}
    </>
  );
}
