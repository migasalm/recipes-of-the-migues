"use client";

import { useCallback, useEffect, useState } from "react";
import { PEOPLE } from "./people";

const KEY = "lr-who";
const EVENT = "lr-who-change";

/**
 * Who is using this phone (Miguel or Bea), remembered on the device.
 * `loaded` is false until the saved choice has been read, so nothing flickers.
 */
export function useWho(): { who: string; setWho: (name: string) => void; loaded: boolean } {
  const [who, setWhoState] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const read = () => {
      try {
        const saved = localStorage.getItem(KEY) || "";
        setWhoState((PEOPLE as readonly string[]).includes(saved) ? saved : "");
      } catch {}
      setLoaded(true);
    };
    read();
    window.addEventListener(EVENT, read);
    return () => window.removeEventListener(EVENT, read);
  }, []);

  const setWho = useCallback((name: string) => {
    setWhoState(name);
    try { localStorage.setItem(KEY, name); } catch {}
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { who, setWho, loaded };
}
