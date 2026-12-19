"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { RecipeSummary } from "@/lib/types";

type Choice = Pick<RecipeSummary, "id" | "title" | "image">;

const REEL = 45; // cards on the reel; the last one is the winner
const SPIN_MS = 3000; // how long the reel spins
const LAND_MS = 800; // pause on the winner before opening it

/** Random recipe as a slot machine: a reel of cards spins fast, slows down and lands on tonight's dinner. */
export default function RandomButton({ recipes }: { recipes: Choice[] }) {
  const router = useRouter();
  const [reel, setReel] = useState<Choice[] | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [landed, setLanded] = useState(false);
  const active = useRef(false);
  const timers = useRef<number[]>([]);

  const stop = () => {
    active.current = false;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setReel(null);
    setSpinning(false);
    setLanded(false);
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const spin = () => {
    if (!recipes.length || active.current) return;
    active.current = true;
    const winner = recipes[Math.floor(Math.random() * recipes.length)];
    router.prefetch(`/r/${winner.id}`);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      active.current = false;
      router.push(`/r/${winner.id}`);
      return;
    }

    const cards = Array.from({ length: REEL }, (_, i) =>
      i === REEL - 1 ? winner : recipes[Math.floor(Math.random() * recipes.length)],
    );

    // Warm the images (up to 400 ms) so the reel isn't full of blank cards.
    const loads = cards.map((r) => new Promise<void>((done) => {
      const img = new Image();
      img.onload = img.onerror = () => done();
      img.src = `/img/${r.image}`;
    }));
    setReel(cards);
    Promise.race([Promise.all(loads), new Promise((r) => setTimeout(r, 400))]).then(() => {
      if (!active.current) return; // cancelled meanwhile
      // Two frames later, so the browser has drawn the reel at the top before it starts moving.
      requestAnimationFrame(() => requestAnimationFrame(() => setSpinning(true)));
      timers.current.push(window.setTimeout(() => setLanded(true), SPIN_MS + 60));
      timers.current.push(window.setTimeout(() => {
        active.current = false;
        router.push(`/r/${winner.id}`);
      }, SPIN_MS + LAND_MS));
    });
  };

  return (
    <>
      <button type="button" className="random" onClick={spin} disabled={!recipes.length} aria-label="Escolher uma receita ao calhas">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <circle cx="8" cy="8" r="1.4" fill="currentColor" /><circle cx="16" cy="8" r="1.4" fill="currentColor" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" />
          <circle cx="8" cy="16" r="1.4" fill="currentColor" /><circle cx="16" cy="16" r="1.4" fill="currentColor" />
        </svg>
        <span className="long">O que jantamos?</span>
        <span className="short">Jantar?</span>
      </button>

      {reel && (
        <div className="slot" role="dialog" aria-modal="true" aria-label="A escolher o jantar" onClick={stop}>
          <p className="slot-label">{landed ? "Hoje é…" : "A escolher…"}</p>
          <div className={`slot-window${landed ? " slot-win" : ""}`}>
            <div
              className="slot-reel"
              style={{
                transform: spinning ? `translateY(-${(REEL - 1) * 100}%)` : "translateY(0)", // the reel box is one card tall, so 100% = one card
                transitionDuration: `${SPIN_MS}ms`,
              }}
            >
              {reel.map((r, i) => (
                <div className="slot-card" key={i}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/img/${r.image}`} alt="" />
                  <h2>{r.title}</h2>
                </div>
              ))}
            </div>
          </div>
          <p className="slot-hint">{landed ? "" : "Toca para cancelar"}</p>
        </div>
      )}
    </>
  );
}
