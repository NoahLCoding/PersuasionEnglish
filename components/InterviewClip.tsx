// components/InterviewClip.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { InterviewData } from "@/data/interview";

const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

interface InterviewClipProps {
  data: InterviewData;
  heading?: string;
  tone?: "white" | "gray" | "blue";
}

export default function InterviewClip({
  data,
  heading = "What Does a Computer Science Teacher Say?",
  tone = "blue",
}: InterviewClipProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [follow, setFollow] = useState(true);
  const [audioError, setAudioError] = useState(false);

  const hasTimes = data.cues.some((c) => c.start !== undefined);

  // The active line is the last one whose start time has passed.
  const activeIndex = useMemo(() => {
    let found = -1;
    data.cues.forEach((cue, i) => {
      if (cue.start !== undefined && cue.start <= time) found = i;
    });
    return found;
  }, [data.cues, time]);

  // Keep the active line in view inside the transcript box (not the whole page).
  useEffect(() => {
    if (!follow || activeIndex < 0) return;
    const box = boxRef.current;
    const item = box?.querySelector<HTMLElement>(`[data-cue="${activeIndex}"]`);
    if (!box || !item) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({
      top: item.offsetTop - box.clientHeight / 3,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [activeIndex, follow]);

  const seek = (start: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = start;
    audio.play().catch(() => {});
  };

  return (
    <section id="voices" className={`section section--${tone}`}>
      <div className="container">
        <h2 className="h-section">{heading}</h2>

        <div className="interview">
          <div className="interview__player">
            <p className="interview__title">{data.title}</p>
            <p className="interview__meta">
              {data.guestName}, {data.guestRole} · {data.date}
              {data.consentNote ? ` · ${data.consentNote}` : ""}
            </p>
            <audio
              ref={audioRef}
              controls
              preload="metadata"
              src={data.audioSrc}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onError={() => setAudioError(true)}
            >
              Your browser does not support audio playback. Read the transcript below.
            </audio>
            {audioError ? (
              <p className="interview__error" role="alert">
                Audio file not found at {data.audioSrc}. Put your recording in
                public/media/ and check the file name in data/interview.ts.
              </p>
            ) : null}
            {hasTimes ? (
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={follow}
                  onChange={(e) => setFollow(e.target.checked)}
                />
                Auto-scroll transcript while playing
              </label>
            ) : null}
          </div>

          <div
            className="transcript"
            ref={boxRef}
            tabIndex={0}
            role="region"
            aria-label="Interview transcript"
          >
            <ol>
              {data.cues.map((cue, i) => {
                const speaker =
                  cue.speaker === "interviewer" ? data.InterviewerName ?? "Interviewer" : data.guestName;
                const active = i === activeIndex;
                const inner = (
                  <>
                    <span className="cue__speaker">
                      {speaker}
                      {cue.start !== undefined ? (
                        <span className="cue__time">{fmt(cue.start)}</span>
                      ) : null}
                    </span>
                    <span className="cue__text">{cue.text}</span>
                  </>
                );
                return (
                  <li key={i} data-cue={i}>
                    {cue.start !== undefined ? (
                      <button
                        type="button"
                        className={`cue${active ? " cue--active" : ""}`}
                        aria-current={active ? "true" : undefined}
                        onClick={() => seek(cue.start as number)}
                      >
                        {inner}
                      </button>
                    ) : (
                      <div className="cue">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}