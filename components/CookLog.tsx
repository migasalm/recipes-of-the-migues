"use client";

import { useEffect, useState } from "react";
import type { CookLog as Log } from "@/lib/types";
import CookLogForm from "./CookLogForm";
import CookLogItem from "./CookLogItem";

/**
 * "Quando a fizemos": entries from the database (added on the site) plus
 * entries written in the recipe's JSON file (repoLogs). Newest first.
 */
export default function CookLog({ recipeId, repoLogs }: { recipeId: string; repoLogs: Log[] }) {
  const [dbLogs, setDbLogs] = useState<Log[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "no-db" | "error">("loading");

  useEffect(() => {
    fetch(`/api/logs/${recipeId}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { setDbLogs(d.logs); setState(d.dbReady ? "ready" : "no-db"); })
      .catch(() => setState("error"));
  }, [recipeId]);

  const remove = async (id: string) => {
    if (!confirm("Apagar este registo?")) return;
    const res = await fetch(`/api/logs/${recipeId}?log=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) setDbLogs((l) => l.filter((x) => x.id !== id));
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
        state !== "loading" && <p className="muted">Ainda não há registos. Quando fizerem esta receita, escrevam aqui como correu.</p>
      )}
      {state === "error" && <p className="muted">Não consegui carregar os registos.</p>}
      {state === "no-db" && <p className="muted">A base de dados ainda não está ligada, por isso ainda não dá para registar daqui.</p>}
      {state === "ready" && <CookLogForm recipeId={recipeId} onAdded={(l) => setDbLogs((x) => [l, ...x])} />}
    </>
  );
}
