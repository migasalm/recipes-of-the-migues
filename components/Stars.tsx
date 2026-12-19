/** Read-only stars, e.g. ★★★★☆. */
export default function Stars({ value, small }: { value: number; small?: boolean }) {
  const full = Math.floor(value + 0.25); // 4.5 shows four stars
  return (
    <span className={small ? "stars stars-small" : "stars"} aria-label={`${value} de 5`}>
      {"★".repeat(full)}{"☆".repeat(5 - full)}
    </span>
  );
}
