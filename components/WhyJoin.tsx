// components/WhyJoin.tsx
import SourceLine from "./SourceLine";
import { reasons } from "@/data/reasons";

export default function WhyJoin({
  tone = "white",
}: {
  tone?: "white" | "gray" | "blue";
}) {
  return (
    <section id="why" className={`section section--${tone}`}>
      <div className="container">
        <h2 className="h-section">Why Would You Want to Be Part of This?</h2>

        <ol className="reasons">
          {reasons.map((r) => (
            <li key={r.id} className="reason">
              <h3 className="reason__claim">{r.claim}</h3>

              <div className="reason__proofs">
                {r.proofs.map((p, j) => (
                  <div key={j} className="reason__proof">
                    <p>{p.kind === "quote" ? `“${p.text}”` : p.text}</p>
                    {p.attribution ? <footer>{p.attribution}</footer> : null}
                    <SourceLine ids={p.sourceIds} />
                  </div>
                ))}
              </div>

              {r.ideas ? (
                <ul className="reason__ideas" aria-label="Project ideas">
                  {r.ideas.map((idea) => (
                    <li key={idea}>{idea}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>

        <a href="#invite" className="btn whyjoin__cta">
          See where to start
        </a>
      </div>
    </section>
  );
}
