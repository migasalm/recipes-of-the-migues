export default function Notes({ notes }: { notes: string[] }) {
  return (
    <div className="notes">
      {notes.length ? (
        <ul>{notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
      ) : (
        <span className="muted">Ainda sem notas. Os ajustes que fores fazendo à receita ficam aqui.</span>
      )}
    </div>
  );
}
