export default function FilterChips({
  filters,
  active,
  onPick,
}: {
  filters: string[];
  active: string;
  onPick: (f: string) => void;
}) {
  return (
    <div className="chips" role="toolbar" aria-label="Filtros">
      {filters.map((f) => (
        <button key={f} type="button" aria-pressed={f === active} onClick={() => onPick(f)}>
          {f}
        </button>
      ))}
    </div>
  );
}
