import type { CookLog } from "@/lib/types";

const fmt = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString("pt-PT", { day: "numeric", month: "short", year: "numeric" });

export default function CookLogItem({ log, onDelete }: { log: CookLog; onDelete?: () => void }) {
  return (
    <li className="log">
      <div className="log-head">
        <strong>{log.who}</strong>
        <span>{fmt(log.date)}</span>
        {log.rating && <span className="stars" aria-label={`${log.rating} de 5`}>{"★".repeat(log.rating)}{"☆".repeat(5 - log.rating)}</span>}
        {onDelete && <button type="button" className="log-del" onClick={onDelete}>Apagar</button>}
      </div>
      <p>{log.text}</p>
    </li>
  );
}
