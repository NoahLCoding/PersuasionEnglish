// app/sources/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { sources } from "@/data/sources";

export const metadata: Metadata = { title: "Sources" };

export default function SourcesPage() {
  // The “needs checking” tag only appears while you develop, never on the final build.
  const isDev = process.env.NODE_ENV !== "production";

  return (
    <main className="section section--gray">
      <div className="container">
        <h1 className="h-section sources__title" style={{ marginTop: "2rem" }}>
          Works Cited
        </h1>

        <ol className="source-list">
          {sources.map((s) => (
            <li key={s.id} id={s.id} className="source-item">
              <span className="source-item__id">{s.id}</span>
              <p className="source-item__title">
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.title}
                </a>
              </p>
              <p className="source-item__meta">
                {s.publisher}, {s.year}
              </p>
            </li>
          ))}
        </ol>

        <Link href="/" className="btn btn--light sources__back">
          Back to the site
        </Link>
      </div>
    </main>
  );
}