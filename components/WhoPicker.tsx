"use client";

import { PEOPLE } from "@/lib/people";
import { useWho } from "@/lib/useWho";

/** Two buttons: Miguel / Bea. The choice is remembered on this phone. */
export default function WhoPicker({ label = "Quem és" }: { label?: string }) {
  const { who, setWho } = useWho();
  return (
    <div className="who" role="group" aria-label={label}>
      <span>{label}:</span>
      {PEOPLE.map((p) => (
        <button key={p} type="button" aria-pressed={who === p} onClick={() => setWho(p)}>{p}</button>
      ))}
    </div>
  );
}
