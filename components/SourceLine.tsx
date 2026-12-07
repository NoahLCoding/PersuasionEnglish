// components/SourceLine.tsx
import { getSource, type Source } from "@/data/sources";

export default function SourceLine({ ids }: { ids: string[] }) {
  const items = ids.map(getSource).filter((s): s is Source => Boolean(s));
  if (items.length === 0) return null;

  return (
    <p className="source-line">
      Source:{" "}
      {items.map((s, i) => (
        <span key={s.id}>
          {i > 0 ? "; " : ""}
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            {s.publisher.split(" (")[0]}, {s.year}
          </a>
        </span>
      ))}
    </p>
  );
}