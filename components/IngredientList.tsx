"use client";

import { useEffect, useState } from "react";
import type { IngredientGroup } from "@/lib/types";

type Ticks = Record<string, boolean>;

/** Ingredients you can tick off while cooking. Ticks are kept on this device only. */
export default function IngredientList({ groups, tickKey }: { groups: IngredientGroup[]; tickKey: string }) {
  const storageKey = `lr-tick-${tickKey}`;
  const [ticks, setTicks] = useState<Ticks>({});

  useEffect(() => {
    try { setTicks(JSON.parse(localStorage.getItem(storageKey) || "{}")); } catch {}
  }, [storageKey]);

  const save = (next: Ticks) => {
    setTicks(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch {}
  };

  return (
    <>
      {groups.map((g, gi) => (
        <div key={gi}>
          <h3>{g.group}</h3>
          <ul className="ing">
            {g.items.map((item, ii) => {
              const k = `${gi}-${ii}`;
              return (
                <li key={k}>
                  <label>
                    <input type="checkbox" checked={!!ticks[k]} onChange={(e) => save({ ...ticks, [k]: e.target.checked })} />
                    <span>{item}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <button type="button" className="reset" onClick={() => save({})}>Limpar vistos</button>
    </>
  );
}
