// components/AIPanel.tsx
"use client";

import { useId, useState } from "react";
import SourceLine from "./SourceLine";
import { aiQuestions } from "@/data/aiPanel";

export default function AIPanel({
  tone = "gray",
}: {
  tone?: "white" | "gray" | "blue";
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <section id="ai" className={`section section--${tone} ai`}>
      <div className="container">
        <h2 className="h-section">What About AI?</h2>
        <p className="lede">
          Many people have real concerns about AI. Here are some questions and answers.
        </p>

        <button
          type="button"
          className="btn ai__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close this section" : "Open this section"}
        </button>

        <div
          id={panelId}
          className={`ai__panel${open ? " ai__panel--open" : ""}`}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="ai__panel-inner">
            <div className="ai__list">
              {aiQuestions.map((q) => (
                <details key={q.id} className="ai__item">
                  <summary>
                    <span>{q.question}</span>
                  </summary>
                  <div className="ai__body">
                    <p className="ai__answer">{q.answer}</p>
                    <ul className="ai__facts">
                      {q.facts.map((f, i) => (
                        <li key={i}>
                          {f.label ? <strong>{f.label}: </strong> : null}
                          {f.text}
                          <SourceLine ids={f.sourceIds} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
