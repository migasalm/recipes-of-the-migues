"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** "O que jantamos?": rolls through a few names, then opens a random recipe from the given list. */
export default function RandomButton({ recipes }: { recipes: { id: string; title: string }[] }) {
  const router = useRouter();
  const [rolling, setRolling] = useState<string | null>(null);

  const roll = () => {
    if (!recipes.length || rolling) return;
    const pick = recipes[Math.floor(Math.random() * recipes.length)];
    let i = 0;
    const tick = () => {
      if (i < 8) {
        setRolling(recipes[Math.floor(Math.random() * recipes.length)].title);
        i++;
        setTimeout(tick, 70 + i * 15);
      } else {
        setRolling(pick.title);
        router.push(`/r/${pick.id}`);
      }
    };
    tick();
  };

  return (
    <button type="button" className="random" onClick={roll} disabled={!recipes.length} aria-live="polite">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <circle cx="8" cy="8" r="1.3" fill="currentColor" /><circle cx="16" cy="8" r="1.3" fill="currentColor" />
        <circle cx="12" cy="12" r="1.3" fill="currentColor" />
        <circle cx="8" cy="16" r="1.3" fill="currentColor" /><circle cx="16" cy="16" r="1.3" fill="currentColor" />
      </svg>
      <span>{rolling ?? "O que jantamos?"}</span>
    </button>
  );
}
