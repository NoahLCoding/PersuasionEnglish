// components/FlipCard.tsx
"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

interface FlipCardProps {
  frontTag: string; // small label on the front, e.g. "Myth"
  backTag: string; // small label on the back, e.g. "Reality"
  front: ReactNode;
  back: ReactNode;
  large?: boolean; // bigger front text (used for jargon terms)
  frontImage?: { src: string; alt: string };
  autoFlipBackAfterMs?: number;
}

export default function FlipCard({
  frontTag,
  backTag,
  front,
  back,
  large = false,
  frontImage,
  autoFlipBackAfterMs,
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const backId = useId();
  const frontBtn = useRef<HTMLButtonElement>(null);
  const backBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!flipped || autoFlipBackAfterMs === undefined) return;

    const timer = window.setTimeout(() => {
      setFlipped(false);
      requestAnimationFrame(() => {
        frontBtn.current?.focus({ preventScroll: true });
      });
    }, autoFlipBackAfterMs);

    return () => window.clearTimeout(timer);
  }, [autoFlipBackAfterMs, flipped]);

  // Move keyboard focus to whichever face is visible so it is never lost.
  const flip = (toBack: boolean) => {
    setFlipped(toBack);
    requestAnimationFrame(() => {
      (toBack ? backBtn : frontBtn).current?.focus({ preventScroll: true });
    });
  };

  return (
    <div className={`flip${flipped ? " flip--flipped" : ""}`}>
      <div className="flip__inner">
        <button
          ref={frontBtn}
          type="button"
          className="flip__face flip__front"
          onClick={() => flip(true)}
          aria-expanded={flipped}
          aria-controls={backId}
          aria-hidden={flipped}
        >
          <span className="tag">{frontTag}</span>
          {frontImage ? (
            <span className="flip__image-wrap">
              <Image
                className="flip__image"
                src={frontImage.src}
                alt={frontImage.alt}
                fill
                sizes="280px"
              />
            </span>
          ) : large ? (
            <span className="flip__image-wrap" aria-hidden="true" />
          ) : null}
          <span className={`flip__text${large ? " flip__text--lg" : ""}`}>{front}</span>
          <span className="flip__hint">
            Click to flip
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>

        <div
          id={backId}
          className="flip__face flip__back"
          aria-hidden={!flipped}
          onClick={(event) => {
            if (
              !(event.target instanceof Element) ||
              event.target.closest("a, button")
            ) {
              return;
            }
            flip(false);
          }}
        >
          <span className="tag">{backTag}</span>
          <div className="flip__content">{back}</div>
          <button
            ref={backBtn}
            type="button"
            className="flip__flipback"
            onClick={() => flip(false)}
          >
            Flip back
          </button>
        </div>
      </div>
    </div>
  );
}