/** Lowercase and strip accents, so "acem" finds "acém". Safe in the browser. */
export const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
