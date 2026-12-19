"use client";

import { useState } from "react";
import { useWho } from "@/lib/useWho";

/** "Quem és?" box, shown when this phone doesn't know your name yet. */
export default function WhoField() {
  const [, setWho] = useWho();
  const [name, setName] = useState("");
  return (
    <form className="who" onSubmit={(e) => { e.preventDefault(); if (name.trim()) setWho(name); }}>
      <label htmlFor="who-name">Quem és? (para dares a tua nota)</label>
      <div className="note-form">
        <input id="who-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="O teu nome" maxLength={40} />
        <button type="submit" className="btn" disabled={!name.trim()}>OK</button>
      </div>
    </form>
  );
}
