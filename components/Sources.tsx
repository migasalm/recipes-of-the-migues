import { Fragment } from "react";
import type { Source } from "@/lib/types";

export default function Sources({ sources }: { sources: Source[] }) {
  if (!sources.length) return null;
  return (
    <p className="src">
      Fonte:{" "}
      {sources.map((s, i) => (
        <Fragment key={s.url}>
          {i > 0 && " · "}
          <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
        </Fragment>
      ))}
    </p>
  );
}
