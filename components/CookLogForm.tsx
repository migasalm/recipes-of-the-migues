"use client";

import { useEffect, useState } from "react";
import type { CookLog } from "@/lib/types";

const WHO_KEY = "lr-who";
const today = () => new Date().toISOString().slice(0, 10);

export default function CookLogForm({ recipeId, onAdded }: { recipeId: string; onAdded: (l: CookLog) => void }) {
  const [who, setWho] = useState("");
  const [date, setDate] = useState(today);
  const [rating, setRating] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Remember who is using this phone.
  useEffect(() => {
    try { setWho(localStorage.getItem(WHO_KEY) || ""); } catch {}
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/logs/${recipeId}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ who, date, rating: rating ? Number(rating) : undefined, text }),
      });
      if (!res.ok) throw new Error();
      const { log } = await res.json();
      onAdded(log);
      setText("");
      setRating("");
      try { localStorage.setItem(WHO_KEY, who); } catch {}
    } catch {
      setError("Não consegui guardar. Tenta outra vez.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="log-form" onSubmit={submit}>
      <div className="row">
        <label>Quem<input value={who} onChange={(e) => setWho(e.target.value)} placeholder="O teu nome" maxLength={40} /></label>
        <label>Quando<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label>Como ficou
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value="">—</option>
            <option value="5">★★★★★ Top</option>
            <option value="4">★★★★ Muito boa</option>
            <option value="3">★★★ Boa</option>
            <option value="2">★★ Meh</option>
            <option value="1">★ Não repetir</option>
          </select>
        </label>
      </div>
      <label>O que mudaram e como correu
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Ex.: menos malagueta, mais 10 min no forno, ficou incrível com arroz" required />
      </label>
      {error && <p className="login-error">{error}</p>}
      <button type="submit" className="btn" disabled={busy || !text.trim()}>{busy ? "A guardar…" : "Guardar registo"}</button>
    </form>
  );
}
