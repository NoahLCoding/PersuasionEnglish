// components/Invitation.tsx
"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { startPaths } from "../data/invitation";
import projectBackground from "../data/build_a_project.webp";

export default function Invitation() {
  const [idea, setIdea] = useState("");
  const inputId = useId();
  const trimmed = idea.trim();

  return (
    <section id="invite" className="section section--gray">
      <Image
        className="invite__background"
        src={projectBackground}
        alt=""
        fill
        sizes="100vw"
      />
      <div className="container">
        <h2 className="h-section">Build One Small Thing This Week.</h2>
        <div className="paths">
          {startPaths.map((path) => (
            <div key={path.id} className={`path path--${path.id}`}>
              <div>
                <h3 className="path__title">{path.title}</h3>
                <p style={{ margin: 0, color: "var(--gray-700)" }}>{path.subtitle}</p>
              </div>
              <ul className="path__links">
                {path.links.map((link) => (
                  <li key={link.url}>
                    <a
                      className="path__link"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <strong>{link.name}</strong>
                      <span>{link.detail}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="invite__footer">
          <a href="#try" className="btn">
            Try it yourself
          </a>
        </div>
      </div>
    </section>
  );
}
