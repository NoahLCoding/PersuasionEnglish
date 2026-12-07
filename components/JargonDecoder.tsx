// components/JargonDecoder.tsx
"use client";

import { useMemo, useState } from "react";
import CardCarousel from "./CardCarousel";
import FlipCard from "./FlipCard";
import { jargon, type JargonTerm } from "@/data/jargon";

type Filter = "all" | JargonTerm["category"];

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "coding", label: "Coding" },
  { key: "community", label: "Community" },
  { key: "ai", label: "AI" },
];

const TAG: Record<JargonTerm["category"], string> = {
  coding: "Coding term",
  community: "Community term",
  ai: "AI term",
};

export default function JargonDecoder({
  tone = "gray",
}: {
  tone?: "white" | "gray" | "blue";
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? jargon : jargon.filter((t) => t.category === filter)),
    [filter]
  );

  return (
    <section id="jargon" className={`section section--${tone}`}>
      <div className="container">
        <h2 className="h-section">What Does All That Jargon Actually Mean?</h2>
        <p className="lede">
          Flip each card for the easy translated version.
        </p>

        <div className="chips" role="group" aria-label="Filter jargon by type">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className="chip"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <CardCarousel
          label="Coding jargon"
          itemCount={visible.length}
          status={
            <p className="count" aria-live="polite">
              Showing {visible.length} of {jargon.length} terms
            </p>
          }
        >
          {visible.map((t) => (
            <FlipCard
              key={t.term}
              large
              autoFlipBackAfterMs={30_000}
              frontTag={TAG[t.category]}
              backTag="In plain English"
              front={t.term}
              frontImage={
                t.image
                  ? { src: t.image, alt: `Illustration for ${t.term}` }
                  : undefined
              }
              back={
                <>
                  <p className="flip__body">{t.definition}</p>
                  {t.example ? <p className="flip__example">Example: {t.example}</p> : null}
                </>
              }
            />
          ))}
        </CardCarousel>
      </div>
    </section>
  );
}
