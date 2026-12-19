"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "lr-who";
const EVENT = "lr-who-change";

/** The name of whoever is using this phone. Shared by ratings, notes and logs. */
export function useWho(): [string, (name: string) => void] {
  const [who, setWhoState] = useState("");

  useEffect(() => {
    const read = () => { try { setWhoState(localStorage.getItem(KEY) || ""); } catch {} };
    read();
    window.addEventListener(EVENT, read);
    return () => window.removeEventListener(EVENT, read);
  }, []);

  const setWho = useCallback((name: string) => {
    setWhoState(name);
    try { localStorage.setItem(KEY, name.trim()); } catch {}
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return [who, setWho];
}
