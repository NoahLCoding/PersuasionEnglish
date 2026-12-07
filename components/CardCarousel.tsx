// components/CardCarousel.tsx
"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

interface CardCarouselProps {
  label: string; // accessible name, e.g. "Coding misconceptions"
  itemCount: number; // used to reset scroll and arrow state when the list changes
  status?: ReactNode;
  children: ReactNode;
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export default function CardCarousel({
  label,
  itemCount,
  status,
  children,
}: CardCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update, itemCount]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".flip");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 24;
    const step = card ? card.offsetWidth + gap : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="carousel" aria-roledescription="carousel" aria-label={label}>
      <div className="carousel__controls">
        {status}
        <button
          type="button"
          className="icon-btn"
          onClick={() => scrollByCard(-1)}
          disabled={!canPrev}
          aria-label="Previous card"
        >
          <Chevron dir="left" />
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => scrollByCard(1)}
          disabled={!canNext}
          aria-label="Next card"
        >
          <Chevron dir="right" />
        </button>
      </div>
      {/* tabIndex lets keyboard users scroll the track with the arrow keys */}
      <div className="carousel__track" ref={trackRef} tabIndex={0}>
        {children}
      </div>
    </section>
  );
}